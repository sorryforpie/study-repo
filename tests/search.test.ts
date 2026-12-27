import { gunzipSync } from 'node:zlib';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  allReferences,
  indexContent,
  type Section,
} from '../lib/curriculum.ts';
import { references, sources } from '../lib/sources.ts';
import { citedPages } from '../lib/attribution.ts';
import {
  excerpts,
  loadSearch,
  matchingSources,
  matchingTopics,
  navigationSearch,
  normalize,
  quantityFilter,
  SearchIndex,
} from '../lib/search.ts';

const raw = JSON.parse(readFileSync('public/curriculum.json', 'utf8')) as {
  sections: Section[];
  shared: Record<string, string[]>;
};
const data = indexContent(raw.sections, raw.shared);
const engine = await loadSearch(data);
void test('collection search scopes aliases, source text and spelling corrections to selected IDs', () => {
  const term = 'depression/antidepressants/citalopram';
  const other = 'psychotherapy/dbt';
  const ids = new Set([other, term]);
  assert.deepEqual(engine.find('citalporam', '', '', ids), [term]);
  assert.deepEqual(engine.find('CANMAT', '', '', ids), [term]);
  assert.deepEqual(engine.find('DBT', '', '', ids), [other]);
  assert.deepEqual(engine.find('lithium', '', '', ids), []);
});
void test('unattributed private entries stay searchable without exposing private citations', () => {
  assert.deepEqual(
    references('osce ECT + facts Wake + master p. 170 + image-ger Memory'),
    [],
  );
  assert.deepEqual(
    references('facts History + master pp. 114, 136, 170 + mdd Table 3.3').map(
      (r) => r.source.short,
    ),
    ['CANMAT 2023', 'DSM-5', 'CANMAT 2016'],
  );
  assert.deepEqual(
    references('anx Table 24 + image-anx Table 24').map((r) => r.id),
    ['anx'],
  );
  assert.deepEqual(
    references('master p. 43 + anx Table 24').map((r) => [r.id, r.locator]),
    [['anx', 'Table 24']],
  );
  assert.deepEqual(
    references('master p. 44').map((r) => [r.id, r.locator]),
    [['cited-43', 'Summary']],
  );
  assert(
    !/personal notes|master summary notes|via notes|exam random facts|osce notes/i.test(
      JSON.stringify(sources),
    ),
  );
  assert(
    [...data.concepts.values()].some((c) => !c.refs && engine.rows.has(c.id)),
  );
  for (const c of data.concepts.values()) {
    assert(
      !/(^| \+ )(?:master|notes|osce|facts|image-\w+)\b/.test(allReferences(c)),
    );
  }
});
void test('a summary has its own identity and the direct edition wins within a citation list', () => {
  const ids = (raw: string, card = '') =>
    references(raw, card).map((r) => r.id);
  assert.deepEqual(ids('master p. 81 + image-bip Table 12 + bip Table 12'), [
    'bip',
  ]);
  assert.deepEqual(ids('master p. 107 + bip Table 12'), ['bip', 'cited-107']);
  assert.deepEqual(ids('master p. 825'), ['cited-825']);
  assert.deepEqual(ids('master p. 825 + leucht13 Results'), ['leucht13']);
  assert.deepEqual(ids('master p. 468 + image-anx Table 24 annotations'), [
    'cited-467',
  ]);
  assert.deepEqual(ids('master p. 136 + master p. 141, Table 11'), [
    'cited-127',
  ]);
  for (const direct of [
    'mddburden16',
    'mddtherapy16',
    'mddpharm16',
    'mddstim16',
    'mddcam16',
    'special16',
  ]) {
    assert.deepEqual(ids('master p. 136 + ' + direct), [direct]);
  }
  assert(
    !engine.rows.get('sleep/hypnotics/tradeoff')!.sources.includes('(summary)'),
  );
  const summary = references('master p. 44')[0];
  assert.equal(summary.source.group, 'Secondary references');
  assert(!summary.source.url);
  for (const field of ['short', 'url'] as const) {
    const values = Object.values(sources)
      .map((s) => s[field])
      .filter(Boolean);
    assert.equal(new Set(values).size, values.length, field);
  }
  const secondaryOnly = engine
    .find('', '', 'cited-825')
    .find((id) => !engine.rows.get(id)!.refs.includes('leucht13'));
  assert(secondaryOnly);
  assert(
    engine.rows
      .get(secondaryOnly)!
      .sources.includes('Leucht et al. 2013 (summary)'),
  );
  assert(!engine.find('', '', 'leucht13').includes(secondaryOnly));
});
void test('mixed pages credit the named item and leave uncredited material without a badge', () => {
  const ids = (raw: string, card = '') =>
    references(raw, card).map((r) => r.id);
  assert.deepEqual(ids('master p. 141, Table 6'), ['cited-lam09']);
  assert.deepEqual(ids('master p. 141, Table 11'), ['cited-127']);
  assert.deepEqual(ids('master p. 148'), []);
  assert.deepEqual(
    ids('master p. 158', 'depression/anxious-comorbidity/medication'),
    ['cited-159'],
  );
  assert.deepEqual(ids('master p. 158', 'depression/late-treatment/strategy'), [
    'cited-127',
  ]);
  assert.deepEqual(ids('master p. 215'), []);
  assert.deepEqual(ids('master p. 215', 'psychosis/high-risk/post'), [
    'cited-post-psychosis',
  ]);
  assert.deepEqual(ids('master pp. 365–368'), ['cited-365']);
  assert.deepEqual(ids('master pp. 368–371, BC summary'), ['cited-369']);
  assert.deepEqual(ids('master p. 496', 'geriatrics/bpsd-evidence/study'), [
    'cited-496',
  ]);
  assert.deepEqual(ids('master pp. 494–496', 'geriatrics/dice/exceptions'), [
    'cited-491',
  ]);
  assert.deepEqual(ids('master p. 657'), ['cited-5']);
  assert.deepEqual(ids('master pp. 790–791'), ['cited-790']);
  assert.deepEqual(ids('master p. 811, CMA + master p. 811, CFPC'), [
    'cited-cma-cannabis',
    'cited-658',
  ]);
});
void test('navigation results exist independently of full-text indexing', () => {
  const nav = navigationSearch(data);
  assert.equal(nav.find('CBT')[0], 'psychotherapy/cbt');
  assert.equal(nav.find('bipolar 2')[0], 'bipolar/bipolar-two');
  assert.equal(nav.find('psychosis')[0], 'psychosis');
  assert.equal(engine.rows.size, data.items.size);
});
void test('every requested diagnosis or category has a fixed deck and is the first result in both indexes', () => {
  const terms = JSON.parse(
    readFileSync('tests/coverage.json', 'utf8'),
  ) as Record<string, string>;
  const nav = navigationSearch(data);
  assert.equal(Object.keys(terms).length, 275);
  for (const [term, id] of Object.entries(terms)) {
    const deck = data.concepts.has(id) ? id.slice(0, id.lastIndexOf('/')) : id;
    assert(data.decks.get(deck)?.length, term);
    assert.equal(nav.find(term)[0], id, 'Quick search for ' + term);
    assert.equal(engine.find(term)[0], id, 'Full search for ' + term);
  }
});
void test('common names, ambiguous abbreviations, misspellings and high-value prompts', () => {
  const cases: Record<string, string> = {
    biploar: 'bipolar',
    schizofrenia: 'psychosis/schizophrenia',
    'bipolar type 2': 'bipolar/bipolar-two',
    'clozapine yellow': 'antipsychotics/clozapine-anc/yellow',
    'Clozapine ANC': 'antipsychotics/clozapine-anc',
    'CADDRA 2026': 'childhood/adhd-treatment',
    'lithium toxicity': 'emergencies/lithium',
    NMS: 'emergencies/nms',
    'STAR*D': 'studies/star-d',
    'first line depression': 'depression/antidepressants',
    'OCd first line': 'ocd/medication',
    'early psychosis': 'psychosis/assessment',
    'cognitive behavioral therapy': 'psychotherapy/cbt',
    Seroquel: 'antipsychotics/sedating',
    'hunter criteria': 'emergencies/serotonin',
    'post-partum': 'perinatal',
    benzodiazepines: 'pharmacology/benzodiazepines',
  };
  for (const [query, expected] of Object.entries(cases))
    assert.equal(engine.find(query)[0], expected, query);
  for (const id of ['development/autism', 'trauma/acute'])
    assert(engine.find('ASD').slice(0, 5).includes(id));
  assert.equal(normalize('hypokalaemia'), 'hypokalemia');
  assert.equal(normalize('5-HT2A'), '5ht2a');
  assert.equal(normalize('CYP 2D6'), 'cyp2d6');
  assert.equal(normalize('50mg'), '50 mg');
  assert.deepEqual(engine.find('zxqunvkj229045'), []);
});
void test('clear typos recover clinical search order and highlight the recognized term', () => {
  for (const [typo, target] of [
    ['biploar', 'bipolar'],
    ['bipolr', 'bipolar'],
    ['depresion', 'depression'],
    ['clozepine', 'clozapine'],
    ['lithum toxcity', 'lithium toxicity'],
    ['fluoxettine', 'fluoxetine'],
  ]) {
    const { ids, highlight } = engine.lookup(typo);
    assert.equal(highlight, target, typo);
    assert.deepEqual(ids.slice(0, 5), engine.find(target).slice(0, 5), typo);
    assert(excerpts(highlight)(target).some((p) => p.marked));
    assert.deepEqual(engine.find('"' + typo + '"'), [], typo);
  }
  assert.deepEqual(
    engine.find('biploar', 'bipolar'),
    engine.find('bipolar', 'bipolar'),
  );
  assert.equal(engine.lookup('5HT22A').highlight, '5HT22A');
});
void test('quoted phrases, section filters, cross-listed cards and source facets', () => {
  const results = engine.find('"blood pressure"', 'pharmacology', 'mdd');
  assert(results.length > 0);
  for (const id of results) {
    assert(data.decks.get('pharmacology')?.includes(id));
    assert(engine.rows.get(id)?.text.includes('blood pressure'));
    const c = data.concepts.get(id)!;
    assert(references(allReferences(c)).some((r) => r.id === 'mdd'));
  }
  const shared = engine.find('sertraline', 'pharmacology', 'mdd');
  assert(shared.includes('depression/antidepressants/sertraline'));
  assert.equal(shared.length, new Set(shared).size);
  assert(
    engine
      .find('', '', 'gencloz26')
      .includes('antipsychotics/clozapine-anc/yellow'),
  );
  assert(
    engine
      .find('katzman table 24')
      .some((id) => id.startsWith('anxiety/gad-drugs/')),
  );
});
void test('notes page lookup includes references inside ranges and comparison panels', () => {
  assert.deepEqual(
    citedPages('pp. 557–559, 843, 845-846 Table 22'),
    [557, 558, 559, 843, 845, 846],
  );
  assert.throws(() => citedPages('pp. 880–900'));
  for (const query of ['p. 569', 'page 569', 'pp. 569']) {
    assert(
      engine.find(query).includes('depression/antidepressants/citalopram'),
    );
  }
  assert(engine.find('page 171').includes('ect/stimulus/charge'));
});
void test('common scale, receptor and legal notation searches map to the same results', () => {
  for (const group of [
    ['PHQ9', 'PHQ-9', 'PHQ 9'],
    ['GAD7', 'GAD-7', 'GAD 7'],
    ['Y-BOCS', 'YBOCS', 'Y BOCS'],
    ['CY-BOCS', 'CYBOCS'],
    ['C-SSRS', 'CSSRS'],
    ['DSM-5-TR', 'DSM5TR'],
    ['HAM-D-17', 'HAMD17', 'ham d 17'],
    ['CYP-2D6', 'CYP 2D6', 'CYP2D6'],
    ['5-HT2A', '5 HT 2A', '5HT2A'],
    ['D2', 'D-2'],
    ['PCL-R', 'PCLR'],
    ['PCL-5', 'PCL5'],
    ['Form 3', 'Form3', 'Form #3'],
  ]) {
    const [term, ...alternatives] = group;
    const ids = engine.find(term);
    assert(ids.length > 0, term);
    for (const q of alternatives) assert.deepEqual(engine.find(q), ids, q);
  }
  assert.equal(engine.find('pregnancy GAD7')[0], 'perinatal/screening/gad');
  assert.equal(engine.find('PHQ9')[0], 'assessment/depression-scales/phq');
  assert(
    !engine.find('Form 3').includes('forensics/ontario-admission/incapacity'),
  );
  assert.equal(normalize('0.5mg–1.25mg.'), '0.5 mg 1.25 mg');
  assert(!engine.find('page 901').length);
  assert(!engine.find('...').length);
  assert(!engine.find('0.871522 mmol/L').length);
});
void test('excerpts mark meaningful terms and preserve spelling, units and decimals', () => {
  const matches = (q: string, text: string) =>
    excerpts(q)(text)
      .filter((p) => p.marked)
      .map((p) => p.text);
  assert.deepEqual(
    matches('Li', 'Clinical lithium levels · lipid monitoring'),
    ['lithium'],
  );
  assert.deepEqual(matches('phq9', 'PHQ-9 score and PHQ-2'), ['PHQ-9']);
  assert.deepEqual(matches('0.5', '0.5 mg and 0.55 mg'), ['0.5']);
  assert.deepEqual(matches('behavior', 'behaviour'), ['behaviour']);
  assert.deepEqual(matches('Seroquel', 'Quetiapine'), ['Quetiapine']);
  assert.deepEqual(matches('deja vu', 'Déjà vu'), ['Déjà vu']);
  assert.deepEqual(matches('5-HT2A', '5-HT2A and 5-HT2C'), ['5-HT2A']);
  assert.deepEqual(matches('Form 4', 'Form 4A and Form 4'), ['Form 4']);
  const short = 'CANMAT 2018 · DSM-5 (summary) · Bipolar disorder';
  assert.equal(
    excerpts('bipolar')(short, 50)
      .map((p) => p.text)
      .join(''),
    short,
  );
  const context =
    'Prior unrelated material. '.repeat(15) +
    'The PHQ-9 is a self-report instrument.';
  assert(
    excerpts('PHQ9')(context, 80).some((t) => t.text === 'PHQ-9' && t.marked),
  );
});

