# Concept 04 — Anti-Bloat Ownership Manifesto (`DESIGN.md`)

> **Concept Path:** `concepts/04-ownership-manifesto/`  
> **Reference DNA:** `once.com/campfire` + `basecamp.com`  
> **Domain:** B2B Custom POS, Loan & Pawn Management, and Multi-Branch ERP for Cambodian SMEs (`Toul Tom Poung, Chamkarmon, Phnom Penh`)

---

## 1. Concept Thesis & What It Does

Concept 04 reframes custom business software as **owned operational paper and printed rules**, rather than rented monthly SaaS seats. While other concepts in the BayonSolution gallery showcase dark telemetry consoles, hardware counter bezels, or institutional Swiss banking grids, Concept 04 speaks directly to Cambodian shop owners, pawnshop operators, and multi-branch distributors who have been burned twice: first by foreign cloud subscriptions that fail on mixed USD/Riel change, and second by disappearing freelance developers.

Rather than burying the buyer under feature carousels or a generic two-column SaaS summary card, the page opens as a **signed broadsheet engineering letter** (`max-w-[760px]`) from Toul Tom Poung. Directly beneath the manifesto sits an interactive **Redline the SaaS Trap** audit card (`#redline-test`), followed by physical shop-floor paper artifacts (`#solutions`), a live **3-Tab Paper Specification Binder** (`#previews`) where toggling four shop rules dynamically stamps `ENFORCED` or `UNPROTECTED` ink marks onto printed forms, a Basecamp-style plain-English **Owner Sign-Off Gate** build ledger (`#process`), a double-framed **No-Hostage Guarantee** covenant (`#why-us`), a local **Visit Our Phnom Penh Desk** accountability card (`#about`), and a 4-field **Project Scope Brief** (`#contact`) with zero fixed public package prices.

---

## 2. Benchmark DNA (`once.com/campfire` + `basecamp.com`)

| Benchmark Trait | How `once.com/campfire` & `basecamp.com` Use It | How Concept 04 Translates It for Cambodia |
| :--- | :--- | :--- |
| **Editorial Masthead Dispatch** | Plain letterhead header without sprawling dropdowns or SaaS mega-menus | Sticky paper masthead (`BayonSolution · Phnom Penh Engineering Letter`) + centered middot anchor index (`The Letter · Redline Test · Rule Binder · Guarantees · Ask Us`) + single stepped `[Send Your Rules ->]` button |
| **Single-Column Manifesto Letter** | Direct, opinionated first-person prose with highlighted `<mark>` sentences and signed attribution | Centered `760px` broadsheet column in `Newsreader` + `Public Sans` exposing the foreign-SaaS vs. solo-freelancer trap, signed by the Phnom Penh engineering desk |
| **Print-First Proof Artifacts** | Real printed rules, yellow highlighter callouts, and tactile paper contrasts over glossy dark renders | Annotated 80mm thermal receipt slip (`$5.00 + 2,600 ៛ @ 4,050 ៛`), hand-checked `#PK-804` collateral card, and `19:00` 3-branch closing slip |
| **Stepped Tactile Buttons & Cards** | Crisp `2px` dark borders and solid `0 4px 0` drop steps that depress on click | `.btn-stepped` (`5px` radius, `2px solid #161412`, `0 4px 0 #161412`), `.paper-tab` binder tabs, and `.covenant-frame` double-ruled guarantee sheet |
| **Owner-Gated Delivery Ledger** | Plain-English numbered milestones that put customer approval ahead of engineering jargon | 4-step build ledger (`01 Sit at Your Counter` through `04 Train Your Staff & Hand Over Keys`) paired with explicit `Owner Sign-Off Gate` pills |

---

## 3. Target Buyer & Anti-Bloat Ad Psychology

