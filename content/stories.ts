import {
  enterpriseErpFocal,
  hppyFocal,
  hppyMetrics,
  mhmFigures,
  mhmFocal,
} from "@/content/focal";
import { projects } from "@/content/projects";
import { siteFacts } from "@/content/facts";

export type StoryVisualKind =
  | "hero-type"
  | "identity-flow"
  | "module-map"
  | "approach-list"
  | "metrics"
  | "field-note"
  | "decision"
  | "stack"
  | "takeaway";

export type StoryChapter = {
  id: string;
  number: string;
  title: string;
  kicker?: string;
  body: string[];
  bullets?: string[];
  stats?: { value: string; note: string }[];
  visual: StoryVisualKind;
};

export type ProjectStory = {
  slug: string;
  projectSlug: string;
  order: number;
  title: string;
  shortTitle: string;
  industry: string;
  role: string;
  status?: string | null;
  technologies: string[];
  chapters: StoryChapter[];
};

const mhm = projects.find((p) => p.slug === "mhm-ehr-qa")!;
const erp = projects.find((p) => p.slug === "enterprise-erp-qa")!;
const hppy = projects.find((p) => p.slug === "healthscan-test-plan")!;

export const projectStories: ProjectStory[] = [
  {
    slug: "mhm-ehr-qa",
    projectSlug: "mhm-ehr-qa",
    order: 1,
    title: mhm.title,
    shortTitle: "Memorial Houston Medical",
    industry: mhm.category,
    role: mhm.role,
    status: null,
    technologies: mhm.technologies,
    chapters: [
      {
        id: "intro",
        number: "01",
        title: "The Introduction",
        kicker: "Healthcare ERP / EHR",
        body: [
          mhm.tagline,
          `Role: ${mhm.role}. Sole ownership across five modules on a US hospital platform at GHIT.`,
        ],
        bullets: [
          "Industry: Healthcare",
          "Product: US hospital ERP / EHR",
          "Scope: UIS, PIS, EHR, BMS, Appointment Management",
          "Automation: Selenium / Python regression (login, registration, EHR)",
        ],
        visual: "hero-type",
      },
      {
        id: "context",
        number: "02",
        title: "The Context",
        body: [mhm.summary],
        visual: "identity-flow",
      },
      {
        id: "challenge",
        number: "03",
        title: "The Challenge",
        body: [mhm.problem, mhm.challenge],
        visual: "module-map",
      },
      {
        id: "investigation",
        number: "04",
        title: "The Investigation",
        body: [
          "Coverage followed the identity boundary and the workflows that actually move patient data.",
        ],
        bullets: mhm.approach,
        visual: "approach-list",
      },
      {
        id: "execution",
        number: "05",
        title: "The Execution",
        body: [
          "Manual testing across the modules, plus a Selenium/Python regression suite covering login/authentication, patient registration and EHR.",
          mhm.fieldNote
            ? `Field report: ${mhm.fieldNote.body}`
            : "Defect identification, documentation, and verification through Jira.",
        ],
        bullets: mhm.technologies,
        visual: "field-note",
      },
      {
        id: "evidence",
        number: "06",
        title: "The Evidence",
        body: [mhm.outcome ?? ""],
        stats: mhmFigures.map((f) => ({ value: f.value, note: f.note })),
        visual: "metrics",
      },
      {
        id: "takeaway",
        number: "07",
        title: "The Takeaway",
        body: [
          mhmFocal.highlight ??
            "Quality in healthcare means proving the boundary that keeps patient identity coherent across modules.",
          "Sole ownership does not mean covering every click. It means owning the risk that travels with the patient.",
        ],
        visual: "takeaway",
      },
    ],
  },
  {
    slug: "enterprise-erp-qa",
    projectSlug: "enterprise-erp-qa",
    order: 2,
    title: erp.title,
    shortTitle: "Enterprise ERP QA",
    industry: erp.category,
    role: erp.role,
    status: null,
    technologies: erp.technologies,
    chapters: [
      {
        id: "intro",
        number: "01",
        title: "The Introduction",
        kicker: "Multi-client enterprise ERP",
        body: [
          erp.tagline,
          `Role: ${erp.role}. Echologyx / Echotex - one continuous engagement under different management.`,
        ],
        bullets: [
          "Industry: Enterprise ERP",
          "Clients: 15+ UK and EU clients over about two years",
          "Scope: Sole QA across 5 modules",
          "Coverage: API, functional, regression, integration",
        ],
        visual: "hero-type",
      },
      {
        id: "context",
        number: "02",
        title: "The Context",
        body: [erp.summary, siteFacts.echologyxNote],
        visual: "module-map",
      },
      {
        id: "challenge",
        number: "03",
        title: "The Challenge",
        body: [erp.problem, erp.challenge],
        visual: "module-map",
      },
      {
        id: "investigation",
        number: "04",
        title: "The Investigation",
        body: [
          "Ownership covered client requirements, technical documentation (SRS and SOP), design approval, and QA on a live multi-client platform.",
        ],
        bullets: erp.approach,
        visual: "approach-list",
      },
      {
        id: "execution",
        number: "05",
        title: "The Execution",
        body: [
          "API, functional, regression and integration coverage on a live enterprise platform, with mobile checks on real devices, DevTools and BrowserStack.",
          "Defect lifecycle in Jira; wrote most of the SOPs plus training materials.",
        ],
        bullets: erp.technologies,
        visual: "stack",
      },
      {
        id: "evidence",
        number: "06",
        title: "The Evidence",
        body: [erp.outcome ?? ""],
        stats: [
          {
            value: siteFacts.erpClientsFigure,
            note: "clients served across about two years on one ERP engagement",
          },
          {
            value: siteFacts.erpDefectsFigure,
            note: "defects uncovered across the ERP, including its API",
          },
        ],
        visual: "metrics",
      },
      {
        id: "takeaway",
        number: "07",
        title: "The Takeaway",
        body: [
          enterpriseErpFocal.highlight ??
            "2,000+ defects uncovered across the ERP, including its API.",
          "On a shared ERP, quality is proving that each client configuration still holds on the same platform.",
        ],
        visual: "takeaway",
      },
    ],
  },
  {
    slug: "healthscan-test-plan",
    projectSlug: "healthscan-test-plan",
    order: 3,
    title: hppy.title,
    shortTitle: "Hppy AI",
    industry: hppy.category,
    role: hppy.role,
    status: "IN PROGRESS · PARTLY SHIPPED",
    technologies: hppy.technologies,
    chapters: [
      {
        id: "intro",
        number: "01",
        title: "The Introduction",
        kicker: "Healthcare AI products",
        body: [
          siteFacts.hppyTagline,
          `Role: ${hppy.role}. AI-assisted QA is an extension of the test plan - not the headline of the work.`,
        ],
        bullets: [
          "Products: ClaimReady AI, Hppy RX, HppyFx",
          "Shared capability: document intelligence",
          "Plan scale: 88 user stories, 23 epics",
          "Status: In progress · partly shipped",
        ],
        visual: "hero-type",
      },
      {
        id: "context",
        number: "02",
        title: "The Context",
        body: [hppy.summary],
        visual: "module-map",
      },
      {
        id: "challenge",
        number: "03",
        title: "The Challenge",
        body: [hppy.problem, hppy.challenge],
        visual: "decision",
      },
      {
        id: "investigation",
        number: "04",
        title: "The Investigation",
        body: [
          "Architecture-risk to acceptance-criteria across the plan, with deterministic formula checks separated from semantic AI evaluation.",
        ],
        bullets: hppy.approach,
        visual: "approach-list",
      },
      {
        id: "execution",
        number: "05",
        title: "The Execution",
        body: [
          hppy.decision?.title ??
            "How I decided what correct means",
          "Split deterministic verification (formulas) from semantic evaluation (grounding, relevance, hallucination). Human verification remains the gate.",
          "Evaluate LLM outputs with DeepEval, LangSmith and LLM-as-judge methods.",
        ],
        bullets: hppy.technologies,
        visual: "stack",
      },
      {
        id: "evidence",
        number: "06",
        title: "The Evidence",
        body: [hppy.outcome ?? ""],
        stats: hppyMetrics.map((m) => ({ value: m.value, note: m.note })),
        visual: "metrics",
      },
      {
        id: "takeaway",
        number: "07",
        title: "The Takeaway",
        body: [
          hppyFocal.judgment ??
            "Formula expected values are computed, not judged, and thresholds follow international standards.",
          "AI evaluation extends the same discipline as the rest of the plan: risk first, evidence next, judgment last.",
        ],
        visual: "takeaway",
      },
    ],
  },
];

export function getProjectStory(slug: string): ProjectStory | undefined {
  return projectStories.find((story) => story.slug === slug);
}

export function getAdjacentStories(slug: string): {
  previous: ProjectStory;
  next: ProjectStory;
} {
  const index = projectStories.findIndex((story) => story.slug === slug);
  const length = projectStories.length;
  return {
    previous: projectStories[(index - 1 + length) % length]!,
    next: projectStories[(index + 1) % length]!,
  };
}
