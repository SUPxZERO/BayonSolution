# BayonSolution (v2)

**6 Interactive B2B Consultation-First Website Concepts & Design Token Systems — POS, Pawn/Micro-Loan Management & Custom ERP for Growing Cambodian SMEs**

BayonSolution is a Phnom Penh B2B custom software studio (Toul Tom Poung, Chamkarmon) building multi-branch Point of Sale (POS), collateralized Pawn & Micro-Loan ledgers, and custom back-office ERP systems for Cambodian operators outgrowing fragile spreadsheets, paper tickets, and unverified chat screenshots.

This repository houses **six distinct, production-built HTML + Tailwind CSS + vanilla JavaScript landing page concepts** alongside an executive **Showcase Gallery & Comparison Studio** (`./index.html`) and a full **[Master Design System & Concept Encyclopedia](./docs/CONCEPTS_OVERVIEW.md)**. Every concept enforces the same strict 7-section consultation-first B2B conversion funnel, dual-currency (`USD $` / `KHR ៛` at `1 USD = 4,050 ៛`) workflows, and live interactive Section 3 software simulators—expressed through six completely independent visual silhouettes, navigation patterns, and token architectures.

> **Design Documentation:** Read [`./docs/CONCEPTS_OVERVIEW.md`](./docs/CONCEPTS_OVERVIEW.md) for the cross-concept token matrix, silhouette taxonomy, and benchmark lineage, or open each concept's standalone `DESIGN.md` linked in the matrix and sections below.

![BayonSolution Showcase Gallery v2](./docs/screenshots/gallery.png)

---

## Quick Start

Requires **Node.js 18+** and **npm**. Every page runs as zero-framework static HTML, compiled Tailwind CSS (`v3.4.19`), and dependency-free browser JavaScript.

```bash
# 1. Install Tailwind CSS & local dev dependencies
npm install

# 2. Compile & minify styles.css for the root gallery, 6 concepts, and 5 Concept 02 variations (12 targets)
npm run build:css

# 3. Start the zero-dependency static server at http://localhost:4173/
npm run serve
```

- **Showcase Gallery & Comparison Studio:** `http://localhost:4173/` (custom port supported via `node scripts/serve.mjs --port 4180`; serves `.md` files with `text/markdown; charset=utf-8` for the in-browser Design Spec Reader modal).
- **Clean Presentation Mode (`?clean=1`):** Append `?clean=1` to any URL (for example, `http://localhost:4173/concepts/01-precision-infrastructure/?clean=1`) to suppress the floating `shared/concept-switcher.js` navigation bar during client walkthroughs, A4 print exports, or screenshot capture.

---

## v2 Showcase Gallery Upgrades (`./index.html`)

The root **Comparison Studio** (`./index.html` + `./app.js`) serves as an interactive decision hub rather than a static directory:

- **6-Column True-DNA Interactive Silhouette Strip (`#top`):** Above-the-fold interactive strip rendering each concept's authentic v2 surface, corner geometry, and visual silhouette—click any tile to focus and inspect its DNA summary.
- **2-Click "Which Concept Fits My Business?" Matcher (`#matcher`):** Pair business vertical (`Retail / Mini-Mart`, `Pawn / Micro-Loan`, `Multi-Branch / Wholesale`) and operational priority (`Counter Speed & Offline`, `Stop Cash Leakage`, `Owner Control & Audit`) to receive a primary + secondary concept recommendation with direct launch, preview, and spec links.
- **Quick Preview Modal with `←` / `→` Cycling (`#preview-modal`):** Inspect any concept live in an isolated modal viewport and cycle through Concepts `01`–`06` via `←` / `→` arrow keys (with `Esc` dismissal and focus return).
- **In-Browser Design Spec Reader Modal (`#spec-modal`):** Fetches and safely renders [`./docs/CONCEPTS_OVERVIEW.md`](./docs/CONCEPTS_OVERVIEW.md) and every `./concepts/0X-.../DESIGN.md` directly inside the gallery UI.

---

## Core B2B Sales Architecture

All six concepts enforce an identical **7-section top-to-bottom DOM and psychological conversion sequence**. Visitors move from immediate operational recognition and above-the-fold proof to hands-on workflow verification before reaching a low-friction consultation handoff.

### 7-Section Psychological Conversion Funnel

| Order | Section & DOM Anchor | Buyer Question Answered | Concrete Proof & Conversion Mechanics |
| :--- | :--- | :--- | :--- |
| **01** | **Hero** (`#hero`) | *"Do they build the exact system my branches run on?"* | Specific v2 advertising `H1` hook, distinct visual silhouette, above-the-fold interactive widget, and immediate consultation + `@BayonSolution` Telegram CTAs. |
| **02** | **Solutions** (`#solutions`) | *"Will this stop our daily cash, stock, and loan leaks?"* | Interactive pain-to-control proof across multi-branch POS & stock sync, collateral/interest loan schedules, PIN void rules, and custom ERP approval workflows. |
| **03** | **Live Interactive Simulator** (`#previews`) | *"How does the software actually handle our numbers?"* | Ungated, stateful HTML/JS simulator computing real `USD $` / `KHR ៛` transactions, KHQR/cash splits, loan amortization, or audit logs in `tabular-nums`. |
| **04** | **4-Step Process** (`#process`) | *"How do we migrate off Excel or paper without halting sales?"* | Interactive rollout gates & deliverables: `01 Requirement & Counter Audit` -> `02 Workflow & Ledger Design` -> `03 Build, Migrate & Stress-Test` -> `04 Staff Training & Launch`. |
| **05** | **Risk Reversal** (`#why-us`) | *"What happens if shop Wi-Fi drops or staff make mistakes?"* | Interactive offline queue failover drills, automated cloud + local NAS backup verification, PIN-gated void/discount audit trails, and Phnom Penh on-site/Telegram SLA support. |
| **06** | **About Us** (`#about`) | *"Are we dealing with accountable local engineers?"* | Direct partnership with Phnom Penh systems engineers in Toul Tom Poung, Chamkarmon—zero offshored ticket runaround, full data export rights, and zero rigid SaaS lock-in. |
| **07** | **Lead Capture** (`#contact`) | *"How fast can we scope our branches and rules?"* | 4-field consultation request form (Business Name, Type/Branches, Primary Workflow Pain, Telegram/Phone) generating an instant prefilled `@BayonSolution` brief + direct phone link. |

