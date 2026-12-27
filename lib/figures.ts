// In the Wiki, keep the illustration next to the text it explains, even
// when the rest of the article covers a different trial or condition.
export const illustrateAfter: Record<string, string> = {
  'ect/placement': 'switch',
  'geriatrics/cognitive-testing': 'mini',
  'neuroscience/basal': 'da',
  'neuroscience/memory': 'papez',
  'psychosis/schizoaffective': 'review',
  'psychotherapy/brief': 'conflict',
  'psychotherapy/restructuring': 'outcome',
  'research/diagnosis': 'npv',
  'sleep/architecture': 'halves',
  'studies/ace': 'attempt',
  'studies/catie': 'hospitalization',
  'studies/cipriani': 'withdrawal',
  'studies/cutlass': 'retention',
  'studies/star-d': 'followup',
  'studies/step-bd': 'recovery',
  'studies/tads': 'events',
  'studies/youth': 'camels',
  'substances/withdrawal': 'context',
};

// An illustrative night, anchored to the teaching proportions in
// sleep/architecture. The individual transitions are not patient data.
export const sleepStages = [
  {
    key: 'awake',
    label: 'Wake',
    title: 'Wakefulness',
    detail:
      'Sleep latency starts at lights out. Sleep begins about 10 minutes later here. The two brief awakenings are excluded from total sleep time.',
  },
  {
    key: 'rem',
    label: 'REM',
    title: 'REM sleep',
    detail:
      'The first REM period starts about 90 minutes after sleep onset. Later periods lengthen. Rapid eye movements accompany mixed-frequency brain activity and skeletal muscle atonia.',
  },
  {
    key: 'n1',
    label: 'N1',
    title: 'Drowsiness',
    detail:
      'Slow rolling eye movements and theta activity mark the transition from wakefulness. A hypnic jerk can occur as sleep begins.',
  },
  {
    key: 'n2',
    label: 'N2',
    title: 'Light sleep',
    detail:
      'Spindles and K-complexes distinguish the most common stage. In an early cycle, N2 occurs both on the way into deep sleep and again before REM.',
  },
  {
    key: 'n3',
    label: 'N3',
    title: 'Slow-wave sleep',
    detail:
      'High-amplitude delta waves predominate and waking takes a stronger stimulus. Most deep sleep occurs early in the night, when disorders of arousal are more likely.',
  },
] as const;
type SleepStage = (typeof sleepStages)[number]['key'];
const periods: [SleepStage, number][] = [
  ['awake', 10],
  ['n1', 8],
  ['n2', 24],
  ['n3', 45],
  ['n2', 13],
  ['rem', 10],
  ['n2', 22],
  ['n3', 32],
  ['n2', 20],
  ['rem', 16],
  ['awake', 5],
  ['n1', 7],
  ['n2', 29],
  ['n3', 15],
  ['n2', 18],
  ['rem', 21],
  ['n2', 60],
  ['rem', 30],
  ['awake', 5],
  ['n1', 8],
  ['n2', 44],
  ['rem', 38],
];
export function sleepMinutes(key?: SleepStage) {
  return periods.reduce(
    (n, [k, duration]) =>
      n + ((key ? k === key : k !== 'awake') ? duration : 0),
    0,
  );
}
export function hypnogram() {
  let minute = 0;
  return periods.map(([key, length]) => {
    const start = minute;
    minute += length;
    const row = sleepStages.findIndex((stage) => stage.key === key);
    return { key, start, end: minute, y: 22 + 44 * row };
  });
}

// These relative positions are schematic. Only the clinical timing rules
// described in the text are diagnostic thresholds.
export const psychosisTiming = [
  {
    label: 'Schizoaffective',
    mood: [0, 64],
    psychosis: [8, 96],
    heading: 'Schizoaffective disorder',
    detail:
      'A major mood episode overlaps schizophrenia Criterion A. Major episodes occupy most of the active and residual illness. Delusions or hallucinations also persist for at least two weeks outside a major mood episode.',
    key: 'independent',
  },
  {
    label: 'Mood disorder',
    mood: [0, 94],
    psychosis: [12, 74],
    heading: 'Mood disorder with psychotic features',
    detail:
      'Psychosis occurs only during a major mood episode. It can begin after the mood episode starts or end before it resolves.',
    key: 'independent',
  },
  {
    label: 'Schizophrenia',
    mood: [22, 48],
    psychosis: [0, 90],
    heading: 'Schizophrenia',
    detail:
      'If major mood episodes overlap active psychosis, they occupy a minority of the active and residual illness. The other schizophrenia criteria must also be met.',
    key: 'majority',
  },
] as const;

