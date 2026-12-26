import { initial, apply, localChange } from '../lib/study';
import { test, expect } from '@playwright/test';
import {
  asUser,
  button,
  cardId,
  learner,
  local,
  mutate,
  refresh,
  signIn,
  state,
  visit,
} from './browser';

test('a lost acknowledgement reconciles the saved rating exactly once', async ({
  page,
  context,
}) => {
  const id = learner();
  await signIn(context, id);
  await visit(page, 'study/depression/episode');
  const before = await state(page, id);
  let writes = 0;
  let receipt: string | undefined;
  await page.route(local + '/api/profile', async (route) => {
    writes++;
    const request = route.request();
    receipt = request.postDataJSON().receipt;
    const response = await route.fetch({
      headers: { ...request.headers(), ...asUser(id) },
    });
    expect(response.status()).toBe(200);
    // The worker finished its batch, but the browser never received the reply.
    await route.abort();
  });
  await page.locator('.reveal').click();
  await page.locator('.grades button').last().click();
  await expect(page.locator('.prompt h1')).toContainText('anchor');
  await expect(
    page.getByRole('progressbar', { name: 'Session progress' }),
  ).toHaveAttribute('value', '1');
  const saved = await state(page, id);
  expect(writes).toBe(1);
  expect(receipt).toBeTruthy();
  expect(saved.receipt).toBe(receipt);
  expect(saved.revision).toBe(before.revision + 1);
  expect(saved.cards[cardId].reps).toBe(1);
  await expect(page.locator('.notice')).toHaveCount(0);
});

test('a lost response followed by another device’s bookmark still confirms the original rating', async ({
  page,
  context,
}) => {
  const id = learner();
  await signIn(context, id);
  await visit(page, 'study/depression/episode');
  const before = await state(page, id);
  const otherReceipt = learner();
  await page.route(
    local + '/api/profile',
    async (route) => {
      const request = route.request();
      const response = await route.fetch({
        headers: { ...request.headers(), ...asUser(id) },
      });
      expect(response.status()).toBe(200);
      const other = await page.request.post(local + '/api/profile', {
        headers: { ...asUser(id), 'X-CanPrep': 'study', Origin: local },
        data: {
          account: before.account,
          revision: before.revision + 1,
          receipt: otherReceipt,
          action: { type: 'save', id: cardId, saved: true },
        },
      });
      expect(other.status()).toBe(200);
      await route.abort();
    },
    { times: 1 },
  );
  await page.locator('.reveal').click();
  await page.locator('.grades button').last().click();
  await expect(
    page.getByRole('progressbar', { name: 'Session progress' }),
  ).toHaveAttribute('value', '1');
  await expect(page.locator('.prompt h1')).toContainText('anchor');
  await expect(page.locator('.notice')).toHaveCount(0);
  const saved = await state(page, id);
  expect(saved.revision).toBe(before.revision + 2);
  expect(saved.cards[cardId].reps).toBe(1);
  expect(saved.receipt).toBe(otherReceipt);
  await page.getByRole('link', { name: 'End review' }).click();
  await page.getByRole('link', { name: 'Saved', exact: true }).click();
  await expect(page.locator('main .topic-row a')).toHaveCount(1);
});

test('a write that never reached the server leaves the card open for an explicit retry', async ({
  page,
  context,
}) => {
  const id = learner();
  await signIn(context, id);
  await visit(page, 'study/');
  const before = await state(page, id);
  await page.route(local + '/api/profile', (route) => route.abort(), {
    times: 1,
  });
  await page.locator('.reveal').click();
  await page.locator('.grades button').last().click();
  await expect(page.locator('.notice')).toContainText('Change not confirmed');
  await expect(page.locator('.solution')).toBeVisible();
  expect(await state(page, id)).toEqual(before);
  await mutate(page, () => page.locator('.grades button').last().click());
  await expect(page.locator('.notice')).toHaveCount(0);
  expect((await state(page, id)).revision).toBe(before.revision + 1);
});

