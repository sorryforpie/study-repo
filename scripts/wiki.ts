import {
  readFileSync,
  readdirSync,
  existsSync,
  mkdirSync,
  writeFileSync,
} from 'node:fs';
import { createHash } from 'node:crypto';
import { verifyArticleIds } from './ids.ts';
import type { Library } from '../lib/curriculum.ts';
import {
  passages,
  wikiPlain,
  type WikiArticle,
  type WikiBlock,
  type WikiPart,
  type WikiEntry,
  type WikiLine,
  type Passage,
} from '../lib/wiki.ts';

const fields = (text: string) => text.split('|').map((part) => part.trim());
const tokens = (s: string) => s.trim().split(/\s+/);
const plain = (s: string) => wikiPlain(s).trim().toLowerCase();

function parseSection(name: string, file: string, data: Library) {
  const lines = file.split(/\r?\n/);
  const seen = new Set<string>();
  const articles: WikiArticle[] = [];
  const report: {
    links: string[];
    words: number;
    tables: number;
    covered: Set<string>;
    passages: number;
  } = { links: [], words: 0, tables: 0, covered: new Set(), passages: 0 };
  let article: WikiArticle | undefined, topic: WikiPart | undefined;
  let line = 0;
  function need(ok: unknown, detail: string): asserts ok {
    if (!ok) throw new Error('wiki/' + name + '.wiki:' + line + ' ' + detail);
  }
  const validate = (s: string) => {
    need(
      s.length &&
        !/\b(?:master summary|personal notes|exam random facts|OSCE notes|compendium|Cairn Psychiatry)\b|https?:\/\/|<\/?[a-z]+[ >]/i.test(
          s,
        ),
      'Invalid Wiki text ' + s.slice(0, 70),
    );
    const stripped = s.replace(
      /\[([^[\]]+)\]\(([^)]+)\)/g,
      (_, label: string, id: string) => {
        need(
          label.trim() && id.split('/').length === 2 && data.decks.has(id),
          'Unknown link ' + id,
        );
        report.links.push(id);
        return label;
      },
    );
    need(
      !stripped.includes('[') &&
        !stripped.includes(']') &&
        stripped.split('**').length % 2 === 1,
      'Check inline formatting in ' + s.slice(0, 100),
    );
  };
  const add = (block: WikiBlock) => {
    need(topic, 'Block without a topic');
    topic.blocks.push(block);
  };
  for (const raw of lines) {
    line++;
    const s = raw.trim();
    if (!s) continue;
    if (s.startsWith('# ')) {
      const [title, terms = '', ...other] = fields(s.slice(2));
      const next = lines.slice(line).find((l) => l.trim().startsWith('## '));
      need(next && !other.length, 'Missing topic or malformed article heading');
      const id = name + '/' + fields(next.trim().slice(3))[0];
      validate(title);
      if (terms) validate(terms);
      need(
        !/\[|\*\*/.test(title + terms),
        'Title and aliases must be plain text',
      );
      article = {
        id,
        title,
        aliases: terms
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        lead: [],
        parts: [],
        topics: [],
        related: [],
      };
      articles.push(article);
      topic = undefined;
      continue;
    }
    need(article, 'An article must begin with #');
    if (s.startsWith('## ')) {
      const [key, title, ...other] = fields(s.slice(3));
      const id = name + '/' + key;
      need(
        !other.length && !!title && key && data.decks.has(id) && !seen.has(id),
        'Unknown or duplicate topic ' + id,
      );
      validate(title);
      seen.add(id);
      topic = { id, title, blocks: [] };
      article.parts.push(topic);
      article.topics.push({ id, title });
      continue;
    }
    if (s.startsWith('### ')) {
      const title = s.slice(4).trim();
      validate(title);
      need(topic, 'Heading outside a topic');
      const ordinal = topic.blocks.filter((b) => b.kind === 'heading').length;
      add({ kind: 'heading', title, id: topic.id + '/~h' + ordinal });
      continue;
    }
    if (s.startsWith('|')) {
      const columns = fields(s.slice(1, -1));
      need(
        s.endsWith('|') && columns.length >= 2 && columns.length <= 4,
        'Use 2–4 columns',
      );
      columns.forEach(validate);
      add({ kind: 'table', columns, rows: [] });
      report.tables++;
      continue;
    }
    const match = s.match(/^(- )?\[([^\]]+)\] (.+)$/);
    need(match, 'Unrecognized block ' + s.slice(0, 65));
    const [, bullet, refs, body] = match;
    const here = topic?.id ?? article.id;
    const keys = tokens(refs).map(
      (key) => (key.includes('/') ? name : here) + '/' + key,
    );
    const prev = topic?.blocks.at(-1);
    const row = body.startsWith('|');
    const text = row ? body.slice(1, -1).trim() : body.trim();
    const passage: Passage = { text, keys };
    report.words += tokens(wikiPlain(text)).length;
    report.passages++;
    for (const id of keys) {
      const card = data.concepts.get(id);
      need(card, 'Unknown concept ' + id);
      need(
        plain(card.question) !== plain(text) &&
          plain(card.answer) !== plain(text),
        'Write original Wiki prose for ' + id,
      );
      if (topic && id.startsWith(topic.id + '/')) report.covered.add(id);
    }
    need(new Set(keys).size === keys.length, 'Repeated key');
    if (row) {
      need(
        !bullet && prev?.kind === 'table' && body.endsWith('|'),
        'Row without a table',
      );
      const cells = fields(text);
      need(
        cells.length === prev.columns.length,
        'Row does not match table header',
      );
      cells.forEach(validate);
      prev.rows.push(passage);
    } else {
      need(!text.includes('|'), 'Unexpected |');
      validate(text);
      if (bullet) {
        if (prev?.kind === 'list') prev.items.push(passage);
        else add({ kind: 'list', items: [passage] });
      } else if (!topic) article.lead.push(passage);
      else add({ kind: 'prose', passage });
    }
  }
  for (const a of articles) {
    need(
      a.lead.length && a.parts.length,
      'Article requires a lead and body ' + a.title,
    );
    for (const t of a.parts) {
      need(
        t.blocks.some((b) => b.kind === 'prose'),
        'Missing prose in ' + t.id,
      );
      for (const block of t.blocks) {
        if (block.kind === 'table')
          need(block.rows.length, 'Empty table in ' + t.id);
      }
    }
  }
  const missing = data.sections
    .find((s) => s.id === name)!
    .topics.filter((t) => !seen.has(t.id))
    .map((t) => t.id);
  need(!missing.length, 'Missing topics ' + missing.join(', '));
  const gaps = data.all.filter(
    (k) => k.startsWith(name + '/') && !report.covered.has(k),
  );
  need(!gaps.length, 'Unmapped concepts ' + gaps.join(', '));
  return { articles, report };
}
// A reader can follow an editorial link in either direction, including
// references in chapters which have not been downloaded by this browser.
function connectArticles(articles: WikiArticle[]) {
  const home = new Map<string, string>();
  const neighbours = new Map<string, Set<string>>();
  for (const a of articles) {
    for (const t of a.topics) home.set(t.id, a.id);
    neighbours.set(a.id, new Set());
  }
  for (const a of articles) {
    const paragraphs = a.parts.flatMap((part) => part.blocks.flatMap(passages));
    for (const p of [...a.lead, ...paragraphs]) {
      for (const link of p.text.matchAll(/\]\(([^)]+)\)/g)) {
        const to = home.get(link[1]);
        if (to && to !== a.id) neighbours.get(a.id)!.add(to);
      }
    }
  }
  for (const a of articles) {
    const outgoing = neighbours.get(a.id)!;
    const incoming = [...neighbours.keys()].filter((id) =>
      neighbours.get(id)!.has(a.id),
    );
    const reciprocal = [...outgoing].filter((id) =>
      neighbours.get(id)!.has(a.id),
    );
    a.related = [...new Set([...reciprocal, ...outgoing, ...incoming])];
  }
}

