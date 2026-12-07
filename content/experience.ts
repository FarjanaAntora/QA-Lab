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
      "Lead SQA across healthcare, multi-tenant SaaS, booking, and government platforms - manual depth first, automation and AI-assisted QA as extensions.",
    groups: [
      {
        heading: "Manual and functional testing",
        bullets: [
          "Memorial Houston Medical (US hospital platform): sole QA across five modules (UIS, PIS, EHR, BMS, Appointment Management), tested manually with roughly 150-700 defects found per module; validated data flows, forms, UI behaviour and API and SQL results",
          "Multi-tenant SaaS (Healthcare RCM): tested tenant data isolation, per-tenant configuration, configurability and role-based access control; supported a client tenant onboarded at proof-of-concept stage",
          "Booking platform with an embedded third-party payment form and a middleware layer syncing with WordPress (booking numbers, seat counts): covered all-or-nothing package, charter and bulk bookings and payment through live and other channels",
          "Bangladesh government platforms (Satellite Billing, BRRI, Conferencing Portal): risk-based test coverage, SQL verification and UAT support",
          "Validated 140+ formulas for Hppy AI, using computed expected values as ground truth and international-standard thresholds",
          "Wrote test plans, scenarios and test cases from requirements and acceptance criteria; owned defect reporting, severity and priority triage and retesting with developers",
        ],
      },
      {
        heading: "Automation as an extension of manual coverage",
        bullets: [
          "Turned stable manual regression cases into a Selenium/Python regression suite for Memorial Houston Medical covering login/authentication, patient registration and EHR, so manual time goes to exploratory and new-feature testing",
          "Scheduled CI/CD runs and server health checks (GitHub Actions, GitLab CI); Playwright automation on web projects; Postman and Swagger API checks",
        ],
      },
      {
        heading: "AI-assisted test preparation, human-verified",
        bullets: [
          "Use Claude to draft test cases, test data and bug reports, then verify every output by hand: execute the tests, check the database and application output, review logs and error messages, capture screenshots, and validate API responses",
        ],
      },
      {
        heading: "AI-assisted QA (in progress)",
        bullets: [
          "Designing an AI-assisted, human-in-the-loop validation workflow for a manuscript digitisation project as QA Lead and Project Manager: agents draft checks from the requirements, observe test runs, and compare image-quality, metadata and cloud results against evidence, with a human making the final sign-off. Architecture is defined; components are under development",
          "Evaluate LLM outputs on Hppy AI products with DeepEval, LangSmith and LLM-as-judge methods; mentor junior QA engineers",
        ],
      },
    ],
    technologies: [
      "Functional",
      "Selenium (Python)",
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
      "Manual coverage first. Automation and AI-assisted checks extend that coverage - they do not replace it.",
  },
  {
    id: "echologyx",
    role: "SQA Engineer",
    company: "Echologyx / Echotex",
    companyShort: "Echologyx / Echotex",
    period: "Dec 2022 - Oct 2024",
    summary: `${siteFacts.echologyxNote} Sole QA across 5 modules and ${siteFacts.erpClientsFigure} UK/EU clients over about two years.`,
    responsibilities: [
      "Echologyx and Echotex are the same company under different management",
      "Sole QA owner of 5 modules of a multi-client enterprise ERP serving UK and EU clients (15+ clients over about two years); uncovered 2,000+ defects across the ERP, including its API",
      "Tested mobile applications on iOS and Android using real devices, browser developer tools and BrowserStack for wide device and browser coverage",
      `Checked A/B tests and web analytics (tracking, event and funnel analytics, session behaviour) for global luxury and automotive brand clients - ${siteFacts.abCheckingPhrase}`,
      "Wrote SRS, SOP and test documentation; managed the defect lifecycle in Jira with development teams",
    ],
    technologies: [
      "Functional",
      "iOS and Android on real devices",
      "BrowserStack",
      "Postman",
      "Jira",
      "SQL data integrity checks",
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
      "QA testing and cross-browser validation for web applications, alongside WordPress development and client communication",
    responsibilities: [
      "QA testing and cross-browser validation for web applications, alongside WordPress development and client communication",
    ],
    technologies: ["JavaScript", "Functional", "cross-browser"],
    highlight: null,
  },
  {
    id: "quantanite",
    role: "Business Analyst & QA Manager",
    company: "Quantanite",
    companyShort: "Quantanite",
    period: "Jan 2020 - Oct 2021",
    summary:
      "Team management (team of 80), requirements analysis, QA oversight and quality reporting for international outsourcing clients",
    responsibilities: [
      "Team management (team of 80), requirements analysis, QA oversight and quality reporting for international outsourcing clients",
    ],
    technologies: ["Jira", "Requirements analysis", "Functional"],
    highlight: null,
  },
  {
    id: "ipdc",
    role: "Business Transformation Analyst",
    company: "IPDC Finance",
    companyShort: "IPDC",
    period: "Jan 2018 - May 2019",
    summary:
      "Built the Collateral Data Management System end to end in C# (.NET); created test environments and executed UAT",
    responsibilities: [
      "Built the Collateral Data Management System end to end in C# (.NET); created test environments and executed UAT",
    ],
    technologies: ["C# (development background)", "UAT"],
    highlight:
      "Full-stack C# development - the foundation for deep system understanding in QA.",
  },
];
