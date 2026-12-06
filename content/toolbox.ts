export type ToolboxData = {
  core: string[];
  supporting: string[];
  testingTypes: string[];
};

/**
 * Hands-on tools only — matches the CV skills list.
 * JMeter is working knowledge, not a core claim.
 */
export const toolbox: ToolboxData = {
  core: [
    "Playwright",
    "Selenium",
    "Python",
    "Postman",
    "Swagger",
    "Pytest",
    "GitHub Actions",
    "GitLab CI",
    "SQL",
    "DeepEval",
    "LangSmith",
    "Jira",
    "BrowserStack",
  ],
  supporting: [
    "JavaScript",
    "C#",
    "ClickUp",
    "Notion",
    "JMeter (working knowledge)",
  ],
  testingTypes: [
    "Functional",
    "Regression",
    "Exploratory",
    "UAT",
    "Integration",
    "Mobile (iOS / Android)",
    "Multi-tenant isolation",
    "RBAC",
  ],
};
