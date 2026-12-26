import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Cloud,
  EyeOff,
  Layers,
  Sun,
  Moon,
  Monitor,
  Search as Lens,
  ChevronDown,
  CheckCircle2,
} from './icons';
import {
  dayKey,
  defaults,
  emptyDay,
  grades,
  mergePreferences,
  ranges,
  validZone,
  validPreferences,
  type Preferences,
} from '@/lib/study';
import { sources } from '@/lib/sources';
import type { Section, Topic } from '@/lib/curriculum';
import counts from '../.generated/source-totals.json';
import {
  art,
  formatCount,
  Modal,
  plural,
  ProgressBar,
  SourceInfo,
  url,
  useApp,
  useProgress,
  useVisitValue,
} from './ui';
import { DueNote } from './Study';
import { Search, useCollectionSearch } from './Search';
import { matchingSources } from '@/lib/search';
import { ConceptRow } from './Reader';
export { Saved, Reader } from './Reader';
export { Study } from './Study';

const options = {
  retention: 'Target retention (%)',
  dailyNew: 'New cards per day',
  dailyReviews: 'Reviews per day',
  maximumInterval: 'Maximum interval (days)',
};
function Settings() {
  const { user, pending, send, setModal } = useApp();
  const [draft, setDraft] = useState<Preferences>(user.prefs);
  const [base, setBase] = useState<Preferences>(user.prefs);
  const [error, setError] = useState('');
  const zones = Array.from(
    new Set([
      user.prefs.zone,
      new Intl.DateTimeFormat().resolvedOptions().timeZone,
      'America/St_Johns',
      'America/Halifax',
      'America/Toronto',
      'America/Winnipeg',
      'America/Regina',
      'America/Edmonton',
      'America/Vancouver',
      'America/Whitehorse',
      'UTC',
    ]),
  );
  return (
    <form
      onSubmit={async (e) => {
        const form = e.currentTarget;
        e.preventDefault();
        if (pending) return;
        if (!validPreferences(draft)) {
          setError(
            validZone(draft.zone)
              ? 'Check your study settings.'
              : 'Choose a study day supported on this device.',
          );
          return;
        }
        let prefs: Preferences;
        try {
          prefs = mergePreferences(base, draft, user.prefs);
        } catch {
          setDraft(user.prefs);
          setBase(user.prefs);
          setError(
            'Settings changed on another device. Review the latest values and try again.',
          );
          return;
        }
        const saved = await send({ type: 'prefs', prefs });
        if (!form.isConnected) return;
        if (saved) setModal('');
        else
          setError(
            'Unable to save. Check your latest preferences and try again.',
          );
      }}
    >
      <h2>Study settings</h2>
      <p className="overline form-label">FSRS · Scheduling</p>
      {(Object.keys(options) as (keyof typeof options)[]).map((key) => (
        <label className="form-field" key={key}>
          {options[key]}
          <input
            type="number"
            required
            step="1"
            min={ranges[key][0]}
            max={ranges[key][1]}
            value={Number.isNaN(draft[key]) ? '' : draft[key]}
            inputMode="numeric"
            onChange={(e) =>
              setDraft({ ...draft, [key]: e.target.valueAsNumber })
            }
          />
        </label>
      ))}
      <label className="form-field">
        Card order
        <select
          value={draft.order}
          onChange={(e) =>
            setDraft({
              ...draft,
              order: e.target.value as Preferences['order'],
            })
          }
        >
          <option value="due">Reviews first</option>
          <option value="new">New cards first</option>
        </select>
      </label>
      <label className="form-field">
        Learning steps
        <select
          value={draft.learning}
          onChange={(e) =>
            setDraft({
              ...draft,
              learning: e.target.value as Preferences['learning'],
            })
          }
        >
          <option value="short">5 min</option>
          <option value="standard">1 min, 10 min</option>
          <option value="long">10 min, 30 min</option>
        </select>
      </label>
      <label className="form-field">
        Study day
        <select
          value={draft.zone}
          onChange={(e) => setDraft({ ...draft, zone: e.target.value })}
        >
          {zones.map((zone) => (
            <option key={zone} value={zone} disabled={!validZone(zone)}>
              {zone.split('/').at(-1)?.replaceAll('_', ' ')}
              {validZone(zone) ? '' : ' (unavailable)'}
            </option>
          ))}
        </select>
      </label>
      <p className="hint">Daily limits apply across all sections.</p>
      <div className="appearance">
        {(['light', 'dark', 'system'] as const).map((v, i) => {
          const Icon = [Sun, Moon, Monitor][i];
          return (
            <button
              type="button"
              key={v}
              aria-pressed={draft.theme === v}
              onClick={() => setDraft({ ...draft, theme: v })}
            >
              <Icon size={16} />
              {v}
            </button>
          );
        })}
      </div>
      {error && <p role="alert">{error}</p>}
      <div className="form-actions">
        <button
          type="button"
          onClick={() => setDraft(defaults(user.prefs.zone))}
        >
          Restore defaults
        </button>
        <button className="primary" disabled={pending}>
          Save settings
        </button>
      </div>
      {user.hidden.length > 0 && (
        <button
          type="button"
          className="inline-link hidden-link"
          onClick={() => setModal('hidden')}
        >
          <EyeOff size={16} />
          Hidden cards · {formatCount(user.hidden.length)}
        </button>
      )}
    </form>
  );
}
function ProfilePanel() {
  const { user, setModal } = useApp();
  const { seen, total } = useProgress('');
  return (
    <div className="profile">
      <h2>{user.name || 'Device profile'}</h2>
      <p className="sync">
        {user.account === 'local' ? (
          <>
            <Monitor size={17} />
            Local preview · saved on this device
          </>
        ) : (
          <>
            <Cloud size={17} />
            ChatGPT profile
          </>
        )}
      </p>
      <p>
        {formatCount(seen)} of {plural(total, 'card')} seen
      </p>
      <ProgressBar id="" />
      <a href="#/progress" onClick={() => setModal('')}>
        View progress <ArrowRight size={16} />
      </a>
      <button className="inline-link" onClick={() => setModal('hidden')}>
        <EyeOff size={16} />
        Hidden cards · {formatCount(user.hidden.length)}
      </button>
      <button className="secondary" onClick={() => setModal('settings')}>
        Study settings
      </button>
    </div>
  );
}

