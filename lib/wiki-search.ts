import type { Library } from './curriculum.ts';
import {
  type WikiEntry,
  type WikiLine,
  comparisonAnchor,
  wikiKey,
} from './wiki.ts';
import { references } from './sources.ts';
import { wiki, wikiVersion } from './wiki-catalogue.ts';
import {
  contains,
  normalize,
  quantityFilter,
  queryText,
  tokens,
  type SearchIndex,
} from './search.ts';

type Line = {
  to: string;
  text: string;
  normalized: string;
  keys: string[];
  heading: string;
  sources?: string[];
};
type Article = {
  entry: WikiEntry;
  key: string;
  names: string[];
  headings: { to: string; title: string; term: string }[];
  lines: Line[];
  refs: Set<string>;
  topicRefs: Map<string, Set<string>>;
  byConcept: Map<string, Line[]>;
};
export type WikiHit = { title: string; context: string; text: string };
type Ranked = { article: Article; to: string; line?: Line; score: number };
type Scope = {
  text: string;
  source?: string;
  section?: string;
  counts?: boolean;
  collection?: string[];
};

// Keep one result per article. The destination can still be as specific
// as a table row. Match numbers as complete tokens, never as prefixes.
export class WikiSearch {
  private articles: Article[] = [];
  private topics = new Map<string, Article>();
  private sections: Map<string, string>;
  private comparisons: Array<[string, Line]> = [];
  constructor(data: Library) {
    this.sections = new Map(data.sections.map((s) => [s.id, s.title]));
    for (const entry of wiki.entries) {
      const a: Article = {
        entry,
        key: wikiKey(entry.id),
        names: [entry.title, ...entry.aliases].map(normalize),
        headings: entry.topics.map((t) => ({
          to: t.id + '/~heading',
          title: t.title,
          term: normalize(t.title),
        })),
        lines: [],
        refs: new Set(),
        topicRefs: new Map(),
        byConcept: new Map(),
      };
      for (const t of entry.topics) this.topics.set(t.id, a);
      this.articles.push(a);
    }
    // The same publication-specific comparisons appear in both views.
    // Use the existing catalogue instead of downloading a second copy.
    for (const [key, c] of data.concepts) {
      if (!c.comparison) continue;
      const topic = key.slice(0, key.lastIndexOf('/'));
      for (const [i, [ref, fact]] of c.comparison.entries()) {
        const refs = references(ref);
        const text = [...refs.map((r) => r.source.short), fact].join(' · ');
        this.comparisons.push([
          topic,
          {
            to: comparisonAnchor(key, i),
            text,
            keys: [key],
            normalized: normalize(text),
            heading: normalize(c.label),
            sources: refs.map((r) => r.id),
          },
        ]);
      }
    }
  }

  private addComparisons() {
    for (const [topic, line] of this.comparisons) {
      const a = this.topics.get(topic);
      if (!a) continue;
      a.lines.push(line);
      const key = line.keys[0];
      if (!a.byConcept.has(key)) a.byConcept.set(key, []);
      a.byConcept.get(key)!.push(line);
    }
    this.comparisons = [];
  }

  // All primary concepts have a home in the Wiki. Their references are
  // available locally even when the prose download is interrupted.
  addClinicalReferences(index: SearchIndex) {
    this.addComparisons();
    for (const [key, row] of index.rows) {
      const [section, topic, card] = key.split('/');
      if (!card || !row.refs.length) continue;
      const slug = section + '/' + topic;
      const article = this.topics.get(slug);
      if (!article) continue;
      if (!article.topicRefs.has(slug)) article.topicRefs.set(slug, new Set());
      for (const ref of row.refs) {
        article.refs.add(ref);
        article.topicRefs.get(slug)!.add(ref);
      }
    }
  }

