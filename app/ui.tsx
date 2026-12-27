import type { Visit } from './navigation';
import { useEffect, useRef, useState, createContext, useContext } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  ChevronRight,
  ExternalLink,
  Layers,
  Eye,
  EyeOff,
  Check,
  X,
} from './icons';
import {
  studyIds,
  type Concept,
  type Entry,
  type Library,
} from '@/lib/curriculum';
import { studyQueue, type Mutation, type Profile } from '@/lib/study';
import { references, type Source } from '@/lib/sources';
import { comparisonAnchor, wikiKey } from '@/lib/wiki';

export type ContextData = {
  data: Library;
  visit: Visit;
  decks: Library['decks'];
  user: Profile;
  send: (m: Mutation) => Promise<boolean>;
  pending: boolean;
  time: number;
  setModal: (v: string) => void;
};
export const AppContext = createContext<ContextData | null>(null);
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('Missing app context');
  return ctx;
}
export function useVisitValue(key: string, initial: string) {
  const { visit, user } = useApp();
  const name = user.account + '/' + key;
  const [value, setValue] = useState(() => visit.filters.get(name) ?? initial);
  return [
    value,
    (next: string) => {
      visit.filters.set(name, next);
      setValue(next);
    },
  ] as const;
}
const countFormat = new Intl.NumberFormat('en-CA');
export const formatCount = (value: number) => countFormat.format(value);
export const plural = (n: number, unit: string) =>
  formatCount(n) + ' ' + unit + (n === 1 ? '' : 's');
export const title = (entry: Entry) =>
  'label' in entry ? entry.label : entry.title;
export const url = (id: string) =>
  !id || id.startsWith('wiki/') ? '#/' + id : '#/read/' + id;
export function focusConcept(id: string) {
  const target = document.getElementById(id);
  if (!target) {
    window.scrollTo(0, 0);
    return;
  }
  const available =
    window.innerHeight -
    (document.querySelector('.site-header')?.clientHeight ?? 0) -
    80;
  target.scrollIntoView({
    block: target.clientHeight > available ? 'start' : 'center',
  });
  target.focus({ preventScroll: true });
}
export function art(id: string) {
  return '/art/' + id + '.webp';
}
export function useProgress(id: string) {
  const { user, decks } = useApp();
  const ids = decks.get(id)!;
  const seen = ids.filter((k) => user.cards[k]).length;
  return {
    seen,
    total: ids.length,
    percent: ids.length ? Math.floor((100 * seen) / ids.length) : 0,
  };
}
export function ProgressBar({ id }: { id: string }) {
  const { seen, total, percent } = useProgress(id);
  return (
    <div
      className="progress-line"
      title={formatCount(seen) + ' of ' + formatCount(total) + ' cards seen'}
    >
      <progress
        className="rail"
        aria-label="Cards seen"
        value={seen}
        max={total || 1}
      />
      <span>{seen > 0 && percent === 0 ? '<1' : percent}%</span>
    </div>
  );
}
export function Save({
  id,
  concealed = false,
}: {
  id: string;
  concealed?: boolean;
}) {
  const { user, data, send, pending } = useApp();
  const saved = user.saved.includes(id);
  const label =
    (saved ? 'Remove bookmark for ' : 'Bookmark ') +
    (concealed
      ? 'this card'
      : (data.parts.get(id)?.title ?? title(data.items.get(id)!)));
  return (
    <button
      className={'icon save' + (saved ? ' marked' : '')}
      aria-pressed={saved}
      aria-label={label}
      title={label}
      disabled={pending}
      onClick={() => void send({ type: 'save', id, saved: !saved })}
    >
      {saved ? <BookmarkCheck size={19} /> : <Bookmark size={19} />}
    </button>
  );
}
export function CardActions({
  id,
  concealed = false,
}: {
  id: string;
  concealed?: boolean;
}) {
  const { user, send, pending, data } = useApp();
  const hidden = user.hidden.includes(id);
  const action = hidden ? 'Restore card' : 'Hide card from reviews';
  return (
    <div className="card-actions">
      <button
        className={hidden ? 'restore-card' : 'icon visibility'}
        disabled={pending}
        title={action}
        aria-label={
          concealed ? action : action + ' · ' + data.concepts.get(id)!.label
        }
        onClick={() => void send({ type: 'hide', id, hidden: !hidden })}
      >
        {hidden ? (
          <>
            <Eye size={16} />
            Restore
          </>
        ) : (
          <EyeOff size={18} />
        )}
      </button>
      <Save id={id} concealed={concealed} />
    </div>
  );
}
export function StudyButton({
  id,
  hero = false,
}: {
  id: string;
  hero?: boolean;
}) {
  const { data, decks, user, time, setModal } = useApp();
  const part = data.parts.get(id);
  const ids =
    decks.get(id) ?? part!.ids.filter((key) => !user.hidden.includes(key));
  const style = part && !id.startsWith('wiki/') ? 'part-study' : 'primary';
  if (!ids.length)
    return (
      <button className={style} onClick={() => setModal('hidden')}>
        <EyeOff size={16} />
        Hidden cards
      </button>
    );
  const q = studyQueue(ids, user, time);
  if (!q.all.length)
    return (
      <button
        className={style}
        onClick={() => setModal(q.blocked ? 'settings' : 'queue:' + id)}
      >
        <Check size={16} />
        {q.blocked ? 'Daily limit reached' : 'Caught up'}
      </button>
    );
  if (part)
    return (
      <a
        className={style}
        href={'#/study/' + id}
        aria-label={
          'Study ' + plural(q.all.length, 'card') + ' · ' + part.title
        }
      >
        <Layers size={15} />
        Study {plural(q.all.length, 'card')}
      </a>
    );
  return (
    <a className="primary" href={'#/study/' + id}>
      {hero ? (
        <>
          <Layers size={19} />
          Start review
        </>
      ) : (
        <>Study {plural(q.all.length, 'card')}</>
      )}
      <ArrowRight size={18} />
    </a>
  );
}
export function Counts({ id = '' }: { id?: string }) {
  const { data, user, time } = useApp();
  const q = studyQueue(studyIds(data, id)!, user, time);
  return (
    <div className="counts">
      <span>
        <i className="blue" />
        <b>{formatCount(q.fresh)}</b> New
      </span>
      <span>
        <i className="gold" />
        <b>{formatCount(q.learning)}</b> Learning
      </span>
      <span>
        <i className="green" />
        <b>{formatCount(q.due)}</b> Due
      </span>
    </div>
  );
}

