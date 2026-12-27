import { readFileSync } from 'node:fs';
import { loadSearch } from '../lib/search.ts';
import { readCatalogue } from '../lib/search-runner.ts';
import { wiki } from '../lib/wiki-catalogue.ts';
import { WikiSearch } from '../lib/wiki-search.ts';
import shortcuts from '../content/shortcuts.json' with { type: 'json' };
import checklist from '../tests/coverage.json' with { type: 'json' };

// Use the same index and unfiltered query path as the interactive search.
// A result may link to a row, a concept or an inner heading. Check the
// article that owns that destination rather than its URL prefix.
const data = readCatalogue(
  new Uint8Array(readFileSync('public/curriculum.json')).buffer,
);
const search = new WikiSearch(data);
const index = await loadSearch(data);
await search.addText(
  JSON.parse(readFileSync('public/wiki/text.json', 'utf8')),
  index,
);
function destination(key: string) {
  const [section, topic] = key.split('/');
  const id = topic
    ? wiki.byTopic.get(section + '/' + topic)?.id
    : wiki.chapters.has(section) && section;
  if (!id) throw new Error('Unknown Wiki destination ' + key);
  return id;
}

const results = new Map<string, string[]>();
let failed = 0;
function audit(label: string, pairs: [string, string][]) {
  const expected = new Map<string, Set<string>>();
  for (const [name, key] of pairs) {
    const text = name.trim().toLowerCase();
    if (!text) throw new Error('Empty search term for ' + key);
    if (!expected.has(text)) expected.set(text, new Set());
    expected.get(text)!.add(destination(key));
  }
  let first = 0;
  let second = 0;
  for (const [text, targets] of expected) {
    if (!results.has(text)) {
      const { ids } = search.find({ text }, index);
      results.set(
        text,
        ids.slice(0, 2).map((key) => destination(key.slice('wiki/'.length))),
      );
    }
    const [one, two] = results.get(text)!;
    if (targets.has(one)) first++;
    else if (targets.has(two)) second++;
    else {
      failed++;
      console.error(
        JSON.stringify({ text, expected: [...targets], found: [one, two] }),
      );
    }
  }
  console.log(label, { queries: expected.size, first, second });
}

audit('Checklist', Object.entries(checklist));
audit(
  'Article titles',
  wiki.entries.map((e) => [e.title, e.id]),
);
audit(
  'Article aliases',
  wiki.entries.flatMap((e) =>
    e.aliases.map((a): [string, string] => [a, e.id]),
  ),
);
audit(
  'Clinical shortcuts',
  Object.entries(shortcuts).flatMap(([key, names]) =>
    names.split('|').map((name): [string, string] => [name, key]),
  ),
);
console.log('Distinct queries', results.size);
if (failed)
  throw new Error(String(failed) + ' terms outside the first two results');
