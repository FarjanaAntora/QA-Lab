/**
 * Grep rendered HTML under .next for forbidden + extra audit strings.
 * Writes test-results/audit-grep-built.json
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const NEXT = path.join(root, ".next");
const OUT = path.join(root, "test-results", "audit-grep-built.json");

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

const REGEX = [
  { id: "k6-word", re: /\bk6\b/i },
  { id: "referees", re: /\breferees?\b/i },
  { id: "Lead QA Engineer", re: /Lead QA Engineer/i },
  { id: "Senior QA Engineer", re: /Senior QA (Automation )?Engineer/i },
];

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "cache" || entry.name === "node_modules") continue;
      walk(full, acc);
    } else if (/\.(html|rsc|js|json|txt|md)$/i.test(entry.name)) {
      acc.push(full);
    }
  }
  return acc;
}

function main() {
  const files = walk(NEXT);
  const hits = [];

  for (const file of files) {
    let text;
    try {
      text = fs.readFileSync(file, "utf8");
    } catch {
      continue;
    }
    const rel = path.relative(root, file);
    for (const needle of [...new Set([...FORBIDDEN, ...EXTRA])]) {
      if (text.includes(needle)) {
        // Skip URL-path slug occurrences for playwright-ai-qa-framework when only in paths
        if (
          needle === "playwright-ai-qa-framework" &&
          !/\bplaywright-ai-qa-framework\b/.test(
            text.replaceAll("/projects/playwright-ai-qa-framework", ""),
          )
        ) {
          // still count if body copy remains after stripping path; path-only noted separately
          const pathOnly = text.includes("/projects/playwright-ai-qa-framework");
          hits.push({
            needle,
            file: rel,
            note: pathOnly ? "may be URL slug only" : undefined,
          });
          continue;
        }
        hits.push({ needle, file: rel });
      }
    }
    // Burp alone (avoid double-count Burp Suite already)
    if (/\bBurp\b/.test(text) && !hits.some((h) => h.file === rel && h.needle === "Burp")) {
      hits.push({ needle: "Burp", file: rel });
    }
    for (const { id, re } of REGEX) {
      if (re.test(text)) hits.push({ needle: id, file: rel });
    }
  }

  // Deduplicate identical needle+file
  const seen = new Set();
  const unique = [];
  for (const hit of hits) {
    const key = `${hit.needle}::${hit.file}`;
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(hit);
  }

  const byNeedle = {};
  for (const hit of unique) {
    byNeedle[hit.needle] ??= [];
    byNeedle[hit.needle].push(hit.file);
  }

  const report = {
    measuredAt: new Date().toISOString(),
    filesScanned: files.length,
    hitCount: unique.length,
    byNeedle,
    hits: unique,
  };
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(report, null, 2) + "\n");
  console.log(
    JSON.stringify(
      {
        filesScanned: report.filesScanned,
        hitCount: report.hitCount,
        needles: Object.keys(byNeedle),
        out: OUT,
      },
      null,
      2,
    ),
  );
}

main();
