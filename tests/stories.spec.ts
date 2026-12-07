import { test, expect } from "@playwright/test";

const STORIES = [
  {
    slug: "mhm-ehr-qa",
    title: "Memorial Houston Medical",
    metric: "roughly 150-700",
  },
  {
    slug: "enterprise-erp-qa",
    title: "Enterprise ERP QA",
    metric: "2,000+",
  },
  {
    slug: "healthscan-test-plan",
    title: "Hppy AI",
    metric: "140+",
  },
] as const;

test.describe("temporary stories preview", () => {
  test("hub lists the three focal stories in order", async ({ page }) => {
    await page.goto("/stories");
    await expect(
      page.getByRole("heading", { name: "THE STORIES BEHIND THE SYSTEMS" }),
    ).toBeVisible();

    const links = page.locator('a[href^="/stories/"]');
    await expect(links).toHaveCount(3);
    await expect(links.nth(0)).toHaveAttribute("href", "/stories/mhm-ehr-qa");
    await expect(links.nth(1)).toHaveAttribute(
      "href",
      "/stories/enterprise-erp-qa",
    );
    await expect(links.nth(2)).toHaveAttribute(
      "href",
      "/stories/healthscan-test-plan",
    );
  });

  for (const story of STORIES) {
    test(`${story.slug} renders seven chapters and documented metrics`, async ({
      page,
    }) => {
      await page.goto(`/stories/${story.slug}`);
      await expect(page.getByTestId("story-experience")).toBeVisible();
      await expect(
        page.getByRole("heading", { level: 1, name: story.title }),
      ).toBeVisible();

      for (const number of ["01", "02", "03", "04", "05", "06", "07"]) {
        await expect(
          page.getByTestId(`story-chapter-${number}`),
        ).toBeVisible();
      }

      await expect(page.getByTestId("story-chapter-06")).toContainText(
        story.metric,
      );
      await expect(
        page.getByRole("link", { name: /CLASSIC CASE STUDY/i }),
      ).toHaveAttribute("href", `/projects/${story.slug}`);
    });
  }

  test("story prev/next stays within the three focals", async ({ page }) => {
    await page.goto("/stories/mhm-ehr-qa");
    await page.getByRole("link", { name: /Enterprise ERP QA/i }).last().click();
    await expect(page).toHaveURL(/\/stories\/enterprise-erp-qa\/?$/);

    await page.getByRole("link", { name: /Hppy AI/i }).last().click();
    await expect(page).toHaveURL(/\/stories\/healthscan-test-plan\/?$/);
  });

  test("reduced motion still shows chapter content", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/stories/mhm-ehr-qa");
    await expect(page.getByTestId("story-chapter-01")).toBeVisible();
    await expect(page.getByTestId("story-chapter-07")).toBeVisible();
    await expect(page.getByTestId("story-chapter-06")).toContainText(
      "roughly 150-700",
    );
  });

  test("classic case study routes remain unchanged", async ({ page }) => {
    await page.goto("/projects/mhm-ehr-qa");
    await expect(page.getByText("THE PROBLEM")).toBeVisible();
    await expect(page.getByTestId("story-experience")).toHaveCount(0);
  });
});
