import { readFileSync, writeFileSync } from 'node:fs';
import {
  allReferences,
  indexContent,
  type Section,
} from '../lib/curriculum.ts';
import { references, sources } from '../lib/sources.ts';
import { citedPages } from '../lib/attribution.ts';
import { verifyIds, verifyArticleIds } from './ids.ts';

const raw = JSON.parse(readFileSync('.generated/editorial.json', 'utf8')) as {
  sections: Section[];
  shared: Record<string, string[]>;
};
const data = indexContent(raw.sections, raw.shared);
const strict = process.argv.includes('--strict');
const unregistered = verifyIds(data.all);
const unregisteredArticles = verifyArticleIds(
  JSON.parse(readFileSync('.generated/wiki-ids.json', 'utf8')),
);
const chapters: Record<
  string,
  {
    articles: number;
    topics: number;
    tables: number;
    concepts: number;
    links: number;
    passages: number;
    words: number;
  }
> = JSON.parse(readFileSync('.generated/wiki-report.json', 'utf8'));
const wikiTotal = (field: keyof (typeof chapters)[string]) =>
  Object.values(chapters).reduce((sum, row) => sum + row[field], 0);
const materials: Record<string, string> = {
  master: 'Four-volume compendium',
  osce: 'Oral examination supplement',
  facts: 'Additional study facts',
  'image-ger': 'Neurocognitive comparison figure',
  'image-anx': 'Anxiety treatment tables',
  'image-bip': 'Bipolar treatment tables',
  mdd: 'CANMAT depression update, 2023',
  bip: 'CANMAT / ISBD bipolar disorders, 2018',
  anx: 'Katzman et al., 2014',
  nice: 'NICE CG142, 2012',
  bpd: 'CMAJ on borderline personality disorder, 2012',
  apa06: 'Eating disorders guideline, 2006',
  apa12: 'Eating disorders update, 2012',
};
const inputs = new Map(
  Object.keys(materials).map((id) => [id, new Set<string>()]),
);

// Page numbering is continuous over the four supplied parts. Front matter
// and title leaves are listed explicitly. Image-only content remains eligible.
const excluded = new Set([
  1, 2, 3, 4, 70, 113, 180, 195, 240, 332, 353, 399, 428, 511, 591, 625, 664,
  683, 695, 707, 739, 753, 821, 834, 882,
]);
const pages = Array.from({ length: 896 }, (_, i) => ({
  page: i + 1,
  part: i < 299 ? 1 : i < 598 ? 2 : i < 747 ? 3 : 4,
  type: excluded.has(i + 1) ? 'front matter or divider' : 'content',
  cards: new Set<string>(),
  narrow: new Set<string>(),
}));
const sourceIndex = new Map<string, Set<string>>();
const errors: string[] = [];
const comparisons: string[] = [];
const unlabelled: string[] = [];
for (const card of data.concepts.values()) {
  const rawRefs = allReferences(card);
  for (const row of rawRefs.split(' + ')) {
    inputs.get(row.split(' ')[0])?.add(card.id);
    if (!row.startsWith('master ')) continue;
    const ns = citedPages(row.slice(7));
    if (!ns.length)
      errors.push('Unrecognized page reference in ' + card.id + ' ' + row);
    for (const n of ns) {
      pages[n - 1].cards.add(card.id);
      if (ns.length <= 3) pages[n - 1].narrow.add(card.id);
    }
  }
  const publications = [
    card.refs,
    ...(card.comparison ?? []).map(([raw]) => raw),
  ].flatMap((raw) => references(raw, card.id));
  if (!publications.length) unlabelled.push(card.id);
  for (const { id, source } of publications) {
    if (!source) errors.push('Unknown source ' + id + ' at ' + card.id);
    if (!sourceIndex.has(id)) sourceIndex.set(id, new Set());
    sourceIndex.get(id)!.add(card.id);
  }
  const lead = card.detail.split(' ')[0];
  if (
    ['master', 'facts', 'osce', 'image-anx', 'image-ger', 'image-bip'].includes(
      lead,
    ) ||
    Object.hasOwn(sources, lead)
  )
    errors.push(
      'Likely citation in detail field of ' + card.id + ' ' + card.detail,
    );
  if (card.comparison) comparisons.push(card.id);
}
const supplements: Record<string, Record<string, string[]>> = JSON.parse(
  readFileSync('tests/supplements.json', 'utf8'),
);
const lineCounts: Record<string, number> = {};
for (const [key, count] of Object.entries({ oral: 270, supplement: 125 })) {
  const mapped = new Set<number>();
  for (const [lines, ids] of Object.entries(supplements[key])) {
    if (!ids.length || ids.some((id) => !data.concepts.has(id)))
      errors.push('Missing link from ' + key + ' lines ' + lines);
    for (const interval of lines.split(',')) {
      const [from, to = from] = interval.split('-').map(Number);
      if (
        !Number.isInteger(from) ||
        !Number.isInteger(to) ||
        from <= 0 ||
        to < from ||
        to > 338
      )
        throw new Error('Invalid line range ' + interval);
      for (let n = from; n <= to; n++) {
        if (mapped.has(n))
          errors.push('Overlapping ' + key + ' range ' + interval);
        mapped.add(n);
      }
    }
  }
  if (mapped.size !== count)
    errors.push('Expected ' + count + ' non-empty ' + key + ' lines');
  lineCounts[key] = mapped.size;
}
for (const [key, ids] of inputs)
  if (!ids.size) errors.push('No references to ' + materials[key]);
