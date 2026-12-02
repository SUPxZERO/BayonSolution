# Concept 03 — Cashflow & Leakage Control (`DESIGN.md`)

> **Concept Path:** `concepts/03-cashflow-control/`  
> **DNA:** Ramp + Wise Business  
> **Primary Goal:** Stop counter voids, mixed USD/KHR (`4,050 ៛`) Bakong KHQR drift, and missed loan installments — proving monthly ROI above the fold before asking for a 20-minute workflow audit.

---

## 1. Concept Thesis & What It Does

**Thesis:** Growing Cambodian SMEs do not buy "software features"; they buy the immediate recovery of money already leaving their drawers and loan books. Concept 03 frames BayonSolution as a **financial control and anti-leakage operating ledger** rather than a generic software brochure.

What the page delivers operationally:
- **Above-the-fold ROI Exposure Proof (`#hero`):** An interactive **Excel + Group Chat vs. Bayon Control** exposure board lets operators switch branch counts (`1`, `3`, `6+ Branches`) and compare unprotected monthly leakage against Bayon-controlled recovery in simultaneous USD (`$`) and Khmer Riel (`៛` at `1 USD = 4,050 ៛`), paired with a Wise-style daily tender split bar (`USD Cash` | `KHR Drawer` | `Bakong KHQR`).
- **19:00 Close Architecture (`#solutions`):** A `1 + 3` Ramp-style fault-line audit grid anchored by an inline SVG 3-node money-flow diagram (`POS Counter` + `Bakong KHQR` + `Collector App` -> `Verified 10-Second Digest`).
- **Interactive Recovery & Evening Close Simulator (`#previews`):** Defaults to an **unprotected (`0 of 4`)** baseline so the monthly leakage cost is visceral on load, then lets the owner toggle `[Without Controls (Current Risk)]` vs. `[With Bayon Controls]`, adjust daily transactions and active loan accounts, inspect a Wise-style stacked recovery bar, preview the live `19:00 Telegram Digest` slip, and push their profile straight into the `#contact` consultation form.
- **Commercial Discipline (`#about` & `#contact`):** Zero fixed public package prices (`$X/mo` never appears). Every build is scoped individually in Toul Tom Poung, Chamkarmon, Phnom Penh via a 20-minute workflow audit and 4-field Telegram/phone brief.

---

## 2. Benchmark DNA (`ramp.com` + `wise.com`)

| Benchmark Source | Borrowed Structural & Visual Grammar | BayonSolution Concept 03 Expression |
| :--- | :--- | :--- |
| **Ramp (`ramp.com`)** | Crisp white + warm stone alternating surfaces, high-contrast black ink (`#0C0A08`), electric citron (`#E4F222`) action triggers, flat `1px` borders with zero drop shadows, and ROI-first copy ("Stop wasting time and money"). | White (`#FFFFFF`) and warm stone (`#F4F2EF`) section rhythm; electric citron `#E4F222` primary buttons (`Audit My Cashflow`, `Book Leakage Audit`, `Use This Profile in Consultation Form`); fault-line `Before -> After` chips; `4-Gate Cutover Timeline` and sticky-left `Financial Control Ledger`. |
| **Wise Business (`wise.com`)** | Explicit live FX rate transparency right in the top bar, proportional multi-currency split bars, tabular monospace figures, and forest-green (`#11693E`) verified settlement states. | Persistent navbar rate chip (`1 USD = 4,050 ៛ · Phnom Penh`), Wise-style proportional tender bar (`USD Cash 44%` / `KHR Drawer 24%` / `Bakong KHQR 32%`), Wise-style stacked horizontal simulator breakdown bar, and dual USD/KHR readouts across every financial card. |

---

## 3. Target Buyer & ROI Ad Psychology

### Primary Persona
Multi-branch Phnom Penh retail/wholesale owners, pawn shop operators, and micro-lenders currently managing 1–6+ locations with:
- POS machines or Excel sheets that allow unapproved cashier voids or manual price edits.
- Bakong KHQR, ABA/ACLEDA transfers, and mixed USD/KHR cash drawers reconciled manually via Telegram chat photos (taking 30–40 minutes per night).
- Loan schedules tracked in fragile spreadsheets where late installments go unnoticed for days.