### Cambodia Localization & Commercial Guardrails

- **Simultaneous Dual-Currency Ledger (`USD $` / `KHR ៛`):** Native handling at `1 USD = 4,050 ៛` (configurable daily rate in [`./shared/bayon-config.js`](./shared/bayon-config.js)), mixed-tender counter checkout (accept USD bills + Khmer Riel notes on one ticket, calculate exact Riel change with `100 ៛` banknote rounding), and dual-currency reporting.
- **Local Payment & Anti-Leakage Workflows:** Bakong KHQR settlement verification, ABA / ACLEDA / Wing bank transfer matching, blind cash-drawer shift closeouts, 4-digit manager-PIN (`4050` in demos) void/discount overrides, collateral photo tracking, and automated `19:00` daily owner summaries pushed to Telegram.
- **Hybrid Consultation-First Commercial Model (Zero Public Price Tags):** Scoped one-time discovery, Excel/paper migration, and custom build fee paired with an optional monthly maintenance, backup, and local SLA retainer. Fixed SaaS tier tables (`$X/mo` or per-cashier seat pricing) are **never** displayed publicly.

### Non-Negotiable Frontend Craft Rules

- **Strict Anti-Slop Discipline:** Zero purple/violet gradients, zero glowing neon hero halos, zero generic icon-box filler grids, and zero stock SaaS clichés.
- **WCAG AA Contrast & Tabular Financial Typography:** Every currency total, KHR conversion, SKU counter, interest rate, and installment row enforces `font-variant-numeric: tabular-nums` with `>= 4.5:1` accessible contrast, `prefers-reduced-motion` safety, and zero horizontal overflow across `320px`, `390px`, `768px`, and `1440px` viewports.

---

## The 6 Design Concepts & Token Systems (v2)

> Cross-reference: [`./docs/CONCEPTS_OVERVIEW.md`](./docs/CONCEPTS_OVERVIEW.md) documents the complete v2 token matrix, WCAG AA contrast hardening, and keyboard/ARIA parity across all six concepts.

### Executive Comparison Matrix

| # | Concept & Live Page | Design Spec | Benchmark DNA | v2 Hero Silhouette & Above-the-Fold Hook | Canvas / Accent / Font Stack | Section 3 Simulator (`#previews`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **01** | [Precision Financial Infrastructure](./concepts/01-precision-infrastructure/index.html) | [`DESIGN.md`](./concepts/01-precision-infrastructure/DESIGN.md) | `Stripe` + `Mercury` | **5/7 Settlement Topology Stage:** Animated SVG branch-to-HQ routing + Rail Filter Pills (`All Rails`, `KHQR Only`, `Cash ៛`) + Anomaly Guard card | `#FFFFFF` / `#F6F9FC` · Cobalt `#0055FF` · `Manrope` / `DM Sans` / `IBM Plex Mono` | 3-module switcher (`POS Terminal`, `Loan Schedule`, `Daily Branch Ledger`), Rail Breakdown bar, `Simulate Manager Void Check` & `4,050 ៛` rounding traces |
| **02** | [Shop-Floor Operational Command](./concepts/02-shop-floor-command/index.html) | [`DESIGN.md`](./concepts/02-shop-floor-command/DESIGN.md) | `Square` + `Toast` + `Shopify POS` | **Matte-Black Counter Hardware Rig (`#161514`):** Serrated 80mm thermal receipt slot + 1-tap Quick-Ring keys + Bakong KHQR pulse | `#FFFFFF` / `#F7F5F2` · Electric `#006AFF` / `#0052CC` · `Outfit` / `Work Sans` / `JetBrains Mono` | 8-SKU Touch-POS register with **4-digit PIN (`4050`) discount guard**, Hardware Readiness Bar, mixed `USD + KHR` / `KHQR` tender, and Wi-Fi Drop offline queue |
| **03** | [Cashflow & Leakage Control](./concepts/03-cashflow-control/index.html) | [`DESIGN.md`](./concepts/03-cashflow-control/DESIGN.md) | `Ramp` + `Wise Business` | **5/7 Asymmetric ROI Exposure Stage:** `Uncontrolled (Excel + Chat)` vs. `Controlled (Bayon System)` toggle + `1/3/6+` branches + Wise tender split bar | `#FFFFFF` / `#F4F2EF` · Citron `#E4F222` · `Archivo` / `Instrument Sans` / `IBM Plex Mono` | 10-Second Daily Profit & Recovery Simulator defaulting to unprotected `0 of 4` risk, stacked recovery bar, expandable `19:00 Telegram Digest`, and profile form export |
| **04** | [Anti-Bloat Ownership Manifesto](./concepts/04-ownership-manifesto/index.html) | [`DESIGN.md`](./concepts/04-ownership-manifesto/DESIGN.md) | `Once Campfire` + `Basecamp` | **Centered Broadsheet (`760px`):** Editorial masthead, `Newsreader` manifesto letter + 3-tab *"Redline the SaaS Trap"* card with vermilion strikethroughs | `#FAF7F2` / `#F2EDE4` · Vermilion `#D9381E` · `Newsreader` / `Public Sans` / `JetBrains Mono` | 4 custom business-rule switches stamping `ENFORCED` / `UNPROTECTED` onto a **3-Tab Paper Rule Binder** (`Loan Card`, `Counter Receipt`, `Custody & Void Slip`) |
| **05** | [Dark Precision Telemetry](./concepts/05-dark-telemetry/index.html) | [`DESIGN.md`](./concepts/05-dark-telemetry/DESIGN.md) | `Linear` + `Midday Dark` | **Command Header + Layered Perspective Dark ERP Console:** Live Phnom Penh 4-node stream (`Pause/Live`, `Void PIN`, `Offline Sync`) + **`Ctrl+K` / `/` Command Palette** | `#090A0C` / `#101216` · Sky Cyan `#38BDF8` · `Sora` / `IBM Plex Sans` / `JetBrains Mono` | Keyboard & tab-driven ERP Inspector (`J`/`K`, `↑`/`↓`, live ID/branch/PIN search filter, `+ Simulate New POS Sale`, `Dual $ + ៛` / `USD $` toggle) |
| **06** | [Swiss Bank-Ledger Grid](./concepts/06-swiss-ledger/index.html) | [`DESIGN.md`](./concepts/06-swiss-ledger/DESIGN.md) | `Swiss Grid` + `Private Banking` | **Full-Width Serialized Dossier (`FOLIO BS-06`):** Live **FX / 70% Gold LTV Ticker Strip** + **Verifiable SLA Seal & Stamp Switcher** + `Print Spec Sheet (A4)` | `#F3F1EC` / `#10241B` · Forest `#135D3A` · `Bricolage Grotesque` / `IBM Plex Sans` / `IBM Plex Mono` | Strict `0px` dual-mode **Loan Amortization** (Cambodian presets) & **Shift Cash-Drawer Reconciliation** with TSV copy and `@media print` A4 formatting |

