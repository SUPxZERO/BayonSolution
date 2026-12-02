# Concept 01 — Precision Financial Infrastructure (`DESIGN.md`)

> **Concept Path:** `concepts/01-precision-infrastructure/`  
> **Benchmark DNA:** `stripe.com` + `mercury.com`  
> **Primary Audience:** Multi-branch Cambodian SME owners, retail/wholesale operators, and micro-lenders upgrading from brittle Excel sheets and chat screenshots.

---

## 1. Concept Thesis & What It Does

**Precision Financial Infrastructure** positions **BayonSolution** as institutional financial plumbing rather than generic SaaS software. Multi-branch operators in Phnom Penh, Siem Reap, and Battambang do not lose margin because they lack features; they lose margin at the seams between counters, currencies, and evening shift handovers. Concept 01 proves system reliability above the fold through live settlement routing, deterministic dual-currency math (`1 USD = 4,050 ៛`), append-only void enforcement, and transparent engineering deliverables.

### Core Capabilities Showcased
- **Multi-Branch Settlement Topology (`#hero`):** Live interactive SVG routing connecting three physical branches (`Phnom Penh HQ`, `Siem Reap`, `Battambang`) across three Cambodian payment rails (`Bakong KHQR`, `Cash USD / ៛`, `ABA / ACLEDA`) into a reconciled daily closeout (`$14,820.50` / `60,023,025 ៛`).
- **Operational Leakage Prevention (`#solutions`):** Side-by-side comparison toggle (`Bayon Control` vs. `Excel Chaos`) paired with expandable database constraint drawers (`Inspect Schema Rule`).
- **Live Dual-Currency Product Sandbox (`#previews`):** Interactive 3-module simulator (`POS Terminal`, `Loan Schedule`, `Daily Branch Ledger`) with live `Reconciliation Rail Breakdown` bar, `Simulate Manager Void Check` audit trail, and `4,050 ៛` rounding traces.
- **Predictable 4-Stage Rollout (`#process`):** Connected Step `01–04` Deliverable Rail exposing real engineering artifacts (`Excel Migration Map`, `Bilingual 80mm Template`, `Staging Test Checklist`, `On-Site Cutover Sign-Off`).
- **Offline & Support Resilience (`#why-us`):** Interactive `Test Fiber Outage & Recovery` drill (`Normal Sync` → `Router Offline` → `Auto-Reconciled`) alongside `< 15m Telegram Reply` and `Nightly Dual Snapshot` commitments.
- **Long-Term Ownership & Scoped Discovery (`#about`, `#contact`):** Ownership & Exit Guarantee Matrix (`Zero Per-Seat Fees`, `Full PostgreSQL/CSV Export`, `On-Site Phnom Penh Team`) and a 4-field consultation form with multi-select Scope Selector Chips (`POS`, `Loan/Pawn`, `Warehouse ERP`) that auto-calculate an estimated rollout window and prefill a Telegram brief.

---

## 2. Benchmark DNA & Style References

| Reference | Borrowed Structural & Visual Grammar | How Concept 01 Adapts It for Cambodia |
| :--- | :--- | :--- |
| **`stripe.com`** | Crisp `#FFFFFF` / `#F6F9FC` alternating bands, `#0A2540` deep navy typography and high-contrast resilience section, subtle architectural grid backdrop, and animated Bezier routing diagrams showing payment rail flow. | Replaces card-network rails with **Bakong KHQR**, **Cash USD / ៛ (`4,050 ៛`)**, and **ABA / ACLEDA** transfers across Phnom Penh, Siem Reap, and Battambang. |
| **`mercury.com`** | Calm institutional spacing, `#0055FF` precision cobalt highlights, floating telemetry guard overlays (`Anomaly & Void Guard`), and restrained `6px` / `12px` card geometry with `tabular-nums` monospaced totals. | Replaces US startup treasury balances with **blind cash drawer closeouts**, **manager PIN void gates**, and **reducing-balance loan schedules**. |

---

## 3. Target Buyer & B2B Advertising Psychology

### Buyer Profile
- **Decision Maker:** Owner-operator or finance lead running 2–10+ counters, a wholesale warehouse, or a pawn/microfinance desk in Cambodia.
- **Immediate Pain:** Silent cash drawer gaps, deleted POS lines before closing, mixed USD/Riel change rounding errors, missed loan maturity dates, and 3-day month-end Excel merges.