### Persuasion & Conversion Loop
1. **Quantify the leak immediately (`#hero`):** *"Recover the $1,400+/mo slipping through your cash drawer and unpaid loans."* pairs concrete monthly dollars with forest-green recovery contrast (`#11693E`) rather than passive descriptive labels.
2. **Make inaction feel expensive (`#previews`):** Starting the simulator in `Without Controls (Current Risk)` renders monthly losses in alert red (`#C81E1E`) before showing the 1-click green flip under `With Bayon Controls`.
3. **Eliminate friction to contact (`#previews` -> `#contact`):** Clicking **Use This Profile in Consultation Form** carries the visitor's simulated transaction volume, loan count, and leakage figure directly into `#field-pain`, turning self-diagnosis into a pre-scoped engineering brief.

---

## 4. Complete Design Token System

Defined in `concepts/03-cashflow-control/tailwind.config.js` and `concepts/03-cashflow-control/src.css`:

| Token | Hex / Value | Role & Usage | Contrast Notes |
| :--- | :--- | :--- | :--- |
| `canvas` | `#FFFFFF` | Primary alternating section background, input fields, active tab surface | Base light surface |
| `stone` | `#F4F2EF` | Secondary alternating section background (`#solutions`, `#process`, `#about`), board header bars, recessed simulator frame | Warm paper contrast against `#FFFFFF` |
| `card` | `#FCFBFA` | Elevated ledger panel fill (`ledger-panel`), form container, hero readout band | Crisp 1px boundary against `stone` |
| `dark` | `#181715` | High-authority `#contact` and `<footer>` anchor band, `19:00 Telegram Digest` terminal preview | Paired with `#FFFFFF` and `#E4F222` |
| `ink` | `#0C0A08` | Primary typography, `H1`–`H4`, active preset pills (`bg-ink text-canvas`), focus outlines | `~19.7:1` on `#FFFFFF` |
| `muted` | `#6E6A65` | Secondary metadata, mono labels, exchange rate captions, form placeholders | `~5.1:1` on `#FFFFFF`, `~4.6:1` on `#F4F2EF` (WCAG AA compliant) |
| `citron` | `#E4F222` | Electric primary CTAs (`btn-citron`), Gate `04` timeline marker, `19:00 TELEGRAM` badge | Paired exclusively with `#0C0A08` text (`~16.4:1` contrast) |
| `citron.hover` | `#D4E312` | Hover state for `.btn-citron` | Preserves high dark-ink readability |
| `forest` | `#11693E` | Positive recovery figures, `H1` accent span, active switch tracks, `Reconciled · 9 sec` status | `~6.9:1` on `#FFFFFF`, `~6.1:1` on `#EBF5EF` |
| `forest.soft` / `forest.border` | `#EBF5EF` / `#B8DEC8` | Verified status badge backgrounds and `Net Reconciled Daily Cashflow` callout | Calm institutional confirmation |
| `alert` | `#C81E1E` | Uncontrolled leakage figures, `Without Controls` active toggle, variance alerts, form validation errors | `~5.6:1` on `#FFFFFF`, `~5.1:1` on `#FDF0F0` |
| `alert.soft` / `alert.border` | `#FDF0F0` / `#F2C2C2` | Unprotected risk badges and `Variance Alert` net summary container | Immediate risk signaling without neon glare |
| `rule` | `#D6D2CC` | All `1px` panel borders, section dividers, dashed ledger row separators | Consistent warm-gray hairline grid |

### Typography Stack
- **Display (`font-display`):** `Archivo` (`500`, `600`) with `-0.03em` tracking (`letter-spacing: -0.03em`) for tight financial authority in headings and hero currency readouts.
- **UI & Body (`font-sans`):** `Instrument Sans` (`400`, `500`, `600`) for clean legibility across forms, control labels, and operational prose.
- **Data & Specs (`font-mono`):** `IBM Plex Mono` (`400`, `500`) with `tabular-nums` (`font-variant-numeric: tabular-nums`) on every USD/KHR amount, transaction count, percentage split, and timeline marker so animated numbers never jitter horizontally.

---

## 5. Shape, Border & Shadow Geometry

