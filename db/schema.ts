import {
  sqliteTable,
  text,
  integer,
  primaryKey,
} from 'drizzle-orm/sqlite-core';
export const learners = sqliteTable('learners', {
  user: text('user').primaryKey(),
  account: text('account').notNull(),
  revision: integer('revision').notNull().default(0),
  receipt: text('receipt'),
  prefs: text('prefs').notNull(),
  saved: text('saved').notNull().default('[]'),
});
// A bounded window for active devices. The tables below remain authoritative.
export const profileUpdates = sqliteTable(
  'profile_updates',
  {
    user: text('user')
      .notNull()
      .references(() => learners.user),
    revision: integer('revision').notNull(),
    data: text('data').notNull(),
  },
  (t) => [primaryKey({ columns: [t.user, t.revision] })],
);
export const memories = sqliteTable(
  'memories',
  {
    user: text('user')
      .notNull()
      .references(() => learners.user),
    card: text('card').notNull(),
    data: text('data').notNull(),
  },
  (t) => [primaryKey({ columns: [t.user, t.card] })],
);
export const hidden = sqliteTable(
  'hidden',
  {
    user: text('user')
      .notNull()
      .references(() => learners.user),
    card: text('card').notNull(),
    revision: integer('revision').notNull(),
  },
  (t) => [primaryKey({ columns: [t.user, t.card] })],
);
export const days = sqliteTable(
  'days',
  {
    user: text('user')
      .notNull()
      .references(() => learners.user),
    day: text('day').notNull(),
    totals: text('totals').notNull(),
  },
  (t) => [primaryKey({ columns: [t.user, t.day] })],
);
export const reviews = sqliteTable(
  'reviews',
  {
    user: text('user')
      .notNull()
      .references(() => learners.user),
    revision: integer('revision').notNull(),
    card: text('card').notNull(),
    time: integer('time').notNull(),
    log: text('log').notNull(),
  },
  (t) => [primaryKey({ columns: [t.user, t.revision] })],
);
