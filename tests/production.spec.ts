import { test, expect } from "@playwright/test";

const prodUrl = process.env.PROD_URL;
const PROD_SKIP_REASON =
  "Set PROD_URL=https://qa-lab-eight.vercel.app to run production smoke tests against the live site";

test.describe("production", () => {
  test.beforeEach(({ }, testInfo) => {
    if (!prodUrl) {
      console.log(`Skipping production test "${testInfo.title}": ${PROD_SKIP_REASON}`);
      test.skip(true, PROD_SKIP_REASON);
    }
  });

  test("live site loads successfully", async ({ page }) => {
    const response = await page.goto(prodUrl!);
    expect(response).not.toBeNull();
    expect(response!.status()).toBeLessThan(400);
    await expect(page).toHaveTitle(/THE QA LAB|Lead SQA Engineer/i);
  });

  test("hero headline is visible", async ({ page }) => {
    await page.goto(prodUrl!);
    const hero = page.locator("#hero");
    await expect(hero).toBeVisible();
    await expect(hero).toContainText("I'm not here to break things.");
    await expect(hero).toContainText("I'm here to make sure our users don't.");
  });

  test("easter egg trigger exists", async ({ page }) => {
    await page.goto(prodUrl!);
    await expect(
      page.getByRole("button", { name: "Hidden interaction" }),
    ).toBeVisible();
    await expect(page.getByText("[ DO NOT CLICK ]")).toBeVisible();
  });
});
