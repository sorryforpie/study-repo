import { attributions, secondary } from './attribution.ts';
import { clinical } from './refs-clinical.ts';
import { trials } from './refs-trials.ts';
import { extra as mood } from './refs-mood.ts';
import { extra as geri } from './refs-geri.ts';
import { extra as anx } from './refs-anx.ts';
export type Source = {
  short: string;
  title: string;
  group: string;
  url?: string;
  note?: string;
};
export const sources: Record<string, Source> = {
  ...mood,
  ...geri,
  ...anx,
  ...clinical,
  ...trials,
  ...secondary,
  mdd: {
    short: 'CANMAT 2023',
    title: 'Management of major depressive disorder in adults',
    group: 'Canadian guidance',
    url: 'https://pubmed.ncbi.nlm.nih.gov/38711351/',
    note: '2023 update published in 2024.',
  },
  bip: {
    short: 'CANMAT / ISBD 2018',
    title: 'Management of patients with bipolar disorder',
    group: 'Canadian guidance',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5947163/',
  },
  anx: {
    short: 'Katzman 2014',
    title: 'Anxiety, posttraumatic stress and obsessive-compulsive disorders',
    group: 'Canadian guidance',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4120194/',
  },
  bpd: {
    short: 'CMAJ 2012',
    title: 'Biskin & Paris · Management of borderline personality disorder',
    group: 'Canadian guidance',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3503902/',
  },
  dsm4: {
    short: 'DSM-IV-TR',
    title:
      'Diagnostic and Statistical Manual of Mental Disorders, fourth edition, text revision',
    group: 'Diagnostic reference',
    note: 'Historical classification. Compare with DSM-5-TR for current diagnostic concepts.',
  },
  dsm: {
    short: 'DSM-5-TR',
    title:
      'Diagnostic and Statistical Manual of Mental Disorders, fifth edition, text revision',
    group: 'Diagnostic reference',
    note: 'Diagnostic concepts are paraphrased. Earlier DSM-5 criteria are identified separately.',
  },
  nice: {
    short: 'NICE 2012',
    title: 'CG142 · Autism in adults',
    group: 'Supplied international guidance',
    url: 'https://www.nice.org.uk/guidance/cg142',
    note: 'The linked live guideline may differ from the supplied 2012 version.',
  },
  apa06: {
    short: 'APA 2006',
    title: 'Treatment of patients with eating disorders · third edition',
    group: 'Supplied international guidance',
    note: 'Historical guideline. Diagnostic conventions and practice have changed.',
  },
  apa12: {
    short: 'APA 2012',
    title: 'Guideline Watch · Eating disorders',
    group: 'Supplied international guidance',
    note: 'An update to the 2006 guideline.',
  },
};
// Keep editorial provenance separate from public citations. An uncredited
// educational point remains readable and searchable without a source badge.
const uncredited = new Set(['notes', 'facts', 'osce', 'image-ger']);
// Suppress a duplicate summary only in a row with the same underlying work.
// A summary on its own retains a separate ID, source detail and search facet.
const sameEdition: Record<string, readonly string[]> = {
  'cited-43': ['anx'],
  'cited-81': ['bip'],
  'cited-825': ['leucht13'],
  'cited-127': [
    'mddburden16',
    'mddtherapy16',
    'mddpharm16',
    'mddstim16',
    'mddcam16',
    'special16',
  ],
  'cited-213': [
    'schiz17',
    'schizrisk17',
    'schizassess17',
    'schizphysical17',
    'schizcare17',
    'schizmed17',
    'schizsocial17',
    'schizsud17',
    'schizchild17',
    'schizyouth17',
  ],
  'cited-320': ['cpsid18'],
  'cited-387': ['apa06'],
  'cited-448': ['ccsmhsuicide'],
  'cited-457': ['ccsmhdel06', 'ccsmhdelirium'],
  'cited-476': ['apnnt18'],
  'cited-477': ['apstop18'],
  'cited-lower-risk': ['lrcug17'],
  'cited-812': ['hc18'],
  'cited-754': ['cpaquality'],
  'cited-cpa-religion': ['cpareligion14'],
  'cited-755': ['lgbt14'],
  'cited-766': ['cpaplac'],
  'cited-767': ['cpaconsent'],
  'cited-776': ['cpasud15practice', 'cpasud15training'],
  'cited-cpa-emergency': ['cpaed15'],
  'cited-779': ['cpamedia'],
  'cited-cpa-cannabis': ['cpa17can'],
  'cited-cpa-indirect': ['cpaindirect15'],
};
export function publicationRefs(raw: string, cardId = '') {
  const visible = new Set<string>();
  const direct = new Set<string>();
  const summaries = new Set<string>();
  const locators: string[] = [];
  for (const part of raw.split(/\s+\+\s+/)) {
    const ref = part.trim();
    const [key, ...rest] = ref.split(/\s+/);
    if (!key || uncredited.has(key)) continue;
    const locator = rest.join(' ');
    if (key === 'master') {
      locators.push(locator);
    } else if (key === 'image-anx' || key === 'image-bip') {
      // Only the actual published table, never annotations or a custom chart.
      if (/^Table \d+$/.test(locator)) {
        const id = key === 'image-anx' ? 'anx' : 'bip';
        direct.add(id);
        visible.add(id + ' ' + locator);
      }
    } else if (key.startsWith('cited-')) {
      // A public row may already be resolved, including a comparison row.
      summaries.add(ref);
    } else {
      direct.add(key);
      visible.add(ref);
    }
  }
  for (const locator of locators) {
    const ids = attributions(locator, cardId);
    const table =
      ids.length === 1
        ? locator.match(/\b((?:Tables?|Figure) [0-9IVX]+[\d.,IVX– -]*)$/)?.[1]
        : '';
    for (const id of ids) {
      if (sameEdition[id]?.some((work) => direct.has(work))) continue;
      summaries.add(id + ' Summary' + (table ? ' · ' + table : ''));
    }
  }
  // Prefer the precise table or figure when the same list also names the
  // work generically. Do not collapse distinct comparison rows.
  for (const ref of summaries) {
    const detail = ref.indexOf(' · ');
    if (detail > 0) summaries.delete(ref.slice(0, detail));
  }
  return [...visible, ...summaries].join(' + ');
}
export function references(raw: string, cardId = '') {
  return publicationRefs(raw, cardId)
    .split(' + ')
    .filter(Boolean)
    .map((ref) => {
      const [id, ...rest] = ref.split(/\s+/);
      return { id, source: sources[id], locator: rest.join(' ') };
    });
}