### Who This Concept Converts Best
- **Owner-Operators Tired of Per-Seat Rent:** Retail mini-mart, pharmacy, and wholesale owners adding their 3rd to 10th cashier or stock clerk who resent paying recurring per-register USD fees.
- **Pawn & Micro-Lending Principals:** Operators whose exact reducing-balance, flat monthly, or daily accrual schedules and collateral photo logs are too specific for off-the-shelf templates.
- **Skeptical Buyers Burned by Freelancers:** Owners who already paid once for custom software that lacked offline queuing, blind drawer counts, void PIN alerts, or daily off-site backups.

### Anti-Bloat Persuasion Sequence
1. **Name the Real Enemy in the First Headline:** *"Stop paying monthly SaaS rent for software that breaks on 4,050 ៛ change."* Attacks recurring rent and broken local currency math immediately.
2. **Prove It with Redline Audits (`#redline-test`):** Instead of vague bullet lists, broken vendor promises are struck through in `#B92B14` vermilion ink with crisp margin notes, contrasted tab-by-tab against green `OWNED` stamps.
3. **Show Physical Paper Continuity (`#solutions` + `#previews`):** Shop owners trust receipts, collateral cards, and closing slips. Rendering live rules onto printed binder tabs bridges familiar paper ledgers to software enforcement.
4. **Reverse Risk Before Asking for a Lead (`#why-us` + `#about`):** The framed **No-Hostage Guarantee** promises Excel/CSV exit freedom, daily backups, counter-side training, and a visitable Toul Tom Poung engineering desk before the buyer fills out the 4-field scope brief.

---

## 4. Complete Design Token System

### Color Tokens (`tailwind.config.js`)

| Token Name | Hex Value | Role & Surface Usage | Accessibility / Contrast Verification |
| :--- | :--- | :--- | :--- |
| `paper` | `#FAF7F2` | Primary warm newsprint page canvas | Base light surface |
| `highlight` | `#F2EDE4` | Alternating band wash (`#solutions`, `#process`, `#about`), inactive binder tabs, and paper cards | Secondary warm paper band |
| `sheet` | `#FFFFFF` | Crisp printed specification sheets, thermal slip, covenant document, and form container | High-brightness focal sheet |
| `action` | `#161616` | Dark header strip for closing slip & monospace `pre` spec block | `#FAF7F2` text on `#161616` (`>16:1`) |
| `ink` | `#161412` | Primary headings, body prose, `2px` editorial borders, and stepped shadows | `#161412` on `#FAF7F2` (`~17.3:1`) |
| `secondary` | `#4A453E` | Supporting prose, table headers, and inactive tab labels | `#4A453E` on `#FAF7F2` (`~9.1:1`) |
| `muted` | `#5C554B` | Datelines, metadata keys, uppercase field labels, and binder subtitles (darkened from `#787166` in v2) | `~5.9:1` on `#F2EDE4` and `~7.0:1` on `#FAF7F2` |
| `vermilion.DEFAULT` | `#D9381E` | Solid primary CTA button fill, hand-drawn `H1` underline SVG, and focus outline | White `#FFFFFF` text on `#D9381E` (`~4.78:1`) |
| `vermilion.hover` | `#B92B14` | Primary CTA hover fill, redline strikethrough strokes, margin notes, `UNPROTECTED` stamps, and error text | `>=5.65:1` on `#FAF7F2` / `#FFFFFF` / `#F2EDE4` |
| `forest.DEFAULT` | `#1B6B3A` | `OWNED` and `ENFORCED` ink stamps, active rule toggle switches, and confirmation badges | `#1B6B3A` on `#EAF4EE` (`~5.7:1`) |
| `forest.soft` | `#EAF4EE` | Soft green ink-stamp background pill | Paired strictly with `forest.DEFAULT` text |
| `mark` | `#FFF3A8` | Editorial highlighter `<mark class="mark-highlight">` behind high-value ownership claims | `#161412` ink on `#FFF3A8` (`~16.2:1`) |
| `rule` | `#D9D2C5` | Internal table dividers, dashed receipt lines, and subtle inner frames | Structural divider only |

