import { siteFacts } from "@/content/facts";
import { cvSkillsFromToolbox } from "@/content/toolbox";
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
  skills: CVSkillGroup[];
  education: {
    degree: string;
    university: string;
    year: string;
    grade: string;
  };
};

/**
 * CV page title line — matches the final CV text.
 * Home / meta still use siteFacts.headline separately.
 */
export const CV_HEADLINE =
  "Lead SQA Engineer · Manual Testing & Test Design · Automation, API & AI-Assisted QA as Extensions";

export const cvData: CVData = {
  name: siteFacts.name,
  title: CV_HEADLINE,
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
          heading: "Manual and functional testing",
          bullets: [
            "Memorial Houston Medical (US hospital platform): sole QA across five modules (UIS, PIS, EHR, BMS, Appointment Management), tested manually with roughly 150–700 defects found per module; validated data flows, forms, UI behaviour and API and SQL results",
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
    },
    {
      role: "SQA Engineer",
      company: "Echologyx / Echotex",
      period: "Dec 2022 – Oct 2024",
      bullets: [
        "Echologyx and Echotex are the same company under different management",
        "Sole QA owner of 5 modules of a multi-client enterprise ERP serving UK and EU clients (15+ clients over about two years); uncovered 2,000+ defects across the ERP, including its API",
        "Tested mobile applications on iOS and Android using real devices, browser developer tools and BrowserStack for wide device and browser coverage",
        "Checked A/B tests and web analytics (tracking, event and funnel analytics, session behaviour) for global luxury and automotive brand clients — a checking role, not a lead role",
        "Wrote SRS, SOP and test documentation; managed the defect lifecycle in Jira with development teams",
      ],
    },
    {
      role: "Web Developer / QA",
      company: "Digital Agency Nordic",
      period: "Nov 2021 – Dec 2022",
      bullets: [
        "QA testing and cross-browser validation for web applications, alongside WordPress development and client communication",
      ],
    },
    {
      role: "Business Analyst & QA Manager",
      company: "Quantanite",
      period: "Jan 2020 – Oct 2021",
      bullets: [
        "Team management (team of 80), requirements analysis, QA oversight and quality reporting for international outsourcing clients",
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
  /** Step CV-3 skills — shared with the home Toolbox. */
  skills: cvSkillsFromToolbox(),
  education: {
    degree: "BSc in Computer Science & Engineering",
    university: "American International University — Bangladesh",
    year: "2014 – 2018",
    grade: "CGPA 3.65",
  },
};