---

### Concept 01 — Precision Financial Infrastructure

- **Files & Spec:** [Live Concept HTML](./concepts/01-precision-infrastructure/index.html) · [Design Spec (`DESIGN.md`)](./concepts/01-precision-infrastructure/DESIGN.md) · [Tailwind Token Config](./concepts/01-precision-infrastructure/tailwind.config.js)
- **Benchmark DNA & Buyer Fit:** `Stripe + Mercury` — Built for growing multi-branch retailers, wholesale distributors, and microfinance/pawn networks that prioritize peak-hour uptime and clean accounting reconciliation.
- **v2 Advertising `H1` Hook:** *"Every branch closed, reconciled, and verified before you drive home."*
- **v2 Silhouette & Above-the-Fold Hook:** `5/7` Settlement Topology Stage over a hairline architectural grid (`#EBF3FF` tint) featuring an animated SVG branch-to-HQ routing diagram (`Phnom Penh HQ`, `Siem Reap`, `Battambang`), floating *Anomaly & Void Guard* card, and interactive **Rail Filter Pills** (`All Rails`, `KHQR Only`, `Cash ៛`) recalculating live branch closeout totals.
- **Hex Token System:**
  - **Surfaces:** Canvas `#FFFFFF` · Recessed Band `#F6F9FC` · Elevated Card `#FFFFFF` · Dark Navy Contrast `#0A2540` (`800`: `#103152`, `700`: `#1B436B`)
  - **Inks:** Primary `#0A2540` · Secondary `#425466` · Muted `#697386` · Inverse `#FFFFFF` / `#ADBDCC`
  - **Accents & Semantic Status:** Primary Cobalt `#0055FF` (hover `#0044CC`, tint `#EBF3FF`) · Positive `#046C4E` (dot `#0E9F6E`, tint `#ECFDF5`) · Warning `#B45309` (dot `#D97706`, tint `#FFFBEB`) · Risk `#DC2626` (tint `#FEF2F2`)
- **Google Font Pairing:** Display `Manrope` (`300`, `600`, `700`) · Body `DM Sans` (`400`, `500`) · Mono `IBM Plex Mono` (`400`, `500`)
- **Corner & Border Grammar:** `1px solid #E3E8EE` hairline dividers, `6px` controls (`rounded-[6px]`), `12px` application frames (`rounded-[12px]`), `9999px` read-only status badges, and chromatic navy elevation (`0 12px 28px -8px rgba(10, 37, 64, 0.12)`).
- **Section 3 & Mid-Page Interactive Proof:**
  - `#solutions`: `Bayon Control` vs. `Excel Chaos` comparison toggle + 3 expandable `Inspect Schema Rule` database constraint drawers.
  - `#previews`: 3-module switcher (`POS Terminal`, `Loan Schedule`, `Daily Branch Ledger`) with live **Reconciliation Rail Breakdown** bar, `Simulate Manager Void Check` append-only audit row, and full `4,050 ៛` (`100 ៛`) rounding arithmetic traces.
  - `#process` & `#why-us`: Connected Step `01–04` Deliverable Rail and interactive **Test Fiber Outage & Recovery** drill (`Normal Sync` -> `Router Offline` -> `Auto-Reconciled`), plus Scope Selector Chips in `#contact` computing an estimated rollout window.

![Concept 01 — Precision Financial Infrastructure](./docs/screenshots/concept-01.png)

---

### Concept 02 — Shop-Floor Operational Command

- **Files & Spec:** [Live Concept HTML](./concepts/02-shop-floor-command/index.html) · [Design Spec (`DESIGN.md`)](./concepts/02-shop-floor-command/DESIGN.md) · [Tailwind Token Config](./concepts/02-shop-floor-command/tailwind.config.js)
- **Benchmark DNA & Buyer Fit:** `Square + Toast + Shopify POS` — Tailored to busy retail counters, mini-marts, pharmacies, and pawn desks focused on barcode checkout speed, stock deduction accuracy, and uninterrupted operation during internet outages.
- **v2 Advertising `H1` Hook:** *"Ring up mixed USD & Riel in 4 seconds. Lock every void behind your PIN."*
- **v2 Silhouette & Above-the-Fold Hook:** `TTP Hardware Lab` dot indicator navbar + tactile **Matte-Black Counter Hardware Rig (`#161514`)** housing a white serrated 80mm thermal receipt slot (`.thermal-edge-bottom-hardware`), **1-Tap Quick-Ring** SKU buttons (`Angkor Milk $2.40`, `Amoxicillin Strip`, `Pawn Ticket #PK-804`), and a live Bakong KHQR verification pulse.
- **Hex Token System:**
  - **Surfaces:** Canvas `#FFFFFF` · Counter Stone `#F7F5F2` · Secondary Panel `#EDE9E3` · Hardware Dark `#161514`
  - **Inks:** Primary `#141312` · Secondary `#4A4744` · Muted `#76716B` · Inverse `#FFFFFF`
  - **Accents & Semantic Status:** Primary Electric Blue `#006AFF` (hover/ink `#0052CC`, soft `#E6F0FF`) · Urgent Signal Orange `#FF4C00` (accessible ink/fill `#B83200`) · Offline Safe `#15803D` · Queue Amber `#B45309`