### Typography Stack
- **Display & Editorial Headings (`font-serif`):** `"Newsreader", Georgia, serif` — weights `400`, `500`, `600`, plus italic (`opsz 6..72`). Used on `H1` (`2.15rem` to `3.35rem`, `leading-[1.09]`, `tracking-[-0.025em]`), `H2`, `H3`, and masthead brand wordmark.
- **Body & UI Controls (`font-sans`):** `"Public Sans", system-ui, -apple-system, sans-serif` — weights `400`, `500`, `600`. Base `16px` (`17px–18px` in broadsheet manifesto prose with `leading-[1.68]`).
- **Ledger Figures, Stamps & Specs (`font-mono`):** `"JetBrains Mono", ui-monospace, SFMono-Regular, monospace` — weights `400`, `500`, `600` paired with `tabular-nums` on every currency figure (`$14.35`, `4,050 ៛`, `$2,400`, `+855 12 888 999`).

---

## 5. Shape, Border & Shadow Geometry

Concept 04 deliberately rejects soft SaaS blur shadows and pill-everything gradients in favor of **printed letterpress geometry**:

- **Section Dividers:** Full-bleed `2px solid #161412` top rules (`.editorial-rule-top`) separate alternating `#FAF7F2` (`paper`) and `#F2EDE4` (`highlight`) bands.
- **Corner Radii:** Strict `4px–6px` utilitarian paper corners (`rounded-[4px]` on stamps/receipts, `rounded-[5px]` on buttons/inputs/binder tabs, `rounded-[6px]` on `.card-sheet` and `.covenant-frame`).
- **Stepped Shadows:**
  - `shadow-stepped`: `0 4px 0 #161412` on `.card-sheet`, `.btn-stepped`, `.covenant-frame`, and the active binder form.
  - `btn-stepped:hover`: lifts `-1px` with `0 5px 0 #161412`; `btn-stepped:active`: depresses `+3px` to `0 1px 0 #161412`.
  - `shadow-proof`: `0 1px 2px rgba(22, 20, 18, 0.08)` for recessed physical artifacts inside `#solutions`.
- **Printed Paper Details:**
  - Serrated bottom SVG edge on the 80mm thermal receipt slip (`Module 01`).
  - Overlapping binder tabs (`.paper-tab[aria-selected="true"]` uses `-mb-[2px]` to merge seamlessly into the `#FFFFFF` sheet below) plus a top-right vector paperclip SVG.
  - Double-ruled covenant frame (`.covenant-frame` outer `2px solid #161412` + `.covenant-inner` inner `1px solid #D9D2C5`).

---

## 6. Visual Focus Points & Eye-Tracking Hierarchy

1. **First Eye Fixation (`#hero` Top Center):** The centered `760px` column eliminates side-panel distraction. The eye lands directly on the `Newsreader` serif `H1` and the hand-drawn vermilion `#D9381E` underline beneath **`4,050 ៛ change.`**.
2. **Second Fixation (Manifesto Highlight & Dual CTAs):** Scanning down the manifesto prose hits the warm yellow `<mark class="mark-highlight">` strip before resting on the primary vermilion `Request Custom Quote` stepped button and secondary `Message @BayonSolution` outline button.
3. **Third Fixation (Above/Near-Fold Interactive Proof):** Immediately below the CTAs, the **Redline the SaaS Trap** card (`#redline-test`) uses `#B92B14` vermilion strikethroughs and margin notes on load to create high visual contrast, inviting a click onto `Bayon Ownership` where green `OWNED` ink stamps replace the redlines.
4. **Mid-Page Scan Rhythm:**
   - `#solutions` alternates prose storytelling on the left with bordered paper artifacts on the right (`data-ui="true"`).
   - `#previews` anchors the left column of 4 switch cards (`data-active="true"`) directly to the right-hand **3-Tab Paper Specification Binder**, where toggling any rule immediately updates both the active tab's `ENFORCED` / `UNPROTECTED` ink stamp and the tab status dot.
   - `#why-us` breaks the grid rhythm with one unified framed **No-Hostage Guarantee** covenant bearing the Phnom Penh studio seal SVG.

