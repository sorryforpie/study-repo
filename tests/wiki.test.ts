import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allReferences, studyIds } from '../lib/curriculum.ts';
import { references } from '../lib/sources.ts';
import { readCatalogue } from '../lib/search-runner.ts';
import { loadSearch, matchingArticles } from '../lib/search.ts';
import { wiki } from '../lib/wiki-catalogue.ts';
import { annotate, footnoteLabel } from '../lib/wiki-references.ts';
import { WikiSearch } from '../lib/wiki-search.ts';
import { verifyArticleIds } from '../scripts/ids.ts';
import {
  addArticleDecks,
  comparisonAnchor,
  validComparison,
  wikiKey,
  wikiPlain,
  type WikiArticle,
  type WikiLine,
} from '../lib/wiki.ts';

const data = readCatalogue(
  new Uint8Array(readFileSync('public/curriculum.json')).buffer,
);
const text: WikiLine[] = JSON.parse(
  readFileSync('public/wiki/text.json', 'utf8'),
);
const all = new Map<string, WikiArticle>();
for (const id of wiki.chapters.keys()) {
  const chapter: WikiArticle[] = JSON.parse(
    readFileSync('public/wiki/' + id + '.json', 'utf8'),
  );
  for (const article of chapter) all.set(article.id, article);
}

void test('article filter knows aliases, headings, partial words and clinical labels without a text download', () => {
  const section = data.sections.find((s) => s.id === 'substances')!;
  const entries = wiki.chapters.get(section.id)!;
  const find = (q: string) => matchingArticles(data, section, entries, q);
  assert.equal(find(''), entries);
  for (const [query, slug] of [
    ['opioid withdraw', 'opioid-taper'],
    ['COWS', 'opioid-acute'],
    ['Epidiolex', 'cannabis-epilepsy'],
    ['Suboxone', 'buprenorphine'],
    ['cannabis adoles', 'cannabis-youth'],
    ['immunoassay urine', 'toxicology'],
    ['Kadian', 'srom'],
  ])
    assert.equal(find(query)[0]?.id, 'substances/' + slug, query);
  assert.deepEqual(find('no-such-article'), []);
});

void test('Wiki bookmarks survive reordering and article keys cannot silently disappear', () => {
  const ids = [...wiki.byKey.keys()];
  assert.deepEqual(verifyArticleIds(ids.reverse()), []);
  const extra = 'wiki/new/article';
  assert.deepEqual(verifyArticleIds([...ids, extra]), [extra]);
  assert.throws(
    () => verifyArticleIds(ids.slice(1)),
    /permanent Wiki bookmark IDs/,
  );
});

void test('each Study topic has one Wiki home and each primary concept has a body passage', () => {
  assert.equal(wiki.chapters.size, data.sections.length);
  assert.equal(all.size, wiki.entries.length);
  assert.equal(wiki.byKey.size, all.size);
  const topics = new Set<string>();
  const primary = new Set<string>();
  const comparisons = new Set<string>();
  const catalogue = new Set<string>();
  for (const a of all.values()) {
    assert.equal(a.id, a.topics[0].id);
    assert.equal(wiki.byKey.get(wikiKey(a.id))?.title, a.title);
    assert.ok(a.lead.length);
    const marks = annotate(a, data);
    const refs = new Set(marks.works.map((w) => w.id));
    assert.ok(a.related.length > 0, a.id);
    assert.equal(a.related.length, new Set(a.related).size, a.id);
    for (const id of a.related) {
      assert.notEqual(id, a.id, id);
      assert.ok(all.get(id)?.related.includes(a.id), a.id + ' / ' + id);
    }
    for (const [i, w] of marks.works.entries()) {
      assert.ok(w.source.title);
      assert.equal(w.number, i + 1);
    }
    for (const p of a.parts) {
      assert.ok(!topics.has(p.id), p.id);
      topics.add(p.id);
      assert.equal(wiki.byTopic.get(p.id)?.id, a.id);
      assert.ok(p.blocks.some((b) => b.kind === 'prose'));
      catalogue.add(p.id);
      for (const b of p.blocks) if (b.kind === 'heading') catalogue.add(b.id);
    }
    for (const [id, line] of marks.line) {
      assert.ok(!catalogue.has(id), id);
      catalogue.add(id);
      assert.ok(wikiPlain(line.text).trim());
    }
    for (const [id, p] of marks.primary) {
      assert.ok(p.keys.includes(id));
      assert.ok(!primary.has(id), id);
      primary.add(id);
      for (const r of references(allReferences(data.concepts.get(id)!)))
        assert.ok(refs.has(r.id), id);
    }
    for (const [p, notes] of marks.notes) {
      const from = new Set(
        p.keys.flatMap((k) =>
          references(allReferences(data.concepts.get(k)!)).map((r) => r.id),
        ),
      );
      assert.deepEqual(notes.map((n) => n.id).sort(), [...from].sort());
      assert.equal(!!notes.length, !!footnoteLabel(notes));
      for (const match of p.text.matchAll(/\]\(([^)]+)\)/g)) {
        const dest = wiki.byTopic.get(match[1]);
        assert.ok(dest, match[1]);
        if (dest.id !== a.id)
          assert.ok(a.related.includes(dest.id), a.id + ' / ' + dest.id);
      }
    }
    for (const keys of marks.comparisons.values())
      for (const k of keys) comparisons.add(k);
  }
  for (const [route] of text) assert.ok(catalogue.has(route), route);
  assert.deepEqual(
    topics,
    new Set(data.sections.flatMap((s) => s.topics.map((t) => t.id))),
  );
  assert.deepEqual(primary, new Set(data.all));
  assert.deepEqual(
    comparisons,
    new Set(data.all.filter((k) => data.concepts.get(k)?.comparison)),
  );
});

