/**
 * One-shot audit: themes × viewports layout, keyboard path, reduced-motion.
 * Writes test-results/audit-layout-pass.json
 * Requires server at BASE_URL (default http://localhost:3000).
 */
import { chromium } from "playwright";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const BASE_URL = process.env.BASE_URL ?? "http://localhost:3000";
const THEMES = ["dark", "bottle-green", "light", "aurora"];
const WIDTHS = [320, 360, 390, 768, 1024, 1440];
const OUT = path.join(root, "test-results", "audit-layout-pass.json");

async function labelWrapsInsideAWord(locator) {
  return locator.evaluate((el) => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const text = node.textContent ?? "";
      let i = 0;
      while (i < text.length) {
        while (i < text.length && /\s/.test(text[i])) i += 1;
        const start = i;
        while (i < text.length && !/\s/.test(text[i])) i += 1;
        if (start === i) continue;
        const range = document.createRange();
        range.setStart(node, start);
        range.setEnd(node, i);
        const tops = new Set(
          Array.from(range.getClientRects()).map((r) => Math.round(r.top)),
        );
        if (tops.size > 1) return true;
      }
    }
    return false;
  });
}

async function hasHorizontalScroll(page) {
  return page.evaluate(() => {
    const doc = document.documentElement;
    return doc.scrollWidth > doc.clientWidth + 1;
  });
}

async function toolboxOverlaps(page) {
  const toolbox = page.locator("#toolbox");
  if ((await toolbox.count()) === 0) return { ok: false, reason: "missing #toolbox" };
  await toolbox.scrollIntoViewIfNeeded();
  return toolbox.evaluate((section) => {
    const cards = Array.from(section.querySelectorAll("article"));
    if (cards.length < 2) return { ok: false, reason: "fewer than 2 cards" };
    const boxes = cards.map((el) => {
      const r = el.getBoundingClientRect();
      return { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
    });
    for (let i = 0; i < boxes.length; i += 1) {
      for (let j = i + 1; j < boxes.length; j += 1) {
        const a = boxes[i];
        const b = boxes[j];
        const overlap =
          a.left < b.right - 1 &&
          a.right > b.left + 1 &&
          a.top < b.bottom - 1 &&
          a.bottom > b.top + 1;
        if (overlap) {
          return { ok: false, reason: `cards ${i} and ${j} overlap` };
        }
      }
    }
    return { ok: true };
  });
}

async function heroNavIntact(page) {
  const hero = page.locator("#hero");
  const primary = page.getByRole("navigation", { name: "Primary" });
  const hamburger = page.getByRole("button", { name: "Open menu" });
  const heroVisible = await hero.isVisible();
  const primaryVisible = await primary.isVisible().catch(() => false);
  const hamburgerVisible = await hamburger.isVisible().catch(() => false);
  let meLink = false;
  if (primaryVisible) {
    meLink = await primary.getByRole("link", { name: "ME" }).isVisible();
  } else if (hamburgerVisible) {
    await hamburger.click();
    const mobile = page.getByRole("navigation", { name: "Mobile" });
    meLink = await mobile.getByRole("link", { name: "ME" }).isVisible();
    const close = page.getByRole("button", { name: "Close menu" });
    if (await close.isVisible().catch(() => false)) await close.click();
  }
  const headline = await hero.evaluate(
    (el) => (el.textContent ?? "").trim().length > 20,
  );
  return {
    heroVisible,
    primaryVisible,
    hamburgerVisible,
    meLink,
    heroHasCopy: headline,
    ok: heroVisible && headline && meLink && (primaryVisible || hamburgerVisible),
  };
}

async function checkFlowBoxes(page) {
  const projects = page.locator("#projects");
  await projects.scrollIntoViewIfNeeded();
  const labels = page.locator("[data-flow-label]");
  const count = await labels.count();
  const broken = [];
  for (let i = 0; i < count; i += 1) {
    const label = labels.nth(i);
    await label.scrollIntoViewIfNeeded();
    const text = ((await label.textContent()) ?? "").trim();
    if (!text) {
      broken.push(`empty#${i}`);
      continue;
    }
    if (await labelWrapsInsideAWord(label)) broken.push(text);
  }
  return { count, broken };
}

async function keyboardPass(page) {
  const notes = [];
  await page.goto(BASE_URL + "/");

  // Theme switcher via arrow keys
  const dark = page.getByRole("radio", { name: "Dark" });
  await dark.focus();
  await page.keyboard.press("ArrowRight");
  let theme = await page.locator("html").getAttribute("data-theme");
  notes.push({ step: "theme ArrowRight from Dark", theme });

  // Nav: Tab to ME and Activate
  const me = page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "ME" });
  await me.focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(400);
  const meInView = await page.locator("#me").evaluate((el) => {
    const r = el.getBoundingClientRect();
    return r.top < window.innerHeight && r.bottom > 0;
  });
  notes.push({ step: "keyboard Enter on ME nav", meInView });

  // How I Think lens tabs
  const hit = page.locator("#how-i-think");
  await hit.scrollIntoViewIfNeeded();
  const boundary = hit.getByRole("tab", { name: "BOUNDARY" });
  await boundary.focus();
  await page.keyboard.press("Enter");
  const boundaryActive = await boundary.getAttribute("aria-selected");
  notes.push({ step: "keyboard BOUNDARY tab", ariaSelected: boundaryActive });

  // Lab experiment
  const lab = page.locator("#the-lab");
  await lab.scrollIntoViewIfNeeded();
  const input = lab.getByLabel("Experiment input");
  await input.focus();
  await page.keyboard.type("<script>alert('xss')</script>");
  await lab.getByRole("button", { name: "SUBMIT" }).focus();
  await page.keyboard.press("Enter");
  const xss = await lab.getByText("XSS attempt detected").isVisible();
  notes.push({ step: "keyboard lab XSS submit", xss });

  // DO NOT CLICK / hidden interaction
  const hidden = page.getByRole("button", { name: "Hidden interaction" });
  await hidden.focus();
  await page.keyboard.press("Enter");
  const status = await page.getByRole("status").isVisible();
  const glitchHover = page.getByText("[ DO NOT CLICK ]");
  await hidden.focus();
  // Space/Enter already toggled; check glitch via focus+hover path
  notes.push({
    step: "keyboard DO NOT CLICK / hidden",
    statusVisible: status,
    doNotClickPresent: (await glitchHover.count()) > 0,
  });

  return notes;
}

