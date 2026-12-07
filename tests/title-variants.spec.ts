import { test, expect } from "@playwright/test";
import { projects } from "@/content/projects";
import { siteFacts } from "@/content/facts";

/** Former title variants that must never appear as rendered copy. */
const FORBIDDEN_TITLES = [
  "Lead QA Engineer",
  "Senior QA Engineer",
  "Senior QA Automation Engineer",
  "AI Quality Engineer",
] as const;

const ROUTES = [
  "/",
  "/cv",
  ...projects.map((project) => `/projects/${project.slug}`),
] as const;

test.describe("title variants", () => {
  for (const route of ROUTES) {
    test(`${route} has no forbidden title variants`, async ({ page }) => {
      await page.goto(route);
      const text = await page.locator("body").innerText();
      const title = await page.title();
      const haystack = `${title}\n${text}`;

      const hits = FORBIDDEN_TITLES.filter((variant) =>
        haystack.includes(variant),
      );
      expect(
        hits,
        `forbidden title variants on ${route}: ${hits.join(", ")}`,
      ).toEqual([]);
    });
  }

  test("hero, ME, /cv and GHIT timeline share Lead SQA Engineer", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("#hero")).toContainText(siteFacts.title);
    await expect(page.locator("#hero")).toContainText(siteFacts.headline);
    await expect(page.locator("#me")).toContainText(siteFacts.headline);

    const experience = page.locator("#experience");
    await experience.scrollIntoViewIfNeeded();
    await expect(experience).toContainText(siteFacts.title);
    await expect(experience).toContainText("Golden Harvest Infotech Ltd");

    await page.goto("/cv");
    await expect(page.getByTestId("cv-paper")).toContainText(siteFacts.headline);
    await expect(page.getByTestId("cv-paper")).toContainText(siteFacts.title);
  });
});