### Conversion Psychology Rules
1. **Outcome-First Headline:** *"Every branch closed, reconciled, and verified before you drive home."* speaks directly to the owner's 7:00 PM closing anxiety rather than listing software categories.
2. **Proof Before Pitch:** Visitors interact with live rail filtering right in `#hero` and test void blocking + `4,050 ៛` rounding in `#previews` without creating an account.
3. **Zero Fixed Public Pricing:** In compliance with `PRODUCT.md`, zero `$X/mo` or fixed package tags appear anywhere. `#contact` uses Scope Selector Chips to output an **Estimated Rollout Window** (`2-3 Weeks`, `3-5 Weeks`, `5-7 Weeks`) and emphasizes custom discovery + optional monthly support SLA.
4. **Exit & Ownership Trust:** Local owners fear vendor hostage traps. The Ownership & Exit Guarantee Matrix explicitly guarantees `Zero Per-Seat Fees` and `Full PostgreSQL/CSV Export`.

---

## 4. Complete Design Token System

### 4.1 Color Tokens (`tailwind.config.js` & `src.css`)

| Role | Tailwind Key | CSS Variable | Hex / Value | Usage |
| :--- | :--- | :--- | :--- | :--- |
| Primary Surface | `canvas` / `elevated` | `--bg-canvas` | `#FFFFFF` | Header, `#hero`, `#previews`, `#about`, elevated frames |
| Recessed Band | `recessed` | `--bg-recessed` | `#F6F9FC` | `#solutions`, `#process`, `#contact`, simulator toolbars |
| Dark Contrast Band | `navy` (`800`, `700`) | `--bg-dark` | `#0A2540` (`#103152`, `#1B436B`) | `#why-us` band, schema drawers, active segmented toggles |
| Primary Ink | `ink.primary` | `--ink-primary` | `#0A2540` | Headings, ledger totals, active labels |
| Secondary Ink | `ink.secondary` | `--ink-secondary` | `#425466` | Body paragraphs, table descriptions, nav links |
| Muted Ink | `ink.muted` | `--ink-muted` | `#697386` | Captions, metadata, timestamps (`>= 4.6:1` on `#FFFFFF`) |
| Inverse Ink | `ink.inverse` / `inverseMuted` | — | `#FFFFFF` / `#ADBDCC` | `#why-us` dark band text and muted copy |
| Primary Accent | `cobalt` (`hover`, `tint`) | `--accent-cobalt` | `#0055FF` (`#0044CC`, `#EBF3FF`) | Primary CTAs, KHQR routes, active tabs, hero grid tint |
| Positive / Matched | `positive` (`dot`, `tint`) | — | `#046C4E` (`#0E9F6E`, `#ECFDF5`) | Reconciled pills, Void Guard shield, Cash ៛ route |
| Warning / Due | `warning` (`dot`, `tint`) | — | `#B45309` (`#D97706`, `#FFFBEB`) | Due installments, Excel Chaos badges, Void audit pills |
| Risk / Error | `risk` (`tint`) | — | `#DC2626` (`#FEF2F2`) | Form validation errors, unlogged deletion risks |
| Hairline Border | `hairline` | `--border-hairline` | `#E3E8EE` | `1px` card borders, table dividers, section separators |

### 4.2 Typography & Numeric Alignment
- **Display Font (`font-display`):** `Manrope` — weights `300` (hero architectural light contrast), `600` (section `H2`/`H3` headings), `700` (brand wordmark and primary USD KPI totals).
- **Body / UI Font (`font-sans`):** `DM Sans` — weights `400` and `500`, `16px` base size, `1.6` line-height, max prose width `52ch`–`60ch`.
- **Technical / Financial Font (`font-mono`):** `IBM Plex Mono` — weights `400` and `500`, always paired with `tabular-nums` on USD amounts, KHR `4,050 ៛` conversions, invoice IDs, and schema constraints.

### 4.3 Spacing, Breakpoints & Container Rhythm
- **Container Max Width:** `max-w-6xl` (`1152px`) with responsive horizontal padding `px-4 sm:px-6 lg:px-8`.
- **Section Vertical Cadence:** `py-16 sm:py-20 lg:py-24` with `scroll-margin-top: 84px` for sticky navbar anchor precision.
- **Responsive Breakpoint Contract (`320px` to `1440px`):**
  - `320px–639px` (Mobile): Header collapses to logo + hamburger toggle (`#mobile-nav-toggle`), moving the `1 USD = 4,050 ៛` ledger pill inside `#mobile-nav-drawer`; `#hero` stacks Branches → directional indicator → Payment Rails → Consolidated Closeout cleanly without horizontal scroll.
  - `640px–1023px` (`sm`/`md` Tablet): Header reveals inline `1 USD = 4,050 ៛` badge; `#hero` SVG connector overlay (`#hero-routing-svg`) activates with `vector-effect="non-scaling-stroke"`; `#process` rail displays a `2×2` grid.
  - `1024px+` (`lg`/`xl` Desktop): Header shows 4 single-line links + rate pill + `Book System Audit` CTA; `#hero` locks into its `5/7` Settlement Topology Stage (`lg:col-span-5` / `lg:col-span-7`); `#process` engages the horizontal connected deliverable line (`#process-rail-progress`).
