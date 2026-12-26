import { expect, test } from '@playwright/test';
import { button, card, fits, learner, signIn, state, visit } from './browser';
import { guides } from '../lib/guides';
import { doses } from '../lib/doses';

test('dose comparisons keep the selected medication class across screens and back navigation', async ({
  page,
  context,
}) => {
  const user = learner();
  await signIn(context, user);
  const chart = page.locator('figure.dose-grid');
  for (const [topic, guide] of Object.entries(doses)) {
    await visit(page, 'read/' + topic);
    await page.setViewportSize({ width: 320, height: 680 });
    for (const [index, view] of guide.views.entries()) {
      const choice = chart.getByLabel('Medication class');
      await choice.selectOption(String(index));
      await expect(chart.locator('.dose-line')).toHaveCount(view.rows.length);
      await expect(chart.locator('.dose-line').first()).toContainText(
        view.rows[0][0],
      );
      await fits(page);
    }
    await page.setViewportSize({ width: 1366, height: 800 });
    const name = guide.views.at(-1)!.name;
    await expect(
      chart.getByRole('button', { name, exact: true }),
    ).toHaveAttribute('aria-pressed', 'true');
    const dest = guide.views.at(-1)!.rows[0][4];
    await chart.locator('.dose-line').first().click();
    await expect(card(page, dest)).toBeInViewport();
    await expect(card(page, dest).locator('details')).toHaveAttribute(
      'open',
      '',
    );
    await page.goBack();
    await expect(
      chart.getByRole('button', { name, exact: true }),
    ).toHaveAttribute('aria-pressed', 'true');
    await fits(page);
  }
  expect((await state(page, user)).revision).toBe(0);
});

test('linked comparisons, Mini-Cog, timelines and ECT layouts fit a narrow phone', async ({
  page,
  context,
}) => {
  test.setTimeout(125000);
  const user = learner();
  await signIn(context, user);
  await page.setViewportSize({ width: 320, height: 680 });
  const chart = page.locator('figure.illustration');
  for (const [topic, guide] of Object.entries(guides)) {
    await visit(page, 'read/' + topic);
    for (const view of guide.views) {
      await chart.getByRole('button', { name: view.name, exact: true }).click();
      await expect(chart.locator('.reference-grid a')).toHaveCount(
        view.rows.length,
      );
      await expect(chart.locator('.reference-grid a').first()).toHaveAttribute(
        'href',
        '#/read/' + view.rows[0][2],
      );
      await fits(page);
    }
  }
  await visit(page, 'read/geriatrics/cognitive-testing');
  await expect(chart.locator('tbody td')).toHaveText([
    'Positive',
    'Positive',
    'Negative',
    'Positive',
    'Negative',
    'Negative',
  ]);
  await fits(page);
  await visit(page, 'read/substances/withdrawal');
  await expect(chart).toContainText('6–48 h');
  await fits(page);
  await visit(page, 'read/ect/placement');
  await expect(chart).toContainText('6×');
  await expect(chart.locator('.protocol strong')).toHaveText([
    'First line',
    'First line',
  ]);
  await fits(page);
  await button(page, 'Bifrontal').click();
  await expect(chart).toContainText('1.5×');
  await expect(chart.locator('.protocol strong')).toHaveText([
    'First line',
    'Second line',
  ]);
  await fits(page);
  await button(page, 'Bitemporal').click();
  await expect(chart.locator('.protocol strong')).toHaveText(['Second line']);
  await chart.locator('.protocol').click();
  await expect(card(page, 'depression/ect/second')).toBeInViewport();
  await page.goBack();
  await expect(button(page, 'Bitemporal')).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  expect((await state(page, user)).revision).toBe(0);
});

