import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {
  button,
  cardId,
  fits,
  learner,
  mutate,
  signIn,
  state,
  visit,
} from './browser';

const article = 'wiki/depression/episode';
const pageTitle = 'Major depressive disorder';
const bookmark = 'Bookmark ' + pageTitle;
const open = (page: Page) =>
  page.getByRole('heading', { level: 1, name: pageTitle, exact: true });

test('Wiki coexists with Study, follows topic links and opens the cited works and their study concepts', async ({
  page,
}) => {
  await visit(page);
  await page.locator('.main-nav').getByRole('link', { name: 'Wiki' }).click();
  await expect(page.locator('.wiki-grid a')).toHaveCount(33);
  await page.locator('a[href="#/wiki/depression"]').click();
  await page.getByRole('link', { name: pageTitle, exact: true }).click();
  await expect(open(page)).toBeVisible();
  await expect(page).toHaveTitle(pageTitle + ' · CanPrep Psychiatry');
  await expect(page.locator('.wiki-prose .concept')).toHaveCount(0);
  await expect(page.locator('.wiki-prose table').first()).toContainText(
    'Appetite or weight',
  );
  await page.locator('.wiki-lead .wiki-cite').first().click();
  const sheet = page.getByRole('dialog', { name: 'Passage references' });
  await expect(sheet).toContainText('DSM-5-TR');
  await expect(sheet).not.toContainText(/personal notes|master summary/i);
  await sheet.locator('a[href="#/read/' + cardId + '"]').click();
  await expect(page.locator('[id="' + cardId + '"]')).toBeInViewport();
  await page.locator('.wiki-shortcut').click();
  await expect(open(page)).toBeVisible();
  await page
    .locator('.wiki-side nav')
    .getByRole('link', { name: 'Clinical specifiers' })
    .click();
  await expect(
    page.locator('.wiki-prose h2').filter({ hasText: 'Clinical specifiers' }),
  ).toBeInViewport();
  await page
    .locator('.wiki-side nav')
    .getByRole('link', { name: 'References' })
    .click();
  await expect(page.locator('.wiki-bibliography')).toBeInViewport();
  await page.locator('.wiki-bibliography button').first().click();
  await expect(page.getByRole('dialog', { name: 'Source' })).toBeVisible();
  await button(page, 'Close').click();
  await page.locator('.wiki-top').click();
  await expect(open(page)).toBeInViewport();
  await page
    .locator('.wiki-prose a[href="#/wiki/depression/safety"]')
    .first()
    .click();
  await expect(page).toHaveURL(/wiki\/depression\/safety$/);
  await expect(page.locator('.wiki-prose')).toBeVisible();
  await page.locator('.main-nav').getByRole('link', { name: 'Study' }).click();
  await expect(page.locator('.tiles')).toBeVisible();
});

test('related reading opens the linked article and Back preserves the expanded list', async ({
  page,
}) => {
  await visit(page, article);
  await page
    .locator('.wiki-side nav')
    .getByRole('link', { name: 'Related articles' })
    .press('Enter');
  const list = page.getByRole('navigation', { name: 'Related articles' });
  await expect(list).toBeInViewport();
  const links = list.getByRole('link');
  await expect(links).toHaveCount(4);
  const expand = list.getByRole('button', { name: /Show all/ });
  const count = Number((await expand.innerText()).match(/\d+/)?.[0]);
  expect(count).toBeGreaterThan(4);
  await expand.press('Enter');
  await expect(links).toHaveCount(count);
  const title = await links.nth(4).innerText();
  await links.nth(4).click();
  await expect(
    page.getByRole('heading', { name: title, level: 1, exact: true }),
  ).toBeVisible();
  await page.goBack();
  await expect(open(page)).toBeVisible();
  await expect(links).toHaveCount(count);
  await expect(links.nth(4)).toBeInViewport();
  await list.getByRole('button', { name: 'Show fewer' }).click();
  await expect(links).toHaveCount(4);
});

test('a citation compares exact formulations and focuses the matching source in the same sheet', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 680 });
  await visit(page, 'wiki/depression/antidepressants/bupropion');
  await page.locator('.wiki-match .wiki-cite').click();
  const sheet = page.getByRole('dialog', { name: 'Passage references' });
  await sheet.getByText('Compare sources · Bupropion', { exact: true }).click();
  const table = sheet.locator('dl');
  await expect(table).toContainText('300 mg once daily');
  await expect(table).toContainText('150–450 mg/day');
  await table.getByRole('button').first().click();
  await expect(sheet.locator('#wiki-work-wellxl26')).toBeFocused();
  await expect(sheet.locator('#wiki-work-wellxl26')).toBeInViewport();
  const close = sheet.getByRole('button', { name: 'Close' });
  await expect(close).toBeInViewport();
  expect(
    await sheet.evaluate((el) => el.scrollWidth - el.clientWidth),
  ).toBeLessThanOrEqual(1);
  await close.click();
  await expect(sheet).toHaveCount(0);
  await expect(page.locator('.wiki-match')).toBeInViewport();
});

