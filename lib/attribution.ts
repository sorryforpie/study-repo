// These are secondary attributions, by original compendium page. Never present
// a summary as a consultation of the underlying publication.
const groups: [string, string, string][] = [
  [
    'DSM-5',
    'Diagnostic criteria and chapter summaries · 2013 edition',
    '5-42 71-80 114-126 196-212 241-274 354-364 429-447 592-616 626-648 657 665-671 684-689 696-706 708-729 740-747 843-844 847-851',
  ],
  [
    'Katzman et al. 2014',
    'Canadian anxiety guidelines · summary tables',
    '43-68',
  ],
  [
    'PTSD comparison',
    'PTSD guideline comparison chart · Canadian and VA recommendations',
    '69',
  ],
  [
    'CANMAT / ISBD · bipolar 2018',
    'Management of bipolar disorder · guideline summary',
    '81-106 111-112',
  ],
  [
    'CANMAT · earlier bipolar tables',
    'Yatham et al. · Historical tables on bipolar disorder, treatment adherence, special populations and monitoring',
    '107-110',
  ],
  [
    'CANMAT 2016',
    'Depression guidelines and related mood disorder recommendations',
    '127-147 149-157',
  ],
  [
    'CANMAT 2012',
    'Comorbidity in mood disorders · treatment recommendations',
    '159-167',
  ],
  [
    'CTFPHC 2013',
    'Screening for depression in adults · historical recommendations',
    '169',
  ],
  [
    'UpToDate / pregnancy guidance',
    'Psychopharmacology in pregnancy and lactation · 2018 comparison of clinical reviews and guidelines',
    '184-188',
  ],
  [
    'Freeland & Shealy 2013',
    'Psychotropic use in pregnancy and lactation · historical classification tables, Mental Health Clinician',
    '189-194',
  ],
  [
    'Canadian schizophrenia guidelines',
    'Assessment and treatment of schizophrenia · 2017 series',
    '213-214 216-239',
  ],
  [
    'CADDRA 2018',
    'Canadian ADHD practice guidelines and medication charts',
    '275-292 295-296',
  ],
  ['NICE · ADHD', 'ADHD assessment and medication', '293-294'],
  [
    'Disruptive behaviour',
    'Canadian pharmacotherapy guidelines for disruptive and aggressive behaviour',
    '297-299',
  ],
  [
    'Pediatrics / CMAJ · autism',
    'Early identification and intervention in autism · 2015, and CMAJ review · 2014',
    '300',
  ],
  [
    'CMAJ · autism',
    'Autism spectrum disorder · Advances in evidence-based practice, 2014',
    '301-303',
  ],
  [
    'BAP · autism',
    'British Association for Psychopharmacology · Autism spectrum disorder consensus recommendations, 2018',
    '304-307',
  ],
  [
    'BAP / AACAP · autism',
    'Autism spectrum disorder · comparative medication chart and child assessment and treatment summaries',
    '308-309',
  ],
  [
    'Canadian tic guidelines',
    'Pharmacological and behavioural treatment of tic disorders · 2012',
    '310-311',
  ],
  [
    'AACAP · tics',
    'Child and adolescent tic disorders · screening, assessment and management summary',
    '312-313',
  ],
  [
    'Paediatric OCD',
    'Paediatric OCD · POTS trials, Geller et al., Katzman Table 33 and comorbidity summaries',
    '314',
  ],
  [
    'Refractory OCD · youth',
    'Paediatric treatment-refractory OCD · 2015 review and coexisting tics',
    '315',
  ],
  [
    'Youth antidepressants',
    'Antidepressants in children and adolescents · Canadian summaries, 2016 and 2018',
    '319',
  ],
  ['CPS', 'Canadian Paediatric Society position statements', '320-331'],
  [
    'Kaplan & Sadock',
    'Development, ageing, learning, behavioural theory and figures in psychiatry',
    '333-340 404-419',
  ],
  [
    'Kaplan & Sadock · development',
    'Developmental charts and milestones',
    '348-351',
  ],
  [
    'Adolescence · 2015',
    'Normality in adolescence · developmental stages and sexual maturity ratings',
    '352',
  ],
  [
    'AACAP',
    'Eating disorders in children and adolescents · practice parameter',
    '365-367',
  ],
  [
    'BC eating disorders',
    'van der Leer et al. · Clinical Practice Guidelines for the BC Eating Disorders Continuum of Services',
    '369-386',
  ],
  [
    'APA 2006 · Quick reference',
    'Eating disorders · quick reference guide',
    '387-393',
  ],
  [
    'APA / UpToDate',
    'Eating disorder complications, investigations and treatment',
    '394-396',
  ],
  ['Kaplan & Sadock / PTeR', 'Psychodynamic theory', '400-403'],
  [
    'Beck',
    'Cognitive behavioural therapy · session structure and techniques',
    '420-421',
  ],
  [
    'CCSMH 2006',
    'National guidelines for seniors’ mental health · depression and suicide risk',
    '448-456',
  ],
  [
    'CCSMH · Delirium',
    'Assessment and treatment of delirium · 2006 guideline and 2014 update',
    '457-466',
  ],
  ['BMJ · delirium', 'Hypoactive delirium · practice pointer, 2017', '467-468'],
  [
    'JAMA · delirium',
    'Delirium in older persons · Advances in diagnosis and treatment, 2017',
    '469-470',
  ],
  ['CCCDTD4', 'Fourth Canadian dementia consensus recommendations', '471-473'],
  ['TOP Alberta', 'Dementia · 2017', '474-475'],
  [
    'CFP · Agitation',
    'Antipsychotics for agitation in dementia · Canadian Family Physician, 2018',
    '476',
  ],
  [
    'CFP · Deprescribing',
    'Deprescribing antipsychotics for behavioural and psychological symptoms of dementia and insomnia · 2018 guideline and algorithm',
    '477',
  ],
  [
    'CMAJ · dementia',
    'Diagnosis and treatment of dementia · 2008 series',
    '478-490 566',
  ],
  [
    'BMJ · dementia',
    'Assessment and management of behavioural and psychological symptoms of dementia · 2015',
    '491-495',
  ],
  [
    'JAMA · dementia',
    'Antipsychotics, other psychotropics and the risk of death in patients with dementia · 2015',
    '496',
  ],
  [
    'CNS Drugs · Parkinson',
    'Assessment and management of neuropsychiatric symptoms in Parkinson’s disease · 2018',
    '497-499',
  ],
  [
    'Frontotemporal dementia',
    'Frontotemporal dementia · Latest evidence and clinical implications, 2018',
    '500',
  ],
  [
    'CCSMH · Long-term care',
    'Assessment and treatment of mental health issues in long-term care · 2006 guideline and 2015 update',
    '501-505',
  ],
  [
    'Canadian stroke guidance',
    'Canadian stroke best practice recommendations · Mood, cognition and fatigue following stroke, 2015 update',
    '506-509',
  ],
  [
    'Stahl / pharmacology lectures',
    'Essential Psychopharmacology and review lectures · drug mechanisms, receptors and classes',
    '512-520',
  ],
  [
    'Stahl',
    'Antipsychotics and mood stabilizers · pharmacology',
    '538-544 560-565',
  ],
  [
    'Stahl / pharmacology review',
    'Antidepressants · Stahl, Clinical Handbook of Psychotropic Drugs, UpToDate and Ottawa lectures',
    '525-535',
  ],
  [
    'Long-term effects',
    'Bet et al. and antidepressant adverse-effect reviews',
    '536',
  ],
  [
    'Bleeding and weight',
    'Bixby 2018, Asmar 2018 and Uguz et al. · adverse effects in the pharmacology review',
    '537',
  ],
  [
    'Clozapine · prescribing sources',
    'Historical clozapine review combining a product monograph, UpToDate and clinical studies. The specific monograph edition is unspecified.',
    '548-551',
  ],
  [
    'Sussex Partnership NHS',
    'Guidance on the treatment of antipsychotic-induced hyperprolactinaemia in adults',
    '553-554',
  ],
  [
    'UpToDate',
    'Drug charts, adverse reactions and clinical reviews as summarized in 2019',
    '556-558 567-573 748-749 751-752 835-842',
  ],
  [
    'Project BETA',
    'Agitation assessment, de-escalation and least restrictive care',
    '581-586',
  ],
  [
    'Review lectures / CSAM',
    'Substance use disorders · Toronto, London and Ottawa lectures and the CSAM guidebook',
    '649-656',
  ],
  ['CFPC', 'Prescribing cannabis for chronic pain and anxiety', '658 810-811'],
  [
    'Mayo Clinic Proceedings',
    'Urine drug testing and assay limitations',
    '659-661',
  ],
  [
    'Forensic review',
    'London, Ottawa and Toronto forensic psychiatry review lectures',
    '672-681',
  ],
  ['WFSBP', 'Paraphilic disorders treatment summary', '682'],
  [
    'GLMA · historical',
    'Guidelines for the care of lesbian, gay, bisexual and transgender patients',
    '690',
  ],
  [
    'WPATH · SOC7',
    'World Professional Association for Transgender Health · Standards of Care, seventh version',
    '691-692',
  ],
  ['Sleep review', 'London and Ottawa sleep review lectures', '730-736'],
  [
    'AASM 2017',
    'Sateia et al. · Clinical practice guideline for pharmacological treatment of chronic insomnia in adults, Tables 4–5',
    '737-738',
  ],
  [
    'CPA · Quality review 2016',
    'The role of psychiatrists in quality review · 2016',
    '754',
  ],
  [
    'CPA · LGBTQ care 2014',
    'Mental health care for people who identify as lesbian, gay, bisexual, transgender, and (or) queer · 2014',
    '755-756',
  ],
  [
    'CPA · Partner violence 2012',
    'Intimate partner violence · historical position paper, 2012',
    '757-758',
  ],
  [
    'CPA · Collaboration 2011',
    'The evolution of collaborative mental health care in Canada · A shared vision for the future, 2011',
    '759-760',
  ],
  [
    'CPA · ECT 2010',
    'Electroconvulsive therapy · historical position paper, 2010',
    '761-763',
  ],
  [
    'CPA · Physician health 1997',
    'Treatment of the mentally ill physician · 1997',
    '764-765',
  ],
  [
    'CPA · Placebo 2017',
    'Use of placebo in clinical trials of psychotropic medication · 2017',
    '766',
  ],
  [
    'CPA · Informed consent',
    'Informed consent to treatment in psychiatry · 2015',
    '767-770',
  ],
  [
    'CPA · Stigma',
    'Stigma and discrimination · 2011, and the psychiatrist’s role in addressing stigma and discrimination · 2010',
    '771-772',
  ],
  ['CPA · Fiduciary duty', 'The fiduciary duty of psychiatrists · 2010', '773'],
  [
    'CPA · Trainee safety 2011',
    'Trainee safety in psychiatric units and facilities · 2011',
    '774-775',
  ],
  [
    'CPA · Addictions 2015',
    'Training in substance-related and addictive disorders · Parts 1 and 2, 2015',
    '776',
  ],
  [
    'CPA · Rural training',
    'Psychiatric training in rural and remote areas · 2005',
    '777-778',
  ],
  [
    'CPA · Suicide reporting',
    'Media guidelines for reporting on suicide · 2017 update, published in 2018',
    '779',
  ],
  [
    'CPA · Criminalization',
    'The criminalization of people with mental illness · 2012',
    '780',
  ],
  ['CPA · Drug access', 'Access to newer medications · 2011', '781'],
  [
    'CPA · Legislation 2010',
    'Principles underlying mental health legislation · 2010',
    '782-783',
  ],
  [
    'CPA · Outpatient treatment',
    'Mandatory outpatient treatment · 2010',
    '784',
  ],
  [
    'CPA · Wait times',
    'Wait time benchmarks for patients with serious psychiatric illnesses · 2006',
    '785',
  ],
  [
    'CPA · Role of legislation',
    'The role of mental health legislation · 2005',
    '786',
  ],
  ['Choosing Wisely Canada', 'Psychiatry recommendations', '787-788'],
  [
    'CMA',
    'Canadian Medical Association · ethics and professional duties',
    '789',
  ],
  ['CPSO', 'Ontario practice guide and position papers', '790 793-794'],
  ['CanMEDS', 'Royal College physician roles', '791-792'],
  [
    'CMPA',
    'Canadian Medical Protective Association · legal and professional issues',
    '795-809',
  ],
  [
    'Health Canada · Cannabinoids',
    'Information for health care professionals · Cannabis and the cannabinoids, October 2018',
    '812-816',
  ],
  [
    'CMA · MAID 2017',
    'Canadian Medical Association · policy on medical assistance in dying, 2017',
    '817',
  ],
  [
    'CMPA · MAID 2018',
    'Canadian Medical Protective Association · medical assistance in dying, November 2018',
    '818',
  ],
  [
    'Health Canada · MAID reporting 2018',
    'Medical assistance in dying · reporting responsibilities for physicians and nurse practitioners, 2018',
    '819',
  ],
  [
    'Physician health',
    'CMA policy and national survey, CMPA and West et al. · physician well-being, 2012–2018',
    '820',
  ],
  [
    'Leucht et al. 2013',
    'Comparative efficacy and tolerability of 15 antipsychotics',
    '825-826',
  ],
  ['DSM-5 / Kaplan & Sadock', 'Cultural concepts of distress', '845-846'],
];
export const secondary: Record<
  string,
  { short: string; title: string; group: string; note: string }
