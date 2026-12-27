import { allReferences, type Library } from './curriculum.ts';
import { references, type Source } from './sources.ts';
import { passages, type Passage, type WikiArticle } from './wiki.ts';

export type Publication = { id: string; number: number; source: Source };
export type Citation = Publication & { locators: Set<string> };
export function annotate(article: WikiArticle, data: Library) {
  const works = new Map<string, Publication>();
  const notes = new Map<Passage, Citation[]>();
  const primary = new Map<string, Passage>();
  const line = new Map<string, Passage>();
  const comparisons = new Map<string, string[]>();
  function cite(p: Passage) {
    const footnotes = new Map<string, Citation>();
    for (const key of p.keys) {
      const card = data.concepts.get(key)!;
      for (const { id, source, locator } of references(allReferences(card))) {
        if (!works.has(id))
          works.set(id, { id, source, number: works.size + 1 });
        if (!footnotes.has(id))
          footnotes.set(id, { ...works.get(id)!, locators: new Set() });
        if (locator) footnotes.get(id)!.locators.add(locator);
      }
    }
    notes.set(
      p,
      [...footnotes.values()].sort((a, b) => a.number - b.number),
    );
  }
  article.lead.forEach(cite);
  for (const part of article.parts) {
    let n = 0;
    const compare = new Set<string>();
    for (const block of part.blocks) {
      for (const p of passages(block)) {
        cite(p);
        line.set(part.id + '/~p' + n++, p);
        for (const key of p.keys) {
          if (!key.startsWith(part.id + '/')) continue;
          if (!primary.has(key)) primary.set(key, p);
          if (data.concepts.get(key)?.comparison) compare.add(key);
        }
      }
    }
    if (compare.size) comparisons.set(part.id, [...compare]);
  }
  return { works: [...works.values()], notes, primary, comparisons, line };
}

// A run of three or more adjacent footnotes fits in a single range.
export function footnoteLabel(citations: Citation[]) {
  const labels: string[] = [];
  for (let i = 0; i < citations.length; i++) {
    const start = citations[i].number;
    while (citations[i + 1]?.number === citations[i].number + 1) i++;
    const end = citations[i].number;
    labels.push(
      start === end
        ? String(start)
        : start + (end === start + 1 ? ', ' : '–') + end,
    );
  }
  return labels.join(', ');
}
