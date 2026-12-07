import { test, expect } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { projects } from "@/content/projects";
import { toolboxCategories } from "@/content/toolbox";

const FORBIDDEN = [
  "45 formulas",
  "8 clinical stories",
  "150+",
  "160+",
  "120-hour",
  "457+",
  "aktia-antora",
  "playwright-ai-qa-framework",
  "open-source",
  "Zero assumptions",
  "HealthScan",
  "OWASP ZAP",
  "Burp",
  "Burp Suite",
  "Semgrep",
  "Cypress",
  "Jenkins",
  "Docker",
  "FamilySearch",
  "Nespresso",
  "+880",
  "@ghitbd.com",
  "@echologyx.com",
  "MHM, Healthcare RCM",
  "References available",
  "AI Quality Engineer",
] as const;

const FORBIDDEN_REGEX = [
  /\bk6\b/i,
  /\breferees?\b/i,
  /Lead QA Engineer/i,
  /Senior QA (Automation )?Engineer/i,
] as const;

/**
 * Final CV GHIT group headings (four).
 * Part B Step CV-1 listed six older headings; site follows the final CV paste.
 */
const GHIT_GROUP_HEADINGS = [
  "Manual and functional testing",
  "Automation as an extension of manual coverage",
  "AI-assisted test preparation, human-verified",
  "AI-assisted QA (in progress)",
] as const;

const ROUTES = [
  "/",
  "/cv",
  ...projects.map((project) => `/projects/${project.slug}`),
];

function findForbidden(haystack: string): string[] {
  const hits: string[] = [];
  for (const needle of FORBIDDEN) {
    if (haystack.includes(needle)) hits.push(needle);
  }
  for (const pattern of FORBIDDEN_REGEX) {
    if (pattern.test(haystack)) hits.push(pattern.toString());
  }
  return hits;
}

test.describe("forbidden strings", () => {
  for (const route of ROUTES) {
    test(`${route} has no forbidden strings`, async ({ page }) => {
      await page.goto(route);
      const text = await page.locator("body").innerText();
      const hits = findForbidden(text);
      expect(hits, `forbidden strings on ${route}: ${hits.join(", ")}`).toEqual(
        [],
      );
    });
  }

  test("2,000+ is absent from the Memorial Houston page", async ({ page }) => {
    await page.goto("/projects/mhm-ehr-qa");
    const text = await page.locator("body").innerText();
    expect(text).not.toContain("2,000+");
  });

  test("/cv and home Experience contain all four final-CV GHIT group headings", async ({
    page,
  }) => {
    await page.goto("/");
    const experience = page.locator("#experience");
    await experience.scrollIntoViewIfNeeded();
    const ghitButton = experience
      .getByRole("button")
      .filter({ hasText: "Lead SQA Engineer" });
    await ghitButton.click();
    for (const heading of GHIT_GROUP_HEADINGS) {
      await expect(
        experience.getByText(heading, { exact: false }),
      ).toBeVisible();
    }

    await page.goto("/cv");
    const paper = page.getByTestId("cv-paper");
    await expect(paper).toBeVisible();
    for (const heading of GHIT_GROUP_HEADINGS) {
      await expect(paper.getByText(heading, { exact: false })).toBeVisible();
    }
  });

  test("Quantanite text contains Team management (team of 80)", async ({
    page,
  }) => {
    await page.goto("/");
    const experience = page.locator("#experience");
    await experience.scrollIntoViewIfNeeded();
    const quantanite = experience
      .getByRole("button")
      .filter({ hasText: "Quantanite" });
    await quantanite.click();
    await expect(experience).toContainText("Team management (team of 80)");

    await page.goto("/cv");
    await expect(page.getByTestId("cv-paper")).toContainText(
      "Team management (team of 80)",
    );
  });

  test("Echologyx entry contains SOP documentation wording", async ({
    page,
  }) => {
    await page.goto("/");
    const experience = page.locator("#experience");
    await experience.scrollIntoViewIfNeeded();
    const echologyx = experience
      .getByRole("button")
      .filter({ hasText: "Echologyx" });
    await echologyx.click();
    await expect(experience).toContainText("SOP");

    await page.goto("/cv");
    await expect(page.getByTestId("cv-paper")).toContainText("SOP");
  });

  test("both field-report cards render", async ({ page }) => {
    await page.goto("/");
    const block = page.getByTestId("field-reports");
    await block.scrollIntoViewIfNeeded();
    await expect(block).toBeVisible();
    await expect(
      page.getByTestId("field-report-timezone-booking"),
    ).toBeVisible();
    await expect(
      page.getByTestId("field-report-safari-campaign"),
    ).toBeVisible();
  });

  test("Toolbox tool set equals the CV skills tool set", async ({ page }) => {
    await page.goto("/");
    const toolbox = page.locator("#toolbox");
    await toolbox.scrollIntoViewIfNeeded();
    const homeSkills: { category: string; items: string }[] = [];
    for (const group of toolboxCategories) {
      const card = toolbox.locator("article").filter({
        has: page.getByRole("heading", { name: group.category, exact: true }),
      });
      await expect(card).toBeVisible();
      for (const item of group.items) {
        await expect(card.getByText(item.label, { exact: true })).toBeVisible();
      }
      homeSkills.push({
        category: group.category,
        items: group.items.map((item) => item.label).join(" · "),
      });
    }

    await page.goto("/cv");
    const paper = page.getByTestId("cv-paper");
    await expect(paper).toBeVisible();
    for (const skill of homeSkills) {
      await expect(
        paper.getByText(skill.category, { exact: true }),
      ).toBeVisible();
      await expect(paper.getByText(skill.items, { exact: true })).toBeVisible();
    }
  });

  test("public CV PDF has no forbidden strings when pdftotext is available", async () => {
    const pdfPath = path.join(process.cwd(), "public", "cv-antora.pdf");
    expect(existsSync(pdfPath)).toBeTruthy();

    let binary: string | null = null;
    for (const candidate of ["pdftotext", "pdftotext.exe"]) {
      try {
        execFileSync(candidate, ["-v"], { stdio: "ignore" });
        binary = candidate;
        break;
      } catch {
        /* try next */
      }
    }

    if (!binary) {
      test.info().annotations.push({
        type: "note",
        description:
          "pdftotext unavailable - skipped PDF forbidden-string check. Install poppler-utils (pdftotext) to enable.",
      });
      test.skip(
        true,
        "pdftotext unavailable - skipped PDF forbidden-string check. Install poppler-utils (pdftotext) to enable.",
      );
      return;
    }

    const text = execFileSync(binary, ["-layout", pdfPath, "-"], {
      encoding: "utf8",
    });
    const hits = findForbidden(text);
    expect(hits, `forbidden strings in CV PDF: ${hits.join(", ")}`).toEqual([]);
  });
});
