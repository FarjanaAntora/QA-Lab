import { test, expect } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { projects } from "@/content/projects";

const FORBIDDEN = [
  "45 formulas",
  "150+",
  "160+",
  "120-hour",
  "457+",
  "aktia-antora",
  "playwright-ai-qa-framework",
  "open-source",
  "Zero assumptions",
  "OWASP ZAP",
  "Burp",
  "Burp Suite",
  "Semgrep",
  "Cypress",
  "Jenkins",
  "Docker",
  "+880",
  "@ghitbd.com",
  "@echologyx.com",
] as const;

const FORBIDDEN_REGEX = [/\bk6\b/i] as const;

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
          "pdftotext unavailable — skipped PDF forbidden-string check. Install poppler-utils (pdftotext) to enable.",
      });
      test.skip(
        true,
        "pdftotext unavailable — skipped PDF forbidden-string check. Install poppler-utils (pdftotext) to enable.",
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
