# Concept 06 — Swiss Bank-Ledger Grid (`FOLIO BS-06`)

> **Architectural Grid + Private Banking `0px` Design-Engineering Specification**  
> Directory: `concepts/06-swiss-ledger/` · Brand: `BayonSolution` · Location: Toul Tom Poung, Chamkarmon, Phnom Penh, Cambodia

---

## 1. Concept Thesis & What It Does

**Thesis:** Cambodian SME operators managing multi-branch retail cash drawers, pawn collateral vaults, and micro-loan portfolios do not trust soft, rounded marketing SaaS templates. They trust instruments that behave like bank ledgers: exposed hairline grids, `0px` square geometry, tabular monospace math, dual-currency precision (`1 USD = 4,050 ៛`), and verifiable SLA tolerances.

Concept 06 turns BayonSolution's landing page into a **serialized private-banking specification dossier (`FOLIO BS-06`)** backed by live financial tools:

- **Above-the-Fold FX / Gold LTV / Riel Parity Quick-Calculator Strip:** Instant USD-to-KHR conversion, `70%` Gold LTV collateral calculation, and `100 ៛` rounding readout directly beneath the serialized index header.
- **Full-Width Serialized Dossier Masthead (`#hero`):** An 8/4 exposed-grid frame pairing a direct financial promise (*"Bank-grade loan, collateral, and POS ledgers — balanced to the Riel."*) and A4 printable spec trigger with a **Verifiable SLA Seal & Stamp Tab Switcher** (`01 Loan Math`, `02 Blind Close`, `03 Offline Queue`, `04 Dual Backup`).
- **Sector-Filtered Operational Matrix (`#solutions`):** 3-way sector lens (`All Modules`, `Pawn & Gold`, `Wholesale & Retail`) and expandable `"View Accounting Rule"` double-entry drawers.
- **Dual-Mode Interactive Simulator (`#previews`):** Live Loan Amortization Schedule (flat and reducing-balance across daily, weekly, and monthly periods with Cambodian portfolio presets) plus Shift Cash-Drawer Reconciliation (`USD` + `KHR` bill counts, `Bakong KHQR` / `ABA` / `ACLEDA` / `Wing` matching, and live variance flags), with TSV copy and A4 print export.
- **Interactive Implementation Gates (`#process`) & SLA Verification (`#why-us`):** Sign-off gate checklists on milestones `01–04` and expandable `Verify SLA Target` panels on `SPEC-01..05`.
- **Consultation Dossier Generator (`#contact`):** Validated 4-field consultation brief that serializes a `BS-PHN-2026-XXX` Dossier Reference ID, prepares a prefilled Telegram dispatch link, and supports A4 consultation brief printing.

---

## 2. Benchmark DNA

Concept 06 synthesizes three visual and operational traditions:

1. **Swiss Typographic & Architectural Grid Systems (Josef Müller-Brockmann / Zurich Ledger Print):**
   - Full-height `1320px` (`max-w-ledger`) outer vertical rails (`border-x border-gridline`) anchor all 7 bands into a continuous architectural blueprint.
   - Structural dividers replace decorative whitespace: every cell, header band, metric box, and table column sits inside explicit `1px solid #CBC5B9` rules.
   - Display headings use `Bricolage Grotesque` (`700`, tight `-0.03em` tracking) contrasted against disciplined `IBM Plex Mono` serial tags (`02 Matrix`, `FOLIO BS-06`, `SPEC-01`).

2. **Private Banking & Currency Note Craft (Zurich Private Bank + Cambodian Banknote Palette):**
   - Alternates warm limestone ledger paper (`#F3F1EC` / `#FFFFFF`) with deep banknote green bands (`#10241B`) so high-density instruments (`#previews`) and institutional trust (`#about`) carry physical vault authority.
   - Minted forest green (`#135D3A`) drives primary conversion actions and positive balance states; muted sovereign brass (`#B4832E` / `#765214`) marks serial numbers, collateral LTV outputs, and geometric bank seals.

