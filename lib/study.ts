import {
  type DefaultSchedulerCard,
  type Grade,
  dateChrono,
  defineScheduler,
  schedulerDesiredRetentionMiddleware,
  schedulerFuzzingMiddleware,
  schedulerStatsMiddleware,
  schedulerScheduledDaysMiddleware,
  schedulerLearningStepsMiddleware,
  schedulerMaximumIntervalMiddleware,
  schedulerMonotonicIntervalMiddleware,
} from 'ts-fsrs';
import { FSRS6Model, migrateFSRS6Parameters } from 'ts-fsrs/models/fsrs-6';

export type Preferences = {
  retention: number;
  dailyNew: number;
  dailyReviews: number;
  maximumInterval: number;
  order: 'due' | 'new';
  learning: 'standard' | 'short' | 'long';
  theme: 'system' | 'light' | 'dark';
  zone: string;
};

export function validZone(value: unknown): value is string {
  if (typeof value !== 'string' || value.length > 80) return false;
  try {
    new Intl.DateTimeFormat('en-CA', { timeZone: value });
    return true;
  } catch {
    return false;
  }
}

// A synced IANA name may be newer than the time-zone data shipped in
// Safari or another browser. Keep the saved preference intact until the
// learner chooses a replacement. The server still enforces its study day.
export function displayZone(value: string) {
  return validZone(value) ? value : 'America/Toronto';
}

export function defaults(zone = 'America/Toronto'): Preferences {
  return {
    retention: 90,
    dailyNew: 20,
    dailyReviews: 200,
    maximumInterval: 36500,
    order: 'due',
    learning: 'standard',
    theme: 'system',
    zone: displayZone(zone),
  };
}

export const ranges = {
  retention: [70, 99],
  dailyNew: [0, 500],
  dailyReviews: [0, 9999],
  maximumInterval: [1, 36500],
} as const;
export const steps = {
  standard: ['1m', '10m'],
  short: ['5m'],
  long: ['10m', '30m'],
} satisfies Record<string, `${number}m`[]>;

export function validPreferences(p: Preferences) {
  return (
    p &&
    Object.keys(p).length === 8 &&
    validZone(p.zone) &&
    ['system', 'light', 'dark'].includes(p.theme) &&
    ['due', 'new'].includes(p.order) &&
    ['standard', 'short', 'long'].includes(p.learning) &&
    (Object.keys(ranges) as (keyof typeof ranges)[]).every(
      (k) =>
        Number.isInteger(p[k]) && p[k] >= ranges[k][0] && p[k] <= ranges[k][1],
    )
  );
}

// Use the latest stored value for fields left untouched in an open settings
// sheet. Reject concurrent edits to the same field instead of losing a change.
export function mergePreferences(
  base: Preferences,
  draft: Preferences,
  latest: Preferences,
) {
  const merged = { ...latest };
  function applyField<K extends keyof Preferences>(key: K) {
    if (draft[key] === base[key]) return;
    if (latest[key] !== base[key] && latest[key] !== draft[key])
      throw new Conflict('Concurrent preferences');
    merged[key] = draft[key];
  }
  for (const key of Object.keys(base) as (keyof Preferences)[]) applyField(key);
  return merged;
}

type Card = DefaultSchedulerCard<'FSRS-6'>;
export type Memory = Omit<Card, 'dueAt' | 'lastReviewAt'> & {
  dueAt: number;
  lastReviewAt: number;
};
export type Day = {
  fresh: number;
  review: number;
  learning: number;
  again: number;
  hard: number;
  good: number;
  easy: number;
};
export const emptyDay = (): Day => ({
  fresh: 0,
  review: 0,
  learning: 0,
  again: 0,
  hard: 0,
  good: 0,
  easy: 0,
});
export const grades = ['Again', 'Hard', 'Good', 'Easy'] as const;
export type Profile = {
  account: string;
  receipt?: string;
  name: string;
  revision: number;
  prefs: Preferences;
  saved: string[];
  hidden: string[];
  cards: Record<string, Memory>;
  days: Record<string, Day>;
};
export type Hide = { type: 'hide'; id: string; hidden: boolean };
export type Mutation =
  | { type: 'prefs'; prefs: Preferences }
  | { type: 'save'; id: string; saved: boolean }
  | { type: 'rate'; id: string; grade: Grade; reps: number }
  | Hide;