const required = [
  'dsm',
  'schiz17',
  'ccc5',
  'cpaed25',
  'mddfinal',
  'caddra26',
  'ocd25',
  'perinatal24',
  'catie',
  'cutlass',
  'cip',
  'star',
  'step',
  'tads',
  'ace',
];
for (const id of required)
  if (!sourceIndex.has(id)) errors.push('Missing publication ' + id);
const counts = JSON.parse(
  readFileSync('.generated/source-totals.json', 'utf8'),
);
for (const id of new Set([...sourceIndex.keys(), ...Object.keys(counts)])) {
  if (counts[id] !== sourceIndex.get(id)?.size)
    errors.push('Incorrect public count for ' + id);
}
const checklist = JSON.parse(
  readFileSync('tests/coverage.json', 'utf8'),
) as Record<string, string>;
if (
  Object.keys(checklist).length !== 275 ||
  Object.values(checklist).some((id) => !data.items.has(id))
)
  errors.push('Incomplete curriculum checklist');
const eligible = pages.filter((p) => p.type === 'content');
const missing = eligible.filter((p) => !p.cards.size).map((p) => p.page);
const broad = eligible
  .filter((p) => p.cards.size && !p.narrow.size)
  .map((p) => p.page);
const slim = eligible
  .filter((p) => p.cards.size > 0 && p.cards.size <= 2)
  .map((p) => p.page);
const report = {
  note: 'Counts measure traceability. Clinical accuracy and individual facts still need editorial review.',
  totals: {
    sections: data.sections.length,
    articles: wikiTotal('articles'),
    linkedConcepts: wikiTotal('concepts'),
    articleTables: wikiTotal('tables'),
    inlineLinks: wikiTotal('links'),
    headings: data.sections
      .flatMap((s) => s.topics)
      .reduce((n, t) => n + t.groups.length, 0),
    topics: data.decks.size - 1 - data.sections.length,
    cards: data.all.length,
    crossListed: data.alsoIn.size,
    additionalLinks: Object.values(data.shared).flat().length,
    comparisons: comparisons.length,
    referenceEntries: sourceIndex.size,
    pages: pages.length,
    contentPages: eligible.length,
    referenced: eligible.length - missing.length,
    unlabelled: unlabelled.length,
    checklist: Object.keys(checklist).length,
    ...lineCounts,
  },
  sections: data.sections.map((s) => ({
    id: s.id,
    topics: s.topics.length,
    canonical: s.topics.reduce(
      (sum, t) => sum + t.groups.reduce((n, g) => n + g.cards.length, 0),
      0,
    ),
    includingShared: data.decks.get(s.id)!.length,
  })),
  missing,
  wideRangesOnly: broad,
  sparse: slim,
  errors,
  unregistered,
  unregisteredArticles,
  chapters,
  unlabelled,
  inputs: Object.fromEntries(
    [...inputs].map(([id, ids]) => [
      id,
      { title: materials[id], cards: [...ids] },
    ]),
  ),
  pageIndex: pages.map((p) => ({
    page: p.page,
    part: p.part,
    type: p.type,
    cards: [...p.cards],
    narrowCount: p.narrow.size,
  })),
  sourceIndex: Object.fromEntries(
    [...sourceIndex].map(([id, ids]) => [
      id,
      { title: sources[id]?.title, cards: [...ids] },
    ]),
  ),
  comparisons,
};
writeFileSync('.generated/coverage.json', JSON.stringify(report, null, 2));
console.table(report.sections);
console.log(report.totals);
console.log('Pages without references', missing.join(', ') || 'none');
console.log('Pages with only wide references', broad.join(', ') || 'none');
console.log('Pages with 1 or 2 references', slim.join(', ') || 'none');
if (unregistered.length)
  console.log(
    'Unregistered cards. Review and run npm run lock:ids',
    unregistered.length,
  );