export function compileWiki(data: Library) {
  const entries: WikiEntry[] = [];
  const chapters: Record<string, WikiArticle[]> = {};
  const output: Record<string, string> = {};
  const counts: {
    [section: string]: {
      articles: number;
      topics: number;
      tables: number;
      words: number;
      concepts: number;
      links: number;
      passages: number;
    };
  } = {};
  const texts: WikiLine[] = [];
  const hash = createHash('sha256');
  for (const file of readdirSync('wiki').filter((f) => f.endsWith('.wiki'))) {
    if (!data.decks.has(file.slice(0, -5)))
      throw new Error('Unexpected Wiki file ' + file);
  }
  for (const s of data.sections) {
    const path = 'wiki/' + s.id + '.wiki';
    const { articles, report: r } = parseSection(
      s.id,
      readFileSync(path, 'utf8'),
      data,
    );
    for (const a of articles) {
      const { id, title, aliases, topics } = a;
      entries.push({ id, title, aliases, topics });
      for (const lead of a.lead)
        texts.push([a.id, wikiPlain(lead.text), lead.keys]);
      for (const p of a.parts) {
        let n = 0;
        for (const block of p.blocks) {
          if (block.kind === 'heading' || block.kind === 'table') {
            const title =
              block.kind === 'heading'
                ? block.title
                : block.columns.join(' · ');
            texts.push([
              block.kind === 'heading' ? block.id : p.id + '/~p' + n,
              wikiPlain(title),
              [],
            ]);
          }
          for (const row of passages(block)) {
            texts.push([p.id + '/~p' + n++, wikiPlain(row.text), row.keys]);
          }
        }
      }
    }
    counts[s.id] = {
      articles: articles.length,
      topics: articles.reduce((n, a) => n + a.parts.length, 0),
      tables: r.tables,
      words: r.words,
      concepts: r.covered.size,
      links: r.links.length,
      passages: r.passages,
    };
    chapters[s.id] = articles;
  }
  connectArticles(Object.values(chapters).flat());
  if (new Set(entries.map((e) => plain(e.title))).size !== entries.length)
    throw new Error('Wiki articles need distinct titles');
  const isolated = Object.values(chapters)
    .flat()
    .find((a) => !a.related.length);
  if (isolated) throw new Error('Unlinked Wiki article ' + isolated.id);
  for (const [section, articles] of Object.entries(chapters)) {
    output[section] = JSON.stringify(articles);
    hash.update(output[section]);
  }
  const version = hash.digest('hex').slice(0, 14);
  const write = (file: string, text: string) => {
    if (!existsSync(file) || readFileSync(file, 'utf8') !== text)
      writeFileSync(file, text);
  };
  mkdirSync('public/wiki', { recursive: true });
  for (const [id, body] of Object.entries(output))
    write('public/wiki/' + id + '.json', body);
  write('public/wiki/text.json', JSON.stringify(texts));
  write('.generated/wiki.json', JSON.stringify({ version, entries }));
  const ids = entries.map((a) => 'wiki/' + a.id);
  verifyArticleIds(ids);
  write('.generated/wiki-ids.json', JSON.stringify(ids));
  write('.generated/wiki-report.json', JSON.stringify(counts, null, 2));
  const sum = (field: keyof (typeof counts)[string]) =>
    Object.values(counts).reduce((n, t) => n + t[field], 0);
  console.log(
    'Wiki ·',
    entries.length,
    'articles ·',
    sum('topics'),
    'topics ·',
    sum('concepts'),
    'linked concepts ·',
    sum('words'),
    'words',
  );
}
