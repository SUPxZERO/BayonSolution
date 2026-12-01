# BayonSolution

**6 Interactive B2B Consultation-First Website Concepts & Design Token Systems — POS, Pawn/Micro-Loan Management & Custom ERP for Growing Cambodian SMEs**

BayonSolution is a Phnom Penh B2B custom software studio (Toul Tom Poung, Chamkarmon) building multi-branch Point of Sale (POS), collateralized Pawn & Micro-Loan ledgers, and custom back-office ERP systems for Cambodian operators outgrowing fragile spreadsheets, paper tickets, and unverified chat screenshots.

This repository houses **six distinct, production-built HTML + Tailwind CSS + vanilla JavaScript landing page concepts** alongside an executive **Comparison Studio** (`./index.html`). Every concept implements the same strict 7-section consultation-first B2B conversion funnel, dual-currency (`USD $` / `KHR ៛`) workflows, and live interactive Section 3 software simulators—expressed through six completely independent visual languages and token architectures.

![BayonSolution Showcase Gallery](./docs/screenshots/gallery.png)

---

## Quick Start

Requires **Node.js 18+** and **npm**. Every page runs as zero-framework static HTML, compiled Tailwind CSS (`v3.4.19`), and dependency-free browser JavaScript.

```bash
# 1. Install Tailwind CSS & local dev dependencies
npm install

# 2. Compile & minify styles.css for the root gallery and all 6 concepts
npm run build:css

# 3. Start the zero-dependency static server at http://localhost:4173/
npm run serve
```

- **Showcase Gallery & Comparison Studio:** `http://localhost:4173/` (custom port supported via `node scripts/serve.mjs --port 4180`)
- **Clean Presentation Mode (`?clean=1`):** Append `?clean=1` to any URL (for example, `http://localhost:4173/concepts/01-precision-infrastructure/?clean=1`) to suppress the floating `shared/concept-switcher.js` navigation bar during client walkthroughs or screenshot capture.

---

## Core B2B Sales Architecture

All six concepts enforce an identical **7-section top-to-bottom DOM and psychological conversion sequence**. Visitors move from immediate operational recognition to hands-on workflow verification before reaching a low-friction consultation handoff.

### 7-Section Psychological Conversion Funnel

| Order | Section & DOM Anchor | Buyer Question Answered | Concrete Proof & Conversion Mechanics |
| :--- | :--- | :--- | :--- |
| **01** | **Hero** (`#hero`) | *"Do they build the exact system my branches run on?"* | 5-second positioning across POS, Pawn/Loan, and Custom ERP, operational status/vertical proof, and immediate consultation + `@BayonSolution` Telegram CTAs. |
| **02** | **Solutions** (`#solutions`) | *"Will this stop our daily cash, stock, and loan leaks?"* | Pain-to-control mapping across multi-branch POS & stock sync, collateral/interest loan schedules, and custom ERP approval workflows. |
| **03** | **Live Interactive Simulator** (`#previews`) | *"How does the software actually handle our numbers?"* | Ungated, stateful HTML/JS simulator computing real `USD $` / `KHR ៛` transactions, KHQR/cash splits, loan amortization, or audit logs in `tabular-nums`. |
| **04** | **4-Step Process** (`#process`) | *"How do we migrate off Excel or paper without halting sales?"* | Predictable engineering rollout: `01 Requirement & Counter Audit` -> `02 Workflow & Ledger Design` -> `03 Build, Migrate & Stress-Test` -> `04 Staff Training & Launch`. |
| **05** | **Risk Reversal** (`#why-us`) | *"What happens if shop Wi-Fi drops or staff make mistakes?"* | Offline local queue resilience, automated encrypted cloud + local backups, PIN-gated void/discount audit trails, and Phnom Penh on-site/Telegram SLA support. |
| **06** | **About Us** (`#about`) | *"Are we dealing with accountable local engineers?"* | Direct partnership with Phnom Penh systems engineers in Toul Tom Poung, Chamkarmon—zero offshored ticket runaround or rigid SaaS lock-in. |
| **07** | **Lead Capture** (`#contact`) | *"How fast can we scope our branches and rules?"* | 4-field consultation request form (Business Name, Type/Branches, Primary Workflow Pain, Telegram/Phone) generating an instant prefilled `@BayonSolution` brief + direct phone link. |

