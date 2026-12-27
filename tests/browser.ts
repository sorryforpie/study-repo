import { expect, type BrowserContext, type Page } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import type { Profile } from '../lib/study';

export const local = 'http://127.0.0.1:8787';
export const learner = () => randomUUID();
// Only the local QA worker receives synthetic gateway headers.
export const asUser = (id: string, name = 'Zoë Liu') => ({
  'oai-authenticated-user-id': id,
  'oai-authenticated-user-email': id + '@example.invalid',
  'oai-authenticated-user-full-name-encoding': 'percent-encoded-utf-8',
  'oai-authenticated-user-full-name': encodeURIComponent(name),
});
export async function signIn(
  context: BrowserContext,
  id: string,
  name?: string,
) {
  await context.route(local + '/api/profile**', (route) =>
    route.continue({
      headers: { ...route.request().headers(), ...asUser(id, name) },
    }),
  );
}
export async function state(page: Page, id: string) {
  const res = await page.request.get(local + '/api/profile', {
    headers: asUser(id),
  });
  expect(res.ok()).toBe(true);
  return (await res.json()) as Profile;
}
export async function visit(page: Page, path = '') {
  const response = await page.goto(local + '/#/' + path);
  if (response) expect(response.ok()).toBe(true);
  await expect(page.getByRole('main')).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
}
export async function refresh(page: Page) {
  const sync = page.waitForResponse((r) =>
    r.url().startsWith(local + '/api/profile?'),
  );
  await page.evaluate(() => window.dispatchEvent(new Event('focus')));
  await sync;
}
export const cardId = 'depression/episode/threshold';
export const button = (page: Page, name: string) =>
  page.getByRole('button', { name, exact: true });
export const card = (page: Page, id = cardId) =>
  page.locator('article[id="' + id + '"]');
export async function mutate(
  page: Page,
  action: () => Promise<unknown>,
  status = 200,
) {
  const sync = page.waitForResponse(
    (r) =>
      r.url() === local + '/api/profile' && r.request().method() === 'POST',
  );
  await action();
  const response = await sync;
  expect(response.status()).toBe(status);
  await expect(page.locator('button.save:disabled').first()).toHaveCount(0);
}
export async function fits(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  const bounds = await page.evaluate(() => {
    const root = document.documentElement;
    const elements = [
      root,
      ...document.querySelectorAll(
        'dialog[open],.modal-inner,.hits,main,.reader-layout,.panel,.main-nav,.tools,.wrap,.search-filters,.solution,.grades,.topic-row,.mobile-deck,.row-title,.pager,.deck-list a,.session-meter,.publication,.illustration,.triangle,.trial-bars,.source-lists,.figure-switch,.circuit,.record-flow,.dose-compare,.section-top,.article-title,.part-heading,.wiki-cover,.wiki-grid,.wiki-az,.wiki-side,.wiki-table,.wiki-prose,.wiki-spread,.chapter-entries,.wiki-pager,.diagnostic-table,.wiki-related-grid',
      ),
    ];
    return elements
      .filter((el) => el.scrollWidth > el.clientWidth + 2)
      .map((el) => [
        el.tagName + '.' + el.className,
        el.clientWidth,
        el.scrollWidth,
        el.textContent?.slice(0, 64),
      ])
      .slice(0, 8);
  });
  expect(bounds).toEqual([]);
}
