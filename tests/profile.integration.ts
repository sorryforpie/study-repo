// Run against the built worker with "npm run start:test" on loopback.
// The synthetic headers model the trusted Sites gateway only in local tests.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import {
  apply,
  applyUpdates,
  dayKey,
  type Mutation,
  type Change,
  type Profile,
  type ProfileUpdates,
} from '../lib/study.ts';

const origin = 'http://127.0.0.1:8787';
const endpoint = origin + '/api/profile';
const synthetic = crypto.randomUUID();
const a = synthetic + '-a',
  b = synthetic + '-b';
const makeHeaders = (id: string) =>
  id
    ? {
        'oai-authenticated-user-id': id,
        'oai-authenticated-user-email': id + '@example.invalid',
        'oai-authenticated-user-full-name-encoding': 'percent-encoded-utf-8',
        'oai-authenticated-user-full-name': encodeURIComponent(
          id === a ? 'Renée Fraser' : 'Jesse Lee',
        ),
      }
    : ({} as Record<string, string>);
const catalog = JSON.parse(
  readFileSync('content/shared.json', 'utf8'),
) as Record<string, string[]>;
const [topic, keys] = Object.entries(catalog).find(
  ([, keys]) => keys.length >= 4,
)!;
const [id, other, more] = keys;
async function load(uid: string, zone = 'America/Edmonton', known = '') {
  const res = await fetch(
    endpoint + '?' + new URLSearchParams({ zone, known }),
    { headers: makeHeaders(uid) },
  );
  assert.equal(res.status, 200);
  assert.match(res.headers.get('cache-control') ?? '', /no-store/);
  return (await res.json()) as Profile;
}
async function post(
  uid: string,
  p: Profile,
  action: Mutation,
  source = origin,
) {
  return await fetch(endpoint, {
    method: 'POST',
    headers: {
      ...makeHeaders(uid),
      'Content-Type': 'application/json',
      'X-CanPrep': 'study',
      Origin: source,
    },
    body: JSON.stringify({
      account: p.account,
      revision: p.revision,
      action,
      receipt: crypto.randomUUID(),
    }),
  });
}
async function updates(uid: string, p: Profile) {
  const query = new URLSearchParams({
    known: p.account + '-' + p.revision,
    changes: '1',
  });
  const res = await fetch(endpoint + '?' + query, {
    headers: makeHeaders(uid),
  });
  assert.equal(res.status, 200);
  assert.match(res.headers.get('cache-control') ?? '', /no-store/);
  return (await res.json()) as Profile | ProfileUpdates | null;
}
async function change(p: Profile, action: Mutation) {
  const res = await post(a, p, action);
  const body = await res.text();
  assert.equal(res.status, 200, body);
  return apply(p, JSON.parse(body) as Change);
}
void test('Sites identity, independent accounts, durable preferences, bookmarks, shared memories and visibility', async () => {
  assert.deepEqual(await load(''), { signedIn: false });
  const [laptop, phone, stranger] = await Promise.all([
    load(a),
    load(a),
    load(b),
  ]);
  assert.deepEqual(laptop, phone);
  assert.equal(laptop.name, 'Renée Fraser');
  assert.equal(laptop.prefs.zone, 'America/Edmonton');
  assert.notEqual(laptop.account, stranger.account);
  const hide = { type: 'hide', id, hidden: true } as const;
  assert.equal((await post('', laptop, hide)).status, 401);
  assert.equal((await post(b, laptop, hide)).status, 409);
  assert.equal(
    (await post(a, laptop, hide, 'https://elsewhere.invalid')).status,
    403,
  );
  assert.equal((await post(a, laptop, { ...hide, id: topic })).status, 400);
  assert.equal(
    (await post(a, laptop, { ...hide, id: 'fake/unknown/topic' })).status,
    400,
  );
  assert.equal(
    (
      await post(a, laptop, {
        type: 'prefs',
        prefs: { ...laptop.prefs, retention: 120 },
      })
    ).status,
    400,
  );
  assert.equal(
    (await post(a, laptop, { type: 'rate', id, grade: 0 as 1, reps: 0 }))
      .status,
    400,
  );
  assert.equal(await load(a, 'UTC', laptop.account + '-0'), null);

  let p = await change(laptop, {
    type: 'prefs',
    prefs: {
      ...laptop.prefs,
      zone: 'America/Halifax',
      dailyNew: 2,
      dailyReviews: 1,
      retention: 95,
      learning: 'short',
      theme: 'dark',
    },
  });
  assert.equal((await post(a, phone, hide)).status, 409);
  p = await change(p, { type: 'save', id, saved: true });
  p = await change(p, { type: 'save', id: topic, saved: true });
  p = await change(p, hide);
  assert.deepEqual(await load(a, 'America/Toronto'), p);
  assert.deepEqual(p.hidden, [id]);
  assert.deepEqual(p.saved, [topic, id]);
  const review = { type: 'rate', id, grade: 1, reps: 0 } as const;
  assert.equal((await post(a, p, review)).status, 409);
  p = await change(p, { ...hide, hidden: false });
  p = await change(p, review);
  const memory = p.cards[id];
  assert.equal(memory.dueAt - memory.lastReviewAt, 300000);
  assert.equal(memory.reps, 1);
  assert.equal((await post(a, p, review)).status, 409);
  p = await change(p, hide);
  assert.deepEqual(await load(a), p);
  p = await change(p, { ...hide, hidden: false });
  assert.deepEqual(p.cards[id], memory);

  const replies = await Promise.all([
    post(a, p, { ...review, id: other, grade: 3 }),
    post(a, p, { ...review, id: more, grade: 4 }),
  ]);
  assert.deepEqual(
    replies.map((r) => r.status).sort((a, b) => a - b),
    [200, 409],
  );
  const updated = await load(a);
  assert.equal(updated.revision, p.revision + 1);
  assert.equal(
    updated.days[dayKey(memory.lastReviewAt, p.prefs.zone)].fresh,
    2,
  );
  assert.equal(Object.keys(updated.cards).length, 2);
  const missing = updated.cards[other] ? more : other;
  assert.equal(
    (await post(a, updated, { ...review, id: missing })).status,
    409,
  );
  assert.deepEqual(await load(a), updated);
  assert.deepEqual(await load(b), stranger);
  const patch = await updates(a, phone);
  assert.ok(patch && 'changes' in patch);
  assert.equal(patch.changes.length, updated.revision);
  assert.deepEqual(applyUpdates(phone, patch), updated);
  assert.deepEqual(await updates(b, phone), stranger);
  assert.deepEqual(await updates(a, stranger), updated);
  assert.equal(await updates(a, updated), null);
});