### Cambodia Localization & Commercial Guardrails

- **Simultaneous Dual-Currency Ledger (`USD $` / `KHR ៛`):** Native handling at `1 USD = 4,050 ៛` (configurable daily rate in `shared/bayon-config.js`), mixed-tender counter checkout (accept USD bills + Khmer Riel notes on one ticket, calculate exact Riel change with `100 ៛` receipt rounding), and dual-currency reporting.
- **Local Payment & Anti-Leakage Workflows:** Bakong KHQR settlement verification, ABA / ACLEDA / Wing bank transfer matching, blind cash-drawer shift closeouts, manager-PIN void overrides, collateral photo tracking, and automated daily owner summaries pushed to Telegram.
- **Hybrid Consultation-First Commercial Model (Zero Public Price Tags):** Scoped one-time discovery, Excel/paper migration, and custom build fee paired with an optional monthly maintenance, backup, and local SLA retainer. Fixed SaaS tier tables (`$X/mo` or per-cashier seat pricing) are **never** displayed publicly.

### Non-Negotiable Frontend Craft Rules

- **Strict Anti-Slop Discipline:** Zero purple/violet gradients, zero glowing neon hero halos, zero generic icon-box filler grids, and zero stock SaaS clichés.
- **Tabular Financial Typography:** Every currency total, KHR conversion, SKU counter, interest rate, and installment row enforces `font-variant-numeric: tabular-nums` with `>= 4.5:1` accessible contrast and zero horizontal overflow across `1440px`, `768px`, and `390px` viewports.

---

## The 6 Design Concepts & Token Systems

### Executive Comparison Matrix

| # | Concept | Benchmark DNA | Canvas / Primary Accent | Typography (`Display` / `Sans` / `Mono`) | Section 3 Interactive Simulator (`#previews`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **01** | [Precision Financial Infrastructure](./concepts/01-precision-infrastructure/index.html) | Stripe + Mercury | `#FFFFFF` / `#F6F9FC` · Cobalt `#0055FF` | `Manrope` · `DM Sans` · `IBM Plex Mono` | POS -> Loan -> Daily Branch Ledger flow switcher |
| **02** | [Shop-Floor Operational Command](./concepts/02-shop-floor-command/index.html) | Square + Toast | `#FFFFFF` / `#F7F5F2` · Electric `#006AFF` | `Outfit` · `Work Sans` · `JetBrains Mono` | Touch-POS SKU register, thermal receipt & Wi-Fi drop queue |
| **03** | [Cashflow & Leakage Control](./concepts/03-cashflow-control/index.html) | Ramp + Wise Business | `#FFFFFF` / `#F4F2EF` · Citron `#E4F222` | `Archivo` · `Instrument Sans` · `IBM Plex Mono` | 10-second daily profit & shrinkage recovery calculator |
| **04** | [Anti-Bloat Ownership Manifesto](./concepts/04-ownership-manifesto/index.html) | Once Campfire + Basecamp | `#FAF7F2` / `#F2EDE4` · Vermilion `#D9381E` | `Newsreader` · `Public Sans` · `JetBrains Mono` | Live business-rule toggles rewriting a system spec sheet |
| **05** | [Dark Precision Telemetry](./concepts/05-dark-telemetry/index.html) | Linear + Midday Dark | `#090A0C` / `#101216` · Sky Cyan `#38BDF8` | `Sora` · `IBM Plex Sans` · `JetBrains Mono` | Keyboard/tab ERP console & loan/audit row inspector |
| **06** | [Swiss Bank-Ledger Grid](./concepts/06-swiss-ledger/index.html) | Architectural Grid + Private Banking | `#F3F1EC` / `#10241B` · Forest `#135D3A` | `Bricolage Grotesque` · `IBM Plex Sans` · `IBM Plex Mono` | `0px` loan amortization & shift cash-drawer balance sheet |

