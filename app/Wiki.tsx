import { useEffect, useMemo, useState } from 'react';
import type { Section } from '@/lib/curriculum';
import { categories } from '@/lib/curriculum';
import { matchingArticles } from '@/lib/search';
import {
  validComparison,
  wikiKey,
  wikiUrl,
  type WikiArticle,
  type WikiEntry,
} from '@/lib/wiki';
import { art, plural, Save, url, useApp, useVisitValue } from './ui';
import { ArrowRight, BookText, ChevronRight, Layers, Search } from './icons';
import { Missing } from './Reader';
import { wiki, wikiVersion } from '@/lib/wiki-catalogue';
import { WikiReader } from './WikiReader';

function SectionList() {
  const { data } = useApp();
  return (
    <div className="wiki-directory">
      {Object.keys(categories).map((category) => (
        <section key={category}>
          <h2>{category}</h2>
          <div className="wiki-grid">
            {data.sections
              .filter((s) => s.category === category)
              .map((s) => (
                <a key={s.id} href={wikiUrl(s.id)}>
                  <img src={art(s.id)} width="55" height="55" alt="" />
                  <span>
                    <strong>{s.title}</strong>
                    <small>
                      {plural(wiki.chapters.get(s.id)?.length ?? 0, 'article')}
                    </small>
                  </span>
                  <ChevronRight size={16} />
                </a>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
const alphabet = Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
const alphabetical = [...wiki.entries].sort((a, b) =>
  a.title.localeCompare(b.title, 'en-CA'),
);
function initial(entry: WikiEntry) {
  return entry.title.normalize('NFD').toUpperCase().match(/[A-Z]/)?.[0] ?? '#';
}
const available = new Set(alphabetical.map(initial));
function IndexList() {
  const [letter, choose] = useVisitValue('letter', '');
  const { data } = useApp();
  const items = alphabetical.filter((a) => !letter || initial(a) === letter);
  return (
    <div className="wiki-alphabet">
      <nav aria-label="Article index">
        {['', ...alphabet].map((l) => (
          <button
            key={l}
            disabled={!!l && !available.has(l)}
            aria-pressed={letter === l}
            onClick={() => choose(l)}
          >
            {l || 'All'}
          </button>
        ))}
      </nav>
      <div className="wiki-az">
        {items.map((a) => {
          const chapter = a.id.split('/')[0];
          return (
            <a key={a.id} href={wikiUrl(a.id)}>
              <span>{a.title}</span>
              <small>
                {data.sections.find((s) => s.id === chapter)?.title}
              </small>
            </a>
          );
        })}
      </div>
    </div>
  );
}
function WikiHome() {
  const [view, change] = useVisitValue('directory', 'Sections');
  const { setModal } = useApp();
  return (
    <>
      <div className="wiki-cover">
        <div>
          <div className="overline">
            <BookText size={17} />
            {plural(wiki.entries.length, 'article')} ·{' '}
            {plural(wiki.chapters.size, 'section')}
          </div>
          <h1>Psychiatry Wiki</h1>
          <button className="wiki-find" onClick={() => setModal('search')}>
            <Search size={20} />
            Search the Wiki
            <ArrowRight size={18} />
          </button>
        </div>
        <img src={art('handbook')} width="1000" height="500" alt="" />
      </div>
      <div className="wiki-views">
        {['Sections', 'A–Z'].map((label) => (
          <button
            key={label}
            aria-pressed={view === label}
            onClick={() => change(label)}
          >
            {label}
          </button>
        ))}
      </div>
      {view === 'Sections' ? <SectionList /> : <IndexList />}
    </>
  );
}
export function WikiCrumbs({
  section,
  article = false,
}: {
  section: Section;
  article?: boolean;
}) {
  return (
    <nav className="wiki-crumbs" aria-label="Breadcrumb">
      <a href={wikiUrl()}>Wiki</a>
      <ChevronRight size={14} />
      {article ? (
        <a href={wikiUrl(section.id)}>{section.title}</a>
      ) : (
        section.title
      )}
    </nav>
  );
}
function Chapter({
  section,
  articles,
}: {
  section: Section;
  articles: WikiEntry[];
}) {
  const { data } = useApp();
  const [filter, setFilter] = useVisitValue('wiki-filter', '');
  const matches = useMemo(
    () => matchingArticles(data, section, articles, filter),
    [data, section, articles, filter],
  );
  return (
    <div className="wiki-chapter">
      <WikiCrumbs section={section} />
      <div className="section-top">
        <img className="art" alt="" src={art(section.id)} />
        <div>
          <div className="overline">
            {section.category} · {plural(articles.length, 'article')}
          </div>
          <h1>{section.title}</h1>
        </div>
        <a className="inline-link" href={url(section.id)}>
          <Layers size={17} />
          Study
        </a>
      </div>
      {articles.length > 5 && (
        <div className="topic-heading">
          <h2>Articles</h2>
          <label className="field-search">
            <Search size={17} />
            <input
              type="search"
              placeholder="Find an article"
              aria-label="Find an article"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </label>
        </div>
      )}
      <div className="chapter-entries">
        {matches.map((a) => (
          <article key={a.id}>
            <div className="article-title">
              <h2>
                <a href={wikiUrl(a.id)}>{a.title}</a>
              </h2>
              <Save id={wikiKey(a.id)} />
            </div>
            <div className="chapter-links">
              {a.topics.map((topic) => (
                <a key={topic.id} href={wikiUrl(topic.id + '/~heading')}>
                  {topic.title}
                </a>
              ))}
            </div>
          </article>
        ))}
        {!matches.length && <output>No matching articles.</output>}
      </div>
    </div>
  );
}

// Load one chapter on demand. A new URL can reuse the same book immediately,
// including when returning from a study session or a footnote link.
const chapters = new Map<string, WikiArticle[]>();
const inFlight = new Map<string, Promise<WikiArticle[]>>();
function loadChapter(id: string) {
  let pending = inFlight.get(id);
  if (!pending) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    pending = fetch('/wiki/' + id + '.json?v=' + wikiVersion, {
      signal: controller.signal,
    })
      .then(async (r) => {
        if (!r.ok) throw new Error('Wiki unavailable');
        const entries: WikiArticle[] = await r.json();
        if (
          !Array.isArray(entries) ||
          entries.length !== wiki.chapters.get(id)?.length ||
          entries.some(
            (entry, i) =>
              !Array.isArray(entry.related) ||
              entry.id !== wiki.chapters.get(id)?.[i].id,
          )
        )
          throw new Error('Wiki revision mismatch');
        chapters.set(id, entries);
        return entries;
      })
      .finally(() => {
        clearTimeout(timeout);
        inFlight.delete(id);
      });
    inFlight.set(id, pending);
  }
  return pending;
}

export function Wiki({ id }: { id: string }) {
  const { data, visit } = useApp();
  const [chapter, topic, key, ...extra] = id.split('/');
  const section = data.sections.find((s) => s.id === chapter);
  const entry = wiki.byTopic.get(chapter + '/' + topic);
  const [content, setContent] = useState(() => chapters.get(chapter));
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!entry || content) return;
    let active = true;
    void loadChapter(chapter).then(
      (items) => {
        if (active) setContent(items);
      },
      () => {
        if (active) setFailed(true);
      },
    );
    return () => {
      active = false;
    };
  }, [entry, chapter, content, attempt]);
  const article = content?.find((a) => a.id === entry?.id);
  const valid =
    !extra.length &&
    (!key ||
      /^~[ph]\d+$/.test(key) ||
      key === '~heading' ||
      key === '~related' ||
      key === '~references' ||
      validComparison(data, id) ||
      data.concepts.has(id));
  useEffect(() => {
    const target = valid && article && id !== article.id ? wikiKey(id) : '';
    const frame = requestAnimationFrame(() => {
      const element = target && document.getElementById(target);
      if (element && visit.scroll === undefined) {
        element.scrollIntoView({ block: 'start' });
        element.focus({ preventScroll: true });
      } else {
        window.scrollTo(0, article || !entry ? (visit.scroll ?? 0) : 0);
        document.getElementById('main')?.focus({ preventScroll: true });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [article, id, visit, entry, valid]);
  if (!id) return <WikiHome />;
  const articles = wiki.chapters.get(chapter);
  if (!valid || !section || !articles) return <Missing />;
  if (id === chapter) return <Chapter section={section} articles={articles} />;
  if (!entry || (content && !article)) return <Missing />;
  if (!article)
    return (
      <div className="wiki-pending" aria-live="polite">
        <h1>{entry.title}</h1>
        {failed ? (
          <>
            <p>Couldn’t load this article.</p>
            <button
              className="secondary"
              onClick={() => {
                setFailed(false);
                setAttempt(attempt + 1);
              }}
            >
              Try again
            </button>
          </>
        ) : (
          <p>Loading article…</p>
        )}
      </div>
    );
  return (
    <div className="wiki-page">
      <WikiCrumbs section={section} article />
      <WikiReader section={section} article={article} anchor={id} />
    </div>
  );
}