function HiddenCards() {
  const { user, data, send, pending, setModal } = useApp();
  const [filter, setFilter] = useState('');
  const [limit, setLimit] = useState(30);
  const { ids: cards, loading } = useCollectionSearch(user.hidden, filter);
  return (
    <>
      <h2>Hidden cards</h2>
      {(user.hidden.length > 5 || !!filter) && (
        <label className="field-search">
          <Lens size={17} />
          <input
            aria-label="Find a hidden card"
            placeholder="Find a card"
            value={filter}
            onChange={(e) => {
              setFilter(e.target.value);
              setLimit(30);
            }}
            type="search"
          />
        </label>
      )}
      {!cards.length && (
        <output className="muted">
          {loading
            ? 'Searching…'
            : user.hidden.length
              ? 'No matching cards.'
              : 'No hidden cards.'}
        </output>
      )}
      {cards.slice(0, limit).map((id) => {
        const card = data.concepts.get(id)!;
        const parent = data.items.get(
          id.slice(0, id.lastIndexOf('/')),
        ) as Topic;
        return (
          <div className="hidden-row" key={id}>
            <a href={url(id)} onClick={() => setModal('')}>
              <small>{parent.title}</small>
              {card.question}
            </a>
            <button
              className="restore-card"
              disabled={pending}
              aria-label={'Restore card · ' + card.label}
              onClick={() => void send({ type: 'hide', id, hidden: false })}
            >
              Restore
            </button>
          </div>
        );
      })}
      {cards.length > limit && (
        <button className="secondary" onClick={() => setLimit(limit + 30)}>
          Show more
        </button>
      )}
    </>
  );
}

export function Dialogs({ modal }: { modal: string }) {
  const { data, setModal } = useApp();
  const [kind, id] = modal.split(':');
  const close = () => setModal('');
  if (kind === 'search' || kind === 'return-search')
    return (
      <Modal label="Curriculum search" close={close} className="search-box">
        <Search source={id} resume={kind === 'return-search'} />
      </Modal>
    );
  if (kind === 'settings')
    return (
      <Modal label="Study settings" close={close}>
        <Settings />
      </Modal>
    );
  if (kind === 'profile')
    return (
      <Modal label="Profile" close={close}>
        <ProfilePanel />
      </Modal>
    );
  if (kind === 'hidden')
    return (
      <Modal label="Hidden cards" className="hidden-panel" close={close}>
        <HiddenCards />
      </Modal>
    );
  if (kind === 'queue')
    return (
      <Modal label="Upcoming cards" close={close}>
        <h2>Caught up</h2>
        <DueNote id={id} />
      </Modal>
    );
  if (kind === 'ref')
    return (
      <Modal label="Source" close={close}>
        <SourceInfo source={sources[id]} />
        <button className="secondary" onClick={() => setModal('search:' + id)}>
          <Lens size={16} />
          Browse concepts
        </button>
      </Modal>
    );
  if (kind === 'context') {
    const topic = data.items.get(id.split('/').slice(0, 2).join('/')) as Topic;
    const group = topic.groups.find((g) => g.cards.some((c) => c.id === id))!;
    return (
      <Modal label="Study notes" close={close} className="context">
        <p className="overline">{topic.title}</p>
        <h2>{group.title}</h2>
        {[...group.cards]
          .sort((a, b) => Number(b.id === id) - Number(a.id === id))
          .map((c) => (
            <ConceptRow key={c.id} card={c} selected={c.id === id} />
          ))}
        <a className="inline-link" href={url(id)}>
          <BookOpen size={17} />
          Leave review and read topic
        </a>
      </Modal>
    );
  }
  return null;
}

