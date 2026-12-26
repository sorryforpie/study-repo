// Each table row links to one existing card, including its comparison and
// source locators. Distinguish treatment ranges from product-specific limits.
type DoseRow = [
  name: string,
  chart: string,
  product: string,
  labelId: string,
  cardId: string,
];
export type DoseGuide = {
  title: string;
  guideline: string;
  comparison?: string;
  reference: string;
  views: { name: string; rows: DoseRow[]; note: string; reference?: string }[];
};

export const doses: Record<string, DoseGuide> = {
  'ocd/medication': {
    title: 'Daily treatment ranges for adult OCD',
    guideline: 'ocd25',
    comparison: 'Katzman 2014',
    reference: 'ocd25 Table 3c + anxdose OCD',
    views: [
      {
        name: 'SSRIs',
        reference:
          'ocd25 Table 3c + anxdose OCD + prozac24 pp. 4, 7 + celexa25 §4 + cipralex23 §4',
        rows: [
          [
            'Citalopram',
            '20–40 mg',
            '20–40 mg',
            'anxdose',
            'ocd/medication/consistent',
          ],
          [
            'Escitalopram',
            '10–20 mg',
            '10–20 mg',
            'anxdose',
            'ocd/medication/consistent',
          ],
          [
            'Fluoxetine',
            '20–80 mg',
            '20–80 mg',
            'anxdose',
            'ocd/medication/consistent',
          ],
          [
            'Fluvoxamine',
            '200–300 mg',
            '50–300 mg',
            'anxdose',
            'ocd/medication/fluvoxamine',
          ],
          [
            'Paroxetine',
            '40–60 mg',
            '20–60 mg',
            'anxdose',
            'ocd/medication/paroxetine',
          ],
          [
            'Sertraline',
            '100–200 mg',
            '50–200 mg',
            'anxdose',
            'ocd/medication/sertraline',
          ],
        ],
        note: 'CANMAT/ICOCS Table 3c covers nonresistant OCD. Starting doses can be lower. The Canadian Prozac label recommends 20–60 mg/day. Citalopram and escitalopram have lower limits from age 65 because of QT risk.',
      },
      {
        name: 'Later options',
        reference:
          'ocd25 Table 3c & §§3.1.1.1–2 + anxdose OCD + effexor23 §§1, 4.2 + anafranil23 §4.2 p. 9 + taroclomi23 §4.2 pp. 8–9',
        rows: [
          [
            'Clomipramine',
            '100–250 mg',
            '50–300 mg',
            'anxdose',
            'ocd/medication/tricyclic',
          ],
          [
            'Venlafaxine',
            '150–300 mg',
            '75–300 mg (XR)',
            'anxdose',
            'ocd/medication/snri',
          ],
        ],
        note: 'Canadian clomipramine labels generally discourage doses above 200 mg/day for outpatients. Seizure and arrhythmia risk increases above 250 mg/day. Table 3c places venlafaxine third without specifying a formulation. The accompanying text lists it second. OCD is outside the Canadian Effexor XR indications.',
      },
    ],
  },
  'depression/antidepressants': {
    title: 'Daily doses for adult MDD',
    guideline: 'mdd',
    reference: 'mdd Table 3.3',
    views: [
      {
        name: 'SSRIs',
        rows: [
          [
            'Citalopram',
            '20–40 mg',
            'Up to 40 mg. Up to 20 mg from age 65.',
            'celexa25',
            'depression/antidepressants/citalopram',
          ],
          [
            'Escitalopram',
            '10–20 mg',
            'Up to 20 mg. Up to 10 mg from age 65.',
            'cipralex23',
            'depression/antidepressants/escitalopram',
          ],
          [
            'Fluoxetine',
            '20–60 mg',
            'Up to 60 mg.',
            'prozac24',
            'depression/antidepressants/fluoxetine',
          ],
          [
            'Fluvoxamine',
            '100–300 mg',
            'Up to 300 mg. Divide doses above 150 mg.',
            'luvox21',
            'depression/antidepressants/fluvoxamine',
          ],
          [
            'Paroxetine',
            '20–50 mg',
            'Up to 50 mg for immediate release.',
            'paxil22',
            'depression/antidepressants/paroxetine',
          ],
          [
            'Sertraline',
            '50–200 mg',
            'Up to 200 mg.',
            'zoloft23',
            'depression/antidepressants/sertraline',
          ],
        ],
        note: 'The CANMAT values are treatment ranges. Liver impairment and reduced CYP2C19 activity can also lower the limits for citalopram and escitalopram.',
      },
      {
        name: 'SNRIs',
        rows: [
          [
            'Desvenlafaxine',
            '50–100 mg',
            '50 mg recommended. No added benefit shown above 50 mg.',
            'pristiq24',
            'depression/antidepressants/desvenlafaxine',
          ],
          [
            'Duloxetine',
            '60–120 mg',
            '60 mg recommended. No added benefit shown above 60 mg.',
            'dulox21',
            'depression/antidepressants/duloxetine',
          ],
          [
            'Levomilnacipran',
            '40–120 mg',
            'Up to 120 mg. Benefit above 40 mg was inconsistent.',
            'fetzima23',
            'depression/antidepressants/levomilnacipran',
          ],
          [
            'Venlafaxine XR',
            '75–225 mg',
            'Up to 225 mg for outpatients with moderate depression.',
            'effexor23',
            'depression/antidepressants/venlafaxine',
          ],
        ],
        note: 'The CANMAT ranges refer to adult depression. Kidney function can change the dose, interval or suitability of these agents.',
      },
      {
        name: 'Other first line',
        rows: [
          [
            'Bupropion',
            '150–450 mg across formulations',
            'XL maximum 300 mg once daily.',
            'wellxl26',
            'depression/antidepressants/bupropion',
          ],
          [
            'Mirtazapine',
            '30–60 mg',
            'Maximum 45 mg.',
            'remeron21',
            'depression/antidepressants/mirtazapine',
          ],
          [
            'Vilazodone',
            '20–40 mg',
            'Up to 40 mg with food. Limit to 20 mg with a strong CYP3A4 inhibitor.',
            'viibryd25',
            'depression/antidepressants/vilazodone',
          ],
          [
            'Vortioxetine',
            '10–20 mg',
            'Up to 20 mg below age 65. Use caution above 10 mg from age 65.',
            'trintellix26',
            'depression/antidepressants/vortioxetine',
          ],
        ],
        note: 'The upper end of the CANMAT range exceeds the Canadian product limit for Wellbutrin XL and Remeron. Never split an XL tablet.',
      },
    ],
  },
  'childhood/adhd-treatment': {
    title: 'ADHD medication · daily limits',
    guideline: 'caddra26',
    reference: 'caddra26 May 2026',
    views: [
      {
        name: 'Amphetamines',
        rows: [
          [
            'Adderall XR',
            '20 mg at ages 6–12 and in adults. No separate value for 13–17.',
            'Up to 30 mg at ages 6–12. From age 13, usually 20 mg and up to 30 mg in selected cases.',
            'adderall25',
            'childhood/stimulants/adderall-max',
          ],
          [
            'Dyanavel XR',
            '20 mg at ages 6–12 and in adults.',
            '20 mg. Unapproved at ages 13–17.',
            'dyanavel26',
            'childhood/stimulants/dyanavel-dose',
          ],
          [
            'Vyvanse',
            '60 mg for ADHD.',
            '60 mg for ADHD.',
            'vyvanse25',
            'childhood/stimulants/vyvanse',
          ],
          [
            'Dexedrine',
            '20–30 mg in youth and 50 mg in adults.',
            'Usual range 2.5–40 mg from age six. Doses over 40 mg are rarely needed.',
            'dexedrine26',
            'childhood/stimulants/dex-max',
          ],
        ],
        note: 'The CADDRA chart groups ages 6–17 and 18 or older, with product-specific exceptions. A 70 mg Vyvanse dose is off-label for ADHD in Canada.',
      },
      {
        name: 'Methylphenidate',
        rows: [
          [
            'Biphentin',
            '60 mg at ages 6–17 and 80 mg from age 18.',
            '60 mg at ages 6–18 inclusive and 80 mg over 18.',
            'biphentin26',
            'childhood/methylphenidate/biphentin-max',
          ],
          [
            'Concerta',
            '54 mg at ages 6–17 and 72 mg from age 18.',
            '54 mg at ages 6–18 inclusive and 72 mg over 18.',
            'concerta26',
            'childhood/methylphenidate/concerta-max',
          ],
          [
            'Foquest',
            '70 mg at ages 6–17 and 100 mg from age 18.',
            '70 mg at ages 6–17 and 100 mg from age 18.',
            'foquest24',
            'childhood/methylphenidate/foquest-max',
          ],
          [
            'Jornay PM',
            '100 mg at ages 6–12.',
            'Ages 6–12 only. Use the lower of 3.7 mg/kg and 100 mg. Evening dosing.',
            'jornay26',
            'childhood/methylphenidate/jornay-dose',
          ],
          [
            'Quillivant ER',
            '60 mg at ages 6–12.',
            'Ages 6–12 only. Both formulations have a 60 mg limit and different titration steps.',
            'quillivant26',
            'childhood/methylphenidate/quillivant-dose',
          ],
          [
            'Immediate release',
            '60 mg.',
            'Above 60 mg is discouraged.',
            'pmsmph22',
            'childhood/methylphenidate/ritalin-max',
          ],
          [
            'Sustained release',
            '60 mg for Ritalin SR.',
            'Above 60 mg is discouraged for the eight-hour SR formulation.',
            'aamph25',
            'childhood/methylphenidate/ritalin-max',
          ],
        ],
        note: 'At exactly 18, Biphentin and Concerta keep the lower Canadian label limit. Foquest moves to the adult limit.',
      },
      {
        name: 'Nonstimulants',
        rows: [
          [
            'Atomoxetine',
            '1.4 mg/kg or 100 mg across ages.',
            'For youth up to 70 kg, use the lower of 1.4 mg/kg and 100 mg. For heavier youth and adults, 100 mg.',
            'auroat18',
            'childhood/nonstimulants/maximum',
          ],
          [
            'Guanfacine XR alone',
            '4 mg at ages 6–12 and 7 mg at ages 13–17.',
            'Target 0.05–0.12 mg/kg within the age limit. The 7 mg dose requires the highest weight band.',
            'intuniv25',
            'childhood/nonstimulants/mono',
          ],
          [
            'Guanfacine XR with stimulant',
            '4 mg at ages 6–17.',
            '4 mg at ages 6–17, including adolescents.',
            'intuniv25',
            'childhood/nonstimulants/adjunct',
          ],
        ],
        note: 'Check both weight and age. CADDRA lists adult guanfacine XR under other options. The youth limits apply only to the specified regimen.',
      },
    ],
  },
};
