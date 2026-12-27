import { useEffect, useEffectEvent, useMemo, useState, useRef } from 'react';
import {
  Search as Lens,
  ArrowLeft,
  Check,
  ChevronRight,
  ChevronDown,
  X,
} from './icons';
import {
  SearchIndex,
  excerpts,
  matchingSources,
  normalize,
  type ExcerptPart,
} from '@/lib/search';
import { sources } from '@/lib/sources';
import type { Query, Reply } from '@/lib/search-runner';
import { searchClient } from './search-client';
import sourceTotals from '../.generated/source-totals.json';
import { art, plural, url, useApp, focusConcept } from './ui';
import { pendingSearch } from './navigation';
import { wiki } from '@/lib/wiki-catalogue';
import { wikiKey } from '@/lib/wiki';

function marked(parts: ExcerptPart[]) {
  return parts.map((p, i) =>
    p.marked ? <mark key={i}>{p.text}</mark> : p.text,
  );
}

const batch = 30;
const noSource = 'all';
// A late answer must never overwrite a newer query or reopen a dismissed sheet.
function useMatches(
  request: Query | undefined,
  onReply?: (reply: Reply) => void,
  revision = 0,
) {
  const { data } = useApp();
  const [state, setState] = useState<{
    request: Query;
    reply: Reply;
    revision: number;
  }>();
  const receive = useEffectEvent(
    (sent: Query, reply: Reply, attempt: number) => {
      if (sent !== request || revision !== attempt) return;
      setState({ request: sent, reply, revision });
      onReply?.(reply);
    },
  );
  useEffect(() => {
    if (!request) return;
    const subscribe = searchClient(data);
    return subscribe(request, (reply) => receive(request, reply, revision));
  }, [request, data, revision]);
  return state?.request === request && state?.revision === revision
    ? state.reply
    : undefined;
}

export function useCollectionSearch(items: string[], raw: string) {
  const { data } = useApp();
  const text = raw.trim();
  const request = useMemo(
    () => (text.length >= 2 ? { text, collection: items } : undefined),
    [items, text],
  );
  const result = useMatches(request);
  const ids = useMemo(
    () =>
      request
        ? (result?.ids ?? [])
        : items.filter((id) => data.items.has(id) || wiki.byKey.has(id)),
    [result, items, data, request],
  );
  return { ids, loading: !!request && !result };
}