Concept 03 enforces a **shadow-free flat financial ledger** aesthetic:
- **Zero Drop Shadows:** Every card, input, button, and control frame uses `shadow-none`. Depth is communicated strictly through surface value steps (`#FFFFFF` <-> `#F4F2EF` <-> `#FCFBFA`) and `1px solid #D6D2CC` borders.
- **Border Radii:**
  - `rounded-panel`: `10px` on outer containers (`ledger-panel`, simulator frame, 4-gate timeline track, consultation form card).
  - `rounded-btn`: `8px` on primary/secondary buttons, form inputs, quick-compare segmented wrappers, and breakdown cards.
  - `rounded-[6px]`: Compact micro-badges (`PIN Enforced`, `IMMUTABLE LOG`, `Close time: 38 min -> 9 sec`), inner segmented tabs, and step numbers.
  - `rounded-full`: Exclusively reserved for proportional split bars (`h-2.5` / `h-3`), status dots, and range switch tracks (`h-6 w-11`).
- **Dashed Ledger Dividers (`.ledger-dashed-row` / `divide-dashed divide-rule`):** Internal rows inside the Hero Exposure Board, `#solutions` cards, Simulator Evening Close `<dl>`, `#why-us` Financial Control Ledger, and `#about` commercial table use `1px dashed #D6D2CC` borders to mirror printed accounting statements while outer frames stay `1px solid #D6D2CC`.

---

## 6. Visual Focus Points & Eye-Tracking Hierarchy

1. **Primary Focal Point (`0–2s`):** Two-tone `H1` (*"Recover the $1,400+/mo"* in `#0C0A08` + *"slipping through your cash drawer and unpaid loans."* in `#11693E`) immediately anchors the eye left, while the citron `[Book Leakage Audit]` button creates an unmistakable primary action target.
2. **Secondary Focal Point (`2–5s`):** The 7-column **Exposure Board** directly beside the hero headline pulls focus to the red `-$1,480 / mo` (`-5,994,000 ៛`) unprotected readout and the `[Uncontrolled: Excel + Chat]` vs `[Controlled: Bayon System]` toggle.
3. **Mid-Page Anchor (`#solutions` -> `#previews`):** The full-width SVG money-flow card in `#solutions` leads directly into the interactive simulator frame, where the `Quick Compare` strip and large monthly figure act as the visual pivot between sliders on the left and the `10-Second Evening Close` ledger on the right.
4. **Terminal Conversion Anchor (`#contact`):** Transitioning from `#F4F2EF` stone into `#181715` dark ink signals the close of the argument, framing the white `#FCFBFA` 4-field form card and electric citron submit button (`Request Consultation`).

---

## 7. Mermaid Layout Silhouette & Interactive Flow Diagrams

### Page Section Silhouette & Surface Alternation

```mermaid
flowchart TD
  NAV["Header (64px Sticky) · #FFFFFF · Rate Chip (4,050 KHR) + 4 Links + Citron CTA"]
  S1["01 Hero (#hero) · #FFFFFF · 5/7 Split: Two-Tone H1 + Exposure Board (Excel vs Bayon)"]
  S2["02 Leaks (#solutions) · #F4F2EF · 1+3 Grid: 19:00 Telegram Close SVG + 3 Fault-Line Cards"]
  S3["03 Simulator (#previews) · #FFFFFF · Quick-Compare + Presets + 5/7 Simulator & Digest Slip"]
  S4["04 Rollout (#process) · #F4F2EF · Horizontal 4-Gate Cutover SVG + 4-Column Rail"]
  S5["05 Safeguards (#why-us) · #FFFFFF · 5/7 Sticky-Left + 4-Row Financial Control Ledger"]
  S6["06 About (#about) · #F4F2EF · 7/5 Studio Story + Hybrid Commercial Structure"]
  S7["07 Contact & Footer (#contact) · #181715 · 20-Min Audit Agenda + 4-Field Form + pb-20 Footer"]

  NAV --> S1 --> S2 --> S3 --> S4 --> S5 --> S6 --> S7
```

### Exposure Board & Simulator Data Flow

```mermaid
flowchart LR
  subgraph HERO["Hero Exposure Board (#hero)"]
    HM["Mode Toggle: Uncontrolled / Controlled"] --> HC["Branch Scale: 1 / 3 / 6+ Branches"]
    HC --> HR["Animated USD + KHR (4,050 KHR) 3-Row Delta + Wise Tender Split Bar"]
  end

  subgraph SIM["Recovery Simulator (#previews)"]
    SP["Presets (.sim-preset-btn) + Sliders (Tx / Loans)"] --> SC["4 Rule Switches + Quick Compare"]
    SC --> SO["Monthly Leakage / Recovery + Stacked Bar + 10s Close Ledger"]
    SO --> SD["Expandable 19:00 Telegram Digest Slip"]
    SO --> SU["Use This Profile -> Populates #field-pain & Scrolls to #contact"]
  end

  HERO -. "CTA: Run custom branch simulator" .-> SIM
```

