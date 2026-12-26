import { env } from 'cloudflare:workers';
import {
  Conflict,
  dayKey,
  defaults,
  emptyDay,
  rate,
  saveIds,
  type Change,
  type Day,
  type Memory,
  type Mutation,
  type Preferences,
  type Profile,
  type ProfileUpdates,
} from '../lib/study';

type Row = {
  revision: number;
  account: string;
  prefs: string;
  saved: string;
  receipt: string | null;
};
type Client = Pick<D1Database, 'prepare' | 'batch'>;
const updateWindow = 128;
export function storage(): Client {
  if (!env.DB) throw new Error('Missing Sites D1 binding');
  return env.DB;
}

export async function read(
  db: Client,
  user: string,
  name: string,
  zone: string,
  known: string | null,
  incremental = false,
): Promise<Profile | ProfileUpdates | null> {
  const header = db
    .prepare('SELECT account,revision FROM learners WHERE user=?')
    .bind(user);
  const current = await header.first<Pick<Row, 'account' | 'revision'>>();
  if (!current) {
    await db
      .prepare(
        'INSERT OR IGNORE INTO learners (user,account,prefs) VALUES (?,?,?)',
      )
      .bind(user, crypto.randomUUID(), JSON.stringify(defaults(zone)))
      .run();
  } else if (known === current.account + '-' + current.revision) return null;
  else if (incremental && known?.startsWith(current.account + '-')) {
    const from = Number(known.slice(current.account.length + 1));
    const count = current.revision - from;
    if (
      Number.isSafeInteger(from) &&
      from >= 0 &&
      count > 0 &&
      count <= updateWindow &&
      known === current.account + '-' + from
    ) {
      // Bound the read at the observed revision. A simultaneous trim or an
      // upgrade from an older schema can leave a gap. Use a snapshot then.
      const entries = await db
        .prepare(
          'SELECT data FROM profile_updates WHERE user=? AND revision>? AND revision<=? ORDER BY revision',
        )
        .bind(user, from, current.revision)
        .all<{ data: string }>();
      if (entries.results.length === count) {
        const changes = entries.results.map(
          (r) => JSON.parse(r.data) as Change,
        );
        if (changes.every((c, i) => c.revision === from + i + 1))
          return { ...current, name, changes };
      }
    }
  }
  // Read at one revision, even if a second device writes during the request.
  const [person, cards, days, hidden] = await db.batch<Record<string, string>>([
    db
      .prepare(
        'SELECT account,revision,prefs,saved,receipt FROM learners WHERE user=?',
      )
      .bind(user),
    db.prepare('SELECT card,data FROM memories WHERE user=?').bind(user),
    db.prepare('SELECT day,totals FROM days WHERE user=?').bind(user),
    db
      .prepare('SELECT card FROM hidden WHERE user=? ORDER BY revision DESC')
      .bind(user),
  ]);
  const row = person.results[0] as unknown as Row;
  return {
    account: row.account,
    revision: row.revision,
    name,
    prefs: JSON.parse(row.prefs),
    saved: JSON.parse(row.saved),
    receipt: row.receipt ?? undefined,
    hidden: hidden.results.map((r) => r.card),
    cards: Object.fromEntries(
      cards.results.map((c) => [c.card, JSON.parse(String(c.data))]),
    ),
    days: Object.fromEntries(
      days.results.map((d) => [d.day, JSON.parse(String(d.totals))]),
    ),
  };
}

