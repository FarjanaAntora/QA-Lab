export type ToolTier = "core" | "supporting";

export type ToolboxTag = {
  label: string;
  tier: ToolTier;
};

export type ToolboxCategory = {
  category: string;
  items: ToolboxTag[];
};

/**
 * Canonical skills / toolbox list - identical to the CV Technical Skills table.
 * Shared with /cv via cvSkillsFromToolbox().
 */
export const toolboxCategories: ToolboxCategory[] = [
  {
    category: "Manual Testing",
    items: [
      { label: "Functional", tier: "core" },
      { label: "regression", tier: "core" },
      { label: "exploratory", tier: "core" },
      { label: "UAT", tier: "core" },
      { label: "end-to-end", tier: "core" },
      { label: "cross-browser", tier: "core" },
      {
        label: "multi-tenant isolation and RBAC testing",
        tier: "core",
      },
    ],
  },
  {
    category: "Mobile Testing",
    items: [
      { label: "iOS and Android on real devices", tier: "core" },
      { label: "BrowserStack", tier: "core" },
      { label: "browser DevTools device emulation", tier: "core" },
    ],
  },
  {
    category: "Test Design",
    items: [
      { label: "Requirements analysis", tier: "core" },
      { label: "test plans, scenarios and cases", tier: "core" },
      { label: "boundary value analysis", tier: "core" },
      { label: "equivalence partitioning", tier: "core" },
      { label: "risk-based testing", tier: "core" },
    ],
  },
  {
    category: "Defect Management",
    items: [
      { label: "Jira", tier: "core" },
      { label: "ClickUp", tier: "supporting" },
      { label: "Notion", tier: "supporting" },
      { label: "severity and priority triage", tier: "core" },
      { label: "root-cause discussion", tier: "core" },
      { label: "retesting and closure", tier: "core" },
    ],
  },
  {
    category: "API & Data",
    items: [
      { label: "Postman", tier: "core" },
      { label: "Swagger", tier: "core" },
      { label: "REST API validation", tier: "core" },
      { label: "SQL data integrity checks", tier: "core" },
    ],
  },
  {
    category: "Automation (extension)",
    items: [
      { label: "Selenium (Python)", tier: "core" },
      { label: "Playwright", tier: "core" },
      { label: "Pytest", tier: "core" },
      { label: "GitHub Actions", tier: "core" },
      { label: "GitLab CI", tier: "core" },
    ],
  },
  {
    category: "AI-Assisted QA",
    items: [
      {
        label:
          "Claude for drafting test cases, data and reports (human-verified)",
        tier: "core",
      },
      { label: "DeepEval", tier: "core" },
      { label: "LangSmith", tier: "core" },
      { label: "LLM-as-judge", tier: "core" },
      {
        label: "agent-based validation design (in progress)",
        tier: "supporting",
      },
    ],
  },
  {
    category: "Performance",
    items: [{ label: "JMeter (working knowledge)", tier: "supporting" }],
  },
  {
    category: "Languages & Process",
    items: [
      { label: "Python", tier: "core" },
      { label: "JavaScript", tier: "supporting" },
      { label: "C# (development background)", tier: "supporting" },
      { label: "Agile/Scrum", tier: "core" },
      { label: "SDLC", tier: "core" },
      { label: "STLC", tier: "core" },
    ],
  },
];

/** Plain CV skill lines - same order and labels as the Toolbox. */
export function cvSkillsFromToolbox() {
  return toolboxCategories.map(({ category, items }) => ({
    category,
    items: items.map((item) => item.label).join(" · "),
  }));
}
