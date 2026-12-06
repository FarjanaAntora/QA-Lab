import { GITHUB_URL, LINKEDIN_URL, SITE_URL } from "@/lib/site";

export type CVSkillGroup = {
  category: string;
  items: string;
};

export type CVExperienceGroup = {
  heading: string;
  bullets: string[];
};

export type CVExperienceRole = {
  role: string;
  company: string;
  period: string;
  groups?: CVExperienceGroup[];
  bullets?: string[];
};

export type CVData = {
  name: string;
  title: string;
  specialty: string;
  email: string;
  location: string;
  website: string;
  websiteHref: string;
  github: string;
  githubHref: string;
  linkedin: string;
  linkedinHref: string;
  pdfHref: string;
  pdfDownloadName: string;
  experienceHeading: string;
  experience: CVExperienceRole[];
  achievements: string[];
  skills: CVSkillGroup[];
  education: {
    degree: string;
    university: string;
    year: string;
    grade: string;
  };
};

/** Part B headline — used on the CV page and in /cv meta description. */
export const CV_HEADLINE =
  "Lead SQA Engineer. Manual testing first, with automation and AI-assisted QA.";

export const cvData: CVData = {
  name: "Aktia Farjana Antora",
  title: CV_HEADLINE,
  specialty:
    "Test strategy · UAT · release validation · API and data testing · automation",
  email: "farjana1319ontu@gmail.com",
  location: "Dhaka, Bangladesh",
  website: "qa-lab-eight.vercel.app",
  websiteHref: SITE_URL,
  github: "github.com/FarjanaAntora",
  githubHref: GITHUB_URL,
  linkedin: "linkedin.com/in/aktia-farjana-antora",
  linkedinHref: LINKEDIN_URL,
  pdfHref: "/cv-antora.pdf",
  pdfDownloadName: "Aktia Farjana Antora.pdf",
  experienceHeading: "Experience",
  experience: [
    {
      role: "Lead SQA Engineer",
      company: "Golden Harvest Infotech Ltd (GHIT)",
      period: "Oct 2024 – Present",
      groups: [
        {
          heading: "Release validation, UAT and quality ownership",
          bullets: [
            "Memorial Houston Medical (US hospital ERP/EHR): sole QA across UIS, PIS, EHR, BMS and Appointment Management — UIS holds patient identity and issues an External ID; other modules reference it and do not copy the record; private/public network segmentation and Zero Trust principles",
            "Roughly 150–700 defects found per module across the five modules (approximate; exact Jira counts pending); validated data flows, forms, UI behaviour and API and SQL results",
            "Multi-tenant SaaS (Healthcare RCM): tested tenant data isolation, per-tenant configuration, configurability and role-based access control; supported a client tenant onboarded at proof-of-concept stage",
            "Booking platform with an embedded third-party payment form and a middleware layer syncing with WordPress (booking numbers, seat counts): covered all-or-nothing package, charter and bulk bookings and payment through live and other channels",
            "Bangladesh government platforms (Satellite Billing, BRRI, Conferencing Portal): risk-based test coverage, SQL verification and UAT support",
            "Hppy AI (ClaimReady AI, Hppy RX, HppyFx): Lead QA — 88 user stories, 23 epics, 4 end-to-end journeys, 10 gap categories, 40+ cases added; validated 140+ formulas with computed expected values as ground truth against international-standard thresholds",
            "Wrote test plans, scenarios and test cases from requirements and acceptance criteria; owned defect reporting, severity and priority triage and retesting with developers",
          ],
        },
        {
          heading: "Production issue investigation and root-cause analysis",
          bullets: [
            "Memorial Houston appointment booking (15-minute slots, rescheduling, replacing a booked doctor) malfunctioned for users in the US; a VPN alone could not reproduce it; root cause was the US (Texas) vs Bangladesh time-zone difference that the code did not handle; validated the fix after developers corrected it",
            "Ecoventura booking platform: a client could not see the holiday campaign; root cause was Safari cache behaviour; added Safari cache clearing to the test cases",
          ],
        },
        {
          heading: "API, data and access-control testing",
          bullets: [
            "API and SQL validation across Memorial Houston Medical module boundaries and Healthcare RCM tenant isolation",
            "Postman and Swagger checks on service contracts; role-based access control and multi-tenant data isolation coverage",
          ],
        },
        {
          heading: "Automation and CI/CD",
          bullets: [
            "Turned stable manual regression cases into a Selenium/Python regression suite for Memorial Houston Medical (login, registration and EHR), so manual time goes to exploratory and new-feature testing",
            "Scheduled CI/CD runs and server health checks (GitHub Actions, GitLab CI); Playwright automation on web projects",
          ],
        },
        {
          heading: "Functional and exploratory testing",
          bullets: [
            "Manual functional, regression and exploratory testing across healthcare, booking, multi-tenant SaaS and government platforms",
          ],
        },
        {
          heading: "AI-assisted QA (supporting only)",
          bullets: [
            "Use AI coding assistants (Claude, GPT) to draft test cases, test data and bug reports, then verify every output by hand: execute the tests, check the database and application output, review logs and error messages, capture screenshots, and validate API responses",
            "Designing an AI-assisted, human-in-the-loop validation workflow for a manuscript digitisation project as QA Lead and Project Manager: agents draft checks from the requirements, observe test runs, and compare image-quality, metadata and cloud results against evidence, with a human making the final sign-off. Architecture is defined; components are under development",
            "Evaluate LLM outputs on Hppy AI products with DeepEval, LangSmith and LLM-as-judge methods; mentor junior QA engineers",
          ],
        },
      ],
    },
    {
      role: "SQA Engineer",
      company: "Echologyx / Echotex",
      period: "Dec 2022 – Oct 2024",
      bullets: [
        "Echologyx and Echotex are the same company under different management — one continuous engagement, not two unrelated jobs",
        "Sole QA owner of 5 modules of a multi-client enterprise ERP serving UK and EU clients (15+ clients over about two years) — a separate platform from Memorial Houston Medical",
        "Uncovered 2,000+ defects across the ERP, including API-level defects",
        "Ownership covered client requirements, technical documentation (SRS and SOP), design approval, and QA; API, functional, regression and integration testing with Jira defect lifecycle management",
        "Wrote most of the SOPs for the ERP modules plus SRS and test documentation, and created training materials (video and instruction manual); a client showcased one manual under their own name",
        "Tested mobile applications on iOS and Android using real devices, browser developer tools and BrowserStack for wide device and browser coverage",
        "Checked A/B tests and web analytics (traffic and visitor analytics, user identification and tracking, acquisition analytics, experimentation, event and scroll-depth tracking, engagement and session duration, drop-off and exit analysis, behaviour analytics, journey and funnel analytics, session replay, web and product analytics) for global luxury and automotive brand clients — a checking role, not a lead role; a test that took 160 hours to develop had 3 bugs; a test that took 2 hours to develop had 60 bugs",
      ],
    },
    {
      role: "Web Developer / QA",
      company: "Digital Agency Nordic",
      period: "Nov 2021 – Dec 2022",
      bullets: [
        "QA testing and WordPress development for international agency clients, including cross-browser and UI validation",
      ],
    },
    {
      role: "Business Analyst & QA Manager",
      company: "Quantanite",
      period: "Jan 2020 – Oct 2021",
      bullets: [
        "Managed and trained a team of 80, plus requirements analysis, QA oversight and quality reporting for international outsourcing clients",
      ],
    },
    {
      role: "Business Transformation Analyst",
      company: "IPDC Finance",
      period: "Jan 2018 – May 2019",
      bullets: [
        "Built the Collateral Data Management System end to end in C# (.NET); created test environments and executed UAT",
      ],
    },
  ],
  achievements: [
    "First at GHIT to implement production AI output validation using DeepEval and LangSmith — hallucination testing framework adopted as standard across all Hppy AI products",
    "Uses AI coding assistants (Claude, GPT) in daily QA work — generating Playwright test scaffolding, building reusable components, and refining AI-generated test cases for healthcare accuracy standards",
    "Built Playwright CI/CD automation pipeline from scratch — regression and health checks triggered automatically on every push and on a schedule across 6+ concurrent projects in the Hppy AI / GHIT portfolio",
    "140+ formulas validated, with computed expected values as ground truth — ensuring AI solution accuracy, compliance, and business logic correctness",
    "Sole QA for Memorial Houston Medical (US EHR/PIS platform) — full test strategy, API validation, and manual testing plus a Selenium/Python regression suite for login, registration and EHR",
  ],
  skills: [
    {
      category: "Manual Testing",
      items:
        "Functional · regression · exploratory · UAT · end-to-end · cross-browser · multi-tenant isolation and RBAC testing",
    },
    {
      category: "Mobile Testing",
      items:
        "iOS and Android on real devices · BrowserStack · browser DevTools device emulation",
    },
    {
      category: "Test Design",
      items:
        "Requirements analysis · test plans, scenarios and cases · boundary value analysis · equivalence partitioning · risk-based testing",
    },
    {
      category: "Defect Management",
      items:
        "Jira · ClickUp · Notion · severity and priority triage · root-cause discussion · retesting and closure",
    },
    {
      category: "API & Data",
      items:
        "Postman · Swagger · REST API validation · SQL data integrity checks",
    },
    {
      category: "Automation (extension)",
      items:
        "Selenium (Python) · Playwright · Pytest · GitHub Actions · GitLab CI",
    },
    {
      category: "AI-Assisted QA",
      items:
        "AI coding assistants (Claude, GPT) for drafting test cases, data and reports (human-verified) · DeepEval · LangSmith · LLM-as-judge · agent-based validation design (in progress)",
    },
    {
      category: "Performance",
      items: "JMeter (working knowledge)",
    },
    {
      category: "Languages & Process",
      items:
        "Python · JavaScript · C# (development background) · Agile/Scrum · SDLC · STLC",
    },
  ],
  education: {
    degree: "BSc in Computer Science & Engineering",
    university: "American International University — Bangladesh",
    year: "2014 – 2018",
    grade: "CGPA 3.65",
  },
};