void test('clinical comparisons and treatment questions keep common words and abbreviations in context', () => {
  const quick = navigationSearch(data);
  for (const [query, expected] of Object.entries({
    'when do I check lithium?': 'stabilizers/lithium-monitoring',
    'mania vs hypomania': 'bipolar/diagnosis',
    'bipolar depression': 'bipolar/bipolar-depression',
    'CANMAT bipolar 2023': 'bipolar/update',
    'cariprazine bipolar depression': 'bipolar/update/cariprazine',
    'ERP OCD': 'ocd/erp',
    Sublocade: 'substances/buprenorphine-xr',
    'alcohol older adults': 'substances/alcohol-screen/seniors',
    'difference between bipolar 1 and 2': 'bipolar/diagnosis',
    'distinguish bipolar II from borderline': 'bipolar/differential/pattern',
    'how is OCD treated?': 'ocd/plan',
    'how do you treat panic disorder?': 'anxiety/panic-treatment',
    'OCD 1st-line': 'ocd/medication',
    'treatment of GAD': 'anxiety/generalized',
    'treating catatonia': 'medical/catatonia-care',
    'NMS versus malignant catatonia': 'medical/catatonia/nms',
    'SSRI dose in pregnancy': 'perinatal/planning/dosing',
    'MMSE vs MoCA': 'geriatrics/cognitive-testing',
    'OR vs RR': 'research/risk',
    'AN vs BN': 'eating/binge/an',
    'dementia versus delirium': 'late-life/quiet-delirium/dementia',
    'quetiapine bipolar dose': 'antipsychotics/sedating/doses',
  })) {
    assert.equal(quick.find(query)[0], expected, 'quick ' + query);
    assert.equal(engine.find(query)[0], expected, query);
  }
  assert(
    !engine
      .find('mania vs hypomania', '', 'ccc5')
      .includes('bipolar/diagnosis'),
  );
  assert(!engine.find('how is OCD treated?', 'psychosis').includes('ocd/plan'));
  assert(!engine.find('"how is OCD treated"').includes('ocd/plan'));
});