  async addText(rows: WikiLine[], index: SearchIndex) {
    let stamp = performance.now();
    let current = '';
    let heading = '';
    for (const [to, text, keys] of rows) {
      const topic = to.split('/').slice(0, 2).join('/');
      const article = this.topics.get(topic);
      if (!article) continue;
      if (topic !== current) {
        current = topic;
        heading =
          article.headings.find((h) => h.to === topic + '/~heading')?.term ??
          '';
      }
      const normalized = normalize(text);
      if (to.startsWith(topic + '/~h')) heading = normalized;
      const line = { to, text, normalized, keys, heading };
      article.lines.push(line);
      if (!article.topicRefs.has(topic))
        article.topicRefs.set(topic, new Set());
      for (const key of keys) {
        if (key.startsWith(topic + '/') && to !== topic) {
          if (!article.byConcept.has(key)) article.byConcept.set(key, []);
          article.byConcept.get(key)!.push(line);
        }
        for (const id of index.rows.get(key)?.refs ?? []) {
          article.refs.add(id);
          article.topicRefs.get(topic)!.add(id);
        }
      }
      if (typeof document !== 'undefined' && performance.now() - stamp > 10) {
        await new Promise<void>((resolve) => setTimeout(resolve, 0));
        stamp = performance.now();
      }
    }
    this.addComparisons();
  }