// Every data series points back to a reviewed concept. The tests check
// each percentage against that card and verify all the topic links.
type Chart = {
  title: string;
  series: {
    key: string;
    label: string;
    measure: string;
    values: [string, number][];
    note: string;
  }[];
};
export const charts: Record<string, Chart> = {
  'studies/ace': {
    title: 'ACE · Original 1998 analysis',
    series: [
      {
        key: 'gradient',
        label: 'Depressed mood',
        measure: 'At least two weeks of depressed mood in the past year',
        values: [
          ['No ACEs', 14.2],
          ['One', 21.4],
          ['Two', 31.5],
          ['Three', 36.2],
          ['Four or more', 50.7],
        ],
        note: 'Age-adjusted prevalence by number of exposure categories. Depressed mood alone does not establish major depressive disorder.',
      },
      {
        key: 'lifetime',
        label: 'Suicide attempt',
        measure: 'Ever attempted suicide',
        values: [
          ['No ACEs', 1.2],
          ['One', 2.4],
          ['Two', 4.3],
          ['Three', 9.5],
          ['Four or more', 18.3],
        ],
        note: 'Age-adjusted prevalence by exposure count. The adjusted odds ratio of 12.2 for four or more versus none also accounts for gender, race and education.',
      },
    ],
  },
  'studies/catie': {
    title: 'CATIE · Phase 1',
    series: [
      {
        key: 'attrition',
        label: 'Discontinuation',
        measure: 'Stopped study medication before 18 months',
        values: [
          ['Olanzapine', 64],
          ['Risperidone', 74],
          ['Perphenazine', 75],
          ['Ziprasidone', 79],
          ['Quetiapine', 82],
        ],
        note: '74% of 1,432 participants who took at least one dose stopped treatment for any reason.',
      },
    ],
  },
  'studies/star-d': {
    title: 'STAR*D · Remission',
    series: [
      {
        key: 'sequence',
        label: 'Four steps',
        measure: 'QIDS-SR remission at each treatment step',
        values: [
          ['Step 1', 36.8],
          ['Step 2', 30.6],
          ['Step 3', 13.7],
          ['Step 4', 13.0],
        ],
        note: 'Each denominator includes participants who reached that step. The percentages are not cumulative.',
      },
      {
        key: 'switch',
        label: 'Level 2 · QIDS-SR',
        measure: 'Self-reported remission after switching',
        values: [
          ['Bupropion SR', 25.5],
          ['Sertraline', 26.6],
          ['Venlafaxine XR', 25],
        ],
        note: '727 participants. No clear advantage for switching antidepressant class.',
      },
      {
        key: 'switch',
        label: 'Level 2 · HAM-D',
        measure: 'Clinician-rated remission after switching',
        values: [
          ['Bupropion SR', 21.3],
          ['Sertraline', 17.6],
          ['Venlafaxine XR', 24.8],
        ],
        note: 'The same switching trial used a second measure of remission. Tolerability was similar across groups.',
      },
    ],
  },
  'studies/step-bd': {
    title: 'STEP-BD · Bipolar depression',
    series: [
      {
        key: 'outcome',
        label: 'Medication',
        measure: 'Durable recovery with mood stabilization',
        values: [
          ['Antidepressant', 23.5],
          ['Placebo', 27.3],
        ],
        note: 'The adjunctive antidepressant trial found no significant difference in recovery (p = 0.40).',
      },
      {
        key: 'recovery',
        label: 'Psychotherapy',
        measure: 'Recovery at one year in the psychotherapy trial',
        values: [
          ['Intensive therapy', 64.4],
          ['Collaborative care', 51.5],
        ],
        note: '105 of 163 participants recovered with intensive psychotherapy and 67 of 130 with collaborative care.',
      },
    ],
  },
  'studies/tads': {
    title: 'TADS · Adolescent depression',
    series: [
      {
        key: 'responses',
        label: 'Week 12',
        measure: 'Acute CGI response · 439 randomized',
        values: [
          ['Fluoxetine + CBT', 71],
          ['Fluoxetine', 60.6],
          ['CBT', 43.2],
          ['Placebo', 34.8],
        ],
        note: 'Both fluoxetine arms outperformed CBT alone and placebo on CGI response.',
      },
      {
        key: 'catchup',
        label: 'Week 18',
        measure: 'Response in the 327-person active-treatment cohort',
        values: [
          ['Fluoxetine + CBT', 85],
          ['Fluoxetine', 69],
          ['CBT', 65],
        ],
        note: 'The extension included three active arms. Their week 12 response rates were 73%, 62% and 48%, respectively.',
      },
      {
        key: 'catchup',
        label: 'Week 36',
        measure: 'Response in the 327-person active-treatment cohort',
        values: [
          ['Fluoxetine + CBT', 86],
          ['Fluoxetine', 81],
          ['CBT', 81],
        ],
        note: 'Response rates converged by 36 weeks. The extension excluded the original placebo group.',
      },
    ],
  },
  'studies/youth': {
    title: 'CAMS · Childhood anxiety',
    series: [
      {
        key: 'cams',
        label: 'Response',
        measure: 'CGI-I score of 1 or 2 at 12 weeks',
        values: [
          ['Sertraline + CBT', 80.7],
          ['CBT', 59.7],
          ['Sertraline', 54.9],
          ['Placebo', 23.7],
        ],
        note: '488 participants aged 7–17 with separation anxiety, social anxiety or generalized anxiety disorder.',
      },
      {
        key: 'remission',
        label: 'Diagnostic remission',
        measure: 'Loss of all targeted anxiety diagnoses at 12 weeks',
        values: [
          ['Sertraline + CBT', 68.3],
          ['CBT', 46.2],
          ['Sertraline', 45.9],
          ['Placebo', 23.7],
        ],
        note: 'Loss of diagnosis was less frequent than global response in each active arm.',
      },
      {
        key: 'remission',
        label: 'CGI-S',
        measure: 'CGI-S score of 1 or 2 at 12 weeks',
        values: [
          ['Sertraline + CBT', 64.9],
          ['CBT', 35.9],
          ['Sertraline', 46.3],
          ['Placebo', 27.1],
        ],
        note: 'Severity scores and diagnostic status define remission differently.',
      },
    ],
  },
};

