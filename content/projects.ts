import { getCaseStudyFacts, siteFacts } from "@/content/facts";

export type ProjectStatus =
  | "live"
  | "coming-soon"
  | "partly-shipped"
  | "delivered"
  | null;

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  role: string;
  status: ProjectStatus;
  category: string;
  technologies: string[];
  summary: string;
  problem: string;
  approach: string[];
  challenge: string;
  outcome?: string;
  /** Short boxed field-report note on the case study page. */
  fieldNote?: {
    id: string;
    title: string;
    body: string;
  };
  github: string | null;
  decision?: {
    title: string;
    steps: { label: string; body: string }[];
    related?: { href: string; label: string };
  };
  related?: { href: string; label: string };
};

const hppyFacts = getCaseStudyFacts("healthscan-test-plan");

export const projects: Project[] = [
  {
    slug: "mhm-ehr-qa",
    title: "Memorial Houston Medical - EHR Quality Ownership",
    tagline: "Sole QA engineer. Five modules. One identity layer.",
    role: "Sole QA Engineer",
    status: null,
    category: "Healthcare ERP",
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
    summary:
      "Sole QA ownership for a US hospital ERP/EHR spanning UIS, PIS, EHR, BMS, and Appointment Management at GHIT. Patient identity stays in UIS and travels as an External ID - other modules reference it and do not copy the record. Private/public network segmentation and Zero Trust principles. Manual testing across the modules, plus a Selenium/Python regression suite covering login/authentication, patient registration and EHR.",
    problem:
      "Five modules share a patient without sharing a copy of that patient. If UIS identity and the External ID drift, clinical and operational records disagree. Quality has to prove the boundary, not just the screen.",
    approach: [
      "Functional, end-to-end, regression, and integration coverage followed the identity model: UIS holds the patient, other modules carry the External ID",
      "API and data validation where modules exchange the External ID instead of raw identity",
      "Security and data-segregation checks on module isolation, private/public network segmentation, and Zero Trust principles",
      "The paths that move that patient: registration, clinical record, beds, and appointments",
      "Defect identification, documentation, and verification through Jira",
      "Selenium/Python regression suite covering login/authentication, patient registration and EHR",
    ],
    challenge:
      "Owning quality alone across a hospital platform. Coverage had to follow the identity model and the workflows that actually move patient data, not a catalogue of every possible click.",
    outcome:
      "Roughly 150-700 defects found per module. Manual testing across modules plus a Selenium/Python regression suite covering login/authentication, patient registration and EHR.",
    fieldNote: {
      id: "field-report",
      title: "Field report: the booking that broke across time zones",
      body: "A reported scheduling malfunction in appointment booking (15-minute slots, rescheduling, replacing a booked doctor) affected a user in the US. A VPN alone could not reproduce it. Root cause: the US (Texas) vs Bangladesh time-zone difference, which the code did not handle. Developers corrected it; I validated the fix.",
    },
    github: null,
  },
  {
    slug: "enterprise-erp-qa",
    title: "Enterprise ERP QA",
    tagline:
      "Sole QA ownership across a multi-client ERP engagement. Fifteen-plus clients. One continuous platform.",
    role: "Sole QA / SQA Engineer",
    status: null,
    category: "Enterprise ERP",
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
    summary:
      "SQA for Echologyx / Echotex across a multi-client enterprise ERP serving UK and EU clients (15+ clients over about two years). Echologyx and Echotex are the same company under different management - one continuous engagement, not two unrelated jobs. Sole QA owner of 5 modules. Ownership covered client requirements, SRS and SOP documentation, design approval, and QA.",
    problem:
      "A shared ERP serving many clients cannot be treated as one happy path. Each client configuration still has to hold on the same platform, and defects in API or module boundaries multiply across the portfolio.",
    approach: [
      "Sole QA ownership across 5 modules for a multi-client UK/EU portfolio",
      "API, functional, regression and integration coverage on a live enterprise platform",
      "Client requirements, technical documentation (SRS and SOP), design approval, and QA",
      "Mobile testing on iOS and Android with real devices, DevTools and BrowserStack",
      "Defect lifecycle in Jira; wrote most of the SOPs plus training materials (video and instruction manual)",
      "Continuous engagement across Echologyx and Echotex under different management",
    ],
    challenge:
      "Owning quality alone across a multi-client ERP without losing client configuration differences or the paths that actually move operational data.",
    outcome:
      "2,000+ defects uncovered across the ERP, including its API. A client showcased one of the instruction manuals under their own name.",
    github: null,
  },
  {
    slug: "healthscan-test-plan",
    title: hppyFacts?.title ?? "Hppy AI - Enterprise Test Plan",
    tagline: siteFacts.hppyTagline,
    role: "Lead SQA Engineer",
    status: "partly-shipped",
    category: "Test Strategy",
    technologies: [
      "risk-based testing",
      "REST API validation",
      "Playwright",
      "DeepEval",
      "LangSmith",
      "LLM-as-judge",
    ],
    summary:
      "Enterprise test plan for Hppy AI - ClaimReady AI, Hppy RX and HppyFx, with document intelligence as a shared capability. Architecture-risk traceability across 88 stories, covering OCR pipelines, LLM extraction validation, human-in-the-loop verification, consent compliance, and entitlement gating.",
    problem:
      "The system processes real patient medical records using AI. A wrong extraction or an ungrounded number has real-world consequences. Standard QA approaches were insufficient.",
    approach: [
      "Architecture-risk to acceptance-criteria traceability matrix for all 88 stories",
      "Adversarial security test suite: cross-user isolation, JWT tampering, Cypher injection via chat",
      "AI chat safety scenarios: hallucination, diagnosis refusal, cross-user data leakage",
      "Audit log completeness verification for every write event type",
      "4 end-to-end journey tests covering the complete patient flow",
      "Compliance coverage across the platform's many compliance modules",
    ],
    challenge:
      "Formula results have a correct value that can be computed. Acceptance thresholds follow international standards. The rest of the platform still has many compliance modules to cover.",
    outcome:
      "Identified 10 gap categories in the original plan and added 40+ test cases. 140+ formulas validated, using computed expected values as ground truth and international-standard thresholds. The engineering team used this plan for the MVP launch.",
    github: null,
    decision: {
      // OWNER TO ADD: one failure or reversed decision
      title: "How I decided what correct means",
      related: {
        href: "/projects/playwright-ai-qa-framework",
        label: "Playwright + AI Evaluation Framework",
      },
      steps: [
        {
          label: "Risk",
          body: "An AI answer can be medically plausible and still unsupported; formulas must be exactly right.",
        },
        {
          label: "Decision",
          body: "Split deterministic verification (formulas) from semantic evaluation (grounding, relevance, hallucination, diagnosis refusal, cross-user isolation) because they need different kinds of test.",
        },
        {
          label: "Evidence",
          body: "For formulas the ground truth is the mathematics, so expected values are computed rather than judged; acceptance thresholds follow international standards; the platform has many compliance modules, each with its own checks.",
        },
        {
          label: "What it changes",
          body: "The quality gate means something specific instead of a generic pass.",
        },
      ],
    },
  },
  {
    slug: "bd-government-qa",
    title: "Bangladesh Government Systems - QA Portfolio",
    tagline:
      "Public-sector delivery where a wrong figure is a public failure.",
    role: "Lead SQA Engineer",
    status: "delivered",
    category: "Government / GovTech",
    technologies: [
      "risk-based testing",
      "Postman",
      "SQL data integrity checks",
      "UAT",
      "JMeter (working knowledge)",
      "Functional",
    ],
    summary:
      "QA delivery across multiple national-scale Bangladesh government systems: Satellite Billing Module, Bangladesh Rice Research Institute digital platform, and a national Conferencing Booking Portal - with a low tolerance for production defects.",
    problem:
      "Government systems serve millions of citizens. An outage or a wrong figure is visible to the public, not only to the team. Each system had its own compliance rules and its own release window.",
    approach: [
      "Risk-based test prioritisation - highest-impact flows tested first",
      "SQL database-level data integrity verification for billing accuracy",
      "API validation across all government service integrations",
      "Performance awareness for expected citizen traffic volumes (JMeter working knowledge)",
      "UAT coordination and formal sign-off processes",
    ],
    challenge:
      "Coordinating QA across three simultaneous government project deliveries with different stakeholders, compliance requirements, and release windows.",
    outcome:
      "All three systems were delivered to government clients; UAT sign-off was achieved on schedule.",
    github: null,
  },
  {
    slug: "playwright-ai-qa-framework",
    title: "Playwright + AI Evaluation Framework",
    tagline: "Playwright E2E with an AI evaluation layer, gated in CI.",
    role: "Framework Architect & Author",
    status: "coming-soon",
    category: "Automation Framework",
    technologies: [
      "Playwright",
      "Python",
      "DeepEval",
      "LangSmith",
      "LLM-as-judge",
      "GitHub Actions",
    ],
    summary:
      "Internal Playwright + AI evaluation approach used on GHIT products (not a separate public GitHub repo). Playwright drives the user journey through a Page Object Model. DeepEval scores the model output for faithfulness, answer relevance, and hallucination rate. LangSmith traces the call chain. GitHub Actions runs smoke on pull request and the full regression nightly.",
    problem:
      'Most automation frameworks are built for deterministic software. When the system under test is an LLM, traditional assertion logic breaks down. The same input can produce different outputs. What does "pass" even mean?',
    approach: [
      "Playwright for E2E web automation with Page Object Model",
      "DeepEval for LLM output scoring - faithfulness, answer relevance, hallucination rate",
      "LangSmith for tracing LLM call chains and detecting output drift in production",
      "GitHub Actions CI pipeline with separate test tiers: smoke on PR, full regression nightly",
    ],
    challenge:
      'Replacing binary pass/fail assertions with probabilistic quality thresholds. Instead of expect(response).toBe("exact string"), the framework uses expect(faithfulnessScore).toBeGreaterThan(0.85).',
    outcome:
      "Hallucination testing adopted across the Hppy AI products at GHIT. CI runs smoke tests on every pull request and the full regression nightly.",
    github: null,
    related: {
      href: "/projects/healthscan-test-plan#decision",
      label: "Hppy AI - the decision this gate is for",
    },
  }
];