---

### Concept 01 — Precision Financial Infrastructure

- **Entrypoint & Config:** [Live Concept HTML](./concepts/01-precision-infrastructure/index.html) · [Tailwind Token Config](./concepts/01-precision-infrastructure/tailwind.config.js)
- **Benchmark DNA & Buyer Fit:** `Stripe + Mercury` — Built for growing multi-branch retailers, wholesale distributors, and microfinance/pawn networks that prioritize peak-hour uptime and clean accounting reconciliation.
- **Hex Token System:**
  - **Surfaces:** Canvas `#FFFFFF` · Recessed Band `#F6F9FC` · Elevated Card `#FFFFFF` · Dark Navy Contrast `#0A2540` (`800`: `#103152`, `700`: `#1B436B`)
  - **Inks:** Primary `#0A2540` · Secondary `#425466` · Muted `#697386` · Inverse `#FFFFFF` / `#ADBDCC`
  - **Accents & Semantic Status:** Primary Cobalt `#0055FF` (hover `#0044CC`, tint `#EBF3FF`) · Positive `#046C4E` (dot `#0E9F6E`, tint `#ECFDF5`) · Warning `#B45309` (dot `#D97706`, tint `#FFFBEB`) · Risk `#DC2626` (tint `#FEF2F2`)
- **Google Font Pairing:** Display `Manrope` (`300`, `600`, `700`) · Body `DM Sans` (`400`, `500`) · Mono `IBM Plex Mono` (`400`, `500`)
- **Corner & Border Grammar:** `1px solid #E3E8EE` hairline dividers, `6px` controls (`rounded-control`), `12px` application frames (`rounded-frame`), `9999px` status badges, and navy-tinted chromatic elevation (`0 12px 28px -8px rgba(10, 37, 64, 0.12)`).
- **Section 3 Simulator Mechanics:** **Multi-Module Architecture Switcher (`POS Terminal` / `Loan Schedule` / `Daily Profit Ledger`)** — switch branches, toggle `USD Only` vs. `Dual USD + KHR (4,050 ៛)`, and trigger simulated counter sales or loan repayments that append directly into the reconciled branch profit ledger.

![Concept 01 — Precision Financial Infrastructure](./docs/screenshots/concept-01.png)

---

### Concept 02 — Shop-Floor Operational Command

- **Entrypoint & Config:** [Live Concept HTML](./concepts/02-shop-floor-command/index.html) · [Tailwind Token Config](./concepts/02-shop-floor-command/tailwind.config.js)
- **Benchmark DNA & Buyer Fit:** `Square + Toast` — Tailored to busy retail counters, mini-marts, pharmacies, and pawn desks focused on barcode checkout speed, stock deduction accuracy, and uninterrupted operation during internet outages.
- **Hex Token System:**
  - **Surfaces:** Canvas `#FFFFFF` · Counter Stone `#F7F5F2` · Secondary Panel `#EDE9E3` · Hardware Dark `#161514`
  - **Inks:** Primary `#141312` · Secondary `#4A4744` · Muted `#76716B` · Inverse `#FFFFFF`
  - **Accents & Semantic Status:** Primary Electric Blue `#006AFF` (hover/ink `#0052CC`, soft `#E6F0FF`) · Urgent Signal Orange `#FF4C00` (accessible ink/fill `#B83200`) · Offline Safe `#15803D` · Queue Amber `#B45309`
