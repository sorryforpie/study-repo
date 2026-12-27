import searchTerms from '../content/shortcuts.json' with { type: 'json' };
import MiniSearch, { type AsPlainObject, type Options } from 'minisearch';
import {
  allReferences,
  type Concept,
  type Library,
  type Section,
  type Topic,
} from './curriculum.ts';
import { references, sources, type Source } from './sources.ts';
import type { WikiEntry } from './wiki.ts';

// Fold common spellings and punctuation before tokenizing. Keep numeric strengths,
// receptor names and Roman numerals distinct, even when they are only one character.
export function normalize(s: string) {
  return s
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']s\b/g, '')
    .replaceAll('behaviour', 'behavior')
    .replaceAll('paediatr', 'pediatr')
    .replaceAll('oestrogen', 'estrogen')
    .replaceAll('generalised', 'generalized')
    .replaceAll('anaesth', 'anesth')
    .replaceAll('aemia', 'emia')
    .replaceAll('aemic', 'emic')
    .replaceAll('haemo', 'hemo')
    .replaceAll('oedema', 'edema')
    .replaceAll('paedo', 'pedo')
    .replaceAll('haemat', 'hemat')
    .replaceAll('diarrhoea', 'diarrhea')
    .replaceAll('oesoph', 'esoph')
    .replaceAll('apnoea', 'apnea')
    .replaceAll('dyspnoea', 'dyspnea')
    .replaceAll('counselling', 'counseling')
    .replaceAll('judgement', 'judgment')
    .replaceAll('organisation', 'organization')
    .replace(/(^|[\s(=<>])\.(?=\d)/g, (_, prefix: string) => prefix + '0.')
    .replace(/μg\b|(?<![a-z])ug\b/g, 'mcg')
    .replace(/μmol\b/g, 'umol')
    .replace(/\bmilligrams?\b/g, 'mg')
    .replace(/\bmicrograms?\b/g, 'mcg')
    .replace(/\bnanograms?\b/g, 'ng')
    .replace(/\bmillilit(?:re|er)s?\b/g, 'ml')
    .replace(
      /\b0,(\d{3})(?=\s*(?:mg|mcg|ng|ml|kg|mmol|umol|nmol|meq|g|iu|mol)\b)/g,
      '0.$1',
    )
    .replace(
      /(\d),(?=\d{3}(?:\b|mg|mcg|ng|ml|kg|mmol|umol|nmol|meq|g|iu|mol))/g,
      '$1',
    )
    .replace(
      /\b(\d+),(\d{1,2})(?=\s*(?:mg|mcg|ng|ml|kg|mmol|umol|nmol|meq|g|iu|mol)\b)/g,
      '$1.$2',
    )
    .replaceAll('α', ' alpha ')
    .replaceAll('β', ' beta ')
    .replaceAll('γ', ' gamma ')
    .replaceAll('μ', ' mu ')
    .replace(/\bforms?\s*[#-]?\s*(\d{1,2}a?)\b/g, 'form$1')
    .replace(/\b(blood|lab)[\s‐‑–-]*work\b/g, '$1 work')
    .replace(/\bwork[\s‐‑–-]+up\b/g, 'workup')
    .replace(/\bccc[\s‐‑–-]*dtd[\s‐‑–-]*(\d)\b/g, 'cccdtd$1')
    .replace(/\b(post)[- ]?stroke/g, 'post stroke')
    .replace(/\bpost[-\s‐‑–](partum|traumatic|natal)/g, 'post$1')
    .replace(/\b5[-\s‐‑–]?ht(?:[-\s‐‑–]?(\d[a-z]?))?/g, '5ht$1')
    .replace(/\bcyp[-\s‐‑–]*(\d)/g, 'cyp$1')
    .replace(/\bstar[ *‐‑–-]?d\b/g, 'stard')
    .replace(
      /\b(gad|phq|pcl|hcr|dast|scid|eat|bdi|icd|hdrs)[-\s‐‑–]*(\d{1,2})\b/g,
      '$1$2',
    )
    .replace(/\b(c?y)[-\s‐‑–]?bocs\b/g, '$1bocs')
    .replace(/\bc[-\s‐‑–]?ssrs\b/g, 'cssrs')
    .replace(/\bham[-\s‐‑–]?([ad])(?:[-\s‐‑–]?(\d+))?\b/g, 'ham$1$2')
    .replace(/\b(pcl|phq|audit)[-\s‐‑–]?([rac])\b/g, '$1$2')
    .replace(/\bdsm[-\s‐‑–]?v\b/g, 'dsm 5')
    .replace(/\bdsm[-\s‐‑–]?5[-\s‐‑–]?tr\b/g, 'dsm 5 tr')
    .replace(/\bcut[\s‐‑–-]off(s?)\b/g, 'cutoff$1')
    .replace(/\bbipolar (?:type )?([12])\b/g, (_, n) =>
      n === '1' ? 'bipolar i' : 'bipolar ii',
    )
    .replace(/(\d)(mg|mcg|ng|ml|kg|mmol|umol|nmol|meq|g|iu|mol)\b/g, '$1 $2')
    .replace(
      /\b(mg|mcg|ng|ml|mmol|umol|nmol|meq|g|iu|mol) per (kg|ml|dl|l)\b/g,
      '$1 $2',
    )
    .replace(/\btubero[-\s‐‑–]+infundibular\b/g, 'tuberoinfundibular')
    .replace(/\b(5ht|d|h|m|gaba|nmda)[-\s‐‑–]+(\d+[a-z]?|[ab])\b/g, '$1$2')
    .replace(/\b([a-z])\.(?=[a-z]\.)/g, '$1')
    .replace(/[^a-z0-9.]+/g, ' ')
    .replace(/\.(?!\d)/g, ' ')
    .replace(/(^|[^\d])\./g, '$1 ')
    .replace(/ +/g, ' ')
    .trim();
}
const synonymSets = [
  'cto|community treatment order',
  'mot|mandatory outpatient treatment',
  'ncr|ncrmd|criminal responsibility',
  'ftst|fitness to stand trial',
  'spj|structured professional judgement|structured professional judgment',
  'hcr20|hcr 20',
  'pclr|pcl r',
  'mental health act|mha|mh act',
  'sdm|substitute decision maker',
  'cbt i|cbti|cognitive behavioural therapy for insomnia',
  'osa|osahs',
  'rul|right unilateral',
  'intuniv|guanfacine',
  'adderall xr|mixed salts xr',
  'biphentin|methylphenidate',
  'lisdexamfetamine|vyvanse',
  'cloz|clozapine',
  'anc|absolute neutrophil count',
  'lithium level|lithium levels|lithium concentration',
  'phq 9|patient health questionnaire 9',
  'gad 7|generalized anxiety disorder 7',
  'y bocs|yale brown obsessive compulsive scale',
  'c ssrs|columbia suicide severity rating scale',
  'ham d|hdrs|hamilton depression rating scale',
  'madrs|montgomery asberg depression rating scale',
  'audit c|alcohol use disorders identification test consumption',
  'epds|edinburgh postnatal depression scale',
  'treatment|management',
  'withdrawal|discontinuation',
  'augmentation|adjunctive treatment',
  'nac|n acetylcysteine|acetylcysteine',
  'apap|tylenol|acetaminophen',
  'asa|aspirin|salicylate',
  'ecg|ekg|electrocardiogram',
  'qtc|corrected qt',
  'wbc|white blood cell count',
  'cbc|complete blood count',
  'tdp|torsades de pointes',
  'eps|extrapyramidal side effects',
  'somatic symptom disorder|ssd',
  'malingering|malinger',
  'fnd|functional neurological disorder|conversion disorder',
  'post traumatic stress disorder|ptsd',
  'dissociative identity disorder|did',
  'tf cbt|trauma focused cbt',
  'dsm 5 tr|dsm5tr',
  'dsm 5|dsm5',
  'dbs|deep brain stimulation',
  'mst|magnetic seizure therapy',
  'iq|intelligence quotient',
  'asd|autism',
  'moca|montreal cognitive assessment',
  'alzheimers|alzheimer',
  'parkinsons|parkinson',
  'crps|complex regional pain syndrome',
  'als|amyotrophic lateral sclerosis',
  'tbi|traumatic brain injury',
  'catatonic|catatonia',
  'ss|serotonin syndrome|serotonin toxicity',
  'psychosis|psychotic',
  'ms|multiple sclerosis',
  'oat|opioid agonist therapy|opioid agonist treatment',
  'bup nal|suboxone|buprenorphine naloxone',
  'npd|narcissistic personality disorder',
  'hpd|histrionic personality disorder',
  'avpd|avoidant personality disorder',
  'ocpd|obsessive compulsive personality disorder',
  'aspd|antisocial personality disorder',
  'tia|transient ischemic attack',
  'max|maximum',
  'medications|medication|meds|pharmacotherapy',
  'elderly|older adults|older adult|geriatric',
  'predictors|predictor',
  'workup|investigations',
  'blood tests|blood work|lab work',
  'rls|restless legs syndrome',
  'rbd|rem sleep behaviour disorder',
  'pdss|panic disorder severity scale',
  'family therapy|family psychotherapy',
  'bzd|bzds|benzo|benzos|benzodiazepine|benzodiazepines',
  'cpt|cognitive processing therapy',
  'pe|prolonged exposure',
  'case finding|case identification',
  'clonazepam|rivotril',
  'bupropion|zyban',
  'trintellix|vortioxetine',
  'fluvoxamine|luvox',
  'geodon|zeldox|ziprasidone',
  'cariprazine|vraylar',
  'ritalin|concerta|biphentin|methylphenidate',
  'vyvanse|lisdexamfetamine',
  'strattera|atomoxetine',
  'quet|quetiapine',
  'chlorpromazine|largactil',
  'mdd|major depressive disorder|major depression|major depressive episodes',
  'bp1|bd1|bd i|bipolar i',
  'bp2|bd2|bd ii|bipolar ii',
  'gad|generalized anxiety disorder',
  'ocd|obsessive compulsive disorder',
  'erp|exposure response prevention|exposure and response prevention',
  'ptsd|posttraumatic stress disorder',
  'asd|acute stress disorder',
  'bpd|borderline personality disorder',
  'bdd|body dysmorphic disorder',
  'adhd|attention deficit hyperactivity disorder',
  'asd|autism spectrum disorder',
  'sud|substance use disorder',
  'aud|alcohol use disorder',
  'oud|opioid use disorder|opioid dependence',
  'pdd|persistent depressive disorder|dysthymia',
  'dmdd|disruptive mood dysregulation',
  'sad|seasonal affective disorder',
  'sad|social anxiety disorder',
  'ocpd|obsessive compulsive personality disorder',
  'aspd|antisocial personality disorder',
  'arfid|avoidant restrictive food intake disorder',
  'bulimia|bn',
  'anorexia nervosa|anorexia',
  'bed|binge eating disorder',
  'cbt|cognitive behavioural therapy|cognitive behaviour therapy',
  'dbt|dialectical behaviour therapy|dialectical behavioural therapy',
  'ipt|interpersonal psychotherapy|interpersonal therapy',
  'emdr|eye movement desensitization and reprocessing',
  'ect|electroconvulsive therapy',
  'rtms|repetitive transcranial magnetic stimulation',
  'tdcs|transcranial direct current stimulation',
  'nms|neuroleptic malignant syndrome',
  'eps|extrapyramidal symptoms',
  'td|tardive dyskinesia',
  'ssri|ssris|selective serotonin reuptake inhibitors',
  'snri|snris|serotonin norepinephrine reuptake inhibitors',
  'tca|tcas|tricyclic antidepressants',
  'maoi|maois|monoamine oxidase inhibitors',
  'fep|first episode psychosis',
  'mci|mild cognitive impairment',
  'ncd|neurocognitive disorder',
  'bvftd|behavioural variant frontotemporal dementia',
  'dlb|lbd|lewy body',
  'ftd|frontotemporal dementia',
  'bpsd|behavioural and psychological symptoms of dementia',
  'auditory hallucinations|ah',
  'suicidal ideation|si',
  'nssi|nonsuicidal self injury',
  'li|lithium',
  'vpa|divalproex|valproic acid|valproate|epival',
  'cbz|carbamazepine|tegretol',
  'clozaril|clozapine',
  'cipralex|escitalopram',
  'effexor|venlafaxine',
  'seroquel|quetiapine',
  'wellbutrin|bupropion',
  'zoloft|sertraline',
  'prozac|fluoxetine',
  'paxil|paroxetine',
  'celexa|citalopram',
  'cymbalta|duloxetine',
  'pristiq|desvenlafaxine',
  'remeron|mirtazapine',
  'abilify|aripiprazole',
  'invega|paliperidone',
  'latuda|lurasidone',
  'zyprexa|olanzapine',
  'risperdal|risperidone',
  'lamictal|lamotrigine',
  'haldol|haloperidol',
  'ativan|lorazepam',
  'cutlass|cut lass',
  'ace study|adverse childhood experiences study',
  'stepbd|step bd',
  'maid|medical assistance in dying',
  'ppd|postpartum depression',
  'pmdd|premenstrual dysphoric disorder',
  'ocp|oral contraceptive',
  'dose|doses|dosing|dosage|dosages',
  'adverse effects|side effects',
  'first line|first choice',
  'second line|second choice',
  'trd|treatment resistant depression',
  'dtd|difficult to treat depression',
  'lai|long acting injectable',
  'suicidality|suicide',
  'schizophrenia|schiz',
  'osa|obstructive sleep apnea',
  'mse|mental status examination|mental state examination',
  'ncrmd|not criminally responsible',
  'mmse|mini mental state examination',
  'stats|statistics',
  'ppv|positive predictive value',
  'npv|negative predictive value',
  'rapidly progressive dementia|rpd',
].map((line) => [...new Set(line.split('|').map(normalize))]);

const shortcuts: Record<string, string> = searchTerms;
// Match complete words, so "Li" never expands words beginning with "li".
const byFirst = new Map<
  string,
  Array<{ match: string; alternates: string[] }>
>();
for (const group of synonymSets)
  for (const term of group) {
    const first = term.split(' ')[0];
    if (!byFirst.has(first)) byFirst.set(first, []);
    byFirst.get(first)!.push({ match: term, alternates: group });
  }
function expand(text: string) {
  const result = new Set<string>();
  const padded = ' ' + text + ' ';
  for (const word of new Set(text.split(' '))) {
    const choices = byFirst.get(word);
    if (!choices) continue;
    for (const { match, alternates } of choices)
      if (padded.includes(' ' + match + ' '))
        for (const other of alternates) if (other !== match) result.add(other);
  }
  return [...result];
}

const ignored = new Set([
  'the',
  'a',
  'in',
  'an',
  'of',
  'what',
  'why',
  'how',
  'is',
  'for',
  'and',
  'to',
  'with',
  'does',
  'are',
  'on',
  'which',
  'when',
  'should',
  'do',
  'can',
  'or',
  'by',
  'from',
]);
export const tokens = (s: string) =>
  s.split(' ').filter((t) => t && !ignored.has(t));
// Keep an explicit exact term ahead of common word-order variants. A
// shortcut for "bupropion maximum dose" also matches "max dose of bupropion".
const variants: Record<string, string> = {
  max: 'maximum',
  dosages: 'dose',
  dosage: 'dose',
  doses: 'dose',
  dosing: 'dose',
  versus: 'vs',
  manage: 'treatment',
  management: 'treatment',
  treated: 'treatment',
  tx: 'treatment',
  treating: 'treatment',
  treat: 'treatment',
  treatments: 'treatment',
  medications: 'medication',
  pharmacotherapy: 'medication',
  meds: 'medication',
  adult: 'adults',
  kids: 'children',
  pediatric: 'children',
  childhood: 'children',
  adolescents: 'youth',
  adolescent: 'youth',
  teen: 'youth',
  teens: 'youth',
  teenager: 'youth',
  teenagers: 'youth',
  benzodiazepines: 'benzodiazepine',
  bzd: 'benzodiazepine',
  bzds: 'benzodiazepine',
  benzo: 'benzodiazepine',
  benzos: 'benzodiazepine',
  detoxification: 'detox',
  attacks: 'attack',
  ideas: 'idea',
  delusions: 'delusion',
  prevention: 'prevent',
  limits: 'limit',
  timing: 'time',
  timeframe: 'time',
  starting: 'start',
  initial: 'start',
  targets: 'target',
  levels: 'level',
  diagnosing: 'diagnosis',
  symptom: 'symptoms',
  predictors: 'predictor',
  responders: 'responder',
  comparisons: 'comparison',
  questions: 'question',
  ssris: 'ssri',
  snris: 'snri',
  maois: 'maoi',
  tcas: 'tca',
  thresholds: 'threshold',
  tests: 'test',
  checking: 'check',
  schedules: 'schedule',
  trials: 'trial',
  studies: 'study',
  workup: 'investigations',
  drugs: 'medication',
  comorbidities: 'comorbidity',
};
function signature(words: string[]) {
  // Only for matching curated terms. Preserve the literal words and
  // formulation, age and numerical qualifiers in the full-text search.
  const terms = words
    .join(' ')
    .replace(
      /\b(?:geriatric|elderly|seniors?|older adults?)\b/g,
      'older adults',
    )
    .replace(/\b(?:lab work|blood tests?)\b/g, 'blood work')
    .replace(/\b(?:mental health|mh) act\b/g, 'mha')
    .replace(/\bsubstance use disorders?\b/g, 'sud')
    .replace(/\bcognitive behavior(?:al)? therapy\b/g, 'cbt')
    .replace(/\bgeneralized anxiety disorder\b/g, 'gad')
    .replace(/\bobsessive compulsive disorder\b/g, 'ocd')
    .replace(/\bmajor depressive disorder\b/g, 'mdd')
    .replace(/\bposttraumatic stress disorder\b/g, 'ptsd')
    .replace(/\battention deficit hyperactivity disorder\b/g, 'adhd');
  return [
    ...new Set(
      terms
        .split(' ')
        .map((w) => (Object.hasOwn(variants, w) ? variants[w] : w)),
    ),
  ]
    .sort()
    .join(' ');
}
// Only the ranking engine needs these signatures. The page can display
// headings and snippets without duplicating this work during startup.
let byMeaning: Map<string, Set<string>> | undefined;
function matchingIntents(words: string[]) {
  if (!byMeaning) {
    const intents = new Map<string, Set<string>>();
    for (const [id, terms] of Object.entries(shortcuts)) {
      for (const term of terms.split('|')) {
        const words = tokens(normalize(term));
        if (words.length < 2) continue;
        const key = signature(words);
        if (!intents.has(key)) intents.set(key, new Set());
        intents.get(key)!.add(id);
      }
    }
    byMeaning = intents;
  }
  return byMeaning.get(signature(words));
}
const sourceWordCache = new WeakMap<Source, string>();
function citationText(source: Source) {
  let words = sourceWordCache.get(source);
  if (words === undefined) {
    words = normalize(source.short + ' ' + source.title);
    sourceWordCache.set(source, words);
  }
  return words;
}

// Keep this filter consistent in both the Sources tab and the search dialog.
export function matchingSources(raw: string, ids: Iterable<string>) {
  const q = normalize(raw);
  const words = q.split(' ');
  const collate = new Intl.Collator('en-CA', { numeric: true });
  const matches = Array.from(ids).flatMap((id) => {
    const source = sources[id];
    const text = citationText(source) + ' ' + normalize(source.group);
    if (!words.every((w) => text.includes(w))) return [];
    const rank = q ? Number(text.startsWith(q)) * 2 + Number(!!source.url) : 0;
    const year = q
      ? Number(source.short.match(/\b(?:19|20)\d\d\b/)?.[0] ?? 0)
      : 0;
    return [{ id, rank, year, short: source.short }];
  });
  return matches
    .sort(
      (a, b) =>
        b.rank - a.rank || b.year - a.year || collate.compare(a.short, b.short),
    )
    .map((m) => m.id);
}
// Many concepts cite the same tables. Parse each set once. Defer formatting
// and normalization until needed for indexing, display or phrase ranking.
class PublicationSet {
  entries: ReturnType<typeof references>;
  ids: string[];
  private display?: string;
  private folded?: string;
  private combined?: string;
  constructor(raw: string) {
    this.entries = raw ? references(raw) : [];
    this.ids = [...new Set(this.entries.map((r) => r.id))];
  }
  get label() {
    return (this.display ??= [
      ...new Set(
        this.entries.map(
          (r) =>
            r.source.short + (r.id.startsWith('cited-') ? ' (summary)' : ''),
        ),
      ),
    ].join(' · '));
  }
  get locator() {
    return (this.folded ??= normalize(
      this.entries
        .map((ref) => ref.source.short + ' ' + ref.locator)
        .join(' · '),
    ));
  }
  get publication() {
    return (this.combined ??= [
      ...new Set(this.entries.map((r) => citationText(r.source))),
    ].join(' '));
  }
}
class Row {
  id: string;
  heading: string;
  body: string;
  context: string;
  sections: string[];
  publications: PublicationSet;
  card?: Concept;
  private title?: string;
  private keywords?: string[];
  private fullText?: string;
  private content?: string;
  private parent?: string;
  constructor(
    id: string,
    heading: string,
    body: string,
    context: string,
    sections: string[],
    publications: PublicationSet,
  ) {
    this.id = id;
    this.heading = heading;
    this.body = body;
    this.context = context;
    this.sections = sections;
    this.publications = publications;
  }
  get refs() {
    return this.publications.ids;
  }
  get sources() {
    return this.publications.label;
  }
  get locator() {
    return this.publications.locator;
  }
  get name() {
    return (this.title ??= normalize(this.heading));
  }
  get tags() {
    return (this.keywords ??= [
      ...new Set([
        ...expand(this.name),
        ...(shortcuts[this.id] ?? '').split('|').filter(Boolean).map(normalize),
      ]),
    ]);
  }
  get normalizedBody() {
    return (this.content ??= normalize(this.body));
  }
  get normalizedContext() {
    return (this.parent ??= normalize(this.context));
  }
  get text() {
    return (this.fullText ??= [
      this.name,
      this.normalizedBody,
      this.normalizedContext,
      this.locator,
      this.publications.publication,
    ].join(' '));
  }
}
type Doc = {
  id: string;
  heading: string;
  body: string;
  context: string;
  source: string;
  aliases: string;
  tags: string;
  publication: string;
};

export function queryText(raw: string) {
  if (/^an$/i.test(raw.trim())) return 'anorexia nervosa';
  if (/^or$/i.test(raw.trim())) return 'odds ratio';
  const input = raw.replace(
    /\b(?:p{1,2}\.|pages?\s+)\s*(\d{1,3})\b/gi,
    'page$1',
  );
  if (/["“]/.test(input)) return normalize(input);
  return normalize(input)
    .replace(
      /^(?:(?:how|when|why|where|what) )?(?:do|would|can|should|could) (?:i|you|we) /,
      '',
    )
    .replace(
      /^(?:please )?(?:(?:give|show|tell) me (?:about )?|(?:name|list) (?:the |a |an |some )|find )/,
      '',
    )
    .replace(
      /^(?:what (?:is|are) (?:the )?)?differences? between (.+?) and (.+)$/,
      '$1 vs $2',
    )
    .replace(/^compare (.+?) (?:with|and|to) (.+)$/, '$1 vs $2')
    .replace(
      /^(?:distinguish|differentiate) (?:between )?(.+?) (?:from|and) (.+)$/,
      '$1 vs $2',
    )
    .replace(/\b(?:1st line|firstline)\b/g, 'first line')
    .replace(/\b(?:2nd line|secondline)\b/g, 'second line')
    .replace(/\b(?:3rd line|thirdline)\b/g, 'third line')
    .replace(
      /\b(?:bipolar (?:disorder (?:type )?|type )|bd |bp )(1|2|i|ii)\b/g,
      (_, n) => (n === '1' || n === 'i' ? 'bipolar i' : 'bipolar ii'),
    )
    .replace(
      /\bbipolar i (?:vs|versus|and) (?:2|ii)\b/g,
      'bipolar i vs bipolar ii',
    )
    .replace(
      /\bbipolar ii (?:vs|versus|and) (?:1|i)\b/g,
      'bipolar ii vs bipolar i',
    )
    .replace(/^or (?:vs|versus) rr$/, 'odds ratio vs relative risk')
    .replace(/^rr (?:vs|versus) or$/, 'relative risk vs odds ratio')
    .replace(/^an (?:vs|versus) /, 'anorexia nervosa vs ')
    .replace(/ (?:vs|versus) an$/, ' vs anorexia nervosa')
    .replace(/^how (?:do you |to |can you )?treat (.+)$/, '$1 treatment')
    .replace(/^how (?:is|are) (.+) treated$/, '$1 treatment');
}
export function contains(text: string, phrase: string) {
  return (' ' + text + ' ').includes(' ' + phrase + ' ');
}

// A number elsewhere on the page (an age, reference, lab value or day of
// treatment) must not combine with an unrelated unit to form a dose. Both
// ends of a range share its unit. Never infer intermediate doses.
export function quantityFilter(query: string) {
  const measure =
    /(?:^| )(\d+(?:\.\d+)?) (mg|mcg|ng|ml|kg|mmol|umol|nmol|meq|g|iu|mol)(?: (kg|ml|dl|l))?(?= |$)/g;
  const wanted = [...query.matchAll(measure)];
  if (!wanted.length) return undefined;
  const patterns = wanted.map(
    ([, number, unit, denominator]) =>
      new RegExp(
        '(?:^| )' +
          number.replace('.', '\\.') +
          '(?: (?:to|or|and) \\d+(?:\\.\\d+)?)? ' +
          unit +
          (denominator ? ' ' + denominator : '(?! (?:kg|ml|dl|l)\\b)') +
          '(?: |$)',
      ),
  );
  const qualifiers = tokens(query.replace(measure, ' '))
    .filter((w) => !/^\d|^(day|daily|dose|dosage|doses|dosing)$/.test(w))
    .map((w) => [w, ...expand(w)]);
  const fits = (part: string) => patterns.every((re) => re.test(part));
  return (s: string, context = '') => {
    // Keep adjacent medication ranges and sentences separate. A later
    // mention of a different agent does not inherit the preceding dose.
    const parts = s
      .replace(/(\d)\s*[-‐‑–—−]\s*(?=\d)/g, '$1 to ')
      .split(/(?:[.;]\s+|\n)/);
    for (const sentence of parts) {
      const normalized = normalize(sentence);
      if (!fits(normalized)) continue;
      if (!qualifiers.length) return true;
      const ranges = normalized.split(
        /(?<=\b(?:mg|mcg|ng|g|ml|iu)(?: day| daily| kg| ml| dl| l)?) (?:and |or )?(?=[a-z]{4,} \d)/,
      );
      if (
        ranges.some(
          (part) =>
            fits(part) &&
            qualifiers.every((terms) =>
              terms.some(
                (term) => contains(part, term) || contains(context, term),
              ),
            ),
        )
      )
        return true;
    }
    return false;
  };
}

// Keep narrow clinical populations available, while preferring general
// guidance for a broad treatment lookup. A named age group, quoted phrase
// or filter always takes precedence over this tie-breaker.
const specialContext =
  /\b(?:youth|child|childhood|children|teen\w*|pediatric\w*|adolescen\w*|infants?|preschool|kids?|elderly|geriatrics?|seniors?|late life|later life|older|perinatal|pregnan\w*|breastfeed\w*|lactation|postpartum|antenatal|preconception|neonatal)\b/;
const clinicalLookup =
  /\b(?:line|meds|medications?|drugs?|pharmacotherapy|ssris?|treatment|management|therapy|doses?|dosing|dosage|monitoring|diagnosis|criteria|workup|investigations)\b/;

// A section filter stays in reading order. Include nested headings, concept
// labels and their alternative names, even before the full index is ready.
const headings = new WeakMap<Section, Map<string, string[]>>();
function topicWords(data: Library, section: Section) {
  let topics = headings.get(section);
  if (!topics) {
    topics = new Map();
    for (const topic of section.topics) {
      const cards = data.decks
        .get(topic.id)!
        .map((key) => data.concepts.get(key)!);
      const text = normalize(
        [
          topic.title,
          shortcuts[topic.id],
          ...topic.groups.map((g) => g.title),
          ...cards.flatMap((c) => [c.label, shortcuts[c.id]]),
        ].join(' '),
      );
      topics.set(topic.id, [
        ...new Set([text, ...expand(text)].join(' ').split(' ')),
      ]);
    }
    headings.set(section, topics);
  }
  return topics;
}
function matchesPrefix(words: string[], terms: string[]) {
  return terms.every((term) =>
    words.some(
      (word) => word === term || (!/\d/.test(term) && word.startsWith(term)),
    ),
  );
}
export function matchingTopics(data: Library, section: Section, input: string) {
  const q = queryText(input);
  if (!q) return section.topics;
  const topics = topicWords(data, section);
  const terms = tokens(q);
  return section.topics.filter((t) => {
    const words = topics.get(t.id)!;
    return terms.length ? matchesPrefix(words, terms) : words.includes(q);
  });
}

// Chapter browsing needs only the small directory and the current section.
// Prefer a named article, then its headings, then narrower clinical terms.
export function matchingArticles(
  data: Library,
  section: Section,
  entries: WikiEntry[],
  input: string,
) {
  const q = queryText(input);
  if (!q) return entries;
  const topics = topicWords(data, section);
  const terms = tokens(q);
  if (!terms.length) terms.push(q);
  const ranked: WikiEntry[][] = [[], [], [], [], []];
  for (const a of entries) {
    const names = [a.title, ...a.aliases].map(normalize);
    if (names.includes(q)) {
      ranked[0].push(a);
      continue;
    }
    if (names[0].startsWith(q)) {
      ranked[1].push(a);
      continue;
    }
    const words = names.join(' ').split(' ');
    if (matchesPrefix(words, terms)) {
      ranked[2].push(a);
      continue;
    }
    for (const t of a.topics) words.push(...normalize(t.title).split(' '));
    if (matchesPrefix(words, terms)) {
      ranked[3].push(a);
      continue;
    }
    if (
      a.topics.some((t) =>
        matchesPrefix(words.concat(topics.get(t.id)!), terms),
      )
    )
      ranked[4].push(a);
  }
  return ranked.flat();
}

// Match the original spans so an accented name, a unit or a scale with
// punctuation can be highlighted without changing how it is written.
export type ExcerptPart = { text: string; marked: boolean };
export function excerpts(query: string) {
  const q = normalize(query);
  const parts = tokens(q);
  const phrases = [
    ...new Set([q, ...parts.filter((t) => t.length > 1), ...expand(q)]),
  ]
    .filter(Boolean)
    .map((text) => text.split(' '))
    .sort((a, b) => b.length - a.length);
  const prefix = parts.at(-1) ?? '';
  const words = new Map<string, string>();
  const fold = (s: string) => {
    if (!words.has(s)) words.set(s, normalize(s));
    return words.get(s)!;
  };
  return (text: string, limit = Infinity): ExcerptPart[] => {
    const units: { term: string; begin: number; end: number }[] = [];
    const found: { begin: number; end: number; score: number }[] = [];
    if (phrases.length) {
      for (const word of text.matchAll(
        /[\p{L}\p{N}]+(?:(?:[.*\-‐‑–’']|(?<=\d),(?=\d))[\p{L}\p{N}]+)*/gu,
      )) {
        const begin = word.index,
          end = word.index + word[0].length;
        for (const term of fold(word[0]).split(' ')) {
          const previous = units.at(-1);
          if (
            previous &&
            /^(form|gad|phq|pcl|hcr|dast|hamd|d|cyp|scid|5ht)$/.test(
              previous.term,
            ) &&
            /^\d/.test(term)
          ) {
            previous.term += term;
            previous.end = end;
          } else if (term) units.push({ term, begin, end });
        }
      }
      for (let i = 0; i < units.length; i++) {
        const { term, begin } = units[i];
        const phrase = phrases.find(
          (p) => p[0] === term && p.every((t, j) => units[i + j]?.term === t),
        );
        const partial =
          prefix.length >= 3 && !/\d/.test(prefix) && term.startsWith(prefix);
        if (!phrase && !partial) continue;
        const n = phrase?.length ?? 1;
        const end = units[i + n - 1].end;
        const prior = found.at(-1);
        if (!prior || prior.end <= begin)
          found.push({
            begin,
            end,
            score: (phrase?.join(' ') === q ? 500 : 0) + end - begin,
          });
        i += n - 1;
      }
    }
    const best = found.reduce((a, b) => (b.score > a.score ? b : a), {
      score: 0,
      begin: 0,
      end: 0,
    });
    const start =
      best.end <= limit * 0.85
        ? 0
        : Math.max(
            0,
            Math.min(text.length - limit, best.begin - Math.floor(limit / 3)),
          );
    const left = start ? text.lastIndexOf(' ', start) + 1 : 0;
    const boundary = Math.max(
      text.lastIndexOf(' ', left + limit),
      left + limit - 20,
    );
    const right =
      text.length <= left + limit ? text.length : Math.max(boundary, best.end);
    const result: ExcerptPart[] = [];
    let pos = left;
    if (left) result.push({ text: '…', marked: false });
    for (const m of found) {
      if (m.begin < pos || m.begin >= right) continue;
      if (m.begin > pos)
        result.push({ text: text.slice(pos, m.begin), marked: false });
      result.push({ text: text.slice(m.begin, m.end), marked: true });
      pos = m.end;
    }
    if (pos < right)
      result.push({ text: text.slice(pos, right), marked: false });
    if (Math.max(right, pos) < text.length)
      result.push({ text: '…', marked: false });
    return result;
  };
}

// Prioritize a single unambiguous spelling correction just as if the learner
// had typed that term. Numbers, receptor names and short abbreviations never
// participate. Preserve all candidates for ambiguous words in fuzzy search.
function spelling(word: string, vocabulary: ReadonlySet<string>) {
  if (vocabulary.has(word) || !/^[a-z]{5,32}$/.test(word)) return word;
  const choices = new Set<string>();
  function check(term: string) {
    if (vocabulary.has(term)) choices.add(term);
  }
  for (let i = 0; i <= word.length; i++) {
    if (choices.size > 1) return word;
    const before = word.slice(0, i);
    const after = word.slice(i + 1);
    if (i < word.length) check(before + after);
    if (i + 1 < word.length)
      check(before + word[i + 1] + word[i] + word.slice(i + 2));
    for (const c of 'abcdefghijklmnopqrstuvwxyz') {
      check(before + c + word.slice(i));
      if (i < word.length) check(before + c + after);
    }
  }
  return choices.size === 1 ? [...choices][0] : word;
}

export class SearchIndex {
  private terms = new Set<string>();
  private refCache = new Map<string, PublicationSet>();
  private options: Options<Doc> = {
    fields: [
      'heading',
      'body',
      'context',
      'source',
      'aliases',
      'tags',
      'publication',
    ],
    tokenize: (text, field) => {
      const result = tokens(text);
      if (field)
        for (const term of result) {
          this.terms.add(term);
          const instrument = term.match(
            /^(phq|gad|hcr|dast|pcl|scid|eat|bdi|hdrs|hamd|form|icd)\d/,
          );
          if (instrument) result.push(instrument[1]);
        }
      return result;
    },
    searchOptions: {
      boost: {
        heading: 5,
        context: 1.4,
        source: 1.2,
        tags: 3.8,
        aliases: 0.72,
        publication: 0.3,
      },
      combineWith: 'AND',
    },
  };
  engine = new MiniSearch<Doc>(this.options);
  rows = new Map<string, Row>();
  sourceIds = new Set<string>();
  add(data: Library, id: string, indexText = true) {
    const item = data.items.get(id)!;
    const heading = 'label' in item ? item.label : item.title;
    const body =
      'label' in item
        ? [
            item.question,
            item.answer,
            item.detail,
            item.comparison
              ? 'Source comparison ' +
                item.comparison.map(([_, text]) => text).join(' ')
              : '',
          ]
            .join(' ')
            .trim()
        : '';
    const [section, topic, concept] = id.split('/');
    const parent = concept
      ? (data.items.get(section + '/' + topic) as Topic)
      : undefined;
    const group = parent?.groups.find((g) => g.cards.some((c) => c.id === id));
    const context = [
      topic ? (data.items.get(section) as Section).title : null,
      parent?.title,
      group?.title,
    ]
      .filter(Boolean)
      .join(' · ');
    const raw = 'refs' in item ? allReferences(item) : '';
    let references = this.refCache.get(raw);
    if (!references) {
      references = new PublicationSet(raw);
      for (const id of references.ids) this.sourceIds.add(id);
      this.refCache.set(raw, references);
    }
    const sections = [
      section,
      ...(data.alsoIn.get(id) ?? []).map((t) => t.split('/')[0]),
    ];
    const row = new Row(id, heading, body, context, sections, references);
    this.rows.set(id, row);
    if ('label' in item) row.card = item;
    if (!indexText) return;
    this.engine.add({
      id,
      heading: row.name,
      body: row.normalizedBody,
      context: row.normalizedContext,
      tags: row.tags.join(' '),
      publication: references.publication,
      source:
        row.locator +
        ' ' +
        ('pages' in item
          ? (item.pages?.map((p) => 'page' + p).join(' ') ?? '')
          : ''),
      aliases: expand(row.normalizedBody + ' ' + row.normalizedContext).join(
        ' ',
      ),
    });
  }
  static async restore(
    data: Library,
    snapshot: AsPlainObject,
    onPage = typeof document !== 'undefined',
  ) {
    if (snapshot.documentCount !== data.items.size)
      throw new Error('Stale search catalogue');
    const index = new SearchIndex();
    index.terms = new Set(snapshot.index.map(([term]) => term));
    if (onPage) {
      // In browsers without workers, yield to keystrokes and painting.
      index.engine = await MiniSearch.loadJSAsync<Doc>(snapshot, index.options);
      await index.collect(data, false);
    } else {
      // Give a queued navigation query a turn after decompression. The
      // dedicated worker can then hydrate the index without a timer for
      // every batch of postings or interrupting the main page.
      await new Promise((resolve) => setTimeout(resolve, 0));
      index.engine = MiniSearch.loadJS<Doc>(snapshot, index.options);
      for (const key of data.items.keys()) index.add(data, key, false);
    }
    return index;
  }
  async collect(data: Library, indexText = true) {
    let start = performance.now();
    for (const key of data.items.keys()) {
      this.add(data, key, indexText);
      if (performance.now() - start > 9) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        start = performance.now();
      }
    }
  }
  find(
    input: string,
    section = '',
    source = '',
    collection?: ReadonlySet<string>,
  ) {
    return this.lookup(input, section, source, collection).ids;
  }
  lookup(
    input: string,
    section = '',
    source = '',
    collection?: ReadonlySet<string>,
  ) {
    let q = queryText(input);
    const quantity = quantityFilter(q);
    let highlight = input;
    const phrases = Array.from(input.matchAll(/["“]([^"”]+)["”]/g), (m) =>
      normalize(m[1]),
    );
    const filter = (id: string) => {
      if (collection && !collection.has(id)) return false;
      const row = this.rows.get(id)!;
      if (quantity) {
        const card = row.card;
        if (!card) return false;
        const text = card.question + ' ' + card.answer + ' ' + card.detail;
        if (
          !quantity(text, row.name) &&
          !card.comparison?.some(([, fact]) => quantity(fact, row.name))
        )
          return false;
      }
      return (
        (!section || row.sections.includes(section)) &&
        (!source || row.refs.includes(source)) &&
        phrases.every((p) => contains(row.text, p))
      );
    };
    if (!q)
      return {
        ids: input.trim() ? [] : [...this.rows.keys()].filter(filter),
        highlight,
        preferred: 0,
      };
    let words = [...new Set(tokens(q))];
    if (q.length < 2 || !words.length)
      return { ids: [], highlight, preferred: 0 };
    // Most differentials are written as two names or a clinical question.
    // Requiring the literal "vs" in an answer hides those comparisons.
    const criteria =
      !phrases.length && words.length > 2
        ? words.filter((w) => w !== 'vs' && w !== 'versus')
        : words;
    const query = criteria.join(' ');
    const opts = {
      filter: (r: { id: string }) => filter(r.id),
      prefix: (word: string, index: number, terms: string[]) =>
        word.length >= 3 &&
        index === terms.length - 1 &&
        !/\d/.test(word) &&
        !phrases.length,
    };
    // A recognized clinical expression can include a word absent from this
    // index, especially while only the navigation catalogue is available.
    // Preserve that intent instead of spell-correcting the expression away.
    const originalIntent =
      !phrases.length && words.length > 1 ? matchingIntents(words) : undefined;
    let found = this.engine.search(query, opts);
    if (
      !found.length &&
      q.length === 2 &&
      !phrases.length &&
      !/^\d+$/.test(q)
    ) {
      found = this.engine.search(query, { filter: opts.filter, prefix: true });
    }
    if (!found.length && !phrases.length && !originalIntent) {
      const edits = new Map(criteria.map((w) => [w, spelling(w, this.terms)]));
      const fixed = criteria.map((w) => edits.get(w)!).join(' ');
      if (fixed !== query) {
        found = this.engine.search(fixed, opts);
        q = q
          .split(' ')
          .map((w) => edits.get(w) ?? w)
          .join(' ');
        highlight = q;
        words = [...new Set(tokens(q))];
      }
      if (!found.length)
        found = this.engine.search(fixed, {
          ...opts,
          fuzzy: (t) => (t.length >= 5 && !/\d/.test(t) ? 0.2 : false),
          maxFuzzy: 2,
        });
    }
    const intent =
      originalIntent ?? (words.length > 1 ? matchingIntents(words) : undefined);
    const general =
      words.length > 1 &&
      !collection &&
      !source &&
      !section &&
      !phrases.length &&
      clinicalLookup.test(q) &&
      !specialContext.test(q);
    const single =
      !q.includes(' ') &&
      !/^(?:page\d+|phq|gad|hcr|dast|pcl|scid|eat|bdi|hdrs|hamd|form|icd)$/.test(
        q,
      );
    const ranked = found.map((r) => {
      const row = this.rows.get(r.id)!;
      const nav = r.id.split('/').length < 3;
      const direct = row.name === q || row.tags.includes(q);
      const leading = row.name.startsWith(q + ' ');
      const matched = Array.isArray(r.match[q]) ? r.match[q] : undefined;
      // Single exact words already carry their matching fields. Only scan
      // the longer strings for multi-word matches or special instrument stems.
      const phrase = contains(row.name, q)
        ? 4
        : single
          ? matched?.includes('source')
            ? 2.7
            : matched?.some(
                  (f) => f === 'body' || f === 'context' || f === 'publication',
                )
              ? 1.5
              : 1
          : contains(row.locator, q)
            ? 2.7
            : contains(row.text, q)
              ? 1.5
              : 1;
      const targeted =
        shortcuts[r.id] &&
        row.tags.includes(q) &&
        shortcuts[r.id].split('|').some((t) => normalize(t) === q);
      const exact = targeted
        ? 5
        : intent?.has(r.id)
          ? 4.5
          : direct
            ? nav
              ? 4
              : 2
            : leading && nav
              ? 3
              : 0;
      const specific =
        general &&
        !exact &&
        (specialContext.test(row.normalizedContext) ||
          specialContext.test(row.name));
      const score =
        r.score *
        phrase *
        (nav ? 1.75 : 1) *
        (row.name === q ? 3 : 1) *
        (specific ? 0.48 : 1);
      return { id: r.id, score, exact };
    });
    // An approved alias may be phrased with an inflection absent from the
    // text index. Its destination must still pass every active filter.
    if (intent && !phrases.length) {
      for (const id of intent) {
        if (
          this.rows.has(id) &&
          filter(id) &&
          !ranked.some((hit) => hit.id === id)
        )
          ranked.push({ id, score: 0, exact: 4.5 });
      }
    }
    ranked.sort((a, b) => b.exact - a.exact || b.score - a.score);
    // Keep the explicit clinical shortcuts ahead of incidental keyword
    // matches when the Wiki groups these results into articles.
    let preferred = 0;
    while (ranked[preferred]?.exact >= 4.5) preferred++;
    return {
      ids: ranked.map((x) => x.id),
      highlight,
      preferred,
    };
  }
}
// Navigation is available as soon as the modal opens. Full text, citations
// and comparison tables are indexed in small chunks without blocking typing.
const navigation = new WeakMap<Library, SearchIndex>();
export function navigationSearch(data: Library) {
  let index = navigation.get(data);
  if (!index) {
    index = new SearchIndex();
    for (const section of data.sections) {
      index.add(data, section.id);
      for (const topic of section.topics) index.add(data, topic.id);
    }
    // Include key concepts such as doses, scales and uncommon diagnoses
    // from the very first keystroke, before full-text indexing finishes.
    for (const id of Object.keys(shortcuts)) {
      if (data.concepts.has(id)) index.add(data, id);
    }
    navigation.set(data, index);
  }
  return index;
}
const cache = new WeakMap<Library, Promise<SearchIndex>>();
const ready = new WeakMap<Library, SearchIndex>();
export function currentSearch(data: Library) {
  return ready.get(data);
}
async function prepared(data: Library, version: string) {
  if (!version || typeof DecompressionStream === 'undefined') return;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch('/curriculum-index.bin?v=' + version, {
      signal: controller.signal,
    });
    if (!response.ok || !response.body) return;
    const stream = response.body.pipeThrough(new DecompressionStream('gzip'));
    const snapshot = (await new Response(stream).json()) as {
      version: string;
      engine: AsPlainObject;
    };
    if (snapshot.version === version)
      return await SearchIndex.restore(data, snapshot.engine);
  } catch {
    // Out-of-date caches, missing assets, and browsers lacking gzip streams
    // can still search the complete curriculum from the loaded notes.
  } finally {
    clearTimeout(timeout);
  }
}
export function loadSearch(data: Library, version = '') {
  let current = cache.get(data);
  if (!current) {
    current = (async () => {
      const restored = await prepared(data, version);
      const index = restored ?? new SearchIndex();
      if (!restored) await index.collect(data);
      ready.set(data, index);
      navigation.delete(data);
      return index;
    })();
    cache.set(data, current);
  }
  return current;
}
