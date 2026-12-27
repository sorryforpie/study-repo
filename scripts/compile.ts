import {
  existsSync,
  readdirSync,
  readFileSync,
  mkdirSync,
  writeFileSync,
} from 'node:fs';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { SearchIndex } from '../lib/search.ts';
import {
  compile,
  indexContent,
  sectionOrder,
  allReferences,
} from '../lib/curriculum.ts';
import { references, publicationRefs, sources } from '../lib/sources.ts';
import { citedPages } from '../lib/attribution.ts';
import { verifyIds } from './ids.ts';
import { compileWiki } from './wiki.ts';
const sections = readdirSync('content')
  .filter((f) => f.endsWith('.deck'))
  .map((file) => {
    try {
      const section = compile(readFileSync('content/' + file, 'utf8'));
      if (section.id + '.deck' !== file)
        throw new Error('Section and file must match');
      return section;
    } catch (e) {
      console.error(file);
      throw e;
    }
  })
  .sort((a, b) => sectionOrder.indexOf(a.id) - sectionOrder.indexOf(b.id));
const shared = JSON.parse(readFileSync('content/shared.json', 'utf8'));
const library = indexContent(sections, shared);
verifyIds(library.all);
for (const id of sectionOrder) {
  if (!library.decks.has(id) || !existsSync('public/art/' + id + '.webp'))
    throw new Error('Missing section or artwork ' + id);
}
for (const key of Object.keys(
  JSON.parse(readFileSync('content/shortcuts.json', 'utf8')),
)) {
  if (!library.items.has(key))
    throw new Error('Search alias has no destination ' + key);
}
const comparisons: Record<string, [string, string][]> = JSON.parse(
  readFileSync('content/comparisons.json', 'utf8'),
);
for (const [id, comparison] of Object.entries(comparisons)) {
  const card = library.concepts.get(id);
  if (
    !card ||
    comparison.length < 2 ||
    comparison.some((row) => row.length !== 2 || !row[0] || !row[1])
  )
    throw new Error('Invalid dose comparison ' + id);
  card.comparison = comparison;
}
const seen = new Map<string, string>();
for (const c of library.concepts.values()) {
  for (const ref of [
    c.refs,
    ...(c.comparison ?? []).map(([raw]) => raw),
  ].flatMap((raw) => references(raw, c.id))) {
    if (!ref.source) throw new Error('Unknown source ' + c.id + ' ' + c.refs);
  }
  const q = c.question.trim().toLowerCase();
  if (!q.endsWith('?') || q.indexOf('?') !== q.length - 1)
    throw new Error('Expected one question at ' + c.id);
  if (seen.has(q))
    throw new Error('Duplicate prompt in ' + seen.get(q) + ' and ' + c.id);
  seen.set(q, c.id);
}
// Retain locators for contributor audits only. The public file has resolved
// publication labels and numeric page tokens for exact page search.
mkdirSync('.generated', { recursive: true });
writeChanged('.generated/editorial.json', JSON.stringify({ sections, shared }));
const sourceTotals: Record<string, number> = {};
for (const card of library.concepts.values()) {
  const pages = new Set<number>();
  for (const ref of allReferences(card).split(' + ')) {
    if (ref.startsWith('master '))
      for (const n of citedPages(ref.slice(7))) pages.add(n);
  }
  if (pages.size) card.pages = [...pages];
  card.refs = publicationRefs(card.refs, card.id);
  if (card.comparison)
    card.comparison = card.comparison.map(([ref, text]) => [
      publicationRefs(ref, card.id),
      text,
    ]);
  for (const id of new Set(
    references(allReferences(card)).map((ref) => ref.id),
  )) {
    sourceTotals[id] = (sourceTotals[id] ?? 0) + 1;
  }
}
writeChanged('.generated/source-totals.json', JSON.stringify(sourceTotals));
const raw = JSON.stringify({ sections, shared }, (key, value) =>
  key === 'summary' ? undefined : value,
);
const versionHash = createHash('sha256')
  .update(raw)
  .update(JSON.stringify(sources));
for (const file of [
  'content/shortcuts.json',
  'lib/search.ts',
  'lib/sources.ts',
  'scripts/compile.ts',
  'package-lock.json',
]) {
  versionHash.update(readFileSync(file));
}
const version = versionHash.digest('hex').slice(0, 14);
function writeChanged(file: string, value: string) {
  if (!existsSync(file) || readFileSync(file, 'utf8') !== value)
    writeFileSync(file, value);
}
mkdirSync('.generated', { recursive: true });
writeChanged('.generated/ids.json', JSON.stringify([...library.items.keys()]));
const indexFile = 'public/curriculum-index.bin';
const keyFile = '.generated/index-version';
if (
  !existsSync(indexFile) ||
  !existsSync(keyFile) ||
  readFileSync(keyFile, 'utf8') !== version
) {
  const index = new SearchIndex();
  for (const id of library.items.keys()) index.add(library, id);
  writeFileSync(
    indexFile,
    gzipSync(JSON.stringify({ version, engine: index.engine })),
  );
  writeChanged(keyFile, version);
}
writeChanged('.generated/version.json', JSON.stringify({ version }));
writeChanged('public/curriculum.json', raw);
console.log(
  sections.length,
  'sections ·',
  library.decks.size - 1 - sections.length,
  'topics ·',
  library.all.length,
  'concepts',
);
compileWiki(library);