void test('common dose punctuation and unit spellings remain distinct after normalization', () => {
  for (const variant of ['.5mg', '0.5 mg', '0,5mg', '0,5 mg']) {
    assert.equal(normalize(variant), '0.5 mg');
    assert.deepEqual(engine.find(variant), engine.find('0.5 mg'));
  }
  assert.equal(normalize('10µg 10μg 10mcg'), '10 mcg 10 mcg 10 mcg');
  assert.equal(normalize('1,25 µmol/L'), '1.25 umol l');
  assert.notEqual(normalize('0.5mg'), normalize('5mg'));
  assert.notEqual(normalize('0.5µg'), normalize('0.5mg'));
  assert.equal(normalize('1,800 mg'), '1800 mg');
  assert.equal(normalize('0,125mg'), '0.125 mg');
  assert.deepEqual(engine.find('1,800 mg'), engine.find('1800mg'));
});
void test('measurement searches require a quantity next to its own unit', () => {
  const matches = (query: string, text: string) =>
    quantityFilter(normalize(query))!(text);
  assert(matches('.5 mg', '0.5–2 mg/day'));
  assert(matches('2 mg', '0.5–2 mg/day'));
  assert(matches('0.125mg', '0.125 to 0.25 mg'));
  assert(matches('0.7 mmol/L', '0.7 mmol/L'));
  assert(matches('125ug/mL', '50–125 µg/mL'));
  assert(matches('125 micrograms per mL', '125 mcg/mL'));
  assert(matches('350ng/ml', '350 ng/mL'));
  assert(matches('10mEq/L', '8–10 mEq/L'));
  assert(!matches('350 ng/mL', '350 mg in 20 mL. Check ng/mL.'));
  assert(!matches('50 mg', '50 mg/mL'));
  assert(!matches('50 mg/mL', '50 mg daily and 2 mg/mL'));
  assert(!matches('5 mg/kg', '5 mg daily when body weight exceeds 50 kg'));
  assert(!matches('10 mg/dL', '10 mg/L and 2 mg/dL'));
  assert(
    !matches(
      'Aripiprazole 400 mg',
      '300–400 mg chlorpromazine equivalents. Conversion is difficult for aripiprazole.',
    ),
  );
  assert(!matches('1 mg', 'On day 1 take 10 mg'));
  assert(!matches('25 mg', '0.25 mg'));
  assert(!matches('13 mg', '13 participants received 200 mg.'));
  assert(!matches('1 mg', '0.5–2 mg/day'));
  assert(!matches('800 mg', '1,800 mg/day'));
  assert(!matches('25 mcg', '25 mg and 10 mcg'));
  const two = 'Quetiapine XR 150–300 mg/day and risperidone 1–3 mg/day';
  assert(matches('Seroquel 150 mg', two));
  assert(!matches('Seroquel 1 mg', two));
  assert(matches('Risperidone 1 mg', two));
  assert.deepEqual(engine.find('Seroquel 1 mg'), []);
  assert.deepEqual(
    engine.find('bipolar disorder type II'),
    engine.find('bipolar 2'),
  );
});
void test('publication titles, authors and section filters are searchable together', () => {
  const hits = engine.find('"Lieberman"', 'studies');
  assert(hits.includes('studies/catie/design'));
  assert(matchingSources('depression perinatal', engine.sourceIds).length > 0);
  assert(
    matchingSources('lieberman catie', engine.sourceIds).includes('catie'),
  );
  assert(matchingSources('CANMAT 2023', engine.sourceIds).includes('mdd'));
});
void test('section filters include Canadian spellings, shared medication names, aliases and ordered headings', () => {
  const topics = (section: string, q: string) =>
    matchingTopics(
      data,
      data.sections.find((s) => s.id === section)!,
      q,
    ).map((t) => t.id);
  assert(topics('psychotherapy', 'DBT').includes('psychotherapy/dbt'));
  assert(
    topics('psychotherapy', 'Cognitive behavior').includes('psychotherapy/cbt'),
  );
  assert(topics('pharmacology', 'citalopram').includes('pharmacology/ssri'));
  assert.deepEqual(topics('studies', 'STAR*D'), topics('studies', 'star d'));
  assert.deepEqual(topics('depression', 'wxqzx9550'), []);
});
void test('compressed search index has full-text, phrase, source, rank, and spelling parity', async () => {
  const packed = JSON.parse(
    gunzipSync(readFileSync('public/curriculum-index.bin')).toString(),
  );
  const { version } = JSON.parse(
    readFileSync('.generated/version.json', 'utf8'),
  );
  assert.equal(packed.version, version);
  for (const onPage of [false, true]) {
    const restored = await SearchIndex.restore(data, packed.engine, onPage);
    assert.deepEqual(engine.sourceIds, restored.sourceIds);
    assert.equal(restored.rows.size, engine.rows.size);
    for (const args of [
      ['"blood pressure"', 'pharmacology', 'mdd'],
      ['ocd'],
      ['phq9'],
      ['GAD 7'],
      ['biploar'],
      ['lithum'],
      ['lithium levels'],
      ['TCA'],
      ['clozapine yelow'],
      [''],
      ['', '', 'gencloz26'],
      ['PTSD'],
      ['citalopram', 'pharmacology'],
      ['Lieberman CATIE'],
      ['p. 569'],
      ['5-HT2A'],
      ['PMDD'],
      ['bipolar 2'],
      ['early psychosis'],
      ['depression'],
      ['MH act Form 1'],
      ['disinhibition dementia'],
      ['suicide signs teenagers', 'childhood'],
      ['delusion vs overvalued idea', 'assessment', 'dsm'],
    ] as [string, string?, string?][])
      assert.deepEqual(
        restored.find(...args),
        engine.find(...args),
        args.join(' '),
      );
  }
});