- **Google Font Pairing:** Display `Outfit` (`600`, `700`) · Body `Work Sans` (`400`, `500`, `600`) · Mono `JetBrains Mono` (`500`)
- **Corner & Border Grammar:** Flat daylight surface alternation with `1px solid #DDD8D0` structural rules and zero heavy drop shadows; `9999px` pill CTAs, `12px` touch SKU tiles (`rounded-tile`), and `20px` terminal frames (`rounded-frame`).
- **Section 3 Simulator Mechanics:** **Live Touch-POS Register, Thermal Receipt & Offline Wi-Fi Drop Simulator** — tap real catalog SKUs to update cart quantities and live warehouse stock, apply audited discounts, test mixed `USD + KHR` cash tenders or Bakong `KHQR` verification, toggle **Simulate Wi-Fi Drop** to queue encrypted offline receipts locally, and batch-sync on reconnect.

![Concept 02 — Shop-Floor Operational Command](./docs/screenshots/concept-02.png)

---

### Concept 03 — Cashflow & Leakage Control

- **Entrypoint & Config:** [Live Concept HTML](./concepts/03-cashflow-control/index.html) · [Tailwind Token Config](./concepts/03-cashflow-control/tailwind.config.js)
- **Benchmark DNA & Buyer Fit:** `Ramp + Wise Business` — Engineered for ROI-driven owners determined to stop unapproved cashier voids, recover overdue loan installments automatically, and read daily net branch profit in 10 seconds.
- **Hex Token System:**
  - **Surfaces:** Canvas `#FFFFFF` · Warm Stone `#F4F2EF` · Card `#FCFBFA` · Dark Footer/CTA Band `#181715`
  - **Inks:** Primary `#0C0A08` · Hushed Split-Headline Ink `rgba(12, 10, 8, 0.62)` · Muted `#6E6A65` · Inverse `#FFFFFF`
  - **Accents & Semantic Status:** Primary Electric Citron `#E4F222` (hover `#D4E312`, paired strictly with `#0C0A08` dark ink) · Verified Savings Forest `#11693E` (soft `#EBF5EF`, border `#B8DEC8`) · Overdue Alert `#C81E1E` (soft `#FDF0F0`, border `#F2C2C2`)
- **Google Font Pairing:** Display `Archivo` (`500`, `600`, `-0.03em`) · Body `Instrument Sans` (`400`, `500`, `600`) · Mono `IBM Plex Mono` (`400`, `500`)
- **Corner & Border Grammar:** Border-first flat financial architecture (`1px solid #D6D2CC` outer borders, dashed inner ledger dividers, zero ambient shadows); `8px` buttons/inputs (`rounded-btn`) and `10px` grid panels (`rounded-panel`).
- **Section 3 Simulator Mechanics:** **10-Second Daily Profit & Shrinkage Recovery Simulator** — adjust daily transaction volume and active loan accounts via range sliders/steppers, switch industry presets, and toggle 4 anti-leakage rules (manager PIN on voids, automated Telegram loan reminders, blind shift drawer lock, stock reorder alerts) to compute monthly recovered `USD` / `KHR` cashflow and update a live *Owner's 10-Second Evening Close* card.

![Concept 03 — Cashflow & Leakage Control](./docs/screenshots/concept-03.png)

---

### Concept 04 — Anti-Bloat Ownership Manifesto

- **Entrypoint & Config:** [Live Concept HTML](./concepts/04-ownership-manifesto/index.html) · [Tailwind Token Config](./concepts/04-ownership-manifesto/tailwind.config.js)
- **Benchmark DNA & Buyer Fit:** `Once Campfire + Basecamp` — Written as a plainspoken editorial letter for business owners tired of recurring per-seat SaaS fees, rigid foreign software templates, and unaccountable freelancers.
- **Hex Token System:**
  - **Surfaces:** Editorial Paper `#FAF7F2` · Highlight Band `#F2EDE4` · Proof Sheet `#FFFFFF` · Sticky Action Card `#161616`
  - **Inks:** Deep Ink `#161412` · Secondary `#4A453E` · Muted `#787166` · Inverse `#FAF7F2`
  - **Accents & Semantic Status:** Primary Signal Vermilion `#D9381E` (hover `#B92B14`) · Ownership Forest `#1B6B3A` (soft `#EAF4EE`) · Editorial `<mark>` Highlight `#FFF3A8`