function DeckGroup({
  section,
  topics,
  filter,
  complete,
}: {
  section: Section;
  topics: Topic[];
  filter: string;
  complete: Set<string>;
}) {
  const [expanded, setExpanded] = useVisitValue(
    filter + '/' + section.id,
    filter === 'all' ? 'closed' : 'open',
  );
  const open = expanded === 'open';
  return (
    <details
      open={open}
      onToggle={(e) => setExpanded(e.currentTarget.open ? 'open' : 'closed')}
    >
      <summary>
        <img src={art(section.id)} width="41" height="41" alt="" />
        <h3>{section.title}</h3>
        <ProgressBar id={section.id} />
        <ChevronRight size={16} />
      </summary>
      {open &&
        topics.map((t) => (
          <a href={url(t.id)} key={t.id}>
            {t.title}
            <ProgressBar id={t.id} />
            {complete.has(t.id) ? (
              <CheckCircle2 size={16} />
            ) : (
              <ChevronRight size={16} />
            )}
          </a>
        ))}
    </details>
  );
}
export function Progress() {
  const { data, decks: visible, user, time } = useApp();
  const { seen, total } = useProgress('');
  const today = dayKey(time, user.prefs.zone);
  const day = user.days[today] ?? emptyDay();
  const ratings = [day.again, day.hard, day.good, day.easy];
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(Date.parse(today) - (6 - i) * 86400000);
    const stats = user.days[date.toISOString().slice(0, 10)] ?? emptyDay();
    return {
      name: date.toLocaleDateString('en-CA', {
        weekday: 'short',
        timeZone: 'UTC',
      }),
      count: stats.fresh + stats.learning + stats.review,
    };
  });
  const max = Math.max(1, ...days.map((d) => d.count));
  const complete = useMemo(
    () =>
      new Set(
        Array.from(visible)
          .filter(
            ([id, keys]) =>
              id.includes('/') &&
              keys.length &&
              keys.every((k) => user.cards[k]),
          )
          .map(([id]) => id),
      ),
    [visible, user.cards],
  );
  const [filter, setFilter] = useVisitValue('decks', 'all');
  return (
    <section className="narrow">
      <div className="page-title">
        <h1>Progress</h1>
        <span>{plural(complete.size, 'topic')} completed</span>
      </div>
      <div className="analytics">
        <div className="panel recap">
          <h3>Today</h3>
          <div className="number">
            {formatCount(days[6].count)}{' '}
            <span>{days[6].count === 1 ? 'rating' : 'ratings'}</span>
          </div>
          <div className="grade-row">
            {grades.map((v, i) => (
              <div key={v}>
                <b>{formatCount(ratings[i])}</b>
                {v}
              </div>
            ))}
          </div>
          <div className="tiny">
            {formatCount(day.fresh)} of {formatCount(user.prefs.dailyNew)} new ·{' '}
            {formatCount(day.review)} of {formatCount(user.prefs.dailyReviews)}{' '}
            reviews
          </div>
        </div>
        <div className="panel chart">
          <h3>Last 7 days</h3>
          <div>
            {days.map((d) => (
              <div className="bar" key={d.name}>
                <span>{formatCount(d.count)}</span>
                <div
                  style={{ height: Math.max(3, (84 * d.count) / max) + 'px' }}
                />
                <span>{d.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="panel summary">
        <h3>Curriculum</h3>
        <p>
          {formatCount(seen)} of {plural(total, 'card')} seen
        </p>
        <ProgressBar id="" />
      </div>
      <div className="topic-heading">
        <h2>Decks</h2>
        <select
          className="secondary"
          aria-label="Deck status"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All sections</option>
          <option value="active">In progress</option>
          <option value="complete">Completed</option>
        </select>
      </div>
      <div className="panel deck-list">
        {data.sections.map((s) => {
          const topics = s.topics.filter((t) => {
            const ids = visible.get(t.id)!;
            return (
              filter === 'all' ||
              (filter === 'complete'
                ? complete.has(t.id)
                : !complete.has(t.id) && ids.some((k) => user.cards[k]))
            );
          });
          if (!topics.length) return null;
          return (
            <DeckGroup
              key={s.id + '/' + filter}
              section={s}
              topics={topics}
              filter={filter}
              complete={complete}
            />
          );
        })}
        <div className="no-decks">
          No {filter === 'complete' ? 'completed decks' : 'decks in progress'}{' '}
          yet.
        </div>
      </div>
    </section>
  );
}
const totals: Record<string, number> = counts;
const groups = Array.from(
  new Set([
    'Canadian guidance',
    'Landmark studies',
    'Diagnostic reference',
    'CPA position papers',
    'Canadian ethics & practice',
    'Canadian law & forensic guidance',
    'Ontario Mental Health Act forms',
    'Canadian clinical references',
    'Canadian clinical reviews',
    'Supplied international guidance',
    'Secondary references',
    ...Object.keys(totals).map((id) => sources[id].group),
  ]),
);
const priorities = [
  'caddra26',
  'ocd25',
  'perinatal24',
  'mdd',
  'bipolar23',
  'schiz17',
  'ccc5',
  'ccsmhfull',
  'oud24',
  'aud23',
  'anx',
  'bip',
  'catie',
  'cutlass',
  'cip',
  'star',
  'step',
  'tads',
  'ace',
  'dsm',
  'dsm4',
];
function priority(key: string) {
  const rank = priorities.indexOf(key);
  return rank < 0 ? Infinity : rank;
}
function PublicationList({
  group,
  results,
}: {
  group: string;
  results: string[];
}) {
  const { setModal } = useApp();
  const [limit, setLimit] = useState(8);
  return (
    <section className="article-group">
      <div className="group-heading">
        <h2>{group}</h2>
        <span>{formatCount(results.length)}</span>
      </div>
      <div className="panel">
        {results.slice(0, limit).map((id) => (
          <div className="publication" key={id}>
            <SourceInfo source={sources[id]} />
            <button
              className="inline-link"
              onClick={() => setModal('search:' + id)}
              aria-label={
                'Browse ' +
                plural(totals[id], 'card') +
                ' · ' +
                sources[id].short
              }
            >
              <Layers size={15} />
              {plural(totals[id], 'card')}
              <ChevronRight size={14} />
            </button>
          </div>
        ))}
        {limit < results.length && (
          <button
            className="inline-link more-sources"
            onClick={() => setLimit(limit + 30)}
          >
            Show more <ChevronDown size={16} />
          </button>
        )}
      </div>
    </section>
  );
}
export function Sources() {
  const [query, setQuery] = useVisitValue('source-query', '');
  const [selected, setSelected] = useVisitValue('source-group', '');
  const matches = useMemo(() => {
    const ids = matchingSources(query, Object.keys(totals));
    if (!query.trim()) ids.sort((a, b) => priority(a) - priority(b));
    return new Map(
      groups.map((group) => [
        group,
        ids.filter((id) => sources[id].group === group),
      ]),
    );
  }, [query]);
  const total = [...matches.values()].reduce((sum, ids) => sum + ids.length, 0);
  const choose = (group: string) => {
    setSelected(group);
    window.scrollTo(0, 0);
  };
  const options = ['', ...groups].map((group) => ({
    group,
    name: group || 'All sources',
    n: group ? matches.get(group)!.length : total,
  }));
  return (
    <section className="references">
      <div className="page-title">
        <h1>Sources</h1>
        <label className="field-search">
          <Lens size={17} />
          <input
            type="search"
            aria-label="Find a source"
            value={query}
            placeholder="Find a source"
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      <div className="source-layout">
        <div className="reference-sidebar">
          <fieldset className="reference-groups" aria-label="Source categories">
            {options.map(({ group, name, n }) => (
              <button
                key={group}
                onClick={() => choose(group)}
                aria-pressed={group === selected}
              >
                {name}
                <span>{formatCount(n)}</span>
              </button>
            ))}
          </fieldset>
          <label className="filter">
            <select
              aria-label="Source category"
              value={selected}
              onChange={(e) => choose(e.target.value)}
            >
              {options.map(({ group, name, n }) => (
                <option value={group} key={group}>
                  {name} ({formatCount(n)})
                </option>
              ))}
            </select>
            <ChevronDown size={16} />
          </label>
          <p className="hint">
            For exam study. Historical guidance may differ from current
            practice.
          </p>
        </div>
        <div className="source-lists">
          {groups
            .filter((group) => !selected || selected === group)
            .map((group) => {
              const results = matches.get(group)!;
              return results.length ? (
                <PublicationList
                  key={group + '-' + query}
                  group={group}
                  results={results}
                />
              ) : null;
            })}
          {!(selected ? matches.get(selected)?.length : total) && (
            <div className="empty">
              <h2>No matching sources</h2>
              {selected && total > 0 ? (
                <button className="secondary" onClick={() => choose('')}>
                  Search all sources
                </button>
              ) : (
                <button className="secondary" onClick={() => setQuery('')}>
                  Clear search
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