void test('article decks reuse the exact topic union, including shared cards once and with no new schedule IDs', () => {
  const original = [...data.all];
  const deckCount = data.decks.size;
  const itemCount = data.items.size;
  addArticleDecks(data, wiki.entries);
  let overlaps = 0;
  for (const a of wiki.entries) {
    const key = wikiKey(a.id);
    const keys = a.topics.flatMap((t) => data.decks.get(t.id)!);
    const union = [...new Set(keys)];
    assert.ok(union.length);
    assert.deepEqual(studyIds(data, key), union);
    assert.equal(data.parts.get(key)?.back, key);
    assert.ok(!data.concepts.has(key));
    if (union.length < keys.length) overlaps++;
  }
  assert.ok(overlaps > 0);
  assert.deepEqual(data.all, original);
  assert.equal(data.items.size, itemCount);
  assert.equal(data.decks.size, deckCount);
});

void test('monograph schedules and conflicting advice remain distinguishable in both views', () => {
  const passage = (card: string) =>
    text
      .filter(([, , keys]) => keys.includes(card))
      .map(([, t]) => t)
      .join(' ');
  const topic = 'stabilizers/lamotrigine-dose/';
  const cautious = data.concepts.get(topic + 'valproate')!;
  assert.match(cautious.answer, /below Table 1.*25 mg every other day/i);
  assert.match(
    passage(topic + 'combination'),
    /inducer with valproate.*25 mg once daily.*25 mg twice daily/i,
  );
  assert.match(
    passage(topic + 'valproate'),
    /25 mg every other day.*25 mg once daily/i,
  );
  const comparison = cautious.comparison!.find(([ref]) =>
    ref.startsWith('lamictal25 '),
  );
  assert.match(comparison![1], /25 mg twice daily.*25 mg every other day/i);
  const milk = 'perinatal/anticonvulsants/carb-milk';
  const advice = data.concepts.get(milk)!.comparison!;
  const leaflet = advice.find(([ref]) => ref.includes('tegretol26 Patient'));
  const prescriber = advice.find(([ref]) => ref.includes('tegretol26 §7.1.2'));
  assert.match(leaflet![1], /against breastfeeding/);
  assert.match(prescriber![1], /25–60%.*hepatobiliary/);
  assert.match(passage(milk), /against breastfeeding/);
  assert.match(passage(milk), /hepatobiliary/);
  const z = 'perinatal/zuranolone/';
  const status = data.concepts.get(z + 'access')!.comparison!;
  assert.match(
    status[0][1],
    /20 mg and 25 mg.*marketed.*17 March 2026.*30 mg.*approved/,
  );
  assert.match(status[1][1], /5 December 2025/);
  assert.match(status[2][1], /unavailable in Canada at that time/);
  assert.match(passage(z + 'course'), /14-day course.*50 mg.*40 mg/);
  assert.match(passage(z + 'driving'), /at least 12 hours/);
  assert.match(passage(z + 'milk'), /below 1%.*remain unknown/);
  for (const topic of ['depression', 'lactation', 'zuranolone'])
    assert.ok(data.decks.get('perinatal/' + topic)!.includes(z + 'milk'));
});