export type Change = {
  revision: number;
  receipt?: string;
  prefs?: Preferences;
  bookmark?: Extract<Mutation, { type: 'save' }>;
  card?: Memory;
  day?: string;
  totals?: Day;
  visibility?: Hide;
};
export type ProfileUpdates = Pick<Profile, 'account' | 'revision' | 'name'> & {
  changes: Change[];
};
export function initial(zone: string): Profile {
  return {
    account: 'local',
    name: '',
    revision: 0,
    prefs: defaults(zone),
    saved: [],
    hidden: [],
    cards: {},
    days: {},
  };
}

let calendar: { zone: string; format: Intl.DateTimeFormat } | undefined;
export function dayKey(time: number, zone: string) {
  if (calendar?.zone !== zone)
    calendar = {
      zone,
      format: new Intl.DateTimeFormat('en-CA', {
        timeZone: displayZone(zone),
        calendar: 'gregory',
        numberingSystem: 'latn',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }),
    };
  const fields = Object.fromEntries(
    calendar.format.formatToParts(time).map(({ type, value }) => [type, value]),
  );
  return [fields.year, fields.month, fields.day].join('-');
}

// A visibility change is independent of FSRS memory, study-day limits and bookmarks.
export function activeDecks(decks: Map<string, string[]>, hidden: string[]) {
  if (!hidden.length) return decks;
  const excluded = new Set(hidden);
  return new Map(
    Array.from(decks, ([id, ids]) => [id, ids.filter((k) => !excluded.has(k))]),
  );
}
export function studyQueue(ids: string[], p: Profile, time: number) {
  const hidden = new Set(p.hidden);
  const totals = p.days[dayKey(time, p.prefs.zone)] ?? emptyDay();
  const fresh: string[] = [],
    learning: string[] = [],
    due: string[] = [];
  let next = Infinity,
    unseen = 0;
  for (const id of ids) {
    if (hidden.has(id)) continue;
    const card = p.cards[id];
    if (!card) {
      unseen++;
      if (fresh.length + totals.fresh < p.prefs.dailyNew) fresh.push(id);
    } else if (card.dueAt > time) next = Math.min(next, card.dueAt);
    else if (card.scheduleStatus === 'review') due.push(id);
    else learning.push(id);
  }
  const byTime = (a: string, b: string) => p.cards[a].dueAt - p.cards[b].dueAt;
  const review = due
    .sort(byTime)
    .slice(0, Math.max(0, p.prefs.dailyReviews - totals.review));
  const ordered =
    p.prefs.order === 'due' ? [...review, ...fresh] : [...fresh, ...review];
  return {
    all: [...learning.sort(byTime), ...ordered],
    fresh: fresh.length,
    learning: learning.length,
    due: review.length,
    unseen,
    next,
    blocked: unseen > fresh.length || due.length > review.length,
  };
}

// The library's FSRS-6 preset with calendar-day differences in the learner's
// saved time zone. Timestamps, minute steps and due intervals stay absolute.
// The UTC parity test guards the model and middleware order on upgrades.
function zonedScheduler(prefs: Preferences) {
  const localDay = (d: Date) => Date.parse(dayKey(d.getTime(), prefs.zone));
  const chrono: typeof dateChrono = {
    ...dateChrono,
    create(ctx) {
      return {
        ...dateChrono.create(ctx),
        difference: (a, b) => (localDay(b) - localDay(a)) / 86400000,
      };
    },
  };
  return defineScheduler({ model: FSRS6Model, chrono })
    .use(
      schedulerDesiredRetentionMiddleware,
      schedulerFuzzingMiddleware,
      schedulerStatsMiddleware,
      schedulerScheduledDaysMiddleware,
      schedulerLearningStepsMiddleware,
      schedulerMaximumIntervalMiddleware,
      schedulerMonotonicIntervalMiddleware,
    )
    .create({
      config: {
        weights: migrateFSRS6Parameters(),
        enableShortTerm: true,
        numRelearningSteps: 1,
        learningSteps: steps[prefs.learning],
        relearningSteps: ['10m'],
        allowModelOverride: false,
        fractionalDays: false,
        enableFuzz: false,
        maximumInterval: prefs.maximumInterval,
        desiredRetention: prefs.retention / 100,
      },
    });
}

