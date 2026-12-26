import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DefaultScheduler, type Grade } from 'ts-fsrs';
import {
  Conflict,
  apply,
  dayKey,
  emptyDay,
  initial,
  intervals,
  localChange,
  rate,
  studyQueue,
  validPreferences,
  validZone,
  type Profile,
} from '../lib/study.ts';
import { compile, indexContent } from '../lib/curriculum.ts';
import {
  activeDecks,
  applyUpdates,
  mergePreferences,
  type Change,
  type Mutation,
} from '../lib/study.ts';

const fixture = `# depression | Mood | Summary
## assessment | Assessment | Description
### A | notes p. 1
one | A | First? | Yes.
two | B | Second? | No.
## care | Care | Description
### A | notes p. 2
other | C | Which? | This.`;
const fixture2 = `# anxiety | Anxiety | Summary
## overlap | Overlap | Description
### B | notes p. 4
anxious | D | What? | Answer.`;
const first = 'depression/assessment/one';
const second = 'depression/assessment/two';
const linked = 'anxiety/overlap';
const shared = { 'depression/care': [first], [linked]: [first] };
const data = indexContent([compile(fixture), compile(fixture2)], shared);
const when = Date.parse('2026-04-18T14:00:00Z');
const profile = () => initial('America/Toronto');
void test('ordered device updates match individual acknowledgements without mutating the prior snapshot', async () => {
  const start = profile();
  const original = structuredClone(start);
  const changes: Change[] = [];
  const actions: Mutation[] = [
    { type: 'save', id: first, saved: true },
    { type: 'save', id: linked, saved: true },
    { type: 'prefs', prefs: { ...start.prefs, dailyNew: 3 } },
    { type: 'rate', id: first, grade: 2, reps: 0 },
    { type: 'rate', id: second, grade: 4, reps: 0 },
    { type: 'hide', id: first, hidden: true },
    { type: 'hide', id: second, hidden: true },
    { type: 'hide', id: first, hidden: false },
    { type: 'save', id: linked, saved: false },
  ];
  let current = start;
  for (const action of actions) {
    const change = await localChange(current, action, when);
    change.receipt = crypto.randomUUID();
    current = apply(current, change);
    changes.push(change);
  }
  const batch = {
    account: start.account,
    name: 'Nova',
    revision: changes.length,
    changes,
  };
  const after = applyUpdates(start, batch);
  assert.deepEqual(after, { ...current, name: 'Nova' });
  assert.deepEqual(after.saved, [first]);
  assert.deepEqual(after.hidden, [second]);
  assert.equal(Object.values(after.days)[0].fresh, 2);
  assert.equal(after.cards[first].reps, 1);
  assert.equal(after.receipt, changes.at(-1)!.receipt);
  assert.throws(
    () => applyUpdates(start, { ...batch, account: 'someone else' }),
    Conflict,
  );
  assert.throws(
    () => applyUpdates(start, { ...batch, revision: batch.revision + 1 }),
    Conflict,
  );
  assert.throws(
    () => applyUpdates(start, { ...batch, changes: changes.slice(1) }),
    Conflict,
  );
  assert.throws(
    () => applyUpdates(start, { ...batch, changes: changes.toReversed() }),
    Conflict,
  );
  assert.throws(
    () =>
      applyUpdates(start, {
        ...batch,
        changes: [...changes.slice(0, -1), changes[0]],
      }),
    Conflict,
  );
  assert.throws(() => applyUpdates(after, batch), Conflict);
  assert.deepEqual(start, original);
});
void test('a shorter learning sequence preserves the memory and keeps Again in learning', async () => {
  for (const learning of ['standard', 'long'] as const) {
    const p = profile();
    p.prefs.learning = learning;
    const learned = await grade(p, first, 3);
    const memory = { ...learned.cards[first] };
    assert.equal(memory.learningStep, 1);
    const changed = apply(
      learned,
      await localChange(
        learned,
        { type: 'prefs', prefs: { ...learned.prefs, learning: 'short' } },
        when + 500,
      ),
    );
    const preview = await intervals(changed, first, memory.dueAt);
    assert.equal(preview[0], 300000);
    const next = await grade(changed, first, 1, memory.dueAt);
    assert.equal(next.cards[first].reps, 2);
    assert.equal(next.cards[first].scheduleStatus, 'learning');
    assert.equal(next.cards[first].dueAt, memory.dueAt + preview[0]);
    assert.deepEqual(learned.cards[first], memory);
  }
});
void test('open preferences preserve unrelated remote edits and detect same-field conflicts', () => {
  const prev = profile().prefs;
  const draft = { ...prev, retention: 95 };
  const latest = {
    ...prev,
    dailyReviews: 25,
    dailyNew: 35,
    theme: 'dark' as const,
  };
  assert.deepEqual(mergePreferences(prev, draft, latest), {
    ...latest,
    retention: 95,
  });
  assert.deepEqual(mergePreferences(prev, draft, draft), draft);
  assert.throws(
    () => mergePreferences(prev, draft, { ...latest, retention: 85 }),
    Conflict,
  );
});
async function grade(p: Profile, id: string, n: Grade, time = when) {
  return apply(
    p,
    await localChange(
      p,
      { type: 'rate', id, grade: n, reps: p.cards[id]?.reps ?? 0 },
      time,
    ),
  );
}
void test('shared concepts have a single memory, daily counter, bookmark and due time', async () => {
  assert.equal(data.concepts.size, 4);
  assert.deepEqual(data.alsoIn.get(first), ['depression/care', linked]);
  assert.deepEqual(data.all, [
    first,
    linked + '/anxious',
    second,
    'depression/care/other',
  ]);
  assert.equal(data.decks.get('depression')!.length, 3);
  const p = await grade(profile(), first, 1);
  assert.equal(Object.keys(p.cards).length, 1);
  assert.deepEqual(p.days['2026-04-18'], { ...emptyDay(), fresh: 1, again: 1 });
  for (const key of ['', 'depression', 'depression/care', linked, 'anxiety']) {
    const stream = data.decks.get(key)!;
    assert(!studyQueue(stream, p, when).all.includes(first));
    const next = studyQueue(stream, p, p.cards[first].dueAt);
    assert.equal(next.learning, 1);
    assert.equal(next.all[0], first);
    assert.equal(next.fresh, stream.length - 1);
  }
  const a = apply(
    p,
    await localChange(p, { type: 'save', id: first, saved: true }, when),
  );
  const b = apply(
    a,
    await localChange(a, { type: 'save', id: first, saved: true }, when),
  );
  assert.deepEqual(b.saved, [first]);
  const edited = compile(
    fixture.replace('First? | Yes.', 'Corrected prompt? | Corrected answer.'),
  );
  const refreshed = indexContent([edited, compile(fixture2)], shared);
  assert.equal(refreshed.concepts.get(first)?.answer, 'Corrected answer.');
  assert.equal(studyQueue(refreshed.all, b, when).fresh, 3);
});
void test('hiding a shared card is personal, reversible and independent of FSRS memory', async () => {
  const other = profile();
  const p = await grade(profile(), first, 3);
  const hidden = apply(
    p,
    await localChange(p, { type: 'hide', id: first, hidden: true }, when),
  );
  const due = p.cards[first].dueAt;
  const active = activeDecks(data.decks, hidden.hidden);
  for (const id of [
    '',
    'depression',
    'depression/assessment',
    'depression/care',
    'anxiety',
    linked,
  ]) {
    assert(!active.get(id)!.includes(first));
    assert(!studyQueue(data.decks.get(id)!, hidden, due).all.includes(first));
    assert(studyQueue(data.decks.get(id)!, other, due).all.includes(first));
  }
  assert.equal(studyQueue([first], hidden, when).next, Infinity);
  await assert.rejects(grade(hidden, first, 3, due), Conflict);
  const restored = apply(
    hidden,
    await localChange(hidden, { type: 'hide', id: first, hidden: false }, due),
  );
  assert.deepEqual(restored.cards, p.cards);
  assert.deepEqual(restored.days, p.days);
  assert.equal(studyQueue(data.all, restored, due).all[0], first);
  assert.equal((await grade(restored, first, 3, due)).cards[first].reps, 2);
});
void test('reject duplicate card keys and dangling or duplicated links', () => {
  assert.throws(() => compile(fixture.replace('two | B', 'one | B')));
  assert.throws(() =>
    indexContent([compile(fixture)], { 'depression/broken': [first] }),
  );
  assert.throws(() =>
    indexContent([compile(fixture)], {
      'depression/care': ['depression/bad/x'],
    }),
  );
  assert.throws(() =>
    indexContent([compile(fixture)], { 'depression/care': [first, first] }),
  );
});
void test('all ratings and persisted memories agree with the library FSRS-6 over repeated reviews', async () => {
  const engine = await DefaultScheduler({
    version: 'FSRS-6',
    desiredRetention: 0.9,
    maximumInterval: 36500,
    learningSteps: ['1m', '10m'],
    relearningSteps: ['10m'],
    enableShortTerm: true,
    enableFuzz: false,
  });
  let time = when;
  let canonical = engine.newCard({ cardId: first, now: new Date(time) });
  let p = profile();
  for (const g of [1, 2, 3, 3, 4, 3, 1, 3, 4, 2, 3, 3, 1, 2, 3, 4] as const) {
    const now = new Date(time);
    const calculated = Array.from(
      engine.preview({ card: canonical, now }),
      (r) => r.card.dueAt.getTime() - time,
    );
    assert.deepEqual(await intervals(p, first, time), calculated);
    canonical = engine.review({ card: canonical, now, grade: g }).card;
    p = JSON.parse(JSON.stringify(await grade(p, first, g, time)));
    assert.deepEqual(p.cards[first], {
      ...canonical,
      dueAt: canonical.dueAt.getTime(),
      lastReviewAt: time,
    });
    assert.equal(p.cards[first].dueAt - time, calculated[g - 1]);
    time = p.cards[first].dueAt;
  }
  assert(p.cards[first].lapses > 0);
  assert.equal(p.cards[first].reps, 16);
  assert.equal(
    Object.values(p.days).reduce((acc, d) => acc + d.fresh, 0),
    1,
  );
});
void test('limits apply across the curriculum but never strand a learning or relearning card', async () => {
  const start = profile();
  start.prefs.dailyNew = 2;
  start.prefs.dailyReviews = 0;
  const p = await grade(await grade(start, first, 3), second, 4);
  assert(studyQueue(data.all, p, when).blocked);
  assert.deepEqual(studyQueue(data.all, p, when).all, []);
  await assert.rejects(grade(p, linked + '/anxious', 3), Conflict);
  await assert.rejects(grade(p, first, 3), Conflict);
  const learning = studyQueue(data.all, p, p.cards[first].dueAt);
  assert.equal(learning.fresh, 0);
  assert.deepEqual(learning.all, [first]);
  const q = await grade(p, first, 3, p.cards[first].dueAt);
  assert.equal(q.days['2026-04-18'].learning, 1);
  const future = Math.max(q.cards[first].dueAt, q.cards[second].dueAt);
  assert.equal(studyQueue(data.all, q, future).due, 0);
  await assert.rejects(grade(q, first, 2, future), Conflict);
  q.prefs.dailyReviews = 1;
  assert.equal(studyQueue(data.all, q, future).due, 1);
  const firstDue = studyQueue(data.all, q, future).all[0];
  const r = await grade(q, firstDue, 1, future);
  assert.equal(studyQueue(data.all, r, future).due, 0);
  assert.equal(studyQueue(data.all, r, r.cards[firstDue].dueAt).learning, 1);
});
void test('reviews sort by due date, daily order and profile retention are honoured', async () => {
  const p = await grade(
    await grade(profile(), second, 4, when + 2500),
    first,
    4,
  );
  const due = p.cards[second].dueAt;
  assert.deepEqual(studyQueue([second, first, 'new'], p, due).all, [
    first,
    second,
    'new',
  ]);
  p.prefs.order = 'new';
  assert.deepEqual(studyQueue([second, first, 'new'], p, due).all, [
    'new',
    first,
    second,
  ]);
  const base = await intervals(p, first, due);
  const updated = apply(
    p,
    await localChange(
      p,
      {
        type: 'prefs',
        prefs: { ...p.prefs, retention: 98, learning: 'short' },
      },
      due,
    ),
  );
  assert((await intervals(updated, first, due))[2] < base[2]);
  assert.equal((await intervals(updated, 'new', due))[0], 300000);
  updated.prefs.maximumInterval = 2;
  assert((await intervals(updated, first, due))[3] <= 2 * 86400000);
});
void test('stale review, unknown timezone, corrupted limits and order are rejected', async () => {
  const p = await grade(profile(), first, 4);
  await assert.rejects(
    rate(
      p,
      p.cards[first],
      emptyDay(),
      { type: 'rate', id: first, grade: 4, reps: 0 },
      p.cards[first].dueAt,
    ),
    Conflict,
  );
  assert(validPreferences(p.prefs));
  assert(!validZone('Mars/Future'));
  assert(!validPreferences({ ...p.prefs, retention: 100 }));
  assert(!validPreferences({ ...p.prefs, dailyNew: -1 }));
  assert(!validPreferences({ ...p.prefs, dailyReviews: 1.2 }));
  assert(!validPreferences({ ...p.prefs, maximumInterval: 0 }));
  assert(
    !validPreferences({
      ...p.prefs,
      order: 'unknown',
    } as unknown as Profile['prefs']),
  );
});
void test('daily reset uses the saved time zone, including DST and half-hour zones', () => {
  const t = Date.parse('2026-03-08T04:59:59Z');
  assert.equal(dayKey(t, 'America/Toronto'), '2026-03-07');
  assert.equal(dayKey(t + 1000, 'America/Toronto'), '2026-03-08');
  assert.equal(
    dayKey(t + 1000 + 23 * 3600000, 'America/Toronto'),
    '2026-03-09',
  );
  assert.equal(dayKey(t, 'America/Vancouver'), '2026-03-07');
  assert.equal(
    dayKey(Date.parse('2026-01-01T03:30Z'), 'America/St_Johns'),
    '2026-01-01',
  );
});
void test('calendar-day elapsed time uses the learner’s time zone for preview and grading', async () => {
  async function inSteps(zone: string, when: string) {
    const start = Date.parse(when);
    const p = await grade(initial(zone), first, 3, start);
    const now = start + 600000;
    const preview = await intervals(p, first, now);
    const q = await grade(p, first, 3, now);
    const card = q.cards[first];
    assert.equal(card.lastReviewAt, now);
    assert.equal(card.dueAt, now + preview[2]);
    return { preview, stability: card.stability };
  }
  for (const [zone, normal, utcMidnight, localMidnight] of [
    [
      'America/Toronto',
      '2026-01-01T23:35Z',
      '2026-01-01T23:55Z',
      '2026-01-02T04:55Z',
    ],
    [
      'America/St_Johns',
      '2026-07-01T23:35Z',
      '2026-07-01T23:55Z',
      '2026-07-02T02:25Z',
    ],
    [
      'America/Vancouver',
      '2026-03-08T22:35Z',
      '2026-03-08T23:55Z',
      '2026-03-09T06:55Z',
    ],
  ]) {
    const ordinary = await inSteps(zone, normal);
    assert.deepEqual(ordinary, await inSteps(zone, utcMidnight));
    assert.notDeepEqual(ordinary, await inSteps(zone, localMidnight));
  }
});
