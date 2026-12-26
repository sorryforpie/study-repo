import { expect, test } from '@playwright/test';
import { button, card, fits, learner, mutate, signIn, visit } from './browser';

test.beforeEach(async ({ context }) => {
  await signIn(context, learner());
});
test('curriculum, section filters and reading navigation', async ({ page }) => {
  await visit(page);
  await expect(page.locator('.tile')).toHaveCount(33);
  await page.getByLabel('Filter curriculum').selectOption('Treatments');
  await expect(page.locator('.tile')).toHaveCount(5);
  await button(page, 'List view').click();
  await page.getByRole('link', { name: /^Psychotherapy/ }).click();
  await expect(
    page.getByRole('heading', { name: 'Psychotherapy', exact: true }),
  ).toBeVisible();
  await expect(page.locator('.section-top p')).toHaveCount(0);
  await page.getByLabel('Find a topic').fill('DBT');
  await expect(
    page.locator('a[href="#/read/psychotherapy/dbt"]'),
  ).toBeVisible();
  await page.locator('a[href="#/read/psychotherapy/dbt"]').click();
  await expect(page.locator('main article').first()).toBeVisible();
  await page.locator('.pager a').last().click();
  await expect(page).not.toHaveURL(/\/dbt$/);
  await page.getByRole('link', { name: 'CanPrep Psychiatry home' }).click();
  await expect(page.locator('.tiles')).toHaveClass(/list/);
  await button(page, 'Grid view').click();
});
test('search shortcuts, clinical aliases, cross-references and comparisons', async ({
  page,
}) => {
  await visit(page);
  for (const shortcut of ['Control+k', 'Meta+k']) {
    await page.keyboard.press(shortcut);
    const query = page.getByRole('combobox', { name: 'Search notes' });
    await expect(query).toBeFocused();
    await query.fill('bipolar 2');
    await expect(page.locator('#hit0')).toHaveAttribute(
      'href',
      '#/read/bipolar/bipolar-two',
    );
    await query.press('ArrowDown');
    await expect(query).toHaveAttribute('aria-activedescendant', 'hit1');
    await query.press('ArrowUp');
    await query.press('Enter');
    await expect(page).toHaveURL(/bipolar\/bipolar-two$/);
    await expect(page.getByRole('dialog')).toHaveCount(0);
  }
  await page.getByTitle('Search curriculum').click();
  const search = page.getByRole('combobox', { name: 'Search notes' });
  await search.fill('citalopram');
  await page.getByLabel('Search in section').selectOption('pharmacology');
  await expect(page.locator('.result-count')).toHaveText(/results?/);
  await page.getByTitle('Filter by source').click();
  await page.getByLabel('Find a source').fill('CANMAT 2023');
  await expect(page.locator('#hit0')).toContainText('CANMAT 2023');
  await page.getByLabel('Find a source').press('Enter');
  await expect(search).toHaveValue('citalopram');
  await expect(page.locator('.source-filter')).toContainText('CANMAT 2023');
  const target = 'depression/antidepressants/citalopram';
  await page
    .locator('a[href="#/read/' + target + '"]')
    .first()
    .click();
  const hit = card(page, target);
  await expect(hit).toBeInViewport();
  await expect(hit.locator('details')).toHaveAttribute('open', '');
  await expect(hit.locator('details')).toContainText('20–40');
  await expect(
    hit.locator('.concept-links a[href="#/read/pharmacology/ssri"]'),
  ).toHaveCount(1);
  await hit
    .locator('.citations button')
    .filter({ hasText: 'CANMAT 2023' })
    .first()
    .click();
  await expect(page.getByRole('dialog')).toContainText(
    'Management of major depressive disorder',
  );
  await button(page, 'Browse concepts').click();
  await expect(page.locator('.source-filter')).toContainText('CANMAT 2023');
  await page.getByTitle('Filter by source').click();
  await page.keyboard.press('Escape');
  await expect(search).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
});
test('phone search advances in place and resets position and selection on a new query', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await visit(page);
  await page.getByTitle('Search curriculum').click();
  const input = page.getByLabel('Search notes');
  await input.fill('depression');
  await expect(page.locator('.result-count')).toHaveText(/results/);
  const next = button(page, 'Show more');
  await expect(page.locator('#hits [role=option]')).toHaveCount(30);
  await expect(next).not.toBeInViewport();
  await next.click();
  await expect(input).toBeFocused();
  await expect(input).toHaveAttribute('aria-activedescendant', 'hit30');
  await expect(page.locator('#hit30')).toBeInViewport();
  await input.press('ArrowDown');
  await expect(input).toHaveAttribute('aria-activedescendant', 'hit31');
  await input.fill('bipolar vs borderline');
  await expect(input).toHaveAttribute('aria-activedescendant', 'hit0');
  await expect(page.locator('#hit0')).toBeInViewport();
  await expect(page.locator('#hit0')).toHaveAttribute(
    'href',
    '#/read/bipolar/differential/pattern',
  );
  await input.press('Enter');
  await expect(card(page, 'bipolar/differential/pattern')).toBeInViewport();
  await fits(page);
});
test('Back restores the previous result and its filters without adding the query to the URL', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await visit(page);
  await page.getByTitle('Search curriculum').click();
  const query = page.getByLabel('Search notes');
  await query.fill('depression');
  await page.getByLabel('Search in section').selectOption('depression');
  await page.getByTitle('Filter by source').click();
  await page.getByLabel('Find a source').fill('CANMAT 2023');
  await page.locator('#hit0').click();
  await expect(page.locator('.result-count')).toHaveText(/results/);
  await button(page, 'Show more').click();
  const selected = page.locator('#hit31');
  const link = await selected.getAttribute('href');
  await selected.click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect(new URL(page.url()).hash).toBe(link);
  await page.goBack();
  await expect(query).toBeFocused();
  await expect(query).toHaveValue('depression');
  await expect(page.getByLabel('Search in section')).toHaveValue('depression');
  await expect(page.locator('.source-filter')).toContainText('CANMAT 2023');
  await expect(selected).toBeInViewport();
  await expect(selected).toHaveAttribute('aria-selected', 'true');
  await expect(selected).toHaveAttribute('href', link!);
  expect(new URL(page.url()).search).toBe('');
  expect(
    await page.evaluate(() => JSON.stringify(history.state)),
  ).not.toContain('depression');
  await query.press('Escape');
  await page.getByTitle('Search curriculum').click();
  await expect(query).toHaveValue('');
  await expect(page.getByLabel('Search in section')).toHaveValue('');
});
test('sources show publications and retain access to the associated cards', async ({
  page,
}) => {
  await visit(page, 'sources');
  await expect(page.locator('main')).not.toContainText(
    /personal notes|master summary notes|exam random facts/i,
  );
  const search = page.getByLabel('Find a source');
  await search.fill('CADDRA');
  await expect(page.locator('.publication').first()).toContainText('CADDRA');
  await page.locator('.publication button').first().click();
  await expect(page.locator('.hits [role=option]').first()).toBeVisible();
  await expect(page.locator('.source-filter')).toContainText('CADDRA');
  await button(page, 'Clear source filter').click();
  await page.getByLabel('Search notes').fill('zxq929829099');
  await expect(page.locator('.search-empty')).toBeVisible();
  await button(page, 'Clear search').click();
  await expect(page.locator('#hit0')).toContainText('Depressive disorders');
  await fits(page);
});
test('bookmarks persist through navigation and hiding never removes the reading', async ({
  page,
}) => {
  await visit(page, 'read/depression/episode');
  const c = card(page);
  await mutate(page, () =>
    c.getByRole('button', { name: /^Bookmark / }).click(),
  );
  await mutate(page, () =>
    c.getByRole('button', { name: /^Hide card/ }).click(),
  );
  await expect(c).toContainText('At least five of nine');
  await expect(c.getByRole('button', { name: /^Restore card/ })).toBeVisible();
  await mutate(page, () => button(page, 'Undo').click());
  await page.getByRole('link', { name: 'Saved', exact: true }).click();
  await expect(page.locator('main .topic-row')).toHaveCount(1);
  await page.reload();
  await page.locator('main .topic-row a').click();
  await expect(c).toBeInViewport();
  await expect(c.locator('button.save')).toHaveAttribute(
    'aria-pressed',
    'true',
  );
});
test('bookmarks and hidden cards can be searched by answer and restored after filtering', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await visit(page, 'read/depression/episode');
  for (const key of [
    'threshold',
    'anchor',
    'body',
    'weight',
    'cognition',
    'death',
  ]) {
    const concept = card(page, 'depression/episode/' + key);
    await mutate(page, () =>
      concept.getByRole('button', { name: /^Bookmark / }).click(),
    );
    await mutate(page, () =>
      concept.getByRole('button', { name: /^Hide card/ }).click(),
    );
  }
  await page.getByRole('link', { name: 'Saved', exact: true }).click();
  const bookmarks = page.getByLabel('Search bookmarks');
  await bookmarks.fill('worthlessness');
  const results = page.locator('main .topic-row');
  await expect(results).toHaveCount(2);
  await expect(results.filter({ hasText: 'Cognitive symptoms' })).toHaveCount(
    1,
  );
  await expect(results.filter({ hasText: 'Symptom threshold' })).toHaveCount(1);
  await bookmarks.fill('inappropriate guilt');
  await expect(results).toHaveCount(1);
  await expect(results).toContainText('Cognitive symptoms');
  await fits(page);
  await results.locator('a').click();
  await expect(card(page, 'depression/episode/cognition')).toBeInViewport();
  await page.goBack();
  await expect(bookmarks).toHaveValue('inappropriate guilt');
  await button(page, 'Study settings').click();
  await page.getByRole('button', { name: /^Hidden cards/ }).click();
  const hidden = page.getByLabel('Find a hidden card');
  await hidden.fill('inappropriate guilt');
  await expect(page.locator('.hidden-row')).toHaveCount(1);
  await fits(page);
  await mutate(page, () => page.locator('.hidden-row .restore-card').click());
  await expect(page.getByRole('dialog')).toContainText('No matching cards.');
  await hidden.fill('');
  await expect(page.locator('.hidden-row')).toHaveCount(5);
  await button(page, 'Close').click();
  await expect(results).toHaveCount(1);
  await mutate(page, () =>
    results.getByRole('button', { name: /Remove bookmark/ }).click(),
  );
  await expect(page.locator('main')).toContainText('No matching bookmarks.');
  await bookmarks.fill('');
  await expect(results).toHaveCount(5);
});
for (const legacy of [false, true])
  test(
    'back and forward restore curriculum filters and a long reading position' +
      (legacy ? ' without Navigation API' : ''),
    async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      if (legacy)
        await page.addInitScript(() =>
          Object.defineProperty(window, 'navigation', { value: undefined }),
        );
      await visit(page);
      await page.getByLabel('Filter curriculum').selectOption('Treatments');
      await page.getByRole('link', { name: /^Psychotherapy/ }).click();
      await page.getByLabel('Find a topic').fill('DBT');
      await page.locator('a[href="#/read/psychotherapy/dbt"]').click();
      const row = page.locator('main article').nth(8);
      await row.scrollIntoViewIfNeeded();
      await row.locator('h3 a').focus();
      const position = await page.evaluate(() => window.scrollY);
      expect(position).toBeGreaterThan(600);
      await row.locator('h3 a').click();
      await expect(page.locator('.concept.selected')).toBeInViewport();
      await page.goBack();
      await expect(page.locator('.concept.selected')).toHaveCount(0);
      await expect
        .poll(() =>
          page.evaluate(async () => {
            // Check after the router and native fragment restoration have finished.
            await new Promise<void>((done) =>
              requestAnimationFrame(() => requestAnimationFrame(() => done())),
            );
            return window.scrollY;
          }),
        )
        .toBeCloseTo(position, -1);
      await page.goBack();
      await expect(page.getByLabel('Find a topic')).toHaveValue('DBT');
      await page.goBack();
      await expect(page.getByLabel('Filter curriculum')).toHaveValue(
        'Treatments',
      );
      await page.goForward();
      await expect(page.getByLabel('Find a topic')).toHaveValue('DBT');
    },
  );