test('figures are linked to real notes and never grade a card', async ({
  page,
  context,
}) => {
  test.setTimeout(100000);
  const id = learner();
  await signIn(context, id);
  await visit(page, 'read/studies/tads');
  const chart = page.locator('figure.illustration');
  await expect(chart).toContainText('71%');
  await expect(chart).toContainText('439');
  await button(page, 'Week 18').click();
  await expect(chart).toContainText('327');
  await expect(chart).not.toContainText('Placebo');
  await button(page, 'Week 36').click();
  await expect(chart).toContainText('86%');
  await chart.locator('.figure-foot a').click();
  await expect(card(page, 'studies/tads/catchup')).toBeInViewport();
  await page.setViewportSize({ width: 320, height: 710 });
  const destinations = [
    'psychotherapy/brief',
    'psychotherapy/restructuring',
    'neuroscience/memory',
    'studies/catie',
    'studies/youth',
    'studies/star-d',
    'studies/step-bd',
    'research/diagnosis',
  ];
  for (const topic of destinations) {
    await visit(page, 'read/' + topic);
    await expect(chart).toBeVisible();
    for (const option of await chart.locator('button[aria-pressed]').all()) {
      await option.click();
      await expect(option).toHaveAttribute('aria-pressed', 'true');
      await fits(page);
    }
    await fits(page);
  }
  await button(page, 'PPV').click();
  await expect(chart.locator('.hit')).toContainText('TP');
  await expect(chart.locator('.base')).toContainText('FP');
  await button(page, 'Sensitivity').click();
  await expect(chart.locator('.base')).toContainText('FN');
  expect((await state(page, id)).revision).toBe(0);
});
test('source filters work on both small and large screens', async ({
  page,
}) => {
  await visit(page, 'sources');
  await page.getByRole('button', { name: /Landmark studies/ }).click();
  await expect(page.locator('.publication').first()).toContainText('CATIE');
  await expect(page.locator('.article-group')).toHaveCount(1);
  const publications = page.locator('.publication');
  const first = await publications.count();
  await button(page, 'Show more').click();
  expect(await publications.count()).toBeGreaterThan(first);
  await page.setViewportSize({ width: 390, height: 844 });
  await page
    .getByLabel('Source category', { exact: true })
    .selectOption('Canadian guidance');
  const input = page.getByLabel('Find a source');
  await input.fill('CADDRA');
  await expect(publications.first()).toContainText('CADDRA 2026');
  await input.fill('Lieberman CATIE');
  await button(page, 'Search all sources').click();
  await expect(publications.first()).toContainText('CATIE');
  await fits(page);
});

test('forest plots keep outcome, direction and ranges when moving between mobile and desktop', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 690 });
  await visit(page, 'read/studies/cipriani');
  const forest = page.locator('figure.forest');
  await expect(forest.getByRole('heading')).toContainText('Higher odds');
  const rows = forest.locator('dl .interval-row');
  await expect(rows).toHaveCount(5);
  await expect(rows.first()).toContainText('2.13 (1.89 to 2.41)');
  await forest.getByRole('button', { name: 'Show all 21 drugs' }).click();
  await expect(rows).toHaveCount(21);
  await expect(forest.locator('.favours')).toHaveCount(21);
  await fits(page);
  await forest.getByRole('button', { name: 'All-cause dropout' }).click();
  await expect(forest.getByRole('heading')).toContainText('Lower odds');
  await expect(rows.first()).toContainText('Agomelatine');
  await expect(forest.locator('.crosses')).toHaveCount(18);
  await expect(forest.locator('.favours')).toHaveCount(2);
  await expect(forest.locator('.opposes')).toHaveCount(1);
  await fits(page);
  await page.setViewportSize({ width: 1280, height: 880 });
  await forest.getByRole('link', { name: 'Results' }).click();
  await expect(card(page, 'studies/cipriani/withdrawal')).toBeInViewport();
  await page.goBack();
  await expect(rows).toHaveCount(21);
  await expect(
    forest.getByRole('button', { name: 'All-cause dropout' }),
  ).toHaveAttribute('aria-pressed', 'true');
  await forest.getByRole('button', { name: 'Show key results' }).click();
  await expect(rows).toHaveCount(5);
  await visit(page, 'read/studies/cutlass');
  await expect(forest.locator('.crosses')).toHaveCount(2);
  await forest.getByRole('button', { name: 'Symptoms' }).click();
  await expect(rows.last()).toContainText('−4.93 (−8.82 to −1.05)');
  await expect(rows.last().locator('.favours')).toHaveCount(1);
  await page.setViewportSize({ width: 320, height: 690 });
  await fits(page);
});
