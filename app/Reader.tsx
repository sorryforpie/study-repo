import { StudyFigure } from './StudyFigures';
import { wikiUrl } from '@/lib/wiki';
import { wiki } from '@/lib/wiki-catalogue';
import { useCollectionSearch } from './Search';
import { useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookText,
  ChevronRight,
  CheckCircle2,
  Layers,
  Link2,
  Search,
  ChevronDown,
} from './icons';
import {
  partKey,
  type Concept,
  type Section,
  type Topic,
  type Library,
} from '@/lib/curriculum';
import { matchingTopics } from '@/lib/search';
import {
  art,
  formatCount,
  CardActions,
  Citations,
  DoseComparison,
  Crumbs,
  plural,
  ProgressBar,
  Save,
  StudyButton,
  title,
  url,
  useApp,
  useProgress,
  useVisitValue,
} from './ui';

export function Missing() {
  return (
    <section className="empty">
      <h2>Page unavailable</h2>
      <a className="primary" href="#/">
        Back to curriculum
      </a>
    </section>
  );
}
export function Reader({ id }: { id: string }) {
  const { data } = useApp();
  const [chapter, part] = id.split('/');
  const section = data.sections.find((s) => s.id === chapter);
  const topic = section?.topics.find((t) => t.id === chapter + '/' + part);
  if (!section || !data.items.has(id)) return <Missing />;
  return topic ? (
    <Article section={section} topic={topic} anchor={id} />
  ) : (
    <Overview section={section} />
  );
}

function DeckInfo({ id }: { id: string }) {
  const { seen, total } = useProgress(id);
  return (
    <div className="deck-info panel">
      <div className="overline">
        <Layers size={16} />
        Deck progress
      </div>
      <p>
        <b>{formatCount(seen)}</b> of {plural(total, 'card')} seen
      </p>
      <ProgressBar id={id} />
      <StudyButton id={id} />
    </div>
  );
}
function TopicRow({ topic, index }: { topic: Topic; index: number }) {
  const { seen, total } = useProgress(topic.id);
  return (
    <div className="topic-row">
      <a href={url(topic.id)}>
        <span className="num">
          {total > 0 && seen === total ? (
            <CheckCircle2 size={19} />
          ) : (
            String(index + 1).padStart(2, '0')
          )}
        </span>
        <div>
          <h3>{topic.title}</h3>
          <span className="muted">
            {seen ? seen + ' / ' : ''}
            {plural(total, 'card')}
          </span>
        </div>
        <ChevronRight className="end" size={17} />
      </a>
      <Save id={topic.id} />
    </div>
  );
}
function Overview({ section: s }: { section: Section }) {
  const { data } = useApp();
  const [filter, setFilter] = useVisitValue('topic', '');
  const matches = useMemo(
    () => matchingTopics(data, s, filter),
    [data, s, filter],
  );
  return (
    <>
      <Crumbs parts={[[s.title]]} />
      <div className="reader-layout">
        <div>
          <div className="section-top">
            <img className="art" alt="" src={art(s.id)} />
            <div>
              <div className="overline">
                {s.category} · {plural(s.topics.length, 'topic')}
                <a className="wiki-shortcut" href={wikiUrl(s.id)}>
                  <BookText size={15} /> Wiki
                </a>
              </div>
              <h1>{s.title}</h1>
            </div>
            <Save id={s.id} />
          </div>
          <div className="mobile-deck">
            <DeckInfo id={s.id} />
          </div>
          <div className="topic-heading">
            <h2>Topics</h2>
            {s.topics.length > 5 && (
              <label className="field-search">
                <Search size={17} />
                <input
                  type="search"
                  placeholder="Find a topic"
                  aria-label="Find a topic"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                />
              </label>
            )}
          </div>
          <div className="panel rows">
            {matches.map((topic) => (
              <TopicRow
                key={topic.id}
                topic={topic}
                index={s.topics.indexOf(topic)}
              />
            ))}
            {!matches.length && <output>No matching topics.</output>}
          </div>
        </div>
        <aside className="reading-nav">
          <DeckInfo id={s.id} />
          <Related section={s} />
        </aside>
      </div>
    </>
  );
}