export function Modal({
  label,
  heading,
  children,
  close,
  className = '',
}: {
  label: string;
  heading?: string;
  children: React.ReactNode;
  close: () => void;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const backdrop = useRef(false);
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    el.querySelector<HTMLInputElement>('input[role="combobox"]')?.focus();
    return () => el.close();
  }, []);
  const dismiss = (
    <button aria-label="Close" className="icon close" onClick={close}>
      <X size={20} />
    </button>
  );
  return (
    <dialog
      aria-label={label}
      ref={ref}
      onCancel={close}
      className={className}
      onPointerDown={(event) => {
        backdrop.current = event.target === event.currentTarget;
      }}
      onPointerUp={(event) => {
        if (backdrop.current && event.target === event.currentTarget) {
          event.preventDefault();
          close();
        }
        backdrop.current = false;
      }}
    >
      <div className="modal-inner">
        {heading ? (
          <div className="modal-heading">
            <h2>{heading}</h2>
            {dismiss}
          </div>
        ) : (
          dismiss
        )}
        {children}
      </div>
    </dialog>
  );
}
export function SourceInfo({ source }: { source: Source }) {
  return (
    <div className="source-info">
      <b>{source.short}</b>
      <div>{source.title}</div>
      {source.note && <p>{source.note}</p>}
      {source.url && (
        <a href={source.url} rel="noreferrer" target="_blank">
          View publication <ExternalLink size={13} />
        </a>
      )}
    </div>
  );
}
export function Citations({ refs }: { refs: string }) {
  const { setModal } = useApp();
  const citations = references(refs);
  if (!citations.length) return null;
  return (
    <div className="citations">
      {citations.map(({ id, source, locator }, i) => (
        <button
          onClick={() => setModal('ref:' + id)}
          key={i}
          title={source.title}
        >
          {source.short}
          {locator ? ' · ' + locator : ''}
        </button>
      ))}
    </div>
  );
}

export function Crumbs({ parts }: { parts: [string, string?][] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <a href="#/">Curriculum</a>
      {parts.map(([name, href]) => (
        <span key={name}>
          <ChevronRight size={14} />
          {href ? <a href={href}>{name}</a> : name}
        </span>
      ))}
    </nav>
  );
}
export function useLocal<T extends string>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      return (localStorage.getItem(key) as T) || initial;
    } catch {
      return initial;
    }
  });
  return [
    value,
    (v: T) => {
      setValue(v);
      try {
        localStorage.setItem(key, v);
      } catch {}
    },
  ] as const;
}

export function DoseComparison({
  card,
  expanded = false,
  named = false,
  anchor,
  onSource,
}: {
  card: Concept;
  expanded?: boolean;
  named?: boolean;
  anchor?: string;
  onSource?: (id: string) => void;
}) {
  const { setModal } = useApp();
  if (!card.comparison) return null;
  const row = anchor
    ? card.comparison.findIndex(
        (_, i) => comparisonAnchor(card.id, i) === anchor,
      )
    : -1;
  return (
    <details className="dose-compare" open={expanded || row >= 0}>
      <summary>Compare sources{named && ' · ' + card.label}</summary>
      <dl>
        {card.comparison.map(([ref, fact], i) => {
          const cited = references(ref);
          return (
            <div
              key={ref + fact}
              {...(row === i && anchor
                ? { id: wikiKey(anchor), className: 'wiki-match', tabIndex: -1 }
                : {})}
            >
              <dt>
                {cited.length ? (
                  cited.map(({ id, source, locator }) => (
                    <div key={id + locator}>
                      <button
                        className="inline-link"
                        onClick={() =>
                          onSource ? onSource(id) : setModal('ref:' + id)
                        }
                      >
                        {source.short}
                      </button>
                      {locator && <small>{locator}</small>}
                    </div>
                  ))
                ) : (
                  <span>Earlier example</span>
                )}
              </dt>
              <dd>{fact}</dd>
            </div>
          );
        })}
      </dl>
    </details>
  );
}