---

## 7. Mermaid Layout Silhouette & Interactive Flow Diagrams

### Page Layout Silhouette (`01–07` Vertical Flow)

```mermaid
flowchart TD
    H["Sticky Editorial Masthead (Letterhead + 5 Anchors + Send Rules CTA)"] --> S1["01 Hero: 760px Broadsheet Manifesto + Redline 3-Tab Card"]
    S1 --> S2["02 Solutions: 3 Story + Physical Paper Artifact Pairs"]
    S2 --> S3["03 Rule Sandbox: 4 Custom Rule Controls + 3-Tab Paper Binder"]
    S3 --> S4["04 Process: Basecamp Plain-English Ledger + Owner Sign-Off Gates"]
    S4 --> S5["05 Guarantees: Framed No-Hostage Covenant + Phnom Penh Seal"]
    S5 --> S6["06 About: Studio Prose + Visit Our Phnom Penh Desk Card"]
    S6 --> S7["07 Contact: Direct Desk Info + 4-Field Project Scope Brief"]
    S7 --> F["Footer: Toul Tom Poung Facts + Switcher Clearance"]
```

### Redline Comparison & Paper Binder State Flow

```mermaid
flowchart LR
    subgraph Redline["#redline-test (Upper Viewport)"]
        RT1["Tab: Foreign SaaS (4 Vermilion Strikethroughs)"] -->|"Click / Arrow Key"| RT2["Tab: Solo Freelancer (4 Support Gap Strikethroughs)"]
        RT2 -->|"Click / Quick Compare"| RT3["Tab: Bayon Ownership (4 Green OWNED Stamps)"]
    end

    subgraph Binder["#previews (3-Tab Paper Specification Binder)"]
        C1["Rule 01: Loan Formula"] -->|"Updates & Focuses"| B1["Tab 01: Loan Card (ENFORCED Stamp)"]
        C2["Rule 02: 4,050 KHR Rounding"] -->|"Updates & Focuses"| B2["Tab 02: Counter Receipt (ENFORCED / UNPROTECTED)"]
        C3["Rule 03: 2-Step Stock PIN"] -->|"Updates & Focuses"| B3["Tab 03: Custody & Void Slip (ENFORCED / UNPROTECTED)"]
        C4["Rule 04: Void Telegram Alert"] -->|"Updates & Focuses"| B3
        B1 & B2 & B3 -->|"Copy Rule Spec"| F4["#field-workflow in Contact Form"]
    end
```

---

## 8. Section-by-Section (`01–07`) & Motion / Accessibility Mechanics