async function reducedMotionPass(page) {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(BASE_URL + "/");
  const cat = page.getByTestId("rope-cat");
  const catReduced = await cat.getAttribute("data-reduced");
  const matrixHome = await page.getByTestId("matrix-rain").count();

  // Glitch line should not animate endlessly — presence check under reduce
  const hidden = page.getByRole("button", { name: "Hidden interaction" });
  await hidden.hover();
  const glitch = page.getByTestId("glitch-line");
  const glitchVisible = await glitch.isVisible();
  const anim = await glitch.evaluate((el) => {
    const s = getComputedStyle(el);
    return {
      animationName: s.animationName,
      animationDuration: s.animationDuration,
      transitionDuration: s.transitionDuration,
    };
  });

  await page.goto(BASE_URL + "/cv");
  const matrixCv = page.getByTestId("matrix-rain");
  const matrixVisible = await matrixCv.isVisible();
  const matrixAnim = await matrixCv.evaluate((el) => {
    // canvas rain typically pauses via JS; check data attribute if any
    return {
      reduced: el.getAttribute("data-reduced"),
      ariaHidden: el.getAttribute("aria-hidden"),
    };
  });

  return {
    catReduced,
    matrixHomeCount: matrixHome,
    glitchVisible,
    glitchAnim: anim,
    matrixCvVisible: matrixVisible,
    matrixCv: matrixAnim,
  };
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const layout = [];
  const failures = [];

  for (const theme of THEMES) {
    for (const width of WIDTHS) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
      });
      const page = await context.newPage();
      await page.addInitScript((themeName) => {
        localStorage.setItem("qalab-theme", themeName);
        document.documentElement.setAttribute("data-theme", themeName);
      }, theme);
      await page.goto(BASE_URL + "/", { waitUntil: "networkidle" });

      const flow = await checkFlowBoxes(page);
      const hScroll = await hasHorizontalScroll(page);
      const toolbox = await toolboxOverlaps(page);
      const heroNav = await heroNavIntact(page);

      const entry = {
        theme,
        width,
        flowBroken: flow.broken,
        flowLabelCount: flow.count,
        horizontalScroll: hScroll,
        toolbox,
        heroNav,
      };
      layout.push(entry);

      if (flow.broken.length) {
        failures.push(`${theme}@${width}: mid-word wrap ${flow.broken.join(", ")}`);
      }
      if (hScroll) failures.push(`${theme}@${width}: horizontal scroll`);
      if (!toolbox.ok) failures.push(`${theme}@${width}: toolbox ${toolbox.reason}`);
      if (!heroNav.ok) {
        failures.push(`${theme}@${width}: hero/nav intact failed`);
      }

      await context.close();
    }
  }

  const kbContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const kbPage = await kbContext.newPage();
  const keyboard = await keyboardPass(kbPage);
  await kbContext.close();

  const rmContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const rmPage = await rmContext.newPage();
  const reducedMotion = await reducedMotionPass(rmPage);
  await rmContext.close();

  await browser.close();

  const report = {
    measuredAt: new Date().toISOString(),
    baseUrl: BASE_URL,
    layout,
    keyboard,
    reducedMotion,
    failures,
    ok: failures.length === 0,
  };
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify({ ok: report.ok, failures: report.failures, out: OUT }, null, 2));
  if (!report.ok) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