- **Google Font Pairing:** Display Serif `Newsreader` (`400`, `500`, `600`, italic `400`) · Body `Public Sans` (`400`, `500`, `600`) · Mono `JetBrains Mono` (`400`, `500`)
- **Corner & Border Grammar:** `2px solid #161412` editorial section rules paired with `1px solid #D9D2C5` specification tables, hard-offset tactile shadows (`0 4px 0 #161412` and `0 4px 0 #8F1E0C`), and crisp `4px–6px` utilitarian corners.
- **Section 3 Simulator Mechanics:** **Interactive Business-Rule Configurator & Live System Spec Sheet** — toggle `Reducing-Balance` vs. `Flat` interest formulas, `Dual-Currency KHR Rounding`, `2-Step Warehouse Transfer Approval`, and `Owner Telegram Void Alerts`, fire a simulated void event, and copy the active rule specification straight into the Section 7 inquiry form.

![Concept 04 — Anti-Bloat Ownership Manifesto](./docs/screenshots/concept-04.png)

---

### Concept 05 — Dark Precision Telemetry

- **Entrypoint & Config:** [Live Concept HTML](./concepts/05-dark-telemetry/index.html) · [Tailwind Token Config](./concepts/05-dark-telemetry/tailwind.config.js)
- **Benchmark DNA & Buyer Fit:** `Linear + Midday Dark` — Designed for tech-forward SME directors, multi-warehouse wholesalers, and lending operations teams who evaluate ERP and loan software on auditability, speed, and engineering discipline.
- **Hex Token System:**
  - **Surfaces:** Floor `#090A0C` · Primary Surface `#101216` · Elevated Panel `#16191F` · Active/Hover `#1D2129`
  - **Inks:** Mercury White `#F4F6F8` · Secondary `#B0B7C3` · Tertiary `#7B8494`
  - **Accents & Semantic Status:** Crisp Sky Cyan `#38BDF8` (hover `#0EA5E9`, strictly zero purple/violet gradients) · Telemetry Emerald `#22C55E` · Telemetry Amber `#F59E0B` · Telemetry Alert `#EF4444`
- **Google Font Pairing:** Display `Sora` (`400`, `500`, `600`) · Body `IBM Plex Sans` (`400`, `500`) · Mono `JetBrains Mono` (`400`, `500`)
- **Corner & Border Grammar:** Stepped dark surface ladder separated by `1px solid rgba(255, 255, 255, 0.08)` hairlines (hover `rgba(255, 255, 255, 0.16)`), flat `shadow-none` cards, `6px` control buttons (`rounded-btn`), and `10px` console frames (`rounded-bento`).
- **Section 3 Simulator Mechanics:** **Keyboard/Tab-Driven ERP & Loan Amortization Telemetry Inspector** — switch between `Branch POS Feed`, `Loan Portfolio & Delinquency`, and `Stock & Audit Log`, toggle `USD + KHR` vs. `USD Only`, and click or arrow-key across live records (`POS-8891`, `LN-2048`, `AUD-0419`) to inspect line-item receipts, repayment schedules, PIN overrides, and AES-256 backup checksums.

![Concept 05 — Dark Precision Telemetry](./docs/screenshots/concept-05.png)

---

### Concept 06 — Swiss Bank-Ledger Grid

