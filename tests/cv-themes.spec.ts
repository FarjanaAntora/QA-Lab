import { test, expect } from "@playwright/test";

const THEMES = [
  ["Dark", "dark"],
  ["Green", "bottle-green"],
  ["Light", "light"],
  ["Aurora", "aurora"],
] as const;

const VIEWPORTS = [
  { width: 390, height: 844 },
  { width: 1440, height: 900 },
] as const;

async function overflowsHorizontally(
  locator: import("@playwright/test").Locator,
): Promise<boolean> {
  return locator.evaluate((el) => el.scrollWidth > el.clientWidth + 1);
}

test.describe("CV themes", () => {
  for (const viewport of VIEWPORTS) {
    for (const [label, theme] of THEMES) {
      test(`paper renders in ${label} at ${viewport.width}px without overflow`, async ({
        page,
      }) => {
        await page.setViewportSize(viewport);
        await page.goto("/cv");
        await page.getByRole("radio", { name: label }).click();
        await expect(page.locator("html")).toHaveAttribute(
          "data-theme",
          theme,
        );

        const paper = page.getByTestId("cv-paper");
        await expect(paper).toBeVisible();
        await expect(paper).toContainText("Aktia Farjana Antora");
        await expect(paper).toContainText("Manual and functional testing");
        await expect(paper).toContainText("Automation (extension)");
        await expect(paper.getByText("Key Achievements")).toHaveCount(0);
        await expect(paper.getByText("+880")).toHaveCount(0);
        await expect(paper.getByText("References")).toHaveCount(0);

        expect(await overflowsHorizontally(paper)).toBe(false);

        const pageOverflow = await page.evaluate(() => {
          const root = document.documentElement;
          return root.scrollWidth > root.clientWidth + 1;
        });
        expect(pageOverflow).toBe(false);
      });
    }
  }
});