> = {};
// Mixed pages can contain a named publication, an unattributed aid and a second
// source. Only assign the portion the locator or stable concept can identify.
const specific: Record<string, [string, string]> = {
  cda13: [
    'CDA · HbA1c 2013',
    'Canadian Diabetes Association · historical HbA1c thresholds',
  ],
  cchs12: [
    'CCHS 1.2',
    'Canadian Community Health Survey 1.2 · Weeks spent depressed in the past year',
  ],
  cchs11: [
    'CCHS 1.1',
    'Patten et al. 2005 · Medical conditions associated with major depressive disorder',
  ],
  lam09: [
    'Lam et al. 2009',
    'Treatment-emergent sexual dysfunction with first-line antidepressants · Journal of Affective Disorders, 117, S26–S43',
  ],
  'preg-lamotrigine': [
    'Pariente et al. 2017',
    'Meta-analysis of pregnancy outcomes with lamotrigine exposure',
  ],
  'preg-stimulant': [
    'Diav-Citrin et al. 2017',
    'Prospective study of methylphenidate exposure in pregnancy',
  ],
  schizotypal: [
    'JAMA Psychiatry 2018',
    'Transition from schizotypal disorder to schizophrenia · April 2018',
  ],
  'post-psychosis': [
    'J Clin Psychiatry 2013',
    'Substance-induced psychosis and subsequent schizophrenia-spectrum diagnoses · Finnish cohort, PMID 23419236',
  ],
  'delirium-lecture': [
    'Ottawa · Delirium 2018',
    'Delirium pathophysiology · 2018 Ottawa Review Course',
  ],
  anticholinergic: [
    'Anticholinergic Risk Scale',
    'Drug scores and adverse effects · historical Anticholinergic Risk Scale',
  ],
  'screen-cognition': [
    'CTFPHC · cognition',
    'Canadian Task Force on Preventive Health Care · Recommendations on screening for cognitive impairment in older adults',
  ],
  'ks-charts': [
    'Kaplan & Sadock · cognition',
    'Clinical charts on aphasia and memory',
  ],
  'clozapine-trials': [
    'Clozapine · 30 trials',
    'Evidence of clozapine’s effectiveness in schizophrenia · Systematic review and meta-analysis of randomized trials',
  ],
  'clozapine-anc': [
    'CSAN / Gen-CAN',
    'Historical comparison of the Novartis and Mylan clozapine monitoring programs',
  ],
  pituitary: [
    'Pituitary safety studies',
    'Szarfman et al. 2006 and McCarren et al. 2012 · Pituitary tumours and antipsychotics',
  ],
  'prolactin-screen': [
    'CPA · Prolactin monitoring',
    'Schizophrenia guideline comparison · Hyperprolactinaemia surveillance, 2014 and 2018',
  ],
  'bpd-drugs': [
    'Cochrane · BPD 2010',
    'Drug treatment for borderline personality disorder · Cochrane review',
  ],
  'bpd-management': [
    'Gunderson & Choi-Kain 2018',
    'Medication management for patients with borderline personality disorder · American Journal of Psychiatry',
  ],
  'bpd-review': [
    'Leichsenring et al. 2011',
    'Borderline personality disorder · The Lancet',
  ],
  'bpd-course': [
    'Biskin 2015',
    'The lifetime course of borderline personality disorder · Canadian Journal of Psychiatry',
  ],
  'pd-life': [
    'Newton-Howes et al. 2015',
    'Personality disorder across the life course · The Lancet',
  ],
  'pd-treatment': [
    'Bateman et al. 2015',
    'Treatment of personality disorders · The Lancet',
  ],
  'bpd-comparison': [
    'BPD · treatment comparison',
    'Historical medication comparison · APA, WFSBP, Cochrane and NICE',
  ],
  'crism-oat': [
    'CRISM · Earlier OUD guidance',
    'Historical national opioid use disorder guidance · Earlier stepped recommendations for opioid agonist treatment',
  ],
  'cma-cannabis': [
    'CMA · Cannabis',
    'Canadian Medical Association · Medical cannabis policies and authorization, 2003 and 2015',
  ],
  'lower-risk': [
    'CRISM · Cannabis',
    'Canada’s lower-risk cannabis use guidelines',
  ],
  sherbourne: [
    'Sherbourne · Earlier guidance',
    'Gender-affirming hormone therapy, assessment and consent · historical guidance',
  ],
  'aap-gender': [
    'AAP · Gender affirmation',
    'Comprehensive care of transgender and gender-diverse children and adolescents · historical components of gender affirmation',
  ],
  'cpa-religion': [
    'CPA · Freedom of religion',
    'Freedom of and from religion · 2014',
  ],
  'cpa-restraints': [
    'CPA · Restraint 2011',
    'The use of seclusion and restraint in psychiatry · 2011',
  ],
  'cpa-psychotherapy': [
    'CPA · Psychotherapy 2004',
    'Psychotherapy in psychiatry · 2004',
  ],
  'cpa-phase4': [
    'CPA · Phase IV',
    'Guidelines for phase IV clinical trials · 1994',
  ],
  'cpa-testimony': ['CPA · Testimony 2012', 'Courtroom testimony · 2012'],
  'cpa-boundaries': [
    'CPA · Boundaries',
    'Sexual relationships with patients · 2011',
  ],
  'cpa-torture': [
    'CPA · Interrogation',
    'Psychiatrists’ involvement in coercive interrogation and torture · 2009',
  ],
  'cpa-training': [
    'CPA · Therapy training',
    'Psychotherapy training of psychiatrists · 2011',
  ],
  'cpa-emergency': [
    'CPA · Emergency training',
    'Emergency psychiatry · Clinical and training approaches, 2015',
  ],
  'cpa-culture': [
    'CPA · Culture 2011',
    'Guidelines for training in cultural psychiatry · 2011',
  ],
  'cpa-gender': ['CPA · Gender training', 'Teaching on gender issues · 1997'],
  'cpa-cannabis': [
    'CPA · Cannabis 2017',
    'Implications of cannabis legalization on youth and young adults · 2017',
  ],
  'cpa-border': [
    'CPA · Cross-border privacy',
    'Cross-border sharing of mental health information · 2015',
  ],
  'cpa-indirect': [
    'CPA · Indirect services',
    'Elements of care · Indirect services in psychiatry, 2015',
  ],
  'cpa-corrections': [
    'CPA · Corrections 2012',
    'The treatment of mental illness in correctional settings · 2012',
  ],
  'cpa-protect': ['CPA · Protection', 'The duty to protect · 2011'],
  'cpa-prescribing': [
    'CPA · Prescribing 2010',
    'Prescription of psychotropic medication · 2010',
  ],
  'cpa-parity': ['CPA · Parity', 'Parity in time-based models · 2010'],
  'step-bd': [
    'STEP-BD · Tobacco',
    'Systematic Treatment Enhancement Program for Bipolar Disorder · smoking and illness features',
  ],
  'parkinson-course': [
    'Lancet · Parkinson 2015',
    'Clinical symptoms and time course of Parkinson’s disease progression · seminar figure',
  ],
  'brain-divisions': [
    'Kolb & Whishaw 1990',
    'Fundamentals of Human Neuropsychology, third edition · divisions of the nervous system, adapted table',
  ],
  attrition: [
    'Cochrane · Attrition',
    'Risk of bias from missing outcome data · criteria adapted from the Cochrane review',
  ],
};
function addSummary(key: string, short: string, title: string) {
  if (Object.hasOwn(secondary, key))
    throw new Error('Duplicate secondary reference ' + key);
  secondary[key] = {
    short,
    title,
    group: 'Secondary references',
    note: 'Summarized in 2019. Check the current edition before applying recommendations.',
  };
}
for (const [suffix, [short, title]] of Object.entries(specific))
  addSummary('cited-' + suffix, short, title);
