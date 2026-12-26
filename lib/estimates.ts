// Point estimate, lower limit, upper limit. Outcomes for a single treatment
// stay together when the forest plot changes endpoint or display order.
export type Estimate = readonly [number, number, number];
type Drug = readonly [name: string, response: Estimate, dropout: Estimate];

// Cipriani et al., Lancet 2018, Figure 3A and 3B. These are network
// odds ratios vs placebo. The two panels use opposite directions of benefit.
export const drugEstimates: Drug[] = [
  ['Agomelatine', [1.65, 1.44, 1.88], [0.84, 0.72, 0.97]],
  ['Amitriptyline', [2.13, 1.89, 2.41], [0.95, 0.83, 1.08]],
  ['Bupropion', [1.58, 1.35, 1.86], [0.96, 0.81, 1.14]],
  ['Citalopram', [1.52, 1.33, 1.74], [0.94, 0.8, 1.09]],
  ['Clomipramine', [1.49, 1.21, 1.85], [1.3, 1.01, 1.68]],
  ['Desvenlafaxine', [1.49, 1.24, 1.79], [1.08, 0.88, 1.33]],
  ['Duloxetine', [1.85, 1.66, 2.07], [1.09, 0.96, 1.23]],
  ['Escitalopram', [1.68, 1.5, 1.87], [0.9, 0.8, 1.02]],
  ['Fluoxetine', [1.52, 1.4, 1.66], [0.88, 0.8, 0.96]],
  ['Fluvoxamine', [1.69, 1.41, 2.02], [1.1, 0.91, 1.33]],
  ['Levomilnacipran', [1.59, 1.24, 2.05], [1.19, 0.93, 1.53]],
  ['Milnacipran', [1.74, 1.37, 2.23], [0.95, 0.73, 1.26]],
  ['Mirtazapine', [1.89, 1.64, 2.2], [0.99, 0.85, 1.15]],
  ['Nefazodone', [1.67, 1.32, 2.12], [0.93, 0.72, 1.19]],
  ['Paroxetine', [1.75, 1.61, 1.9], [0.95, 0.87, 1.03]],
  ['Reboxetine', [1.37, 1.16, 1.63], [1.16, 0.96, 1.4]],
  ['Sertraline', [1.67, 1.49, 1.87], [0.96, 0.85, 1.08]],
  ['Trazodone', [1.51, 1.25, 1.83], [1.15, 0.93, 1.42]],
  ['Venlafaxine', [1.78, 1.61, 1.96], [1.04, 0.93, 1.15]],
  ['Vilazodone', [1.6, 1.28, 2.0], [1.14, 0.88, 1.47]],
  ['Vortioxetine', [1.66, 1.45, 1.92], [1.01, 0.86, 1.19]],
];
export function antidepressants(dropout: boolean, all: boolean) {
  // The five highlighted in the text cover both extremes of response
  // plus the three drugs with dropout intervals excluding one.
  const focus = [
    'Amitriptyline',
    'Reboxetine',
    'Agomelatine',
    'Fluoxetine',
    'Clomipramine',
  ];
  return drugEstimates
    .filter(([name]) => all || focus.includes(name))
    .map(([name, response, discontinuation]) => ({
      name,
      interval: dropout ? discontinuation : response,
    }))
    .sort((a, b) => (a.interval[0] - b.interval[0]) * (dropout ? 1 : -1));
}

// CUtLASS 1 Tables 4 and 5, CUtLASS 2 Table 6. Each row has a different
// comparator. Report the intention-to-treat estimates without pooling them.
export const classComparisons = [
  {
    name: 'CUtLASS 1',
    contrast: 'Nonclozapine SGA minus FGA',
    quality: [-1.7, -4.5, 1.1],
    symptoms: [2.3, -0.6, 5.2],
  },
  {
    name: 'CUtLASS 2',
    contrast: 'Clozapine minus other SGA',
    quality: [3.63, -0.46, 7.71],
    symptoms: [-4.93, -8.82, -1.05],
  },
] as const;

// Preserve numerical order on both axes. An odds ratio is symmetric on
// a log scale around 1. A score difference is linear around zero.
export function forestScale(ratio: boolean) {
  const ticks = ratio ? [0.5, 1, 1.5, 2, 2.5] : [-10, -5, 0, 5, 10];
  const transform = ratio ? Math.log : (x: number) => x;
  const min = transform(ticks[0]);
  const span = transform(ticks.at(-1)!) - min;
  const position = (value: number) => (100 * (transform(value) - min)) / span;
  return { ticks, position, neutral: ratio ? 1 : 0 };
}
