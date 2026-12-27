import {
  Fragment,
  useEffect,
  useRef,
  useMemo,
  useState,
  type ReactNode,
  type ComponentProps,
  type MouseEvent,
} from 'react';
import type { Section } from '@/lib/curriculum';
import {
  type WikiArticle,
  type WikiBlock,
  type WikiPart,
  type Passage,
  passages,
  wikiKey,
  wikiPlain,
  wikiUrl,
} from '@/lib/wiki';
import { annotate, footnoteLabel, type Citation } from '@/lib/wiki-references';
import {
  ArrowUp,
  Layers,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  ChevronRight,
} from './icons';
import {
  DoseComparison,
  Modal,
  Save,
  SourceInfo,
  art,
  StudyButton,
  url,
  useApp,
  useVisitValue,
} from './ui';
import { wiki } from '@/lib/wiki-catalogue';
import { StudyFigure } from './StudyFigures';
import { DiagnosticTable } from './DiagnosticTable';
import { illustrateAfter } from '@/lib/figures';

function IllustratedText({
  part,
  reading,
}: {
  part: WikiPart;
  reading: Reading;
}) {
  const anchor = illustrateAfter[part.id];
  const position = anchor
    ? part.blocks.findLastIndex((b) =>
        passages(b).some((p) => p.keys.includes(part.id + '/' + anchor)),
      )
    : -1;
  return part.blocks.map((b, i) => (
    <Fragment key={i}>
      <Block block={b} reading={reading} />
      {i === position &&
        (part.id === 'research/diagnosis' ? (
          <DiagnosticTable />
        ) : (
          <StudyFigure topic={part.id} />
        ))}
    </Fragment>
  ));
}

function jump(id: string) {
  const el = document.getElementById(wikiKey(id));
  if (el) {
    el.scrollIntoView();
    el.focus({ preventScroll: true });
  } else {
    window.scrollTo(0, 0);
    document.getElementById('main')?.focus({ preventScroll: true });
  }
}
function Link({
  to,
  children,
  ...props
}: Omit<ComponentProps<'a'>, 'href'> & { to: string }) {
  const href = wikiUrl(to);
  function activate(e: MouseEvent<HTMLAnchorElement>) {
    if (
      window.location.hash === href &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.shiftKey &&
      !e.altKey
    ) {
      e.preventDefault();
      jump(to);
    }
  }
  return (
    <a {...props} href={href} onClick={activate}>
      {children}
    </a>
  );
}

// Only the two documented Wiki marks are parsed. Text and link labels
// always stay React strings, including literal '<' used for thresholds.
function inline(text: string): ReactNode {
  const pieces = text.split(/(\*\*.*?\*\*|\[[^\]]+\]\([^)]+\))/);
  if (pieces.length === 1) return text;
  return pieces.map((part, i) => {
    if (i % 2 === 0) return part;
    if (part.startsWith('**'))
      return <strong key={i}>{inline(part.slice(2, -2))}</strong>;
    const [label, id] = part.slice(1, -1).split('](');
    return (
      <Link key={i} to={id}>
        {inline(label)}
      </Link>
    );
  });
}

type Reading = {
  markup: ReturnType<typeof annotate>;
  anchor: string;
  open: (passage: Passage) => void;
};

function Footnote({
  passage,
  reading,
}: {
  passage: Passage;
  reading: Reading;
}) {
  const notes = reading.markup.notes.get(passage)!;
  if (!notes.length) return null;
  const label = footnoteLabel(notes);
  return (
    <sup>
      <button
        className="wiki-cite"
        aria-label={'References ' + label}
        title={notes.map((c) => c.source.short).join(' · ')}
        onClick={() => reading.open(passage)}
      >
        {label}
      </button>
    </sup>
  );
}