- **Touch Target Floor:** All interactive buttons, nav drawer links, inputs, and selects enforce `min-h-[44px]` (or `min-h-[34px]`–`40px` inside compact segmented controls).

---

## 5. Shape, Border & Shadow Geometry

- **Controls & Buttons (`borderRadius.control`):** `6px` (`rounded-[6px]`) across `.btn-primary`, `.btn-secondary`, `.input-field`, tab triggers, and scope chips — strictly avoiding oversized `24px+` pills on primary actions.
- **Product Frames & Cards (`borderRadius.frame`):** `12px` (`rounded-[12px]`) for the hero topology stage, `#solutions` unified ledger table, `#previews` simulator shell, `#process` deliverable panel, and `#contact` form container. Inner sub-panels step down cleanly to `8px` or `10px`.
- **Status Indicators (`status-pill`):** `9999px` (`rounded-full`) reserved exclusively for compact read-only status badges (`Matched`, `PIN Verified`, `1 USD = 4,050 ៛`, `Zero Per-Seat Fees`).
- **Hairline Separation Discipline:** Elevated containers rely on crisp `1px solid #E3E8EE` borders (`border-hairline`) rather than heavy background color shifts. On `#0A2540` dark sections, inner dividers use `border-white/15` or `1px` grid gaps (`gap-px bg-white/15`).
- **Chromatic Navy Shadows (`boxShadow`):**
  - `shadow-frame`: `0 12px 28px -8px rgba(10, 37, 64, 0.12), 0 2px 6px rgba(10, 37, 64, 0.05)`
  - `shadow-card`: `0 4px 12px -2px rgba(10, 37, 64, 0.06), 0 1px 3px rgba(10, 37, 64, 0.04)`
  - Zero pure-black `rgba(0, 0, 0, ...)` drop shadows.

---

## 6. Visual Focus Points & Eye-Tracking Hierarchy

1. **Primary Entry (`#hero` Left):** The `H1` weight contrast (`font-light` -> `font-semibold` on *"closed, reconciled, and verified"*) anchors upper-left eye fixation before leading straight to the `#0055FF` primary CTA (`Book System Walkthrough`).
2. **Secondary Anchor (`#hero` Right):** Eye tracking sweeps horizontally across the 5/7 Settlement Topology Stage from left (`3 Branches`) through glowing `#0055FF` / `#0E9F6E` Bezier routes into the `$14,820.50` / `60,023,025 ៛` Consolidated Closeout card, ending at the overlapping **Anomaly & Void Guard** floating card.
3. **Mid-Page Verification (`#solutions` → `#previews`):** Recessed `#F6F9FC` frames the comparison table, pulling attention back onto the bright `#FFFFFF` elevated simulator frame in `#previews`, where the proportional **Reconciliation Rail Breakdown Bar** sits immediately under the toolbar.
4. **Trust & Conversion Contrast (`#why-us` → `#contact`):** The deep `#0A2540` band creates an intentional visual pause for resilience telemetry before returning to light surfaces for ownership guarantees and scoped Telegram lead capture.

---

## 7. Mermaid Layout Silhouette & Interactive State Flow Diagrams

### 7.1 Page Band & Grid Silhouette

```mermaid
flowchart TD
    NAV["Sticky Header (4 Links + 4,050 KHR Pill + 6px Audit CTA)"] --> HERO["#hero: Hairline Grid + 5/7 Settlement Topology Stage"]
    HERO --> SOL["#solutions (#F6F9FC): Chaos vs Control Toggle + Schema Drawers"]
    SOL --> PREV["#previews (#FFFFFF): 3-Module Simulator + Rail Breakdown Bar"]
    PREV --> PROC["#process (#F6F9FC): Connected Step 01-04 Deliverable Rail"]
    PROC --> WHY["#why-us (#0A2540 Navy): Fiber Outage Drill + SLA Command Strip"]
    WHY --> ABOUT["#about (#FFFFFF): Phnom Penh Team + Ownership Exit Matrix"]
    ABOUT --> CONT["#contact (#F6F9FC): Scope Chips + 4-Field Form + Telegram Brief"]
    CONT --> FOOT["Footer (pb-24 Switcher Clearance + BayonSolution Metadata)"]
```