- **Google Font Pairing:** Display `Outfit` (`600`, `700`) · Body `Work Sans` (`400`, `500`, `600`) · Mono `JetBrains Mono` (`500`)
- **Corner & Border Grammar:** Flat daylight surface alternation with `1px solid #DDD8D0` structural rules and zero heavy drop shadows; `9999px` pill CTAs, `12px` touch SKU tiles (`rounded-tile`, `min-h-[88px]`), `20px` terminal frames (`rounded-frame`), and CSS sawtooth thermal edges.
- **Section 3 & Mid-Page Interactive Proof:**
  - `#solutions`: *"Test the Enforced Rule"* micro-buttons (`Try 15% Discount`, `Simulate Day +1 Overdue`, `Transfer 20 Units`) inside Before/After cards.
  - `#previews`: Hardware Readiness Bar (`80mm Thermal`, `HID Scanner`) + 8-SKU Touch-POS register with **4-digit Manager PIN (`4050`) discount guard** (`#pos-pin-guard`), mixed `USD + KHR` cash tenders or Bakong `KHQR` verification, and **Simulate Wi-Fi Drop** local encrypted queue + batch sync on reconnect.
  - `#why-us`: Matte-black **6 PM Rush-Hour Stress Test** 2-pane diagnostic console (`Router Drops`, `Blind Void`, `Drawer Drift`).

![Concept 02 — Shop-Floor Operational Command](./docs/screenshots/concept-02.png)

---

### Concept 03 — Cashflow & Leakage Control

- **Files & Spec:** [Live Concept HTML](./concepts/03-cashflow-control/index.html) · [Design Spec (`DESIGN.md`)](./concepts/03-cashflow-control/DESIGN.md) · [Tailwind Token Config](./concepts/03-cashflow-control/tailwind.config.js)
- **Benchmark DNA & Buyer Fit:** `Ramp + Wise Business` — Engineered for ROI-driven owners determined to stop unapproved cashier voids, recover overdue loan installments automatically, and read daily net branch profit in 10 seconds.
- **v2 Advertising `H1` Hook:** *"Recover the $1,400+/mo slipping through your cash drawer and unpaid loans."*
- **v2 Silhouette & Above-the-Fold Hook:** Slim header with `1 USD = 4,050 ៛ · Phnom Penh` chip + `#E4F222` citron CTA leading into a `5/7` **Asymmetric ROI Exposure Stage** with an interactive **Uncontrolled (`Excel + Chat`) vs. Controlled (`Bayon System`)** toggle, branch scale (`1` / `3` / `6+`), animated USD/KHR leakage delta, and Wise-style proportional tender split bar (`USD Cash` | `KHR Drawer` | `Bakong KHQR`).
- **Hex Token System:**
  - **Surfaces:** Canvas `#FFFFFF` · Warm Stone `#F4F2EF` · Card `#FCFBFA` · Dark Footer/CTA Band `#181715`
  - **Inks:** Primary `#0C0A08` · Secondary `rgba(12, 10, 8, 0.62)` · Muted `#6E6A65` · Inverse `#FFFFFF`
  - **Accents & Semantic Status:** Primary Electric Citron `#E4F222` (hover `#D4E312`, paired strictly with `#0C0A08` ink) · Verified Savings Forest `#11693E` (soft `#EBF5EF`, border `#B8DEC8`) · Overdue Alert `#C81E1E` (soft `#FDF0F0`, border `#F2C2C2`)
- **Google Font Pairing:** Display `Archivo` (`500`, `600`, `-0.03em`) · Body `Instrument Sans` (`400`, `500`, `600`) · Mono `IBM Plex Mono` (`400`, `500`)
- **Corner & Border Grammar:** Border-first flat financial architecture (`1px solid #D6D2CC` outer borders, `1px dashed #D6D2CC` inner ledger dividers, zero ambient shadows); `8px` buttons/inputs (`rounded-btn`) and `10px` grid panels (`rounded-panel`).
- **Section 3 & Mid-Page Interactive Proof:**
  - `#solutions`: `1 + 3` Fault-Line Audit Grid anchored by the **19:00 Owner Telegram Close** inline SVG 3-node money-flow diagram (`POS Counter` + `Bakong KHQR` + `Collector App` -> `Verified 10-Second Digest`).
  - `#previews`: **10-Second Daily Profit & Shrinkage Recovery Simulator** defaulting to an **unprotected (`0 of 4`)** baseline (`Without Controls (Current Risk)` vs. `With Bayon Controls` quick-compare), industry presets (`Retail Shop`, `Loan & Pawn`, `Multi-Branch SME`), Wise-style stacked recovery bar, expandable **19:00 Telegram Digest** slip, and `Use This Profile in Consultation Form` autofill.

![Concept 03 — Cashflow & Leakage Control](./docs/screenshots/concept-03.png)

---

### Concept 04 — Anti-Bloat Ownership Manifesto

