import { expect, test } from '@playwright/test';
import {
  button,
  card,
  cardId,
  fits,
  learner,
  mutate,
  refresh,
  signIn,
  state,
  visit,
} from './browser';

test('daily limits, all four recall grades, the reference panel and saved completion', async ({
  page,
  context,
}) => {
  const id = learner();
  await signIn(context, id);
  await visit(page);
  await button(page, 'Study settings').click();
  await page.getByLabel('New cards per day').fill('4');
  await page.getByLabel('Reviews per day').fill('33');
  await page.getByLabel('Target retention (%)').fill('93');
  await page.getByLabel('Maximum interval (days)').fill('300');
  await page.getByLabel('Learning steps').selectOption('short');
  await page.getByLabel('Study day').selectOption('America/St_Johns');
  await page.getByLabel('Card order').selectOption('new');
  await mutate(page, () => button(page, 'Save settings').click());
  const p = await state(page, id);
  expect(p.prefs).toMatchObject({
    retention: 93,
    maximumInterval: 300,
    dailyNew: 4,
    dailyReviews: 33,
    learning: 'short',
    zone: 'America/St_Johns',
    order: 'new',
  });
  await page.locator('a[href="#/read/ethics"]').click();
  await page.getByRole('link', { name: /Testamentary capacity/ }).click();
  await page.getByRole('link', { name: 'Study 4 cards' }).first().click();
  await expect(page.locator('.session-nav')).toContainText(
    'Testamentary capacity',
  );
  const prompts = new Set<string>();
  for (let i = 0; i < 4; i++) {
    await expect(page.locator('.solution')).toHaveCount(0);
    await expect(button(page, 'Bookmark this card')).toBeVisible();
    await expect(button(page, 'Hide card from reviews')).toBeVisible();
    prompts.add(await page.locator('.prompt h1').innerText());
    if (i % 2 === 0) await page.keyboard.press('Space');
    else await page.locator('.reveal').click();
    await expect(page.locator('.solution .answer-label')).toBeVisible();
    const grade = page.locator('.grades button').nth(i);
    await expect(grade).toBeEnabled();
    if (i === 0) {
      await expect(grade).toContainText('5m');
      await expect(page.locator('.grades button small').nth(1)).toHaveText(
        '7m 30s',
      );
      await page.locator('.solution > button.inline-link').click();
      await expect(
        page.getByRole('dialog', { name: 'Study notes' }),
      ).toBeVisible();
      await page.keyboard.press('1');
      expect((await state(page, id)).revision).toBe(p.revision);
      await page.keyboard.press('Escape');
      await expect(page.getByRole('dialog')).toHaveCount(0);
      await expect(page.locator('.solution')).toBeVisible();
    }
    await mutate(page, () =>
      i % 2 ? grade.click() : page.keyboard.press(String(i + 1)),
    );
    await expect(page.locator('.grades')).toHaveCount(0);
  }
  expect(prompts.size).toBe(4);
  await expect(page.locator('.session-done')).toContainText('4 ratings saved');
  await page.getByRole('link', { name: 'Back to notes' }).click();
  await expect(page.locator('.reading-nav .deck-info')).toContainText(
    '4 of 4 cards seen',
  );
  await page.getByRole('link', { name: 'CanPrep Psychiatry home' }).click();
  await expect(button(page, 'Daily limit reached')).toBeVisible();
  await page.getByRole('link', { name: 'Progress', exact: true }).click();
  await page.getByLabel('Deck status').selectOption('complete');
  await expect(
    page.getByRole('link', { name: /Testamentary capacity/ }),
  ).toBeVisible();
  await page.reload();
  await expect(page.locator('.recap')).toContainText('4 ratings');
  const saved = await state(page, id);
  expect(Object.keys(saved.cards)).toHaveLength(4);
  expect(Object.values(saved.days)[0]).toMatchObject({
    fresh: 4,
    again: 1,
    hard: 1,
    good: 1,
    easy: 1,
  });
  await fits(page);
});

test('global and topic queues share a card across devices and hidden state is personal', async ({
  page,
  browser,
  context,
}) => {
  const id = learner();
  await signIn(context, id);
  const phone = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    timezoneId: 'America/Vancouver',
  });
  const separate = await browser.newContext();
  try {
    await signIn(phone, id);
    await signIn(separate, learner(), 'Ali Wong');
    const small = await phone.newPage();
    const other = await separate.newPage();
    await visit(page);
    await page.getByRole('link', { name: 'Start review' }).click();
    await expect(page.locator('.prompt h1')).toContainText('symptom count');
    await page.locator('.reveal').click();
    await mutate(page, () => page.locator('.grades button').last().click());
    const saved = await state(page, id);
    expect(saved.cards[cardId].reps).toBe(1);
    await page.getByRole('link', { name: 'End review' }).click();
    await visit(small, 'read/bipolar/diagnosis');
    const c = card(small);
    await expect(c.locator('.seen')).toHaveText('Seen');
    await mutate(small, () =>
      c.getByRole('button', { name: /^Bookmark / }).tap(),
    );
    await mutate(small, () =>
      c.getByRole('button', { name: /^Hide card/ }).tap(),
    );
    await expect(
      c.getByRole('button', { name: /^Restore card/ }),
    ).toBeVisible();
    await fits(small);
    await refresh(page);
    await page.getByRole('link', { name: 'Saved', exact: true }).click();
    await page.locator('main .topic-row a').click();
    await expect(
      card(page).getByRole('button', { name: /^Restore card/ }),
    ).toBeVisible();
    await visit(other, 'read/depression/episode');
    await expect(
      card(other).getByRole('button', { name: /^Hide card/ }),
    ).toBeVisible();
    await expect(card(other).locator('button.save')).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    await expect(card(other).locator('.seen')).toHaveCount(0);
    await page.getByRole('button', { name: /^Profile/ }).click();
    await expect(page.getByRole('dialog')).toContainText('Zoë Liu');
    await page.getByRole('button', { name: /Hidden cards/ }).click();
    await mutate(page, () =>
      page
        .getByRole('dialog')
        .getByRole('button', { name: /Restore card/ })
        .click(),
    );
    await expect(page.getByRole('dialog')).toContainText('No hidden cards.');
    await refresh(small);
    await expect(c.getByRole('button', { name: /^Hide card/ })).toBeVisible();
    await visit(small, 'study/depression/episode');
    await expect(small.locator('.prompt h1')).toContainText('anchor');
    const restored = await state(page, id);
    expect(restored.cards[cardId]).toEqual(saved.cards[cardId]);
    expect(restored.saved).toEqual([cardId]);
    expect(restored.hidden).toEqual([]);
    expect(restored.prefs.zone).toBe('America/Toronto');
  } finally {
    await Promise.all([phone.close(), separate.close()]);
  }
});