export const measures = [
  { key: 'sensitivity', name: 'Sensitivity', numerator: 'TP', other: 'FN' },
  { key: 'specificity', name: 'Specificity', numerator: 'TN', other: 'FP' },
  { key: 'ppv', name: 'PPV', numerator: 'TP', other: 'FP' },
  { key: 'npv', name: 'NPV', numerator: 'TN', other: 'FN' },
];
export const thoughtColumns = [
  ['situation', 'Situation'],
  ['emotion', 'Emotions'],
  ['meaning', 'Hot thought'],
  ['evidence', 'Evidence for'],
  ['evidence', 'Evidence against'],
  ['balanced', 'Balanced thought'],
  ['outcome', 'Outcome'],
];
export const circuit = [
  ['formation', 'Hippocampus', 'Fornix'],
  ['tract', 'Mammillary bodies', 'Mammillothalamic tract'],
  ['papez', 'Anterior thalamus', ''],
  ['papez', 'Cingulate gyrus', 'Cingulum'],
  ['entorhinal', 'Entorhinal cortex', 'Perforant pathway'],
];

// Schematic top view, nose forward, anatomical right on the right of the page.
// Protocol ranks and threshold multiples refer to the final depression update.
export const placements = [
  {
    key: 'rul',
    name: 'Right unilateral',
    points: [
      [218, 92],
      [157, 121],
    ],
    multiple: 6,
    summary: 'Right temporal and just right of the vertex.',
    protocols: [
      ['Brief pulse', 'First line', 'first'],
      ['Ultrabrief', 'First line', 'first'],
    ],
  },
  {
    key: 'bf',
    name: 'Bifrontal',
    points: [
      [77, 44],
      [183, 44],
    ],
    multiple: 1.5,
    summary: 'Both frontal regions, above the lateral canthi.',
    protocols: [
      ['Brief pulse', 'First line', 'first'],
      ['Ultrabrief', 'Second line', 'second'],
    ],
  },
  {
    key: 'bt',
    name: 'Bitemporal',
    points: [
      [42, 92],
      [218, 92],
    ],
    multiple: 1.5,
    summary:
      'Both temporal regions, above the midpoints of the lateral canthus–tragus lines.',
    protocols: [['Brief pulse', 'Second line', 'second']],
  },
] as const;

export const withdrawalPeriods = [
  { name: 'Usual onset', from: 6, to: 24, key: 'timing' },
  { name: 'Symptom peak', from: 24, to: 48, key: 'timing' },
  { name: 'Seizures', from: 6, to: 48, key: 'seizures' },
] as const;
