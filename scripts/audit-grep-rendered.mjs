/**
 * Grep rendered page body text (and HTML) for forbidden + extra audit strings.
 */
import { chromium } from "playwright";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const BASE_URL = process.env.BASE_URL ?? "http://localhost:3000";
const OUT = path.join(root, "test-results", "audit-grep-rendered.json");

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
];

const EXTRA = [
  "open-source",
  "Zero assumptions",
  "completely",
  "one of the few",
  "Production-grade",
  "zero tolerance",
  "without production incidents",
  "Playwright automation baseline",
  "100M",
];

const ROUTES = [
  "/",
  "/cv",
  "/projects/mhm-ehr-qa",
  "/projects/enterprise-erp-qa",
  "/projects/healthscan-test-plan",
  "/projects/bd-government-qa",
  "/projects/playwright-ai-qa-framework",
];

function findHits(haystack) {
  const hits = [];
  for (const needle of [...new Set([...FORBIDDEN, ...EXTRA])]) {
    if (haystack.includes(needle)) hits.push(needle);
  }
  if (/\bk6\b/i.test(haystack)) hits.push("k6");
  if (/\breferees?\b/i.test(haystack)) hits.push("referees");
  if (/Lead QA Engineer/i.test(haystack)) hits.push("Lead QA Engineer");
  if (/Senior QA (Automation )?Engineer/i.test(haystack))
    hits.push("Senior QA Engineer");
  return [...new Set(hits)];
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const results = [];

  for (const route of ROUTES) {
    const response = await page.goto(BASE_URL + route, {
      waitUntil: "networkidle",
    });
    const status = response?.status() ?? 0;
    const bodyText = await page.locator("body").innerText();
    const html = await page.content();
    const bodyHits = findHits(bodyText);
    const htmlHits = findHits(html).filter((h) => !bodyHits.includes(h));
    // slug in URL/path is expected for playwright-ai-qa-framework
    const filteredHtml = htmlHits.filter((h) => {
      if (h === "playwright-ai-qa-framework" && route.includes(h)) return false;
      return true;
    });
    const filteredBody = bodyHits.filter((h) => {
      if (h === "playwright-ai-qa-framework" && route.includes(h)) {
        // only keep if visible as prose outside the path - body text shouldn't include URL path usually
        return bodyText.toLowerCase().includes("playwright-ai-qa-framework");
      }
      return true;
    });
    results.push({
      route,
      status,
      bodyHits: filteredBody,
      htmlOnlyHits: filteredHtml,
    });
  }

  await browser.close();
  const report = {
    measuredAt: new Date().toISOString(),
    baseUrl: BASE_URL,
    results,
    anyBodyHits: results.some((r) => r.bodyHits.length > 0),
  };
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify(report, null, 2));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