export async function mutate(
  db: Client,
  user: string,
  account: string,
  revision: number,
  action: Mutation,
  time: number,
  receipt: string,
): Promise<Change> {
  const row = await db
    .prepare(
      'SELECT ' +
        (action.type === 'save' ? 'prefs,saved' : 'prefs') +
        ' FROM learners WHERE user=? AND account=? AND revision=?',
    )
    .bind(user, account, revision)
    .first<Pick<Row, 'prefs' | 'saved'>>();
  if (!row) throw new Conflict();
  const prefs: Preferences = JSON.parse(row.prefs);
  const updates: D1PreparedStatement[] = [];
  let change: Change = { revision: revision + 1 };
  const gate = ' FROM learners WHERE user=? AND revision=?';
  if (action.type === 'hide') {
    updates.push(
      action.hidden
        ? db
            .prepare(
              'INSERT OR REPLACE INTO hidden (user,card,revision) SELECT user,?,revision+1' +
                gate,
            )
            .bind(action.id, user, revision)
        : db
            .prepare(
              'DELETE FROM hidden WHERE user=? AND card=? AND EXISTS(SELECT 1' +
                gate +
                ')',
            )
            .bind(user, action.id, user, revision),
    );
    change.visibility = { type: 'hide', id: action.id, hidden: action.hidden };
  } else if (action.type === 'rate') {
    const day = dayKey(time, prefs.zone);
    const [cards, days, hidden] = await db.batch<Record<string, string>>([
      db
        .prepare('SELECT data FROM memories WHERE user=? AND card=?')
        .bind(user, action.id),
      db
        .prepare('SELECT totals FROM days WHERE user=? AND day=?')
        .bind(user, day),
      db
        .prepare('SELECT 1 FROM hidden WHERE user=? AND card=?')
        .bind(user, action.id),
    ]);
    if (hidden.results.length) throw new Conflict('Card is hidden');
    const previous: Memory | undefined = cards.results.length
      ? JSON.parse(String(cards.results[0].data))
      : undefined;
    const totals: Day = days.results.length
      ? JSON.parse(String(days.results[0].totals))
      : emptyDay();
    const result = await rate(
      { prefs, revision },
      previous,
      totals,
      action,
      time,
    );
    change = result.change;
    // D1 batch is transactional. Guard *each* write on the same revision,
    // advancing it last so a racing tab cannot partially update a review.
    updates.push(
      db
        .prepare(
          'INSERT INTO reviews (user,revision,card,time,log) SELECT user,revision+1,?,?,?' +
            gate,
        )
        .bind(
          action.id,
          time,
          JSON.stringify({ scheduler: 'FSRS-6', prefs, review: result.revlog }),
          user,
          revision,
        ),
      db
        .prepare(
          'INSERT OR REPLACE INTO memories (user,card,data) SELECT user,?,?' +
            gate,
        )
        .bind(action.id, JSON.stringify(change.card), user, revision),
      db
        .prepare(
          'INSERT OR REPLACE INTO days (user,day,totals) SELECT user,?,?' +
            gate,
        )
        .bind(day, JSON.stringify(change.totals), user, revision),
    );
  } else if (action.type === 'prefs') change.prefs = action.prefs;
  else change.bookmark = { type: 'save', id: action.id, saved: action.saved };
  // The patch and the record it describes always commit together. Older
  // patches can expire without affecting memories, history or preferences.
  change.receipt = receipt;
  updates.push(
    db
      .prepare(
        'INSERT INTO profile_updates (user,revision,data) SELECT user,revision+1,?' +
          gate,
      )
      .bind(JSON.stringify(change), user, revision),
  );
  if (change.revision > updateWindow) {
    updates.push(
      db
        .prepare(
          'DELETE FROM profile_updates WHERE user=? AND revision<=? AND EXISTS(SELECT 1' +
            gate +
            ')',
        )
        .bind(user, change.revision - updateWindow, user, revision),
    );
  }
  const saved = change.bookmark
    ? JSON.stringify(saveIds(JSON.parse(row.saved), change.bookmark))
    : null;
  updates.push(
    db
      .prepare(
        'UPDATE learners SET revision=revision+1,prefs=coalesce(?,prefs),saved=coalesce(?,saved),receipt=? WHERE user=? AND revision=? AND account=?',
      )
      .bind(
        change.prefs ? JSON.stringify(change.prefs) : null,
        saved,
        receipt,
        user,
        revision,
        account,
      ),
  );
  const results = await db.batch(updates);
  if (results.at(-1)?.meta.changes !== 1) throw new Conflict();
  return change;
}
