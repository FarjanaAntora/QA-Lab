import { siteFacts } from "@/content/facts";

export type FocalProject = {
  id: string;
  slug: string | null;
  label: string;
  title: string;
  positioning: string;
  summary: string;
  role: string;
  /** Optional status chip on the home focal card. */
  status?: string;
  metric: { value: string; note: string } | null;
  capabilities: string[];
  technologies: string[];
  highlight: string | null;
  judgment?: string;
  anchor?: string;
  company?: string;
};

export const hppyFocal: FocalProject = {
  id: "hppy",
  slug: "healthscan-test-plan",
  label: "Focal project 03",
  title: "Hppy AI",
  positioning: siteFacts.hppyTagline,
  summary:
    "Hppy AI is three healthcare AI products - ClaimReady AI, Hppy RX and HppyFx - with document intelligence as a shared capability. I owned the enterprise test plan: 88 stories and 23 epics, plus 140+ formulas validated, using computed expected values as ground truth and international-standard thresholds. Four end-to-end journeys, ten gap categories, and 40+ cases added.",
  role: "Lead SQA Engineer",
  status: "IN PROGRESS · PARTLY SHIPPED",
  metric: {
    value: "88 / 23",
    note: "user stories / epics in the test plan",
  },
  capabilities: [
    "Architecture-risk to acceptance-criteria across all 88 stories",
    "140+ formulas validated, using computed expected values as ground truth and international-standard thresholds",
    "Coverage across the platform's many compliance modules",
    "Four end-to-end journeys; ten gap categories; 40+ cases added",
  ],
  technologies: [
    "risk-based testing",
    "REST API validation",
    "Playwright",
    "DeepEval",
    "LangSmith",
    "LLM-as-judge",
  ],
  highlight:
    "Enterprise test plan adopted for MVP. Claim formula suite validated. HppyFx economics POC still in flight.",
  judgment:
    "Under the counts: formula expected values are computed, not judged, and thresholds follow international standards.",
  anchor: "#decision",
};

export const hppyMetrics = [
  { value: "88", note: "User stories" },
  { value: "23", note: "Epics" },
  { value: "140+", note: "Formulas validated" },
  { value: "4", note: "E2E journeys" },
  { value: "10", note: "Gap categories" },
  { value: "40+", note: "Cases added" },
  { value: "3", note: "AI products" },
] as const;

export const mhmFocal: FocalProject = {
  id: "mhm",
  slug: "mhm-ehr-qa",
  label: "Focal project 01",
  title: "Memorial Houston Medical",
  positioning:
    "EHR quality ownership. Five modules. One identity layer. Sole QA.",
  summary:
    "Sole QA for a US hospital ERP/EHR at GHIT spanning UIS, PIS, EHR, BMS, and Appointment Management. Patient identity stays in UIS and travels as an External ID - five modules share a patient without copying the record. Private/public network segmentation and Zero Trust principles. Manual testing across the modules, plus a Selenium/Python regression suite covering login/authentication, patient registration and EHR.",
  role: "Sole QA / SQA Engineer",
  metric: null,
  capabilities: [
    "Functional, end-to-end, and integration coverage followed the identity boundary: UIS holds the patient, other modules use the External ID",
    "API and data checks where the External ID crosses a boundary",
    "Security and isolation on the identity model, with private/public network segmentation and Zero Trust principles",
    "Paths that move the patient across modules: registration, clinical record, beds, appointments",
    "Selenium/Python regression suite covering login/authentication, patient registration and EHR",
  ],
  technologies: [
    "Selenium (Python)",
    "Functional",
    "regression",
    "end-to-end",
    "REST API validation",
    "SQL data integrity checks",
    "Jira",
    "Python",
  ],
  highlight:
    "Manual testing across modules plus a Selenium/Python regression suite covering login/authentication, patient registration and EHR.",
};

export const mhmFigures = [
  {
    value: "roughly 150-700",
    note: "defects per module",
  },
] as const;