test('chapter filters keep a matched alias on return from reading on a small phone', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 680 });
  await visit(page, 'wiki/substances');
  const filter = page.getByRole('searchbox', { name: 'Find an article' });
  const entries = page.locator('.chapter-entries article');
  await expect(entries).toHaveCount(45);
  await filter.fill('Suboxone');
  await expect(entries).toHaveCount(1);
  await entries
    .getByRole('link', { name: 'Sublingual buprenorphine', exact: true })
    .click();
  await expect(page.locator('.wiki-prose')).toBeVisible();
  await page.goBack();
  await expect(filter).toHaveValue('Suboxone');
  await expect(entries).toHaveCount(1);
  await filter.fill('no-such-article');
  await expect(page.getByText('No matching articles.')).toBeVisible();
  await filter.clear();
  await expect(entries).toHaveCount(45);
  await fits(page);
});

test('bookmarks and article reviews use the learner profile and original memory keys', async ({
  page,
  context,
}) => {
  const id = learner();
  await signIn(context, id);
  await visit(page, article);
  await mutate(page, () => button(page, bookmark).click());
  await page.getByRole('link', { name: 'Saved', exact: true }).click();
  const saved = page.locator('main a[href="#/' + article + '"]');
  await expect(saved).toContainText('Wiki · Depressive disorders');
  await page.reload();
  await saved.click();
  await expect(open(page)).toBeVisible();
  await page.locator('.wiki-side .primary').click();
  await expect(page).toHaveURL(/study\/wiki\/depression\/episode$/);
  await expect(page.locator('.session-nav')).toContainText(pageTitle);
  await page.locator('.prompt h1').click();
  await expect(
    page.getByRole('link', { name: 'Read in Wiki' }),
  ).toHaveAttribute('href', '#/wiki/' + cardId);
  const question = await page.locator('.prompt h1').innerText();
  await page.locator('.wiki-from-card').click();
  await expect(page.locator('.wiki-match')).toBeInViewport();
  await page.goBack();
  await expect(page.locator('.prompt h1')).toHaveText(question);
  await expect(button(page, 'Flip back')).toBeVisible();
  expect((await state(page, id)).cards).toEqual({});
  await mutate(page, () => page.locator('.grades button').nth(2).click());
  await page.getByRole('link', { name: 'End review' }).click();
  await expect(open(page)).toBeVisible();
  const p = await state(page, id);
  expect(p.saved).toEqual([article]);
  expect(Object.keys(p.cards)).toEqual([cardId]);
  expect(p.cards[cardId].reps).toBe(1);
  await visit(page, 'read/depression');
  await expect(page.locator('.reading-nav .deck-info')).toContainText(/1 of/);
  await visit(page, 'study/depression/episode');
  await page.locator('.prompt').click();
  await expect(page.locator('.wiki-from-card')).not.toHaveAttribute(
    'href',
    '#/wiki/' + cardId,
  );
  await page.locator('.wiki-from-card').click();
  await expect(page.locator('.wiki-match')).toBeInViewport();
  expect((await state(page, id)).revision).toBe(p.revision);
  await page.goBack();
  await expect(page.locator('.grades')).toBeVisible();
  await expect(page.locator('.wiki-from-card')).not.toHaveAttribute(
    'href',
    '#/wiki/' + cardId,
  );
  expect((await state(page, id)).revision).toBe(p.revision);
});

test('ending an article review returns to the same passage on a phone', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const path = 'wiki/depression/features/~heading';
  await visit(page, path);
  const heading = page.getByRole('heading', {
    level: 2,
    name: 'Clinical specifiers',
  });
  await expect(heading).toBeInViewport();
  await page.evaluate(() => window.scrollBy(0, 275));
  const before = await page.evaluate(() => window.scrollY);
  expect(before).toBeGreaterThan(400);
  for (const keyboard of [false, true]) {
    await page.locator('.wiki-side .primary').click();
    await expect(page.locator('.prompt')).toBeVisible();
    const end = page.getByRole('link', { name: 'End review' });
    await expect(end).toHaveAttribute('href', '#/' + path);
    if (keyboard) await page.keyboard.press('Escape');
    else await end.click();
    await expect(open(page)).toBeVisible();
    await expect
      .poll(() => page.evaluate(() => window.scrollY))
      .toBeCloseTo(before, -1);
  }
  await visit(page, 'study/' + article);
  await page.reload();
  await page.getByRole('link', { name: 'End review' }).click();
  await expect(open(page)).toBeInViewport();
});

