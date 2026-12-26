import { expect, test } from '@playwright/test';
import { activeDecks, dayKey, emptyDay, initial, rate } from '../lib/study';
import { indexContent } from '../lib/curriculum';
import { button, fits, learner, local, visit } from './browser';

test('a whole-curriculum history on a small phone counts each visible card once', async ({
  page,
}) => {
  test.setTimeout(90000);
  const response = await page.request.get(local + '/curriculum.json');
  const raw = await response.json();
  const library = indexContent(raw.sections, raw.shared);
  const now = Date.now();
  const profile = initial('America/Toronto');
  profile.account = learner();
  profile.name = 'Morgan';
  profile.prefs.dailyReviews = 9999;
  profile.saved = library.all;
  profile.revision = library.all.length;
  const sample = await rate(
    profile,
    undefined,
    emptyDay(),
    { type: 'rate', id: library.all[0], grade: 4, reps: 0 },
    now - 30 * 86400000,
  );
  const queryId = 'depression/episode/cognition';
  for (const [i, id] of library.all.entries()) {
    profile.cards[id] = {
      ...sample.change.card!,
      cardId: id,
      dueAt: now - (i + 1) * 1000,
    };
    if (i % 17 === 0 || id === queryId) profile.hidden.push(id);
  }
  for (let i = 1; i <= 730; i++) {
    profile.days[dayKey(now - i * 86400000, profile.prefs.zone)] = {
      ...emptyDay(),
      fresh: 18,
      review: 180,
      good: 198,
    };
  }
  const visible = activeDecks(library.decks, profile.hidden);
  const total = visible.get('')!.length;
  const nTopics = [...visible].filter(
    ([key, ids]) => key.includes('/') && ids.length,
  ).length;
  const known = profile.account + '-' + profile.revision;
  const snapshot = JSON.stringify(profile);
  await page.route(local + '/api/profile**', (route) => {
    const request = route.request();
    expect(request.method()).toBe('GET');
    return route.fulfill({
      contentType: 'application/json',
      body:
        new URL(request.url()).searchParams.get('known') === known
          ? 'null'
          : snapshot,
    });
  });
  await page.setViewportSize({ width: 320, height: 680 });
  await visit(page);
  await expect(page.locator('.hero .counts b')).toHaveText(['0', '0', '9,999']);
  await fits(page);
  await page.getByRole('link', { name: 'Start review' }).click();
  const first = library.concepts.get(visible.get('')!.at(-1)!)!;
  await expect(page.locator('.prompt h1')).toHaveText(first.question);
  await expect(page.getByLabel('Session progress')).toHaveAttribute(
    'max',
    '9999',
  );
  await page.locator('.reveal').click();
  await expect(page.locator('.grades button').last()).toBeEnabled();
  await fits(page);
  await page.getByRole('link', { name: 'End review' }).click();
  await page.getByRole('link', { name: 'Progress', exact: true }).click();
  await expect(page.locator('.page-title')).toContainText(
    nTopics + ' topics completed',
  );
  const formatted = total.toLocaleString('en-CA');
  await expect(page.locator('.summary p')).toHaveText(
    formatted + ' of ' + formatted + ' cards seen',
  );
  const progress = page.locator('.summary progress');
  await expect(progress).toHaveAttribute('max', String(total));
  await expect(progress).toHaveAttribute('value', String(total));
  await page.getByLabel('Deck status').selectOption('complete');
  await fits(page);
  await page.getByRole('link', { name: 'Saved', exact: true }).click();
  await expect(page.locator('main .topic-row')).toHaveCount(40);
  await page.getByLabel('Search bookmarks').fill('inappropriate guilt');
  await expect(
    page.locator('main a[href="#/read/' + queryId + '"]'),
  ).toBeVisible();
  await button(page, 'Study settings').click();
  await page.getByRole('button', { name: /^Hidden cards/ }).click();
  await expect(page.locator('.hidden-row')).toHaveCount(30);
  await page.getByLabel('Find a hidden card').fill('inappropriate guilt');
  await expect(
    page.locator('.hidden-row a[href="#/read/' + queryId + '"]'),
  ).toBeVisible();
  await fits(page);
});