test('session expiry clears the previous identity before a failed refresh', async ({
  page,
  context,
}) => {
  const id = learner();
  await signIn(context, id);
  await visit(page, 'study/');
  await page.route(local + '/api/profile**', (route) =>
    route.fulfill({
      status: route.request().method() === 'POST' ? 401 : 503,
      json: {},
    }),
  );
  await page.locator('.reveal').click();
  await page.locator('.grades button').last().click();
  await expect(page.locator('main')).toHaveCount(0);
  await expect(page.locator('.loading')).toContainText('Unable to sync');
  await page.unroute(local + '/api/profile**');
  await signIn(context, learner(), 'Charlie White');
  await button(page, 'Try again').click();
  await expect(page.locator('.prompt h1')).toContainText('symptom count');
  await page.getByRole('link', { name: 'End review' }).click();
  await expect(button(page, 'Profile · CW')).toBeVisible();
  expect((await state(page, id)).revision).toBe(0);
});

test('a conflicting edit to the same preference must be reviewed', async ({
  page,
  context,
}) => {
  const id = learner();
  await signIn(context, id);
  const other = await context.newPage();
  await visit(page);
  await visit(other);
  await button(page, 'Study settings').click();
  await page.getByLabel('New cards per day').fill('13');
  await button(other, 'Study settings').click();
  await other.getByLabel('New cards per day').fill('42');
  await mutate(other, () => button(other, 'Save settings').click());
  await refresh(page);
  await button(page, 'Save settings').click();
  await expect(page.getByRole('dialog').getByRole('alert')).toContainText(
    'Settings changed',
  );
  await expect(page.getByLabel('New cards per day')).toHaveValue('42');
  const saved = await state(page, id);
  expect(saved.prefs.dailyNew).toBe(42);
  expect(saved.revision).toBe(1);
});

test('a fast device clock does not release a learning step early', async ({
  page,
  context,
}) => {
  const id = learner();
  await signIn(context, id);
  await page.clock.setFixedTime(new Date(Date.now() + 48 * 3600000));
  await visit(page, 'study/depression/episode');
  await page.locator('.reveal').click();
  await mutate(page, () => page.locator('.grades button').first().click());
  await page.reload();
  await expect(page.locator('.prompt h1')).toContainText('anchor');
  const saved = await state(page, id);
  expect(saved.cards[cardId].reps).toBe(1);
  expect(saved.cards[cardId].dueAt - saved.cards[cardId].lastReviewAt).toBe(
    60000,
  );
});

test('a late signed-in profile uses the server clock before choosing a first prompt', async ({
  page,
}) => {
  const now = Date.parse('2026-11-10T13:45:00Z');
  const base = initial('America/Toronto');
  base.account = learner();
  const profile = apply(
    base,
    await localChange(
      base,
      { type: 'rate', id: cardId, reps: 0, grade: 1 },
      now - 90_000,
    ),
  );
  await page.addInitScript((skewed) => {
    Date.now = () => skewed;
  }, now - 120_000);
  let release!: () => void;
  const delayed = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route(local + '/api/profile**', async (route) => {
    await delayed;
    await route.fulfill({
      headers: { 'X-CanPrep-Time': String(now) },
      json: profile,
    });
  });
  await page.goto(local + '/#/study/depression/episode');
  await page.waitForFunction(() =>
    performance
      .getEntriesByType('resource')
      .some((e) => e.name.includes('/curriculum.json?')),
  );
  await page.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      ),
  );
  release();
  await expect(page.locator('.prompt h1')).toContainText('symptom count');
  await expect(page.locator('.session-meter')).toContainText('1 Learning');
});

test('a saved time zone missing from this browser can be changed without losing a profile', async ({
  page,
}) => {
  const profile = initial('America/Toronto');
  profile.account = learner();
  profile.prefs.zone = 'Test/New_Zone';
  profile.saved = [cardId];
  let changed = '';
  await page.route(local + '/api/profile**', async (route) => {
    const request = route.request();
    if (request.method() === 'GET') return route.fulfill({ json: profile });
    const { receipt, action } = request.postDataJSON();
    changed = action.prefs.zone;
    return route.fulfill({
      json: { receipt, revision: 1, prefs: action.prefs },
    });
  });
  await visit(page);
  await expect(page.locator('.notice')).toContainText('Toronto time');
  await button(page, 'Change study day').click();
  await page
    .getByRole('combobox', { name: 'Study day' })
    .selectOption('America/St_Johns');
  await page.locator('.form-actions .primary').click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('.notice')).toHaveCount(0);
  expect(changed).toBe('America/St_Johns');
  await page.getByRole('link', { name: 'Saved', exact: true }).click();
  await expect(page.locator('a[href="#/read/' + cardId + '"]')).toBeVisible();
});
