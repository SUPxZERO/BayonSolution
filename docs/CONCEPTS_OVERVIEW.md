# BayonSolution — Master Design System & Concept Encyclopedia (v2)

> **Studio:** BayonSolution · Toul Tom Poung, Chamkarmon, Phnom Penh, Cambodia  
> **Domain:** Custom B2B Business Software (Point of Sale, Loan & Pawn Ledgers, Custom Warehouse ERP)  
> **Primary Channels:** Telegram [`@BayonSolution`](https://t.me/BayonSolution) · Phone [`+855 12 888 999`](tel:+85512888999) · Showcase Hub [`../index.html`](../index.html)

---

## 1. Executive Overview & Shared Commercial Core

BayonSolution builds custom operational software for growing Cambodian SMEs, multi-branch retailers, pharmacies, pawn/micro-loan operators, and wholesale distributors upgrading from brittle Excel workbooks, Telegram/WhatsApp receipt screenshots, and paper ledgers. Every one of the six design concepts in this repository markets the **exact same core product capabilities, local financial rules, and consultation-first commercial model**—differentiated deliberately by brand temperament, visual silhouette, and interactive proof so founders can choose the interface grammar that matches how they run their business.

### 1.1 Cambodia-First Operational & Financial Core

| Capability Pillar | Operational Scope | Local Technical Mechanics |
| :--- | :--- | :--- |
| **Dual-Currency Ledger (`USD` + `KHR`)** | Mixed-tender checkout (pay part `$`, part `៛`), split drawer reconciliation, and branch P&L reporting | Configurable daily FX rate defaulting to **`1 USD = 4,050 ៛`**, deterministic `100 ៛` rounding trace, and `tabular-nums` column alignment on every monetary figure |
| **Local Payment Rails** | Counter and remote payment verification without manual screenshot guessing | Native **Bakong KHQR** verification tags alongside **ABA**, **ACLEDA**, **Wing**, and physical cash-drawer blind shift counts |
| **POS & Inventory Control** | Fast barcode/touch counter checkout, multi-branch SKU sync, and warehouse transfer approvals | Local encrypted **offline queue** resilience during fiber/Wi-Fi drops, manager PIN (`4050` in interactive demos) void/discount locks, and zero-deletion audit trails |
| **Loan & Pawn Management** | Gold, moto, and collateral tracking with daily, weekly, or monthly amortization schedules | Flat vs. reducing-balance formulas, late-fee triggers, collector accountability logs, and automated **Telegram / SMS** overdue borrower reminders |
| **Custom ERP & Owner Close** | Supplier POs, inter-branch dispatch locks, custom Khmer/English 80mm thermal receipts, and evening close | Automated **19:00 Owner Telegram Close** summaries reconciling POS drawers, KHQR receipts, and loan collections in under 10 seconds |

### 1.2 Hybrid Commercial & Pricing Model (Zero Public Price Tags)

- **Consultation-First Scoping:** BayonSolution enforces a **strict zero-public-pricing rule**—no `$X/month` tiers, per-seat fees, or generic SaaS packages appear anywhere across the six concepts or the showcase gallery.
- **One-Time Custom Build + Migration:** Discovery at the customer's counter in Phnom Penh, Excel/paper ledger migration, bespoke rule engineering, and on-site staff training are scoped to branch count and operational complexity.
- **Optional Support & Backup SLA:** Ongoing cloud/local NAS snapshot backups, daily rate/template updates, and rapid Phnom Penh Telegram/on-site support are offered as an optional maintenance retainer rather than perpetual software rent.

### 1.3 Strict 7-Section B2B Conversion Funnel

Every concept follows a disciplined 7-section psychological progression (`#hero` → `#solutions` → `#previews` → `#process` → `#why-us` → `#about` → `#contact`), while giving each brand a non-cloned layout rhythm inside those sections:

1. **`#hero` — 5-Second Value & Interactive Proof:** Immediate Cambodian multi-branch promise, dual-currency (`4,050 ៛`) grounding, primary consultation CTA + Telegram access, and an above-the-fold interactive hook tailored to the concept's DNA.
2. **`#solutions` — Operational Pain -> Financial Control:** Translates shop-floor chaos (staff voids, unalerted overdue loans, Excel drift, stock shrinkage) into concrete, enforceable software rules.
3. **`#previews` — Interactive Software Simulator:** Vanilla JS + HTML + Tailwind live working widget (`tabular-nums`, keyboard-accessible controls, ARIA states) letting skeptical owners test real workflows before booking a call.
4. **`#process` — Predictable 4-Stage Rollout:** Clear path from workflow discovery and Excel import to staging verification, staff training, and go-live cutover.
5. **`#why-us` — Risk Reversal & Continuity:** Proves offline queue failover, nightly dual backups, tamper-evident audit trails, and direct Phnom Penh engineering accountability.
6. **`#about` — Human Studio Ownership:** Grounds trust in Toul Tom Poung, Chamkarmon, Phnom Penh with data-export ownership guarantees and zero hostage contracts.
7. **`#contact` — Low-Friction 4-Field Lead Capture:** Direct Telegram (`@BayonSolution`) and phone (`+855 12 888 999`) links beside a 4-field consultation form (*Business Name*, *Business Type / Branch Count*, *Primary Pain / Workflow*, *Telegram or Phone Number*).

### 1.4 Non-Negotiable Craft Floor

- **Zero AI Slop:** Zero purple/lavender/violet gradients, zero glowing radial hero halos, zero decorative status-pill clutter above headings, and zero generic 3-column icon-box filler grids.
- **Accessible Typography & Contrast:** Body copy `>= 16px`, `>= 4.5:1` WCAG AA contrast on all text/muted ink tokens, `tabular-nums` on every price, Riel conversion, loan installment, and SKU quantity, `min-h-[44px]` touch targets on interactive controls, and `prefers-reduced-motion` safety on all animations.
- **Single-System Discipline:** Each concept maintains one neutral surface system (`90–95%` of pixels), one primary action accent, one border/elevation grammar, and one corner-radius system.

### 1.5 Shared Static Architecture & Zero-Build Serving

- **Central Configuration (`shared/bayon-config.js`):** Defines `BAYON_CONFIG` (`brand`, `location`, `telegramUrl`, `telegramHandle`, `phoneDisplay`, `phoneHref`, `khrRate: 4050`, and the 6 concept metadata entries).
- **Floating Switcher (`shared/concept-switcher.js`):** Injects `#bayon-concept-switcher` across pages (`?clean=1` disables it for clean screenshots and print verification), storing collapse state in `sessionStorage` (`bayon_switcher_collapsed`).
- **Isolated Tailwind Compilation:** Each concept compiles its own `src.css` + `tailwind.config.js` (using `path.join(__dirname, 'index.html')` and `path.join(__dirname, 'app.js')`) to minified `styles.css` with zero cross-concept CSS bleed.
- **Local Preview & Spec Server (`scripts/serve.mjs`):** Serves static HTML, CSS, JS, images, and `.md` specification files (`text/markdown; charset=utf-8` on port `4173` by default) so the Root Showcase Gallery can fetch and render `DESIGN.md` and `CONCEPTS_OVERVIEW.md` in-browser.

---

## 2. Master Design Token Matrix (Concepts `01–06`)

All hex codes, font families, border rules, radii, and shadows below are verified directly against each concept's `tailwind.config.js`, `src.css`, and `<head>` Google Fonts imports.

### 2.1 Surfaces, Inks & Accents

| Token Role | `01` Precision Infra | `02` Shop-Floor Command | `03` Cashflow Control | `04` Ownership Manifesto | `05` Dark Telemetry | `06` Swiss Ledger |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Canvas** | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FAF7F2` (Paper) | `#090A0C` (Floor) | `#F3F1EC` (Limestone) |
| **Secondary Surface** | `#F6F9FC` (Recessed) | `#F7F5F2` / `#EDE9E3` | `#F4F2EF` / `#FCFBFA` | `#F2EDE4` / `#FFFFFF` | `#101216` / `#16191F` | `#FFFFFF` / `#EAE6DD` |
| **Contrast / Active Band** | `#0A2540` (Deep Navy) | `#161514` (Hardware Rig) | `#181715` (Dark Band) | `#161616` (Action Card) | `#1D2129` (Active Row) | `#10241B` (Banknote) |
| **Primary Ink** | `#0A2540` | `#141312` | `#0C0A08` | `#161412` | `#F4F6F8` (Mercury) | `#111613` |
| **Secondary Ink** | `#425466` | `#4A4744` | `rgba(12,10,8,0.62)` | `#4A453E` | `#B0B7C3` | `#3D4741` |
| **Muted / Tertiary Ink** | `#697386` | `#76716B` | `#6E6A65` | `#5C554B` *(v2 AA; v1 `#787166`)* | `#8E97A8` *(v2 AA; base `#7B8494`)* | `#4B554F` / `#B9C7BF` (inv) |
| **Primary Accent** | `#0055FF` (hover `#0044CC`) | `#006AFF` (ink/hover `#0052CC`) | `#E4F222` (hover `#D4E312`) | `#D9381E` (hover `#B92B14`) | `#38BDF8` (hover `#0EA5E9`) | `#135D3A` (hover `#0D462B`) |
| **Accent Soft / Companion** | `#EBF3FF` | `#E6F0FF` / `#FF4C00` (`#B83200` ink) | `#0C0A08` ink on Citron | `#FFF3A8` (`<mark>`) | `rgba(56,189,248,0.25)` | `#E7EFEA` / `#B4832E` (`#765214` ink) |
| **Positive / Safe** | `#046C4E` / `#0E9F6E` | `#15803D` | `#11693E` (`#EBF5EF` soft) | `#1B6B3A` (`#EAF4EE` soft) | `#22C55E` | `#135D3A` |
| **Warning / Risk** | `#B45309` / `#DC2626` | `#B45309` / `#B83200` | `#C81E1E` (`#FDF0F0` soft) | `#D9381E` / `#B92B14` | `#F59E0B` / `#EF4444` | `#B4832E` / `#B91C1C` |

### 2.2 Borders, Radii, Elevation & Google Font Pairings

| Structural Dimension | `01` Precision Infra | `02` Shop-Floor Command | `03` Cashflow Control | `04` Ownership Manifesto | `05` Dark Telemetry | `06` Swiss Ledger |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Border / Rule Grammar** | `1px solid #E3E8EE` hairlines | `1px solid #DDD8D0` + surface alternation | `1px solid #D6D2CC` + dashed inner rows | `2px solid #161412` rules + `1px solid #D9D2C5` | `1px solid rgba(255,255,255,0.08)` (`0.16` hover) | Exposed `1px solid #CBC5B9` (`#274235` dark) |
| **Corner Radius** | `6px` controls, `12px` frames, `9999px` badges | `9999px` pill CTAs, `12px` tiles, `20px` rig | `8px` buttons/inputs, `10px` panels | `4px–6px` utilitarian corners (`5px` btns) | `6px` buttons, `10px` bento frames | **Strict `0px` (`rounded-none`) globally** |
| **Elevation / Shadow** | Chromatic navy: `0 12px 28px -8px rgba(10,37,64,0.12)` | Zero heavy shadows; serrated `.thermal-edge-bottom` | Flat (`shadow-none`), border-first | Stepped paper: `0 4px 0 #161412` (`#8F1E0C` vermilion) | Flat cards (`shadow-none`); modal depth only | **Zero drop shadows (`box-shadow: none`)** |
| **Display Font** | `Manrope` (`300`, `600`, `700`) | `Outfit` (`600`, `700`, `-0.03em`) | `Archivo` (`500`, `600`, `-0.03em`) | `Newsreader` (`400`, `500`, `600`, italic) | `Sora` (`400`, `500`, `600`, `-0.025em`) | `Bricolage Grotesque` (`600`, `700`) |
| **Body Font** | `DM Sans` (`400`, `500`) | `Work Sans` (`400`, `500`, `600`) | `Instrument Sans` (`400`, `500`, `600`) | `Public Sans` (`400`, `500`, `600`) | `IBM Plex Sans` (`400`, `500`) | `IBM Plex Sans` (`400`, `500`) |
| **Mono Font (`tabular-nums`)** | `IBM Plex Mono` (`400`, `500`) | `JetBrains Mono` (`500`) | `IBM Plex Mono` (`400`, `500`) | `JetBrains Mono` (`400`, `500`) | `JetBrains Mono` (`400`, `500`) | `IBM Plex Mono` (`400`, `500`) |

### 2.3 Contrast & Accessibility Hardening Across v2

- **Concept `02` Accessible Accent Split:** Keeps vivid `#006AFF` and `#FF4C00` for high-visibility hardware indicators/buttons while enforcing `electric-ink: #0052CC` and `signal-ink` / `signal-fill: #B83200` on text/links for `>= 4.5:1` AA legibility on `#FFFFFF` and `#F7F5F2`.
- **Concept `03` Two-Tone Headline Contrast:** Replaces washed-out gray secondary headline lines with `#0C0A08` + `#11693E` forest green, and pairs `#E4F222` citron exclusively with `#0C0A08` ink.
- **Concept `04` Paper Muted Ink Upgrade:** Darkens `muted` from v1 `#787166` (`~4.18:1` on `#F2EDE4`) to **`#5C554B`** (`~5.9:1` on `#F2EDE4`) and constrains vermilion copy links to `#B92B14` (`>= 5.65:1`).
- **Concept `05` Dark Panel Readability:** Raises elevated panel secondary/tertiary text on `#16191F` to `#8E97A8` / `#B0B7C3` (`>= 4.5:1`) with explicit `focus-visible` `2px solid #38BDF8` rings.
- **Concept `06` Limestone & Brass Ink Discipline:** Reserves `#B4832E` brass for borders/SVG seals and uses `brass.ink: #765214` + `ink.muted: #4B554F` for crisp contrast on `#F3F1EC` and `#EAE6DD`.

---

## 3. Design Silhouette, Shape & Focal-Point Taxonomy

In v1, five of the six concepts shared a similar 2-column hero split and sticky SaaS navbar, while Concept `05` left over half of the `1440×900` first viewport empty. In **v2**, every concept breaks out of that template with a **bespoke navigation bar, distinct hero silhouette, authentic UI shape language, and immediate above-the-fold interactivity**.

| Concept | v2 Navbar Pattern | v2 Hero Silhouette (`1440×900`) | Shape & Edge Language | Primary Focal Point |
| :--- | :--- | :--- | :--- | :--- |
| **01 · Precision Infra** | 4 focused links + `1 USD = 4,050 ៛` mono pill + `6px` CTA | **5/7 Settlement Topology Stage** over hairline architectural grid (`#EBF3FF` tint) | `6px` controls, `12px` frames, chromatic navy shadow | Animated SVG branch-to-HQ routing diagram + floating Anomaly Guard card + rail pills |
| **02 · Shop-Floor Command** | `TTP Hardware Lab` dot indicator + 4 plain links + pill CTAs | **Tactile Matte-Black Hardware Rig (`#161514`)** + 80mm thermal receipt slot | `9999px` pill buttons, `12px` POS tiles, `20px` bezel, serrated thermal tear edge | 1-tap quick-ring SKU buttons updating live sliding thermal receipt + Bakong KHQR pulse |
| **03 · Cashflow Control** | Slim header + `1 USD = 4,050 ៛ · Phnom Penh` chip + `#E4F222` citron CTA | **5/7 Asymmetric ROI Command Stage** (no static checklist card) | `8px`/`10px` flat border-first panels + dashed ledger rows | Interactive *Excel + Chat vs. Bayon Control* exposure board + Wise-style currency split bar |
| **04 · Ownership Manifesto** | **Editorial Dispatch Masthead** (`2px solid #161412` bottom rule, no SaaS clutter) | **Centered Single-Column Broadsheet** (`max-w-[760px]` `Newsreader` letter) | `2px` editorial ink borders, `0 4px 0 #161412` stepped shadows, `<mark>` highlights | Signed letter + 3-tab *"Redline the SaaS Trap"* card with vermilion strikethroughs |
| **05 · Dark Telemetry** | Dark bar + **`Ctrl+K` Command Palette pill** + `4,050 ៛ · 4 Nodes` badge | **Command-First Header + Layered Perspective Dark ERP Console** above the fold | Stepped dark surfaces (`#090A0C` → `#1D2129`), `1px rgba(255,255,255,0.08)` hairlines | Live Phnom Penh branch event stream (`Pause/Live`, `Simulate Void PIN`, `Offline Sync`) |
| **06 · Swiss Ledger** | Serialized index links (`02–07`) + `SPEC 0PX` badge + full-width FX ticker strip | **Full-Width Serialized Private-Banking Dossier (`FOLIO BS-06`)** (`8/4` inside `0px` frame) | Strict `0px` corners everywhere, exposed `1px solid #CBC5B9` gridlines, zero shadows | Live FX / 70% Gold LTV ticker strip + verifiable geometric SVG SLA Seal & Stamp switcher |

### 3.1 Architecture & Brand Lineage Diagram

```mermaid
flowchart LR
  Core["BayonSolution Shared Core (USD/KHR 4,050 ៛ · Bakong KHQR · Quote-Only)"] --> C1["01 Precision Infra (Stripe + Mercury)"]
  Core --> C2["02 Shop-Floor Command (Square + Toast + Shopify POS)"]
  Core --> C3["03 Cashflow Control (Ramp + Wise Business)"]
  Core --> C4["04 Ownership Manifesto (Once Campfire + Basecamp)"]
  Core --> C5["05 Dark Telemetry (Linear + Midday Dark)"]
  Core --> C6["06 Swiss Ledger (Swiss Private Banking 0px)"]

  C1 --> S1["5/7 Topology SVG + Branch Rail Ledger"]
  C2 --> S2["Hardware Counter Rig + Serrated 80mm Receipt"]
  C3 --> S3["Asymmetric ROI Exposure + 19:00 Telegram Close"]
  C4 --> S4["760px Editorial Letter + Paper Rule Binder"]
  C5 --> S5["Ctrl+K Palette + Layered Branch Event Console"]
  C6 --> S6["FX/Gold LTV Ticker + Folio BS-06 A4 Dossier"]
```

### 3.2 Seven-Section Psychological Conversion & Risk-Reversal Flow

```mermaid
flowchart TD
  H["1. #hero: 5-Second Hook + Interactive Proof"] --> SOL["2. #solutions: Shop-Floor Pain to Enforced Software Rule"]
  SOL --> PREV["3. #previews: Hands-On Simulator (USD/KHR 4,050 ៛ + PIN + Offline)"]
  PREV --> PROC["4. #process: 4-Stage Rollout (Discovery -> Design -> Test -> Launch)"]
  PROC --> WHY["5. #why-us: Risk Reversal (Offline Queue + Backups + Local SLA)"]
  WHY --> ABOUT["6. #about: Toul Tom Poung Studio Ownership & Data Export"]
  ABOUT --> CTA["7. #contact: 4-Field Consultation Form + @BayonSolution Telegram"]
```

### 3.3 Silhouette Differentiation & Responsive Collapse Rules

- **`01` Settlement Topology:** Anchors eye-tracking from the light-weight `Manrope` left column across the `#EBF3FF` dotted/grid backdrop into the animated SVG routing paths (`Phnom Penh HQ`, `Siem Reap`, `Battambang`), resting on the overlapping chromatic-shadow Void Guard card. Collapses cleanly to a single vertical topology stack below `lg:`.
- **`02` Tactile Hardware Rig:** Uses high physical contrast (`#F7F5F2` counter stone vs. `#161514` matte hardware rig) and a serrated 80mm paper edge (`.thermal-edge-bottom`) so visitors immediately recognize physical counter software rather than back-office SaaS.
- **`03` Asymmetric Exposure Stage:** Eliminates passive hero checklists entirely; `#0C0A08` + `#11693E` headline urgency directs eyes immediately to the red (`Uncontrolled`) vs. green (`Controlled`) dollar/Riel delta and proportional tender bar.
- **`04` Centered Paper Broadsheet:** Intentionally rejects multi-column SaaS hero chrome in favor of a single `760px` editorial column with `2px solid #161412` ink rules, `<mark>` highlights, and tactile `0 4px 0 #161412` stepped buttons that depress `3px` on `:active`.
- **`05` Layered Command Console:** Eliminates v1's empty dark grid by pulling a wide dark ERP event console directly into the `1440×900` first viewport (`perspective` offset on `lg:`, flat stacked on `390px`), paired with a global `Ctrl+K` / `/` modal.
- **`06` Full-Width `0px` Swiss Dossier:** Enforces `border-radius: 0px` across `.ledger-page *` (preserving the floating switcher), locks every section inside exposed `1px solid #CBC5B9` architectural borders (`max-w-ledger` `1320px`), and adds `@media print` A4 spec styling.

---

## 4. Benchmark DNA & Reference Style Lineage

Twelve primary B2B, POS, fintech, and editorial reference sites—supplemented by secondary operational studies (`brex.com`, `lightspeedhq.com`, `resend.com`)—were torn down to extract structural mechanics without copying surface fluff:

| Benchmark Reference | Signature Mechanic Adopted | BayonSolution v2 Implementation |
| :--- | :--- | :--- |
| **`stripe.com`** | `300`-weight display headings, `#F8FAFD`/`#FFFFFF` clarity, `tabular-nums` settlement flows, chromatic navy shadows, interactive architecture tiles | **Concept `01`:** `Manrope` `300`/`700` display hierarchy, `#F6F9FC` recessed bands, animated SVG branch-to-HQ routing diagram, and live rail-filtered totals |
| **`mercury.com`** | Calm institutional trust bands, progressive product accordions, floating anomaly/reconciliation callout cards, founder speed framing | **Concept `01`:** Overlapping Mercury-style *Anomaly & Void Guard* floating card in `#hero`, clickable Step `01–04` Deliverable Rail, and Ownership & Exit Guarantee matrix |
| **`squareup.com`** | Warm stone `#F7F6F5` + `#000000` contrast, `#006AFF` pill CTAs, offline queue proof, hardware/software separation | **Concept `02`:** Warm stone `#F7F5F2` + `#161514` hardware bezel, `rounded-full` electric blue (`#006AFF` / `#0052CC`) CTAs, and interactive Wi-Fi Drop offline queue |
| **`pos.toasttab.com`** | High-contrast counter hardware durability, color-coded semantic action tokens (`#FF4C00`), `~40s` offline failover proof | **Concept `02`:** Signal orange (`#FF4C00` / `#B83200`) void/overdue alerts, Hardware Readiness Bar (`80mm Thermal`, `HID Scanner`), and *6 PM Rush-Hour Stress Test* console |
| **`shopify.com/pos`** | Interactive 2-pane register where tapping SKU tiles updates live cart & receipt immediately | **Concept `02`:** 1-tap Quick-Ring buttons in `#hero` plus full Touch-POS tile grid with live 80mm receipt & stock deduction in `#previews` |
| **`ramp.com`** | 5-word ROI hook, warm stone `#F4F2F0`, `#0C0A08` + `#E4F222` electric citron CTA discipline, flat border-first cards, waste-recovery math | **Concept `03`:** `#E4F222` citron CTAs paired strictly with `#0C0A08` ink, flat `#FCFBFA` border-first panels, and interactive monthly leakage/recovery ROI calculator |
| **`wise.com`** | Multi-currency transparency, proportional split bars, transparent fee/FX breakdown (`1 USD = 4,050 ៛`) | **Concept `03`:** Wise-style proportional tender split bar (`USD Cash` \| `KHR Drawer` \| `Bakong KHQR`) and stacked recovery bars in `#previews` |
| **`once.com/campfire`** | Blunt anti-SaaS manifesto, `<mark>` highlighter callouts, tactile paper proof cards, anti-subscription ownership thesis | **Concept `04`:** `#FAF7F2` editorial paper, `<mark class="mark-highlight">` `#FFF3A8` callouts, and *"Redline the SaaS Trap"* vermilion strikethrough proof card |
| **`basecamp.com`** | Centered editorial reading column (`Newsreader` serif), plain-English numbered accountability, zero fake enterprise bloat | **Concept `04`:** Single-column `760px` letter masthead, plain-English 4-gate build ledger with Owner Sign-Off gates, and framed *No-Hostage Guarantee* covenant |
| **`linear.app`** | `#08090A` stepped surface ladder, `1px rgba(255,255,255,0.08)` hairlines, zero purple gradients (in our adaptation), `Ctrl+K` command bar, keyboard-first inspection | **Concept `05`:** `#090A0C` → `#1D2129` stepped surfaces, global **`Ctrl+K` / `/` Command Palette Modal**, `J`/`K` + arrow row navigation, and linear 4-phase cycle bar |
| **`midday.ai`** | Calm founder ledger aesthetic, concrete accounting artifacts, strict `0px` (`rounded-none`) spreadsheet geometry, monochrome chart discipline | **Concept `05` (Dark Discipline)** & **Concept `06` (`0px` Ledger):** Stepped telemetry tables in `05`; strict `0px` (`rounded-none`) spreadsheet cells and concrete amortization artifacts in `06` |
| **Swiss Private Banking** | Exposed `1px` architectural gridlines, serif/grotesque + monospace institutional authority, verifiable SLA tolerances, print-ready dossiers | **Concept `06`:** Exposed `#CBC5B9` grid across `#F3F1EC` limestone, `#10241B` banknote dark contrast, geometric SVG SLA seal, `@media print` A4 spec sheet, and serialized `BS-PHN-2026-XXX` reference IDs |

### 4.1 Anti-Patterns Deliberately Excluded

- **No Self-Serve SaaS Pricing Tables:** Unlike Ramp, Square, or Once's fixed `$299` pricing box, BayonSolution strips all public pricing tiers and routes buyers into scoped Phnom Penh consultations.
- **No Purple / Neon Dark-Mode Cliché:** Concept `05` adopts Linear's surface ladder and keyboard rigor while replacing violet/purple glows with restrained Sky Cyan (`#38BDF8`) and flat `shadow-none` hairlines.
- **No Unbounded Bento Filler:** Secondary grids (`#solutions`, `#why-us`) require interactive rule checks, schema drawers, stress-test toggles, or verifiable SLA rows rather than static marketing icons.

---

## 5. Advertising Copy & Interactive "Cool Factor" Comparison

Rather than generic directory descriptions (*"POS, Loan, and ERP Software for Cambodia"*), every v2 concept leads with a **specific Cambodian SME operational urgency hook** and backs it up with hands-on software proof in both `#hero` and `#previews`.

| Concept | v2 `H1` Advertising Hook | Above-the-Fold Interactive Hook (`#hero`) | Section 3 (`#previews`) & Mid-Page Interactive Proof |
| :--- | :--- | :--- | :--- |
| **01 · Precision Infra** | *"Every branch closed, reconciled, and verified before you drive home."* | **Rail Filter Pills** (`All Rails`, `KHQR Only`, `Cash ៛`) recalculating live branch closeout totals + animated SVG routing topology | Multi-Module Switcher (`POS Terminal` / `Loan Schedule` / `Daily Profit Ledger`), KHQR/Cash/ABA breakdown bar, *Simulate Manager Void Check*, *Excel Chaos vs. Bayon Control* toggle, and *Test Fiber Outage & Recovery* |
| **02 · Shop-Floor Command** | *"Ring up mixed USD & Riel in 4 seconds. Lock every void behind your PIN."* | **1-Tap Quick-Ring** (`Angkor Milk $2.40`, `Amoxicillin Strip`, `Pawn #PK-804`) + Bakong KHQR pulse sliding an 80mm thermal receipt | Touch-POS register with **4-digit Manager PIN (`4050`) discount guard**, Hardware Readiness Bar, live Wi-Fi Drop offline queue, *"Test the Enforced Rule"* micro-buttons, and *6 PM Rush-Hour Stress Test* console |
| **03 · Cashflow Control** | *"Recover the $1,400+/mo slipping through your cash drawer and unpaid loans."* | **Uncontrolled (`Excel + Chat`) vs. Controlled (`Bayon System`)** toggle + branch scale (`1` / `3` / `6+`) updating monthly leakage & split bar | 10-Second Daily Profit & Recovery Simulator with *Simulate Unprotected Month* compare, active `aria-pressed` presets, stacked recovery bar, expandable *19:00 Telegram Digest*, and SVG money-flow diagram |
| **04 · Ownership Manifesto** | *"Stop paying monthly SaaS rent for software that breaks on 4,050 ៛ change."* | **3-Tab "Redline the SaaS Trap"** paper card (`Foreign SaaS` \| `Solo Freelancer` \| `Bayon Ownership`) with vermilion strikethroughs & `OWNED` stamps | Custom business-rule toggles stamping `ENFORCED` / `UNPROTECTED` onto a **3-Tab Paper Specification Binder** (`[01 Loan Card]`, `[02 Counter Receipt]`, `[03 Custody & Void Slip]`) + *Copy Rule Spec* to form |
| **05 · Dark Telemetry** | *"Command every branch drawer, loan ledger, and stock bay in real time."* | **Layered Dark ERP Telemetry Console** with live Phnom Penh event stream (`Pause/Live`, `Simulate Void PIN`, `Simulate Offline Sync`) + **`Ctrl+K` Palette** | Keyboard & Tab-Driven ERP Inspector (`J`/`K`, `↑`/`↓`, live ID/branch/PIN search filter, *Simulate New POS Sale*), interactive bento triggers (SVG loan-aging bar, 3-step transfer stepper), and *Verify Backup Hash* |
| **06 · Swiss Ledger** | *"Bank-grade loan, collateral, and POS ledgers — balanced to the Riel."* | **FX / Gold LTV / Riel Parity Ticker Strip** (`$1,000 / $2,500 / $5,000` -> `70% Gold LTV` & `KHR`) + **Verifiable SLA Seal & Stamp Switcher** + `Print Spec Sheet (A4)` | Dual-Mode Loan Amortization & Shift Cash-Drawer Balance Sheet with Cambodian presets (`18K Gold Pawn`, `Moto Collateral`, `Wholesale Bridge`), sector filter, clickable *Verify SLA Target* rows, and serialized `BS-PHN-2026-XXX` brief |

> **Root Showcase Gallery (`/index.html`):** Pairs an executive banner (*"Custom POS, Loan, and ERP Software — Six Brand Directions for Cambodian Operators."*) with a **6-Column True-DNA Interactive Silhouette Strip** above the fold, a **2-Click "Which Concept Fits My Business?" Matcher**, `←`/`→` keyboard cycling inside `#preview-modal`, and an accessible **Design Spec Reader Modal** fetching `/concepts/<slug>/DESIGN.md` and `/docs/CONCEPTS_OVERVIEW.md`.

### 5.1 Keyboard, ARIA & Reduced-Motion Engineering Matrix

All interactive hooks and simulators follow accessible state patterns (`aria-pressed`, `aria-selected`, `aria-expanded`, `Esc` modal dismissal, and `prefers-reduced-motion` fallbacks) without heavy framework dependencies:

| Target | Keyboard & ARIA Mechanics | Reduced-Motion & Print Discipline |
| :--- | :--- | :--- |
| **Root Gallery (`/index.html`)** | `←` / `→` concept cycling in `#preview-modal`; `Esc` closes preview & spec reader modals; focus return on close | Safe HTML-escaped Markdown renderer for `DESIGN.md` & `CONCEPTS_OVERVIEW.md` |
| **01 · Precision Infra** | Tablist ARIA states across `#previews` modules; `aria-pressed` rail pills and scope chips | `scroll-behavior: auto` and static SVG state fallback under `prefers-reduced-motion: reduce` |
| **02 · Shop-Floor Command** | `min-h-[44px]` touch POS tiles; 4-digit PIN (`4050`) discount prompt; `aria-live` receipt totals | Receipt slide animation disabled cleanly under `prefers-reduced-motion` |
| **03 · Cashflow Control** | `aria-pressed` `.sim-preset-btn` highlights + keyboard-accessible range sliders (`.ledger-range`) | Instant number swap when `prefers-reduced-motion: reduce` is active |
| **04 · Ownership Manifesto** | `data-active="true"` & `aria-pressed` on 3-tab Redline & Paper Rule Binder controls | Tactile `translateY` button depression suppressed under `prefers-reduced-motion` |
| **05 · Dark Telemetry** | Global `Ctrl+K` / `Cmd+K` / `/` Command Palette; `Up`/`Down` + `Enter` + `Esc`; `J`/`K` row stepping | Zero backdrop blur lag on low-power devices; flat `shadow-none` cards |
| **06 · Swiss Ledger** | Exposed `1px` grid tabs, `0px` range sliders, and clickable SLA target verification toggles | Dedicated `@media print` A4 formatting for `Print Spec Sheet (A4)` & `Print Consultation Brief` |

---

## 6. Buyer-Fit Selection Guide & Direct Links

### 6.1 Which Concept Fits Which Cambodian SME Buyer?

| Buyer Persona & Operation | Recommended Concept(s) | Why This Visual System Converts Them |
| :--- | :--- | :--- |
| **Multi-branch retail, wholesale distributor, or growing SME** (`3–15` branches) needing consolidated HQ reporting & institutional confidence | **01 · Precision Financial Infrastructure** *(Primary)* · **03 · Cashflow Control** | Deep navy + cobalt precision evokes Stripe/Mercury banking reliability; the SVG branch-to-HQ topology proves multi-branch closeout immediately. |
| **Mini-mart, pharmacy, hardware shop, or busy F&B counter** focused on cashier speed, thermal printers & Wi-Fi resilience | **02 · Shop-Floor Operational Command** *(Primary)* · **01 · Precision Infra** | Daylight warm stone + `#161514` hardware rig speaks the language of scanners, 80mm thermal receipts, and `4,050 ៛` mixed change without corporate jargon. |
| **Skeptical owner fighting staff cash shrinkage, discount abuse & late loan repayments** | **03 · Cashflow & Leakage Control** *(Primary)* · **05 · Dark Telemetry** | High-urgency `$1,400+/mo` leakage framing, red vs. forest before/after exposure meters, and the 19:00 Telegram close hit financial pain directly. |
| **Founder burned by rigid foreign SaaS subscriptions or flaky freelancers** who demands custom loan/invoice rules | **04 · Anti-Bloat Ownership Manifesto** *(Primary)* · **06 · Swiss Ledger** | Plainspoken `Newsreader` editorial letter, redlined SaaS trap card, and *No-Hostage Guarantee* build personal engineering trust from Phnom Penh. |
| **Tech-forward ERP operator, multi-branch MFI ops lead, or logistics manager** living in dashboards and keyboard workflows | **05 · Dark Precision Telemetry** *(Primary)* · **01 · Precision Infra** | Restrained `#090A0C` surface ladder, `Ctrl+K` command palette, `J`/`K` inspector navigation, and live node telemetry signal serious engineering rigor. |
| **Conservative gold/jewelry shop, licensed pawnshop, or micro-lender** prioritizing collateral LTV math & airtight SLAs | **06 · Swiss Bank-Ledger Grid** *(Primary)* · **04 · Ownership Manifesto** | Strict `0px` limestone ledgers, `70%` Gold LTV ticker, verifiable SLA tolerances, and printable A4 dossiers match private-banking conservatism. |

### 6.2 Consultation & Rollout Continuity Across All Concepts

Every concept funnels interested buyers into the same low-friction Phnom Penh onboarding loop:
- **Interactive Scope Pre-Fill:** Clicking scope chips or simulator export buttons (`Use This Profile`, `Copy Rule Spec`, `Ctrl+K -> Contact`) pre-populates `#contact` with the visitor's tested modules without forcing account creation.
- **Zero-Pressure Direct Channels:** Every `#contact` section provides instant **Telegram (`@BayonSolution`)** deep links and direct **Phnom Penh Phone (`+855 12 888 999`)** access from Toul Tom Poung, Chamkarmon.

### 6.3 Deep-Dive Design Specs & Live Concept Entrypoints

| # | Concept Name | Design Engineering Spec (`DESIGN.md`) | Live Interactive Webpage (`index.html`) |
| :---: | :--- | :--- | :--- |
| **00** | **Root Showcase Gallery** | [`docs/CONCEPTS_OVERVIEW.md`](./CONCEPTS_OVERVIEW.md) *(This Encyclopedia)* | [`../index.html`](../index.html) |
| **01** | **Precision Financial Infrastructure** | [`../concepts/01-precision-infrastructure/DESIGN.md`](../concepts/01-precision-infrastructure/DESIGN.md) | [`../concepts/01-precision-infrastructure/index.html`](../concepts/01-precision-infrastructure/index.html) |
| **02** | **Shop-Floor Operational Command** | [`../concepts/02-shop-floor-command/DESIGN.md`](../concepts/02-shop-floor-command/DESIGN.md) | [`../concepts/02-shop-floor-command/index.html`](../concepts/02-shop-floor-command/index.html) |
| **03** | **Cashflow & Leakage Control** | [`../concepts/03-cashflow-control/DESIGN.md`](../concepts/03-cashflow-control/DESIGN.md) | [`../concepts/03-cashflow-control/index.html`](../concepts/03-cashflow-control/index.html) |
| **04** | **Anti-Bloat Ownership Manifesto** | [`../concepts/04-ownership-manifesto/DESIGN.md`](../concepts/04-ownership-manifesto/DESIGN.md) | [`../concepts/04-ownership-manifesto/index.html`](../concepts/04-ownership-manifesto/index.html) |
| **05** | **Dark Precision Telemetry** | [`../concepts/05-dark-telemetry/DESIGN.md`](../concepts/05-dark-telemetry/DESIGN.md) | [`../concepts/05-dark-telemetry/index.html`](../concepts/05-dark-telemetry/index.html) |
| **06** | **Swiss Bank-Ledger Grid** | [`../concepts/06-swiss-ledger/DESIGN.md`](../concepts/06-swiss-ledger/DESIGN.md) | [`../concepts/06-swiss-ledger/index.html`](../concepts/06-swiss-ledger/index.html) |

### 6.4 Verification & Quality Gates

Every concept and the Root Showcase Gallery are built to satisfy static quality checks before release:
- **CSS Compilation:** `npx tailwindcss -c tailwind.config.js -i src.css -o styles.css --minify` per directory with `path.join(__dirname, ...)` content globs.
- **JavaScript Syntax:** `node --check app.js` across all six concepts, root `app.js`, and `scripts/serve.mjs`.
- **Copy & Hygiene Lint:** `copy-lint.mjs` (`0 FAIL`) enforcing banned-buzzword avoidance, zero fixed public prices, and clean UI copy.
- **Responsive Viewport Discipline:** Zero horizontal overflow across `320px`, `390px`, `768px`, and `1440×900` viewports, with `pb-20 sm:pb-10` footer clearance where needed for `#bayon-concept-switcher`.

---

*Verified against `PRODUCT.md`, `shared/bayon-config.js`, `shared/concept-switcher.js`, `scripts/serve.mjs`, and all six `concepts/*/tailwind.config.js` & `src.css` definitions.*