export function Search({
  source = '',
  resume = false,
}: {
  source?: string;
  resume?: boolean;
}) {
  const { data, setModal, visit, user } = useApp();
  const previous = resume ? pendingSearch.get(visit) : undefined;
  const saved = previous?.account === user.account ? previous : undefined;
  const [inWiki, setWiki] = useState(
    saved?.wiki ?? (visit.hash === 'wiki' || visit.hash.startsWith('wiki/')),
  );
  const [query, setQuery] = useState(saved?.query ?? '');
  const [filter, setFilter] = useState(saved?.section ?? '');
  const [ref, setRef] = useState(saved?.source ?? source);
  const [selectingSource, setSelectingSource] = useState(false);
  const [sourceQuery, setSourceQuery] = useState('');
  const [retry, setRetry] = useState(0);
  const enter = useRef(false);
  const [active, setActive] = useState<number | string>(saved?.selected ?? 0);
  const [limit, setLimit] = useState(saved?.limit ?? batch);
  useEffect(() => {
    pendingSearch.delete(visit);
  }, [visit]);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const searching = query.trim().length >= 2 || !!ref || !!filter;
  const initial = query.trim().length === 1 ? normalize(query) : '';
  const text = query.trim();
  const scope = selectingSource ? '' : ref;
  const request = useMemo(
    () =>
      searching || selectingSource
        ? {
            text,
            section: filter,
            source: scope,
            counts: selectingSource,
            wiki: inWiki,
          }
        : undefined,
    [text, filter, scope, searching, selectingSource, inWiki],
  );
  const reset = () => {
    enter.current = false;
    setActive(0);
    setLimit(batch);
    if (list.current) list.current.scrollTop = 0;
  };
  const edit = (text: string) => {
    reset();
    if (selectingSource) setSourceQuery(text);
    else setQuery(text);
  };
  const chooseSource = (open: boolean) => {
    reset();
    setSourceQuery('');
    setSelectingSource(open);
    input.current?.focus();
  };
  const select = (id: string) => {
    if (selectingSource) {
      setRef(id === noSource ? '' : id);
      chooseSource(false);
      return;
    }
    setModal('');
    if (window.location.hash === url(id)) {
      requestAnimationFrame(() => focusConcept(id));
    } else {
      pendingSearch.set(visit, {
        account: user.account,
        wiki: inWiki,
        query,
        section: filter,
        source: ref,
        selected: id,
        limit,
      });
      window.location.hash = url(id);
    }
  };
  const answer = useMatches(
    request,
    (reply) => {
      if (!enter.current || (!reply.complete && (inWiki || !reply.ids.length)))
        return;
      enter.current = false;
      if (reply.ids.length)
        select(
          typeof active === 'string' && reply.ids.includes(active)
            ? active
            : reply.ids[0],
        );
    },
    retry,
  );
  const index = answer?.complete;
  const counts = answer?.counts;
  const matched = answer?.highlight ?? query;
  const ids = useMemo(() => {
    if (!searching)
      return data.sections
        .filter(
          (s) =>
            !initial ||
            normalize(s.title)
              .split(' ')
              .some((w) => w.startsWith(initial)),
        )
        .map((s) => (inWiki ? wikiKey(s.id) : s.id));
    return answer?.ids ?? [];
  }, [answer, searching, data, initial, inWiki]);
  const previews = useMemo(() => new SearchIndex(), []);
  const publications = useMemo(() => {
    if (!selectingSource) return [];
    const valid = counts ? counts.keys() : Object.keys(sourceTotals);
    return [
      ...(!sourceQuery ? [noSource] : []),
      ...matchingSources(sourceQuery, valid),
    ];
  }, [sourceQuery, selectingSource, counts]);
  const results = selectingSource ? publications : ids;
  // A result selected before full text was available may have moved.
  const position =
    typeof active === 'string' ? results.indexOf(active) : active;
  const current =
    position >= limit ? 0 : Math.max(0, Math.min(position, results.length - 1));
  useEffect(() => {
    const frame = requestAnimationFrame(() =>
      document
        .getElementById('hit' + current)
        ?.scrollIntoView({ block: 'nearest' }),
    );
    return () => cancelAnimationFrame(frame);
  }, [current]);
  const value = selectingSource ? sourceQuery : query;
  const emphasis = selectingSource ? sourceQuery : matched;
  const highlight = useMemo(() => excerpts(emphasis), [emphasis]);
  const label = selectingSource
    ? 'Find a source'
    : inWiki
      ? 'Search Wiki'
      : 'Search notes';
  const status = selectingSource
    ? plural(publications.length - Number(!sourceQuery), 'source')
    : !searching
      ? 'Browse sections'
      : index
        ? plural(ids.length, 'result')
        : 'Searching…';
  const content = useMemo(
    () =>
      selectingSource
        ? []
        : ids.slice(0, limit).map((id) => {
            if (inWiki) {
              const chapter = id.split('/')[1];
              const hit = answer?.articles?.get(id);
              const title =
                hit?.title ??
                data.sections.find((s) => s.id === chapter)?.title ??
                '';
              return (
                <>
                  <img width="38" height="38" src={art(chapter)} alt="" />
                  <div>
                    {hit?.context && <small>{hit.context}</small>}
                    <b>{marked(highlight(title))}</b>
                    {hit?.text && <p>{marked(highlight(hit.text, 160))}</p>}
                    {!hit && (
                      <small>
                        {plural(
                          wiki.chapters.get(chapter)?.length ?? 0,
                          'article',
                        )}
                      </small>
                    )}
                  </div>
                  <ChevronRight size={16} className="end" />
                </>
              );
            }
            if (!previews.rows.has(id)) previews.add(data, id, false);
            const row = previews.rows.get(id)!;
            const heading = highlight(row.heading);
            const body = searching && row.body ? highlight(row.body, 160) : [];
            const citation = highlight(row.sources, 120);
            const byTitle =
              searching &&
              value &&
              row.refs.length &&
              ![...citation, ...body, ...heading].some((p) => p.marked)
                ? row.refs
                    .map((k) => sources[k].title)
                    .find((t) => highlight(t).some((p) => p.marked))
                : undefined;
            return (
              <>
                <img
                  width="38"
                  height="38"
                  src={art(id.split('/')[0])}
                  alt=""
                />
                <div>
                  {row.context && <small>{row.context}</small>}
                  <b>{marked(heading)}</b>
                  {!!body.length && <p>{marked(body)}</p>}
                  {searching && row.sources && (
                    <small>
                      {marked(citation)}
                      {byTitle && <> · {marked(highlight(byTitle, 95))}</>}
                    </small>
                  )}
                </div>
                <ChevronRight size={16} className="end" />
              </>
            );
          }),
    [
      ids,
      limit,
      previews,
      data,
      searching,
      value,
      highlight,
      selectingSource,
      inWiki,
      answer,
    ],
  );
  return (
    <>
      <div className="search-line">
        {selectingSource ? (
          <button
            type="button"
            className="icon back-search"
            aria-label="Back to results"
            onClick={() => chooseSource(false)}
          >
            <ArrowLeft size={20} />
          </button>
        ) : (
          <Lens size={21} />
        )}
        <input
          ref={input}
          maxLength={160}
          type="text"
          inputMode="search"
          enterKeyHint="go"
          autoComplete="off"
          spellCheck={false}
          value={value}
          aria-label={label}
          placeholder={
            selectingSource
              ? 'Find a source…'
              : inWiki
                ? 'Search the Wiki…'
                : 'Search notes, cards, sources…'
          }
          role="combobox"
          aria-expanded="true"
          aria-autocomplete="list"
          aria-controls="hits"
          aria-activedescendant={results.length ? 'hit' + current : undefined}
          onChange={(e) => edit(e.target.value)}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return;
            if (e.key === 'Escape' && selectingSource) {
              e.preventDefault();
              e.stopPropagation();
              chooseSource(false);
              return;
            }
            if (e.key === 'Enter') {
              e.preventDefault();
              if (inWiki && searching && !index && !selectingSource)
                enter.current = true;
              else if (results[current]) select(results[current]);
              else if (searching && !index && !selectingSource)
                enter.current = true;
              return;
            }
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
              e.preventDefault();
              const next = Math.max(
                0,
                Math.min(
                  results.length - 1,
                  current + (e.key === 'ArrowDown' ? 1 : -1),
                ),
              );
              if (next >= limit) setLimit(limit + batch);
              setActive(results[next] ?? next);
            }
          }}
        />
        {!!value && (
          <button
            className="clear-query"
            aria-label="Clear search"
            onClick={() => {
              edit('');
              input.current?.focus();
            }}
          >
            Clear
          </button>
        )}
      </div>
      {!selectingSource && (
        <div className="search-filters">
          <div className="search-scope">
            {['Study', 'Wiki'].map((title) => (
              <button
                key={title}
                aria-pressed={inWiki === (title === 'Wiki')}
                onClick={() => {
                  reset();
                  setWiki(title === 'Wiki');
                  input.current?.focus({ preventScroll: true });
                }}
              >
                {title}
              </button>
            ))}
          </div>
          <select
            aria-label="Search in section"
            value={filter}
            onChange={(e) => {
              reset();
              setFilter(e.target.value);
            }}
          >
            <option value="">All sections</option>
            {data.sections.map((s) => (
              <option value={s.id} key={s.id}>
                {s.title}
              </option>
            ))}
          </select>
          <div className={'source-filter' + (ref ? ' applied' : '')}>
            <button
              aria-label={
                (ref ? sources[ref].short : 'All sources') +
                ' · Filter by source'
              }
              title="Filter by source"
              onClick={() => chooseSource(true)}
            >
              <span>{ref ? sources[ref].short : 'All sources'}</span>
              {!ref && <ChevronDown size={15} />}
            </button>
            {ref && (
              <button
                aria-label="Clear source filter"
                onClick={() => {
                  reset();
                  setRef('');
                  input.current?.focus();
                }}
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>
      )}
      <div aria-live="polite" className="overline result-count">
        {status}
        {answer?.limited && (
          <button
            className="inline-link"
            onClick={() => {
              setRetry((n) => n + 1);
              input.current?.focus();
            }}
          >
            Full text unavailable · Retry
          </button>
        )}
      </div>
      <div
        className={'hits' + (!results.length ? ' no-results' : '')}
        ref={list}
      >
        {/* Each search option has a multi-line preview and keyboard navigation. */}
        <div
          className={selectingSource ? 'source-results' : ''}
          id="hits"
          // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
          role="listbox"
          aria-label={selectingSource ? 'Sources' : 'Search results'}
          aria-busy={!!request && !answer}
        >
          {results.slice(0, limit).map((id, i) => {
            const hit = 'hit' + i;
            if (selectingSource) {
              const item = sources[id];
              return (
                <button
                  key={id}
                  id={hit}
                  // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
                  role="option"
                  tabIndex={-1}
                  aria-selected={current === i}
                  aria-posinset={i + 1}
                  aria-setsize={results.length}
                  onClick={() => select(id)}
                >
                  <div>
                    <b>
                      {item ? marked(highlight(item.short)) : 'All sources'}
                    </b>
                    {item && <small>{marked(highlight(item.title))}</small>}
                  </div>
                  {item && counts && (
                    <span className="muted">
                      {plural(counts.get(id) ?? 0, inWiki ? 'article' : 'card')}
                    </span>
                  )}
                  {id === (ref || noSource) && <Check size={17} />}
                </button>
              );
            }
            return (
              <a
                key={id}
                href={url(id)}
                id={hit}
                tabIndex={-1}
                // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
                role="option"
                aria-selected={current === i}
                aria-posinset={i + 1}
                aria-setsize={results.length}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey) {
                    e.preventDefault();
                    select(id);
                  }
                }}
              >
                {content[i]}
              </a>
            );
          })}
        </div>
        {results.length > limit && (
          <button
            className="secondary more-results"
            onClick={() => {
              setActive(limit);
              setLimit(limit + batch);
              input.current?.focus({ preventScroll: true });
            }}
          >
            Show more
          </button>
        )}
      </div>
      {!results.length && index && <p className="search-empty">No matches.</p>}
    </>
  );
}
