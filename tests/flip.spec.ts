import { expect, test } from '@playwright/test';
import { button, fits, learner, signIn, state, visit } from './browser';

test('a tap flips the card in both directions and only grading changes its memory', async ({
  browser,
}) => {
  const context = await browser.newContext({
    hasTouch: true,
    viewport: { width: 390, height: 844 },
    reducedMotion: 'no-preference',
  });
  try {
    const id = learner();
    await signIn(context, id);
    const page = await context.newPage();
    await visit(page, 'study/depression/episode');
    const panel = page.getByRole('group', { name: 'Flashcard' });
    await panel.evaluate((element) => {
      const calls: number[] = [];
      const start = element.animate.bind(element);
      element.animate = (...args) => {
        const animation = start(...args);
        calls.push(Number(animation.effect?.getTiming().duration));
        element.setAttribute('data-observed-motion', JSON.stringify(calls));
        return animation;
      };
    });
    const animationTiming = () =>
      panel.evaluate((el) =>
        el.getAnimations().map((a) => Number(a.effect?.getTiming().duration)),
      );
    const revision = (await state(page, id)).revision;
    const prompt = await panel.locator('h1').innerText();
    await panel.locator('h1').tap();
    await expect(page.locator('.solution')).toBeVisible();
    await expect.poll(animationTiming).toEqual([]);
    await fits(page);
    await page.locator('.solution p').first().tap();
    await expect(page.locator('.solution')).toHaveCount(0);
    await expect.poll(animationTiming).toEqual([]);
    await expect(panel).toHaveAttribute(
      'data-observed-motion',
      '[85,110,85,110]',
    );
    await expect(panel.locator('h1')).toHaveText(prompt);
    expect((await state(page, id)).revision).toBe(revision);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await panel.locator('.prompt').tap();
    await expect(page.locator('.solution')).toBeVisible();
    expect(await animationTiming()).toEqual([]);
    await expect(panel).toHaveAttribute(
      'data-observed-motion',
      '[85,110,85,110]',
    );
    await page.locator('.solution .citations button').first().tap();
    await expect(page.getByRole('dialog', { name: 'Source' })).toBeVisible();
    await button(page, 'Close').tap();
    await expect(page.locator('.solution')).toBeVisible();
    await page.locator('.solution > button.inline-link').tap();
    await expect(
      page.getByRole('dialog', { name: 'Study notes' }),
    ).toBeVisible();
    await button(page, 'Close').tap();
    await expect(page.locator('.solution')).toBeVisible();
    await panel.locator('.card-flip').tap();
    await expect(page.locator('.solution')).toHaveCount(0);
    await button(page, 'Bookmark this card').tap();
    await expect(page.locator('.solution')).toHaveCount(0);
    await expect(panel.locator('.save')).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await page.locator('.flash-top span').first().tap();
    await page.locator('.grades button').nth(2).tap();
    await expect(page.locator('.solution')).toHaveCount(0);
    await expect(panel.locator('h1')).not.toHaveText(prompt);
    const profile = await state(page, id);
    expect(profile.revision).toBe(revision + 2);
    expect(Object.keys(profile.cards).length).toBe(1);
  } finally {
    await context.close();
  }
});
test('Space turns back without recording a rating', async ({
  page,
  context,
}) => {
  const id = learner();
  await signIn(context, id);
  await visit(page, 'study/psychotherapy/brief');
  const before = await state(page, id);
  for (let i = 0; i < 2; i++) {
    await page.keyboard.press('Space');
    await expect(page.locator('.solution')).toBeVisible();
    await page.keyboard.press('Space');
    await expect(page.locator('.solution')).toHaveCount(0);
  }
  expect((await state(page, id)).revision).toEqual(before.revision);
});
