import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { THEMES, THEME_LABELS, THEME_MODE_LABELS } from "@/lib/theme";

const VIEWPORTS = [
  { width: 390, height: 844, label: "390" },
  { width: 1440, height: 900, label: "1440" },
] as const;

async function contrastRatio(
  locator: import("@playwright/test").Locator,
) {
  return locator.evaluate((el) => {
    const parse = (value: string) => {
      const match = value.match(
        /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/,
      );
      if (!match) return null;
      const alpha = match[4] === undefined ? 1 : Number(match[4]);
      if (alpha === 0) return null;
      return [Number(match[1]), Number(match[2]), Number(match[3])];
    };
    const lum = (rgb: number[]) => {
      const [r, g, b] = rgb.map((channel) => {
        const c = channel / 255;
        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const styles = getComputedStyle(el);
    const color = parse(styles.color);
    let background = parse(styles.backgroundColor);
    if (!background || background.every((n) => n === 0)) {
      background =
        parse(getComputedStyle(document.body).backgroundColor) ??
        parse(getComputedStyle(document.documentElement).backgroundColor);
    }
    if (!color || !background) return 0;
    const [a, b] = [lum(color), lum(background)];
    const [hi, lo] = a > b ? [a, b] : [b, a];
    return (hi + 0.05) / (lo + 0.05);
  });
}

// Portrait temporarily hidden in Me.tsx — restore describe when PortraitCard returns.
test.describe.skip("ME portrait", () => {
  test("image alt, natural size, and no axe violations in ME", async ({
    page,
  }) => {
    await page.goto("/");
    const me = page.locator("#me");
    await me.scrollIntoViewIfNeeded();
    await expect(me.getByRole("heading", { name: "THE TESTER" })).toBeVisible();
    await expect(me.getByText("01 / ME")).toBeVisible();

    const img = me.getByRole("img", {
      name: "Portrait of Aktia Farjana Antora",
    });
    await expect(img).toBeVisible();
    const naturalWidth = await img.evaluate(
      (el) => (el as HTMLImageElement).naturalWidth,
    );
    expect(naturalWidth).toBeGreaterThan(0);

    const results = await new AxeBuilder({ page }).include("#me").analyze();
    expect(
      results.violations,
      results.violations.map((v) => `${v.id}: ${v.help}`).join(" | "),
    ).toEqual([]);
  });

  for (const theme of THEMES) {
    const switcherLabel = THEME_LABELS[theme];
    const mode = THEME_MODE_LABELS[theme];

    test(`theme ${switcherLabel}: active stage, chip, no card shift`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto("/");
      const card = page.getByTestId("portrait-card");
      await card.scrollIntoViewIfNeeded();
      await expect(card).toBeVisible();
      const before = await card.boundingBox();
      expect(before).toBeTruthy();

      await page.getByRole("radio", { name: switcherLabel }).click();
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);

      const chip = page.getByTestId("portrait-mode-chip");
      await expect(chip).toHaveText(mode);

      for (const stageTheme of THEMES) {
        const stage = page.getByTestId(`portrait-stage-${stageTheme}`);
        if (stageTheme === theme) {
          await expect(stage).toHaveAttribute("data-active", "true");
          await expect(stage).toHaveCSS("opacity", "1");
        } else {
          await expect(stage).toHaveAttribute("data-active", "false");
          await expect(stage).toHaveCSS("opacity", "0");
        }
      }

      const after = await card.boundingBox();
      expect(after).toBeTruthy();
      expect(Math.abs((after!.width ?? 0) - (before!.width ?? 0))).toBeLessThan(
        1,
      );
      expect(
        Math.abs((after!.height ?? 0) - (before!.height ?? 0)),
      ).toBeLessThan(1);

      const subjectContrast = await contrastRatio(
        page.getByTestId("portrait-subject-id"),
      );
      const chipContrast = await contrastRatio(chip);
      console.log(
        `portrait contrast ${theme}: SUBJECT 001=${subjectContrast.toFixed(2)} chip=${chipContrast.toFixed(2)}`,
      );
      expect(
        subjectContrast,
        `${theme} SUBJECT 001 contrast`,
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        chipContrast,
        `${theme} MODE chip contrast`,
      ).toBeGreaterThanOrEqual(4.5);
    });
  }

  for (const viewport of VIEWPORTS) {
    for (const theme of THEMES) {
      test(`snapshot ${THEME_LABELS[theme]} @ ${viewport.label}px`, async ({
        page,
      }) => {
        await page.setViewportSize({
          width: viewport.width,
          height: viewport.height,
        });
        await page.goto("/");
        await page.getByRole("radio", { name: THEME_LABELS[theme] }).click();
        await expect(page.locator("html")).toHaveAttribute(
          "data-theme",
          theme,
        );
        const card = page.getByTestId("portrait-card");
        await card.scrollIntoViewIfNeeded();
        await expect(card).toBeVisible();
        await expect(card).toHaveScreenshot(
          `portrait-${theme}-${viewport.label}.png`,
          { animations: "disabled" },
        );
      });
    }
  }
});