const neighbours: Record<string, string[]> = {
  depression: ['bipolar', 'ect', 'perinatal', 'studies'],
  bipolar: ['depression', 'stabilizers', 'perinatal', 'psychosis'],
  psychosis: ['antipsychotics', 'emergencies', 'studies', 'substances'],
  anxiety: ['ocd', 'trauma', 'psychotherapy', 'pharmacology'],
  ocd: ['anxiety', 'development', 'psychotherapy'],
  trauma: ['anxiety', 'personality', 'somatic', 'psychotherapy'],
  development: ['childhood', 'lifespan', 'ocd'],
  perinatal: ['depression', 'bipolar', 'stabilizers'],
  personality: ['psychotherapy', 'trauma', 'forensics'],
  eating: ['childhood', 'psychotherapy', 'medical'],
  geriatrics: ['late-life', 'medical', 'neuroscience'],
  ethics: ['professional', 'forensics', 'assessment'],
  substances: ['emergencies', 'psychosis', 'psychotherapy'],
  ect: ['depression', 'bipolar', 'perinatal'],
  studies: ['research', 'depression', 'psychosis'],
  neuroscience: ['medical', 'pharmacology', 'geriatrics'],
  pharmacology: ['antipsychotics', 'stabilizers', 'emergencies'],
};
function related(data: Library, section: Section) {
  const direct = neighbours[section.id] ?? [];
  const inverse = Object.keys(neighbours).filter((id) =>
    neighbours[id].includes(section.id),
  );
  return Array.from(
    new Set([
      ...direct,
      ...inverse,
      ...data.sections
        .filter((s) => s.category === section.category)
        .map((s) => s.id),
    ]),
  )
    .filter((id) => data.items.has(id) && id !== section.id)
    .slice(0, 4);
}
function Related({ section }: { section: Section }) {
  const { data } = useApp();
  return (
    <div className="aside-links">
      <h3>Related sections</h3>
      {related(data, section).map((k) => (
        <a key={k} href={url(k)}>
          <img src={art(k)} alt="" width="29" height="29" />
          {title(data.items.get(k)!)}
          <ChevronRight className="end" size={15} />
        </a>
      ))}
    </div>
  );
}
export function ConceptRow({
  card: c,
  selected = false,
  host,
}: {
  card: Concept;
  selected?: boolean;
  host?: string;
}) {
  const { data, user } = useApp();
  const links = (data.alsoIn.get(c.id) ?? []).filter((link) => link !== host);
  return (
    <article
      id={c.id}
      tabIndex={-1}
      className={'concept' + (selected ? ' selected' : '')}
    >
      <div className="row-title">
        <h3>
          <a href={url(c.id)}>{c.label}</a>
        </h3>
        {user.cards[c.id] && !user.hidden.includes(c.id) && (
          <span className="seen" title="Seen">
            <CheckCircle2 size={14} />
            <span>Seen</span>
          </span>
        )}
        <CardActions id={c.id} />
      </div>
      <p className="concept-question">{c.question}</p>
      <p>{c.answer}</p>
      {c.detail && <p className="more">{c.detail}</p>}
      <DoseComparison card={c} expanded={selected} />
      <Citations refs={c.refs} />
      {!!links.length && (
        <div className="concept-links">
          {links.map((t) => (
            <a className="inline-link" key={t} href={url(t)}>
              <Link2 size={14} />
              {title(data.items.get(t)!)}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
function Article({
  section: s,
  topic: t,
  anchor,
}: {
  section: Section;
  topic: Topic;
  anchor: string;
}) {
  const { data } = useApp();
  const pos = s.topics.indexOf(t);
  const previous = s.topics[pos - 1],
    next = s.topics[pos + 1];
  const shared = data.shared[t.id] ?? [];
  const relatedTopics = new Map<string, Concept[]>();
  for (const id of shared) {
    const key = id.slice(0, id.lastIndexOf('/'));
    if (!relatedTopics.has(key)) relatedTopics.set(key, []);
    relatedTopics.get(key)!.push(data.concepts.get(id)!);
  }
  return (
    <>
      <Crumbs parts={[[s.title, url(s.id)], [t.title]]} />
      <div className="reader-layout">
        <div>
          <div className="overline">
            <BookOpen size={15} />
            Topic {pos + 1} of {s.topics.length}
            <a className="wiki-shortcut" href={wikiUrl(t.id)}>
              <BookText size={15} /> Wiki
            </a>
          </div>
          <div className="article-title">
            <h1>{t.title}</h1>
            <Save id={t.id} />
          </div>
          <div className="mobile-deck">
            <StudyButton id={t.id} />
            <select
              aria-label="Jump to heading"
              value=""
              className="secondary"
              onChange={(e) =>
                document.getElementById(e.target.value)?.scrollIntoView()
              }
            >
              <option value="">On this page</option>
              {t.groups.map((g, i) => (
                <option key={i} value={'group' + i}>
                  {g.title}
                </option>
              ))}
              {!!shared.length && (
                <option value="shared">Related concepts</option>
              )}
            </select>
          </div>
          <StudyFigure topic={t.id} />
          {t.groups.map((g, i) => (
            <section key={i} className="article-group" id={'group' + i}>
              <div className="part-heading">
                <h2>{g.title}</h2>
                {(t.groups.length > 1 || shared.length > 0) && (
                  <StudyButton id={partKey(t.id, g)} />
                )}
              </div>
              <div className="panel">
                {g.cards.map((c) => (
                  <ConceptRow key={c.id} card={c} selected={c.id === anchor} />
                ))}
              </div>
            </section>
          ))}
          {!!shared.length && (
            <section className="article-group" id="shared">
              <div className="part-heading">
                <h2>Related concepts</h2>
                <StudyButton id={partKey(t.id)} />
              </div>
              {[...relatedTopics].map(([key, cards]) => (
                <div className="shared panel" key={key}>
                  <a className="inline-link" href={url(key)}>
                    <Link2 size={15} />
                    {title(data.items.get(key)!)}
                  </a>
                  {cards.map((card) => (
                    <ConceptRow key={card.id} card={card} host={t.id} />
                  ))}
                </div>
              ))}
            </section>
          )}
          <div className="foot-actions">
            <StudyButton id={t.id} />
          </div>
          <div className="pager">
            <a href={url(previous?.id ?? s.id)}>
              <ArrowLeft size={17} />
              {previous?.title ?? s.title}
            </a>
            <a href={url(next?.id ?? s.id)}>
              {next?.title ?? s.title}
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
        <aside className="reading-nav">
          <DeckInfo id={t.id} />
          <div className="aside-links">
            <h3>On this page</h3>
            {t.groups.map((g, i) => (
              <button
                key={i}
                onClick={() =>
                  document.getElementById('group' + i)?.scrollIntoView()
                }
              >
                {g.title}
              </button>
            ))}
            {!!shared.length && (
              <button
                onClick={() =>
                  document.getElementById('shared')?.scrollIntoView()
                }
              >
                Related concepts
              </button>
            )}
            <a className="inline-link" href={url(s.id)}>
              <ArrowLeft size={16} />
              All topics
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}

export function Saved() {
  const { data, decks, user } = useApp();
  const [filter, setFilter] = useVisitValue('bookmarks', '');
  const [page, setPage] = useVisitValue('bookmarks-count', '40');
  const limit = Number(page);
  const { ids: saved, loading } = useCollectionSearch(user.saved, filter);
  return (
    <section className="narrow">
      <div className="page-title">
        <h1>Saved</h1>
        <span aria-live="polite">
          {loading ? 'Searching…' : plural(saved.length, 'bookmark')}
        </span>
      </div>
      {(user.saved.length > 5 || !!filter) && (
        <label className="field-search collection-search">
          <Search size={17} />
          <input
            type="search"
            aria-label="Search bookmarks"
            placeholder="Search bookmarks"
            value={filter}
            onChange={(e) => {
              setPage('40');
              setFilter(e.target.value);
            }}
          />
        </label>
      )}
      {saved.length ? (
        <div className="panel rows">
          {saved.slice(0, limit).map((id) => {
            const item = data.items.get(id)!;
            const article = wiki.byKey.get(id);
            const section = (article?.id ?? id).split('/')[0];
            const parent = article
              ? data.items.get(section)
              : id.includes('/')
                ? data.items.get(id.slice(0, id.lastIndexOf('/')))
                : null;
            return (
              <div key={id} className="topic-row">
                <a href={url(id)}>
                  <img src={art(section)} width="42" height="42" alt="" />
                  <div>
                    <h3>{article?.title ?? title(item)}</h3>
                    <span className="muted">
                      {article && 'Wiki · '}
                      {parent
                        ? title(parent)
                        : plural(decks.get(id)!.length, 'card')}
                    </span>
                  </div>
                  <ChevronRight className="end" size={17} />
                </a>
                <Save id={id} />
              </div>
            );
          })}
          {saved.length > limit && (
            <button
              className="inline-link more-sources"
              onClick={() => setPage(String(limit + 40))}
            >
              Show more <ChevronDown size={16} />
            </button>
          )}
        </div>
      ) : loading ? null : filter ? (
        <div className="panel rows">
          <output>No matching bookmarks.</output>
        </div>
      ) : (
        <div className="empty panel">
          <img src={art('loon')} width="106" height="106" alt="" />
          <h2>No bookmarks yet</h2>
          <a href="#/" className="secondary">
            Browse curriculum
          </a>
        </div>
      )}
    </section>
  );
}
