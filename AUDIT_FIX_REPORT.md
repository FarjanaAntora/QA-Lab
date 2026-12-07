# AUDIT_FIX_REPORT

**Branch:** `motion` (not pushed; left for review)  
**Measured locally:** 2026-12-07 (UTC)

---

## 1. Lint, typecheck, build, Playwright (CI green locally)

| Check | Result |
| --- | --- |
| `npm run lint` | Pass |
| `npm run typecheck` | Pass |
| `npm run build` | Pass |
| `npx playwright test` | **98 passed**, 17 skipped, **0 failed** |

**Skipped (expected):** 13 portrait suite (`describe.skip` while ME portrait is temporarily hidden), 3 production smokes (no `PROD_URL`), 1 PDF forbidden check (`pdftotext` unavailable).

**Local CI-equivalent verdict:** green.

**Note on remote Actions:** latest recorded workflow on `motion` in `engineering-metrics.json` is still [run 47648131746](https://github.com/FarjanaAntora/QA-Lab/actions/runs/47648131746) (2026-12-06, `failure`). This audit did **not** push, so GitHub CI was not re-run. Positive forbidden-string tests were aligned to the **final CV** (four GHIT groups; Quantanite “Team management (team of 80)”; Echologyx “SOP”) so the suite is green against current content.

---

## 2. Forbidden / hype-string grep (rendered site + build)

**Method:** Playwright `body.innerText` + HTML on `/`, `/cv`, and all case-study routes; scan of `.next` artifacts for corroboration.

### Step 1 forbidden list (`tests/forbidden-strings.spec.ts`)

| Needle | Rendered body | Notes |
| --- | --- | --- |
| All Step 1 forbidden literals / regexes | **None** | Suite route checks passed |
| `playwright-ai-qa-framework` | Not in body copy | Appears only as **URL slug / href** in HTML (`/projects/playwright-ai-qa-framework`) |

### Extra audit strings

| Needle | Status |
| --- | --- |
| `open-source` | Absent (content + rendered body) |
| `Zero assumptions` | Absent |
| `one of the few` | Absent (also guarded in CV smoke) |
| `Production-grade` | Absent |
| `zero tolerance` | Absent |
| `without production incidents` | Absent |
| `Playwright automation baseline` | Absent |
| `100M` | Absent from site content; only appeared inside a **Next.js vendor** chunk under `.next/dev`, not portfolio copy |
| `completely` | **Present** in How I Think → Login form → **PERFORMANCE** lens: “Does the system degrade gracefully or fail completely?” (`components/sections/HowIThink.tsx`). Not on the default lens; not a Step 1 forbidden string |

Artifacts: `test-results/audit-grep-rendered.json`, `test-results/audit-grep-built.json`.

---

## 3. Themes × viewports (layout)

**Matrix:** themes `dark` / `bottle-green` / `light` / `aurora` × widths `320`, `360`, `390`, `768`, `1024`, `1440`.

| Check | Result |
| --- | --- |
| Flow-box mid-word wrap | **None** (all 24 combos; also covered by `flow-boxes.spec.ts`) |
| Horizontal scroll | **None** |
| Toolbox grid overlap | **None** |
| Hero intact | **Yes** |
| Nav intact | **Yes** — desktop Primary nav; ≤390px hamburger → Mobile nav with ME |

Artifact: `test-results/audit-layout-pass.json` (`ok: true`).

---

## 4. Keyboard-only + reduced-motion

### Keyboard

| Control | Result |
| --- | --- |
| Theme radiogroup arrow keys | Pass (`theme.spec.ts`; audit path also changes theme) |
| Nav → ME (Enter) | Pass; `#me` in view |
| How I Think BOUNDARY tab (Enter) | Pass; `aria-selected=true` |
| Lab Experiment 01 (type + SUBMIT) | Pass; “XSS attempt detected” |
| Hidden / “DO NOT CLICK” (Enter) | Pass; status card visible; `[ DO NOT CLICK ]` present |

### Reduced motion (`prefers-reduced-motion: reduce`)

| Surface | Result |
| --- | --- |
| Rope cat | `data-reduced="true"` |
| Friends walk | `data-reduced="true"` |
| Matrix (home) | Not mounted on home |
| Matrix (`/cv`) | Visible, `aria-hidden="true"`; rain held still under reduce (`motion.spec.ts`) |
| Glitch line | Visible on hover; `animation-name: none` under reduce |

---

## 5. Engineering metrics (Lighthouse + axe) with dates

**Source of truth written:** `content/engineering-metrics.json`  
**Measured at:** `2026-12-07T11:10:23.358Z`  
**Pages:** `/`, `/projects/healthscan-test-plan`, `/cv`  
**Site rebuild after write:** yes (`npm run build`) so the Engineering section can show these values.

### Playwright (listed)

- Listed: **115**
- CI-runnable (script heuristic: listed − 3 prod smokes): **112**
- Actual local run this audit: **98 passed / 17 skipped / 0 failed** (portrait + PDF + prod skips)

### axe-core

- Scans: **9** (3 pages × dark / bottle-green / light)
- Total findings: **6** (max **2** per page/theme)
- IDs: `label-content-name-mismatch`, `scrollable-region-focusable`
- Statement (shown in Engineering): *axe-core: 2 violations on home across 3 themes (label-content-name-mismatch, scrollable-region-focusable); 0 on the case-study and CV pages tested. Automated checks only - not a WCAG conformance claim.* Measured **2026-12-07**.

### Lighthouse (minima across mobile + desktop)

| Metric | Min |
| --- | --- |
| Performance | **63** (home desktop) |
| Accessibility | **100** |
| Best practices | **100** |
| SEO | **100** |
| FCP | **908 ms** |

Per-run scores are in `content/engineering-metrics.json` → `lighthouse.runs`.

---

## 6. Left out (Part B) vs still open (Part C)

### Left out because Part B did not support inventing / naming it

- Exact Memorial Houston Jira totals (Part B: approximate only; “exact Jira counts pending”)
- Named international standards or a Hppy compliance **module count**
- ERP **module names** (explicitly forbidden for Echologyx / Echotex)
- The **client name** that showcased the training manual (describe as “a client” only)
- **FamilySearch** / **Nespresso** (privacy)
- Phone number and referees / “references available”
- Claiming a public **`playwright-ai-qa-framework`** / “open-source” repo (slug remains a path only)
- Rolling Memorial Houston defects into **2,000+**
- Tools without hands-on: k6, OWASP ZAP, Burp Suite, Semgrep, Cypress, Jenkins, Docker

### Still on Part C / checklist debt

| Item | Status |
| --- | --- |
| **Step 6** `/projects/erp-qa` alias | **NOT DONE** — route **404**; live slug is `/projects/enterprise-erp-qa` (prev/next chain uses that) |
| **Step 15b** THE TESTER portrait | **PARTIAL** — intentionally **hidden** for now; content uses full width; portrait Playwright suite skipped |
| **Step CV-1** six GHIT headings + “Managed and trained…” + “SOPs” | **Deferred conflict** — final CV (source of truth) uses **four** groups, “Team management (team of 80)”, and “SOP”; tests now match final CV |
| **PDF** `public/cv-antora.pdf` | Not re-scanned (`pdftotext` missing); user-exported PDF may still lag site copy |
| **Remote CI on `motion`** | Last GitHub run failed (2026-12-06); **not re-run** (no push per instructions) |
| **axe home violations** | Still **2** IDs on home (recorded, not claimed fixed) |
| **Hppy URL slug** | Still `healthscan-test-plan` (redirects from `/projects/hppy` and `/hppy-ai` exist; name “HealthScan” removed from copy) |
| **Portrait restore** | Waiting on owner decision to unhide `PortraitCard` |

---

## Branch state

- Working tree on **`motion`** includes this report, updated `engineering-metrics.json`, layout/grep audit scripts under `scripts/`, ME portrait hide, and forbidden-string positive-test alignment to the final CV.
- **Not committed / not pushed** unless you ask.
- Ready for your review on the local branch.
