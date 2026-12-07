import { test, expect } from "@playwright/test";

test.describe("sections", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("hero is visible and shows the QA title", async ({ page }) => {
    const hero = page.locator("#hero");
    await expect(hero).toBeVisible();
    await expect(hero).toContainText("I'm not here to break things.");
    await expect(hero).toContainText(
      "I'm here to make sure our users don't.",
    );
    await expect(hero).toContainText("Lead SQA Engineer");
    await expect(hero).toContainText(
      "Manual Testing & Test Design · Automation, API & AI-Assisted QA as Extensions",
    );
    await expect(hero.getByText("Lead QA Engineer")).toHaveCount(0);
  });

  test("me section is visible with key copy", async ({ page }) => {
    const section = page.locator("#me");
    await section.scrollIntoViewIfNeeded();
    await expect(section).toBeVisible();
    await expect(section).toContainText("01 / ME");
    await expect(section.getByRole("heading", { name: "THE TESTER" })).toBeVisible();
    await expect(section).toContainText("Lead SQA Engineer");
    await expect(section).toContainText("Quality is not a phase");
    await expect(
      section.getByRole("img", { name: "Portrait of Aktia Farjana Antora" }),
    ).toHaveCount(0);
    await expect(section).toContainText("junior QA engineers");
    await expect(section).toContainText("QA Manager at Quantanite");
    await expect(section).toContainText("8+");
    await expect(section).toContainText("YEARS IN SOFTWARE AND QA");
    await expect(section).toContainText("15+");
    await expect(section).toContainText(
      "CLIENTS SERVED ACROSS ABOUT TWO YEARS OF ERP QA",
    );
    await expect(section.getByText("Senior QA Automation Engineer")).toHaveCount(
      0,
    );
    await expect(section.getByText("AI Quality Engineer")).toHaveCount(0);
  });

  test("experience section is visible and contains GHIT", async ({ page }) => {
    const section = page.locator("#experience");
    await section.scrollIntoViewIfNeeded();
    await expect(section).toBeVisible();
    await expect(section).toContainText("GHIT");
    await expect(section.getByTestId("field-reports")).toBeVisible();
    await expect(section).toContainText("FIELD REPORTS");
  });

  test("toolbox section is visible and contains Playwright", async ({
    page,
  }) => {
    const section = page.locator("#toolbox");
    await section.scrollIntoViewIfNeeded();
    await expect(section).toBeVisible();
    await expect(section).toContainText("Playwright");
    await expect(section).toContainText("Automation (extension)");
    await expect(section).toContainText("Performance");
    await expect(section).toContainText("JMeter (working knowledge)");
    await expect(section.getByText("Performance & Access Control")).toHaveCount(
      0,
    );
    await expect(section.getByText("Testing types")).toHaveCount(0);
    await expect(section.getByText("hallucination detection")).toHaveCount(0);
    await expect(section.getByText("Postman")).toBeVisible();
    await expect(section.getByText("Swagger")).toBeVisible();
  });

  test("projects section is visible", async ({ page }) => {
    const section = page.locator("#projects");
    await section.scrollIntoViewIfNeeded();
    await expect(section).toBeVisible();
    await expect(section).toContainText("Work worth showing");
    await expect(section).toContainText("Case studies, not repository lists");
    await expect(section).toContainText("Memorial Houston Medical");
    await expect(section).toContainText("EHR quality ownership");
    await expect(section).toContainText("Focal project 01");
    await expect(section).toContainText("UIS");
    await expect(section).toContainText("PIS");
    await expect(section).toContainText("EHR");
    await expect(section).toContainText("BMS");
    await expect(section).toContainText("Appointment");
    await expect(section).toContainText("roughly 150-700");
    await expect(section).toContainText("defects per module");
    await expect(section).toContainText("login/authentication");
    await expect(section).toContainText("Enterprise ERP QA");
    await expect(section).toContainText("Focal project 02");
    await expect(section).toContainText("15+");
    await expect(section).toContainText("Hppy AI");
    await expect(section).toContainText("Focal project 03");
    await expect(section).toContainText("IN PROGRESS · PARTLY SHIPPED");
    await expect(section).toContainText("ClaimReady AI");
    await expect(section).toContainText("Hppy RX");
    await expect(section).toContainText("HppyFx");
    await expect(section).toContainText("document intelligence");
    await expect(section).toContainText("140+");
    await expect(section).toContainText("Formulas validated");
    await expect(section).toContainText(
      "using computed expected values as ground truth and international-standard thresholds",
    );
    await expect(section).toContainText("40+");
    await expect(section).toContainText(
      "Each traced from architecture risk to acceptance criteria",
    );
    await expect(section.getByText("HealthScan")).toHaveCount(0);
    await expect(section.getByText("8 clinical stories")).toHaveCount(0);
    await expect(section).toContainText("Echologyx / Echotex");
    await expect(section).toContainText("a checking role, not a lead role");
    const memorial = section.getByRole("heading", {
      name: "Memorial Houston Medical",
    });
    const enterprise = section.getByRole("heading", {
      name: "Enterprise ERP QA",
    });
    const hppy = section.getByRole("heading", { name: "Hppy AI" });
    await expect(memorial).toBeVisible();
    await expect(enterprise).toBeVisible();
    await expect(hppy).toBeVisible();
    await expect(section.locator("#mhm")).toBeVisible();
    await expect(section.locator("#enterprise-erp")).toBeVisible();
    await expect(section.locator("#hppy")).toBeVisible();
    const memorialBox = await memorial.boundingBox();
    const enterpriseBox = await enterprise.boundingBox();
    const hppyBox = await hppy.boundingBox();
    expect(memorialBox?.y ?? 0).toBeLessThan(enterpriseBox?.y ?? 0);
    expect(enterpriseBox?.y ?? 0).toBeLessThan(hppyBox?.y ?? 0);
    await expect(section).toContainText("A/B Analytics QA");
    await expect(section).toContainText("a checking role, not a lead role");
    await expect(section).toContainText("160 hours");
    await expect(section).toContainText("2 hours");
    await expect(section).toContainText("Different systems");
    await expect(section).toContainText("2,000+ across five ERP modules");
    await expect(section).toContainText("IN PROGRESS");
    await expect(section.getByRole("img", { name: "Dior" })).toBeVisible();
    await expect(
      section.getByRole("img", { name: "Louis Vuitton" }),
    ).toBeVisible();
    await expect(section.getByRole("img", { name: "Heavenly" })).toBeVisible();
    await expect(section.getByRole("img", { name: "Sole" })).toBeVisible();
    await expect(section).toContainText("Manuscript Digitisation QA (in progress)");
    await expect(section).toContainText("The Journey");
    await expect(section).toContainText("Premium booking path");
    await expect(section).toContainText(
      "Bangladesh Government Systems - QA Portfolio",
    );
    await expect(section).toContainText("DELIVERED");
    await expect(section).toContainText("Playwright + AI Evaluation Framework");
    await expect(section.getByText("LIVE", { exact: true })).toHaveCount(0);
    await expect(section).toContainText("Also in the work");
    await expect(section).toContainText("Data · Web Platforms · QA");
    await expect(section).toContainText("WordPress · Web QA · Client Projects");
    await expect(section).toContainText("QA Leadership · Process · Training");
  });

  test("how-i-think section is visible", async ({ page }) => {
    const section = page.locator("#how-i-think");
    await section.scrollIntoViewIfNeeded();
    await expect(section).toBeVisible();
  });

  test("the-lab section is visible", async ({ page }) => {
    const section = page.locator("#the-lab");
    await section.scrollIntoViewIfNeeded();
    await expect(section).toBeVisible();
  });

  test("engineering section is visible", async ({ page }) => {
    const section = page.locator("#engineering");
    await section.scrollIntoViewIfNeeded();
    await expect(section).toBeVisible();
    await expect(section).toContainText("Playwright tests");
    await expect(section).toContainText("axe-core");
    await expect(section).not.toContainText("WCAG AA");
    await expect(
      section.getByRole("link", { name: /Public repo/i }),
    ).toHaveAttribute("href", "https://github.com/FarjanaAntora/QA-Lab");
    await expect(
      section.getByRole("link", { name: /Latest CI run/i }),
    ).toBeVisible();
  });

  test("cv section is visible with download actions", async ({ page }) => {
    const section = page.locator("#cv");
    await section.scrollIntoViewIfNeeded();
    await expect(section).toBeVisible();
    await expect(section).toContainText("VIEW CV");
    await expect(section).toContainText("DOWNLOAD PDF");
  });

  test("contact section is visible with closing copy", async ({ page }) => {
    const section = page.locator("#contact");
    await section.scrollIntoViewIfNeeded();
    await expect(section).toBeVisible();
    await expect(section).toContainText("interesting to break");
  });
});
