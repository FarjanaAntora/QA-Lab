/** Shared site facts - single source for figures and headlines. */

export const siteFacts = {
  name: "Aktia Farjana Antora",
  /** Official title - hero, ME, /cv, timeline, meta, OG. */
  title: "Lead SQA Engineer",
  /**
   * Supporting line from the final CV / public/cv-antora.pdf.
   * Same string on hero, ME opening, and /cv.
   */
  supportingLine:
    "Manual Testing & Test Design · Automation, API & AI-Assisted QA as Extensions",
  /** Title + supporting line - same string on hero, ME, and /cv. */
  headline:
    "Lead SQA Engineer · Manual Testing & Test Design · Automation, API & AI-Assisted QA as Extensions",
  homeTitle: "Aktia Farjana Antora | Lead SQA Engineer",
  homeDescription:
    "Lead SQA Engineer · Manual Testing & Test Design · Automation, API & AI-Assisted QA as Extensions",
  yearsStat: {
    value: "8+",
    label: "YEARS IN SOFTWARE AND QA",
    definition: "About eight years of employment across software and QA roles.",
  },
  erpDefectsStat: {
    value: "2,000+",
    label: "DEFECTS FOUND ACROSS THE ERP",
    definition:
      "Defects uncovered as sole QA owner across five modules of a multi-client enterprise ERP.",
  },
  erpClientsStat: {
    value: "15+",
    label: "CLIENTS SERVED ACROSS ABOUT TWO YEARS OF ERP QA",
    definition:
      "UK and EU clients served on one continuous Echologyx / Echotex ERP engagement.",
  },
  formulasStat: {
    value: "140+",
    label: "FORMULAS VALIDATED",
    definition:
      "Mathematical formulas validated with computed expected values as ground truth.",
  },
  erpDefectsFigure: "2,000+",
  formulasFigure: "140+",
  erpClientsFigure: "15+",
  memorialDefectsPerModule: "roughly 150-700 defects per module",
  hppyTagline:
    "88 user stories. 23 epics. Each traced from architecture risk to acceptance criteria.",
  framing:
    "Different systems. Different risks. Different outcomes. I've found 3 bugs in a test that took 160 hours to build, 60 in one that took 2, and 2,000+ across five ERP modules. The numbers aren't contradictory. They're context. My job is not to make the bug count bigger. It's to make the risk smaller.",
  echologyxNote:
    "Echologyx and Echotex are the same company under different management - one continuous engagement, not two unrelated jobs.",
  echologyxErpSummary:
    "Sole QA owner of 5 modules of a multi-client enterprise ERP serving UK and EU clients (15+ clients over about two years). Uncovered 2,000+ defects across the ERP, including its API.",
  abCheckingPhrase: "a checking role, not a lead role",
  abCompany: "Echologyx / Echotex",
  jmeter: "JMeter (working knowledge)",
} as const;

export type CaseStudyFacts = {
  slug: string;
  title: string;
  /** One-line positioning for OG images and meta description. */
  positioning: string;
  tagline?: string;
  ogTitle: string;
  ogDescription: string;
};

/** Focal order: Memorial Houston → Enterprise ERP → Hppy AI → rest. */
export const caseStudyFacts: CaseStudyFacts[] = [
  {
    slug: "mhm-ehr-qa",
    title: "Memorial Houston Medical - EHR Quality Ownership",
    positioning:
      "EHR quality ownership. Five modules. One identity layer. Sole QA.",
    ogTitle:
      "Memorial Houston Medical - EHR Quality Ownership | Aktia Farjana Antora",
    ogDescription: `${siteFacts.memorialDefectsPerModule}. Sole QA on a US hospital ERP/EHR.`,
  },
  {
    slug: "enterprise-erp-qa",
    title: "Enterprise ERP QA",
    positioning:
      "Sole QA ownership across a multi-client ERP engagement. Fifteen-plus clients. One continuous platform.",
    ogTitle: "Enterprise ERP QA | Aktia Farjana Antora",
    ogDescription: `${siteFacts.echologyxNote} ${siteFacts.echologyxErpSummary}`,
  },
  {
    slug: "healthscan-test-plan",
    title: "Hppy AI - Enterprise Test Plan",
    positioning: siteFacts.hppyTagline,
    tagline: siteFacts.hppyTagline,
    ogTitle: "Hppy AI - Enterprise Test Plan | Aktia Farjana Antora",
    ogDescription: siteFacts.hppyTagline,
  },
  {
    slug: "bd-government-qa",
    title: "Bangladesh Government Systems - QA Portfolio",
    positioning:
      "Public-sector delivery where a wrong figure is a public failure.",
    ogTitle:
      "Bangladesh Government Systems - QA Portfolio | Aktia Farjana Antora",
    ogDescription:
      "Public-sector delivery where a wrong figure is a public failure.",
  },
  {
    slug: "playwright-ai-qa-framework",
    title: "Playwright + AI Evaluation Framework",
    positioning: "Playwright E2E with an AI evaluation layer, gated in CI.",
    ogTitle: "Playwright + AI Evaluation Framework | Aktia Farjana Antora",
    ogDescription: "Playwright E2E with an AI evaluation layer, gated in CI.",
  },
];

export function getCaseStudyFacts(slug: string): CaseStudyFacts | undefined {
  return caseStudyFacts.find((item) => item.slug === slug);
}