3. **Midday `0px` Spreadsheet & Accounting Rigor:**
   - Zero decorative pill badges, zero floating drop-shadows, and zero synthetic illustrations.
   - Every monetary readout applies `tabular-nums` (`font-variant-numeric: tabular-nums`) so USD and KHR columns align vertically across rows, totals, and live variance panels.

---

## 3. Target Buyer & Institutional Risk-Reversal Ad Psychology

### Buyer Profile
- **Owners & Managing Directors** of Phnom Penh and provincial pawn shops, gold/jewelry counters, micro-lenders, and multi-branch wholesale/retail distributors (`2–15+` branches) replacing brittle Excel sheets, paper tickets, and unverified Telegram payment screenshots.

### Risk-Reversal Psychology Applied
1. **Precision Over Promises:** Instead of generic SaaS claims, the hero immediately demonstrates `±$0.05` close tolerance, `RPO 15m` local NAS backup, `0s` offline checkout failover, and `70% Gold LTV` math at `4,050 ៛`.
2. **Auditability Before Purchase:** Expanding `"View Accounting Rule"` in `#solutions` and running the Amortization / Blind Close simulators in `#previews` lets cautious finance owners inspect the exact accounting logic before booking a call.
3. **Zero SaaS Rent / Zero Fixed Public Pricing:** Commercial terms (`Scoped setup & migration + optional monthly support SLA`) are presented transparently without per-seat bloat or rigid fixed package tags, framing the software as a custom operational asset scoped to branch rules.
4. **Local Accountability:** Every SLA commitment (`SPEC-01..05`) explicitly names Toul Tom Poung / Chamkarmon engineering escalation, Khmer/English counter onboarding, and zero-deletion audit trails.

---

## 4. Complete Design Token System

Defined in `concepts/06-swiss-ledger/tailwind.config.js` and `concepts/06-swiss-ledger/src.css`:

| Token Role | CSS / Tailwind Token | Hex Value | Contrast & Usage |
| :--- | :--- | :--- | :--- |
| **Page Canvas** | `limestone` | `#F3F1EC` | Warm architectural paper background across light sections (`01`, `02`, `04`, `05`, `07`) |
| **Ledger Cell Surface** | `ledger` | `#FFFFFF` | High-clarity data tables, matrix rows, simulator panels, form inputs, and confirmation cards |
| **Header / Rule Band** | `header` | `#EAE6DD` | Classification headers, table `<thead>`, coordinate strips, and sticky header rails |
| **Banknote Vault Band** | `banknote` | `#10241B` | Dark high-authority bands (`Ticker Strip`, `#previews`, `#about`, geometric seal borders) |
| **Primary Ink** | `ink` | `#111613` | Headings, table figures, active tabs, and high-contrast `1px` action borders |
| **Secondary Ink** | `ink-secondary` | `#3D4741` | Body prose, operational leak descriptions, and secondary table labels |
| **Muted Ink** | `ink-muted` | `#4B554F` | Micro-labels, serial captions, and placeholders (`>= 7:1` on `#FFFFFF`, `>= 6.3:1` on `#F3F1EC`) |
| **Inverse Ink** | `ink-inverse` | `#F3F1EC` | Primary headings and values on `#10241B` banknote surfaces |
| **Inverse Muted Ink** | `ink-inverse-muted` | `#B9C7BF` | Secondary labels and descriptions on `#10241B` banknote surfaces |
| **Primary Brand / Action** | `forest` / `forest-hover` | `#135D3A` / `#0D462B` | Primary CTAs, active balance badges, verified gate states, `::selection` highlight |
| **Forest Tint** | `forest-tint` | `#E7EFEA` | Balanced drawer status panel, verified SLA expansion drawers, form confirmation brief |
| **Sovereign Brass** | `brass` / `brass-ink` | `#B4832E` / `#765214` | Geometric seal accents, ticker indicators, milestone serial labels (`#765214` maintains AA contrast on light surfaces) |
| **Brass Tint** | `brass-tint` | `#F5EFE2` | Late-fee policy note and drawer overage warning state |
| **Variance / Risk Alert** | `risk` / `risk-tint` | `#B91C1C` / `#FCEAEA` | Drawer cash shortage alert, form validation errors, negative variance badges |
| **Exposed Gridlines** | `gridline` / `gridline-dark` | `#CBC5B9` / `#274235` | `1px` structural cell borders on light and dark banknote surfaces |