---

## 8. Section-by-Section (`01–07`) & Motion / Accessibility Mechanics

### Section-by-Section Breakdown
- **Header (`<header>`):** Slim `64px` (`h-16`) sticky bar with `BayonSolution` wordmark, live `1 USD = 4,050 ៛ · Phnom Penh` status chip, 4 nav links (`Leaks`, `Simulator`, `Rollout`, `Safeguards`), and `[Audit My Cashflow]` citron CTA. Mobile drawer collapses cleanly below `lg` (`1024px`) with `Escape` key dismissal.
- **01 · Hero (`#hero`):** Asymmetric `5/7` grid. Left holds two-tone `H1`, 2-line subhead, citron `[Book Leakage Audit]`, and `[Telegram @BayonSolution]`. Right holds the interactive Exposure Board (`initHeroExposureBoard()` in `app.js`) with segmented mode & branch toggles, `requestAnimationFrame` currency interpolation, 3 leakage rows, Wise-style `USD Cash | KHR Drawer | Bakong KHQR` proportional bar, and `Close time: 38 min -> 9 sec` badge.
- **02 · Fault-Line Audit (`#solutions`):** `1 + 3` grid. Top full-width card presents **The 19:00 Owner Telegram Close** with an inline SVG 3-node money-flow diagram (`POS Counter`, `Bakong KHQR`, `Collector App` -> `Shift Ledger Match` -> `Verified 10-Second Digest`). Three vertical cards below detail Manager PIN Voids, Auto Telegram Loan Notices, and Branch Transfer Sign-Off with explicit `Before -> After` chips.
- **03 · Interactive Simulator (`#previews`):**
  - Preset buttons (`.sim-preset-btn`) reflect active selection via `aria-pressed="true"` and `bg-ink text-canvas`.
  - Quick-Compare bar switches all 4 control toggles between `[Without Controls (Current Risk)]` (default on load) and `[With Bayon Controls]`.
  - Wise-style stacked horizontal bar recalculates `POS & Drawer`, `Overdue Loans`, and `Stock Shrinkage` percentages live.
  - Expandable `Preview 19:00 Telegram Digest` drawer (`aria-expanded`) mirrors exact simulator numbers; `Use This Profile in Consultation Form` populates `#field-pain` (and `#field-type` if blank) and scrolls to `#contact`.
- **04 · Implementation (`#process`):** Horizontal SVG **4-Gate Cutover Timeline** (`Gate 01: Rule Audit` -> `Gate 04: Branch Go-Live`) paired with the 4-column rollout rail.
- **05 · Safeguards (`#why-us`):** Sticky left column (`lg:sticky lg:top-24`) paired with a 4-row **Financial Control Ledger** (`IMMUTABLE LOG`, `CLOUD + LOCAL`, `LOCAL QUEUE`, `ON-SITE SLA`).
- **06 · Studio & Engagement (`#about`):** Toul Tom Poung studio overview, hybrid one-time setup + optional SLA explanation (zero fixed public pricing), and direct Telegram/phone card hydrated from `shared/bayon-config.js`.
- **07 · Consultation & Footer (`#contact`):** Left column adds a structured **20-Min Workflow Audit Agenda** (`00-05`, `05-12`, `12-20 min`) above direct Telegram/phone buttons; right column renders the 4-field validation form with prefilled Telegram confirmation. `<footer>` includes `pb-20 sm:pb-10` to guarantee clearance above the fixed bottom-right concept switcher.

### Motion & Accessibility Mechanics
- **Reduced Motion (`prefers-reduced-motion: reduce`):**
  - Disables `.hero-enter` animation (`animation: none`), sets `scroll-behavior: auto`, collapses transition durations to `0.01ms`, forces `animateValue()` in `app.js` to snap instantly without `requestAnimationFrame` interpolation, and switches `scrollIntoView` to `behavior: 'auto'`.