test('Wiki search retains scope, finds prose at the right passage, and restores the result on Back', async ({
  page,
}) => {
  await visit(page, 'wiki');
  await button(page, 'Search the Wiki').click();
  const input = page.getByRole('combobox', { name: 'Search Wiki' });
  await expect(input).toBeFocused();
  await input.fill('MDD');
  await expect(page.locator('#hit0')).toHaveAttribute('href', '#/' + article);
  await button(page, 'Study').click();
  await expect(page.getByLabel('Search notes')).toHaveValue('MDD');
  await expect(page.locator('#hit0')).toHaveAttribute('href', /^#\/read\//);
  await button(page, 'Wiki').click();
  await page.getByLabel('Search in section').selectOption('depression');
  const phrase = 'Most symptoms occur nearly every day';
  await input.fill('"' + phrase + '"');
  await input.press('Enter');
  await expect(page.locator('.wiki-match')).toBeInViewport();
  await expect(page.locator('.wiki-match')).toContainText(phrase);
  await page.goBack();
  await expect(input).toHaveValue('"' + phrase + '"');
  await expect(page.getByLabel('Search in section')).toHaveValue('depression');
  await input.fill('MDD');
  await page.getByTitle('Filter by source').click();
  await page.getByLabel('Find a source').fill('DSM-5-TR');
  await expect(page.locator('#hit0')).toContainText('DSM-5-TR');
  await page.getByLabel('Find a source').press('Enter');
  await expect(page.locator('#hit0')).toHaveAttribute('href', '#/' + article);
  await input.press('Enter');
  await expect(open(page)).toBeVisible();
});

test('Wiki search opens the matching formulation and edition inside a source comparison', async ({
  page,
}) => {
  await visit(page, 'wiki');
  await button(page, 'Search the Wiki').click();
  const input = page.getByLabel('Search Wiki');
  await input.fill(
    '"immediate-release schizophrenia treatment usually starts"',
  );
  await input.press('Enter');
  const line = page.locator('.wiki-compare details[open] .wiki-match');
  await expect(line).toBeInViewport();
  await expect(line).toContainText('25 mg twice daily');
  await expect(line).toContainText('Auro-Quetiapine');
  await expect(page.locator('.wiki-compare details[open]')).toHaveCount(1);
  await page.reload();
  await expect(line).toBeInViewport();
  await line.getByRole('button').first().click();
  await expect(page.getByRole('dialog', { name: 'Source' })).toBeVisible();
  await fits(page);
});

test('Wiki search can filter clinical sources during an outage and retry full text without a worker', async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, 'Worker', { value: undefined }),
  );
  let offline = true;
  await page.route('**/wiki/text.json*', (route) =>
    offline ? route.fulfill({ status: 503 }) : route.continue(),
  );
  await visit(page, 'wiki');
  await button(page, 'Search the Wiki').click();
  const input = page.getByLabel('Search Wiki');
  await input.fill('MDD');
  const retry = button(page, 'Full text unavailable · Retry');
  await expect(retry).toBeVisible();
  await page.getByTitle('Filter by source').click();
  await page.getByLabel('Find a source').fill('DSM-5-TR');
  await expect(page.locator('#hit0')).toContainText('DSM-5-TR');
  await page.getByLabel('Find a source').press('Enter');
  await expect(page.locator('#hit0')).toHaveAttribute('href', '#/' + article);
  await expect(retry).toBeVisible();
  offline = false;
  await retry.click();
  await expect(retry).toHaveCount(0);
  await expect(page.locator('#hit0 p')).toBeVisible();
  await expect(input).toHaveValue('MDD');
});

test('A–Z and mobile contents fit compact screens and retain the index selection', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await visit(page, 'wiki');
  await button(page, 'A–Z').click();
  await button(page, 'M').click();
  await page.locator('.wiki-az a[href="#/' + article + '"]').click();
  await expect(open(page)).toBeVisible();
  await page
    .locator('.wiki-jump select')
    .selectOption({ label: 'Clinical specifiers' });
  await expect(
    page.locator('.wiki-prose h2').filter({ hasText: 'Clinical specifiers' }),
  ).toBeInViewport();
  await page.goBack();
  await expect(open(page)).toBeInViewport();
  await page.goBack();
  await expect(button(page, 'M')).toHaveAttribute('aria-pressed', 'true');
  await expect(button(page, 'A–Z')).toHaveAttribute('aria-pressed', 'true');
  await fits(page);
});

test('a chapter that failed to download retries in place without breaking Study', async ({
  page,
}) => {
  await page.route(
    '**/wiki/depression.json*',
    (r) => r.fulfill({ status: 503 }),
    { times: 1 },
  );
  await visit(page, article);
  await button(page, 'Try again').click();
  await expect(open(page)).toBeVisible();
  await expect(page.locator('.wiki-prose')).toBeVisible();
  await page.locator('.wiki-study-link').first().click();
  await expect(page).toHaveURL(/read\/depression\/episode$/);
});