### Typography Scale & Font Families
- **Display (`font-display`):** `"Bricolage Grotesque", ui-sans-serif, system-ui, sans-serif` (`600`, `700`) — Hero `H1` (`3rem–3.25rem`, `leading-[1.04]`, `-0.03em`), Section `H2` (`1.5rem–2.25rem`, `-0.025em`).
- **Body (`font-sans`):** `"IBM Plex Sans", ui-sans-serif, system-ui, sans-serif` (`400`, `500`) — Prose copy (`1rem–1.125rem`, `62–68ch` measure).
- **Ledger & Serial (`font-mono`):** `"IBM Plex Mono", ui-monospace, SFMono-Regular, monospace` (`400`, `500`) — Navigation indices, ticker rates, amortization tables, denomination counts, and Dossier IDs (`tabular-nums`).

---

## 5. Shape, Border & Shadow Geometry

Concept 06 enforces **absolute `0px` architectural geometry** across every element inside `.ledger-page`:

1. **Zero Radius Everywhere:**
   - `tailwind.config.js` maps every `borderRadius` scale (`none`, `sm`, `DEFAULT`, `md`, `lg`, `xl`, `2xl`, `3xl`, `full`) to `'0px'`.
   - `src.css` reinforces `.ledger-page *, .ledger-page *::before, .ledger-page *::after { border-radius: 0px; }` (intentionally scoped to `.ledger-page` so the external floating concept-switcher widget retains its own UI styling).
   - Native range sliders (`input[type="range"].ledger-range`) and gate checkboxes (`input[type="checkbox"].ledger-check`) replace OS rounded tracks/thumbs/checks with `0px` square forest-green blocks and `1px solid #111613` frames.

2. **Zero Drop Shadows:**
   - `tailwind.config.js` overrides `boxShadow: { none: 'none', DEFAULT: 'none' }`. Depth and hierarchy come exclusively from surface value contrast (`#F3F1EC` vs `#FFFFFF` vs `#EAE6DD` vs `#10241B`) and `1px` borders.

3. **Exposed `1px` Grid Rails:**
   - Every section wraps inside `max-w-ledger mx-auto border-x border-gridline` (or `border-gridline-dark` on `#10241B` bands) and closes with `border-b`.

4. **A4 Print Dossier Rules (`@media print` in `src.css`):**
   - `@page { size: A4 portrait; margin: 12mm; }`
   - Hides navigation header, footer, interactive filter/print controls (`.no-print`), and the concept switcher.
   - Converts dark `#10241B` `.banknote-band` panels to high-contrast `#111613` ink on `#FFFFFF` paper, expands `.print-expand-table` height so full amortization tables print without scroll clipping, and keeps section grids intact.

---

## 6. Visual Focus Points & Eye-Tracking Hierarchy

At `1440×900` desktop viewport, eye movement follows a disciplined Z-to-column ledger scan:

1. **Top Anchor (`0px–118px`):** Sticky `72px` architectural header (`BayonSolution` emblem + serialized `02..07` nav + `SPEC 0PX` + `Book Consultation`) immediately followed by the dark `#10241B` **FX / Gold LTV Ticker Strip** (`1 USD = 4,050 ៛` + `$1,000 / $2,500 / $5,000` + live `70% Gold LTV` in `#E6C57B`).
2. **Primary Focal Point (`#hero`, Left 8 Cols):** Classification header (`FOLIO BS-06 // ...`) funnels the eye directly into the `3.25rem` `Bricolage Grotesque` H1, primary `Book Consultation` forest-green button, `Message @BayonSolution`, and `Print Spec Sheet (A4)`.
3. **Secondary Validation Anchor (`#hero`, Right 4 Cols):** The geometric `BS-06` SVG bank seal and 4-tab **Verifiable SLA Seal** (`01 Loan Math` .. `04 Dual Backup`) hold eye attention on concrete tolerances (`±$0.05 close`, `RPO 15m`) without leaving the first screen.
4. **Mid-Page Deep Inspection (`#solutions` & `#previews`):** Sector filters narrow module rows while the dark banknote band isolates the dual-mode simulator as the visual centerpiece of the page.
5. **Risk-Reversal & Conversion (`#process`, `#why-us`, `#about`, `#contact`):** Interactive sign-off checkboxes, expandable SLA verification rows, and the serialized `BS-PHN-2026-XXX` Dossier confirmation close the funnel.