### 7.2 Interactive State Flows (`app.js`)

```mermaid
flowchart LR
    subgraph HeroFilter["Hero Rail Filter State"]
        R_ALL["All Rails ($14,820.50)"] --> R_KHQR["KHQR Only ($6,940.00)"]
        R_KHQR --> R_CASH["Cash KHR ($5,130.50)"]
        R_CASH --> R_ALL
    end

    subgraph SimEngine["Simulator & Ledger State"]
        SIM_POS["Simulate POS Sale (4,050 KHR Trace)"] --> LEDGER_UPD["Prepend Ledger Row + Update Rail Bar"]
        SIM_LOAN["Simulate Loan Repayment"] --> LEDGER_UPD
        SIM_VOID["Simulate Manager Void Check"] --> VOID_ROW["Log PIN-Verified Audit Row (Zero Delete)"]
        VOID_ROW --> LEDGER_UPD
    end

    subgraph OutageDrill["Fiber Outage & Recovery Drill"]
        ST_NORM["1. Normal Sync (0 Queued)"] --> ST_OFF["2. Router Offline (3 Buffered Locally)"]
        ST_OFF --> ST_REC["3. Auto-Reconciled (SHA-256 Match, 0 Drift)"]
    end
```

### 7.3 Interactive DOM Contracts & Mathematical Invariants

| Module | Trigger / Control | State & Mathematical Invariant |
| :--- | :--- | :--- |
| **Hero Rail Filter** | `[data-hero-rail]` (`all`, `khqr`, `cash`) | `All Rails = $14,820.50 (60,023,025 ៛)`; `KHQR Only = $6,940.00 (28,107,000 ៛)`; `Cash ៛ = $5,130.50 (20,778,525 ៛)`. Branch totals (`pp + sr + btb`) sum identically to the Consolidated Closeout card (`#hero-closeout-usd`). |
| **Dual-Currency Rounding** | `roundKhr100()` / `buildRoundingTrace()` | Multiplies USD amount by `KHR_RATE` (`4050` from `BAYON_CONFIG`), rounds to the nearest `100 ៛` bank-note increment, and appends the full arithmetic trace (`$X × 4,050 = raw ៛ → 100៛ step: rounded ៛`) onto every newly simulated ledger row. |
| **Manager Void Guard** | `#sim-void-btn` | Blocks unauthenticated cashier deletion, logs a `VOID-CHK-XXX` entry with `status: "PIN Verified"` and `isAuditOnly: true`, and leaves historical sales rows untouched (append-only). |
| **Rail Breakdown Bar** | `#sim-rail-bar-khqr`, `-cash`, `-aba` | Computes live percentages (`khqrPct + cashPct + abaPct === 100%`) across the active branch's collections and updates smoothly whenever a branch switches or a transaction posts. |
| **Scope & Rollout Form** | `[data-scope-chip]` (`POS`, `Loan/Pawn`, `Warehouse ERP`) | Maps `0 / 1 / 2 / 3` selected chips to `Scoped in Discovery` / `2-3 Weeks` / `3-5 Weeks` / `5-7 Weeks`, injects selected scope tags into `#consult-summary-box`, and encodes the prefilled brief onto `#consult-prefilled-telegram`. |

---

## 8. Section-by-Section (`01–07`) & Motion / Accessibility Mechanics