test('predictive values respond to prevalence with fixed sensitivity and specificity', async ({
  page,
}) => {
  await page.setViewportSize({ width: 345, height: 800 });
  await page.emulateMedia({ colorScheme: 'dark' });
  await visit(page, 'wiki/research/diagnosis');
  await expect(page.locator('.app')).toHaveClass(/night/);
  const control = page.getByRole('slider', { name: 'Prevalence' });
  const estimates = page.locator('.diagnostic-values strong');
  await expect(estimates).toHaveText(['66.7%', '98.8%']);
  await control.press('Home');
  await expect(estimates).toHaveText(['0%', '100%']);
  await control.press('ArrowRight');
  await expect(control).toHaveAttribute('aria-valuetext', '1%');
  await expect(estimates).toHaveText(['15.4%', '99.9%']);
  await page.getByRole('button', { name: 'Reset', exact: true }).click();
  await expect(estimates).toHaveText(['66.7%', '98.8%']);
  await fits(page);
});

test('the adult hypnogram changes stage and separates wakefulness from sleep', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 740 });
  for (const path of ['wiki/sleep/architecture', 'read/sleep/architecture']) {
    await visit(page, path);
    const figure = page.locator('.hypnogram');
    await expect(figure.locator('figcaption')).toHaveText(/hypnogram/i);
    await expect(figure).toContainText('longer periods of REM toward morning');
    await expect(figure).toContainText('25% of sleep');
    await figure.getByRole('button', { name: 'N3' }).click();
    await expect(figure).toContainText('20% of sleep');
    await expect(figure).toContainText('delta waves');
    await figure.getByRole('button', { name: 'Wake' }).click();
    await expect(figure).not.toContainText('% of sleep');
    await fits(page);
  }
});

test('the mood and psychosis diagram distinguishes overlap from episode duration in Study and Wiki', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.emulateMedia({ colorScheme: 'dark' });
  for (const route of [
    'wiki/psychosis/schizoaffective',
    'read/psychosis/schizoaffective',
  ]) {
    await visit(page, route);
    const plot = page.locator('.course-plot');
    const caption = plot.locator('.course-caption');
    await expect(plot.locator('.course-band b')).toHaveText('≥2 weeks');
    await expect(caption).toContainText('at least two weeks');
    await button(page, 'Schizophrenia').click();
    await expect(caption).toContainText('minority');
    await button(page, 'Mood disorder').click();
    await expect(caption).toContainText('only during');
    await expect(plot.locator('.course-band b')).toHaveCount(0);
    await fits(page);
  }
});

test('dopamine changes both motor pathways without changing the synapses', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.emulateMedia({ colorScheme: 'dark' });
  for (const path of ['wiki/neuroscience/basal', 'read/neuroscience/basal']) {
    await visit(page, path);
    const graph = page.locator('.motor-loops');
    const labels = graph.locator('.motor-node span[aria-hidden]');
    const signs = graph.locator('.motor-connection span');
    const polarity = [
      'Inhibits',
      'Inhibits',
      'Inhibits',
      'Excites',
      'Inhibits',
      'Excites',
    ];
    await expect(labels).toHaveText(['↑', '↓', '↑', '↓', '↓', '↑', '↑']);
    await expect(signs).toHaveText(polarity);
    await button(page, 'Dopamine falls').click();
    await expect(graph).toContainText('bradykinesia');
    await expect(labels).toHaveText(['↓', '↑', '↓', '↑', '↑', '↓', '↓']);
    await expect(signs).toHaveText(polarity);
    await fits(page);
  }
});

test('wiki navigation, prose, tables, references and search reflow on narrow screens', async ({
  page,
  browserName,
}) => {
  test.setTimeout(110000);
  const check = async () => {
    for (const width of [
      320, 375, 390, 541, 590, 591, 740, 741, 768, 820, 871, 980, 1024, 1031,
      1280, 1440,
    ]) {
      await page.setViewportSize({ width, height: 850 });
      await fits(page);
    }
  };
  for (const path of [
    'wiki',
    'wiki/psychotherapy',
    'wiki/research/diagnosis',
    'wiki/perinatal/zuranolone',
    'wiki/sexuality/puberty',
    'wiki/neuroscience/basal',
    article,
    'wiki/psychotherapy/cbt',
  ]) {
    await visit(page, path);
    if (path.split('/').length > 2)
      await expect(page.locator('.wiki-prose')).toBeVisible();
    await check();
    if (browserName === 'chromium') {
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      expect(results.violations.map((v) => [v.id, v.nodes[0]?.target])).toEqual(
        [],
      );
    }
  }
  await page.getByTitle('Search curriculum').click();
  await page.getByLabel('Search Wiki').fill('CBT');
  await expect(page.locator('#hit0')).toBeVisible();
  await check();
});