void test('common shorthand and clinical word order respect scope', () => {
  for (const [query, entry] of Object.entries({
    'max dose of bupropion': 'depression/antidepressants/bupropion',
    'escitalopram dose elderly': 'depression/antidepressants/escitalopram',
    'venlafaxine dose': 'depression/antidepressants/venlafaxine',
    'PTSD medication': 'trauma/drugs',
    'NMS vs serotonin syndrome': 'emergencies/hyperthermia',
    'lithium blood levels': 'stabilizers/lithium-dose',
    NPD: 'personality/cluster-b/narcissistic-threshold',
    'p values': 'research/inference/p',
    'adult ADHD': 'childhood/adhd-age',
  }))
    assert.equal(engine.find(query)[0], entry, query);
  assert.equal(
    engine.find('ACT', 'psychotherapy')[0],
    'psychotherapy/mentalization/third-wave',
  );
  assert.equal(engine.find('ACT', 'psychosis')[0], 'psychosis/community/act');
});

void test('age, treatment line and drug monitoring requests stay on target as full text loads', () => {
  const quick = navigationSearch(data);
  for (const [query, id] of Object.entries({
    '2nd line bipolar depression': 'bipolar/update/second',
    'youth bipolar depression second line': 'bipolar/youth',
    'GAD first line adults': 'anxiety/gad-drugs',
    'which SSRIs for generalized anxiety disorder?': 'anxiety/gad-drugs/first',
    'GAD medications': 'anxiety/gad-drugs',
    'depression management in children': 'depression/youth',
    'name a predictor of lithium response': 'bipolar/maintenance/lithium',
    'lithium dosing elderly': 'stabilizers/lithium-dose/age',
    'clozapine bloodwork frequency': 'antipsychotics/clozapine-anc/schedule',
    'clozapine lab work frequency': 'antipsychotics/clozapine-anc/schedule',
    'first episode psychosis work-up': 'psychosis/assessment',
    'delirium workup': 'late-life/delirium-workup',
    HCCA: 'ethics/consent',
    'duty to report': 'forensics/reporting',
    PHIPA: 'ethics/confidentiality',
    'Form 2': 'forensics/ontario-assessment/justice',
    'CTO expiry': 'forensics/ontario-cto/renewal',
    'katzman 2014': 'anxiety/comparisons',
    'OCD dose guidelines': 'ocd/medication',
    'sertraline dose for OCD': 'ocd/medication/sertraline',
    'STAR-D trial': 'studies/star-d',
    'CATIE study': 'studies/catie',
    Malan: 'psychotherapy/brief',
    'CCCDTD 5': 'geriatrics/dementia-care',
  })) {
    assert.equal(quick.find(query)[0], id, 'Navigation search for ' + query);
    assert.equal(engine.find(query)[0], id, 'Full text for ' + query);
  }
  for (const index of [quick, engine]) {
    assert(
      !index
        .find('2nd line bipolar depression', 'perinatal')
        .includes('bipolar/update/second'),
    );
    assert(
      !index
        .find('which SSRIs for generalized anxiety disorder?', 'depression')
        .includes('anxiety/gad-drugs/first'),
    );
  }
});

