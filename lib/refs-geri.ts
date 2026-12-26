function guidance(
  id: number | string,
  short: string,
  title: string,
  note?: string,
) {
  const url =
    typeof id === 'number'
      ? `https://pmc.ncbi.nlm.nih.gov/articles/PMC${id}/`
      : id;
  return { short, title, group: 'Canadian guidance', url, note };
}

function cps(path: string, short: string, title: string) {
  return guidance(
    `https://cps.ca/en/documents/position/${path}`,
    short,
    `Canadian Paediatric Society · ${title}`,
  );
}

export const extra = {
  hcstimweight: guidance(
    'https://dhpp.hpfb-dgpsa.ca/review-documents/resource/SSR1785851855933/',
    'Health Canada · Preschool ADHD',
    'Health Canada · Summary safety review of ADHD stimulants and weight loss in children under six',
    'The safety signal concerns off-label use in children younger than six. The review does not establish an incidence.',
  ),
  dyanavel26: guidance(
    'https://cdn.prod.website-files.com/644104254ee0d7da2a3b90f0/6b0f502aa0e36c9628a60832_DYANAVEL_pm-EN_consolidated%202026.10.21(clean).pdf',
    'Dyanavel XR 2026',
    'Kye Pharmaceuticals · Dyanavel XR amphetamine suspension and tablets · Canadian product monograph',
    'Authorized 21 October 2026.',
  ),
  dexedrine26: guidance(
    'https://knighttx.com/CA/products_info/Dexedrine_EN.pdf',
    'Dexedrine 2026',
    'Knight Therapeutics · Dexedrine and Dexedrine Spansule · Canadian product monograph',
    'Revised 25 February 2026. Distinguish the ADHD and narcolepsy schedules.',
  ),
  biphentin26: guidance(
    'https://www.elvium.ca/wp-content/uploads/Biphentin-ENG-clean-PM-15-July-2026.pdf',
    'Biphentin 2026',
    'Elvium Life Sciences · Biphentin controlled-release methylphenidate · Canadian product monograph',
    'Authorized 15 July 2026.',
  ),
  foquest24: guidance(
    'https://www.elvium.ca/wp-content/uploads/FOQUEST-PM-EN.pdf',
    'Foquest 2024',
    'Elvium Life Sciences · Foquest controlled-release methylphenidate · Canadian product monograph',
    'Revised 23 April 2024.',
  ),
  jornay26: guidance(
    'https://knighttx.com/CA/products_info/JORNAY-PM-en.pdf',
    'Jornay PM 2026',
    'Knight Therapeutics · Jornay PM methylphenidate · Canadian product monograph',
    'Authorized 14 January 2026. The label states both daily and weight-based dose limits.',
  ),
  quillivant26: guidance(
    'https://cdn.prod.website-files.com/644104254ee0d7da2a3b90f0/6adfa262c2c91624b966e088_QuillivantER-en_pristine_23Sep2026_clean.pdf',
    'Quillivant ER 2026',
    'Kye Pharmaceuticals · Quillivant ER oral suspension and chewable tablets · Canadian product monograph',
    'Authorized 23 September 2026. Titration differs by formulation.',
  ),
  hivbc26: guidance(
    'https://bccfe.ca/wp-content/uploads/2026/12/2026.08-Primary-Care-Guidelines.pdf',
    'BC-CfE HIV 2026',
    'BC Centre for Excellence in HIV/AIDS · Primary care guidelines for the management of adults living with HIV/AIDS in British Columbia',
    'August 2026 version. Includes the investigation of cognitive impairment and the role of sustained viral suppression.',
  ),
  cryptobc23: guidance(
    'https://bccfe.ca/wp-content/uploads/2024/04/bc-cfe_cryptococcosis_guidelines_oct2023.pdf',
    'BC-CfE · Cryptococcosis',
    'BC Centre for Excellence in HIV/AIDS · Cryptococcosis, therapeutic guidelines for opportunistic infections',
    'October 2023 guidance on HIV-associated disease. Timing recommendations for antiretroviral therapy refer specifically to cryptococcal meningitis.',
  ),
  nitoman20: guidance(
    'https://bauschhealth.ca/wp-content/uploads/pdf/Nitoman%20PM-E-2020-10-01.pdf',
    'Nitoman 2020',
    'Bausch Health Canada · Nitoman, tetrabenazine · Canadian product monograph',
    'Revised 1 October 2020. Control 243154. Use under clinicians experienced in hyperkinetic movement disorders.',
  ),
  zavesca22: guidance(
    'https://www.jnjlabels.com/ca/content/labelling/ZAVESCA/zavesca_cpm.pdf',
    'Zavesca 2022',
    'Janssen Canada · Zavesca, miglustat · Canadian product monograph',
    'Revised 17 January 2022. Control 255321. The Niemann–Pick C and Gaucher indications have different age groups and doses.',
  ),
  cuprimine19: guidance(
    'https://bauschhealth.ca/wp-content/uploads/pdf/Cuprimine%20PM-E-2019-12-12.pdf',
    'Cuprimine 2019',
    'Bausch Health Canada · Cuprimine, penicillamine · Canadian product monograph',
    'Revised 12 December 2019. Control 231720. Indication-specific instructions for Wilson disease.',
  ),
  phacsyph24: guidance(
    'https://www.canada.ca/en/public-health/services/infectious-diseases/sexual-health-sexually-transmitted-infections/canadian-guidelines/syphilis/screening-diagnostic-testing.html',
    'PHAC · Syphilis testing',
    'Public Health Agency of Canada · Syphilis guide, screening and diagnostic testing',
    'Page dated 16 February 2024. Compare the later Canadian Public Health Laboratory Network recommendations for isolated ocular or auditory disease.',
  ),
  phacsyph26: guidance(
    'https://www.canada.ca/en/public-health/services/infectious-diseases/sexual-health-sexually-transmitted-infections/canadian-guidelines/syphilis/treatment-follow-up.html',
    'PHAC · Syphilis follow-up',
    'Public Health Agency of Canada · Syphilis guide, treatment and follow-up',
    'Page updated 8 June 2026. It covers specialist referral and follow-up for neurosyphilis. Specific antimicrobial regimens for neurosyphilis are outside its scope.',
  ),
  phaclyme26: guidance(
    'https://www.canada.ca/en/public-health/services/diseases/lyme-disease/health-professionals-lyme-disease.html',
    'PHAC · Lyme disease',
    'Public Health Agency of Canada · Lyme disease for health professionals',
    'Page updated 3 July 2026. Clinical signs, treatment approach and laboratory testing in Canada.',
  ),
  bcb1223: guidance(
    'https://www2.gov.bc.ca/gov/content/health/practitioner-professional-resources/bc-guidelines/vitamin-b12',
    'BC · Cobalamin 2023',
    'British Columbia · Cobalamin (vitamin B12) and folate deficiency',
    'Provincial guideline revised 18 January 2023. Adult replacement strategies are organized by cause and clinical presentation.',
  ),
  bcthy18: guidance(
    'https://www2.gov.bc.ca/gov/content/health/practitioner-professional-resources/bc-guidelines/thyroid-testing',
    'BC · Thyroid 2018',
    'British Columbia · Thyroid function testing in the diagnosis and monitoring of thyroid function disorder',
    'Provincial guideline effective 24 October 2018. Distinguishes primary thyroid disease, pituitary disease and severe non-thyroidal illness.',
  ),
  cpaclerk1: {
    ...guidance(
      12411472,
      'CPA · Clerkship I',
      'Sadek et al. · Psychiatric training during clerkship, teaching and learning',
      'CPA position paper published online in September 2025 and in the March 2026 journal. Undergraduate teaching guidance.',
    ),
    group: 'CPA position papers',
  },
  cpaclerk2: {
    ...guidance(
      12531189,
      'CPA · Clerkship II',
      'Sadek et al. · Psychiatric training during clerkship, assessment and evaluation',
      'CPA position paper published online in October 2025 and in the April 2026 journal. Undergraduate teaching guidance.',
    ),
    group: 'CPA position papers',
  },
  kidsculture: guidance(
    'https://kidsnewtocanada.ca/culture/How-Culture-Influences-Health',
    'CPS 2025 · Culture',
    'Canadian Paediatric Society · Caring for Kids New to Canada, How culture influences health, February 2025',
  ),
  kidsadapt: guidance(
    'https://kidsnewtocanada.ca/culture/adaptation',
    'CPS 2025 · Adaptation',
    'Canadian Paediatric Society · Caring for Kids New to Canada, Adaptation and acculturation, February 2025',
  ),
  kidssafe: guidance(
    'https://kidsnewtocanada.ca/culture/cultural-safe',
    'CPS 2025 · Cultural safety',
    'Canadian Paediatric Society · Caring for Kids New to Canada, Providing culturally safe care, February 2025',
  ),
  kidsinterp: guidance(
    'https://kidsnewtocanada.ca/care/interpreters',
    'CPS 2025 · Interpreters',
    'Canadian Paediatric Society · Caring for Kids New to Canada, Using interpreters in health care settings, December 2025',
  ),
  ontariopsy15: {
    ...guidance(
      4467956,
      'Anderson et al. 2015',
      'Incidence of psychotic disorders among first-generation immigrants and refugees in Ontario',
      'Western University, ICES, CAMH and collaborators. Retrospective cohort cited by Kirmayer et al. Adjusted estimates from the published abstract.',
    ),
    group: 'Canadian clinical reviews',
  },
  cpasud24training: {
    ...guidance(
      11107441,
      'CPA · Addictions 2024 II',
      'Crockford et al. · Training in substance use disorders, Part 2, updated curriculum guidelines',
      'The proposed curriculum and stage targets supplement Royal College requirements. Drug recommendations should be read with the relevant Canadian treatment guidelines.',
    ),
    group: 'CPA position papers',
  },
  cpasud24practice: {
    ...guidance(
      11107443,
      'CPA · Addictions 2024 I',
      'Bahji et al. · Training in substance use disorders, Part 1, overview of clinical practice recommendations',
    ),
    group: 'CPA position papers',
  },
  cpasud15training: {
    ...guidance(
      4679171,
      'CPA · Addictions 2015 II',
      'Crockford et al. · Training in substance-related and addictive disorders, Part 2',
      'Historical curriculum. Revised by Crockford et al. in 2024.',
    ),
    group: 'CPA position papers',
  },
  cpasud15practice: {
    ...guidance(
      4679170,
      'CPA · Addictions 2015 I',
      'Fleury et al. · Training in substance-related and addictive disorders, Part 1',
      'Historical comparisons only. Revised by Bahji et al. in 2024.',
    ),
    group: 'CPA position papers',
  },
  cpaculture21: {
    ...guidance(
      7918872,
      'CPA · Cultural psychiatry 2021',
      'Kirmayer et al. · Guidelines for training in cultural psychiatry',
      'Published online in 2020 and in the February 2021 journal. Historical educational guidance under the CPA’s five-year review policy.',
    ),
    group: 'CPA position papers',
  },
  cpaimg18: {
    ...guidance(
      5894917,
      'CPA · IMG training 2018',
      'Kirmayer et al. · International medical graduates in psychiatry, cultural issues in training and continuing professional development',
      'Historical position paper on educational support. Certification routes and eligibility are separate issues.',
    ),
    group: 'CPA position papers',
  },
  cpapgy15: {
    ...guidance(
      4501588,
      'CPA · PGY-1 2015',
      'Husarewycz et al. · Medical training in psychiatric residency, the PGY-1 experience',
      'Historical 2014 update published in 2015. The time-based requirements preceded Competence by Design.',
    ),
    group: 'CPA position papers',
  },
  rcroles26: {
    ...guidance(
      'https://www.royalcollege.ca/en/standards-and-accreditation/canmeds.html',
      'CanMEDS 2026',
      'Royal College · CanMEDS 2026 framework and roles',
    ),
    group: 'Canadian ethics & practice',
  },
  rcphase26: {
    ...guidance(
      'https://www.royalcollege.ca/en/standards-and-accreditation/canmeds/about-framework/implementation.html',
      'CanMEDS · Transition',
      'Royal College · Implementing CanMEDS 2026',
      'Discipline-specific implementation begins in 2027. Existing standards remain in effect until replacements are approved and published.',
    ),
    group: 'Canadian ethics & practice',
  },
  rcroles15: {
    ...guidance(
      'https://www.royalcollege.ca/content/dam/document/standards-and-accreditation/2015-canmeds-framework-reduced-e.pdf',
      'CanMEDS 2015',
      'Royal College · CanMEDS 2015 Physician Competency Framework',
      'The 2015 framework remains relevant until the revised discipline standards take effect.',
    ),
    group: 'Canadian ethics & practice',
  },
  rcpsy20: {
    ...guidance(
      'https://www.royalcollege.ca/content/dam/documents/ibd/psychiatry/psychiatry-competencies-e.pdf',
      'Royal College · Psychiatry 2020',
      'Psychiatry competencies · 2020 version 1',
      'Competencies for residents who began training on or after July 1, 2020. Read alongside the training experiences that apply to the entry cohort.',
    ),
    group: 'Canadian ethics & practice',
  },
  rcpsyexp26: {
    ...guidance(
      'https://www.royalcollege.ca/content/dam/documents/ibd/psychiatry/psychiatry-training-experiences-e.pdf',
      'Royal College · Training 2026',
      'Psychiatry training experiences · 2026 version 2',
      'For residents starting on or after July 1, 2026. The document distinguishes required, recommended and optional experiences.',
    ),
    group: 'Canadian ethics & practice',
  },
  cpspfnd13: {
    ...guidance(
      'https://cpsp.cps.ca/uploads/publications/Results-2013.pdf',
      'CPSP 2013 · Surveillance',
      'Canadian Paediatric Surveillance Program · Conversion disorder in children and youth, final report',
      'Krasnik et al., CPSP 2013 Results, pp. 23–25. National surveillance from September 2011 to August 2013.',
    ),
    group: 'Canadian clinical reviews',
  },
  kelty22: {
    ...guidance(
      'https://keltymentalhealth.ca/sites/default/files/resources/Clonidine_MedicationSheet2022.pdf',
      'Kelty 2022 · Clonidine',
      'BC Children’s Hospital · Kelty Mental Health Resource Centre, clonidine medication sheet, April 2022',
    ),
    group: 'Canadian clinical reviews',
  },
  refmtl22: {
    ...guidance(
      8747364,
      'Sainte-Justine 2022',
      'Proulx-Cabana et al. · Initial inpatient management of adolescents admitted with severe anorexia nervosa',
      'Montreal hospital team review and proposed admission protocol. The narrative and Appendix A differ on eligibility, phosphate and thiamine.',
    ),
    group: 'Canadian clinical references',
  },
  refont22: {
    ...guidance(
      9315141,
      'Trillium 2022',
      'Staab et al. · Rapid refeeding in anorexia nervosa',
      'Single-centre Canadian before-and-after study of a change in an adult eating disorder programme.',
    ),
    group: 'Canadian clinical references',
  },
  bedca22: {
    ...guidance(
      9197289,
      'Can Fam Physician 2022',
      'Keshen et al. · Binge eating disorder, updated overview for primary care practitioners',
      'Canadian clinical review. An unrestricted educational grant from the lisdexamfetamine manufacturer supported editing and administration. Several authors reported honoraria.',
    ),
    group: 'Canadian clinical references',
  },
  ed20: guidance(
    6995106,
    'Canadian ED 2020',
    'Treatment of children and adolescents with eating disorders',
  ),
  ed25: guidance(
    12306118,
    'Transitions 2025',
    'Transitions for youth and young adults with eating disorders and other mental health conditions',
  ),
  cpsed24: cps(
    'eating-disorders',
    'CPS 2024 · Eating disorders',
    'Community management of paediatric eating disorders',
  ),
  cpsdiet25: cps(
    'dieting-in-adolescence',
    'CPS 2025 · Dieting',
    'The dangers of dieting in adolescence',
  ),
  cpsid26: cps(
    'Assessing-GDD-IDD',
    'CPS 2026 · GDD & IDD',
    'Assessment of global developmental delay and intellectual developmental disorder',
  ),
  cpssleep25: cps(
    'sleep-matters-ndds',
    'CPS 2025 · Sleep',
    'Supporting sleep in youth with neurodevelopmental disabilities',
  ),
  cpsliteracy24: cps(
    'literacy-in-school-aged-children',
    'CPS 2024 · Literacy',
    'Literacy in school-aged children',
  ),
  cpsdcd21: cps(
    'developmental-coordination-disorder',
    'CPS 2021 · DCD',
    'Assessment, diagnosis and management of developmental coordination disorder',
  ),
  cpsasdearly: cps(
    'asd-early-detection',
    'CPS 2019 · Early detection',
    'Early detection of autism in young children',
  ),
  cpsasdassess: cps(
    'asd-diagnostic-assessment',
    'CPS 2019 · Autism assessment',
    'Standards of diagnostic assessment for autism spectrum disorder',
  ),
  cpsasdcare: cps(
    'asd-post-diagnostic-management',
    'CPS 2019 · Autism support',
    'Post-diagnostic management and follow-up care for autism spectrum disorder',
  ),
  caddra22: guidance(
    9406006,
    'CADDRA 2022',
    'Psychosocial interventions for ADHD · CADDRA Guidelines Work Group systematic review and meta-analysis',
  ),
  ccc5: guidance(
    7984031,
    'CCCDTD5',
    'Fifth Canadian Consensus Conference on the Diagnosis and Treatment of Dementia · Recommendations',
  ),
  ccc5prevention: guidance(
    7656906,
    'CCCDTD5 · Risk reduction',
    'Reducing the risk of later-life dementia',
  ),
  ccc5markers: guidance(
    7568425,
    'CCCDTD5 · Early signs',
    'Early noncognitive markers of dementia',
  ),
  ccc5assessment: guidance(
    7657153,
    'CCCDTD5 · Assessment',
    'Early and timely assessment with cognitive, behavioural and functional scales',
  ),
  ccc5research: guidance(
    7446944,
    'CCCDTD5 · Research',
    'Research diagnostic criteria for Alzheimer disease',
  ),
  ccc5imaging: guidance(
    7821956,
    'CCCDTD5 · Investigations',
    'Clinical role of neuroimaging and liquid biomarkers in cognitive impairment',
  ),
  ccc5vascular: guidance(
    7657196,
    'CCCDTD5 · Vascular',
    'Management of vascular cognitive impairment',
  ),
  ccc5support: guidance(
    7657138,
    'CCCDTD5 · Support',
    'Psychosocial and other nonpharmacological supports in dementia',
  ),
  ccc5deprescribe: guidance(
    8802736,
    'CCCDTD5 · Deprescribing',
    'Deprescribing cognitive enhancers in dementia',
  ),
  stroke25: guidance(
    11772713,
    'Canadian Stroke 2025',
    'Canadian Stroke Best Practice Recommendations · Vascular cognitive impairment',
    'Seventh edition, 2024 update published in 2025.',
  ),
  ccsmh25: guidance(
    11882202,
    'CCSMH 2025 · BPSD',
    'Assessment and management of behavioural and psychological symptoms of dementia',
    'Canadian Coalition for Seniors’ Mental Health. The 2024 guideline was published in journal form in 2025.',
  ),
  ccsmhanx: guidance(
    'https://ccsmh.ca/wp-content/uploads/2025/03/DIGITAL-ENG-CCSMH-Anxiety-Clinical-Guidelines-3-25.pdf',
    'CCSMH 2024 · Anxiety',
    'Assessment and treatment of anxiety in older adults',
  ),
  ccsmhisolation: guidance(
    'https://ccsmh.ca/wp-content/uploads/2024/04/DIGITAL-ENG-CCSMH-Clinical-Guidelines-SOCIAL-ISOLATION-FINAL.pdf',
    'CCSMH 2024 · Loneliness',
    'Social isolation and loneliness in older adults',
  ),
  ccsmhmdd: guidance(
    'https://ccsmh.ca/wp-content/uploads/2021/06/CCSMH_Depression_Guidelines_FINAL_EN.pdf',
    'CCSMH 2021 · Depression',
    'Prevention, assessment and treatment of depression among older adults',
  ),
  ccsmhdelirium: guidance(
    'https://ccsmh.ca/wp-content/uploads/2016/03/2014-ccsmh-Guideline-Update-Delirium.pdf',
    'CCSMH 2014 · Delirium',
    'Assessment and treatment of delirium · 2014 update',
  ),
  cpsfamilies: guidance(
    3804638,
    'CPS 2013 · Separation',
    'Supporting the mental health of children and youth of separating parents',
  ),
  cpsenuresis: guidance(
    10517245,
    'CPS 2023 · Enuresis',
    'Evaluation and management of enuresis in the general paediatric setting',
  ),
  cpssuicide: cps(
    'suicidal-ideation-and-behaviour',
    'CPS 2019 · Suicide',
    'Suicidal ideation and behaviour, reaffirmed in 2024',
  ),
  cpsscreens: cps(
    'screen-time-and-preschool-children',
    'CPS 2022 · Screens',
    'Screen time and preschool children',
  ),
  cpscannabis: cps(
    'cannabis-children-and-youth',
    'CPS 2017 · Cannabis',
    'Cannabis and Canada’s children and youth, reaffirmed in 2026',
  ),
  disruptive15: guidance(
    4344948,
    'Canadian guidelines 2015',
    'Pharmacotherapy for disruptive and aggressive behaviour in children and adolescents with ADHD, oppositional defiant disorder or conduct disorder',
  ),
  parkinson19: guidance(
    6733687,
    'Parkinson 2019',
    'Canadian guideline for Parkinson disease',
  ),
  als20: guidance(
    7683000,
    'ALS 2020',
    'Canadian best practice recommendations for the management of amyotrophic lateral sclerosis',
  ),
  ccnaimaging: guidance(
    'https://doi.org/10.1017/cjn.2024.338',
    'CCNA · Imaging',
    'Recommendations on imaging in the context of Alzheimer’s disease-modifying therapies from the CCNA Imaging Workgroup',
    'Published online in 2024.',
  ),
  ccmg23: guidance(
    10313961,
    'CCMG 2023',
    'Genetic and metabolic investigations for neurodevelopmental disorders · Canadian College of Medical Geneticists',
  ),
  cpslearning: guidance(
    11840244,
    'CPS 2024 · Learning',
    'Evaluating and caring for children with a suspected learning disorder in community practice',
  ),
  sickkidspans: {
    ...guidance(
      6462125,
      'SickKids · PANDAS',
      'PANDAS/PANS in childhood · Controversies and evidence',
      'Review by Wilbur and colleagues, Hospital for Sick Children, Toronto.',
    ),
    group: 'Canadian clinical reviews',
  },
  ottaward: {
    ...guidance(
      6174731,
      'Ottawa · Rapid dementia',
      'An evaluation of rapidly progressive dementia culminating in a diagnosis of Creutzfeldt–Jakob disease',
      'Clinical review with a case report from the University of Ottawa and Ottawa Hospital Research Institute.',
    ),
    group: 'Canadian clinical reviews',
  },
  cpsconstipation: guidance(
    3225480,
    'CPS 2011 · Constipation',
    'Managing functional constipation in children',
    'Historical Canadian Paediatric Society review.',
  ),
  cpsadhd18: guidance(
    6199639,
    'CPS 2018 · ADHD care',
    'ADHD in children and youth, Part 2 · Treatment',
    'Historical publication. The current CPS website marks the statement as retired.',
  ),
  cpsadhdcond: guidance(
    6199634,
    'CPS 2018 · ADHD overlap',
    'ADHD in children and youth, Part 3 · Assessment and treatment with comorbid ASD, ID, or prematurity',
    'Historical Canadian Paediatric Society publication.',
  ),
  camhadhd: guidance(
    'https://www.camh.ca/en/professionals/treating-conditions-and-disorders/adult-adhd/adult-adhd---treatment/adult-adhd---pharmacotherapy',
    'CAMH · Adult ADHD',
    'Adult ADHD · Pharmacotherapy',
    'Adapted from Psychiatry in Primary Care (2019) with the historical CADDRA 2018 table.',
  ),
  cpscardiac: guidance(
    2806076,
    'Canadian cardiac review',
    'Cardiac risk assessment before the use of stimulant medications in children and youth',
    'Joint Canadian position statement published in 2009.',
  ),
  caddra26: guidance(
    'https://attentiondeficit-info.com/wp-content/uploads/2026/07/CADDRA_ADHD-Medication-Chart_May2026.pdf',
    'CADDRA 2026',
    'Guide to ADHD pharmacological treatments in Canada · May 2026',
    'Bilingual CADDRA chart hosted by Dr Annick Vincent, developer of the original sheet with Université Laval. Verify current product monographs for individual decisions.',
  ),
  cpsanx22: cps(
    'anxiety-in-children-and-youth-management',
    'CPS 2022 · Anxiety',
    'Anxiety in children and youth, Part 2 · The management of anxiety disorders',
  ),
  fasd16: guidance(
    4754181,
    'Canadian FASD 2016',
    'Fetal alcohol spectrum disorder · A guideline for diagnosis across the lifespan',
  ),
  angelman: {
    ...guidance(
      12334819,
      'SickKids · Angelman',
      'Outcomes after tonsillectomy in children with Angelman syndrome',
      'SickKids and University of Ottawa. The introduction describes recognition and assessment.',
    ),
    group: 'Canadian clinical reviews',
  },
  prader: {
    ...guidance(
      9208313,
      'SickKids · Prader–Willi',
      'Proteins and proteases of Prader–Willi syndrome · A comprehensive review and perspectives',
      'Hospital for Sick Children and University of Ottawa.',
    ),
    group: 'Canadian clinical reviews',
  },
  imprinted: {
    ...guidance(
      1288168,
      'UAlberta · Imprinting',
      'Identification of novel imprinted transcripts in the Prader–Willi syndrome and Angelman syndrome deletion region',
      'Department of Medical Genetics, University of Alberta.',
    ),
    group: 'Canadian clinical reviews',
  },
  williams: {
    ...guidance(
      4247780,
      'SFU · Williams syndrome',
      'Cognitive-behavioral phenotypes of Williams syndrome are associated with genetic variation in the GTF2I gene, in a healthy population',
      'Simon Fraser University and University of Alberta. The background summarizes the behavioural phenotype.',
    ),
    group: 'Canadian clinical reviews',
  },
  williamssystem: {
    ...guidance(
      4317206,
      'SickKids · Williams syndrome',
      'Williams syndrome presenting with findings consistent with Alagille syndrome',
      'Hospital for Sick Children and University of Toronto. The introduction summarizes the phenotype.',
    ),
    group: 'Canadian clinical reviews',
  },
  williamspsych: {
    ...guidance(
      11698793,
      'Toronto · Williams syndrome',
      'Levodopa-responsive dystonia, parkinsonism, and treatment-resistant schizoaffective disorder in Williams syndrome',
      'University Health Network, CAMH and University of Toronto.',
    ),
    group: 'Canadian clinical reviews',
  },
  xfragile: {
    ...guidance(
      8153138,
      'Sherbrooke · Fragile X',
      'An “Omic” overview of Fragile X syndrome',
      'Université de Sherbrooke.',
    ),
    group: 'Canadian clinical reviews',
  },
  rett: {
    ...guidance(
      10886956,
      'McGill · Rett syndrome',
      'Rett syndrome and the role of MECP2 · Signaling to clinical trials',
    ),
    group: 'Canadian clinical reviews',
  },
  rettmales: {
    ...guidance(
      7859524,
      'UVic · Rett syndrome',
      'MeCP2 · The genetic driver of Rett syndrome epigenetics',
      'University of Victoria and University of Toronto.',
    ),
    group: 'Canadian clinical reviews',
  },
  del22: {
    ...guidance(
      4526275,
      'Toronto · 22q11.2',
      'Practical guidelines for managing adults with 22q11.2 deletion syndrome',
      'University Health Network, CAMH and University of Toronto clinicians with international collaborators.',
    ),
    group: 'Canadian clinical reviews',
  },
  lesch: {
    ...guidance(
      5131334,
      'McGill · Lesch–Nyhan',
      'Lesch–Nyhan syndrome · Models, theories and therapies',
      'Douglas Hospital Research Institute and McGill University.',
    ),
    group: 'Canadian clinical reviews',
  },
  smith: {
    ...guidance(
      10453904,
      'UHN · Smith–Magenis',
      'Intellectual and behavioral phenotypes of Smith–Magenis syndrome',
      'International research collaboration including the Dalglish Family 22q Clinic, University Health Network, Toronto.',
    ),
    group: 'Canadian clinical reviews',
  },
  tsc: {
    ...guidance(
      10970281,
      'McMaster · TSC',
      'The genetics of tuberous sclerosis complex and related mTORopathies · Current understanding and future directions',
    ),
    group: 'Canadian clinical reviews',
  },
  nf1: {
    ...guidance(
      9111519,
      'SickKids · NF1',
      'Optic pathway glioma in children with neurofibromatosis type 1',
      'Hospital for Sick Children, Toronto.',
    ),
    group: 'Canadian clinical reviews',
  },
  alzdown: {
    ...guidance(
      'https://alzheimer.ca/en/about-dementia/other-types-dementia/conditions-related-dementia/down-syndrome',
      'ASC · Down syndrome',
      'Alzheimer Society of Canada · Down syndrome',
    ),
    group: 'Canadian clinical reviews',
  },
  nfcan: {
    ...guidance(
      10500831,
      'Canada · NF1 and NF2',
      'Incidence and prevalence of neurofibromatosis type 1 and 2 · A systematic review and meta-analysis',
    ),
    group: 'Canadian clinical reviews',
  },
  alzcbs: {
    ...guidance(
      'https://alzheimer.ca/en/about-dementia/other-types-dementia/rare-types-dementia/corticobasal-syndrome',
      'ASC · Corticobasal syndrome',
      'Alzheimer Society of Canada · Corticobasal syndrome',
    ),
    group: 'Canadian clinical reviews',
  },
  alzcjd: {
    ...guidance(
      'https://alzheimer.ca/en/about-dementia/other-types-dementia/rare-types-dementia/creutzfeldt-jakob-disease',
      'ASC · Creutzfeldt-Jakob disease',
      'Alzheimer Society of Canada · Creutzfeldt-Jakob disease',
    ),
    group: 'Canadian clinical reviews',
  },
  alzftd: {
    ...guidance(
      'https://alzheimer.ca/en/about-dementia/other-types-dementia/frontotemporal-dementia',
      'ASC · Frontotemporal dementia',
      'Alzheimer Society of Canada · Frontotemporal dementia',
    ),
    group: 'Canadian clinical reviews',
  },
  alzdona: {
    ...guidance(
      'https://alzheimer.ca/en/about-dementia/dementia-treatment-options-developments/health-canada-approves-donanemab',
      'ASC · Donanemab',
      'Alzheimer Society of Canada · Health Canada Approves Donanemab',
    ),
    group: 'Canadian clinical reviews',
  },
  alzleca: {
    ...guidance(
      'https://alzheimer.ca/en/about-dementia/dementia-treatment-options-developments/health-canada-approves-lecanemab',
      'ASC · Lecanemab',
      'Alzheimer Society of Canada · Health Canada Approves Lecanemab',
    ),
    group: 'Canadian clinical reviews',
  },
  alzhd: {
    ...guidance(
      'https://alzheimer.ca/en/about-dementia/other-types-dementia/rare-types-dementia/huntington-disease',
      'ASC · Huntington disease',
      'Alzheimer Society of Canada · Huntington disease',
    ),
    group: 'Canadian clinical reviews',
  },
  alzlate: {
    ...guidance(
      'https://alzheimer.ca/en/about-dementia/other-types-dementia/late-nc',
      'ASC · LATE-NC',
      'Alzheimer Society of Canada · LATE-NC',
    ),
    group: 'Canadian clinical reviews',
  },
  alzdlb: {
    ...guidance(
      'https://alzheimer.ca/en/about-dementia/other-types-dementia/lewy-body-dementia',
      'ASC · Lewy body dementia',
      'Alzheimer Society of Canada · Lewy body dementia',
    ),
    group: 'Canadian clinical reviews',
  },
  alzms: {
    ...guidance(
      'https://alzheimer.ca/en/about-dementia/other-types-dementia/rare-types-dementia/multiple-sclerosis',
      'ASC · Multiple sclerosis',
      'Alzheimer Society of Canada · Multiple sclerosis',
    ),
    group: 'Canadian clinical reviews',
  },
  alznpc: {
    ...guidance(
      'https://alzheimer.ca/en/about-dementia/other-types-dementia/rare-types-dementia/niemann-pick-disease-type-c',
      'ASC · Niemann-Pick disease type C',
      'Alzheimer Society of Canada · Niemann-Pick disease type C',
    ),
    group: 'Canadian clinical reviews',
  },
  alznph: {
    ...guidance(
      'https://alzheimer.ca/en/about-dementia/other-types-dementia/rare-types-dementia/normal-pressure-hydrocephalus',
      'ASC · Normal pressure hydrocephalus',
      'Alzheimer Society of Canada · Normal pressure hydrocephalus',
    ),
    group: 'Canadian clinical reviews',
  },
  alzpdd: {
    ...guidance(
      'https://alzheimer.ca/en/about-dementia/other-types-dementia/rare-types-dementia/parkinsons-disease',
      'ASC · Parkinson’s disease',
      'Alzheimer Society of Canada · Parkinson’s disease',
    ),
    group: 'Canadian clinical reviews',
  },
  alzpca: {
    ...guidance(
      'https://alzheimer.ca/en/about-dementia/other-types-dementia/rare-types-dementia/posterior-cortical-atrophy',
      'ASC · Posterior cortical atrophy',
      'Alzheimer Society of Canada · Posterior cortical atrophy',
    ),
    group: 'Canadian clinical reviews',
  },
  alzpsp: {
    ...guidance(
      'https://alzheimer.ca/en/about-dementia/other-types-dementia/rare-types-dementia/progressive-supranuclear-palsy',
      'ASC · Progressive supranuclear palsy',
      'Alzheimer Society of Canada · Progressive supranuclear palsy',
    ),
    group: 'Canadian clinical reviews',
  },
  alzwk: {
    ...guidance(
      'https://alzheimer.ca/en/about-dementia/other-types-dementia/rare-types-dementia/wernicke-korsakoff-syndrome',
      'ASC · Wernicke-Korsakoff syndrome',
      'Alzheimer Society of Canada · Wernicke-Korsakoff syndrome',
    ),
    group: 'Canadian clinical reviews',
  },
  atypicalpd: {
    ...guidance(
      'https://www.parkinson.ca/what-is-parkinsons/atypical-parkinsonisms/',
      'Parkinson Canada',
      'Parkinson Canada · Atypical parkinsonisms',
    ),
    group: 'Canadian clinical reviews',
  },
  giants: {
    ...guidance(
      8302356,
      'CFP · Geriatric giants',
      'Social isolation and loneliness · The new geriatric giants',
      'Canadian Family Physician clinical review.',
    ),
    group: 'Canadian clinical reviews',
  },
  frailty: {
    ...guidance(
      2746842,
      'Dalhousie · Frailty',
      'Falls and frailty · Lessons from complex systems',
      'Dalhousie University and Queen Elizabeth II Health Sciences Centre, Halifax.',
    ),
    group: 'Canadian clinical reviews',
  },
  remote25: guidance(
    12227809,
    'CCNA 2025 · Remote assessment',
    'Red flags for remote cognitive diagnostic assessment · Delphi expert consensus study by the Canadian Consortium on Neurodegeneration in Aging',
  ),
  ppaqc: {
    ...guidance(
      8234372,
      'Université Laval · PPA',
      'Contribution of the cognitive approach to language assessment to the differential diagnosis of primary progressive aphasia',
    ),
    group: 'Canadian clinical reviews',
  },
  ascyoung: {
    ...guidance(
      'https://alzheimer.ca/en/about-dementia/other-types-dementia/young-onset-dementia/genetics',
      'ASC · Young onset',
      'Alzheimer Society of Canada · Genetics, testing and young onset dementia',
    ),
    group: 'Canadian clinical reviews',
  },
  ascgen: {
    ...guidance(
      'https://alzheimer.ca/en/about-dementia/what-alzheimers-disease/genetic-testing-alzheimers-disease',
      'ASC · Genetics',
      'Alzheimer Society of Canada · Genetic testing and Alzheimer’s disease',
    ),
    group: 'Canadian clinical reviews',
  },
  ubclate: {
    ...guidance(
      12741806,
      'UBC · LATE-NC',
      'The contribution of LATE-NC to neuropsychiatric symptom burden in Alzheimer’s disease and Lewy body disease',
      'University of British Columbia. Matched cohort, conference abstract.',
    ),
    group: 'Canadian clinical reviews',
  },
  dlbqc: {
    ...guidance(
      10581135,
      'Université Laval · Lewy bodies',
      'The cognitive and language profile of dementia with Lewy bodies',
    ),
    group: 'Canadian clinical reviews',
  },
  psptor: {
    ...guidance(
      12715365,
      'Toronto · PSP and NPH',
      'Progressive supranuclear palsy and normal pressure hydrocephalus · Can neuroimaging solve this mystery?',
      'University of Toronto, Krembil Brain Institute.',
    ),
    group: 'Canadian clinical reviews',
  },
  hdubc: {
    ...guidance(
      4955276,
      'UBC · Huntington genetics',
      'Huntington disease reduced penetrance alleles occur at high frequency in the general population',
      'University of British Columbia and partners.',
    ),
    group: 'Canadian clinical reviews',
  },
  hdubc2: {
    ...guidance(
      7708297,
      'UBC · CAG repeats',
      'Frequency of the loss of CAA interruption in the HTT CAG tract and implications for Huntington disease',
      'University of British Columbia and partners.',
    ),
    group: 'Canadian clinical reviews',
  },
  npcqc: {
    ...guidance(
      8604933,
      'CHUM · NPC',
      'Estimated prevalence of Niemann–Pick type C disease in Quebec',
      'Centre hospitalier de l’Université de Montréal and collaborators.',
    ),
    group: 'Canadian clinical reviews',
  },
  strokefatigue25: guidance(
    'https://www.strokebestpractices.ca/recommendations/activity-participation-following-stroke/2--sleep-health-and-post-stroke-fatigue',
    'Canadian Stroke 2025 · Fatigue',
    'Canadian Stroke Best Practice Recommendations · Sleep health and post-stroke fatigue',
    'Rehabilitation, recovery and community participation following stroke. Part three, seventh edition.',
  ),
  strokerehab25: guidance(
    'https://www.strokebestpractices.ca/recommendations/activity-participation-following-stroke/3-cognitive-rehabilitation-for-individuals-with-stroke',
    'Canadian Stroke 2025 · Cognition',
    'Canadian Stroke Best Practice Recommendations · Cognitive rehabilitation for individuals with stroke',
    'Rehabilitation, recovery and community participation following stroke. Part three, seventh edition.',
  ),
  bp25: guidance(
    12312867,
    'Hypertension Canada 2025',
    'Hypertension Canada guideline for the diagnosis and treatment of hypertension in adults in primary care',
    'General primary care targets, distinct from acute stroke treatment.',
  ),
  leca25: guidance(
    'https://ca.eisai.com/-/media/Files/CanadaEisai/LEQEMBI-EN-PM.pdf',
    'Leqembi 2025',
    'Leqembi (lecanemab) · Canadian product monograph',
    'Dated 24 October 2025. Canadian market authorization with conditions.',
  ),
  dona26: guidance(
    'https://pi.lilly.com/ca/kisunla-ca-pm.pdf',
    'Kisunla 2026',
    'Kisunla (donanemab) · Canadian product monograph',
    'Dated 14 May 2026.',
  ),
  ccna25: guidance(
    12184013,
    'CCNA 2025 · Anti-amyloid',
    'Use of lecanemab and donanemab in the Canadian healthcare system',
    'Canadian Consortium on Neurodegeneration in Aging. This review predates the Canadian approvals.',
  ),
  ebixa25: guidance(
    'https://www.lundbeck.com/content/dam/lundbeck-com/americas/canada/products/files/ebixa_product_monograph_english.pdf',
    'Ebixa 2025',
    'Ebixa (memantine) · Canadian product monograph',
  ),
  ascm: {
    ...guidance(
      'https://alzheimer.ca/en/about-dementia/dementia-treatment-options-developments/medications-for-alzheimers',
      'ASC · Medications',
      'Alzheimer Society of Canada · Medications approved for dementia in Canada',
    ),
    group: 'Canadian clinical reviews',
  },
  ccsmhfull: guidance(
    'https://ccsmh.ca/wp-content/uploads/2024/05/DIGITAL_CCSMH_BPSD-Clinical-Guidelines_May2024_ENG.pdf',
    'CCSMH 2024 · Full BPSD',
    'Behavioural and psychological symptoms of dementia · Full clinical practice guideline',
  ),
  done15: guidance(
    'https://auropharma.ca/wp-content/uploads/2022/10/Auro-Donepezil.pdf',
    'Auro-Donepezil 2015',
    'Auro-Donepezil · Canadian product monograph',
    '2015 revision. Check the current formulation-specific monograph before prescribing.',
  ),
  gal24: guidance(
    'https://www.viatris.ca/-/media/project/common/global/global-product-catalog/product-catalog-canada/files/product-resource-files/galantamine-er-pm-en.pdf',
    'Galantamine ER 2024',
    'Mylan-Galantamine ER · Canadian product monograph',
  ),
  riva15: guidance(
    'https://www.novartis.com/ca-en/sites/novartis_ca/files/exelon_scrip_e.pdf',
    'Exelon 2015',
    'Exelon (oral rivastigmine) · Canadian product monograph',
    '2015 revision. Check the current formulation-specific monograph before prescribing.',
  ),
  patch24: guidance(
    'https://www.viatris.ca/-/media/project/common/global/pdfs/29-04-en/product-monograph-en.pdf',
    'Rivastigmine patch 2024',
    'Mylan-Rivastigmine Patch · Canadian product monograph',
  ),
  risporal20: guidance(
    'https://www.jnjlabels.com/ca/content/labelling/RISPERDAL/risperdal_cpm.pdf',
    'Risperdal 2020',
    'Risperdal (oral risperidone) · Canadian product monograph',
    'December 2020 revision. Indication differs from the injectable formulation.',
  ),
  apstop18: guidance(
    5962971,
    'CFP 2018 · Deprescribing',
    'Deprescribing antipsychotics for behavioural and psychological symptoms of dementia and insomnia',
  ),
  apnnt18: {
    ...guidance(
      5951653,
      'CFP 2018 · Agitation',
      'Antipsychotics for agitation in dementia',
    ),
    group: 'Canadian clinical reviews',
  },
  ccsmhsuicide: guidance(
    'https://ccsmh.ca/wp-content/uploads/2016/03/NatlGuideline_Suicide.pdf',
    'CCSMH 2006 · Suicide',
    'The assessment of suicide risk and prevention of suicide among older adults',
    'Older national recommendations. Cohort estimates are historical.',
  ),
  ccsmhdel06: guidance(
    'https://ccsmh.ca/wp-content/uploads/2016/03/NatlGuideline_Delirium.pdf',
    'CCSMH 2006 · Delirium',
    'The assessment and treatment of delirium · Original guideline',
    'Read with the 2014 update and more recent provincial guidance.',
  ),
  ccsmhdeleol: guidance(
    'https://ccsmh.ca/wp-content/uploads/2016/03/NatlGuideline_DeliriumEOLC.pdf',
    'CCSMH 2010 · Palliative',
    'Delirium in older adults at the end of life',
  ),
  ohdel21: guidance(
    'https://www.ontariohealth.ca/content/dam/ontariohealth/documents/filter-list/qs/qs-delirium-quality-standard-en.pdf',
    'Ontario Health 2021',
    'Delirium · Care for adults, quality standard',
  ),
  cwcgeri: guidance(
    'https://choosingwiselycanada.org/recommendation/geriatrics/',
    'Choosing Wisely · Geriatrics',
    'Choosing Wisely Canada · Geriatrics recommendations',
  ),
  cwcltc: guidance(
    'https://choosingwiselycanada.org/recommendation/long-term-care/',
    'Choosing Wisely · LTC',
    'Choosing Wisely Canada · Long-term care recommendations',
  ),
  effexor23: guidance(
    'https://www.viatris.ca/-/media/project/common/global/pdfs/11223-en/20231031-effexor-xr-pm_clean_e.pdf',
    'Effexor XR 2023',
    'Effexor XR (venlafaxine) · Canadian product monograph',
    'Revised 31 October 2023.',
  ),
  haloperidol16: guidance(
    'https://www.fresenius-kabi.com/content/dam/fresenius-kabi/ca/products/product-documents/iv-drugs/haloperidol-injection-usp_/Product%20Monograph.pdf.coredownload.inline.pdf',
    'Haloperidol IM 2016',
    'Fresenius Kabi Canada · Haloperidol Injection, USP 5 mg/mL · Canadian product monograph',
    'Revised 12 September 2016. Intramuscular use only.',
  ),
  ccsmhltc06: guidance(
    'https://ccsmh.ca/wp-content/uploads/2016/03/NatlGuideline_LTC.pdf',
    'CCSMH 2006 · LTC',
    'Mental health issues in long-term care homes · Mood and behavioural symptoms',
    'Historical guideline. Compare the 2021 depression and 2024 BPSD recommendations.',
  ),
  adderall25: guidance(
    'https://assets-dam.takeda.com/image/upload/LOC/en-ca/Products/Adderall_XR/ADDERALL-pm-en.pdf',
    'Adderall XR 2025',
    'Takeda Canada · Adderall XR, mixed amphetamine salts · Canadian product monograph',
    'Authorized 12 September 2025. The age-specific maximums differ from the May 2026 CADDRA chart.',
  ),
  vyvanse25: guidance(
    'https://assets-dam.takeda.com/image/upload/LOC/en-ca/Products/Vyvanse/VYVANSE-pm-en.pdf',
    'Vyvanse 2025',
    'Takeda Canada · Vyvanse, lisdexamfetamine · Canadian product monograph',
    'Authorized 15 September 2025. Dosing differs between ADHD and adult binge-eating disorder.',
  ),
  intuniv25: guidance(
    'https://assets-dam.takeda.com/image/upload/LOC/en-ca/Products/intuniv-xr-pm-en.pdf',
    'Intuniv XR 2025',
    'Takeda Canada · Intuniv XR, guanfacine · Canadian product monograph',
    'Authorized 14 October 2025.',
  ),
  concerta26: guidance(
    'https://www.jnjlabels.com/ca/content/labelling/CONCERTA/concerta_cpm.pdf',
    'Concerta 2026',
    'Janssen Canada · Concerta, methylphenidate extended-release · Canadian product monograph',
    'Authorized 11 June 2026. Table 1 includes age 18 in the adolescent group.',
  ),
  prozac24: guidance(
    'https://pi.lilly.com/ca/prozac-ca-pm.pdf',
    'Prozac 2024',
    'Eli Lilly Canada · Prozac, fluoxetine · Canadian product monograph',
    'Revised 12 January 2024. Canadian labelled adult use in depression, bulimia nervosa and obsessive-compulsive disorder.',
  ),
  wellxl26: guidance(
    'https://bauschhealth.ca/wp-content/uploads/2026/03/Wellbutrin-XL-PM-E-2026-03-09.pdf',
    'Wellbutrin XL 2026',
    'Bausch Health Canada · Wellbutrin XL, extended-release bupropion · Canadian product monograph',
    'Authorized 9 March 2026. The 300 mg/day maximum is lower than the upper end of the CANMAT 2023 table.',
  ),
  zyban25: guidance(
    'https://bauschhealth.ca/wp-content/uploads/2025/05/Zyban-PM-E-2025-05-16.pdf',
    'Zyban 2025',
    'Bausch Health Canada · Zyban, sustained-release bupropion for smoking cessation · Canadian product monograph',
    'Authorized 16 May 2025. This product has a different dosing schedule from once-daily bupropion XL.',
  ),
  celexa25: guidance(
    'https://www.lundbeck.com/content/dam/lundbeck-com/americas/canada/products/files/celexa_product_monograph_english.pdf',
    'Celexa 2025',
    'Lundbeck Canada · Celexa, citalopram · Canadian product monograph',
    '23 December 2025. Includes age, liver function and CYP2C19 dose restrictions.',
  ),
  cipralex23: guidance(
    'https://www.lundbeck.com/content/dam/lundbeck-com/americas/canada/products/files/cipralex_product_monograph_english.pdf',
    'Cipralex 2023',
    'Lundbeck Canada · Cipralex, escitalopram · Canadian product monograph',
    '1 September 2023. See §§2, 4 and 7 for dose-dependent QT prolongation and prescribing limits.',
  ),
  cmpaqi: {
    short: 'CMPA · Reviews',
    title:
      'CMPA · Quality improvement and accountability reviews, revised December 2024',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/handbooks/quality-improvement-and-accountability-reviews-learning-from-patient-safety-incidents-and-near-misses/reviews-within-hospitals-institutions',
  },
  cmpajust: {
    short: 'CMPA · Just culture',
    title:
      'CMPA · Learning from patient safety incidents and near misses, revised December 2024',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/handbooks/quality-improvement-and-accountability-reviews-learning-from-patient-safety-incidents-and-near-misses',
  },
  afmc5: guidance(
    'https://phprimer.afmc.ca/en/part-ii/chapter-5/',
    'AFMC · Evidence',
    'Association of Faculties of Medicine of Canada · Primer on Population Health, 3rd edition, chapter 5. Assessing evidence and information',
  ),
  afmc6: guidance(
    'https://phprimer.afmc.ca/en/part-ii/chapter-6/',
    'AFMC · Measurement',
    'Association of Faculties of Medicine of Canada · Primer on Population Health, 3rd edition, chapter 6. Measuring health',
  ),
  afmc9: guidance(
    'https://phprimer.afmc.ca/en/part-iii/chapter-9/',
    'AFMC · Screening',
    'Association of Faculties of Medicine of Canada · Primer on Population Health, 3rd edition, chapter 9. Screening',
  ),
  cmpaincident: {
    short: 'CMPA · Incidents',
    title:
      'CMPA · Reporting patient safety incidents and near misses, revised December 2024',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/handbooks/quality-improvement-and-accountability-reviews-learning-from-patient-safety-incidents-and-near-misses/reporting-patient-safety-incidents-and-near-misses',
  },
  cohort12: {
    ...guidance(
      3471986,
      'Austin · Cohorts',
      'Comparing the cohort design and the nested case–control design in the presence of both time-invariant and time-dependent treatment and competing risks',
      'ICES, University of Toronto and affiliated researchers, 2012.',
    ),
    group: 'Canadian clinical reviews',
  },
  cox17: {
    ...guidance(
      5756088,
      'Austin · Survival',
      'A tutorial on multilevel survival analysis. Methods, models and applications',
      'Peter C. Austin, Institute for Clinical Evaluative Sciences, Toronto, 2017.',
    ),
    group: 'Canadian clinical reviews',
  },
  ci97: {
    ...guidance(
      1067822,
      'Platt · Intervals',
      'Introduction to statistics. The confidence interval',
      'Robert W. Platt, McGill and Montreal Children’s Hospital Research Institute, 1997.',
    ),
    group: 'Canadian clinical reviews',
  },
  synth21: {
    ...guidance(
      8604513,
      'KITE · Reviews',
      'Systematic reviews in spinal cord injury. A step-by-step guide for rehabilitation science learners and clinicians',
      'KITE Research Institute, University Health Network and University of Toronto, 2021. Research methods only.',
    ),
    group: 'Canadian clinical reviews',
  },
};