test('progress preserves an expanded deck when returning from a reading', async ({
  page,
}) => {
  await visit(page, 'progress');
  const group = page
    .locator('.deck-list details')
    .filter({ hasText: 'Psychotherapy' })
    .first();
  await group.locator('summary').click();
  await group
    .getByRole('link', { name: /Dialectical behaviour therapy/ })
    .click();
  await expect(page).toHaveURL(/psychotherapy\/dbt$/);
  await page.goBack();
  await expect(
    group.getByRole('link', { name: /Dialectical behaviour therapy/ }),
  ).toBeInViewport();
});

for (const legacy of [false, true]) {
  test(
    'fast typing and Enter open only the latest search result ' +
      (legacy ? 'without workers' : 'in a worker'),
    async ({ page }) => {
      if (legacy)
        await page.addInitScript(() =>
          Object.defineProperty(window, 'Worker', { value: undefined }),
        );
      const workers: string[] = [];
      page.on('worker', (worker) => workers.push(worker.url()));
      await visit(page);
      await page.keyboard.press('Control+k');
      const input = page.getByLabel('Search notes');
      await input.fill('psy');
      await input.fill('psychosis');
      await input.fill('clozapine bloodwork frequency');
      await input.press('Enter');
      const target = 'antipsychotics/clozapine-anc/schedule';
      await expect(card(page, target)).toBeInViewport();
      expect(new URL(page.url()).hash).toBe('#/read/' + target);
      if (!legacy)
        expect(workers.some((url) => url.includes('/workers/'))).toBe(true);
      await page.goBack();
      await expect(input).toBeFocused();
      await expect(input).toHaveValue('clozapine bloodwork frequency');
      await expect(page.locator('#hit0')).toHaveAttribute(
        'href',
        '#/read/' + target,
      );
      await expect(page.locator('.result-count')).toHaveText(/results?/);
      await input.fill('CATIE');
      await input.fill('sertraline dose for OCD');
      await expect(page.locator('#hit0')).toHaveAttribute(
        'href',
        '#/read/ocd/medication/sertraline',
      );
      await page.keyboard.press('Escape');
      await expect(page.getByRole('dialog')).toHaveCount(0);
    },
  );
}