void test('clinical shorthand, everyday language and reversed comparisons work in both indexes', () => {
  const quick = navigationSearch(data);
  const queries = {
    'MH act form 1': 'forensics/ontario-assessment',
    'Ontario Mental Health Act form #2': 'forensics/ontario-assessment/justice',
    'MHA form 4A': 'forensics/ontario-admission',
    'how long is a Form 1': 'forensics/ontario-assessment/period',
    'alcohol detox benzos': 'substances/withdrawal-care',
    'BZD alcohol detoxification': 'substances/withdrawal-care',
    'EtOH withdrawal benzodiazepines': 'substances/withdrawal-care',
    'substance use disorder withdrawal': 'substances/induced/withdrawal',
    'SUD withdrawal criterion': 'substances/diagnosis/withdrawal',
    'suicide signs teenagers': 'childhood/youth-suicide',
    'suicide risk assessment for teens': 'childhood/youth-suicide',
    'suicide risk protective factors': 'depression/safety/formulate',
    'sleep deprivation mania': 'sleep/shifts/mood',
    'sleep deprivation hypomania': 'depression/lifestyle/wake',
    'disinhibition dementia': 'geriatrics/bpsd/subtypes',
    'GAF score': 'psychosis/prevention-tools/genetic',
    SOFAS: 'psychosis/prevention-tools/function',
    'delusion vs overvalued idea': 'psychosis/symptoms/delusion',
    'differentiate overvalued ideas from delusions':
      'psychosis/symptoms/delusion',
    'bipolar 2 vs 1': 'bipolar/diagnosis',
    'bipolar II versus I': 'bipolar/diagnosis',
    'bipolar depression treatment 2023': 'bipolar/update',
    'CBT for depression': 'depression/psychotherapy',
    'CBT-I stages': 'sleep/cbti',
    'tics and ADHD': 'childhood/tic-care/attention',
    'panic attacks criteria': 'anxiety/panic/threshold',
  };
  for (const index of [quick, engine]) {
    for (const [query, id] of Object.entries(queries)) {
      assert.equal(
        index.find(query)[0],
        id,
        (index === quick ? 'Navigation ' : 'Full text ') + query,
      );
    }
    assert(
      !index
        .find('suicide signs teenagers', 'late-life')
        .includes('childhood/youth-suicide'),
    );
    assert(
      !index
        .find('alcohol detox benzos', '', 'mdd')
        .includes('substances/withdrawal-care'),
    );
    assert(
      !index
        .find('"alcohol detox benzos"')
        .includes('substances/withdrawal-care'),
    );
    assert(
      !index
        .find('delusion vs overvalued idea', '', 'apa06')
        .includes('psychosis/symptoms/delusion'),
    );
    assert.equal(
      index.find('delusion vs overvalued idea', 'assessment', 'dsm')[0],
      'psychosis/symptoms/delusion',
    );
    assert(
      !index
        .find('bipolar 2 vs 1', '', '', new Set(['bipolar/update']))
        .includes('bipolar/diagnosis'),
    );
  }
});