function schedule(
  prefs: Preferences,
  id: string,
  prior: Memory | undefined,
  time: number,
) {
  const learningSteps = steps[prefs.learning];
  const scheduler = zonedScheduler(prefs);
  const now = new Date(time);
  // Shortening the list can leave a saved learning step past the new end.
  // Reconcile just the cursor before passing the unchanged memory to FSRS.
  const card = prior
    ? {
        ...prior,
        learningStep:
          prior.scheduleStatus === 'learning'
            ? Math.min(prior.learningStep, learningSteps.length - 1)
            : prior.learningStep,
        dueAt: new Date(prior.dueAt),
        lastReviewAt: new Date(prior.lastReviewAt),
      }
    : scheduler.newCard({ cardId: id, now });
  return { scheduler, now, card };
}

export async function intervals(p: Profile, id: string, time: number) {
  const { scheduler, now, card } = schedule(p.prefs, id, p.cards[id], time);
  return Array.from(
    scheduler.preview({ card, now }),
    (x) => x.card.dueAt.getTime() - time,
  );
}

export class Conflict extends Error {}

export async function rate(
  p: Pick<Profile, 'prefs' | 'revision'>,
  prior: Memory | undefined,
  totals: Day,
  action: Extract<Mutation, { type: 'rate' }>,
  time: number,
) {
  const phase = !prior
    ? 'fresh'
    : prior.scheduleStatus === 'review'
      ? 'review'
      : 'learning';
  if (
    (prior?.reps ?? 0) !== action.reps ||
    (prior && prior.dueAt > time) ||
    (phase === 'fresh' && totals.fresh >= p.prefs.dailyNew) ||
    (phase === 'review' && totals.review >= p.prefs.dailyReviews)
  )
    throw new Conflict('Study queue changed');
  const { scheduler, now, card } = schedule(p.prefs, action.id, prior, time);
  const { card: after, revlog } = scheduler.review({
    card,
    grade: action.grade,
    now,
  });
  const memory: Memory = {
    ...after,
    dueAt: after.dueAt.getTime(),
    lastReviewAt: time,
  };
  const label = (['again', 'hard', 'good', 'easy'] as const)[action.grade - 1];
  return {
    revlog,
    phase,
    change: {
      revision: p.revision + 1,
      card: memory,
      day: dayKey(time, p.prefs.zone),
      totals: {
        ...totals,
        [phase]: totals[phase] + 1,
        [label]: totals[label] + 1,
      },
    },
  };
}

export function saveIds(
  ids: string[],
  action: Extract<Mutation, { type: 'save' }>,
) {
  const next = ids.filter((k) => k !== action.id);
  if (action.saved) next.unshift(action.id);
  return next;
}

// Apply an ordered batch atomically on the device. Even a busy second device
// should only cause one copy of the full memory map per synchronization.
export function applyUpdates(p: Profile, batch: ProfileUpdates): Profile {
  if (
    batch.account !== p.account ||
    batch.revision !== p.revision + batch.changes.length
  )
    throw new Conflict('Unexpected profile version');
  const next = { ...p, name: batch.name };
  for (const change of batch.changes) {
    if (change.revision !== next.revision + 1)
      throw new Conflict('Missing profile change');
    next.revision = change.revision;
    next.receipt = change.receipt;
    if (change.prefs) next.prefs = change.prefs;
    if (change.bookmark) next.saved = saveIds(next.saved, change.bookmark);
    if (change.visibility) {
      const { id, hidden } = change.visibility;
      next.hidden = next.hidden.filter((k) => k !== id);
      if (hidden) next.hidden.unshift(id);
    }
    if (change.card) {
      if (next.cards === p.cards) next.cards = { ...p.cards };
      next.cards[change.card.cardId] = change.card;
    }
    if (change.day && change.totals) {
      if (next.days === p.days) next.days = { ...p.days };
      next.days[change.day] = change.totals;
    }
  }
  return next;
}

export function apply(p: Profile, c: Change): Profile {
  return applyUpdates(p, {
    account: p.account,
    name: p.name,
    revision: c.revision,
    changes: [c],
  });
}

export async function localChange(
  p: Profile,
  action: Mutation,
  time: number,
): Promise<Change> {
  const revision = p.revision + 1;
  if (action.type === 'prefs') return { revision, prefs: action.prefs };
  if (action.type === 'save') return { revision, bookmark: action };
  if (action.type === 'hide') return { revision, visibility: action };
  if (p.hidden.includes(action.id)) throw new Conflict('Card is hidden');
  const totals = p.days[dayKey(time, p.prefs.zone)] ?? emptyDay();
  return (await rate(p, p.cards[action.id], totals, action, time)).change;
}
