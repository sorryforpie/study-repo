// Each comparison row opens the existing concept that supports it.
// Alternate views share the same fixed decks as the rest of the reader.
type Dimension = {
  name: string;
  rows: [heading: string, text: string, id: string][];
  refs?: string;
  note?: string;
};
export type Guide = { title: string; views: Dimension[] };
const currentBipolarDepression: Dimension = {
  name: 'Depression',
  refs: 'bipolar23 Box 2',
  rows: [
    [
      'First line',
      'Quetiapine, lurasidone with lithium or divalproex, lithium, lamotrigine, cariprazine and adjunctive lurasidone.',
      'bipolar/update/first',
    ],
    [
      'Second line',
      'Divalproex, an adjunctive SSRI or bupropion, ECT, olanzapine–fluoxetine or lumateperone.',
      'bipolar/update/second',
    ],
  ],
  note: 'Box 2 promotes cariprazine. The accompanying text also endorses lurasidone alone and adjunctive lamotrigine.',
};
export const guides: Record<string, Guide> = {
  'anxiety/comparisons': {
    title: 'Adult medication rankings',
    views: [
      {
        name: 'First line',
        refs: 'ocd25 Table 3c + anx Tables 15, 21, 24, 27 & 30',
        rows: [
          [
            'Panic',
            'Citalopram, escitalopram, fluoxetine, fluvoxamine, paroxetine including CR, sertraline or venlafaxine XR.',
            'anxiety/panic-treatment/ssris',
          ],
          [
            'GAD',
            'Agomelatine, duloxetine, escitalopram, paroxetine including CR, pregabalin, sertraline or venlafaxine XR.',
            'anxiety/gad-drugs/first',
          ],
          [
            'Social anxiety',
            'Escitalopram, fluvoxamine including CR, paroxetine including CR, pregabalin, sertraline or venlafaxine XR.',
            'anxiety/social-drugs/first',
          ],
          [
            'PTSD',
            'Fluoxetine, paroxetine, sertraline or venlafaxine XR for core symptoms.',
            'trauma/drugs/first',
          ],
          [
            'OCD · 2025',
            'Citalopram, escitalopram, fluoxetine, fluvoxamine, paroxetine or sertraline.',
            'ocd/medication/first',
          ],
          [
            'OCD · 2014',
            'Five of the same SSRIs. Citalopram ranked second in this edition.',
            'ocd/drugs/first',
          ],
        ],
        note: 'CANMAT/ICOCS 2025 updates OCD. All 2014 rankings come from Katzman et al., including those for panic, GAD, social anxiety and PTSD.',
      },
      {
        name: 'Second line',
        refs: 'ocd25 Table 3c & §3.1.1.2 + anx Tables 15, 21, 24, 27 & 30',
        rows: [
          [
            'Panic',
            'Clomipramine, imipramine, mirtazapine, reboxetine, alprazolam, clonazepam, diazepam or lorazepam.',
            'anxiety/panic-treatment/tcas',
          ],
          [
            'GAD',
            'Bupropion XL, buspirone, hydroxyzine, imipramine, quetiapine XR, vortioxetine, alprazolam, bromazepam, diazepam or lorazepam.',
            'anxiety/gad-drugs/benzos',
          ],
          [
            'Social anxiety',
            'Citalopram, gabapentin, phenelzine, alprazolam, bromazepam or clonazepam.',
            'anxiety/social-drugs/second',
          ],
          [
            'PTSD',
            'Fluvoxamine, mirtazapine or phenelzine for core symptoms.',
            'trauma/drugs/second',
          ],
          [
            'OCD · 2025',
            'Clomipramine. Table 3c ranks venlafaxine third, although §3.1.1.2 calls it second-line.',
            'ocd/medication/clomipramine',
          ],
          [
            'OCD · 2014',
            'Citalopram, clomipramine, mirtazapine or venlafaxine XR.',
            'ocd/drugs/second',
          ],
        ],
        note: 'Katzman 2014 reserves benzodiazepines for short-term use. For GAD, bupropion XL and quetiapine XR sit later within the second line.',
      },
      {
        name: 'Add-ons',
        refs: 'ocd25 Table 4a + anx Tables 15, 21, 24, 27 & 30',
        rows: [
          [
            'Panic',
            'Second line. Clonazepam or orally disintegrating alprazolam as a short bridge.',
            'anxiety/panic-treatment/bridge',
          ],
          [
            'GAD',
            'Second line. Pregabalin, which is also first-line as a single agent.',
            'anxiety/gad-drugs/adjunct',
          ],
          [
            'Social anxiety',
            'Third line. Aripiprazole, buspirone, paroxetine or risperidone.',
            'anxiety/social-drugs/augmentation',
          ],
          [
            'PTSD',
            'Second line for core symptoms. Eszopiclone, olanzapine or risperidone.',
            'trauma/drugs/adjuncts',
          ],
          [
            'OCD · 2025',
            'First line in established resistance. CBT with ERP, risperidone, aripiprazole or haloperidol. Evidence for haloperidol is more limited.',
            'ocd/resistance/first',
          ],
          [
            'OCD · 2014',
            'First line. Aripiprazole or risperidone. Haloperidol ranked third.',
            'ocd/refractory/first',
          ],
        ],
        note: 'These are the earliest adjunctive options in each table. The rankings outside OCD are from Katzman 2014.',
      },
    ],
  },
  'bipolar/diagnosis': {
    title: 'Mood episodes',
    views: [
      {
        name: 'Duration',
        refs: 'dsm',
        rows: [
          [
            'Mania',
            'At least one week, or any duration if hospitalization is necessary.',
            'bipolar/diagnosis/time',
          ],
          [
            'Hypomania',
            'At least four consecutive days.',
            'bipolar/diagnosis/hypomania',
          ],
          [
            'Major depressive episode',
            'Five or more symptoms in the same two weeks, including depressed mood or loss of interest or pleasure. This represents a change from prior functioning.',
            'depression/episode/threshold',
          ],
        ],
        note: 'Mania and hypomania both require a change in mood and increased energy or activity.',
      },
      {
        name: 'Function',
        refs: 'dsm',
        rows: [
          [
            'Mania',
            'Marked impairment, need for hospitalization to prevent harm, or psychotic features.',
            'bipolar/diagnosis/severity',
          ],
          [
            'Hypomania',
            'Others can observe a clear change in functioning. Marked impairment, a need for hospitalization or psychosis excludes hypomania.',
            'bipolar/diagnosis/boundary',
          ],
          [
            'Major depressive episode',
            'Clinically significant distress or impairment.',
            'depression/episode/impact',
          ],
        ],
      },
      {
        name: 'Polarity',
        refs: 'dsm',
        rows: [
          [
            'Bipolar I',
            'At least one manic episode, with or without a major depressive episode.',
            'bipolar/diagnosis/one',
          ],
          [
            'Bipolar II',
            'At least one hypomanic and one major depressive episode, without lifetime mania.',
            'bipolar/diagnosis/two',
          ],
          [
            'Major depressive disorder',
            'At least one major depressive episode and no independent lifetime episode of mania or hypomania.',
            'depression/episode/polarity',
          ],
        ],
      },
    ],
  },
  'bipolar/bipolar-depression': {
    title: 'Bipolar I depression by edition',
    views: [
      { ...currentBipolarDepression, name: '2023 update' },
      {
        name: '2018 guideline',
        refs: 'bip Table 14',
        rows: [
          [
            'First line',
            'Quetiapine, lurasidone with lithium or divalproex, lithium, lamotrigine, lurasidone alone and adjunctive lamotrigine.',
            'bipolar/bipolar-depression/first',
          ],
          [
            'Second line',
            'Divalproex, an adjunctive SSRI or bupropion, ECT, cariprazine and olanzapine–fluoxetine.',
            'bipolar/depressive-options/second',
          ],
        ],
        note: 'In 2018, cariprazine ranked second line. The 2023 update moved it to first line and added lumateperone to second line.',
      },
    ],
  },
  'bipolar/update': {
    title: 'Bipolar I treatment by phase',
    views: [
      {
        name: 'Acute mania',
        refs: 'bipolar23 Box 1',
        rows: [
          [
            'First line · single agent',
            'Lithium, quetiapine, divalproex, asenapine, aripiprazole, paliperidone above 6 mg/day, risperidone or cariprazine.',
            'bipolar/mania/mono',
          ],
          [
            'First line · combination',
            'Lithium or divalproex with quetiapine, aripiprazole, risperidone or asenapine.',
            'bipolar/mania/combo',
          ],
          [
            'Second line',
            'Olanzapine, carbamazepine, olanzapine with lithium or divalproex, lithium with divalproex, ziprasidone, haloperidol or ECT.',
            'bipolar/mania/second',
          ],
        ],
      },
      currentBipolarDepression,
      {
        name: 'Maintenance',
        refs: 'bipolar23 Box 3',
        rows: [
          [
            'First line',
            'Lithium, quetiapine, divalproex, lamotrigine, asenapine, quetiapine or aripiprazole with lithium or divalproex, then oral or once-monthly aripiprazole.',
            'bipolar/maintenance/first',
          ],
          [
            'Second line',
            'Olanzapine, injectable long-acting risperidone alone or as an adjunct, carbamazepine, paliperidone above 6 mg/day, or lurasidone or ziprasidone with lithium or divalproex.',
            'bipolar/maintenance/second',
          ],
        ],
        note: 'Consider prior response and tolerability before switching an effective maintenance treatment.',
      },
    ],
  },
  'psychosis/duration': {
    title: 'Duration of primary psychosis',
    views: [
      {
        name: 'Time course',
        refs: 'dsm',
        rows: [
          [
            'Brief psychotic disorder',
            'One day to less than one month, with eventual full return to baseline.',
            'psychosis/duration/time',
          ],
          [
            'Schizophreniform disorder',
            'One month to less than six months, including prodromal and residual phases.',
            'psychosis/duration/duration',
          ],
          [
            'Schizophrenia',
            'At least six months of continuous disturbance, including the active phase.',
            'psychosis/schizophrenia/duration',
          ],
        ],
        note: 'Check mood episodes, substance or medication effects and medical causes before attributing a primary disorder.',
      },
      {
        name: 'Active symptoms',
        refs: 'dsm',
        rows: [
          [
            'Brief psychotic disorder',
            'At least one of delusions, hallucinations or disorganized speech. Disorganized or catatonic behaviour alone is insufficient.',
            'psychosis/duration/symptoms',
          ],
          [
            'Schizophreniform disorder',
            'The same active symptom pattern as schizophrenia. Use a provisional diagnosis if final duration is uncertain.',
            'psychosis/duration/provisional',
          ],
          [
            'Schizophrenia',
            'At least two symptoms, including a delusion, hallucination or disorganized speech. Present for a significant part of a month, or less with successful treatment.',
            'psychosis/schizophrenia/active',
          ],
        ],
      },
      {
        name: 'Function',
        refs: 'dsm',
        rows: [
          [
            'Brief psychotic disorder',
            'Eventual return to premorbid functioning.',
            'psychosis/duration/time',
          ],
          [
            'Schizophreniform disorder',
            'A functional decline may occur but is optional for diagnosis.',
            'psychosis/duration/function',
          ],
          [
            'Schizophrenia',
            'Marked decline in a major area. With early onset, failure to reach expected milestones can qualify.',
            'psychosis/schizophrenia/function',
          ],
        ],
      },
    ],
  },
  'geriatrics/cognition': {
    title: 'Patterns of cognitive decline',
    views: [
      {
        name: 'Early clues',
        rows: [
          [
            'Alzheimer disease',
            'Difficulty learning and retaining new episodic information.',
            'geriatrics/alzheimer/early',
          ],
          [
            'Frontotemporal',
            'Disinhibition, apathy, loss of empathy, stereotyped behaviour or hyperorality. Language can predominate.',
            'geriatrics/frontotemporal/beach',
          ],
          [
            'Lewy bodies',
            'Fluctuating cognition, recurrent visual hallucinations, spontaneous parkinsonism and REM sleep behaviour disorder.',
            'geriatrics/lewy-bodies/revised',
          ],
          [
            'Parkinson disease',
            'Slowed executive processing, variable attention and retrieval that may improve with cues.',
            'geriatrics/parkinson/profile',
          ],
          [
            'Vascular',
            'Slowed processing, attention and executive difficulties, or decline linked to vascular events.',
            'geriatrics/vascular/phenotype',
          ],
        ],
        note: 'Dementia with Lewy bodies can precede parkinsonism, appear alongside it or emerge in the first year. Parkinson disease dementia follows established motor disease.',
      },
      {
        name: 'Imaging',
        rows: [
          [
            'Alzheimer disease',
            'Hippocampal and medial temporal atrophy. Bilateral temporoparietal hypometabolism on FDG PET.',
            'geriatrics/alzheimer/imaging',
          ],
          [
            'Frontotemporal',
            'Frontal or anterior temporal atrophy. Functional changes can appear earlier.',
            'geriatrics/frontotemporal/atrophy',
          ],
          [
            'Lewy bodies',
            'Reduced striatal dopamine transporter uptake can support the diagnosis.',
            'geriatrics/lewy-bodies/indicative',
          ],
          [
            'Parkinson disease',
            'Relative medial temporal preservation compared with typical Alzheimer disease can diminish as dementia progresses.',
            'geriatrics/parkinson/structure',
          ],
          [
            'Vascular',
            'Look for infarcts, lacunes, white matter disease, haemorrhage, microbleeds and superficial siderosis.',
            'geriatrics/vascular-assessment/burden',
          ],
        ],
        note: 'Patterns overlap. Interpret imaging alongside the clinical course and functional history.',
      },
    ],
  },
  'neuroscience/dopamine-pathways': {
    title: 'Dopamine circuits',
    views: [
      {
        name: 'Projections',
        rows: [
          [
            'Mesolimbic',
            'Ventral tegmental area → nucleus accumbens',
            'neuroscience/dopamine-pathways/mesolimbic',
          ],
          [
            'Mesocortical',
            'Ventral tegmental area → prefrontal cortex',
            'neuroscience/dopamine-pathways/mesocortical',
          ],
          [
            'Nigrostriatal',
            'Substantia nigra → dorsal striatum',
            'neuroscience/dopamine-pathways/nigral',
          ],
          [
            'Tuberoinfundibular',
            'Hypothalamic dopamine regulates anterior pituitary lactotrophs.',
            'neuroscience/dopamine-pathways/pituitary',
          ],
        ],
      },
      {
        name: 'Functions',
        rows: [
          [
            'Mesolimbic',
            'Reward, reinforcement, motivation and salience. The dopamine model links excess signalling to positive symptoms.',
            'neuroscience/dopamine-pathways/mesolimbic',
          ],
          [
            'Mesocortical',
            'Dorsolateral projections influence executive function. Ventromedial projections influence affect regulation.',
            'neuroscience/dopamine-pathways/mesocortical',
          ],
          [
            'Nigrostriatal',
            'Movement. Reduced signalling can produce parkinsonism.',
            'neuroscience/dopamine-pathways/motor',
          ],
          [
            'Tuberoinfundibular',
            'Tonic inhibition of prolactin release. D₂ blockade removes that inhibition.',
            'neuroscience/dopamine-pathways/pituitary',
          ],
        ],
      },
    ],
  },
  'antipsychotics/clozapine-anc': {
    title: 'GEN-CLOZAPINE · neutrophil counts',
    views: [
      {
        name: 'Schedule',
        refs: 'gencloz26 §§4.1, 7',
        rows: [
          [
            'Weeks 1–26',
            'At least weekly.',
            'antipsychotics/clozapine-anc/schedule',
          ],
          [
            'Weeks 27–52',
            'Every two weeks if eligible.',
            'antipsychotics/clozapine-anc/schedule',
          ],
          [
            'After week 52',
            'Every four weeks if eligible.',
            'antipsychotics/clozapine-anc/schedule',
          ],
        ],
        note: 'Continuous therapy with acceptable counts. Reassess haematological history, clinical risk and patient preference before reducing frequency.',
      },
      {
        name: 'General ANC',
        refs: 'gencloz26 §7, Table 2',
        rows: [
          [
            '≥ 2.0 ×10⁹/L',
            'Continue with usual monitoring.',
            'antipsychotics/clozapine-anc/green',
          ],
          [
            '1.5 to < 2.0 ×10⁹/L',
            'Continue with at least twice-weekly counts until stable or rising. Assess for infection.',
            'antipsychotics/clozapine-anc/yellow',
          ],
          [
            '< 1.5 ×10⁹/L',
            'Withhold immediately, monitor closely and confirm. Assess infection urgently.',
            'antipsychotics/clozapine-anc/red',
          ],
        ],
        note: 'Below 0.5 ×10⁹/L requires urgent medical assessment and protective isolation. Follow the product registry pathway.',
      },
      {
        name: 'Documented BEN',
        refs: 'gencloz26 §7, Table 2',
        rows: [
          [
            '≥ 1.0 ×10⁹/L',
            'Continue with usual monitoring.',
            'antipsychotics/clozapine-anc/green',
          ],
          [
            '0.5 to < 1.0 ×10⁹/L',
            'Continue with at least twice-weekly counts.',
            'antipsychotics/clozapine-anc/ben-bands',
          ],
          [
            '< 0.5 ×10⁹/L',
            'Withhold immediately, monitor and confirm. Urgent medical assessment and protective isolation.',
            'antipsychotics/clozapine-anc/ben-bands',
          ],
        ],
        note: 'These thresholds require documented benign ethnic neutropenia under the monograph. Follow the registry pathway and obtain urgent specialist advice with a low count.',
      },
    ],
  },
  'forensics/ontario-assessment': {
    title: 'Ontario Mental Health Act forms',
    views: [
      {
        name: 'Assessment',
        refs: 'onmha ss. 15–18, 20, 38.1 + form1 Authority and notes + form2 Section 16 + form42 Notice',
        rows: [
          [
            'Form 2',
            'A justice of the peace directs police to bring the person for a physician’s examination. Valid up to seven days including the day of issue.',
            'forensics/ontario-assessment/justice',
          ],
          [
            'Section 17',
            'Police may apprehend without a Form 2 when the statutory criteria are met and proceeding through a justice of the peace would be dangerous.',
            'forensics/ontario-assessment/police',
          ],
          [
            'Form 1',
            'A physician applies for psychiatric assessment. Seven days to apprehend, including the signing day. Detention for assessment lasts up to 72 hours from its start.',
            'forensics/ontario-assessment/period',
          ],
          [
            'Form 42',
            'Prompt notice of the basis for detention and the right to instruct counsel without delay.',
            'forensics/ontario-assessment/notice',
          ],
        ],
        note: 'A Form 2 alone does not start the 72-hour assessment period.',
      },
      {
        name: 'Admission',
        rows: [
          [
            'Form 3',
            'Involuntary admission for 14 calendar days including the signing day.',
            'forensics/ontario-admission/admit',
          ],
          [
            'Form 1 to 3',
            'A different physician must examine the patient and sign the resulting Form 3.',
            'forensics/ontario-admission/independent',
          ],
          [
            'Forms 4 and 4A',
            'Successive Form 4 renewals allow up to one, two and three more months. Each later Form 4A continuation allows up to three more months.',
            'forensics/ontario-admission/renew',
          ],
          [
            'Form 30',
            'Notice to the patient after Form 3, 4 or 4A. Notify a rights adviser.',
            'forensics/ontario-admission/rights',
          ],
          [
            'Form 5',
            'Change from involuntary to informal or voluntary status.',
            'forensics/ontario-admission/change',
          ],
          [
            'Status review',
            'Available with each certificate. An application is deemed made on Form 4A numbers 1, 5, 9 and so on unless already submitted.',
            'forensics/ontario-admission/deemed',
          ],
        ],
      },
      {
        name: 'Community',
        rows: [
          [
            'Form 49',
            'Notice of intention to issue or renew a community treatment order.',
            'forensics/ontario-cto/intention',
          ],
          [
            'Forms 45 and 46',
            'The order and the notice of issuance or renewal.',
            'forensics/ontario-cto/issued',
          ],
          [
            'Renewal',
            'A further six months. The order can be renewed before expiry or within one month afterward. That window does not extend the old order.',
            'forensics/ontario-cto/renewal',
          ],
          [
            'Form 47',
            'Order to bring the person for a physician’s examination.',
            'forensics/ontario-cto/examine',
          ],
          [
            'Form 48',
            'Apply for Board review with each order or renewal. An application is deemed made at renewals 2, 4, 6 and so on unless already submitted.',
            'forensics/ontario-cto/application',
          ],
        ],
      },
    ],
  },
};