const pages = new Map<number, string>();
for (const [short, title, ranges] of groups) {
  const key = 'cited-' + ranges.split(/[- ]/)[0];
  addSummary(key, short, title);
  for (const range of ranges.split(' ')) {
    const [a, b = a] = range.split('-').map(Number);
    for (let i = a; i <= b; i++) pages.set(i, key);
  }
}
// A table number, figure identifier or year following a page list is not a page.
export function citedPages(locator: string) {
  const pagesPart =
    locator.match(/^pp?\.\s*(\d+(?:[–-]\d+)?(?:,\s*\d+(?:[–-]\d+)?)*)/i)?.[1] ??
    '';
  const values: number[] = [];
  for (const item of pagesPart.split(/,\s*/)) {
    if (!item) continue;
    const [a, b = a] = item.split(/[–-]/).map(Number);
    if (!Number.isInteger(a) || a < 1 || b > 896 || a > b)
      throw new Error('Invalid page reference ' + locator);
    for (let i = a; i <= b; i++) values.push(i);
  }
  return values;
}
// The stable concept resolves a shared leaf without putting editorial locators
// into the reader. A bare mixed page is insufficient to identify a work.
function onPage(
  page: number,
  list: number[],
  locator: string,
  card: string,
): string | undefined {
  const [section, topic, item] = card.split('/');
  switch (page) {
    case 5:
    case 708:
    case 709:
    case 714:
    case 725:
    case 726:
      // Recognition aids alone have no specific publication credit.
      if (
        [
          'anxiety/assessment/mnemonic',
          'sleep/narcolepsy-tests/mnemonic',
          'sleep/rbd/recall',
        ].includes(card)
      )
        return;
      break;
    case 110:
      if (item === 'a1c') return 'cited-cda13';
      break;
    case 129:
      if (/Table 5\b/.test(locator)) return 'cited-cchs12';
      if (/Table 6\b/.test(locator)) return 'cited-cchs11';
      if (topic === 'burden' && item === 'cost') return;
      break;
    case 141:
      if (/Table 6\b/.test(locator)) return 'cited-lam09';
      break;
    case 149:
      // The top of the page continues an unattributed anaesthesia checklist.
      if (
        !['stimulation', 'neuromodulation', 'magnetic', 'other'].includes(topic)
      )
        return;
      break;
    case 158:
      if (topic === 'anxious-comorbidity' || list.includes(159))
        return 'cited-159';
      if (
        topic === 'late-treatment' ||
        topic === 'late-life' ||
        list.includes(157)
      )
        return 'cited-127';
      return;
    case 168:
      if (section === 'depression') return 'cited-127';
      if (section === 'bipolar') return 'cited-81';
      return;
    case 184:
      if (topic === 'screening' && item === 'cutoff') return;
      break;
    case 186:
      if (topic === 'anticonvulsants' && item === 'structural')
        return 'cited-preg-lamotrigine';
      break;
    case 187:
      if (topic === 'other-exposures' && item === 'methylphenidate')
        return 'cited-preg-stimulant';
      break;
    case 215:
      if (item === 'schizotypal') return 'cited-schizotypal';
      if (item === 'post') return 'cited-post-psychosis';
      if (section === 'psychosis' || list.includes(214) || list.includes(216))
        return 'cited-213';
      return;
    case 320:
      if (list.includes(319) && !list.includes(321)) return;
      break;
    case 368:
      if (topic === 'bc-pathway' || /BC summary/.test(locator))
        return 'cited-369';
      if (section === 'eating' || list.includes(367)) return 'cited-365';
      return;
    case 432:
      // Treatment boxes are outside the DSM diagnostic table.
      if (topic === 'frontotemporal' && ['enhancers', 'target'].includes(item))
        return;
      if (topic === 'vascular-treatment')
        return item === 'enhancers' ? 'cited-471' : undefined;
      if (
        topic === 'lewy-bodies' &&
        ['risk-drugs', 'support', 'cholinergic'].includes(item)
      )
        return;
      break;
    case 439:
      if (topic === 'lewy-bodies' && item === 'risk') return 'cited-556';
      break;
    case 469:
      if (topic === 'deliriants')
        return ['balance', 'inflammation'].includes(item)
          ? 'cited-delirium-lecture'
          : undefined;
      if (section === 'pharmacology') return;
      break;
    case 470:
      if (topic === 'deliriants') {
        if (['sum', 'high', 'medium', 'low', 'threshold'].includes(item))
          return 'cited-anticholinergic';
        if (['balance', 'inflammation'].includes(item)) return;
      }
      break;
    case 476:
      if (topic === 'delirium-risk') return;
      if (
        topic === 'deprescribing-antipsychotics' ||
        topic === 'hypnotics' ||
        topic === 'bpsd'
      )
        return 'cited-477';
      break;
    case 477:
      if (topic === 'deprescribing-antipsychotics' || list.includes(476))
        return 'cited-477';
      if (topic === 'advanced-care' || topic === 'case-finding')
        return 'cited-screen-cognition';
      return;
    case 478:
      if (
        [
          'case-finding',
          'cognitive-testing',
          'cognition-scales',
          'early-change',
        ].includes(topic)
      )
        return 'cited-screen-cognition';
      break;
    case 491:
      if (
        [
          'cognition-scales',
          'advanced-care',
          'enhancers',
          'stopping-enhancers',
          'deprescribing-antipsychotics',
        ].includes(topic)
      )
        return 'cited-478';
      if (topic === 'bpsd-evidence' && item === 'catie') return 'cited-478';
      if (!topic) return;
      break;
    case 496:
      if (topic === 'bpsd-evidence') return 'cited-496';
      if (topic === 'dice' || topic === 'agitation-drugs' || list.includes(495))
        return 'cited-491';
      return;
    case 499:
      if (topic === 'frontotemporal' || list.includes(500)) return 'cited-500';
      if (
        topic?.startsWith('parkinson') ||
        topic === 'older-scales' ||
        list.includes(498)
      )
        return 'cited-497';
      return;
    case 500:
      if (
        topic === 'aphasia-memory' ||
        topic === 'secondary-cognition' ||
        topic === 'sensation'
      )
        return 'cited-ks-charts';
      if (topic === 'frontotemporal' || list.includes(499)) return 'cited-500';
      return;
    case 548:
      if (section === 'studies' || item === 'catie') return;
      if (topic === 'clozapine') {
        if (item === 'comparison') return 'cited-825';
        if (['resistance', 'limits'].includes(item))
          return 'cited-clozapine-trials';
      }
      break;
    case 550:
      if (topic === 'clozapine-anc' || topic === 'clozapine-follow-up')
        return 'cited-clozapine-anc';
      break;
    case 555:
      if (topic === 'prolactin' && item === 'pituitary')
        return 'cited-pituitary';
      if (topic === 'prolactin-workup' && item === 'screen')
        return 'cited-prolactin-screen';
      return;
    case 617:
      if (topic === 'borderline-course') {
        if (
          [
            'heterogeneity',
            'biology',
            'genes',
            'clinical',
            'familial',
          ].includes(item)
        )
          return 'cited-bpd-review';
        if (item === 'self-harm') return 'cited-bpd-course';
      }
      if (topic === 'borderline' && item === 'suicide')
        return 'cited-bpd-review';
      if (
        (topic === 'borderline' && item === 'prevalence') ||
        (topic === 'personality' && item === 'clinical')
      )
        return 'cited-bpd-course';
      if (
        section === 'epidemiology' &&
        ['genetics', 'biology', 'heritability'].includes(item)
      )
        return 'cited-bpd-review';
      if (
        ['therapies', 'therapy-methods'].includes(topic) ||
        (topic === 'adjuncts' && item === 'frequency')
      )
        return 'cited-bpd-management';
      if (
        topic === 'prescribing-evidence' &&
        ['placebo', 'lamotrigine', 'eligibility'].includes(item)
      )
        return 'cited-bpd-management';
      if (
        ['adjuncts', 'prescribing-evidence'].includes(topic) &&
        [
          'cochrane',
          'olanzapine',
          'agents',
          'omega',
          'ssri',
          'antipsychotics',
          'stabilizers',
        ].includes(item)
      )
        return 'cited-bpd-drugs';
      return;
    case 618:
      if (topic === 'longitudinal' || topic === 'dimensional')
        return 'cited-pd-life';
      if (topic === 'borderline' || topic === 'borderline-course')
        return 'cited-bpd-course';
      return;
    case 619:
      if (
        topic === 'longitudinal' ||
        topic === 'dimensional' ||
        /Table 1\b/.test(locator)
      )
        return 'cited-pd-life';
      if (section === 'personality') return 'cited-pd-treatment';
      return;
    case 620:
      return 'cited-pd-treatment';
    case 621:
      if (topic === 'treatment-principles') {
        if (
          [
            'schizoid',
            'paranoid',
            'histrionic',
            'narcissistic',
            'dependent',
          ].includes(item)
        )
          return 'cited-556';
        if (item === 'children') return;
        return 'cited-pd-treatment';
      }
      if (['prescribing-evidence', 'adjuncts'].includes(topic))
        return 'cited-bpd-comparison';
      return;
    case 654:
      if (
        ['oat', 'opioid-taper', 'opioid-support', 'opioid-naltrexone'].includes(
          topic,
        )
      )
        return 'cited-crism-oat';
      break;
    case 658:
    case 811:
      if (/, CMA\b/.test(locator)) return 'cited-cma-cannabis';
      if (/, CRISM\b/.test(locator)) return 'cited-lower-risk';
      if (/, Health Canada\b/.test(locator)) return 'cited-812';
      if (!/, CFPC\b/.test(locator) && topic !== 'fibromyalgia-limits') return;
      break;
    case 690:
      if (
        topic === 'gender-course' ||
        (topic === 'gender' && item !== 'orientation')
      )
        return 'cited-691';
      if (
        topic === 'gender-assessment' ||
        topic === 'inclusive-practice' ||
        item === 'orientation'
      )
        return 'cited-690';
      return;
    case 693:
      if (topic === 'hormone-planning') return 'cited-sherbourne';
      if (
        [
          'gender-assessment',
          'gender-surgery',
          'feminizing',
          'masculinizing',
        ].includes(topic) ||
        /Table 2\b/.test(locator)
      )
        return 'cited-691';
      return;
    case 694:
      if (
        topic === 'hormone-planning' ||
        (topic === 'puberty' && item === 'referral')
      )
        return 'cited-sherbourne';
      if (
        topic === 'gender-surgery' &&
        ['chest', 'gonadal', 'role', 'ontario'].includes(item)
      )
        return 'cited-691';
      if (
        ['gender', 'puberty', 'inclusive-practice', 'gender-surgery'].includes(
          topic,
        )
      )
        return 'cited-aap-gender';
      return;
    case 750:
      if (topic === 'functional-seizures') return 'cited-556';
      return;
    case 751:
      if (['factitious', 'factitious-care', 'imposed'].includes(topic)) return;
      break;
    case 755:
      if (topic === 'conscience') return 'cited-cpa-religion';
      break;
    case 757:
      if (section === 'sexuality' || list.includes(756)) return 'cited-755';
      break;
    case 759:
      if (section === 'trauma' || list.includes(758)) return 'cited-757';
      if (topic === 'access') return 'cited-cpa-restraints';
      break;
    case 761:
      if (topic === 'collaborative' || list.includes(760)) return 'cited-759';
      break;
    case 764:
      if (section === 'psychotherapy') return 'cited-cpa-psychotherapy';
      break;
    case 765:
    case 766:
      if (topic === 'research') return 'cited-cpa-phase4';
      break;
    case 770:
      if (topic === 'testimony') return 'cited-cpa-testimony';
      if (topic === 'stigma') return 'cited-771';
      break;
    case 772:
      if (topic === 'loyalty')
        return item === 'sexual' ? 'cited-cpa-boundaries' : 'cited-773';
      break;
    case 774:
      if (topic === 'loyalty')
        return item === 'exploit' ? undefined : 'cited-cpa-torture';
      if (topic === 'clinical-training') return 'cited-cpa-training';
      if (topic === 'international-graduates') return;
      break;
    case 775:
      if (topic !== 'trainee-safety' && list.includes(776)) return 'cited-776';
      break;
    case 777:
      if (topic === 'clinical-training') return;
      if (section === 'emergencies' || topic === 'trainee-safety')
        return 'cited-cpa-emergency';
      if (
        [
          'culture',
          'cultural-training',
          'indigenous-care',
          'interpreting',
        ].includes(topic)
      )
        return 'cited-cpa-culture';
      break;
    case 778:
      if (topic === 'media') return 'cited-779';
      if (topic === 'gender-training') return 'cited-cpa-gender';
      break;
    case 779:
    case 780:
      if (topic === 'cannabis-youth') return 'cited-cpa-cannabis';
      if (topic === 'privacy') return 'cited-cpa-border';
      if (topic === 'access') return 'cited-cpa-indirect';
      break;
    case 781:
      if (topic === 'corrections')
        return list.includes(780) ? 'cited-780' : 'cited-cpa-corrections';
      break;
    case 782:
      if (topic === 'protect') return 'cited-cpa-protect';
      if (topic === 'drug-coverage') return 'cited-781';
      break;
    case 783:
      if (topic === 'drug-coverage')
        return item === 'prescribe' ? 'cited-cpa-prescribing' : 'cited-781';
      if (topic === 'community') return 'cited-784';
      break;
    case 785:
      if (item === 'indirect' || item === 'parity') return 'cited-cpa-parity';
      break;
    case 791:
      if (/, CPSO\b/.test(locator) || list.includes(790)) return 'cited-790';
      break;
    case 819:
      if (item === 'ontario') return;
      break;
    case 823:
      // The other named trial summaries already have their own direct papers.
      if (card === 'studies/step-bd/smoking') return 'cited-step-bd';
      return;
    case 838:
      if (card === 'medical/parkinson/sequence')
        return 'cited-parkinson-course';
      break;
    case 864:
      if (
        topic === 'embryology' &&
        [
          'primary',
          'secondary',
          'telencephalon',
          'diencephalon',
          'midbrain',
          'hindbrain',
        ].includes(item)
      )
        return 'cited-brain-divisions';
      return;
    case 876:
      if (/Table S1\b/.test(locator) || topic === 'trials')
        return 'cited-attrition';
      return;
  }
  return pages.get(page);
}
export function attributions(locator: string, cardId = '') {
  const list = citedPages(locator);
  const ids = new Set<string>();
  for (const page of list) {
    const id = onPage(page, list, locator, cardId);
    if (id) ids.add(id);
  }
  return [...ids];
}