- **Keyboard & Screen Reader Semantics:**
  - `Skip to main content` link moves focus straight to `#main-content`.
  - All interactive controls meet `>= 40px–44px` touch targets, expose `aria-pressed`, `aria-checked`, or `aria-expanded`, and update `aria-live="polite"` ledger regions cleanly.
  - Distinct `:focus-visible` outlines (`#0C0A08` on light surfaces, `#E4F222` on `#contact` dark background, `#0C0A08` inside the `#contact` white form card).

### Responsive Breakpoint Architecture
- **Desktop (`1440×900` / `lg:` >= 1024px):**
  - Navbar runs a single-row `64px` bar (`h-16`) with live `4,050 ៛` chip, 4 anchor links, and `[Audit My Cashflow]`.
  - Hero aligns `5/7` (`lg:col-span-5` headline + CTAs, `lg:col-span-7` interactive Exposure Board) so both the headline and live monthly leakage readout fit above the fold.
  - `#solutions` renders the `1 + 3` fault-line grid (`1` full-width `19:00 Telegram Close` card + `3` equal columns below).
  - `#why-us` pins the left heading (`lg:sticky lg:top-24`) beside the 4-row Financial Control Ledger.
- **Tablet (`768×1024` / `md:`–`lg:`):**
  - Exposure Board and Simulator stack vertically with full-width controls above ledger outputs; SVG diagrams preserve legibility via `min-w-[620px]` horizontal scroll wrappers without causing body overflow (`overflow-x: hidden`).
- **Mobile (`390×844`):**
  - Mobile drawer (`#mobile-nav-drawer`) exposes the `4,050 ៛ · Phnom Penh` rate badge, 4 section links, phone, Telegram, and `[Audit My Cashflow]`.
  - `<footer>` applies `pb-20 sm:pb-10` so the fixed bottom-right concept switcher never obscures footer links on narrow viewports.

### Modeled Exposure & Simulator Calculation Matrix

| Control / Input | Source IDs / Attributes | Modeled Formula / Values (`1 USD = 4,050 ៛`) |
| :--- | :--- | :--- |
| **Hero Branch Selector** | `[data-hero-branches="1 \| 3 \| 6"]` | `1 Branch`: `$560/mo` (`$210` voids + `$140` KHQR + `$210` loans)<br>`3 Branches`: `$1,480/mo` (`$540` + `$380` + `$560`)<br>`6+ Branches`: `$3,180/mo` (`$1,140` + `$820` + `$1,220`) |
| **Hero Tender Split Bar** | `#hero-bar-usd`, `#hero-bar-khr`, `#hero-bar-khqr` | `1 Branch`: `46% / 26% / 28%` (`$1,850/day`)<br>`3 Branches`: `44% / 24% / 32%` (`$5,250/day`)<br>`6+ Branches`: `41% / 22% / 37%` (`$11,400/day`) |
| **Simulator Presets** | `[data-sim-preset="retail \| pawn \| hybrid"]` | `Retail Shop`: `220 tx/day`, `0 loans`<br>`Loan & Pawn`: `45 tx/day`, `210 loans`<br>`Multi-Branch SME` *(default)*: `140 tx/day`, `85 loans` |
| **Monthly Exposure Pool** | `#sim-tx-range`, `#sim-loans-range` | Voids: `tx * 30 * 0.24` (`88%` recoverable)<br>Drawer: `tx * 30 * 0.16` (`92%` recoverable)<br>Loans: `loans * 16.5` (`85%` recoverable)<br>Stock: `tx * 30 * 0.14` (`80%` recoverable) |
| **Quick Compare & Switches** | `[data-sim-compare]`, `[data-sim-toggle]` | Defaults to `0 of 4` (`Without Controls`) -> `-$3,671/mo` exposed; 1 click on `With Bayon Controls` activates all 4 locks -> `+$3,167/mo` recovered. |

### Build & Verification Pipeline
- **Tailwind Content Scope:** `concepts/03-cashflow-control/tailwind.config.js` uses `path.join(__dirname, 'index.html')` and `path.join(__dirname, 'app.js')` so `styles.css` compiles identically regardless of working directory.
- **Asset Compilation:** `npx tailwindcss -c tailwind.config.js -i src.css -o styles.css --minify` produces the production stylesheet.
- **Runtime & Copy Gates:** `node --check app.js` confirms clean ES5/browser syntax, and `copy-lint.mjs` enforces `0 FAIL` (verified at `0 FAIL, 0 WARN`) with zero fixed public pricing.