---

## 7. Mermaid Layout Silhouette & Loan/Drawer Flow Diagrams

### 7.1 Page Architectural Silhouette (`01–07` Exposed Grid)

```mermaid
flowchart TD
  HDR["Sticky Header (72px): Emblem | 02..07 Index Links | SPEC 0PX | Book Consultation"]
  TKR["FX & Gold LTV Ticker Strip (#10241B): 4,050 KHR Parity | Presets + Custom USD | KHR + 70% Gold LTV + 100 KHR Readout"]
  HERO["01 #hero (FOLIO BS-06): 12-Col Classification Rule -> 8-Col H1 + CTAs + Print A4 | 4-Col Geometric Seal + 4-Tab SLA Stamp"]
  SOL["02 #solutions: Sector Filter (All / Pawn & Gold / Wholesale) + 3 Module Rows + Expandable Accounting Rules"]
  SIM["03 #previews (#10241B Band): Dual-Mode Tabs (Loan Amortization / Shift Drawer) + Presets + TSV Copy & Print A4"]
  PROC["04 #process: 4-Col Milestone Ledger (01..04) with Interactive Sign-Off Gate Checklists (0/12)"]
  WHY["05 #why-us: SPEC-01..05 Covenant Rows + Expandable Verify SLA Target (RPO/RTO/AES-256)"]
  ABT["06 #about (#10241B Band): 7-Col Phnom Penh Practice + 5-Col Studio Fact Ledger"]
  CNT["07 #contact: 5-Col Direct Telegram/Phone Desk + 7-Col 4-Field Form -> BS-PHN-2026-XXX Dossier + Print Brief"]

  HDR --> TKR --> HERO --> SOL --> SIM --> PROC --> WHY --> ABT --> CNT
```

### 7.2 Dual-Currency Loan & Blind Cash-Drawer State Flow

```mermaid
flowchart LR
  subgraph LOAN["Mode 01: Loan Amortization Engine"]
    L1["Preset or Custom Input\n(18K Gold $1,850 / Moto $1,200 / Bridge $5,000)"]
    L2["Method & Frequency\n(Reducing vs Flat · Daily/Weekly/Monthly)"]
    L3["Dual-Currency Schedule\n(USD + KHR @ 4,050 + Final Period Residual)"]
    L4["Export Action\n(Copy TSV / Print A4 Schedule)"]
    L1 --> L2 --> L3 --> L4
  end

  subgraph DRAWER["Mode 02: Blind Shift Drawer Audit"]
    D1["Bill & Digital Counts\n(USD Notes + KHR Notes + KHQR + ABA/ACLEDA/Wing)"]
    D2["Compare vs Expected Shift\n($1,570.00 System Ledger)"]
    D3{"Variance Check"}
    D4["BALANCED (|var| <= $0.05)\nReady for Supervisor Sign-Off"]
    D5["SHORTAGE / OVERAGE\nManager PIN + Reason Code + Telegram Alert"]
    D1 --> D2 --> D3
    D3 -->|Within Tolerance| D4
    D3 -->|Out of Tolerance| D5
  end
```

---

## 8. Section-by-Section (`01–07`) & Motion/Accessibility Mechanics

