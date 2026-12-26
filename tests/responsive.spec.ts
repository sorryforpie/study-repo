import { devices, expect, test, type Page } from '@playwright/test';
import { button, card, fits, learner, mutate, signIn, visit } from './browser';
import AxeBuilder from '@axe-core/playwright';

const sizes = [
  { width: 320, height: 635 },
  { width: 390, height: 844 },
  { width: 667, height: 375 },
  { width: 768, height: 1024 },
  { width: 820, height: 1180 },
  { width: 1024, height: 768 },
  { width: 1366, height: 768 },
  { width: 1440, height: 900 },
];

async function allSizes(page: Page) {
  for (const size of sizes) {
    await test.step('Fit ' + size.width + ' by ' + size.height, async () => {
      await page.setViewportSize(size);
      await fits(page);
    });
  }
}
test('Windows and Mac shortcuts, iPad touch navigation and landscape reading', async ({
  browser,
  browserName,
}) => {
  test.setTimeout(110000);
  const user = learner();
  for (const name of ['Desktop Edge', 'Desktop Safari', 'iPad Pro 11']) {
    await test.step(name, async () => {
      const { userAgent, hasTouch, viewport, deviceScaleFactor } =
        devices[name];
      const context = await browser.newContext({
        userAgent,
        hasTouch,
        viewport,
        deviceScaleFactor,
        ...(hasTouch && browserName !== 'firefox' ? { isMobile: true } : {}),
      });
      try {
        await signIn(context, user);
        const page = await context.newPage();
        await visit(page);
        const windows = name === 'Desktop Edge';
        const search = page.getByTitle('Search curriculum');
        await expect(search.locator('kbd')).toHaveText(
          windows ? 'Ctrl K' : '⌘ K',
        );
        if (hasTouch) await search.tap();
        else await page.keyboard.press(windows ? 'Control+k' : 'Meta+k');
        const query = page.getByRole('combobox', { name: 'Search notes' });
        await expect(query).toBeFocused();
        await query.fill('CADDRA 2026');
        const target = page.locator('#hit0');
        await expect(target).toHaveAttribute(
          'href',
          '#/read/childhood/adhd-treatment',
        );
        if (hasTouch) await target.tap();
        else await query.press('Enter');
        const grid = page.locator('figure.dose-grid');
        await expect(grid).toBeVisible();
        await fits(page);
        if (hasTouch) {
          await grid.locator('.dose-line').first().tap();
          await expect(
            page.locator('article details[open]').first(),
          ).toBeVisible();
          await page.setViewportSize({
            width: viewport.height,
            height: viewport.width,
          });
          await fits(page);
          await page.goBack();
          await expect(grid).toBeInViewport();
          await fits(page);
        }
      } finally {
        await context.close();
      }
    });
  }
});
test('phone, landscape, tablet, laptop and desktop widths with dark mode saved', async ({
  page,
  context,
}) => {
  test.setTimeout(110000);
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  await signIn(context, learner());
  await visit(page);
  await allSizes(page);
  await mutate(page, () => button(page, 'Dark mode').click());
  await expect(page.locator('.app')).toHaveClass(/night/);
  await page.reload();
  await expect(page.locator('.app')).toHaveClass(/night/);
  await page.getByRole('link', { name: /^Depressive disorders/ }).click();
  await expect(page.locator('.topic-heading')).toBeVisible();
  await allSizes(page);
  await visit(page, 'read/depression/antidepressants/citalopram');
  const selected = card(page, 'depression/antidepressants/citalopram');
  await expect(selected).toBeInViewport();
  await expect(selected.locator('details')).toHaveAttribute('open', '');
  await allSizes(page);
  await page.setViewportSize(sizes[1]);
  await expect(page.getByTitle('Search curriculum')).toBeInViewport();
  await page.getByTitle('Search curriculum').click();
  await page.getByLabel('Search notes').fill('medication');
  await expect(page.locator('.hits a').first()).toBeVisible();
  await allSizes(page);
  await page.getByTitle('Filter by source').click();
  await page.getByLabel('Find a source').fill('Canada');
  await expect(page.locator('.source-results button').first()).toBeVisible();
  await allSizes(page);
  await button(page, 'Close').click();
  await button(page, 'Study settings').click();
  await allSizes(page);
  await button(page, 'Close').click();
  await visit(page, 'study/psychotherapy/brief');
  await allSizes(page);
  await page.locator('.reveal').click();
  await expect(page.locator('.grades button').last()).toBeEnabled();
  await allSizes(page);
  await visit(page, 'progress');
  await allSizes(page);
  await visit(page, 'sources');
  await page.getByLabel('Find a source').fill('CADDRA');
  await allSizes(page);
  expect(errors).toEqual([]);
});
async function accessibility(page: Page, label: string) {
  await test.step(label, async () => {
    await page.evaluate(() => document.fonts.ready);
    const scan = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    const violations = scan.violations.map((v) => ({
      rule: v.id,
      help: v.help,
      count: v.nodes.length,
      example: v.nodes[0]?.target,
      summary: v.nodes[0]?.failureSummary,
    }));
    expect.soft(violations, label).toEqual([]);
  });
}
test('mobile references, bookmarks and clinical illustrations meet contrast and navigation checks', async ({
  page,
  context,
}) => {
  test.setTimeout(150000);
  await signIn(context, learner());
  await page.setViewportSize(sizes[1]);
  for (const [path, label] of [
    ['read/ect/placement', 'ECT'],
    ['read/geriatrics/cognitive-testing', 'Mini-Cog'],
    ['read/psychotherapy/brief', 'Malan triangles'],
    ['read/bipolar/update', 'Phase comparisons'],
    ['read/research/diagnosis', 'Test characteristics'],
    ['read/studies/tads', 'TADS'],
    ['read/studies/cipriani', 'Cipriani forest plot'],
    ['read/studies/cutlass', 'CUtLASS forest plot'],
    ['read/childhood/adhd-treatment', 'Stimulant limits'],
    ['read/depression/antidepressants', 'Antidepressant ranges'],
    ['sources', 'Sources'],
    ['saved', 'Bookmarks'],
  ]) {
    await visit(page, path);
    await accessibility(page, label);
  }
  await mutate(page, () => button(page, 'Dark mode').click());
  await visit(page, 'read/geriatrics/cognitive-testing');
  await accessibility(page, 'Mini-Cog dark');
});
test('accessibility in the library, search, settings, notes and active recall', async ({
  page,
  context,
}) => {
  test.setTimeout(150000);
  await signIn(context, learner());
  await visit(page);
  await accessibility(page, 'Home light');
  await button(page, 'Study settings').click();
  await accessibility(page, 'Settings');
  await button(page, 'Close').click();
  await page.getByTitle('Search curriculum').click();
  await page.getByLabel('Search notes').fill('lithium toxicity');
  await expect(page.locator('.result-count')).toHaveText(/result/);
  await accessibility(page, 'Search');
  await button(page, 'Close').click();
  await page.getByRole('link', { name: /^Depressive disorders/ }).click();
  await expect(page.locator('.topic-heading')).toBeVisible();
  await accessibility(page, 'Overview');
  await page.getByRole('link', { name: /Major depressive episodes/ }).click();
  await expect(card(page)).toBeVisible();
  await accessibility(page, 'Reading');
  await page
    .getByRole('link', { name: /^Study \d+ card/ })
    .first()
    .click();
  await expect(page.locator('.reveal')).toBeVisible();
  await accessibility(page, 'Recall');
  await page.locator('.reveal').click();
  await expect(page.locator('.grades button').last()).toBeEnabled();
  await accessibility(page, 'Answer');
  await page.getByRole('link', { name: 'End review' }).click();
  await page.getByRole('link', { name: 'Progress', exact: true }).click();
  await expect(page.locator('.recap')).toBeVisible();
  await accessibility(page, 'Progress');
  await page.getByRole('link', { name: 'CanPrep Psychiatry home' }).click();
  await mutate(page, () => button(page, 'Dark mode').click());
  await page.setViewportSize(sizes[1]);
  await accessibility(page, 'Home dark mobile');
});

test('long clinical titles leave room for bookmarking on the narrowest phone', async ({
  page,
  context,
}) => {
  await signIn(context, learner());
  await page.setViewportSize(sizes[0]);
  for (const id of [
    'development/adhd',
    'childhood/child-sleep',
    'antipsychotics/prolactin',
    'stabilizers/valproate-ammonia',
  ]) {
    await visit(page, 'read/' + id);
    await expect(page.locator('main article').first()).toHaveAttribute(
      'id',
      new RegExp('^' + id + '/'),
    );
    const bookmark = page.locator('.article-title .save');
    await expect(bookmark).toBeInViewport({ ratio: 1 });
    await fits(page);
  }
});