export const enterpriseErpFocal: FocalProject = {
  id: "enterprise-erp",
  slug: "enterprise-erp-qa",
  label: "Focal project 02",
  title: "Enterprise ERP QA",
  positioning:
    "Sole QA ownership across a multi-client ERP engagement. Fifteen-plus clients. One continuous platform.",
  summary:
    "SQA for Echologyx / Echotex across a multi-client enterprise ERP serving UK and EU clients (15+ clients over about two years). Echologyx and Echotex are the same company under different management - one continuous engagement, not two unrelated jobs. Ownership covered client requirements, SRS and SOP documentation, design approval, and QA.",
  role: "Sole QA / SQA Engineer",
  metric: {
    value: "15+",
    note: "clients served across about two years on one ERP engagement",
  },
  capabilities: [
    "Sole QA ownership across 5 modules for a multi-client UK/EU portfolio",
    "API, functional, regression and integration coverage on a live enterprise platform",
    "Client requirements, technical documentation (SRS and SOP), design approval, and QA",
    "Mobile testing on iOS and Android with real devices, DevTools and BrowserStack",
    "Defect lifecycle in Jira; wrote most of the SOPs plus training materials",
    "Continuous engagement across Echologyx and Echotex under different management",
  ],
  technologies: [
    "Functional",
    "regression",
    "Postman",
    "REST API validation",
    "SQL data integrity checks",
    "iOS and Android on real devices",
    "BrowserStack",
    "Jira",
  ],
  highlight:
    "2,000+ defects uncovered across the ERP, including its API.",
};

export const abTestingFocal: FocalProject = {
  id: "global-ab",
  slug: null,
  label: "Selected work",
  title: "A/B Analytics QA",
  company: siteFacts.abCompany,
  positioning: `${siteFacts.abCompany}. ${siteFacts.abCheckingPhrase}.`,
  summary:
    `Reviewing and validating A/B tests, traffic analytics and web analytics for premium global brands - ${siteFacts.abCheckingPhrase}. Coverage included traffic and visitor analytics, user identification and tracking, acquisition analytics, experimentation, event and scroll-depth tracking, engagement and session duration, drop-off and exit analysis, behaviour analytics, journey and funnel analytics, session replay, and web/product analytics.`,
  role: "QA and analytics checking",
  metric: null,
  capabilities: [
    "Reviewing and validating A/B tests and experiment behaviour",
    "Traffic, visitor and acquisition analytics checks",
    "Event tracking, scroll depth, engagement and session-duration checks",
    "Drop-off, exit, journey and funnel analytics validation",
    "Session replay and web/product analytics checking",
  ],
  technologies: [
    "A/B Testing",
    "Web Analytics",
    "Event Tracking",
    "Funnel Analytics",
    "Session Replay",
    "Cross-Browser Testing",
  ],
  highlight: null,
};

export const abContrasts = [
  {
    value: "3",
    note: "bugs in a test that took 160 hours to develop.",
  },
  {
    value: "60",
    note: "bugs in a test that took 2 hours to develop.",
  },
] as const;

/** Display / nav order for the three focal case studies. */
export const focalProjects = [mhmFocal, enterpriseErpFocal, hppyFocal] as const;

export const brandRoster = [
  { name: "Louis Vuitton", src: "/brands/louis-vuitton.svg" },
  { name: "TAG Heuer", src: "/brands/tag-heuer.svg", emblem: true },
  { name: "Dior", src: "/brands/dior.svg" },
  { name: "Sephora", src: "/brands/sephora.svg" },
  { name: "Fenty Beauty", src: "/brands/fenty-beauty.svg" },
  { name: "Victoria Beckham", src: "/brands/victoria-beckham.svg" },
  { name: "Heavenly", src: "/brands/heavenly.svg", emblem: true },
  { name: "Sole", src: "/brands/sole.svg", emblem: true },
  { name: "Schöffel", src: "/brands/schoffel.svg" },
  { name: "Strauss", src: "/brands/strauss.svg", emblem: true },
  { name: "Batch LDN", src: "/brands/batch-ldn.svg" },
  { name: "UK Oak Doors", src: "/brands/uk-oak-doors.svg", emblem: true },
  { name: "Guess the Test", src: "/brands/guess-the-test.svg", emblem: true },
  { name: "Freddie's Flowers", src: "/brands/freddies-flowers.svg", emblem: true },
  { name: "Rimowa", src: "/brands/rimowa.svg" },
  { name: "Chinti & Parker", src: "/brands/chinti.svg" },
  { name: "Wax London", src: "/brands/wax.svg", emblem: true },
  { name: "Loop", src: "/brands/loop.svg", emblem: true },
] as const;