### Section Inventory
1. **Header (`Masthead`):** Sticky `70px` top bar (`bg-paper/95 backdrop-blur-sm border-b-2 border-ink`). Mobile drawer (`#mobile-menu-drawer`) activates below `lg` (`1024px`), verified for clean `390px` viewports with `44px` minimum touch targets.
2. **Section 01 (`#hero` + `#redline-test`):** Centered `max-w-[760px]` editorial column, signed dateline hydrated with `[data-bayon-rate]`, inline SVG vermilion underline on `H1`, 2 CTAs (`#contact` and `data-bayon-telegram`), and the 3-tab `Redline the SaaS Trap` sheet (`initRedlineTabs()` in `app.js`).
3. **Section 02 (`#solutions`):** Three `card-sheet` rows on `bg-highlight/60`, each pairing operational prose with a `data-ui="true"` shop-floor paper artifact (thermal receipt slip with serrated SVG edge, collateral card `#PK-804`, and `19:00` 3-branch owner closing slip).
4. **Section 03 (`#previews`):** Two-column configurator (`lg:col-span-5` rule controls + `lg:col-span-7` 3-tab paper binder). Supports `Reducing-Balance` vs. `Flat Monthly` loan schedules (`$2,400` at `1.8%/mo`), `4,050 ៛` Riel change rounding to nearest `100 ៛`, 2-step warehouse transfer PIN hold, `Simulate Void Receipt` counter, `Reset Default Rules`, and `Copy Rule Spec to Inquiry Form`.
5. **Section 04 (`#process`):** Four numbered rows (`01`–`04`) inside a stepped `card-sheet` ledger with explicit `Owner Sign-Off Gate` status pills.
6. **Section 05 (`#why-us`):** Single `.covenant-frame` document with `.covenant-inner` border, geometric Phnom Penh studio seal SVG, and 4 numbered clauses (`Zero Lock-In`, `Off-Site + Local`, `Khmer & English`, `Local Desk`).
7. **Section 06 (`#about`) & Section 07 (`#contact`):** Candid Phnom Penh studio narrative paired with the `Visit Our Phnom Penh Desk` accountability card, followed by the 4-field `Project Scope Brief` (`#consultation-form`) with live inline validation (`aria-invalid="true"` + `role="alert"`) and prefilled Telegram deep-link confirmation (`initConsultationForm()`).

### Motion & Accessibility Mechanics
- **Keyboard Operability:** Both the `Redline` tablist (`[data-redline-tab]`), the `Paper Binder` tablist (`[data-binder-tab]`), and the `Loan Formula` radiogroup (`[data-rule-loan]`) support `ArrowLeft` / `ArrowRight` roving focus and `aria-selected` / `aria-checked` state updates. `Escape` closes the mobile drawer and returns focus to `#mobile-menu-toggle`.
- **Focus & Target Size:** Every button, tab, switch, and navigation link enforces `min-h-[44px]` and a `2px solid #D9381E` `:focus-visible` ring with `2px` offset.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables smooth scrolling and removes all transform/shadow transitions on `.btn-stepped`, `.btn-editorial-outline`, `.rule-toggle-card`, and `.paper-tab`.
- **Switcher Clearance:** Footer includes `pb-20 sm:pb-10` so the floating `shared/concept-switcher.js` bar never occludes footer links on mobile or desktop.

### Responsive Breakpoint Matrix (`1440px` / `768px` / `390px`)

| Breakpoint | Masthead & Navigation | Hero & Redline Card | Solutions & Paper Binder | Process, Covenant & Contact |
| :--- | :--- | :--- | :--- | :--- |
| **`1440×900` (Desktop)** | Full letterhead + 5 centered anchors (`The Letter · Redline Test · Rule Binder · Guarantees · Ask Us`) + `Send Your Rules ->` stepped button | Single-column `760px` manifesto centered with `H1`, 2 CTAs, and `#redline-test` visible in the upper viewport | `6/6` story-to-artifact rows in `#solutions`; `5/7` rule controls to 3-tab paper binder in `#previews` | `5/7` ledger rows in `#process`; 2-column clauses inside `.covenant-frame`; `6/6` about card; `5/7` scope brief |
| **`768×1024` (Tablet)** | Letterhead + `Send Your Rules ->` + `Menu` drawer button (`lg:hidden`) | Centered `760px` manifesto + full-width 3-tab Redline comparison card | Stacked single-column cards (`lg:grid-cols-12`) with horizontal overflow protection (`min-w-0`) | 2-column clause cards inside `.covenant-frame`; stacked about/contact columns |
| **`390×844` (Mobile)** | Compact letterhead (`BayonSolution`) + `Menu` button opening `#mobile-menu-drawer` with `44px` stacked links and CTAs | `2.15rem` serif `H1`, stacked full-width CTAs, compact 3-tab Redline sheet with wrapping margin notes | Thermal slip (`max-w-[360px]`), collateral card, and closing slip (`overflow-x-auto`) stay zero-overflow | Single-column ledger gates, stacked covenant seal, and `pb-20` footer clearance above switcher |