| Section ID | Surface | Key Interactive / Structural Elements | Accessibility & Responsive Notes |
| :--- | :--- | :--- | :--- |
| **Header** | `#FFFFFF/95` | 4 links (`Architecture`, `Live Ledger`, `Rollout`, `Team`), `1 USD = 4,050 ៛` mono pill, `6px` `Book System Audit` CTA. | Mobile drawer (`#mobile-nav-drawer`) supports `320px–390px` viewports, `Escape` close, and auto-collapse at `lg` (`>= 1024px`). |
| **`01 · #hero`** | `.hero-arch-grid` | 5/7 split, `All Rails` / `KHQR Only` / `Cash ៛` pills, animated SVG routes (`#hero-routing-svg`), overlapping `Anomaly & Void Guard`. | SVG uses `aria-hidden="true"` and `vector-effect="non-scaling-stroke"`; `@media (prefers-reduced-motion: reduce)` stops `.hero-route-active` dash flow. |
| **`02 · #solutions`** | `#F6F9FC` | `Bayon Control` vs. `Excel Chaos` mode toggle; measurable outcomes (`Zero Blind Drawer Gaps`, `Zero Missed Maturity Dates`, `10-Second Branch P&L`); 3 expandable `Inspect Schema Rule` drawers. | `aria-pressed` on mode buttons; `aria-expanded` + `aria-controls` + `hidden` on schema code drawers. |
| **`03 · #previews`** | `#FFFFFF` | 3-tab simulator (`POS Terminal`, `Loan Schedule`, `Daily Branch Ledger`), branch & currency switchers, `Reconciliation Rail Breakdown` bar, `Simulate Manager Void Check`, `4,050 ៛` rounding traces. | Full keyboard tablist (`ArrowLeft`, `ArrowRight`, `Home`, `End`); `aria-live="polite"` banner; `.ledger-row-new` animation falls back to static tint under reduced motion. |
| **`04 · #process`** | `#F6F9FC` | Connected Step `01–04` Deliverable Rail (`Excel Migration Map`, `Bilingual 80mm Template`, `Staging Test Checklist`, `On-Site Cutover Sign-Off`). | `role="tablist"` with keyboard arrow navigation and `aria-live="polite"` deliverable inspection panel. |
| **`05 · #why-us`** | `#0A2540` | Interactive `Test Fiber Outage & Recovery` toggle (`Normal Sync` → `Router Offline` → `Auto-Reconciled`), `< 15m Telegram Reply`, `Nightly Dual Snapshot`, 4 hairline cards. | High-contrast white (`#FFFFFF`) and `#ADBDCC` text on `#0A2540` / `#103152`; `aria-live="polite"` status readout. |
| **`06 · #about`** | `#FFFFFF` | Phnom Penh team story, hybrid custom + optional SLA scope box, 3-column `Ownership & Exit Guarantee Matrix`. | Responsive `md:grid-cols-3` stack with clean hairline dividers and zero per-seat pricing traps. |
| **`07 · #contact`** | `#F6F9FC` | Selectable Scope Selector Chips (`POS`, `Loan/Pawn`, `Warehouse ERP`) + live Rollout Window badge, 4-field validation form, prefilled Telegram confirmation. | Inline `role="alert"` validation errors, `aria-invalid` focus recovery, and `pb-24` footer clearance for `concept-switcher.js`. |

### Motion & Reduced-Motion Guardrails
- **`routeFlow` SVG Pulse (`.hero-route-active`):** `1.4s linear infinite` `stroke-dashoffset` flow along active branch-to-HQ Bezier paths; completely disabled under `@media (prefers-reduced-motion: reduce)` with solid strokes preserved.
- **`ledgerRowEnter` Highlight (`.ledger-row-new`):** `1.4s cubic-bezier(0.22, 1, 0.36, 1)` entry fade from `#EBF3FF` → `#ECFDF5` → transparent; falls back to static `#ECFDF5` highlight when reduced motion is preferred.
- **Zero Scroll-Hijacking:** Smooth anchor scrolling (`scroll-behavior: smooth`) reverts to `auto` under `prefers-reduced-motion: reduce`.
- **Keyboard & Focus Discipline:** Visible `2px solid #0055FF` `:focus-visible` outlines (`outline-offset: 2px`), skip-to-content link (`#main-content`), and strict `copy-lint.mjs` compliance (`0 FAIL`, `0 WARN`).

### Build & Verification Pipeline
- **Tailwind Content Resolution:** `tailwind.config.js` resolves `index.html` and `app.js` via `path.join(__dirname, ...)` so builds succeed from either the repository root or the concept folder.
- **Compiled Stylesheet (`styles.css`):** Built directly via Tailwind v3 CLI (`npx tailwindcss -c concepts/01-precision-infrastructure/tailwind.config.js -i concepts/01-precision-infrastructure/src.css -o concepts/01-precision-infrastructure/styles.css --minify`).
- **Automated Gate Checks:**
  - `node --check concepts/01-precision-infrastructure/app.js` validates zero syntax errors across all 8 interactive initializers.
  - `node .agents/skills/design-taste-frontend/scripts/copy-lint.mjs concepts/01-precision-infrastructure/index.html` verifies `0 FAIL` and `0 WARN` across headings, prose, and `[data-ui="true"]` stages.
- **Shared Runtime Integration:** Reads `window.BAYON_CONFIG` from `../../shared/bayon-config.js` for Telegram URL (`https://t.me/BayonSolution`), phone (`+855 12 888 999`), office location, and `khrRate` (`4050`), while keeping `pb-24` bottom clearance for `../../shared/concept-switcher.js`.