### Section Inventory
1. **Header + Ticker Strip:** Compact `72px` header with 5 serialized anchor links (`02 Matrix` through `07 Desk`), `SPEC 0PX` indicator, mobile drawer (`#mobile-nav`), and the persistent FX/Gold LTV calculator strip.
2. **Section `01` (`#hero`):** `FOLIO BS-06` classification rule, `H1` financial promise, `Book Consultation` + Telegram + `Print Spec Sheet (A4)` buttons, 3-cell Phnom Penh coordinate strip, and 4-tab `Verifiable SLA Seal` switcher with custom SVG bank seal.
3. **Section `02` (`#solutions`):** 3-way sector lens filter (`All Modules`, `Pawn & Gold`, `Wholesale & Retail`) updating `#solutions-filter-count`, plus 3 structured rows with expandable `View Accounting Rule` panels (`#rule-mod-01..03`).
4. **Section `03` (`#previews`):** Accessible `role="tablist"` switching between `Loan Amortization Ledger` (with `18K Gold Pawn · $1,850`, `Moto Collateral · $1,200`, `Wholesale Bridge · $5,000` presets and `$50`-step principal controls) and `Shift Cash-Drawer Reconciliation` (with `Balanced`, `$12.50 Shortage`, and `20,000 ៛ Overage` presets), plus `Copy TSV` and `Print / Copy Schedule`.
5. **Section `04` (`#process`):** 4-column milestone grid (`01–04`) where each card includes 3 interactive `.gate-check` sign-off checkboxes updating per-card `GATE SIGNED` badges and `#process-gate-total`.
6. **Section `05` (`#why-us`):** `SPEC-01..05` covenant rows with `Verify SLA Target` buttons (`aria-expanded`, `aria-controls`) toggling RTO, RPO, NAS encryption, and Chamkarmon escalation records.
7. **Section `06` (`#about`):** Banknote-green split grid presenting Toul Tom Poung practice credentials, Cambodia payment rails (`Bakong KHQR`, `ABA`, `ACLEDA`, `Wing`), and scoped commercial model (zero fixed public prices).
8. **Section `07` (`#contact`):** Direct Telegram/phone cards paired with a 4-field validated form (`Business Name`, `Business Type & Branch Count`, `Primary Pain or Workflow`, `Telegram Handle or Phone Number`) outputting a serialized `BS-PHN-2026-XXX` Dossier Reference, prefilled Telegram link, and `Print Consultation Brief`.

### Motion & Accessibility Mechanics
- **Focus Discipline:** `.ledger-page :focus-visible` renders a crisp `2px solid #135D3A` outline (`2px solid #B4832E` inside `.banknote-band`). A skip link (`.skip-link`) jumps straight to `#main-content`.
- **Keyboard Operability:** Both the hero SLA Seal tabs and the `#previews` simulator tabs implement full WAI-ARIA `tablist`/`tab`/`tabpanel` keyboard navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`); the mobile nav closes on `Escape` and returns focus to `#mobile-menu-toggle`.
- **Touch Targets & Overflow:** Interactive buttons and inputs enforce `min-h-[40px]`–`min-h-[48px]` touch targets (`min-h-[36px]` inside the dense utility ticker), `body { overflow-x: clip; }`, and `overflow-x-auto` wrapping wide schedule tables on `390px` viewports.
- **Reduced Motion:** `hero-enter` (`320ms` `cubic-bezier(0.22, 1, 0.36, 1)`) and `.btn-ledger` / checkbox transitions are completely disabled under `@media (prefers-reduced-motion: reduce)`.
- **Print & Export Verification:** All three print entry points (`Print Spec Sheet (A4)` in `#hero`, `Print / Copy Schedule` in `#previews`, and `Print Consultation Brief` in `#contact`) route through the shared A4 `@media print` stylesheet in `src.css`, keeping `0px` exposed borders intact on white paper.
- **Commercial Compliance:** Zero fixed public prices (`$X/mo` or fixed package rates) appear anywhere in HTML, JS, or compiled CSS; every engagement routes through consultation scoping (`BS-PHN-2026-XXX`).

---

### Build & Verification Commands

- Recompile stylesheet: `cd concepts/06-swiss-ledger && npx tailwindcss -c tailwind.config.js -i src.css -o styles.css --minify`
- Verify JS syntax: `node --check concepts/06-swiss-ledger/app.js`
- Verify editorial copy: `node .agents/skills/design-taste-frontend/scripts/copy-lint.mjs concepts/06-swiss-ledger/index.html --year 2026`