- **Files & Spec:** [Live Concept HTML](./concepts/04-ownership-manifesto/index.html) · [Design Spec (`DESIGN.md`)](./concepts/04-ownership-manifesto/DESIGN.md) · [Tailwind Token Config](./concepts/04-ownership-manifesto/tailwind.config.js)
- **Benchmark DNA & Buyer Fit:** `Once Campfire + Basecamp` — Written as a plainspoken editorial letter for business owners tired of recurring per-seat SaaS fees, rigid foreign software templates, and unaccountable freelancers.
- **v2 Advertising `H1` Hook:** *"Stop paying monthly SaaS rent for software that breaks on 4,050 ៛ change."*
- **v2 Silhouette & Above-the-Fold Hook:** **Editorial Dispatch Masthead** (`2px solid #161412` bottom rule) above a **Centered Single-Column Broadsheet (`max-w-[760px]`)** in `Newsreader` serif with `<mark>` highlighter callouts, hand-drawn vermilion SVG underline, and the **3-Tab "Redline the SaaS Trap"** sheet (`Foreign SaaS` | `Solo Freelancer` | `Bayon Ownership`) contrasting `#B92B14` vermilion strikethroughs against green `OWNED` stamps.
- **Hex Token System:**
  - **Surfaces:** Editorial Paper `#FAF7F2` · Highlight Band `#F2EDE4` · Proof Sheet `#FFFFFF` · Dark Strip `#161616`
  - **Inks:** Deep Ink `#161412` · Secondary `#4A453E` · Muted `#5C554B` *(WCAG AA on `#F2EDE4`)* · Inverse `#FAF7F2`
  - **Accents & Semantic Status:** Primary Signal Vermilion `#D9381E` (hover `#B92B14`) · Ownership Forest `#1B6B3A` (soft `#EAF4EE`) · Editorial `<mark>` Highlight `#FFF3A8`
- **Google Font Pairing:** Display Serif `Newsreader` (`400`, `500`, `600`, italic `400`) · Body `Public Sans` (`400`, `500`, `600`) · Mono `JetBrains Mono` (`400`, `500`)
- **Corner & Border Grammar:** `2px solid #161412` editorial section rules paired with `1px solid #D9D2C5` specification tables, hard-offset tactile shadows (`0 4px 0 #161412` that depress `3px` on `:active`), and crisp `4px–6px` utilitarian paper corners.
- **Section 3 & Mid-Page Interactive Proof:**
  - `#solutions`: Physical shop-floor paper artifacts (serrated 80mm thermal slip, `#PK-804` collateral card, `19:00` 3-branch closing slip).
  - `#previews`: Custom business-rule switches (`Reducing-Balance` vs. `Flat Monthly` loans, `4,050 ៛` rounding, `2-Step Transfer PIN`, `Owner Telegram Void Alerts`) dynamically stamping `ENFORCED` / `UNPROTECTED` onto a **3-Tab Paper Specification Binder** (`[01 Loan Card]`, `[02 Counter Receipt]`, `[03 Custody & Void Slip]`) + `Copy Rule Spec to Inquiry Form`.
  - `#process` & `#why-us`: Plain-English 4-step build ledger with `Owner Sign-Off Gate` pills and the double-framed **No-Hostage Guarantee** covenant bearing the Toul Tom Poung studio seal.

![Concept 04 — Anti-Bloat Ownership Manifesto](./docs/screenshots/concept-04.png)

---

### Concept 05 — Dark Precision Telemetry

- **Files & Spec:** [Live Concept HTML](./concepts/05-dark-telemetry/index.html) · [Design Spec (`DESIGN.md`)](./concepts/05-dark-telemetry/DESIGN.md) · [Tailwind Token Config](./concepts/05-dark-telemetry/tailwind.config.js)
- **Benchmark DNA & Buyer Fit:** `Linear + Midday Dark` — Designed for tech-forward SME directors, multi-warehouse wholesalers, and lending operations teams who evaluate ERP and loan software on auditability, speed, and engineering discipline.
- **v2 Advertising `H1` Hook:** *"Command every branch drawer, loan ledger, and stock bay in real time."*
- **v2 Silhouette & Above-the-Fold Hook:** Dark command bar with `4,050 ៛ · 4 Nodes` badge and **`Ctrl+K` / `/` Command Palette Modal** (`#cmd-palette-modal`), paired with a **Layered Perspective Dark ERP Console** above the fold streaming live Phnom Penh branch events (`Toul Tom Poung HQ`, `Daun Penh`, `Sen Sok`, `Tuol Kork`) with `Pause/Live`, `Simulate Void PIN`, and `Simulate Offline Sync`.
- **Hex Token System (Zero Purple / Violet):**
  - **Surfaces:** Floor `#090A0C` · Primary Surface `#101216` · Elevated Panel `#16191F` · Active/Hover `#1D2129`
  - **Inks:** Mercury White `#F4F6F8` · Secondary `#B0B7C3` · Tertiary `#8E97A8` *(WCAG AA on `#16191F`)*
  - **Accents & Semantic Status:** Crisp Sky Cyan `#38BDF8` (hover `#0EA5E9`, strictly zero purple/violet gradients) · Telemetry Emerald `#22C55E` · Telemetry Amber `#F59E0B` · Telemetry Alert `#EF4444`
- **Google Font Pairing:** Display `Sora` (`400`, `500`, `600`) · Body `IBM Plex Sans` (`400`, `500`) · Mono `JetBrains Mono` (`400`, `500`)
- **Corner & Border Grammar:** Stepped dark surface ladder separated by `1px solid rgba(255, 255, 255, 0.08)` hairlines (`0.16` hover), flat `shadow-none` cards (`rotateX(1.5deg)` layered hero console on `lg:` collapsing flat on mobile), `6px` control buttons (`rounded-btn`), and `10px` bento/console frames (`rounded-bento`).
- **Section 3 & Mid-Page Interactive Proof:**
  - `#solutions`: 3-bento operational grid with collapsible Telegram void payload (`PIN #1084` -> `Manager PIN #0102`), inline SVG stacked loan-aging bar + 7-day trend sparkline, and 3-step warehouse transfer stepper.
  - `#previews`: **Keyboard & Tab-Driven ERP Inspector** (`J`/`K` and `↑`/`↓` row stepping, `←`/`→` tab switching across `Branch POS Feed`, `Loan Portfolio & Overdue Watch`, and `Inventory & Staff Audit Log`, live ID/branch/PIN search filter `#inspector-filter`, `+ Simulate New POS Sale`, and `Dual $ + ៛` / `USD $` toggle).
  - `#process` & `#why-us`: Linear-style 4-phase delivery cycle bar (`#cycle-progress-bar`) and `Verify Backup Hash` / `Test 3s Offline Queue` micro-controls.