  find(q: Scope, index: SearchIndex) {
    const { text, section, source } = q;
    const collection = q.collection && new Set(q.collection);
    const candidates = new Map<string, Ranked>();
    const sections = new Map<string, WikiHit>();
    const cited = new Map<string, Set<string>>();
    const select = (
      a: Article,
      score: number,
      to: string,
      line?: Line,
      origin?: string,
    ) => {
      if (
        (section && !a.entry.id.startsWith(section + '/')) ||
        (collection && !collection.has(a.key)) ||
        (source && !a.refs.has(source))
      )
        return;
      // A publication filter applies to the matching passage, or to
      // the whole article when its title or one of its aliases matched.
      if (q.counts || source) {
        const refs =
          line?.sources ??
          (origin
            ? (index.rows.get(origin)?.refs ?? [])
            : line?.keys.length
              ? line.keys.flatMap((k) => index.rows.get(k)?.refs ?? [])
              : to === a.entry.id
                ? a.refs
                : (a.topicRefs.get(to.split('/').slice(0, 2).join('/')) ?? []));
        if (source && !new Set(refs).has(source)) return;
        if (q.counts) {
          if (!cited.has(a.key)) cited.set(a.key, new Set());
          for (const ref of refs) cited.get(a.key)!.add(ref);
        }
      }
      const prev = candidates.get(a.key);
      if (!prev || prev.score < score)
        candidates.set(a.key, { article: a, score, to, line });
    };
    const phrases = Array.from(text.matchAll(/["“]([^"”]+)["”]/g), (m) =>
      normalize(m[1]),
    );
    const original = queryText(text);
    const quantity = quantityFilter(original);
    const hasAmount = (line: Line, article: Article) => {
      if (!quantity) return true;
      const title = article.names[0];
      const scope =
        /\b(and|or|versus|vs)\b/.test(title) ||
        article.entry.title.includes(',')
          ? ''
          : title;
      return quantity(line.text, line.heading + ' ' + scope);
    };
    const words = [...new Set(tokens(original))];
    const complete = !!phrases.length;
    const final = words.at(-1) ?? '';
    const prefix = !complete && final.length >= 3 && !/\d/.test(final);
    const matched = (s: string) =>
      phrases.every((p) => contains(s, p)) &&
      words.every((w) =>
        prefix && w === final ? (' ' + s).includes(' ' + w) : contains(s, w),
      );
    const highlight =
      text && !complete
        ? index.lookup(text, section)
        : { ids: [], highlight: text, preferred: 0 };

    // Include the clinical synonyms, medication spellings, curated study
    // shortcuts, dose comparisons and publication titles from Study search.
    for (const [i, id] of highlight.ids.entries()) {
      const [chapter, slug, key] = id.split('/');
      if (!slug) {
        const title = this.sections.get(id);
        if (
          title &&
          !source &&
          !collection &&
          wiki.chapters.has(id) &&
          (normalize(title) === original || i === 0)
        )
          sections.set(wikiKey(id), { title, context: 'Section', text: '' });
        continue;
      }
      const a = this.topics.get(chapter + '/' + slug);
      if (!a) continue;
      const locations = key ? a.byConcept.get(id) : undefined;
      const line = quantity
        ? locations?.find(
            (l) =>
              hasAmount(l, a) &&
              (!source || !l.sources || l.sources.includes(source)),
          )
        : locations?.[0];
      if (quantity && !line) continue;
      const priority = i < highlight.preferred;
      select(
        a,
        priority
          ? 149 - Math.min(i, 4)
          : i === 0
            ? 84
            : 61 - Math.min(35, i * 0.6),
        line && (quantity || line.sources) ? line.to : id,
        line,
        key ? id : undefined,
      );
    }
    let literal = false;
    for (const a of this.articles) {
      if (
        (section && !a.entry.id.startsWith(section + '/')) ||
        (collection && !collection.has(a.key)) ||
        (source && !a.refs.has(source))
      )
        continue;
      if (!text.trim()) {
        select(a, 1, a.entry.id);
        continue;
      }
      if (!original || (!words.length && !complete)) continue;
      for (const [i, name] of a.names.entries()) {
        if (!matched(name)) continue;
        const score =
          name === original
            ? 150
            : name.startsWith(original)
              ? 110
              : contains(name, original)
                ? 100
                : 87;
        select(a, score - (i === 0 ? 0 : 6), a.entry.id);
      }
      for (const h of a.headings) {
        if (matched(h.term))
          select(
            a,
            h.term === original ? 107 : contains(h.term, original) ? 95 : 82,
            h.to,
          );
      }
      const context = a.names[0];
      const inTitle = words.filter((w) => contains(context, w));
      const matchPart =
        inTitle.length > 0 && inTitle.length < words.length && !complete;
      const remaining = matchPart
        ? words.filter((w) => !inTitle.includes(w))
        : [];
      for (const line of a.lines) {
        const { normalized: s } = line;
        const direct = matched(s);
        const contextDose =
          !complete &&
          quantity &&
          !direct &&
          words.every(
            (w) =>
              contains(s, w) ||
              contains(line.heading, w) ||
              contains(context, w),
          );
        if (
          !direct &&
          !contextDose &&
          !(matchPart && remaining.every((w) => contains(s, w)))
        )
          continue;
        if (quantity && !hasAmount(line, a)) continue;
        if (direct) literal = true;
        const phrase = direct && contains(s, original);
        const score =
          (phrase ? 75 : direct ? 56 : 51) +
          (matchPart ? 12 : 0) +
          (s.startsWith(original) ? 5 : 0) +
          (quantity ? (direct ? 44 : contextDose ? 28 : 0) : 0) +
          (source && line.sources ? 12 : 0);
        select(a, score, line.to, line);
      }
    }
    const sorted = [...candidates.values()].sort((a, b) => b.score - a.score);
    const counts = q.counts ? new Map<string, number>() : undefined;
    const articles = new Map<string, WikiHit>(sections);
    for (const { article: a, to, line } of sorted) {
      if (counts)
        for (const ref of cited.get(a.key) ?? [])
          counts.set(ref, (counts.get(ref) ?? 0) + 1);
      const [chapter, slug] = to.split('/');
      const heading = a.entry.topics.find((t) => t.id === chapter + '/' + slug);
      const context = [
        this.sections.get(chapter),
        to !== a.entry.id && heading?.title,
      ]
        .filter(Boolean)
        .join(' · ');
      const preview =
        line ??
        a.lines.find(
          (l) =>
            (!source ||
              (l.sources
                ? l.sources.includes(source)
                : l.keys.some((k) =>
                    index.rows.get(k)?.refs.includes(source),
                  ))) &&
            (!text || matched(l.normalized)),
        ) ??
        (!source ? a.lines.find((l) => !l.sources) : undefined);
      articles.set(collection ? a.key : wikiKey(to), {
        title: a.entry.title,
        context,
        text: preview?.text ?? '',
      });
    }
    return {
      ids: [...articles.keys()],
      articles,
      counts,
      highlight: literal ? text : highlight.highlight,
    };
  }
}

export async function loadWikiText(engine: WikiSearch, index: SearchIndex) {
  const controller = new AbortController();
  const limit = setTimeout(() => controller.abort(), 10000);
  try {
    const result = await fetch('/wiki/text.json?v=' + wikiVersion, {
      signal: controller.signal,
    });
    if (!result.ok) throw new Error('Wiki index unavailable');
    const lines: WikiLine[] = await result.json();
    if (!Array.isArray(lines) || !lines.length)
      throw new Error('Invalid Wiki index');
    await engine.addText(lines, index);
  } finally {
    clearTimeout(limit);
  }
}
