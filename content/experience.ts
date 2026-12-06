import { siteFacts } from "@/content/facts";

export type ExperienceGroup = {
  heading: string;
  bullets: string[];
};

export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  companyShort: string;
  period: string;
  summary: string;
  responsibilities?: string[];
  groups?: ExperienceGroup[];
  technologies: string[];
  highlight: string | null;
};

export const experience: ExperienceItem[] = [
  {
    id: "ghit",
    role: siteFacts.title,
    company: "Golden Harvest Infotech Ltd",
    companyShort: "GHIT",
    period: "Oct 2024 - Present",
    summary:
      "Lead SQA across healthcare, multi-tenant SaaS, booking, and government platforms — manual depth first, automation and AI-assisted QA as extensions.",
    groups: [
      {
        heading: "Release validation, UAT and quality ownership",
        bullets: [
          "Lead end-to-end QA, UAT and release validation across client-facing platforms: Memorial Houston Medical, multi-tenant healthcare SaaS, international booking portals and Bangladesh government systems.",
          "Own QA release readiness and give the go/no-go verdict on releases.",
          "Write test plans, scenarios and test cases from requirements and acceptance criteria; own defect reporting, severity and priority triage, and retesting.",
          "Coordinate with developers, vendors, external teams and client teams, including across time zones, on government and international projects; train and mentor junior QA engineers.",
        ],
      },
      {
        heading: "Production issue investigation and root-cause analysis",
        bullets: [
          "Memorial Houston Medical: a reported scheduling malfunction in appointment booking (15-minute slots, rescheduling, replacing a booked doctor). A VPN alone could not reproduce it. Root cause: the US (Texas) vs Bangladesh time-zone difference, which the code did not handle. Validated the fix after the developers corrected it.",
          "Ecoventura booking platform: a client could not see the holiday campaign. Root cause: Safari cache behaviour. Added Safari cache clearing to the test cases to prevent a repeat.",
        ],
      },
      {
        heading: "API, data and access-control testing",
        bullets: [
          "Memorial Houston Medical, five modules: roughly 150-700 defects found per module, with API and SQL verification.",
          "Multi-tenant isolation and RBAC testing.",
          "140+ formulas validated for Hppy AI, using computed expected values as ground truth.",
        ],
      },
      {
        heading: "Automation and CI/CD",
        bullets: [
          "Selenium/Python regression suite for Memorial Houston Medical.",
          "Playwright on web projects; Postman and Swagger API checks.",
          "Scheduled CI/CD runs (GitHub Actions, GitLab CI) with a nightly pipeline health check on live products, including a proof-of-concept client deployment.",
        ],
      },
      {
        heading: "Functional and exploratory testing",
        bullets: [
          "Booking platform with an embedded payment form and a WordPress middleware layer (booking numbers, seat counts): all-or-nothing package, charter and bulk bookings, and payment through live and other channels.",
          "Bangladesh government platforms (Satellite Billing, BRRI, Conferencing Portal): risk-based coverage, SQL verification and UAT support.",
        ],
      },
      {
        heading: "AI-assisted QA (supporting)",
        bullets: [
          "Claude used to draft test cases, test data and bug reports; every output verified by hand.",
          "LLM output evaluation on Hppy AI with DeepEval, LangSmith and LLM-as-judge.",
        ],
      },
    ],
    technologies: [
      "Manual Testing",
      "Selenium",
      "Playwright",
      "Python",
      "Postman",
      "DeepEval",
      "LangSmith",
      "GitHub Actions",
      "GitLab CI",
      "Jira",
    ],
    highlight:
      "Manual coverage first. Automation and AI-assisted checks extend that coverage — they do not replace it.",
  },
  {
    id: "echologyx",
    role: "SQA Engineer",
    company: "Echologyx / Echotex",
    companyShort: "Echologyx / Echotex",
    period: "Dec 2022 - Oct 2024",
    summary: `${siteFacts.echologyxNote} Sole QA across 5 modules and ${siteFacts.erpClientsFigure} UK/EU clients over about two years.`,
    responsibilities: [
      "Sole QA owner of 5 modules of a multi-client enterprise ERP serving UK and EU clients (15+ clients over about two years)",
      `Uncovered ${siteFacts.erpDefectsFigure} defects across the ERP, including its API`,
      "Ownership covered client requirements, technical documentation (SRS and SOP), design approval, and QA; API, functional, regression and integration testing with Jira defect lifecycle management",
      "Wrote most of the SOPs for the ERP modules, plus SRS and test documentation",
      "Created training materials (video and instruction manual); a client showcased one manual under their own name",
      "Mobile testing on iOS and Android with real devices, DevTools and BrowserStack",
      `A/B tests and web analytics checking for global luxury and automotive brands — ${siteFacts.abCheckingPhrase}; a test that took 160 hours to develop had 3 bugs, and a test that took 2 hours to develop had 60 bugs`,
    ],
    technologies: [
      "Manual Testing",
      "Mobile Testing",
      "BrowserStack",
      "Postman",
      "Jira",
      "SQL",
    ],
    highlight: siteFacts.echologyxErpSummary,
  },
  {
    id: "nordic",
    role: "Web Developer / QA",
    company: "Digital Agency Nordic",
    companyShort: "Nordic",
    period: "Nov 2021 - Dec 2022",
    summary:
      "QA testing and WordPress development for international agency clients.",
    responsibilities: [
      "QA testing and WordPress development for international agency clients",
      "Cross-browser and UI validation",
    ],
    technologies: ["WordPress", "JavaScript", "Manual Testing"],
    highlight: null,
  },
  {
    id: "quantanite",
    role: "Business Analyst & QA Manager",
    company: "Quantanite",
    companyShort: "Quantanite",
    period: "Jan 2020 - Oct 2021",
    summary:
      "Managed and trained a team of 80, plus requirements analysis, QA oversight and quality reporting for international outsourcing clients.",
    responsibilities: [
      "Managed and trained a team of 80, plus requirements analysis, QA oversight and quality reporting for international outsourcing clients.",
    ],
    technologies: ["Jira", "Excel", "Manual Testing"],
    highlight: null,
  },
  {
    id: "ipdc",
    role: "Business Transformation Analyst",
    company: "IPDC Finance",
    companyShort: "IPDC",
    period: "Jan 2018 - May 2019",
    summary:
      "Built the Collateral Data Management System end to end in C# (.NET); created test environments and executed UAT.",
    responsibilities: [
      "End-to-end development of Collateral Data Management System in C# (.NET)",
      "Created test environments and executed UAT",
    ],
    technologies: ["C#", ".NET", "SQL Server"],
    highlight:
      "Full-stack C# development — the foundation for deep system understanding in QA.",
  },
];
