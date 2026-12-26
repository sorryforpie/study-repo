import type { Source } from './sources.ts';
export const clinical: Record<string, Source> = {
  hc18: {
    short: 'Health Canada 2018',
    title:
      'Information for health care professionals · Cannabis and the cannabinoids',
    group: 'Canadian guidance',
    url: 'https://www.canada.ca/en/health-canada/services/drugs-medication/cannabis/information-medical-practitioners/information-health-care-professionals-cannabis-cannabinoids.html',
  },
  autoimmune: {
    short: 'Canadian AIE consensus',
    title:
      'Canadian consensus guidelines for diagnosis and treatment of autoimmune encephalitis in adults',
    group: 'Canadian guidance',
    url: 'https://doi.org/10.1017/cjn.2024.16',
  },
  sickmoya: {
    short: 'SickKids · Moyamoya',
    title: 'Moyamoya disease · AboutKidsHealth',
    group: 'Canadian clinical references',
    url: 'https://www.aboutkidshealth.ca/moyamoya-disease',
  },
  wisely26: {
    short: 'Choosing Wisely 2026',
    title: 'Psychiatry · Ten tests and treatments to question',
    group: 'Canadian guidance',
    url: 'https://choosingwiselycanada.org/recommendation/psychiatry/',
    note: 'Canadian Academy of Child and Adolescent Psychiatry, Canadian Academy of Geriatric Psychiatry and Canadian Psychiatric Association. Updated December 2026.',
  },
  cpaed25: {
    short: 'CPA · Emergencies 2025',
    title:
      'Fage et al. · Emergency psychiatry in the general adult population, clinical and training approaches',
    group: 'CPA position papers',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12401959/',
  },
  ser26: {
    short: 'CMAJ · Serotonin 2026',
    title: 'Beamish, Austin & Kent · Managing serotonin toxicity',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13502533/',
  },
  ser08: {
    short: 'CFP · Serotonin 2008',
    title: 'Frank · Recognition and treatment of serotonin syndrome',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2464814/',
  },
  ser18: {
    short: 'CFP · Serotonin 2018',
    title: 'Foong et al. · Demystifying serotonin syndrome',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6184959/',
  },
  nms23: {
    short: 'CMAJ · NMS 2023',
    title: 'Tan & Kumachev · Neuroleptic malignant syndrome',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10627565/',
  },
  opc: {
    short: 'Ontario Poison Centre',
    title:
      'Patient care resources · Toxicology algorithms and protocol collection',
    group: 'Canadian guidance',
    url: 'https://www.ontariopoisoncentre.ca/health-care-providers/patient-care-resources/',
    note: 'Ontario practice. Specific documents are named with each concept. In a suspected poisoning, contact a regional poison centre.',
  },
  opcli: {
    short: 'OPC · Lithium 2026',
    title: 'Ontario Poison Centre · Algorithm for lithium intoxication',
    group: 'Canadian guidance',
    url: 'https://www.ontariopoisoncentre.ca/siteassets/pdfs/english/patient-care-resources-documents/lithium-patient-care-resource-feb-2026.pdf',
    note: 'February 2026. Consult the poison centre for individual management.',
  },
  opcnac: {
    short: 'OPC · NAC 2026',
    title: 'Ontario Poison Centre · Revised IV acetylcysteine protocol',
    group: 'Canadian guidance',
    url: 'https://www.ontariopoisoncentre.ca/health-care-providers/revised-iv-acetylcysteine-nac-protocol-launching-april-1-2026/',
    note: 'Ontario protocol effective April 1, 2026. The FAQ distinguishes the minimum reassessment time from the duration of treatment.',
  },
  opcstop: {
    short: 'OPC · NAC stopping criteria',
    title: 'Ontario Poison Centre · Acetylcysteine stopping criteria',
    group: 'Canadian guidance',
    url: 'https://www.ontariopoisoncentre.ca/siteassets/pdfs/english/apap/apap_nac-stopping-criteria.pdf',
  },
  opcapap: {
    short: 'OPC · Bloodwork 2026',
    title:
      'Ontario Poison Centre · Recommended bloodwork for acetaminophen poisoning',
    group: 'Canadian guidance',
    url: 'https://www.ontariopoisoncentre.ca/siteassets/pdfs/english/protocols/apap-bloodwork-pcr-july-16-2026-revision.pdf',
  },
  opctca: {
    short: 'OPC · Tricyclics 2024',
    title:
      'Ontario Poison Centre · Tricyclic antidepressants treatment approach',
    group: 'Canadian guidance',
    url: 'https://www.ontariopoisoncentre.ca/siteassets/pdfs/english/tca_mt_apr24.pdf',
  },
  opcbup: {
    short: 'OPC · Bupropion 2026',
    title: 'Ontario Poison Centre · Bupropion toxicity',
    group: 'Canadian guidance',
    url: 'https://www.ontariopoisoncentre.ca/siteassets/pdfs/english/protocols/bupropion-pcr-nov-2026-final_2_.pdf',
  },
  opctox: {
    short: 'OPC · Alcohols 2025',
    title: 'Ontario Poison Centre · Management of toxic alcohol exposures',
    group: 'Canadian guidance',
    url: 'https://www.ontariopoisoncentre.ca/siteassets/pdfs/english/patient-care-resources-documents/toxic-alcohol-patient-resource-page-final1-oct-2025.pdf',
  },
  opcasa: {
    short: 'OPC · Salicylates',
    title:
      'Ontario Poison Centre · Urine alkalinization for enhanced elimination of salicylates',
    group: 'Canadian guidance',
    url: 'https://www.ontariopoisoncentre.ca/siteassets/pdfs/english/urinealkalinizationasa.pdf',
  },
  opcmed: {
    short: 'OPC · Medetomidine 2026',
    title:
      'Ontario Poison Centre · Medetomidine in the unregulated opioid supply',
    group: 'Canadian guidance',
    url: 'https://www.ontariopoisoncentre.ca/siteassets/pdfs/english/patient-care-resources-documents/medetomidine-opc-clinical-brief---march-10-2026.pdf',
  },
  litox21: {
    short: 'CMAJ · Lithium 2021',
    title:
      'Kobylianskii et al. · Chronic lithium toxicity, discussion and clinical comparison',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8432309/',
  },
  opcop: {
    short: 'OPC · Opioids 2024',
    title: 'Ontario Poison Centre · Opioid overdose management',
    group: 'Canadian guidance',
    url: 'https://www.ontariopoisoncentre.ca/health-care-providers/opioid-overdose-management/',
  },
  cc: {
    short: 'Criminal Code',
    title:
      'Criminal Code of Canada, RSC 1985 c C-46 · Justice Canada, consolidation checked July 21, 2026',
    group: 'Canadian law & forensic guidance',
    url: 'https://laws-lois.justice.gc.ca/eng/acts/C-46/',
    note: 'Refer to the current text for practice. Provisions in these notes are linked by section number.',
  },
  caplsummary: {
    short: 'CAPL 2024',
    title:
      'Ramshaw et al. · Canadian Guidelines for Forensic Psychiatry Assessments and Report Writing, executive summary',
    group: 'Canadian law & forensic guidance',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10874598/',
  },
  caplcheck: {
    short: 'CAPL checklist',
    title:
      'Canadian Academy of Psychiatry and the Law · Checklist for Third Party Assessments',
    group: 'Canadian law & forensic guidance',
    url: 'https://www.capl-acpd.org/wp-content/uploads/2024/04/CAPL-Checklist-Guidelines-EN-FIN.pdf',
  },
  caplcases: {
    short: 'CAPL cases',
    title:
      'Canadian Academy of Psychiatry and the Law · Landmark Cases in Forensic Psychiatry in Canada, approved 2024',
    group: 'Canadian law & forensic guidance',
    url: 'https://www.capl-acpd.org/wp-content/uploads/2015/08/Landmark-Cases-CAPL-July-2015-EN.pdf',
    note: 'The 2025 Supreme Court ruling in Bharwani supplements the earlier fitness cases.',
  },
  caplg: {
    short: 'CAPL · Principles',
    title:
      'CAPL Canadian Guidelines for Forensic Psychiatry Assessment and Report Writing · General principles',
    group: 'Canadian law & forensic guidance',
    url: 'https://www.capl-acpd.org/wp-content/uploads/2022/06/01-Guidelines-FIN-EN-Web.pdf',
  },
  caplfit: {
    short: 'CAPL · Fitness',
    title:
      'CAPL Canadian Guidelines for Forensic Psychiatry Assessment and Report Writing · Fitness to stand trial',
    group: 'Canadian law & forensic guidance',
    url: 'https://www.capl-acpd.org/wp-content/uploads/2023/05/02-Fitness-to-Stand-Trial-Guidelines-EN-Web.pdf',
    note: 'Read with Bharwani (2025), which clarifies the legal standard for fitness.',
  },
  caplncr: {
    short: 'CAPL · NCRMD',
    title:
      'CAPL Canadian Guidelines for Forensic Psychiatry Assessment and Report Writing · Criminal responsibility',
    group: 'Canadian law & forensic guidance',
    url: 'https://www.capl-acpd.org/wp-content/uploads/2023/05/03-Criminal-Responsibility-Guidelines-EN-Web.pdf',
  },
  caplv: {
    short: 'CAPL · Violence',
    title:
      'CAPL Canadian Guidelines for Forensic Psychiatry Assessment and Report Writing · Violence risk assessment',
    group: 'Canadian law & forensic guidance',
    url: 'https://www.capl-acpd.org/wp-content/uploads/2023/05/04-Violence-Risk-Assessment-Guidelines-EN-Web.pdf',
  },
  capldo: {
    short: 'CAPL · Sentencing',
    title:
      'CAPL Canadian Guidelines for Forensic Psychiatry Assessment and Report Writing · Dangerous offender and long-term offender',
    group: 'Canadian law & forensic guidance',
    url: 'https://www.capl-acpd.org/wp-content/uploads/2023/05/05-Dangerous-Offender-Long-Term-Offender-Guidelines-EN-Web.pdf',
  },
  capls: {
    short: 'CAPL · Sexual risk',
    title:
      'CAPL Canadian Guidelines for Forensic Psychiatry Assessment and Report Writing · Sexual behaviour and risk of sexual offending',
    group: 'Canadian law & forensic guidance',
    url: 'https://www.capl-acpd.org/wp-content/uploads/2023/05/06-Sexual-Behaviour-and-Risk-of-Sexual-Offending-Guidelines-EN-Web.pdf',
  },
  caplcivil: {
    short: 'CAPL · Civil',
    title:
      'CAPL Canadian Guidelines for Forensic Psychiatry Assessment and Report Writing · Overarching principles for civil psychiatry assessments',
    group: 'Canadian law & forensic guidance',
    url: 'https://www.capl-acpd.org/wp-content/uploads/2025/05/00-Intro-Civil-Assessments-FIN-EN.pdf',
  },
  capldis: {
    short: 'CAPL · Disability',
    title:
      'CAPL Canadian Guidelines for Forensic Psychiatry Assessment and Report Writing · Disability',
    group: 'Canadian law & forensic guidance',
    url: 'https://www.capl-acpd.org/wp-content/uploads/2025/05/07-Disability-FIN-EN.pdf',
  },
  caplwork: {
    short: 'CAPL · Work',
    title:
      'CAPL Canadian Guidelines for Forensic Psychiatry Assessment and Report Writing · Fitness to work or practise',
    group: 'Canadian law & forensic guidance',
    url: 'https://www.capl-acpd.org/wp-content/uploads/2025/05/08-Fitness-Work-Practise-FIN-EN.pdf',
  },
  caplpi: {
    short: 'CAPL · Injury',
    title:
      'CAPL Canadian Guidelines for Forensic Psychiatry Assessment and Report Writing · Personal injury',
    group: 'Canadian law & forensic guidance',
    url: 'https://www.capl-acpd.org/wp-content/uploads/2025/05/09-Personal-Injury-FIN-EN.pdf',
  },
  caplmal: {
    short: 'CAPL · Malpractice',
    title:
      'CAPL Canadian Guidelines for Forensic Psychiatry Assessment and Report Writing · Professional misconduct and malpractice',
    group: 'Canadian law & forensic guidance',
    url: 'https://www.capl-acpd.org/wp-content/uploads/2025/05/10-Misconduct-Malpractice-FIN-EN.pdf',
  },
  bharwani: {
    short: 'Bharwani · SCC 2025',
    title:
      'Curry & Quinn, Western University · The Supreme Court of Canada interprets the fitness to stand trial test in R v. Bharwani, Journal of Forensic Sciences 2026',
    group: 'Canadian law & forensic guidance',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12967694/',
  },
  osgoode: {
    short: 'Osgoode 2025',
    title:
      'Harjai · Trial Fitness Clarified. The SCC’s Approach in R v Bharwani, TheCourt.ca at Osgoode Hall Law School',
    group: 'Canadian law & forensic guidance',
    url: 'https://www.yorku.ca/osgoode/thecourt/2025/11/29/trial-fitness-clarified-the-sccs-approach-in-r-v-bharwani/',
    note: 'Case commentary, November 29, 2025.',
  },
  form1: {
    short: 'Ontario · Form 1',
    title:
      'Ontario Ministry of Health · Form 1 · Application by Physician for Psychiatric Assessment',
    group: 'Ontario Mental Health Act forms',
    url: 'https://forms.mgcs.gov.on.ca/en/dataset/014-6427-41',
  },
  form2: {
    short: 'Ontario · Form 2',
    title:
      'Ontario Ministry of Health · Form 2 · Order for Examination under Section 16',
    group: 'Ontario Mental Health Act forms',
    url: 'https://forms.mgcs.gov.on.ca/en/dataset/014-6428-41',
  },
  form3: {
    short: 'Ontario · Form 3',
    title:
      'Ontario Ministry of Health · Form 3 · Certificate of Involuntary Admission',
    group: 'Ontario Mental Health Act forms',
    url: 'https://forms.mgcs.gov.on.ca/en/dataset/014-6429-41',
  },
  onmh15: {
    short: 'Ontario · MHA amendments 2015',
    title:
      'Ontario · Mental Health Statute Law Amendment Act, 2015, S.O. 2015, c. 36',
    group: 'Canadian law & forensic guidance',
    url: 'https://www.ola.org/sites/default/files/node-files/bill/document/pdf/2015/2015-12/bill---text-41-1-en-b122ra.pdf',
    note: 'Royal Assent 10 December 2015. In force 21 December 2015. This is the amending Act. Check current consolidated legislation for practice.',
  },
  form4: {
    short: 'Ontario · Form 4',
    title: 'Ontario Ministry of Health · Form 4 · Certificate of Renewal',
    group: 'Ontario Mental Health Act forms',
    url: 'https://forms.mgcs.gov.on.ca/en/dataset/014-6430-41',
  },
  form4a: {
    short: 'Ontario · Form 4A',
    title: 'Ontario Ministry of Health · Form 4A · Certificate of Continuation',
    group: 'Ontario Mental Health Act forms',
    url: 'https://forms.mgcs.gov.on.ca/en/dataset/014-5024-41',
  },
  form5: {
    short: 'Ontario · Form 5',
    title:
      'Ontario Ministry of Health · Form 5 · Change to Informal or Voluntary Status Subsection 20(7) of the Act',
    group: 'Ontario Mental Health Act forms',
    url: 'https://forms.mgcs.gov.on.ca/en/dataset/014-1972-41',
  },
  form9: {
    short: 'Ontario · Form 9',
    title:
      'Ontario Ministry of Health · Form 9 · Order for Return Subsection 28(1) of the Act',
    group: 'Ontario Mental Health Act forms',
    url: 'https://forms.mgcs.gov.on.ca/en/dataset/014-6431-41',
  },
  form21: {
    short: 'Ontario · Form 21',
    title:
      "Ontario Ministry of Health · Form 21 · Certificate of Incapacity to Manage One's Property under Subsection 54(4) of the Act",
    group: 'Ontario Mental Health Act forms',
    url: 'https://forms.mgcs.gov.on.ca/en/dataset/014-6440-41',
  },
  form30: {
    short: 'Ontario · Form 30',
    title:
      'Ontario Ministry of Health · Form 30 · Notice to Patient under Subsection 38(1) of the Act',
    group: 'Ontario Mental Health Act forms',
    url: 'https://forms.mgcs.gov.on.ca/en/dataset/014-1605-41',
  },
  form33: {
    short: 'Ontario · Form 33',
    title:
      'Ontario Ministry of Health · Form 33 · Notice to Patient under Subsection 59(1) of the Act and under Clause 15(1) (a) and 15.1 (a) of Regulation 741',
    group: 'Ontario Mental Health Act forms',
    url: 'https://forms.mgcs.gov.on.ca/en/dataset/014-1088-41',
  },
  form42: {
    short: 'Ontario · Form 42',
    title:
      'Ontario Ministry of Health · Form 42 · Notice to Person under Subsection 38.1 of the Act of Application for Psychiatric Assessment under Section 15 or an Order under Section 32 of the Act',
    group: 'Ontario Mental Health Act forms',
    url: 'https://forms.mgcs.gov.on.ca/en/dataset/014-1787-41',
  },
  form45: {
    short: 'Ontario · Form 45',
    title: 'Ontario Ministry of Health · Form 45 · Community Treatment Order',
    group: 'Ontario Mental Health Act forms',
    url: 'https://forms.mgcs.gov.on.ca/en/dataset/014-3760-41',
  },
  form46: {
    short: 'Ontario · Form 46',
    title:
      'Ontario Ministry of Health · Form 46 · Notice to Person of Issuance or Renewal of Community Treatment Order (Section 33.1(10))',
    group: 'Ontario Mental Health Act forms',
    url: 'https://forms.mgcs.gov.on.ca/en/dataset/014-3762-41',
  },
  form47: {
    short: 'Ontario · Form 47',
    title:
      'Ontario Ministry of Health · Form 47 · Order for Examination Sections 33.3(1) and 33.4 (3) of the Act',
    group: 'Ontario Mental Health Act forms',
    url: 'https://forms.mgcs.gov.on.ca/en/dataset/014-3761-41',
  },
  form48: {
    short: 'Ontario · Form 48',
    title:
      'Ontario Ministry of Health · Form 48 · Application to Board to Review Community Treatment Order (s.39.1(1) and Notice to Board by Physician of Need',
    group: 'Ontario Mental Health Act forms',
    url: 'https://forms.mgcs.gov.on.ca/en/dataset/3769-41',
  },
  form49: {
    short: 'Ontario · Form 49',
    title:
      'Ontario Ministry of Health · Form 49 · Notice of Intention to Issue or Renew Community Treatment Order section 33.1(4) section 33.1(8))',
    group: 'Ontario Mental Health Act forms',
    url: 'https://forms.mgcs.gov.on.ca/en/dataset/014-3764-41',
  },
  form50: {
    short: 'Ontario · Form 50',
    title:
      'Ontario Ministry of Health · Form 50 · Confirmation of Rights Advice',
    group: 'Ontario Mental Health Act forms',
    url: 'https://forms.mgcs.gov.on.ca/en/dataset/014-3766-41',
  },
  cmpabook: {
    short: 'CMPA 2024',
    title:
      'CMPA · Medico-legal handbook for physicians in Canada, revised October 2024',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/handbooks/medical-legal-handbook-for-physicians-in-canada',
  },
  cmpaconsent: {
    short: 'CMPA · Consent',
    title:
      'CMPA · Consent. A guide for Canadian physicians, fourth edition, October 2024',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/handbooks/consent-a-guide-for-canadian-physicians',
  },
  cmpachild: {
    short: 'CMPA · Child protection',
    title: 'CMPA · Protecting children and reporting child abuse',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/browse-articles/2012/protecting-children-reporting-child-abuse',
  },
  cmpadoctor: {
    short: 'CMPA · Reporting',
    title:
      'CMPA · Do you need to report another health professional? Revised September 2023',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/browse-articles/2010/do-you-need-to-report-another-health-professional',
  },
  cmpadrive: {
    short: 'CMPA · Driving',
    title: 'CMPA · Do you need to report your patient’s fitness to drive?',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/browse-articles/2019/do-you-need-to-report-your-patients-fitness-to-drive',
  },
  cmpacap: {
    short: 'CMPA · Capacity',
    title: 'CMPA · Is this patient capable of consenting?',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/browse-articles/2011/is-this-patient-capable-of-consenting',
  },
  cmpaminor: {
    short: 'CMPA · Minors',
    title: 'CMPA · Can a child provide consent?',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/browse-articles/2014/can-a-child-provide-consent',
  },
  cmpavirtual: {
    short: 'CMPA · Virtual care',
    title: 'CMPA · Protecting patient privacy when delivering care virtually',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/browse-articles/2013/protecting-patient-privacy-when-delivering-care-virtually',
  },
  cmpasafe: {
    short: 'CMPA · Disclosure',
    title: 'CMPA · Disclosure of patient safety incidents',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/education-events/good-practices/physician-patient/disclosure-of-patient-safety-incidents',
  },
  cmparecord: {
    short: 'CMPA · Corrections',
    title:
      'CMPA · The medical record as a legal document. Can it be corrected?',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/browse-articles/2009/the-medical-record-a-legal-document-can-it-be-corrected',
  },
  cmpawrite: {
    short: 'CMPA · Language',
    title:
      'CMPA · Writing with care. Word choice matters in medical records and reports',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/browse-articles/2020/writing-with-care-word-choice-matters-in-medical-records-and-reports',
  },
  cmpaime: {
    short: 'CMPA · Reports',
    title: 'CMPA · Preparing treating physician reports and IME reports',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/browse-articles/2019/preparing-treating-physician-reports-and-ime-reports',
  },
  cmaroad: {
    short: 'CMA · Reporting',
    title: 'CMA Driver’s Guide, 10th edition · Reporting, when and why',
    group: 'Canadian ethics & practice',
    url: 'https://driversguide.ca/sections/reporting-when-and-why',
    note: 'Jurisdictional comparison table is dated July 2022. Check the current rules where you practise.',
  },
  cmadrive: {
    short: 'CMA · Driving',
    title: 'CMA Driver’s Guide, 10th edition · Psychiatric disorders',
    group: 'Canadian ethics & practice',
    url: 'https://driversguide.ca/sections/psychiatric-disorders',
  },
  aero: {
    short: 'Aeronautics Act',
    title: 'Aeronautics Act, RSC 1985 c A-2 · Section 6.5',
    group: 'Canadian law & forensic guidance',
    url: 'https://laws-lois.justice.gc.ca/eng/acts/A-2/',
  },
  rail: {
    short: 'Railway Safety Act',
    title: 'Railway Safety Act, RSC 1985 c 32 (4th Supp) · Section 35',
    group: 'Canadian law & forensic guidance',
    url: 'https://laws-lois.justice.gc.ca/eng/acts/R-4.2/',
  },
  marine: {
    short: 'Canada Shipping Act',
    title: 'Canada Shipping Act, 2001, SC 2001 c 26 · Section 90',
    group: 'Canadian law & forensic guidance',
    url: 'https://laws-lois.justice.gc.ca/eng/acts/C-10.15/',
  },
  hash11: {
    short: 'CMAJ · SREAT 2011',
    title:
      'Tzakas & Sit, Toronto East General Hospital · Progressive impairment of cognition and motor function, Hashimoto encephalopathy',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3091936/',
    note: 'Historical case review. Interpret antibody findings in light of the 2024 Canadian autoimmune encephalitis consensus.',
  },
  lupus19: {
    short: 'Dalhousie · SLE',
    title:
      'Hanly et al., Dalhousie University · Psychosis in systemic lupus erythematosus, results from an international inception cohort study',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6353684/',
  },
  ms26: {
    short: 'Canadian MS consensus 2026',
    title:
      'Freedman et al. · First-line use of higher-efficacy disease-modifying therapies in multiple sclerosis',
    group: 'Canadian guidance',
    url: 'https://doi.org/10.1017/cjn.2025.10342',
    note: 'Published online in 2025, Canadian Journal of Neurological Sciences, 2026 issue.',
  },
  ms20: {
    short: 'CMSWG 2020',
    title:
      'Canadian Multiple Sclerosis Working Group · Treatment optimization in multiple sclerosis',
    group: 'Canadian guidance',
    url: 'https://doi.org/10.1017/cjn.2020.66',
  },
  kitebeh: {
    short: 'KITE–UHN · Behaviour',
    title:
      'Canadian Clinical Practice Guideline for the Rehabilitation of Adults with Moderate to Severe Traumatic Brain Injury · Section R',
    group: 'Canadian guidance',
    url: 'https://kite-uhn.com/brain-injury/en/guidelines/neurobehavioral-assessment',
  },
  concdx: {
    short: 'Living Concussion · Diagnosis',
    title: 'Living Concussion Guidelines for Ontario adults · Diagnosis',
    group: 'Canadian guidance',
    url: 'https://concussionsontario.org/concussion/guideline-section/diagnosis',
  },
  conclong: {
    short: 'Living Concussion · Persistence',
    title:
      'Living Concussion Guidelines for Ontario adults · Assessment of prolonged symptoms',
    group: 'Canadian guidance',
    url: 'https://concussionsontario.org/concussion/guideline-section/diagnosis-assessment-of-prolonged-symptoms',
  },
  concmood: {
    short: 'Living Concussion · Mood',
    title:
      'Living Concussion Guidelines for Ontario adults · Mental health disorders',
    group: 'Canadian guidance',
    url: 'https://concussionsontario.org/concussion/guideline-section/mental-health-disorders',
  },
  concac: {
    short: 'Living Concussion · Activity',
    title:
      'Living Concussion Guidelines for Ontario adults · Return to activity, work or school',
    group: 'Canadian guidance',
    url: 'https://concussionsontario.org/concussion/guideline-section/return-to-activity_work_school_considerations',
  },
  conchead: {
    short: 'Living Concussion · Headache',
    title:
      'Living Concussion Guidelines for Ontario adults · Post-traumatic headache',
    group: 'Canadian guidance',
    url: 'https://concussionsontario.org/concussion/guideline-section/post-traumatic-headache',
  },
  cat10: {
    short: 'Ottawa · Febrile catatonia',
    title:
      'Northoff, University of Ottawa · Options for the treatment of febrile catatonia, J Psychiatry Neurosci 2010',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2895149/',
    note: 'Case-based commentary. The examples are not treatment protocols.',
  },
  cat16: {
    short: 'McGill · Catatonia',
    title:
      'Tabbane, Halayem & Joober · Clozapine for the management of persistent catatonia, J Psychiatry Neurosci 2016',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5082514/',
    note: 'Case report and discussion co-authored at McGill. Evidence for clozapine is limited.',
  },
  we14: {
    short: 'UHN · Wernicke',
    title:
      'Day & del Campo, UHN and University of Toronto · Wernicke encephalopathy, a medical emergency, CMAJ 2014',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4016094/',
  },
  porph24: {
    short: 'Canadian AHP guidance 2024',
    title:
      'Francisco Idiaquez et al. · Canadian guidance for diagnosis and management of acute hepatic porphyrias',
    group: 'Canadian guidance',
    url: 'https://pubmed.ncbi.nlm.nih.gov/38992557/',
    note: 'Published abstract. Acute clinical patterns and spot urine testing.',
  },
  cco16: {
    short: 'Cancer Care Ontario',
    title:
      'Li et al. · Management of depression in patients with cancer, a clinical practice guideline',
    group: 'Canadian guidance',
    url: 'https://pubmed.ncbi.nlm.nih.gov/27382000/',
    note: 'Ontario guideline update, publication abstract.',
  },
  pdubc26: {
    short: 'UBC · Parkinson 2026',
    title:
      'Lam et al., Pacific Parkinson’s Research Centre, University of British Columbia · Anxiety is associated with increased risk of suicidality in Parkinson’s disease',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13347580/',
    note: 'Observational analysis of 129 people evaluated for trial participation. This sample cannot estimate population suicide mortality.',
  },
  epiover: {
    short: 'SickKids · Epilepsy',
    title: 'Epilepsy, an overview · AboutKidsHealth',
    group: 'Canadian clinical references',
    url: 'https://www.aboutkidshealth.ca/epilepsy-an-overview',
  },
  epifocal: {
    short: 'SickKids · Impaired awareness',
    title: 'Focal impaired awareness seizures · AboutKidsHealth',
    group: 'Canadian clinical references',
    url: 'https://www.aboutkidshealth.ca/focal-impaired-awareness-seizures',
  },
  epiaware: {
    short: 'SickKids · Focal aware',
    title: 'Focal aware seizures · AboutKidsHealth',
    group: 'Canadian clinical references',
    url: 'https://www.aboutkidshealth.ca/focal-aware-seizures',
  },
  epiabsence: {
    short: 'SickKids · Absence',
    title: 'Absence seizures · AboutKidsHealth',
    group: 'Canadian clinical references',
    url: 'https://www.aboutkidshealth.ca/absence-seizures',
  },
  epimeds: {
    short: 'SickKids · Antiseizure therapy',
    title: 'Medications for epilepsy · AboutKidsHealth',
    group: 'Canadian clinical references',
    url: 'https://www.aboutkidshealth.ca/medications-for-epilepsy',
  },
  epiresect: {
    short: 'SickKids · Resective surgery',
    title: 'Resective epilepsy surgery · AboutKidsHealth',
    group: 'Canadian clinical references',
    url: 'https://www.aboutkidshealth.ca/resective-epilepsy-surgery',
  },
  mitriage: {
    short: 'Sunnybrook · MI triage',
    title:
      'Atzema et al. · The effect of a charted history of depression on emergency department triage and outcomes in patients with acute myocardial infarction, CMAJ 2011',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3071386/',
  },
  midep: {
    short: 'UBC · MI outcomes',
    title:
      'Grunau et al. · Is early- and late-onset depression after acute myocardial infarction associated with long-term survival in older adults? A population-based study. Canadian Journal of Cardiology 2006',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2560547/',
  },
  deldrug23: {
    short: 'Toronto · Delirium 2023',
    title:
      'Reppas-Rindlisbacher et al., Sinai Health and UHN · Antipsychotic medications for older adults with delirium admitted to hospital, CMAJ',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10426344/',
  },
  hepalgo: {
    short: 'CirrhosisCare Alberta · acute',
    title: 'Hepatic encephalopathy · diagnosis and immediate management',
    group: 'Canadian guidance',
    url: 'https://cirrhosiscare.ca/wp-content/uploads/2023/01/HE-Diagnosis-Immediate-Management-2.pdf',
  },
  hepadd: {
    short: 'CirrhosisCare Alberta · ongoing',
    title: 'Hepatic encephalopathy · additional management',
    group: 'Canadian guidance',
    url: 'https://cirrhosiscare.ca/wp-content/uploads/2022/12/HE-_additional_alg.pdf',
  },
  hepatic: {
    short: 'CirrhosisCare Alberta',
    title: 'Hepatic encephalopathy · grading, medications and resources',
    group: 'Canadian guidance',
    url: 'https://cirrhosiscare.ca/treatment-provider/hepatic-encephalopathy-hcp/',
  },
  wilsonsk: {
    short: 'SickKids · Wilson disease',
    title: 'AboutKidsHealth · Wilson disease',
    group: 'Canadian clinical references',
    url: 'https://www.aboutkidshealth.ca/wilson-disease',
  },
  porphuhn: {
    short: 'UHN · porphyria',
    title: 'Acute intermittent porphyria · three cases with neuropathy, 2019',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6558341/',
  },
  b12tor: {
    short: 'CMAJ · B12',
    title:
      'University of Toronto and Sunnybrook · Vitamin B12 deficiency, 2022',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9261952/',
  },
  cryptotor: {
    short: 'Sunnybrook · cryptococcosis',
    title:
      'CMAJ · Cryptococcal meningitis and CD4 depletion in the absence of HIV, 2003',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC143553/',
  },
  lyme26: {
    short: 'CFP · Lyme disease 2026',
    title:
      'Update on Lyme disease diagnostic approaches and protocols in Canada',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13453126/',
  },
  neurosyp: {
    short: 'CPHLN 2024',
    title:
      'Canadian Public Health Laboratory Network diagnostic recommendations for neurosyphilis in Canada',
    group: 'Canadian guidance',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12258648/',
  },
  neurosyp21: {
    short: 'CMAJ · neurosyphilis',
    title:
      'St. Michael’s Hospital · Neurosyphilis presenting as hypomania, 2021',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8354651/',
  },
  hepinfo: {
    short: 'CirrhosisCare Alberta · confusion',
    title:
      'Confusion and hepatic encephalopathy · signs, treatment and urgent assessment',
    group: 'Canadian clinical references',
    url: 'https://cirrhosiscare.ca/confusion/',
  },
  gravesab: {
    short: 'Alberta · Graves disease',
    title:
      'University of Alberta · Diagnosis and management of Graves’ disease, CMAJ 2003',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC149254/',
  },
  thyrtor: {
    short: 'Toronto · Hypothyroidism',
    title:
      'University Health Network and University of Toronto · Hypothyroidism, CMAJ 2015',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4330144/',
  },
  thyroidsk: {
    short: 'SickKids · Hypothyroidism',
    title: 'AboutKidsHealth · Hypothyroidism in children',
    group: 'Canadian clinical references',
    url: 'https://www.aboutkidshealth.ca/hypothyroidism-in-children',
  },
  phptca: {
    short: 'PHPT consensus',
    title:
      'Primary hyperparathyroidism · Canadian and international consensus on evaluation, diagnosis and management, 2016',
    group: 'Canadian guidance',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5206263/',
  },
  phptmcm: {
    short: 'CFP · Hyperparathyroidism',
    title: 'McMaster University · Primary hyperparathyroidism, 2011',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3038812/',
  },
  calcfp: {
    short: 'CFP · Hypocalcaemia',
    title:
      'Fong and Khan · Hypocalcemia, updates in diagnosis and management for primary care, 2012',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3279267/',
  },
  mgwest: {
    short: 'Western · Magnesium',
    title: 'Western University · Seizures related to hypomagnesemia, 2016',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5417264/',
  },
  ktor: {
    short: 'CMAJ · Potassium',
    title:
      'St. Michael’s Hospital · A 23-year-old woman with metabolic alkalosis and hypokalemia, 2024',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11173655/',
  },
  naqc: {
    short: 'Laval · Hyponatraemia',
    title:
      'Extreme hyponatremia complicated by osmotic demyelination in a previously healthy young individual, 2022',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9669670/',
  },
  epimood: {
    short: 'SickKids · Epilepsy and behaviour',
    title: 'AboutKidsHealth · Epilepsy and behaviour',
    group: 'Canadian clinical references',
    url: 'https://www.aboutkidshealth.ca/epilepsy-and-behaviour',
  },
  hcmaid: {
    short: 'Health Canada · MAID',
    title:
      'Medical assistance in dying · eligibility, process and the role of practitioners',
    group: 'Canadian law & forensic guidance',
    url: 'https://www.canada.ca/en/health-canada/services/health-services-benefits/medical-assistance-dying.html',
  },
  maidlaw: {
    short: 'Health Canada · Legislation',
    title:
      'Legislation in Canada · MAID and the exclusion when mental illness is the sole underlying condition, October 2026',
    group: 'Canadian law & forensic guidance',
    url: 'https://www.canada.ca/en/health-canada/services/health-services-benefits/medical-assistance-dying/legislation-canada.html',
  },
  c41: {
    short: 'Parliament · Bill C‑41',
    title:
      'LEGISinfo · 45th Parliament, 1st session, Bill C‑41, progress and proceedings',
    group: 'Canadian law & forensic guidance',
    url: 'https://www.parl.ca/legisinfo/en/bill/45-1/c-41',
    note: 'Legislative proposal. Recheck status before relying on it.',
  },
  maidhc: {
    short: 'Health Canada · Model standard',
    title:
      'Model practice standard for medical assistance in dying, March 2023',
    group: 'Canadian ethics & practice',
    url: 'https://www.canada.ca/en/health-canada/services/publications/health-system-services/model-practice-standard-medical-assistance-dying.html',
    note: 'Model for regulators. Apply current law and local standards. The mental illness eligibility date in this document has been superseded.',
  },
  maidadvice: {
    short: 'Health Canada · MAID advice',
    title: 'Advice to the profession · medical assistance in dying',
    group: 'Canadian ethics & practice',
    url: 'https://www.canada.ca/en/health-canada/services/publications/health-system-services/advice-profession-medical-assistance-dying.html',
    note: 'Use with current legislation and the applicable regulatory standard.',
  },
  qcadv: {
    short: 'Québec · Advance requests',
    title: 'Gouvernement du Québec · Advance request for medical aid in dying',
    group: 'Canadian law & forensic guidance',
    url: 'https://www.quebec.ca/en/health/health-system-and-services/end-of-life-care/medical-aid-in-dying/advance-request-medical-aid-dying',
  },
  maidreg: {
    short: 'MAID regulations',
    title:
      'Regulations for the Monitoring of Medical Assistance in Dying, SOR/2018-166, amendments through January 2024',
    group: 'Canadian law & forensic guidance',
    url: 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2018-166/FullText.html',
    note: 'Federal reporting framework. Verify current local processes and any shorter provincial or territorial deadlines.',
  },
  cpaconsent: {
    short: 'CPA · Consent 2015',
    title: 'Neilson & Chaimowitz · Informed consent to treatment in psychiatry',
    group: 'Canadian ethics & practice',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4459249/',
  },
  cmpadir: {
    short: 'CMPA · Directives 2025',
    title:
      'Healthcare directives · What you really need to know, revised November 2025',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/browse-articles/2017/healthcare-directives-what-you-really-need-to-know',
  },
  cmpafam: {
    short: 'CMPA · Families 2025',
    title:
      'Family disputes and the physician · Staying focused on safe care, revised June 2025',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/browse-articles/2016/family-disputes-and-the-physician-staying-focused-on-safe-care',
  },
  cmpaminrec: {
    short: 'CMPA · Child records 2026',
    title:
      'Responding to requests for children’s medical records, revised January 2026',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/browse-articles/2005/responding-to-requests-for-children-s-medical-records',
  },
  camhpriv: {
    short: 'CAMH · Privacy',
    title:
      'When a family member has questions about privacy and consent · Ontario',
    group: 'Canadian ethics & practice',
    url: 'https://www.camh.ca/en/health-info/guides-and-publications/when-a-family-member-has-questions-about-privacy-and-consent',
  },
  lhsccare: {
    short: 'London Health Sciences Centre',
    title: 'What is a substitute decision maker? · Ontario critical care',
    group: 'Canadian ethics & practice',
    url: 'https://www.lhsc.on.ca/critical-care-trauma-centre/what-is-a-substitute-decision-maker',
    note: 'A clinical overview of common decision-makers. Check provincial legislation for the complete hierarchy and exceptions.',
  },
  cmacode: {
    short: 'CMA Code 2026',
    title:
      'Canadian Medical Association · Code of Ethics and Professionalism, effective September 18, 2026',
    group: 'Canadian ethics & practice',
    url: 'https://policybase.cma.ca/media/PolicyPDF/PD27-01.pdf',
  },
  cmasurvey: {
    short: 'CMA · Survey 2025',
    title: 'National Physician Health Survey · 2025 results released in 2026',
    group: 'Canadian ethics & practice',
    url: 'https://digitallibrary.cma.ca/media/Digital_Library_PDF/2026-CMA-2025-National-Physician-Health-survey-EN.pdf',
  },
  rcmoc: {
    short: 'Royal College · MOC',
    title:
      'Maintenance of Certification Program · Five-year cycle requirements',
    group: 'Canadian ethics & practice',
    url: 'https://www.royalcollege.ca/en/cpd/moc-program.html',
  },
  rcmocfw: {
    short: 'Royal College · CPD',
    title:
      'Maintenance of Certification framework · Activities, credits and changes since 2024',
    group: 'Canadian ethics & practice',
    url: 'https://www.royalcollege.ca/en/cpd/moc-framework.html',
  },
  rcper: {
    short: 'Royal College · PER',
    title: 'Practice Eligibility Route to specialist certification',
    group: 'Canadian ethics & practice',
    url: 'https://www.royalcollege.ca/en/eligibility-and-exams/exam-eligibility/practice-eligibility-route.html',
  },
  cpaquality: {
    short: 'CPA · Quality review',
    title:
      'Reiss et al. · Quality Review in Psychiatry. Approved in 2016 and published in 2018',
    group: 'Canadian ethics & practice',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5846967/',
  },
  cpaphys: {
    short: 'CPA · Physician health',
    title:
      'Myers & Freeland · The Mentally Ill Physician. Issues in assessment, treatment and advocacy',
    group: 'Canadian ethics & practice',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7003112/',
  },
  cpamedia: {
    short: 'CPA · Media 2018',
    title:
      'Media guidelines for reporting on suicide · 2017 update of the CPA policy paper',
    group: 'Canadian ethics & practice',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5846968/',
  },
  cparacism: {
    short: 'CPA · Antiracism',
    title:
      'Taking action on racism and structural violence in psychiatric training and clinical practice',
    group: 'Canadian ethics & practice',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10517653/',
  },
  per26: {
    short: 'Royal College · PER 2026',
    title: 'Practice Eligibility Route guidebook · April 2026',
    group: 'Canadian ethics & practice',
    url: 'https://www.royalcollege.ca/content/dam/documents/assessment/credentials-and-exams/PER_GUIDEBOOK_APRIL_2026.pdf',
  },
  cpaplac: {
    short: 'CPA · Placebo',
    title:
      'Hasnain et al. · Use of placebo in clinical trials of psychotropic medication, approved 2017, published 2018',
    group: 'Canadian ethics & practice',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5912304/',
  },
  tcps3: {
    short: 'TCPS 2 · Consent',
    title:
      'Tri-Council Policy Statement · Ethical conduct for research involving humans. Chapter 3, the consent process',
    group: 'Canadian ethics & practice',
    url: 'https://srcr.canada.ca/policies/tcps/tri-council-policy-statement-ethical-conduct-research-involving-humans-tcps-chapter-3-consent.html',
  },
  tcps7: {
    short: 'TCPS 2 · Conflicts',
    title:
      'Tri-Council Policy Statement · Ethical conduct for research involving humans. Chapter 7, conflicts of interest',
    group: 'Canadian ethics & practice',
    url: 'https://srcr.canada.ca/policies/tcps/tri-council-policy-statement-ethical-conduct-research-involving-humans-tcps-chapter-7-conflic.html',
  },
  tcps9: {
    short: 'TCPS 2 · Chapter 9',
    title:
      'Tri-Council Policy Statement · Research involving the First Nations, Inuit and Métis Peoples of Canada',
    group: 'Canadian ethics & practice',
    url: 'https://srcr.canada.ca/policies/tcps/tri-council-policy-statement-ethical-conduct-research-involving-humans-tcps-chapter-9-researc.html',
  },
  tcps11: {
    short: 'TCPS 2 · Trials',
    title:
      'Tri-Council Policy Statement · Ethical conduct for research involving humans. Chapter 11, clinical trials',
    group: 'Canadian ethics & practice',
    url: 'https://srcr.canada.ca/policies/tcps/tri-council-policy-statement-ethical-conduct-research-involving-humans-tcps-chapter-11-clinic.html',
  },
  cpacollab: {
    short: 'CPA / CFPC 2023',
    title:
      'Kates et al. · Collaborative mental health care in Canada. Challenges, opportunities and new directions',
    group: 'Canadian ethics & practice',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10192825/',
  },
  pcparole: {
    short: 'pCPA · Public coverage',
    title:
      'Pan-Canadian Pharmaceutical Alliance · Our role in the drug reimbursement system',
    group: 'Canadian clinical references',
    url: 'https://pcpa-app.ca/insights-and-updates/our-public-reimbursement-system/our-role-system',
  },
  pcpaneg: {
    short: 'pCPA · Negotiations',
    title:
      'Pan-Canadian Pharmaceutical Alliance · Standard negotiation process for brand-name drugs',
    group: 'Canadian clinical references',
    url: 'https://pcpa-app.ca/negotiations/processes-and-frameworks/standard-negotiation-process',
  },
  pcpagen: {
    short: 'pCPA · Generics',
    title:
      'Pan-Canadian Pharmaceutical Alliance · Tiered pricing framework for generic drugs',
    group: 'Canadian clinical references',
    url: 'https://pcpa-app.ca/negotiations/drug-categories/generic-drugs',
  },
  pmprb: {
    short: 'PMPRB',
    title:
      'Government of Canada · Patented Medicine Prices Review Board mandate',
    group: 'Canadian clinical references',
    url: 'https://www.canada.ca/en/patented-medicine-prices-review.html',
  },
  hcbe25: {
    short: 'Health Canada · Bioequivalence',
    title:
      'Implementation of ICH M13A for immediate release solid oral dosage forms and changes to Canadian bioequivalence standards, December 27, 2025',
    group: 'Canadian clinical references',
    url: 'https://www.canada.ca/en/health-canada/services/drugs-health-products/drug-products/announcements/notice-ich-m13a-bioequivalence-immediate-release-solid-oral-dosage-forms.html',
  },
  ccq: {
    short: 'Civil Code of Québec',
    title:
      'Civil Code of Québec · Integrity of the person and consent to care, arts. 10–25',
    group: 'Canadian law & forensic guidance',
    url: 'https://www.legisquebec.gouv.qc.ca/en/document/cs/CCQ-1991',
  },
  qcharter: {
    short: 'Québec Charter',
    title: 'Charter of human rights and freedoms, C-12 · Duty of assistance',
    group: 'Canadian law & forensic guidance',
    url: 'https://www.legisquebec.gouv.qc.ca/en/pdf/cs/C-12.pdf',
  },
  cmparetain: {
    short: 'CMPA · Records 2026',
    title: 'Retention and transfer of clinical records, revised October 2026',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/browse-articles/2003/a-matter-of-records-retention-and-transfer-of-clinical-records',
  },
  cmpapriv: {
    short: 'CMPA · Confidentiality',
    title: 'Privacy and confidentiality in practice',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/education-events/good-practices/professionalism-ethics-and-wellness/privacy-and-confidentiality',
  },
  cmpasocial: {
    short: 'CMPA · Social media',
    title: 'Ten tips for using social media in professional practice',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/browse-articles/2024/10-tips-for-using-social-media-in-professional-practice',
  },
  cmpalawyer: {
    short: 'CMPA · Lawyers',
    title:
      'Authorization to provide medical records to lawyers, revised October 2023',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/browse-articles/2018/did-you-know-you-need-authorization-to-provide-medical-records-to-lawyers',
  },
  cmpapolice: {
    short: 'CMPA · Police 2026',
    title: 'Physician interactions with police, revised May 2026',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/browse-articles/2011/physician-interactions-with-police',
  },
  cmpasub: {
    short: 'CMPA · Subpoenas',
    title: 'Subpoenas and physicians’ responsibilities, revised May 2023',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/browse-articles/1995/subpoenas-what-are-a-physician-s-responsibilities',
  },
  cmpawitness: {
    short: 'CMPA · Testifying',
    title:
      'Testifying · What it involves and how to do it effectively, revised September 2022',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/browse-articles/2018/testifying--what-it-involves-and-how-to-do-it-effectively',
  },
  cmpaclose: {
    short: 'CMPA · Closing a practice',
    title:
      'Closing or leaving a practice · Tips for primary care physicians, revised August 2024',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/browse-articles/2020/closing-or-leaving-a-practice-tips-for-physicians',
  },
  cmpaadmin: {
    short: 'CMPA · Administration',
    title:
      'Principles of assistance · Providing medical input in an administrative role',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/membership/protection-for-members/principles-of-assistance/providing-medical-input-in-an-administrative-role',
  },
  cmpaclinic: {
    short: 'CMPA · Clinics',
    title:
      'Principles of assistance · Working in a clinic, private facility or professional corporation',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/membership/protection-for-members/principles-of-assistance/assistance-to-clinics-facilities-and-professional-corporations',
  },
  cmpagood: {
    short: 'CMPA · Good Samaritan',
    title: 'Principles of assistance · Providing care as a good Samaritan',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/membership/protection-for-members/principles-of-assistance/providing-care-as-a-good-samaritan',
  },
  cmpanonres: {
    short: 'CMPA · Non-residents',
    title:
      'Principles of assistance · Treating non-residents of Canada, revised June 2024',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/membership/protection-for-members/principles-of-assistance/treating-non-residents-of-canada',
  },
  cmpaagree: {
    short: 'CMPA · Jurisdiction',
    title: 'Governing Law and Jurisdiction Agreement',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/risk-management-toolbox/governing-law-and-jurisdiction-agreement',
  },
  cmpacpg: {
    short: 'CMPA · Guidelines 2026',
    title: 'Using clinical practice guidelines wisely, revised October 2026',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/browse-articles/2021/using-clinical-practice-guidelines-wisely',
  },
  cmpacollab: {
    short: 'CMPA · Collaboration',
    title: 'Collaborative care · A medical liability perspective',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/handbooks/collaborative-care-a-medical-liability-perspective',
  },
  cmpadelegate: {
    short: 'CMPA · Trainees',
    title: 'Delegation and supervision of trainees, revised December 2022',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/education-events/good-practices/physician-team/delegation-and-supervision-of-trainees',
  },
  cmpacomplaint: {
    short: 'CMPA · Regulation',
    title:
      'Understanding how Colleges handle complaints or allegations of professional misconduct, revised March 2023',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/browse-articles/2012/understanding-how-colleges-handle-complaints-or-allegations-of-professional-misconduct',
  },
  cmpanotice: {
    short: 'CMPA · Complaints 2026',
    title:
      'What to do if you’re notified of a College complaint, revised July 2026',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/advice-publications/browse-articles/2018/what-to-do-if-you-re-notified-of-a-college-complaint',
  },
  cmpachart: {
    short: 'CMPA · Documentation',
    title: 'Documentation and record keeping · Good practices',
    group: 'Canadian ethics & practice',
    url: 'https://www.cmpa-acpm.ca/en/education-events/good-practices/physician-patient/documentation-and-record-keeping',
  },
  onsdm: {
    short: 'Ontario Health · Consent',
    title:
      'Palliative Care Quality Standard, Quality Statement 3 · Substitute decision-making and the Ontario hierarchy, 2024',
    group: 'Canadian ethics & practice',
    url: 'https://www.ontariohealth.ca/content/dam/ontariohealth/documents/filter-list/qs/qs-palliative-care-quality-standard-2024-en.pdf',
  },
  qcendlife: {
    short: 'Québec · End-of-life care',
    title:
      'Act respecting end-of-life care · Advance requests for medical aid in dying, ss. 29.1–30.2',
    group: 'Canadian law & forensic guidance',
    url: 'https://www.legisquebec.gouv.qc.ca/en/document/cs/S-32.0001',
  },
  ontscribe: {
    short: 'Ontario IPC · AI scribes 2026',
    title:
      'Information and Privacy Commissioner of Ontario · AI scribes and health information, January 2026',
    group: 'Canadian ethics & practice',
    url: 'https://www.ipc.on.ca/en/media/6177/download?attachment',
  },
  ontcorrect: {
    short: 'Ontario IPC · Corrections',
    title:
      'Information and Privacy Commissioner of Ontario · Accessing or correcting your personal health information',
    group: 'Canadian ethics & practice',
    url: 'https://www.ipc.on.ca/en/health-individuals/accessing-or-correcting-your-personal-health-information',
  },
  ontconsent: {
    short: 'Ontario IPC · Consent',
    title:
      'Information and Privacy Commissioner of Ontario · Consent and your personal health information',
    group: 'Canadian ethics & practice',
    url: 'https://www.ipc.on.ca/en/health-individuals/consent-and-your-personal-health-information',
  },
  ontprivacy: {
    short: 'Ontario IPC · PHIPA',
    title:
      'Information and Privacy Commissioner of Ontario · Frequently Asked Questions on the Personal Health Information Protection Act',
    group: 'Canadian ethics & practice',
    url: 'https://www.ipc.on.ca/en/media/2905/download?attachment',
  },
  cmaseat: {
    short: 'CMA · Restraints',
    title:
      'CMA Driver’s Guide, 10th edition · Section 24. Seat belts, airbags and child restraints',
    group: 'Canadian ethics & practice',
    url: 'https://driversguide.ca/sections/seat-belts-airbags-and-child-restraints',
  },
  on53: {
    short: 'Ontario · Form 53',
    title:
      'Ontario Rules of Civil Procedure · Form 53, Acknowledgment of Expert’s Duty',
    group: 'Canadian law & forensic guidance',
    url: 'https://ontariocourtforms.on.ca/en/rules-of-civil-procedure-forms/53/',
  },
  opsdt: {
    short: 'Ontario · Discipline Tribunal',
    title:
      'Ontario Physicians and Surgeons Discipline Tribunal · Panel composition, hearings and decisions',
    group: 'Canadian law & forensic guidance',
    url: 'https://hpdt.ca/home/opsdt/',
  },
  rcframework26: {
    short: 'CanMEDS 2026 · Competencies',
    title:
      'Royal College of Physicians and Surgeons of Canada · CanMEDS 2026 Physician Competency Framework',
    group: 'Canadian ethics & practice',
    url: 'https://www.royalcollege.ca/content/dam/rcpsc-site-v2/canmeds/2026-canmeds-framework-accessible-e.pdf',
  },
  cpaed15: {
    short: 'CPA · Emergency 2015',
    title:
      'Lofchy et al. · Emergency Psychiatry. Clinical and Training Approaches',
    group: 'Canadian ethics & practice',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4500189/',
    note: 'Historical CPA position. Compare with the newer CPA emergency psychiatry paper.',
  },
  cjem08: {
    short: 'CJEM · Brubacher 2008',
    title:
      'Brubacher et al. · Substance-related problems in patients visiting an urban Canadian emergency department',
    group: 'Canadian clinical references',
    url: 'https://pubmed.ncbi.nlm.nih.gov/19019269/',
  },
  ccsmhaud19: {
    short: 'CCSMH 2019 · Alcohol',
    title: 'Canadian guidelines on alcohol use disorder among older adults',
    group: 'Canadian guidance',
    url: 'https://ccsmh.ca/wp-content/uploads/2019/12/Final_Alcohol_Use_DisorderV6.pdf',
  },
  cas26: {
    short: 'CAS 2026',
    title:
      'Canadian Anesthesiologists’ Society · Guidelines to the Practice of Anesthesia, Revised Edition 2026',
    group: 'Canadian guidance',
    url: 'https://www.cas.ca/CASAssets/Documents/Practice-Resources/Guidelines/CAS_Guidelines_Anesthesia_2026.pdf',
    note: 'General Canadian anaesthetic guidance. Apply with the individual ECT and anaesthesia plan.',
  },
  quelicin24: {
    short: 'Quelicin 2024',
    title:
      'Pfizer Canada · Quelicin (succinylcholine chloride injection USP), prescribing information, 26 February 2024',
    group: 'Canadian guidance',
    url: 'https://webfiles.pfizer.com/file/517d6ca7-f71f-436b-bb26-953706899cd2?referrer=ccb731e5-4f2d-4f4a-b2dc-e5e912145fc6',
  },
  lorinj23: {
    short: 'Lorazepam injection 2023',
    title:
      'Pfizer Canada · Lorazepam Injection USP 4 mg/mL, product monograph, 19 September 2023',
    group: 'Canadian guidance',
    url: 'https://webfiles.pfizer.com/file/230c4d23-edaf-46d3-a34c-0f85b08d696c?referrer=ccb731e5-4f2d-4f4a-b2dc-e5e912145fc6',
    note: 'Formulation-specific labelling. Check the product in use and local protocols.',
  },
  lorsl23: {
    short: 'Lorazepam SL 2023',
    title: 'AA Pharma · Lorazepam Sublingual, product monograph, 21 June 2023',
    group: 'Canadian guidance',
    url: 'https://www.aapharma.ca/downloads/en/PIL/2021/Lorazepam_PM_EN.pdf',
  },
  dpd26: {
    short: 'Health Canada · DPD 2026',
    title:
      'Health Canada · Drug Product Database data extracts, 1 December 2026',
    group: 'Canadian guidance',
    url: 'https://www.canada.ca/en/health-canada/services/drugs-health-products/drug-products/drug-product-database/what-data-extract-drug-product-database.html',
    note: 'Approved and marketed human products. Cross-check active ingredient, route, form and status by product. A listing cannot guarantee stock, coverage or access.',
  },
  hcolanzsafety: {
    short: 'Health Canada · Olanzapine',
    title:
      'Health Canada · Summary Safety Review of olanzapine, SIADH and hyponatremia',
    group: 'Canadian guidance',
    url: 'https://dhpp.hpfb-dgpsa.ca/review-documents/resource/SSR1725462803755/',
  },
  hcgabasafety: {
    short: 'Health Canada · Gabapentin',
    title:
      'Health Canada · Summary Safety Review of gabapentin and worsening myasthenia gravis',
    group: 'Canadian guidance',
    url: 'https://dhpp.hpfb-dgpsa.ca/review-documents/resource/SSR1797536725862/',
  },
  capqacet26: {
    short: 'Québec 2026 · NAC',
    title:
      'Centre antipoison du Québec · Guide canadien des antidotes, Acétylcystéine, 23 February 2026',
    group: 'Canadian guidance',
    url: 'https://www.ciusss-capitalenationale.gouv.qc.ca/antidotes/acetylcysteine',
    note: 'Regional hospital guidance. Consult the treating poison centre for a case-specific plan.',
  },
  capqchar26: {
    short: 'Québec 2026 · Charcoal',
    title:
      'Centre antipoison du Québec · Guide canadien des antidotes, Charbon de bois activé, 10 February 2026',
    group: 'Canadian guidance',
    url: 'https://www.ciusss-capitalenationale.gouv.qc.ca/antidotes/charbon-de-bois-active',
    note: 'Regional hospital guidance. Consult the treating poison centre for a case-specific plan.',
  },
  capqfome26: {
    short: 'Québec 2026 · Fomepizole',
    title:
      'Centre antipoison du Québec · Guide canadien des antidotes, Fomépizole, 10 November 2026',
    group: 'Canadian guidance',
    url: 'https://www.ciusss-capitalenationale.gouv.qc.ca/antidotes/fomepizole',
    note: 'Regional hospital guidance. Consult the treating poison centre for a case-specific plan.',
  },
  capqnalo26: {
    short: 'Québec 2026 · Naloxone',
    title:
      'Centre antipoison du Québec · Guide canadien des antidotes, Naloxone en centre hospitalier, 10 November 2026',
    group: 'Canadian guidance',
    url: 'https://www.ciusss-capitalenationale.gouv.qc.ca/antidotes/naloxone-en-centre-hospitalier',
    note: 'Regional hospital guidance. Consult the treating poison centre for a case-specific plan.',
  },
  capqphys26: {
    short: 'Québec 2026 · Physostigmine',
    title:
      'Centre antipoison du Québec · Guide canadien des antidotes, Physostigmine, 22 July 2026',
    group: 'Canadian guidance',
    url: 'https://www.ciusss-capitalenationale.gouv.qc.ca/antidotes/physostigmine',
    note: 'Regional hospital guidance. Consult the treating poison centre for a case-specific plan.',
  },
  capqriva26: {
    short: 'Québec 2026 · Rivastigmine',
    title:
      'Centre antipoison du Québec · Guide canadien des antidotes, Rivastigmine, 22 July 2026',
    group: 'Canadian guidance',
    url: 'https://www.ciusss-capitalenationale.gouv.qc.ca/antidotes/rivastigmine',
    note: 'Regional hospital guidance. Consult the treating poison centre for a case-specific plan.',
  },
  opcriva26: {
    short: 'OPC 2026 · Rivastigmine',
    title:
      'Ontario Poison Centre · Alternatives to physostigmine salicylate for anticholinergic toxicity, May 2026',
    group: 'Canadian guidance',
    url: 'https://www.ontariopoisoncentre.ca/siteassets/pdfs/english/patient-care-resources-documents/alternativestophysostigmine_20260506.pdf',
  },
  opcphys26: {
    short: 'OPC 2026 · Physostigmine',
    title:
      'Ontario Poison Centre · Physostigmine salicylate for anticholinergic toxicity, May 2026',
    group: 'Canadian guidance',
    url: 'https://www.ontariopoisoncentre.ca/siteassets/pdfs/english/patient-care-resources-documents/physostigminesalicylate_20260506.pdf',
  },
  lurhc12: {
    short: 'Health Canada · Latuda 2012',
    title:
      'Health Canada · Summary Basis of Decision for Latuda, issued 15 October 2012',
    group: 'Canadian guidance',
    url: 'https://dhpp.hpfb-dgpsa.ca/review-documents/resource/SBD00084/',
    note: 'Original Canadian regulatory review of acute schizophrenia and its supporting studies. Check the current product label for later indications and dosing.',
  },
  capqbrom24: {
    short: 'Québec 2024 · Bromocriptine',
    title:
      'Centre antipoison du Québec · Guide canadien des antidotes, Bromocriptine, 2024-02-27',
    group: 'Canadian guidance',
    url: 'https://www.ciusss-capitalenationale.gouv.qc.ca/antidotes/bromocriptine',
    note: 'Regional hospital guidance. Use only with poison-centre advice.',
  },
  capqdant24: {
    short: 'Québec 2024 · Dantrolene',
    title:
      'Centre antipoison du Québec · Guide canadien des antidotes, Dantrolène, 2024-10-17',
    group: 'Canadian guidance',
    url: 'https://www.ciusss-capitalenationale.gouv.qc.ca/antidotes/dantrolene',
    note: 'Regional hospital guidance. Use only with poison-centre advice.',
  },
  capqcypr21: {
    short: 'Québec 2021 · Cyproheptadine',
    title:
      'Centre antipoison du Québec · Guide canadien des antidotes, Cyproheptadine, 2021-09-28',
    group: 'Canadian guidance',
    url: 'https://www.ciusss-capitalenationale.gouv.qc.ca/antidotes/cyproheptadine',
    note: 'Regional hospital guidance. Use only with poison-centre advice.',
  },
  capqlevo23: {
    short: 'Québec 2023 · Levocarnitine',
    title:
      'Centre antipoison du Québec · Guide canadien des antidotes, Lévocarnitine, 2023-01-16',
    group: 'Canadian guidance',
    url: 'https://www.ciusss-capitalenationale.gouv.qc.ca/antidotes/levocarnitine',
    note: 'Regional hospital guidance. Use only with poison-centre advice.',
  },
  pmslur20: {
    short: 'pms-Lurasidone 2020',
    title:
      'Pharmascience Inc. · pms-Lurasidone (lurasidone hydrochloride tablets), Canadian product monograph, 30 September 2020',
    group: 'Canadian guidance',
    url: 'https://www.pharmascience.com/wp-content/uploads/2023/07/pms-LURASIDONE-PM-E-2020-09-30.pdf',
    note: 'Professional sections distinguish studied populations, age-specific indications and dose adjustments for this generic. Check the product and version in use.',
  },
  sanislur24: {
    short: 'Sanis lurasidone 2024 · Leaflet',
    title:
      'Sanis Health Inc. · Lurasidone, Canadian product monograph, Part III, 13 June 2024',
    group: 'Canadian guidance',
    url: 'https://dis-prod.assetful.loblaw.ca/content/dam/loblaw-companies-limited/creative-assets/sanis/2021/leaflets/LURASIDONE-leaflet%2006-13-24.pdf',
    note: 'Consumer information only. Use the professional monograph for the exact formulation when interpreting indications and dose adjustments.',
  },
  pmsbus26: {
    short: 'pms-Buspirone 2026',
    title:
      'Pharmascience Inc. · pms-Buspirone (buspirone hydrochloride 10 mg tablets), Canadian product monograph, revised 24 September 2026',
    group: 'Canadian guidance',
    url: 'https://www.pharmascience.com/wp-content/uploads/2023/07/pms-BUSPIRONE-pm-en-2026-09-24-305539.pdf',
    note: 'Sections 3 and 4.1 use benzodiazepine wording inconsistent with the mechanism in §10.1. Follow the specific safety precautions and verify the edition in use.',
  },
  pmstraz26: {
    short: 'pms-Trazodone · v1',
    title:
      'Pharmascience Inc. · pms-Trazodone (trazodone hydrochloride tablets), Canadian product monograph, revision 15 April 2015, version 1 dated 4 June 2026',
    group: 'Canadian guidance',
    url: 'https://www.pharmascience.com/wp-content/uploads/2023/07/pms-Trazodone-pm-en-live-2026-06-04.pdf',
    note: 'The professional dosage section on p. 13 adds exceptions to the usual dose described for patients on p. 24. The version date differs from the revision date.',
  },
  pmszop26: {
    short: 'pms-Zopiclone 2026',
    title:
      'Pharmascience Inc. · pms-Zopiclone tablets, Canadian product monograph, authorized 21 May 2026, version 1 dated 23 November 2026',
    group: 'Canadian guidance',
    url: 'https://www.pharmascience.com/wp-content/uploads/2023/07/pms-ZOPICLONE-pm-en-live-2026-11-23.pdf',
  },
  pmsari26: {
    short: 'pms-Aripiprazole · v2',
    title:
      'Pharmascience Inc. · pms-Aripiprazole tablets, Canadian product monograph, revised 17 October 2022, version 2 dated 29 May 2026',
    group: 'Canadian guidance',
    url: 'https://www.pharmascience.com/wp-content/uploads/2023/07/pms-ARIPIPRAZOLE-pm-en-live-2026-05-29.pdf',
    note: 'This generic edition lists schizophrenia and related psychotic disorders in adults and schizophrenia in adolescents aged 15–17. Compare indications against the particular oral product.',
  },
  pmsdone25: {
    short: 'pms-Donepezil 2025',
    title:
      'Pharmascience Inc. · pms-Donepezil (donepezil hydrochloride tablets), Canadian product monograph, revised 14 May 2025',
    group: 'Canadian guidance',
    url: 'https://www.pharmascience.com/wp-content/uploads/2023/07/pms-DONEPEZIL-pm-en-approved-2025-05-14.pdf',
    note: 'Check the specific product. The formal contraindications in §2 take precedence over the more general QT caution in §7.',
  },
  pmsvpa26: {
    short: 'pms-Valproic Acid 2026',
    title:
      'Pharmascience Inc. · pms-Valproic Acid and pms-Valproic Acid E.C., Canadian product monograph, authorized 4 September 2026',
    group: 'Canadian guidance',
    url: 'https://www.pharmascience.com/wp-content/uploads/2023/07/pms-VALPROIC-ACID-E.C.pm-en-approved-2026-09-04-503002.pdf',
    note: 'The indications are for seizures. Read the pregnancy exception in that context. Refer to the divalproex product and clinical guidelines for bipolar treatment.',
  },
  canadapt17: {
    short: 'CAN-ADAPTT · Algorithm',
    title:
      'CAMH · CAN-ADAPTT, Algorithm for tailoring pharmacotherapy, Canadian edition, June 2017',
    group: 'Canadian guidance',
    url: 'https://intrepidlab.ca/en/teach/Documents/Pharmacotherapy%20Algorithm%20JAN2018%20updated.pdf',
    note: 'Smoking cessation algorithm. The footer gives June 2017 as the edition date. The linked file is dated 2018. See the 2025 Task Force for current adult intervention recommendations.',
  },
  bcvar22: {
    short: 'BC Children’s · Varenicline',
    title:
      'BC Children’s Kelty Mental Health Resource Centre · Varenicline medication sheet, April 2022',
    group: 'Canadian guidance',
    url: 'https://keltymentalhealth.ca/sites/default/files/resources/Varenicline_MedicationSheet2022.pdf',
    note: 'Hospital education resource for young people and families. These smoking cessation schedules do not establish an indication for youth or vaping.',
  },
  bcclom22: {
    short: 'BC Children’s · Clomipramine',
    title:
      'BC Children’s Kelty Mental Health Resource Centre · Clomipramine medication sheet, April 2022',
    group: 'Canadian guidance',
    url: 'https://keltymentalhealth.ca/sites/default/files/resources/Clomipramine_MedicationSheet2022.pdf',
    note: 'Patient education resource. The Canadian paediatric approval statement differs from CANMAT/ICOCS footnote 1. Verify the professional monograph for the specific product.',
  },
  pmsator25: {
    short: 'pms-Atorvastatin · v2',
    title:
      'Pharmascience Inc. · pms-Atorvastatin (atorvastatin calcium), Canadian product monograph, revised 25 March 2022, version 2 dated 24 January 2025',
    group: 'Canadian guidance',
    url: 'https://www.pharmascience.com/wp-content/uploads/2025/03/pms-ATORVASTATIN-pm-en-live-2025-01-24.pdf',
  },
  pmspan23: {
    short: 'pms-Pantoprazole 2023',
    title:
      'Pharmascience Inc. · pms-Pantoprazole (pantoprazole sodium delayed-release tablets), Canadian product monograph, revised 19 September 2023',
    group: 'Canadian guidance',
    url: 'https://www.pharmascience.com/wp-content/uploads/2023/07/pms-PANTOPRAZOLE-pm-en-2023-09-19-275567.pdf',
  },
  pmsgaba26: {
    short: 'pms-Gabapentin 2026',
    title:
      'Pharmascience Inc. · pms-Gabapentin, Canadian product monograph, revised 27 April 2026',
    group: 'Canadian guidance',
    url: 'https://www.pharmascience.com/wp-content/uploads/2023/07/pms-GABAPENTIN-pm-en-2026-04-27-306911.pdf',
  },
  dam23: {
    short: 'Diacetylmorphine 2023',
    title:
      'Pharmascience Inc. · Diacetylmorphine Hydrochloride (diamorphine hydrochloride for injection), Canadian product monograph, revised 4 October 2023',
    group: 'Canadian guidance',
    url: 'https://www.pharmascience.com/wp-content/uploads/2025/03/Diacetylmorphine-Hydrochloride-pm-en-approved-2023-10-04_270525.pdf',
    note: 'Product-specific supervised injectable opioid agonist therapy. Apply with the specialist programme and provincial or territorial requirements.',
  },
  catmac16: {
    short: 'McMaster · Catatonia 2016',
    title:
      'Rasmussen, Mazurek & Rosebush · Catatonia. Our current understanding of its diagnosis, treatment and pathophysiology · World Journal of Psychiatry, 2016',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5183991/',
    note: 'Clinical review and observational series from McMaster University, Hamilton, Ontario. The lorazepam trial describes the authors’ approach. Catatonia is an off-label use.',
  },
  catmac10: {
    short: 'McMaster · Catatonia 2010',
    title:
      'Rosebush & Mazurek · Catatonia and its treatment · Schizophrenia Bulletin, 2010',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2833127/',
    note: 'McMaster University, Hamilton, Ontario. Clinical experience and recommendations from the same group as the 2016 review. The two reports may include the same patients.',
  },
  catwd18: {
    short: 'Manitoba · Withdrawal catatonia',
    title:
      'Lander, Bastiampillai & Sareen · Review of withdrawal catatonia. What does this reveal about clozapine? · Translational Psychiatry, 2018',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6068101/',
    note: 'University of Manitoba-led review of case reports and series. Treatment suggestions have low certainty. Follow current Canadian product and registry requirements for any clozapine restart.',
  },
  auroat18: {
    short: 'Auro-Atomoxetine 2018',
    title:
      'Auro Pharma Inc. · Atomoxetine capsules, Canadian product monograph, prepared 3 January 2018',
    group: 'Canadian guidance',
    url: 'https://auropharma.ca/wp-content/uploads/2022/10/Auro-Atomoxetine.pdf',
    note: 'This product separates youth up to 70 kg from heavier youth and adults. Check the current formulation when applying a chart.',
  },
  pmsmph22: {
    short: 'pms-Methylphenidate 2022',
    title:
      'Pharmascience Inc. · Methylphenidate hydrochloride tablets, Canadian product monograph, revised 17 October 2022',
    group: 'Canadian guidance',
    url: 'https://www.pharmascience.com/wp-content/uploads/2023/07/pms-METHYLPHENIDATE-pm-e-2022-10-17.pdf',
    note: 'Immediate-release formulation.',
  },
  aamph25: {
    short: 'AA-Methylphenidate SR 2025',
    title:
      'AA Pharma Inc. · Methylphenidate hydrochloride 20 mg extended-release tablets, Canadian product monograph, authorized 7 November 2025',
    group: 'Canadian guidance',
    url: 'https://www.aapharma.ca/downloads/en/PIL/2021/Methylphenidate_PM_EN.pdf',
    note: 'Applies to the eight-hour SR formulation.',
  },
  camhmst26: {
    short: 'CAMH · MST 2026',
    title:
      'Centre for Addiction and Mental Health · Large confirmatory clinical trial shows efficacy and safety of new brain stimulation therapy for depression',
    group: 'Canadian clinical references',
    url: 'https://www.camh.ca/en/camh-news-and-stories/rsch-large-confirmatory-clinical-trial-shows-efficacy-and-safety-of-new-brain-stimulation-therapy',
    note: 'Toronto, April 15, 2026. Institutional summary of CREST-MST. The headline response rate and the trial’s primary remission endpoint measure different outcomes.',
  },
  crest26: {
    short: 'CREST-MST 2026',
    title:
      'Blumberger et al. · Confirmatory efficacy and safety trial of magnetic seizure therapy versus right unilateral ultra-brief electroconvulsive therapy in depression',
    group: 'Canadian clinical references',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13157641/',
    note: 'CAMH and UC San Diego co-led this randomized trial at one Canadian and two US centres. The Lancet Psychiatry, May 2026. Study results in adults with nonpsychotic MDD. CANMAT 2023 predates these findings.',
  },
  umdop25: {
    short: 'UdeM · Striatum 2025',
    title:
      'Brès · Exploration des rôles fonctionnels de la libération axonale rapide de dopamine',
    group: 'Canadian clinical references',
    url: 'https://umontreal.scholaris.ca/items/7b0e4eea-7dc8-4781-b098-c1e56eb0d01e',
    note: 'Université de Montréal, Département de neurosciences, Faculté de médecine. French-language master’s thesis. The introductory review on pages 30–31 describes the classic basal ganglia model.',
  },
  sublocade25: {
    short: 'Sublocade 2025',
    title:
      'Indivior UK Limited · Sublocade extended-release buprenorphine, Canadian product monograph, prepared 15 December 2025',
    group: 'Canadian guidance',
    url: 'https://www.indivior.com/dam/documents/our-products/country-medicines/canada/PM-Clean-ENG-2025.pdf',
    note: 'Subcutaneous depot only. The December revision includes rapid initiation and additional injection sites.',
  },
  pmsbup23: {
    short: 'pms-Buprenorphine-Naloxone 2023',
    title:
      'Pharmascience Inc. · pms-Buprenorphine-Naloxone sublingual tablets, Canadian product monograph, revised 25 September 2023',
    group: 'Canadian guidance',
    url: 'https://www.pharmascience.com/wp-content/uploads/2023/07/pms-BUPRENORPHINE-NALOXONE-pm-en-approved-2023-09-29-275826.pdf',
    note: 'Specific to the 2 mg/0.5 mg and 8 mg/2 mg tablets. Other products and provincial protocols may differ.',
  },
  cfpbup26: {
    short: 'CFP 2026 · Fentanyl and buprenorphine',
    title:
      'Aboud & Albert · Buprenorphine initiation in fentanyl use. Practical strategies for family physicians. Canadian Family Physician 72, 529–533, September 2026',
    group: 'Canadian guidance',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13566682/',
    note: 'Canadian clinical review including off-label examples. For authorized depot dosing and supervision, see the product monograph.',
  },
  pmsmeth24: {
    short: 'pms-Methadone 2024',
    title:
      'Pharmascience Inc. · pms-Methadone Hydrochloride Oral Concentrate 10 mg/mL, Canadian product monograph, authorized 29 October 2024',
    group: 'Canadian guidance',
    url: 'https://www.pharmascience.com/wp-content/uploads/2025/03/pms-METHADONE-ORAL-CONCENTRATE-pm-en-2024-10-29-284304.pdf',
    note: 'Product-specific instructions for the oral concentrate used in opioid dependence.',
  },
  sudethics26: {
    short: 'CJP 2026 · Involuntary care',
    title:
      'Bahji et al. · Psychiatric perspectives on involuntary treatment for substance use disorders. Ethics, evidence, and clinical responsibility. Canadian Journal of Psychiatry, 17 December 2026',
    group: 'Canadian guidance',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13881673/',
    note: 'Canadian university and clinical authors. A perspective outlining proposed safeguards. Provincial and territorial law governs authority and consent.',
  },
  statin26: {
    short: 'CFP 2026 · Statin deprescribing',
    title:
      'Thompson et al. · Deprescribing statins for adults 65 years of age and older. Evidence-based clinical practice guideline. Canadian Family Physician 72, 534–545, September 2026',
    group: 'Canadian guidance',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13566657/',
    note: 'Continuation decisions for people aged 65 or older already tolerating a statin.',
  },
  pdposture26: {
    short: 'CMAJ 2026 · Postural hypotension',
    title:
      'Zhu et al. · Orthostatic hypotension in Parkinson disease. CMAJ 198, E444, 30 March 2026',
    group: 'Canadian guidance',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13035394/',
    note: 'Canadian clinical teaching article on screening, differential diagnosis and symptom management.',
  },
  cmajpots22: {
    short: 'CMAJ 2022 · Orthostatic intolerance',
    title:
      'Raj et al. · Diagnosis and management of postural orthostatic tachycardia syndrome. CMAJ 194, E378–E385, 14 March 2022',
    group: 'Canadian guidance',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8920526/',
    note: 'Canadian review. Box 2 specifies the size of a significant sustained orthostatic blood pressure drop when assessing for POTS.',
  },
  cleardem25: {
    short: 'CLEAR 2025 · Dementia disclosure',
    title:
      'Ismail et al. · Culturally sensitive CLEAR guidelines on disclosing and communicating a diagnosis of dementia. Alzheimer’s & Dementia 21, e70744, 2025',
    group: 'Canadian guidance',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12519505/',
    note: 'Canadian-led disclosure recommendations incorporating patient, care partner and cultural perspectives.',
  },
  cmadem: {
    short: 'CMA · Dementia and driving',
    title:
      'Canadian Medical Association · CMA Driver’s Guide, 10th edition, section 8. Dementia',
    group: 'Canadian guidance',
    url: 'https://driversguide.ca/sections/dementia',
    note: 'The chapter compares earlier criteria with updated consensus recommendations in Table 2. Reporting requirements depend on jurisdiction.',
  },
  ccsmhalc23: {
    short: 'CCSMH · Alcohol update',
    title:
      'Canadian Coalition for Seniors’ Mental Health · Alcohol use clinical guidelines for older adults, 2023 guidelines update',
    group: 'Canadian guidance',
    url: 'https://ccsmh.ca/areas-of-focus/alcohol-use/clinical-guidelines/',
    note: 'The update on this page revises the risk advice in the older PDF. Its per-occasion wording differs from the national 2026 screening threshold.',
  },
  ccfraud26: {
    short: 'CCSMH 2026 · Financial fraud',
    title:
      'Canadian Coalition for Seniors’ Mental Health · Supporting older adults affected by financial fraud. Guidance for health care practitioners and allies, 2026',
    group: 'Canadian guidance',
    url: 'https://ccsmh.ca/wp-content/uploads/2026/03/FINAL-CCSMH-Fraud-Info-Sheet-Supporting-Older-Adults-1.pdf',
  },
  bcnalt23: {
    short: 'BC Children’s · Naltrexone',
    title:
      'BC Children’s Hospital, Kelty Mental Health Resource Centre · Naltrexone (ReVia), medication sheet, June 2023',
    group: 'Canadian guidance',
    url: 'https://keltymentalhealth.ca/sites/default/files/resources/Naltrexone_MedicationSheet_June2023.pdf',
  },
  genetic17: {
    short: 'Genetic Non-Discrimination Act',
    title:
      'Parliament of Canada · Genetic Non-Discrimination Act, S.C. 2017, c. 3',
    group: 'Canadian law & forensic guidance',
    url: 'https://www.parl.ca/DocumentViewer/en/42-1/bill/S-201/royal-assent',
    note: 'Text of Bill S-201 at royal assent in 2017. Check current legislation for legal decisions.',
  },
  camesamon11: {
    short: 'CAMESA 2011 · Monitoring',
    title:
      'Pringsheim et al. · Evidence-based recommendations for monitoring safety of second generation antipsychotics in children and youth. Journal of the Canadian Academy of Child and Adolescent Psychiatry, 2011',
    group: 'Canadian guidance',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3143700/',
    note: 'The laboratory schedule is drug- and age-specific. Table 3 reports the strength of each recommendation.',
  },
  camhweight25: {
    short: 'CAMH 2025 · Weight gain',
    title:
      'Centre for Addiction and Mental Health · The semaglutide era, considering medication-related weight gain. Quick Takes, July 2025',
    group: 'Canadian guidance',
    url: 'https://www.camh.ca/en/professionals/podcasts/quick-takes/qt-july-2025---the-semaglutide-era-considering-medication-related-weight-gain',
    note: 'Professional discussion of weight management. Refer to Obesity Canada for adult obesity recommendations.',
  },
  mddstim16: {
    short: 'CANMAT 2016 · Neurostimulation',
    title:
      'Milev et al. · Canadian Network for Mood and Anxiety Treatments 2016 clinical guidelines for major depressive disorder, section 4. Neurostimulation treatments',
    group: 'Canadian guidance',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4994792/',
    note: 'Historical trial parameters and denominators. Use the 2023 CANMAT update for current treatment recommendations.',
  },
  mddtherapy16: {
    short: 'CANMAT 2016 · Psychotherapy',
    title:
      'Parikh et al. · CANMAT 2016 Clinical Guidelines for the Management of Adults with Major Depressive Disorder, Section 2, Psychological Treatments',
    group: 'Canadian guidance',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4994791/',
    note: 'The 2023 update takes precedence for current treatment rankings.',
  },
  mddcam16: {
    short: 'CANMAT 2016 · Complementary treatments',
    title:
      'Ravindran et al. · CANMAT 2016 Clinical Guidelines for the Management of Adults with Major Depressive Disorder, Section 5, Complementary and Alternative Medicine Treatments',
    group: 'Canadian guidance',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4994794/',
    note: 'See the 2023 update for revised recommendations and evidence levels.',
  },
  catieerr: {
    short: 'CATIE · 2010 correction',
    title:
      'Effectiveness of antipsychotic drugs in patients with chronic schizophrenia · Correction, N Engl J Med 363, 1092–1093',
    group: 'Landmark studies',
    url: 'https://doi.org/10.1056/NEJMx100054',
    note: 'Corrects hospitalization figures and the prolactin unit in Table 3 of the 2005 report. The primary time-to-discontinuation findings stand.',
  },
  onmha: {
    short: 'Ontario · Mental Health Act',
    title: 'Ontario · Mental Health Act, R.S.O. 1990, c. M.7',
    group: 'Canadian law & forensic guidance',
    url: 'https://web.archive.org/web/20261219115751/https://www.ontario.ca/laws/statute/90m07',
    note: 'e-Laws consolidation from 21 December 2015. Archived 19 December 2026. Check current legislation for practice.',
  },
  onmhreg: {
    short: 'Ontario · MHA Reg. 741',
    title: 'Ontario · Mental Health Act, General, R.R.O. 1990, Reg. 741',
    group: 'Canadian law & forensic guidance',
    url: 'https://web.archive.org/web/20260812212511/https://www.ontario.ca/laws/regulation/900741',
    note: 'e-Laws consolidation from 25 May 2017. Archived 12 August 2026. Check current legislation for practice.',
  },
  onhcca: {
    short: 'Ontario · Health Care Consent Act',
    title: 'Ontario · Health Care Consent Act, 1996, S.O. 1996, c. 2, Sched. A',
    group: 'Canadian law & forensic guidance',
    url: 'https://web.archive.org/web/20261208172744/https://www.ontario.ca/laws/statute/96h02',
    note: 'e-Laws consolidation from 18 May 2023. Archived 8 December 2026. Check current legislation for practice.',
  },
  onsda: {
    short: 'Ontario · Substitute Decisions Act',
    title: 'Ontario · Substitute Decisions Act, 1992, S.O. 1992, c. 30',
    group: 'Canadian law & forensic guidance',
    url: 'https://web.archive.org/web/20261216062521/https://www.ontario.ca/laws/statute/92s30',
    note: 'e-Laws consolidation from 1 April 2024. Archived 16 December 2026. Check current legislation for practice.',
  },
  anafranil23: {
    short: 'Anafranil 2023',
    title:
      'Apotex · Anafranil, clomipramine tablets · Canadian product monograph',
    group: 'Canadian guidance',
    url: 'https://web.archive.org/web/20250828084545/https://pdf.hres.ca/dpd_pm/00070452.PDF',
    note: 'Revised 2 May 2023. Archived copy from Health Canada’s Drug Product Database.',
  },
  taroclomi23: {
    short: 'Taro-Clomipramine 2023',
    title:
      'Taro Pharmaceuticals · Taro-Clomipramine capsules · Canadian product monograph',
    group: 'Canadian guidance',
    url: 'https://web.archive.org/web/20240714145508/https://pdf.hres.ca/dpd_pm/00072963.PDF',
    note: 'Revised 17 October 2023. Archived copy from Health Canada’s Drug Product Database.',
  },
  apoimi25: {
    short: 'APO-Imipramine 2025',
    title: 'Apotex · APO-Imipramine tablets · Canadian product monograph',
    group: 'Canadian guidance',
    url: 'https://web.archive.org/web/20260906062628/https://pdf.hres.ca/dpd_pm/00081234.PDF',
    note: 'Revised 25 July 2025. Archived copy from Health Canada’s Drug Product Database.',
  },
  jampimi24: {
    short: 'JAMP Imipramine 2024',
    title: 'JAMP Pharma · Imipramine tablets · Canadian product monograph',
    group: 'Canadian guidance',
    url: 'https://web.archive.org/web/20260905054236/https://pdf.hres.ca/dpd_pm/00074990.PDF',
    note: 'Authorized 14 March 2024. Archived copy from Health Canada’s Drug Product Database.',
  },
  odansr22: {
    short: 'Odan Bupropion SR 2022',
    title:
      'Odan Laboratories · Bupropion SR for major depressive illness · Canadian product monograph',
    group: 'Canadian guidance',
    url: 'https://web.archive.org/web/20240714104945/https://pdf.hres.ca/dpd_pm/00067210.PDF',
    note: 'Revised 18 August 2022. Archived copy from Health Canada’s Drug Product Database. Historical edition. The product database now links a different file. Verify the latest label for prescribing.',
  },
  mintvar24: {
    short: 'Mint-Varenicline 2024',
    title:
      'Mint Pharmaceuticals · Mint-Varenicline tablets · Canadian product monograph',
    group: 'Canadian guidance',
    url: 'https://web.archive.org/web/20240713041509/https://pdf.hres.ca/dpd_pm/00075184.PDF',
    note: 'Authorized 10 April 2024. Archived copy from Health Canada’s Drug Product Database.',
  },
  aurovar25: {
    short: 'Auro-Varenicline 2025',
    title:
      'Auro Pharma · Auro-Varenicline tablets · Canadian product monograph',
    group: 'Canadian guidance',
    url: 'https://web.archive.org/web/20260310024107/https://pdf.hres.ca/dpd_pm/00078346.PDF',
    note: 'Prepared 14 January 2025. Archived copy from Health Canada’s Drug Product Database. French edition. Citations use the printed page numbers.',
  },
  longavo25: {
    short: 'Longavo 2025',
    title:
      'Teva Canada · Longavo, subcutaneous extended-release risperidone · Canadian product monograph',
    group: 'Canadian guidance',
    url: 'https://web.archive.org/web/20250831132434/https://pdf.hres.ca/dpd_pm/00080831.PDF',
    note: 'Authorized 18 June 2025. Archived copy from Health Canada’s Drug Product Database.',
  },
  okedi24: {
    short: 'Okedi 2024',
    title:
      'Laboratorios Farmacéuticos Rovi · Okedi, intramuscular extended-release risperidone · Canadian product monograph',
    group: 'Canadian guidance',
    url: 'https://web.archive.org/web/20240712235405/https://pdf.hres.ca/dpd_pm/00075022.PDF',
    note: 'Prepared 21 March 2024. Archived copy from Health Canada’s Drug Product Database. Original Canadian edition. The product database now links a different file. Verify the latest label for prescribing.',
  },
  sanispm24: {
    short: 'Sanis lurasidone 2024 · Full monograph',
    title:
      'Sanis Health · Lurasidone tablets, Parts I–III · Canadian product monograph',
    group: 'Canadian guidance',
    url: 'https://web.archive.org/web/20260512031402/https://pdf.hres.ca/dpd_pm/00075939.PDF',
    note: 'Prepared 13 June 2024. Archived copy from Health Canada’s Drug Product Database. Professional indications and dosing in Part I distinguish adolescent monotherapy from adult adjunctive treatment.',
  },
  sandlor23: {
    short: 'Sandoz lorazepam 2023',
    title:
      'Sandoz Canada · Lorazepam Injection USP, 4 mg/mL · Canadian product monograph',
    group: 'Canadian guidance',
    url: 'https://web.archive.org/web/20240713011225/https://pdf.hres.ca/dpd_pm/00071754.PDF',
    note: 'Revised 18 July 2023. Archived copy from Health Canada’s Drug Product Database.',
  },
  fklor24: {
    short: 'Fresenius Kabi lorazepam 2024',
    title:
      'Fresenius Kabi Canada · Lorazepam Injection USP, 4 mg/mL · Canadian product monograph',
    group: 'Canadian guidance',
    url: 'https://web.archive.org/web/20260906052300/https://pdf.hres.ca/dpd_pm/00076829.PDF',
    note: 'Authorized 28 August 2024. Archived copy from Health Canada’s Drug Product Database.',
  },
  onhta: {
    short: 'Ontario · Highway Traffic Act',
    title: 'Ontario · Highway Traffic Act, R.S.O. 1990, c. H.8',
    group: 'Canadian law & forensic guidance',
    url: 'https://web.archive.org/web/20261207124239/https://www.ontario.ca/laws/statute/90h08',
    note: 'e-Laws consolidation from 1 July 2026. Archived 7 December 2026. Check current legislation for practice.',
  },
  onhtareg: {
    short: 'Ontario · Drivers’ licences',
    title: 'Ontario · Highway Traffic Act, Drivers’ Licences, O. Reg. 340/94',
    group: 'Canadian law & forensic guidance',
    url: 'https://web.archive.org/web/20261114114622/https://www.ontario.ca/laws/regulation/940340',
    note: 'e-Laws consolidation from 1 July 2026. Archived 14 November 2026. Check current legislation for practice.',
  },
  oncyfsa: {
    short: 'Ontario · CYFSA',
    title:
      'Ontario · Child, Youth and Family Services Act, 2017, S.O. 2017, c. 14, Sched. 1',
    group: 'Canadian law & forensic guidance',
    url: 'https://web.archive.org/web/20261224133244/https://www.ontario.ca/laws/statute/17c14',
    note: 'e-Laws consolidation from 10 December 2026. Archived 24 December 2026. Check current legislation for practice.',
  },
  oncoroner: {
    short: 'Ontario · Coroners Act',
    title: 'Ontario · Coroners Act, R.S.O. 1990, c. C.37',
    group: 'Canadian law & forensic guidance',
    url: 'https://web.archive.org/web/20261220062250/https://www.ontario.ca/laws/statute/90c37',
    note: 'e-Laws consolidation from 2 June 2026. Archived 20 December 2026. Check current legislation for practice.',
  },
  onrhpa: {
    short: 'Ontario · RHPA · Professions Code',
    title:
      'Ontario · Regulated Health Professions Act, 1991, S.O. 1991, c. 18, Schedule 2, Health Professions Procedural Code',
    group: 'Canadian law & forensic guidance',
    url: 'https://web.archive.org/web/20261208102537/https://www.ontario.ca/laws/statute/91r18',
    note: 'e-Laws consolidation from 1 January 2026. Archived 8 December 2026. Check current legislation for practice.',
  },
  onphipa: {
    short: 'Ontario · PHIPA',
    title:
      'Ontario · Personal Health Information Protection Act, 2004, S.O. 2004, c. 3, Sched. A',
    group: 'Canadian law & forensic guidance',
    url: 'https://web.archive.org/web/20261216091126/https://www.ontario.ca/laws/statute/04p03',
    note: 'e-Laws consolidation from 1 January 2026. Archived 16 December 2026. Check current legislation for practice.',
  },
  onphipareg: {
    short: 'Ontario · PHIPA Reg. 329/04',
    title:
      'Ontario · Personal Health Information Protection Act, General, O. Reg. 329/04',
    group: 'Canadian law & forensic guidance',
    url: 'https://web.archive.org/web/20261220135128/https://www.ontario.ca/laws/regulation/040329',
    note: 'e-Laws consolidation from 31 October 2026. Archived 20 December 2026. Check current legislation for practice.',
  },
  onltc: {
    short: 'Ontario · Long-term care',
    title:
      'Ontario · Fixing Long-Term Care Act, 2021, S.O. 2021, c. 39, Sched. 1',
    group: 'Canadian law & forensic guidance',
    url: 'https://web.archive.org/web/20261121105359/https://www.ontario.ca/laws/statute/21f39',
    note: 'e-Laws consolidation from 11 December 2025. Archived 21 November 2026. Check current legislation for practice.',
  },
  onretire: {
    short: 'Ontario · Retirement homes',
    title: 'Ontario · Retirement Homes Act, 2010, S.O. 2010, c. 11',
    group: 'Canadian law & forensic guidance',
    url: 'https://web.archive.org/web/20261029195849/https://www.ontario.ca/laws/statute/10r11',
    note: 'e-Laws consolidation from 28 June 2024. Archived 29 October 2026. Check current legislation for practice.',
  },
  ongun: {
    short: 'Ontario · Gunshot wounds',
    title:
      'Ontario · Mandatory Gunshot Wounds Reporting Act, 2005, S.O. 2005, c. 9',
    group: 'Canadian law & forensic guidance',
    url: 'https://web.archive.org/web/20261118070738/https://www.ontario.ca/laws/statute/05m09',
    note: 'e-Laws consolidation from 1 April 2024. Archived 18 November 2026. Check current legislation for practice.',
  },
  onph: {
    short: 'Ontario · Public health',
    title: 'Ontario · Health Protection and Promotion Act, R.S.O. 1990, c. H.7',
    group: 'Canadian law & forensic guidance',
    url: 'https://web.archive.org/web/20261208122338/https://www.ontario.ca/laws/statute/90h07',
    note: 'e-Laws consolidation from 5 June 2025. Archived 8 December 2026. Check current legislation for practice.',
  },
  onhipa: {
    short: 'Ontario · Health Insurance Act',
    title: 'Ontario · Health Insurance Act, R.S.O. 1990, c. H.6',
    group: 'Canadian law & forensic guidance',
    url: 'https://web.archive.org/web/20261113041549/https://www.ontario.ca/laws/statute/90h06',
    note: 'e-Laws consolidation from 25 September 2023. Archived 13 November 2026. Check current legislation for practice.',
  },
  oncca: {
    short: 'Ontario · Insured services',
    title:
      'Ontario · Commitment to the Future of Medicare Act, 2004, S.O. 2004, c. 5',
    group: 'Canadian law & forensic guidance',
    url: 'https://web.archive.org/web/20261016202300/https://www.ontario.ca/laws/statute/04c05',
    note: 'e-Laws consolidation from 25 September 2023. Archived 16 October 2026. Check current legislation for practice.',
  },
  cpsoreport: {
    short: 'CPSO · Reporting policy',
    title:
      'College of Physicians and Surgeons of Ontario · Reporting Requirements',
    group: 'Canadian law & forensic guidance',
    url: 'https://web.archive.org/web/20261004141818/https://www.cpso.on.ca/Physicians/Policies-Guidance/Policies/Reporting-Requirements',
    note: 'Updated November 2024. Archived 4 October 2026. Current legislation takes precedence.',
  },
  cpsolegal: {
    short: 'CPSO · Legal reporting',
    title:
      'College of Physicians and Surgeons of Ontario · Guide to Legal Reporting Requirements',
    group: 'Canadian law & forensic guidance',
    url: 'https://web.archive.org/web/20260106115934/https://www.cpso.on.ca/Physicians/Policies-Guidance/Policies/Reporting-Requirements/Guide-to-Legal-Reporting-Requirements',
    note: 'Updated November 2024. Archived 6 January 2026. Current legislation takes precedence.',
  },
  bauschsr25: {
    short: 'Bausch Bupropion SR 2025',
    title:
      'Bausch Health Canada · Bupropion HCl SR, 150 mg · Canadian product monograph',
    group: 'Canadian guidance',
    url: 'https://web.archive.org/web/20260906083837/https://pdf.hres.ca/dpd_pm/00082542.PDF',
    note: 'Approved 25 November 2025. French edition archived from Health Canada’s Drug Product Database. DIN 02385694 was listed as approved in December 2026. Availability may vary.',
  },
  onvital: {
    short: 'Ontario · Vital Statistics Act',
    title: 'Ontario · Vital Statistics Act, R.S.O. 1990, c. V.4',
    group: 'Canadian law & forensic guidance',
    url: 'https://web.archive.org/web/20261006092729/https://www.ontario.ca/laws/statute/90v04',
    note: 'e-Laws consolidation from 31 December 2022. Archived 6 October 2026. Check current legislation for practice.',
  },
  onvitalreg: {
    short: 'Ontario · Vital statistics Reg. 1094',
    title: 'Ontario · Vital Statistics Act, General, R.R.O. 1990, Reg. 1094',
    group: 'Canadian law & forensic guidance',
    url: 'https://web.archive.org/web/20260516104500/https://www.ontario.ca/laws/regulation/901094',
    note: 'e-Laws consolidation from 1 July 2025. Archived 16 May 2026. Check current legislation for practice.',
  },
  onphreg: {
    short: 'Ontario · Communicable diseases',
    title:
      'Ontario · Health Protection and Promotion Act, Communicable Diseases, General, R.R.O. 1990, Reg. 557',
    group: 'Canadian law & forensic guidance',
    url: 'https://web.archive.org/web/20260812213031/https://www.ontario.ca/laws/regulation/900557',
    note: 'e-Laws consolidation from 6 December 2024. Archived 12 August 2026. Check current legislation for practice.',
  },
  ondesig: {
    short: 'Ontario · Designated substances',
    title:
      'Ontario · Occupational Health and Safety Act, Designated Substances, O. Reg. 490/09',
    group: 'Canadian law & forensic guidance',
    url: 'https://web.archive.org/web/20261003060336/https://www.ontario.ca/laws/regulation/090490',
    note: 'e-Laws consolidation from 1 July 2026. Archived 3 October 2026. Check current legislation for practice.',
  },
  cdsr26: {
    short: 'Canada · Controlled Substances',
    title: 'Canada · Controlled Substances Regulations, SOR/2025-242',
    group: 'Canadian law & forensic guidance',
    url: 'https://gazette.gc.ca/rp-pr/p2/2025/2025-12-17/html/sor-dors242-eng.html',
    note: 'Registered 28 November 2025. Published in Canada Gazette Part II, volume 159, no. 26. In force 1 October 2026 under section 239. See sections 137–138 and 238.',
  },
  cpsid18: {
    short: 'CPS 2018 · GDD & ID',
    title:
      'Bélanger & Caron · Evaluation of the child with global developmental delay and intellectual disability',
    group: 'Canadian guidance',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6234423/',
    note: 'Historical CPS statement. See the 2026 CPS update for current assessment and the more selective approach to metabolic and fragile X testing.',
  },
};