- **Entrypoint & Config:** [Live Concept HTML](./concepts/06-swiss-ledger/index.html) · [Tailwind Token Config](./concepts/06-swiss-ledger/tailwind.config.js)
- **Benchmark DNA & Buyer Fit:** `Architectural Grid + Private Banking` — Crafted for conservative pawnshop owners, microfinance directors, gold/jewelry merchants, and B2B distributors who trust explicit SLAs and bank-grade tabular schedules over marketing theater.
- **Hex Token System:**
  - **Surfaces:** Warm Limestone `#F3F1EC` · Crisp Ledger Sheet `#FFFFFF` · Structural Header `#EAE6DD` · Deep Banknote Dark `#10241B`
  - **Inks:** Ink Black `#111613` · Secondary `#3D4741` · Muted `#4B554F` · Inverse `#F3F1EC` (muted `#B9C7BF`)
  - **Accents & Semantic Status:** Banknote Forest `#135D3A` (hover `#0D462B`, tint `#E7EFEA`) · Muted Brass `#B4832E` (ink `#765214`, tint `#F5EFE2`) · Overdue/Risk `#B91C1C` (tint `#FCEAEA`)
- **Google Font Pairing:** Display `Bricolage Grotesque` (`600`, `700`) · Body `IBM Plex Sans` (`400`, `500`) · Mono `IBM Plex Mono` (`400`, `500`)
- **Corner & Border Grammar:** Exposed `1px solid #CBC5B9` architectural gridlines (`#274235` on dark banknote sections), **strict `0px` (`rounded-none`) geometry** across every cell, button, and input, and `shadow-none` zero-elevation discipline.
- **Section 3 Simulator Mechanics:** **Dual-Tab Loan Amortization Schedule & Shift Cash-Drawer Balance Sheet** — calculate exact `Daily` / `Weekly` / `Monthly` loan schedules (`Reducing-Balance` vs. `Flat` interest, grace/penalty rules, and dual-currency installment totals) or reconcile a shift cash drawer across counted `USD` bills, `KHR` notes, and Bakong `KHQR` settlements with live over/short variance detection.

![Concept 06 — Swiss Bank-Ledger Grid](./docs/screenshots/concept-06.png)

---

## Repository Layout & Centralized Config

```text
BayonSolution/
├── index.html                        # Root Showcase Gallery & Concept Comparison Studio
├── app.js                            # Gallery category filters, funnel drawer & Quick Preview modal
├── src.css                           # Root Tailwind CSS input
├── styles.css                        # Compiled & minified root stylesheet
├── tailwind.config.js                # Root Comparison Studio token configuration
├── PRODUCT.md                        # Brand positioning, Cambodia workflows & 7-section funnel spec
├── package.json                      # npm scripts (build:css, serve) & Tailwind v3.4.19
├── shared/
│   ├── bayon-config.js               # Centralized brand, Telegram, phone, location & KHR FX config
│   └── concept-switcher.js           # Floating keyboard-accessible switcher (hidden on ?clean=1)
├── scripts/
│   ├── build-all-css.mjs             # Compiles Tailwind CSS across root + all 6 concept directories
│   └── serve.mjs                     # Zero-dependency static HTTP server (defaults to port 4173)
├── concepts/
│   ├── 01-precision-infrastructure/  # index.html, app.js, src.css, styles.css, tailwind.config.js
│   ├── 02-shop-floor-command/        # index.html, app.js, src.css, styles.css, tailwind.config.js
│   ├── 03-cashflow-control/          # index.html, app.js, src.css, styles.css, tailwind.config.js
│   ├── 04-ownership-manifesto/       # index.html, app.js, src.css, styles.css, tailwind.config.js
│   ├── 05-dark-telemetry/            # index.html, app.js, src.css, styles.css, tailwind.config.js
│   └── 06-swiss-ledger/              # index.html, app.js, src.css, styles.css, tailwind.config.js
└── docs/
    └── screenshots/                  # Verified 1440x900 PNG captures (gallery.png, concept-01..06.png)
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
