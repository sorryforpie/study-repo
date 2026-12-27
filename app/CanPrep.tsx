'use client';
import { useEffect, useEffectEvent, useState, useMemo } from 'react';
import { activeDecks, displayZone, type Mutation } from '@/lib/study';
import {
  Bookmark,
  LibraryBig,
  ChartNoAxesColumn,
  Search,
  Sun,
  Moon,
  Layers,
  BookText,
  Settings2,
  RefreshCw,
} from './icons';
import { type Library } from '@/lib/curriculum';
import { version } from '../.generated/version.json';
import { pendingSearch, readingHistory, type Visit } from './navigation';
import { useProfile } from './useProfile';
import { readCatalogue } from '@/lib/search-runner';
import { prepareSearch } from './search-client';
import { AppContext, useApp, focusConcept, title } from './ui';
import { Home } from './Home';
import { addArticleDecks } from '@/lib/wiki';
import { wiki } from '@/lib/wiki-catalogue';
import { Wiki } from './Wiki';
import { Reader, Study, Progress, Saved, Sources, Dialogs } from './Views';

function Header({ route, dark }: { route: string; dark: boolean }) {
  const { user, setModal, send, pending } = useApp();
  const shortcut = /Mac|iPad|iPhone/.test(navigator.userAgent)
    ? '⌘ K'
    : 'Ctrl K';
  const nav = [
    ['', 'Study', Layers],
    ['wiki', 'Wiki', BookText],
    ['progress', 'Progress', ChartNoAxesColumn],
    ['sources', 'Sources', LibraryBig],
  ] as const;
  return (
    <header className="site-header">
      <div className="wrap topbar">
        <a className="wordmark" href="#/" title="CanPrep Psychiatry home">
          <svg
            viewBox="0 0 48 48"
            width="44"
            height="44"
            fill="currentColor"
            aria-hidden="true"
          >
            <circle fill="#e99c48" cx="35" cy="11" r="6" />
            <path d="M1 40 19 7l8 15-4 5-4-9L8 40z" />
            <path d="M11 40 19 25l4 8 9-16 15 23h-8l-7-12-7 12z" />
          </svg>
          <span>
            CanPrep <small>Psychiatry</small>
            <span className="sr-only"> home</span>
          </span>
        </a>
        <nav className="main-nav" aria-label="Main">
          {nav.map(([id, title, Icon]) => (
            <a
              key={id}
              aria-current={
                (route === 'read' ? '' : route) === id ? 'page' : undefined
              }
              href={'#/' + id}
            >
              <Icon size={18} />
              {title}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button
            className="search"
            type="button"
            title="Search curriculum"
            aria-label={'Search ' + shortcut}
            aria-keyshortcuts="Control+k Meta+k"
            onClick={() => setModal('search')}
          >
            <Search size={17} />
            <span>Search </span>
            <kbd>{shortcut}</kbd>
          </button>
          <a
            href="#/saved"
            className="icon saved-tool"
            title="Saved"
            aria-label="Saved"
            aria-current={route === 'saved' ? 'page' : undefined}
          >
            <Bookmark size={20} />
          </a>
          <button
            className="icon theme"
            type="button"
            aria-label={dark ? 'Light mode' : 'Dark mode'}
            title={dark ? 'Light mode' : 'Dark mode'}
            disabled={pending}
            onClick={() =>
              void send({
                type: 'prefs',
                prefs: { ...user.prefs, theme: dark ? 'light' : 'dark' },
              })
            }
          >
            {dark ? <Sun size={21} /> : <Moon size={20} />}
          </button>
          <button
            className="icon"
            aria-label="Study settings"
            title="Study settings"
            onClick={() => setModal('settings')}
          >
            <Settings2 size={21} />
          </button>
          <button
            className="avatar"
            title="Profile"
            aria-label={
              user.name
                ? 'Profile · ' +
                  user.name
                    .split(/\s+/)
                    .map((s) => s[0])
                    .slice(0, 2)
                    .join('')
                    .toUpperCase()
                : 'Profile'
            }
            onClick={() => setModal('profile')}
          >
            {user.name ? (
              user.name
                .split(/\s+/)
                .map((s) => s[0])
                .slice(0, 2)
                .join('')
                .toUpperCase()
            ) : (
              <img src="/art/maple.webp" alt="" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

export function CanPrep() {
  const [data, setData] = useState<Library>();
  const [issue, setIssue] = useState(false);
  const [visit, setVisit] = useState<Visit>({ hash: '', filters: new Map() });
  const { hash } = visit;
  const [modal, setModal] = useState('');
  const [time, setTime] = useState(0);
  const [night, setNight] = useState(false);
  const { profile, send, notice, pending, refresh, clock } =
    useProfile(setTime);
  const zone = profile?.prefs.zone;
  const unsupported = useMemo(() => zone && displayZone(zone) !== zone, [zone]);
  const hidden = profile?.hidden;
  const decks = useMemo(
    () => (data && hidden ? activeDecks(data.decks, hidden) : undefined),
    [data, hidden],
  );
  const [undo, setUndo] = useState<{ id: string; account: string }>();
  useEffect(() => {
    if (!undo) return;
    const timer = setTimeout(() => setUndo(undefined), 6500);
    return () => clearTimeout(timer);
  }, [undo]);
  async function change(action: Mutation) {
    const saved = await send(action);
    if (saved && profile && action.type === 'hide')
      setUndo(
        action.hidden ? { id: action.id, account: profile.account } : undefined,
      );
    return saved;
  }
  const dark =
    profile?.prefs.theme === 'dark' ||
    (profile?.prefs.theme !== 'light' && night);
  const [route, ...parts] = hash.split('/');
  const id = parts.join('/');
  const active = route === 'study';
  const arrive = useEffectEvent((next: Visit) => {
    setVisit(next);
    setModal(
      profile && pendingSearch.get(next)?.account === profile.account
        ? 'return-search'
        : '',
    );
    setTime(clock());
  });
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const theme = () => setNight(media.matches);
    theme();
    media.addEventListener('change', theme);
    const stop = readingHistory((next) => arrive(next));
    const now = () => setTime(clock());
    const timer = setInterval(now, 10000);
    window.addEventListener('focus', now);
    const abort = new AbortController();
    void fetch('/curriculum.json?v=' + version, { signal: abort.signal })
      .then((res) => {
        if (!res.ok) throw new Error('Curriculum unavailable');
        return res.arrayBuffer();
      })
      .then((bytes) => {
        if (abort.signal.aborted) return;
        const library = readCatalogue(bytes);
        addArticleDecks(library, wiki.entries);
        prepareSearch(library, version, bytes);
        setData(library);
      })
      .catch(() => {
        if (!abort.signal.aborted) setIssue(true);
      });
    return () => {
      abort.abort();
      clearInterval(timer);
      stop();
      window.removeEventListener('focus', now);
      media.removeEventListener('change', theme);
    };
  }, [clock]);
  const loaded = !!profile;
  useEffect(() => {
    if (!data) return;
    const [section, topic] = id.split('/');
    const entry = data.items.get(topic ? section + '/' + topic : section);
    const subject = data.parts.get(id)?.title ?? (entry && title(entry));
    const labels: Record<string, string | undefined> = {
      wiki:
        wiki.byTopic.get(section + '/' + topic)?.title ??
        subject ??
        'Psychiatry Wiki',
      read: subject,
      study: subject ? subject + ' · Review' : 'Today’s review',
      saved: 'Saved',
      progress: 'Progress',
      sources: 'Sources',
    };
    document.title = labels[route]
      ? labels[route] + ' · CanPrep Psychiatry'
      : 'CanPrep · Psychiatry';
  }, [data, route, id]);
  useEffect(() => {
    if (!data || !loaded || route === 'wiki') return;
    // Apply after the router's fragment scroll, before the next paint.
    const position = route === 'study' ? undefined : visit.scroll;
    const frame = requestAnimationFrame(() => {
      if (position === undefined && route === 'read' && data.concepts.has(id))
        focusConcept(id);
      else {
        window.scrollTo(0, position ?? 0);
        document.getElementById('main')?.focus({ preventScroll: true });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [visit, id, route, data, loaded]);
  useEffect(() => {
    const hotkey = (e: KeyboardEvent) => {
      if (
        !modal &&
        !document.querySelector('dialog[open]') &&
        (e.metaKey || e.ctrlKey) &&
        e.key.toLowerCase() === 'k'
      ) {
        e.preventDefault();
        setModal('search');
      }
    };
    window.addEventListener('keydown', hotkey);
    return () => window.removeEventListener('keydown', hotkey);
  }, [modal]);
  useEffect(() => {
    const timer = requestAnimationFrame(() => setTime(clock()));
    return () => cancelAnimationFrame(timer);
  }, [profile, clock]);
  if (!data || !profile || !decks)
    return (
      <div
        className={
          'loading' +
          (dark ? ' night' : profile?.prefs.theme === 'light' ? ' light' : '')
        }
        aria-live="polite"
      >
        <img src="/favicon.svg" width="56" height="56" alt="CanPrep" />
        {issue || notice ? (
          <>
            <p>{issue ? 'Unable to load the curriculum.' : notice}</p>
            <button
              className="primary"
              onClick={() => window.location.reload()}
            >
              Try again
            </button>
          </>
        ) : (
          <span>Loading CanPrep…</span>
        )}
      </div>
    );
  const current =
    route === 'read' ? (
      <Reader id={id} />
    ) : route === 'wiki' ? (
      <Wiki id={id} />
    ) : active ? (
      <Study id={id} />
    ) : route === 'progress' ? (
      <Progress />
    ) : route === 'saved' ? (
      <Saved />
    ) : route === 'sources' ? (
      <Sources />
    ) : (
      <Home />
    );
  return (
    <AppContext.Provider
      value={{
        data,
        decks,
        visit,
        user: profile,
        send: change,
        pending,
        time,
        setModal,
      }}
    >
      <div className={'app' + (dark ? ' night' : '')} key={profile.account}>
        <a
          className="skip"
          href="#main"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('main')?.focus();
          }}
        >
          Skip to content
        </a>
        {!active && <Header route={route} dark={dark} />}
        {unsupported && (
          <div className="notice" aria-live="polite">
            This browser can’t display {zone}. Dates use Toronto time.
            <button onClick={() => setModal('settings')}>
              Change study day
            </button>
          </div>
        )}
        {notice && (
          <div className="notice" role="alert">
            {notice}
            <button onClick={() => void refresh()}>
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>
        )}
        <main
          className={'wrap' + (active ? ' focus-view' : '')}
          id="main"
          tabIndex={-1}
          key={hash}
        >
          {current}
        </main>
        {!modal &&
          undo?.account === profile.account &&
          profile.hidden.includes(undo.id) && (
            <output className={'undo-toast' + (active ? ' studying' : '')}>
              Card hidden{' '}
              <button
                disabled={pending}
                onClick={() =>
                  void change({ type: 'hide', id: undo.id, hidden: false })
                }
              >
                Undo
              </button>
            </output>
          )}
        {modal && <Dialogs key={modal} modal={modal} />}
      </div>
    </AppContext.Provider>
  );
}