### Inline SVG & Physical Artifact Inventory

| Asset | Location | Purpose | Accessibility Attribute |
| :--- | :--- | :--- | :--- |
| **Bayon Ledger Monogram** | Masthead (`<header>`) & `<link rel="icon">` | Geometric `20×20` ledger mark with vermilion corner block | `aria-hidden="true"` inside link |
| **Hand-Drawn Vermilion Underline** | Hero `H1` (`4,050 ៛ change.`) | Editorial double-stroke SVG pen underline in `#D9381E` | `aria-hidden="true"` |
| **Fountain Pen Nib Icon** | Hero signed attribution line | Marks editorial desk signature (`Toul Tom Poung, Chamkarmon`) | `aria-hidden="true"` |
| **Serrated Thermal Tear Edge** | `#solutions` Module 01 slip | Sawtooth `360×10` SVG receipt perforation below thermal ticket | `aria-hidden="true"` |
| **Binder Paperclip SVG** | `#previews` Paper Binder | Wireframe paperclip anchored to top-right corner of printed spec | `aria-hidden="true"` |
| **Phnom Penh Studio Seal** | `#why-us` Covenant Header | Circular `80×80` geometric stamp (`BAYON · TTP · PHNOM PENH`) | `aria-hidden="true"` |

### JavaScript State & Config Hydration (`app.js`)
- **`hydrateConfigLinks()`:** Reads `window.BAYON_CONFIG` (`shared/bayon-config.js`) to populate `[data-bayon-telegram]`, `[data-bayon-phone]`, `[data-bayon-location]`, and `[data-bayon-rate]` (`4,050 ៛`).
- **`initRedlineTabs()`:** Manages `foreign`, `freelancer`, and `bayon` tab panels, live status stamp (`4 Broken Promises` / `4 Support Gaps` / `4 Rules Owned`), and quick-switch link `#redline-quick-compare`.
- **`initRuleConfigurator()`:** Synchronizes `loanFormula`, `dualCurrency`, `warehouseApproval`, `voidAlert`, `voidSimulatedCount`, and `activeBinderTab` across the 4 left-hand switches, the 3 paper binder tabs, the `ENFORCED` / `UNPROTECTED` stamps, `#sheet-rule-spec`, and the `Copy Rule Spec to Inquiry Form` injector (`#field-workflow`).
- **`initConsultationForm()`:** Validates all 4 required scope brief inputs (`Business Name`, `Business Type & Branch Count`, `Primary Pain or Workflow Rule`, `Telegram Handle or Phone Number`) and generates a prefilled `https://t.me/BayonSolution?text=...` confirmation link without exposing fixed pricing.

### Build & Editorial QA Guardrails
- **Tailwind Compile Target:** `npx tailwindcss -c tailwind.config.js -i src.css -o styles.css --minify` (uses `path.join(__dirname, ...)` in `tailwind.config.js` so `scripts/build-all-css.mjs` resolves reliably from repo root).
- **Zero Fixed Price Tags:** Neither `#redline-test`, `#why-us`, `#about`, nor `#contact` displays fixed package prices (`$X/mo` or flat USD software price tables); the only dollar values shown on the page are illustrative loan/POS simulation samples (`$2,400`, `$14.35`, `$18.50`) and a redlined competitor example.
- **Copy Lint Compliance:** All page copy passes `copy-lint.mjs` with `0 FAIL, 0 WARN`; interactive physical paper artifacts in `#solutions` and `#previews` carry `data-ui="true"` to separate product form strings from landing prose.
- **Contrast Floor:** `muted` (`#5C554B` on `#F2EDE4` `~5.9:1`), `vermilion.hover` (`#B92B14` on light paper `>=5.65:1`), `forest.DEFAULT` (`#1B6B3A` on `#EAF4EE` `~5.7:1`), and `ink` (`#161412` on `#FAF7F2` `~17.3:1`) exceed WCAG 2.1 AA across all sections.