![Concept 05 — Dark Precision Telemetry](./docs/screenshots/concept-05.png)

---

### Concept 06 — Swiss Bank-Ledger Grid

- **Files & Spec:** [Live Concept HTML](./concepts/06-swiss-ledger/index.html) · [Design Spec (`DESIGN.md`)](./concepts/06-swiss-ledger/DESIGN.md) · [Tailwind Token Config](./concepts/06-swiss-ledger/tailwind.config.js)
- **Benchmark DNA & Buyer Fit:** `Architectural Grid + Private Banking` — Crafted for conservative pawnshop owners, microfinance directors, gold/jewelry merchants, and B2B distributors who trust explicit SLAs and bank-grade tabular schedules over marketing theater.
- **v2 Advertising `H1` Hook:** *"Bank-grade loan, collateral, and POS ledgers — balanced to the Riel."*
- **v2 Silhouette & Above-the-Fold Hook:** Serialized index navbar (`02–07` + `SPEC 0PX`) + persistent dark **FX / Gold LTV / Riel Parity Ticker Strip** (`$1,000 / $2,500 / $5,000` -> `70% Gold LTV` & `100 ៛` rounding) above a **Full-Width Serialized Dossier (`FOLIO BS-06`)** pairing `Print Spec Sheet (A4)` with an interactive **Verifiable SLA Seal & Stamp Switcher** (`01 Loan Math`, `02 Blind Close`, `03 Offline Queue`, `04 Dual Backup`).
- **Hex Token System:**
  - **Surfaces:** Warm Limestone `#F3F1EC` · Crisp Ledger Sheet `#FFFFFF` · Structural Header `#EAE6DD` · Deep Banknote Dark `#10241B`
  - **Inks:** Ink Black `#111613` · Secondary `#3D4741` · Muted `#4B554F` · Inverse `#F3F1EC` (`#B9C7BF` muted)
  - **Accents & Semantic Status:** Banknote Forest `#135D3A` (hover `#0D462B`, tint `#E7EFEA`) · Sovereign Brass `#B4832E` (AA ink `#765214`, tint `#F5EFE2`) · Overdue/Risk `#B91C1C` (tint `#FCEAEA`)
- **Google Font Pairing:** Display `Bricolage Grotesque` (`600`, `700`) · Body `IBM Plex Sans` (`400`, `500`) · Mono `IBM Plex Mono` (`400`, `500`)
- **Corner & Border Grammar:** Exposed `1px solid #CBC5B9` architectural gridlines (`#274235` on dark `#10241B` banknote bands), **strict `0px` (`rounded-none`) geometry** across `.ledger-page *`, `box-shadow: none` zero-elevation discipline, and dedicated `@media print` A4 spec styling.
- **Section 3 & Mid-Page Interactive Proof:**
  - `#solutions`: 3-way sector lens (`All Modules`, `Pawn & Gold`, `Wholesale & Retail`) and expandable `"View Accounting Rule"` double-entry drawers.
  - `#previews`: **Dual-Mode Loan Amortization & Shift Cash-Drawer Balance Sheet** inside the `#10241B` banknote band—test Cambodian presets (`18K Gold Pawn · $1,850`, `Moto Collateral · $1,200`, `Wholesale Bridge · $5,000`), `Reducing-Balance` vs. `Flat` schedules, shift bill/KHQR reconciliation (`Balanced`, `$12.50 Shortage`, `20,000 ៛ Overage`), `Copy TSV`, and `Print / Copy Schedule`.
  - `#process`, `#why-us` & `#contact`: Interactive `0/12` gate sign-off checkboxes, expandable `Verify SLA Target` (`SPEC-01..05`) rows, and a 4-field form generating a serialized `BS-PHN-2026-XXX` Dossier Reference + `Print Consultation Brief`.

![Concept 06 — Swiss Bank-Ledger Grid](./docs/screenshots/concept-06.png)

---

## Concept 02 Multi-Page Variations (`2.1`–`2.5`, Khmer-Default)

Expanding **Concept 02 (Shop-Floor Operational Command)** into **five distinct 5-page B2B web applications**, all five variations share Concept 02's unified visual family (**Stone `#F7F5F2`**, **Paper `#FFFFFF`**, **Rig `#161514`**, **Electric `#006AFF`**, **Signal `#B83200`**; **`Kantumruy Pro` + `Outfit` + `Work Sans` + `JetBrains Mono`**; tactile `9999px` pill CTAs, `12px` tiles, `20px` hardware rigs, and 80mm serrated receipts) while re-architecting the front page (`index.html`) into five completely distinct layouts. Each variation defaults to natural **Khmer (`<html lang="km">`)** with an instant **`ខ្មែរ / EN`** live language toggle (`localStorage['bayon_lang']`) and shares a single headless simulation engine across all five routes (`index.html`, `demos.html`, `solutions.html`, `rollout.html`, `contact.html`).

### Shared Headless Architecture