test('simultaneous settings and stale ratings never overwrite newer progress', async ({
  context,
  page,
}) => {
  const id = learner();
  await signIn(context, id);
  const second = await context.newPage();
  await visit(page);
  await visit(second);
  await button(page, 'Study settings').click();
  await page.getByLabel('New cards per day').fill('8');
  await button(second, 'Study settings').click();
  await second.getByLabel('Target retention (%)').fill('94');
  await mutate(second, () => button(second, 'Save settings').click());
  await refresh(page);
  await mutate(page, () => button(page, 'Save settings').click());
  expect((await state(page, id)).prefs).toMatchObject({
    retention: 94,
    dailyNew: 8,
  });
  await visit(page, 'study/');
  await visit(second, 'study/');
  await page.locator('.reveal').click();
  await second.locator('.reveal').click();
  await mutate(page, () => page.locator('.grades button').last().click());
  await mutate(
    second,
    () => second.locator('.grades button').first().click(),
    409,
  );
  await expect(second.locator('.notice[role=alert]')).toContainText(
    'Progress changed',
  );
  await expect(second.locator('.solution')).toHaveCount(0);
  await expect(second.locator('.prompt h1')).not.toContainText('symptom count');
  const persisted = await state(page, id);
  expect(persisted.cards[cardId].reps).toEqual(1);
  expect(Object.values(persisted.days)[0].again).toBe(0);
});

test('all hidden, undo, restore, and a device-only preview reload', async ({
  page,
}) => {
  await visit(page, 'study/ethics/testamentary');
  for (let i = 0; i < 4; i++) {
    await button(page, 'Hide card from reviews').click();
    if (i < 3)
      await expect(page.locator('.session-meter')).toContainText(
        String(3 - i) + ' remaining',
      );
  }
  await expect(page.locator('.session-done')).toBeVisible();
  await button(page, 'Undo').click();
  await expect(page.locator('.session-meter')).toContainText('1 remaining');
  await button(page, 'Hide card from reviews').click();
  await page.getByRole('link', { name: 'Back to notes' }).click();
  await page.reload();
  await button(page, 'Hidden cards').first().click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.locator('.hidden-row')).toHaveCount(4);
  await dialog
    .getByRole('button', { name: /Restore card/ })
    .first()
    .click();
  await expect(dialog.locator('.hidden-row')).toHaveCount(3);
  await button(page, 'Close').click();
  await expect(
    page.getByRole('link', { name: 'Study 1 card' }).first(),
  ).toBeVisible();
});

test('a heading shares grades and hidden state with its topic and linked topics', async ({
  page,
  context,
}) => {
  const id = learner();
  await signIn(context, id);
  await page.setViewportSize({ width: 320, height: 680 });
  await visit(page, 'read/depression/episode');
  const first = page.locator('#group0');
  const group = first.locator('.part-study');
  const count = await first.locator('article').count();
  await expect(group).toContainText('Study ' + count + ' cards');
  await fits(page);
  await group.click();
  await expect(page.locator('.session-nav h3')).toContainText(
    'Establishing the episode',
  );
  await expect(page.locator('.session-meter')).toContainText(
    count + ' remaining',
  );
  await page.locator('.reveal').click();
  await mutate(page, () => page.locator('.grades button').last().click());
  await page.getByRole('link', { name: 'End review' }).click();
  await expect(card(page)).toBeInViewport();
  await expect(group).toContainText('Study ' + (count - 1) + ' cards');
  await visit(page, 'read/bipolar/diagnosis');
  await expect(card(page).locator('.seen')).toBeVisible();
  await mutate(page, () =>
    card(page)
      .getByRole('button', { name: /Hide card/ })
      .click(),
  );
  await visit(page, 'read/depression/episode');
  await expect(group).toContainText('Study ' + (count - 1) + ' cards');
  const hidden = await state(page, id);
  expect(hidden.hidden).toContain(cardId);
  expect(hidden.cards[cardId].reps).toBe(1);
  await mutate(page, () =>
    first
      .locator('article')
      .nth(1)
      .getByRole('button', { name: /Hide card/ })
      .click(),
  );
  await expect(group).toContainText('Study ' + (count - 2) + ' cards');
  await page.locator('#shared .part-study').click();
  await expect(page.locator('.session-nav h3')).toContainText(
    'Related concepts',
  );
  await page.getByRole('link', { name: 'End review' }).click();
  await expect(page).toHaveURL(/read\/depression\/episode$/);
});