void test('Wiki search finds titles, medical aliases and original prose with precise destinations and source filters', async () => {
  const index = await loadSearch(data);
  const engine = new WikiSearch(data);
  await engine.addText(text, index);
  const find = (query: string, section = '', source = '') =>
    engine.find({ text: query, section, source }, index);
  for (const [term, key] of [
    ['MDD', 'depression/episode'],
    ['CBT', 'psychotherapy/cbt'],
    ['Cipriani 2018', 'studies/cipriani'],
    ['STAR*D', 'studies/star-d'],
    ['STEP-BD', 'studies/step-bd'],
    ['CATIE', 'studies/catie'],
    ['TEOSS', 'studies/paediatric'],
    ['bipolar 2', 'bipolar/bipolar-two'],
    ['bipolar disorder type II', 'bipolar/bipolar-two'],
    ['agitation', 'emergencies/agitation-drugs'],
    ['suicide assessment', 'emergencies/suicide'],
    ['OCD treatment', 'ocd/plan'],
    ['clozapine ANC', 'antipsychotics/clozapine-anc'],
    ['CADDRA 2026', 'childhood/adhd-treatment'],
    ['Zurzuvae', 'perinatal/zuranolone'],
    ['Obstructive sleep apnoea (OSA)', 'sleep/osa'],
    ['Attention-deficit/hyperactivity disorder (ADHD)', 'development/adhd'],
    ['PDD vs DLB', 'geriatrics/lewy-bodies/timing'],
  ])
    assert.equal(find(term).ids[0], wikiKey(key), term);

  assert.deepEqual(
    new Set(find('PDD').ids.slice(0, 2)),
    new Set(['wiki/depression/persistent', 'wiki/geriatrics/parkinson']),
  );

  const exact = find('"most symptoms occur nearly every day"', 'depression');
  assert.match(exact.ids[0], /^wiki\/depression\/episode\/~p\d+$/);
  assert.match(
    exact.articles.get(exact.ids[0])!.text,
    /most symptoms occur nearly every day/i,
  );
  assert.equal(
    find('"most symptoms occur nearly every day"', 'psychotherapy').ids.length,
    0,
  );
  assert.deepEqual(find('"77799.5 mg"').ids, []);
  assert.deepEqual(find('Seroquel 1 mg').ids, []);
  assert.deepEqual(
    find('valproate 125ug/mL').ids,
    find('valproate 125 µg/mL').ids,
  );
  assert.match(
    find('valproate 125ug/mL').ids[0],
    /^wiki\/stabilizers\/valproate/,
  );
  assert.ok(
    !find('aripiprazole 400 mg').ids.some((id) =>
      id.startsWith('wiki/psychosis/maintenance/'),
    ),
  );
  assert.match(
    find('bupropion 150 mg').ids[0],
    /^wiki\/depression\/antidepressants\//,
  );
  const compare = comparisonAnchor('antipsychotics/sedating/doses', 2);
  assert(validComparison(data, compare));
  assert(
    !validComparison(
      data,
      comparisonAnchor('antipsychotics/sedating/doses', 99),
    ),
  );
  const formulation = find(
    '"immediate-release schizophrenia treatment usually starts"',
  );
  assert.equal(formulation.ids[0], wikiKey(compare));
  assert.match(
    formulation.articles.get(wikiKey(compare))!.text,
    /25 mg twice daily/,
  );
  assert.deepEqual(
    find(
      '"immediate-release schizophrenia treatment usually starts"',
      '',
      'bip',
    ).ids,
    [],
  );
  assert.equal(
    find('quetiapine 25 mg', 'antipsychotics', 'quetiapine22').ids[0],
    wikiKey(compare),
  );
  assert.equal(
    find('MDD', 'depression', 'dsm').ids[0],
    'wiki/depression/episode',
  );
  const selection = engine.find(
    {
      text: 'CBT',
      collection: ['wiki/psychotherapy/cbt', 'wiki/studies/catie'],
    },
    index,
  );
  assert.deepEqual(selection.ids, ['wiki/psychotherapy/cbt']);
  const query = engine.find(
    { text: 'fluoxetine', section: 'studies', counts: true },
    index,
  );
  assert.ok(query.counts!.size);
  for (const [source, count] of query.counts!)
    assert.equal(
      find('fluoxetine', 'studies', source).ids.length,
      count,
      source,
    );
  for (const term of [
    'psychotherapy',
    'depression',
    'fluoxetine',
    'sertraline',
    'cognitive',
    'depresion',
  ]) {
    const hits = find(term);
    const destinations = hits.ids.map((key) => {
      const [, chapter, topic] = key.split('/');
      return topic ? wiki.byTopic.get(chapter + '/' + topic)!.id : chapter;
    });
    assert.ok(destinations.length, term);
    assert.equal(new Set(destinations).size, destinations.length, term);
  }
});