- **Bilingual i18n Engine ([`./shared/bayon-2x-i18n.js`](./shared/bayon-2x-i18n.js)):** Powers `<html lang="km">` by default, switches `[data-i18n]` copy and receipt labels live via `[data-lang-toggle]` (`ខ្មែរ / EN`) while keeping Western tabular numerals consistent across USD/KHR figures, and applies Khmer script line-height guardrails (`line-height: 1.75`, `letter-spacing: 0` on headings) so subscripts (*ជើង*) and vowels never clip.
- **Cross-Page Simulator State ([`./shared/bayon-2x-engine.js`](./shared/bayon-2x-engine.js)) & Front-Page Controller ([`./shared/bayon-2x-front.js`](./shared/bayon-2x-front.js)):** Persists live cart, inventory, PIN-block telemetry, offline queue, and loan overdue state in `sessionStorage['bayon_2x_state']` (`window` event `bayon:statechange`). Ringing an order or triggering an alert on `demos.html` updates KPIs and SVG charts on `index.html` and `solutions.html` immediately.
- **Subpage-Preserving Switcher ([`./shared/concept-switcher.js`](./shared/concept-switcher.js)):** Lets reviewers jump between `2.1`–`2.5` while preserving the active subpage (`demos.html` -> `demos.html`, `rollout.html` -> `rollout.html`), and supports `?clean=1` to hide the floating bar during client demos or captures.

### 3 Interactive Simulators & 3 Live Inline SVG Charts

1. **Coffee Shop POS + Bilingual 80mm Receipt + Bakong KHQR (`demos.html`):** Cup size (`M` / `L` `+$0.50`) and ice/sugar (`0%` / `50%` / `100%`) modifiers, mixed `USD $` + `KHR ៛` cash tender (`1 USD = 4,050 ៛` with `100 ៛` banknote rounding), interactive **Bakong KHQR Verify Popup**, and a live bilingual 80mm thermal receipt.
2. **Mini-Mart & Pharmacy Counter (`demos.html`):** 6-SKU barcode/tap grid with live stock deduction (`<= 5` low-stock flag), **4-digit Manager PIN (`4050`)** guard for discounts `> 5%` or line voids, and **Simulate Wi-Fi Drop** local offline queue with batch sync on reconnect.
3. **Pawn & Micro-Loan Desk (`demos.html`):** Interactive principal, term, monthly rate, and `Flat` vs. `Reducing balance` schedule in `USD` + `KHR`, paired with **Simulate Day +1 Overdue** generating a bilingual Telegram reminder alert (`#PK-804`).
4. **3 Shared Inline SVG Charts (`BAYON_2X_ENGINE`):**
   - **Chart A (Hourly Sales & `18:00` Rush Hour):** Tracks hourly revenue across the day with the `18:00` rush marker and live `demos.html` order updates.
   - **Chart B (Monthly Shrinkage: Before vs. After Controls):** Compares `Discount`, `Void`, `Stock`, and `Cash` leakage before vs. after Bayon controls alongside live blocked-discount/void counters.
   - **Chart C (Loan Portfolio & Low-Stock Watch):** Visualizes on-time vs. Day `+1` overdue loan exposure and `<= 5` low-stock SKU alerts.

### Variations Comparison Matrix (`2.1`–`2.5`)

| # | Front-Page Layout & Focus | Unified Concept 02 Tokens | 5 Linked Pages | Design Spec |
| :--- | :--- | :--- | :--- | :--- |
| **2.1** | **Asymmetric Hardware Split** — Asymmetric counter split pairing a matte-black `#161514` `20px` hardware rig with 1-tap `12px` SKU tiles and a live serrated 80mm receipt column | `#F7F5F2` / `#FFFFFF` / `#161514` · Electric `#006AFF` · Signal `#B83200` · `Kantumruy Pro` / `Outfit` / `Work Sans` / `JetBrains Mono` | [Home](./concepts/02-1-tactile-counter/index.html) · [Demos](./concepts/02-1-tactile-counter/demos.html) · [Solutions](./concepts/02-1-tactile-counter/solutions.html) · [Rollout](./concepts/02-1-tactile-counter/rollout.html) · [Contact](./concepts/02-1-tactile-counter/contact.html) | [`DESIGN.md`](./concepts/02-1-tactile-counter/DESIGN.md) |
| **2.2** | **Left-Rail Counter Cockpit** — Collapsible `#161514` left-rail navigation, Phnom Penh live clock, scroll-spy indicator & wide `#F7F5F2` operational telemetry stage | `#F7F5F2` / `#FFFFFF` / `#161514` · Electric `#006AFF` · Signal `#B83200` · `Kantumruy Pro` / `Outfit` / `Work Sans` / `JetBrains Mono` | [Home](./concepts/02-2-night-terminal/index.html) · [Demos](./concepts/02-2-night-terminal/demos.html) · [Solutions](./concepts/02-2-night-terminal/solutions.html) · [Rollout](./concepts/02-2-night-terminal/rollout.html) · [Contact](./concepts/02-2-night-terminal/contact.html) | [`DESIGN.md`](./concepts/02-2-night-terminal/DESIGN.md) |
| **2.3** | **Exposed-Grid Counter Ledger** — Exposed `1px #DDD8D0` architectural ledger grid, `01 / 05` section counter, rule-draw audit bars & instant `#4050` PIN guard visibility | `#F7F5F2` / `#FFFFFF` / `#161514` · Electric `#006AFF` · Signal `#B83200` · `Kantumruy Pro` / `Outfit` / `Work Sans` / `JetBrains Mono` | [Home](./concepts/02-3-swiss-audit/index.html) · [Demos](./concepts/02-3-swiss-audit/demos.html) · [Solutions](./concepts/02-3-swiss-audit/solutions.html) · [Rollout](./concepts/02-3-swiss-audit/rollout.html) · [Contact](./concepts/02-3-swiss-audit/contact.html) | [`DESIGN.md`](./concepts/02-3-swiss-audit/DESIGN.md) |
| **2.4** | **Centered Receipt Showcase** — Sticky `#161514` order-ticket bar above a centered 80mm serrated receipt stage with live USD/KHR `4,050 ៛` rounding & KHQR verification | `#F7F5F2` / `#FFFFFF` / `#161514` · Electric `#006AFF` · Signal `#B83200` · `Kantumruy Pro` / `Outfit` / `Work Sans` / `JetBrains Mono` | [Home](./concepts/02-4-khmer-cafe/index.html) · [Demos](./concepts/02-4-khmer-cafe/demos.html) · [Solutions](./concepts/02-4-khmer-cafe/solutions.html) · [Rollout](./concepts/02-4-khmer-cafe/rollout.html) · [Contact](./concepts/02-4-khmer-cafe/contact.html) | [`DESIGN.md`](./concepts/02-4-khmer-cafe/DESIGN.md) |
| **2.5** | **High-Density Bento Command** — Sticky pill subnav and 12-column Concept 02 bento grid combining multi-branch KPI readouts, `#161514` rig tile & live 6 PM stress metrics | `#F7F5F2` / `#FFFFFF` / `#161514` · Electric `#006AFF` · Signal `#B83200` · `Kantumruy Pro` / `Outfit` / `Work Sans` / `JetBrains Mono` | [Home](./concepts/02-5-bento-cockpit/index.html) · [Demos](./concepts/02-5-bento-cockpit/demos.html) · [Solutions](./concepts/02-5-bento-cockpit/solutions.html) · [Rollout](./concepts/02-5-bento-cockpit/rollout.html) · [Contact](./concepts/02-5-bento-cockpit/contact.html) | [`DESIGN.md`](./concepts/02-5-bento-cockpit/DESIGN.md) |

