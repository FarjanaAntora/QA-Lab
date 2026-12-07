import { test, expect } from "@playwright/test";
import { CV_HEADLINE } from "@/content/cv";

test.describe("static CV page", () => {
  test("renders the HTML CV without a PDF viewer", async ({ page }) => {
    await page.goto("/cv");

    await expect(
      page.getByRole("heading", { name: "Aktia Farjana Antora" }),
    ).toBeVisible();
    await expect(page.getByText(CV_HEADLINE).first()).toBeVisible();
    await expect(
      page.getByText("Manual and functional testing", { exact: false }).first(),
    ).toBeVisible();
    await expect(
      page.getByText("Memorial Houston Medical", { exact: false }).first(),
    ).toBeVisible();
    await expect(
      page
        .getByText("Automation as an extension of manual coverage", {
          exact: false,
        })
        .first(),
    ).toBeVisible();
    await expect(
      page
        .getByText("AI-assisted test preparation, human-verified", {
          exact: false,
        })
        .first(),
    ).toBeVisible();
    await expect(
      page.getByText("AI-assisted QA (in progress)", { exact: false }).first(),
    ).toBeVisible();
    await expect(
      page.getByText("Digital Agency Nordic", { exact: false }).first(),
    ).toBeVisible();
    await expect(
      page.getByText("15+ clients", { exact: false }).first(),
    ).toBeVisible();
    await expect(
      page.getByText("Team management (team of 80)", { exact: false }).first(),
    ).toBeVisible();
    await expect(page.getByText("Playwright", { exact: false }).first()).toBeVisible();
    await expect(page.getByText("DeepEval", { exact: false }).first()).toBeVisible();
    await expect(
      page.getByText("Automation (extension)", { exact: false }).first(),
    ).toBeVisible();
    await expect(
      page.getByText("Performance", { exact: true }).first(),
    ).toBeVisible();
    await expect(
      page.getByText("JMeter (working knowledge)", { exact: false }).first(),
    ).toBeVisible();
    await expect(page.getByText("farjana1319ontu@gmail.com")).toBeVisible();
    await expect(
      page.getByRole("link", { name: /linkedin\.com\/in\/aktia-farjana-antora/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /github\.com\/FarjanaAntora/i }),
    ).toBeVisible();
    await expect(page.getByText("+880")).toHaveCount(0);
    await expect(page.getByText("Referees")).toHaveCount(0);
    await expect(page.getByText("Ariful Islam")).toHaveCount(0);
    await expect(page.getByText("Sadia Ahmed")).toHaveCount(0);
    await expect(page.getByText("References available on request.")).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "References" })).toHaveCount(0);
    await expect(page.getByText("Key Achievements")).toHaveCount(0);
    await expect(page.getByText("FamilySearch")).toHaveCount(0);
    await expect(page.getByText("Nespresso")).toHaveCount(0);
    await expect(page.getByText("Claude Sonnet 4.6 / Opus 4.6 / GPT-5.4")).toHaveCount(
      0,
    );
    await expect(page.getByText("zero manual triggers")).toHaveCount(0);
    await expect(page.getByText("one of the few QA engineers")).toHaveCount(0);
    await expect(page.getByText("45 AI-generated")).toHaveCount(0);

    await expect(page.locator("iframe")).toHaveCount(0);
    await expect(page.locator("embed, object")).toHaveCount(0);
    await expect(page.getByText("INITIALIZING...")).toHaveCount(0);
    await expect(page.getByText("ACCESS CV")).toHaveCount(0);
    await expect(page.locator("[data-cv-stage] [data-matrix-rain]")).toBeVisible();
  });

  test("download and print use the provided PDF", async ({ page }) => {
    await page.goto("/cv");

    const download = page.getByRole("link", { name: /DOWNLOAD PDF/i });
    await expect(download).toBeVisible();
    await expect(download).toHaveAttribute("href", "/cv-antora.pdf");
    await expect(download).toHaveAttribute(
      "download",
      "Aktia Farjana Antora.pdf",
    );

    const pdf = await page.request.get("/cv-antora.pdf");
    expect(pdf.ok()).toBeTruthy();
    expect(pdf.headers()["content-type"] ?? "").toContain("pdf");

    await page.getByRole("button", { name: "PRINT" }).click();
    await expect(page.locator('iframe[data-cv-print-frame="true"]')).toHaveAttribute(
      "src",
      "/cv-antora.pdf",
    );
    await expect(page.getByRole("link", { name: "← BACK" })).toHaveAttribute(
      "href",
      "/",
    );
  });

  test("print stylesheet hides chrome and keeps the CV", async ({ page }) => {
    await page.goto("/cv");
    await page.emulateMedia({ media: "print" });

    await expect(page.getByRole("link", { name: "← BACK" })).toBeHidden();
    await expect(page.getByRole("link", { name: /DOWNLOAD PDF/i })).toBeHidden();
    await expect(page.getByRole("button", { name: "PRINT" })).toBeHidden();
    await expect(
      page.getByRole("heading", { name: "Aktia Farjana Antora" }),
    ).toBeVisible();
    await expect(page.getByText("Education")).toBeVisible();
    await expect(page.getByText("Key Achievements")).toHaveCount(0);
    await expect(page.getByText("References available on request.")).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "References" })).toHaveCount(0);
    await expect(page.getByText("Referees")).toHaveCount(0);
  });

  test("nav CV and home VIEW CV open the interactive /cv page", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", {
      name: "CV",
    }).click();
    await expect(page).toHaveURL(/\/cv\/?$/);
    await expect(page.getByTestId("cv-paper")).toBeVisible();
    await expect(page.locator("[data-cv-stage] [data-matrix-rain]")).toBeVisible();

    await page.goto("/");
    await page.getByRole("link", { name: "VIEW CV" }).click();
    await expect(page).toHaveURL(/\/cv\/?$/);
    await expect(page.getByTestId("cv-paper")).toBeVisible();
    await expect(page.getByRole("link", { name: /DOWNLOAD PDF/i })).toHaveAttribute(
      "href",
      "/cv-antora.pdf",
    );
  });
});
