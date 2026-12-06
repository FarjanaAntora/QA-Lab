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

test.describe("field reports", () => {
  for (const viewport of VIEWPORTS) {
    for (const [label, theme] of THEMES) {
      test(`both cards render in ${label} at ${viewport.width}px without overflow`, async ({
        page,
      }) => {
        await page.setViewportSize(viewport);
        await page.goto("/");
        await page.getByRole("radio", { name: label }).click();
        await expect(page.locator("html")).toHaveAttribute(
          "data-theme",
          theme,
        );

        const block = page.getByTestId("field-reports");
        await block.scrollIntoViewIfNeeded();
        await expect(block).toBeVisible();
        await expect(block).toContainText("FIELD REPORTS");

        const card1 = page.getByTestId("field-report-timezone-booking");
        const card2 = page.getByTestId("field-report-safari-campaign");

        await expect(card1).toBeVisible();
        await expect(card2).toBeVisible();

        await expect(card1).toContainText(
          "Field report 01: the booking that broke across time zones",
        );
        await expect(card1).toContainText("REPORTED");
        await expect(card1).toContainText("COULD NOT REPRODUCE WITH");
        await expect(card1).toContainText("ROOT CAUSE");
        await expect(card1).toContainText("OUTCOME");
        await expect(card1).toHaveAttribute(
          "href",
          "/projects/mhm-ehr-qa#field-report",
        );

        await expect(card2).toContainText(
          "Field report 02: the campaign Safari would not show",
        );
        await expect(card2).toContainText("REPORTED");
        await expect(card2).toContainText("ROOT CAUSE");
        await expect(card2).toContainText("OUTCOME");
        await expect(card2.getByText("COULD NOT REPRODUCE WITH")).toHaveCount(
          0,
        );

        expect(await overflowsHorizontally(block)).toBe(false);
        expect(await overflowsHorizontally(card1)).toBe(false);
        expect(await overflowsHorizontally(card2)).toBe(false);

        const pageOverflow = await page.evaluate(() => {
          const root = document.documentElement;
          return root.scrollWidth > root.clientWidth + 1;
        });
        expect(pageOverflow).toBe(false);
      });
    }
  }
});