### Concept `2.1`–`2.5` Verified Captures (`1440×900`, Khmer Default)

![Concept 2.1 — Tactile Hardware Counter](./docs/screenshots/v2-1-home.png)
![Concept 2.2 — Night-Shift Dark Terminal](./docs/screenshots/v2-2-home.png)
![Concept 2.3 — Swiss Ledger & Sharp Grid](./docs/screenshots/v2-3-home.png)
![Concept 2.4 — Warm Khmer Café & Hospitality](./docs/screenshots/v2-4-home.png)
![Concept 2.5 — High-Density Bento Command](./docs/screenshots/v2-5-home.png)

---

## Repository Layout & Centralized Config

```text
BayonSolution/
├── index.html                        # Root Showcase Gallery, 6-Col Silhouette Strip, 2-Click Matcher & Modals
├── app.js                            # Silhouette focus, Matcher, Preview cycling (←/→) & Spec Reader modal
├── src.css                           # Root Tailwind CSS input
├── styles.css                        # Compiled & minified root stylesheet
├── tailwind.config.js                # Root Comparison Studio token configuration
├── PRODUCT.md                        # Brand positioning, Cambodia workflows & 7-section funnel spec
├── package.json                      # npm scripts (build:css, serve) & Tailwind v3.4.19
├── shared/
│   ├── bayon-config.js               # Centralized brand, Telegram, phone, location & KHR FX config
│   ├── bayon-2x-i18n.js              # Khmer-default bilingual dictionary & live km <-> en switcher (2.1-2.5)
│   ├── bayon-2x-engine.js            # Shared Coffee/Retail/Loan simulator state & SVG chart data (2.1-2.5)
│   └── concept-switcher.js           # Floating subpage-preserving switcher (hidden on ?clean=1)
├── scripts/
│   ├── build-all-css.mjs             # Compiles Tailwind CSS across root + 11 concept targets (12 total)
│   └── serve.mjs                     # Zero-dependency static HTTP server (port 4173, serves .md specs)
├── concepts/
│   ├── 01-precision-infrastructure/  # index.html, app.js, src.css, styles.css, tailwind.config.js, DESIGN.md
│   ├── 02-shop-floor-command/        # index.html, app.js, src.css, styles.css, tailwind.config.js, DESIGN.md
│   ├── 02-1-tactile-counter/         # 5 pages (index/demos/solutions/rollout/contact), app.js, CSS, DESIGN.md
│   ├── 02-2-night-terminal/          # 5 pages (index/demos/solutions/rollout/contact), app.js, CSS, DESIGN.md
│   ├── 02-3-swiss-audit/             # 5 pages (index/demos/solutions/rollout/contact), app.js, CSS, DESIGN.md
│   ├── 02-4-khmer-cafe/              # 5 pages (index/demos/solutions/rollout/contact), app.js, CSS, DESIGN.md
│   ├── 02-5-bento-cockpit/           # 5 pages (index/demos/solutions/rollout/contact), app.js, CSS, DESIGN.md
│   ├── 03-cashflow-control/          # index.html, app.js, src.css, styles.css, tailwind.config.js, DESIGN.md
│   ├── 04-ownership-manifesto/       # index.html, app.js, src.css, styles.css, tailwind.config.js, DESIGN.md
│   ├── 05-dark-telemetry/            # index.html, app.js, src.css, styles.css, tailwind.config.js, DESIGN.md
│   └── 06-swiss-ledger/              # index.html, app.js, src.css, styles.css, tailwind.config.js, DESIGN.md
└── docs/
    ├── CONCEPTS_OVERVIEW.md          # Master v2 Design System & Concept Encyclopedia
    └── screenshots/                  # Verified 1440x900 PNGs (gallery.png, concept-01..06.png, v2-1..v2-5)
```

### Updating Brand Contact Channels & Exchange Rate

All six concepts and the root comparison gallery hydrate their contact links, office address, and dual-currency math at runtime from [`./shared/bayon-config.js`](./shared/bayon-config.js). Edit this single file to update every concept page, interactive simulator conversion, and Section 7 prefilled Telegram inquiry link simultaneously—no CSS rebuild required:

```js
// shared/bayon-config.js
var BAYON_CONFIG = {
  brand: 'BayonSolution',
  location: 'Toul Tom Poung, Chamkarmon, Phnom Penh, Cambodia',
  telegramUrl: 'https://t.me/BayonSolution',
  telegramHandle: '@BayonSolution',
  phoneDisplay: '+855 12 888 999',
  phoneHref: 'tel:+85512888999',
  khrRate: 4050, // Daily USD -> KHR rate used across all 6 interactive simulators
  // ...
};
```