void test('a device beyond the update window recovers a complete snapshot including older reviews', async () => {
  const uid = synthetic + '-long';
  const phone = await load(uid);
  const rating = await post(uid, phone, {
    type: 'rate',
    id,
    grade: 4,
    reps: 0,
  });
  assert.equal(rating.status, 200);
  const tablet = apply(phone, (await rating.json()) as Change);
  let laptop = tablet;
  for (let i = 0; i < 128; i++) {
    const result = await post(uid, laptop, {
      type: 'save',
      id: topic,
      saved: i % 2 === 0,
    });
    assert.equal(result.status, 200);
    laptop = apply(laptop, (await result.json()) as Change);
  }
  const patch = await updates(uid, tablet);
  assert.ok(patch && 'changes' in patch);
  assert.equal(patch.changes.length, 128);
  assert.deepEqual(applyUpdates(tablet, patch), laptop);
  assert.deepEqual(await updates(uid, phone), laptop);
  assert.deepEqual(await load(uid), laptop);
  assert.deepEqual(laptop.cards[id], tablet.cards[id]);
  assert.deepEqual(laptop.days, tablet.days);
});

void test('Wiki bookmarks sync by account, with no permission to hide or rate an article', async () => {
  const learner = synthetic + '-wiki';
  const op = 'wiki/depression/episode';
  const profile = await load(learner);
  for (const action of [
    { type: 'rate', id: op, reps: 0, grade: 3 },
    { type: 'hide', id: op, hidden: true },
    { type: 'save', id: 'wiki/depression/episode/threshold', saved: true },
    { type: 'save', id: 'wiki/not-a/real-article', saved: true },
  ] as Mutation[])
    assert.equal((await post(learner, profile, action)).status, 400);
  assert.equal(
    (await post(learner, profile, { type: 'save', id: op, saved: true }))
      .status,
    200,
  );
  const otherDevice = await load(learner, 'America/Toronto');
  assert.deepEqual(otherDevice.saved, [op]);
  assert.deepEqual(otherDevice.cards, {});
  assert.deepEqual(otherDevice.hidden, []);
  assert.deepEqual((await load(synthetic + '-unrelated')).saved, []);
  assert.equal(
    (await post(learner, otherDevice, { type: 'save', id: op, saved: false }))
      .status,
    200,
  );
  assert.deepEqual((await load(learner)).saved, []);
});