function anchorProps(p: Passage, r: Reading) {
  // An exact card hit may point to a row, a list item or a paragraph.
  if (r.markup.primary.get(r.anchor) === p || r.markup.line.get(r.anchor) === p)
    return { id: wikiKey(r.anchor), className: 'wiki-match', tabIndex: -1 };
  return {};
}
function Block({ block, reading }: { block: WikiBlock; reading: Reading }) {
  const line = (p: Passage) => (
    <>
      {inline(p.text)}
      <Footnote passage={p} reading={reading} />
    </>
  );
  switch (block.kind) {
    case 'heading':
      return (
        <h3 id={wikiKey(block.id)} tabIndex={-1}>
          {block.title}
        </h3>
      );
    case 'prose':
      return (
        <p {...anchorProps(block.passage, reading)}>{line(block.passage)}</p>
      );
    case 'list':
      return (
        <ul>
          {block.items.map((p, i) => (
            <li key={i} {...anchorProps(p, reading)}>
              {line(p)}
            </li>
          ))}
        </ul>
      );
    case 'table': {
      // Long single-word labels such as electroencephalography can consume
      // most of the width on a phone even in a two-column table.
      const stack =
        block.columns.length > 2 ||
        block.rows.some((p) =>
          /[\p{L}\p{N}]{15}/u.test(wikiPlain(p.text.split('|', 1)[0])),
        );
      return (
        <div
          className={
            'wiki-table cols-' +
            block.columns.length +
            (stack ? ' mobile-stack' : '')
          }
        >
          <table>
            <thead>
              <tr>
                {block.columns.map((c, i) => (
                  <th key={i} scope="col">
                    {inline(c)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((p, i) => {
                const cells = p.text.split('|').map((s) => s.trim());
                return (
                  <tr key={i} {...anchorProps(p, reading)}>
                    <th scope="row">{inline(cells[0])}</th>
                    {cells.slice(1).map((cell, j) => (
                      <td key={j} data-label={block.columns[j + 1]}>
                        {inline(cell)}
                        {j === cells.length - 2 && (
                          <Footnote passage={p} reading={reading} />
                        )}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      );
    }
  }
}

function ReferenceSheet({
  p,
  notes,
  close,
}: {
  p: Passage;
  notes: Citation[];
  close: () => void;
}) {
  const { data } = useApp();
  function showWork(id: string) {
    const work = document.getElementById('wiki-work-' + id);
    work?.focus({ preventScroll: true });
    work?.scrollIntoView({ block: 'center' });
  }
  return (
    <Modal
      label="Passage references"
      heading="References"
      className="wiki-sheet"
      close={close}
    >
      {p.keys.map((id) => (
        <DoseComparison
          key={id}
          card={data.concepts.get(id)!}
          named
          onSource={showWork}
        />
      ))}
      {notes.map((n) => (
        <div
          className="wiki-source"
          key={n.id}
          id={'wiki-work-' + n.id}
          tabIndex={-1}
        >
          <span>{n.number}</span>
          <div>
            <SourceInfo source={n.source} />
            {!!n.locators.size && <p>{[...n.locators].join(' · ')}</p>}
          </div>
        </div>
      ))}
      <h3>In Study</h3>
      {p.keys.map((id) => (
        <a key={id} className="wiki-concept" href={url(id)} onClick={close}>
          <Layers size={15} />
          {data.concepts.get(id)!.label}
          <ChevronRight size={15} />
        </a>
      ))}
    </Modal>
  );
}
function Comparisons({ ids, anchor }: { ids: string[]; anchor: string }) {
  const { data } = useApp();
  return (
    <div className="wiki-compare">
      {ids.map((id) => (
        <DoseComparison
          key={id}
          card={data.concepts.get(id)!}
          named
          anchor={anchor}
        />
      ))}
    </div>
  );
}

function RelatedArticles({ article }: { article: WikiArticle }) {
  const [mode, change] = useVisitValue('related', 'short');
  const all = mode === 'all';
  const ids = all ? article.related : article.related.slice(0, 4);
  return (
    <nav
      className="wiki-related"
      id={wikiKey(article.id + '/~related')}
      tabIndex={-1}
      aria-label="Related articles"
    >
      <div className="wiki-related-heading">
        <h2>Related articles</h2>
        {article.related.length > 4 && (
          <button
            className="inline-link"
            aria-expanded={all}
            onClick={() => change(all ? 'short' : 'all')}
          >
            {all ? 'Show fewer' : 'Show all ' + article.related.length}
            <ChevronDown size={15} />
          </button>
        )}
      </div>
      <div className="wiki-related-grid">
        {ids.map((id) => {
          const target = wiki.byKey.get(wikiKey(id));
          if (!target) return null;
          return (
            <Link key={id} to={id}>
              <img width="36" height="36" src={art(id.split('/')[0])} alt="" />
              <span>{target.title}</span>
              <ChevronRight size={16} />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
function Contents({
  article,
  hasSources,
}: {
  article: WikiArticle;
  hasSources: boolean;
}) {
  const links = useMemo(
    () => [
      { id: article.id, title: 'Overview' },
      ...article.parts.flatMap((t) => [
        { id: t.id + '/~heading', title: t.title },
        ...t.blocks
          .filter((b) => b.kind === 'heading')
          .map((b) => ({ id: b.id, title: b.title, nested: true })),
      ]),
      ...(article.related.length
        ? [{ id: article.id + '/~related', title: 'Related articles' }]
        : []),
      ...(hasSources
        ? [{ id: article.id + '/~references', title: 'References' }]
        : []),
    ],
    [article, hasSources],
  );
  const [active, setActive] = useState(article.id);
  const contents = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = contents.current;
    const marker = nav?.querySelector('a[aria-current]');
    if (!nav || !marker) return;
    const outer = nav.getBoundingClientRect();
    const inner = marker.getBoundingClientRect();
    if (inner.top < outer.top) nav.scrollTop += inner.top - outer.top - 34;
    if (inner.bottom > outer.bottom)
      nav.scrollTop += inner.bottom - outer.bottom + 24;
  }, [active]);
  useEffect(() => {
    const targets = links
      .slice(1)
      .map((link) => document.getElementById(wikiKey(link.id)));
    let frame = 0;
    const update = () => {
      frame = 0;
      const offset = Math.max(170, window.innerHeight * 0.28);
      const index = targets.findIndex(
        (target) => target && target.getBoundingClientRect().top > offset,
      );
      const last =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      setActive(links[index < 0 || last ? links.length - 1 : index].id);
    };
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    scroll();
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', scroll);
    return () => {
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', scroll);
      cancelAnimationFrame(frame);
    };
  }, [links]);
  return (
    <aside className="wiki-side">
      <nav ref={contents} aria-label="Article contents">
        <div className="overline">On this page</div>
        {links.map((l) => (
          <Link
            to={l.id}
            className={'nested' in l ? 'wiki-subheading' : undefined}
            key={l.id}
            aria-current={l.id === active ? 'location' : undefined}
          >
            {l.title}
          </Link>
        ))}
      </nav>
      <label className="wiki-jump">
        <span>Contents</span>
        <ChevronDown size={15} />
        <select
          aria-label="Article contents"
          value=""
          onChange={(e) => {
            const to = e.target.value;
            if (wikiUrl(to) === window.location.hash) jump(to);
            else window.location.hash = wikiUrl(to);
          }}
        >
          <option value="" disabled>
            On this page
          </option>
          {links.map((l) => (
            <option value={l.id} key={l.id}>
              {'nested' in l && '— '}
              {l.title}
            </option>
          ))}
        </select>
      </label>
      <StudyButton id={wikiKey(article.id)} />
    </aside>
  );
}

export function WikiReader({
  article,
  section,
  anchor,
}: {
  article: WikiArticle;
  section: Section;
  anchor: string;
}) {
  const { data, setModal } = useApp();
  const [citation, open] = useState<Passage>();
  const markup = useMemo(() => annotate(article, data), [article, data]);
  const reading = { markup, anchor, open };
  const chapter = wiki.chapters.get(section.id)!;
  const index = chapter.findIndex((a) => a.id === article.id);
  const previous = chapter[index - 1];
  const next = chapter[index + 1];
  const foot = article.id + '/~references';
  return (
    <div className="wiki-spread">
      <div className="wiki-heading article-title">
        <h1>{article.title}</h1>
        <Save id={wikiKey(article.id)} />
      </div>
      <Contents article={article} hasSources={markup.works.length > 0} />
      <article className="wiki-prose">
        <div className="wiki-lead">
          {article.lead.map((p, i) => (
            <p key={i}>
              {inline(p.text)}
              <Footnote passage={p} reading={reading} />
            </p>
          ))}
        </div>
        {article.parts.map((part) => (
          <section
            key={part.id}
            id={part.id === article.id ? undefined : wikiKey(part.id)}
            tabIndex={-1}
          >
            <h2 tabIndex={-1} id={wikiKey(part.id + '/~heading')}>
              {part.title}
            </h2>
            <IllustratedText part={part} reading={reading} />
            {markup.comparisons.has(part.id) && (
              <Comparisons
                ids={markup.comparisons.get(part.id)!}
                anchor={anchor}
              />
            )}
            <a href={url(part.id)} className="wiki-study-link">
              <Layers size={15} />{' '}
              {section.topics.find((t) => t.id === part.id)?.title}{' '}
              <ArrowRight size={14} />
            </a>
          </section>
        ))}
        {!!article.related.length && <RelatedArticles article={article} />}
        {!!markup.works.length && (
          <section
            className="wiki-bibliography"
            id={wikiKey(foot)}
            tabIndex={-1}
          >
            <h2>References</h2>
            <ol>
              {markup.works.map((w) => (
                <li key={w.id}>
                  <button onClick={() => setModal('ref:' + w.id)}>
                    {w.source.short}
                  </button>{' '}
                  {w.source.title}
                </li>
              ))}
            </ol>
          </section>
        )}
        <Link className="wiki-top" to={article.id}>
          <ArrowUp size={15} /> Back to top
        </Link>
        <nav className="wiki-pager" aria-label="More articles">
          <Link to={previous?.id ?? section.id}>
            <ArrowLeft size={18} />
            {previous?.title ?? section.title}
          </Link>
          <Link to={next?.id ?? section.id}>
            {next?.title ?? section.title}
            <ArrowRight size={18} />
          </Link>
        </nav>
      </article>
      {citation && (
        <ReferenceSheet
          p={citation}
          notes={markup.notes.get(citation)!}
          close={() => open(undefined)}
        />
      )}
    </div>
  );
}