if (unregisteredArticles.length)
  console.log(
    'Unregistered articles. Review and run npm run lock:ids',
    unregisteredArticles.length,
  );
for (const message of errors) console.error(message);
console.log('Details saved in .generated/coverage.json');
if (
  errors.length ||
  (strict &&
    (missing.length ||
      broad.length ||
      slim.length ||
      unregistered.length ||
      unregisteredArticles.length))
)
  process.exitCode = 1;
if (process.argv.includes('--report') && !process.exitCode) {
  const num = (x: number) => x.toLocaleString('en-CA');
  const totals = report.totals;
  const lines = [
    '# Curriculum coverage',
    '',
    'This is a map of the working curriculum. Following a reference establishes a link to the material. It cannot establish that every fact is present, correct or applicable to an individual patient.',
    '',
    '## Fixed decks',
    '',
    num(totals.cards) +
      ' unique cards span ' +
      num(totals.sections) +
      ' sections and ' +
      num(totals.topics) +
      ' topics. ' +
      num(totals.crossListed) +
      ' cards appear in more than one topic, adding ' +
      num(totals.additionalLinks) +
      ' links. Each card retains a single ID and review history.',
    '',
    'The [Wiki](wiki.md) contains ' +
      num(totals.articles) +
      ' articles with ' +
      num(totals.articleTables) +
      ' tables and ' +
      num(totals.inlineLinks) +
      ' inline links. Article bodies cite ' +
      num(totals.linkedConcepts) +
      ' distinct primary card IDs. An article review draws on the same decks and contributes no additional cards to the total.',
    '',
    '| Section | Wiki articles | Topics | Cards first listed here | Unique cards in section |',
    '| --- | ---: | ---: | ---: | ---: |',
    ...report.sections.map(
      (s, i) =>
        '| ' +
        data.sections[i].title +
        ' | ' +
        num(chapters[s.id].articles) +
        ' | ' +
        num(s.topics) +
        ' | ' +
        num(s.canonical) +
        ' | ' +
        num(s.includingShared) +
        ' |',
    ),
    '',
    'The ' +
      num(totals.headings) +
      ' reading groups can also be reviewed within their topics. A group uses its existing cards, and the full topic includes its cross-linked material.',
    '',
    'The displayed size of each deck also depends on the learner’s hidden cards. A cross-listed card counts once within each section and once in the curriculum total.',
    '',
    '## Original material',
    '',
    'The four volumes use consecutive page numbers. The audit keeps image-only pages in scope and excludes ' +
      excluded.size +
      ' pages of front matter and dividers. A narrow citation names at most three pages.',
    '',
    '| Part | Pages | Content pages | Linked | With a narrow citation |',
    '| --- | --- | ---: | ---: | ---: |',
    ...[1, 2, 3, 4].map((part) => {
      const range = pages.filter((p) => p.part === part);
      const included = eligible.filter((p) => p.part === part);
      return (
        '| ' +
        part +
        ' | ' +
        range[0].page +
        '–' +
        range.at(-1)!.page +
        ' | ' +
        included.length +
        ' | ' +
        included.filter((p) => p.cards.size).length +
        ' | ' +
        included.filter((p) => p.narrow.size).length +
        ' |'
      );
    }),
    '',
    'The companion line map links ' +
      lineCounts.oral +
      ' nonblank oral-exam lines and ' +
      lineCounts.supplement +
      ' additional study lines to reviewed cards. The search tests check the first result for all ' +
      totals.checklist +
      ' checklist entries in both indexes.',
    '',
    '| Material | Cards with an editorial reference |',
    '| --- | ---: |',
    ...Object.values(report.inputs).map(
      ({ title, cards }) => '| ' + title + ' | ' + num(cards.length) + ' |',
    ),
    '',
    'These counts overlap. A point corrected against a later publication can appear under that publication alone. The input map and private locators are excluded from the public bibliography.',
    '',
    '## References',
    '',
    'The app links ' +
      num(totals.referenceEntries) +
      ' reference entries, including separate editions and secondary summaries. ' +
      num(totals.comparisons) +
      ' cards include structured comparisons. ' +
      num(totals.unlabelled) +
      ' cards have no named public source and retain their educational text without a badge.',
    '',
    'Run `npm run report` to regenerate this page and `.generated/coverage.json`. The JSON includes card IDs for every mapped page, comparison and reference. See [the editorial guide](curriculum.md) for source scope and review limits.',
    '',
  ];
  writeFileSync('docs/coverage.md', lines.join('\n'));
}
