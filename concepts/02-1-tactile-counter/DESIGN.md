# Concept 2.1 — Tactile Hardware Counter (`concepts/02-1-tactile-counter/`)

> **Evolved Concept 02 · Khmer-Default 5-Page Multi-Simulator Site.**
> Warm counter stone (`#F7F5F2`), canvas white (`#FFFFFF`), and matte-black hardware frames (`#161514`) paired with electric POS blue (`#006AFF`), bilingual 80mm thermal receipts, and interactive Cambodian retail/café/pawn workflows.

---

## 1. Visual Tokens & Typography

| Token | Hex | Role & Surface Usage | WCAG AA Contrast Check |
| :--- | :--- | :--- | :--- |
| `stone` | `#F7F5F2` | Primary counter background, hero, inset cards | Paired with `#141312` (`16.7:1`) and `#4A4744` (`8.2:1`) |
| `canvas` | `#FFFFFF` | Cards, header, 80mm receipt paper | Base light surface (`>= 18:1` with `#141312`) |
| `panel` | `#EDE9E3` | Sticky table headers (`sched th`) | Paired with `#141312` (`15.0:1`) |
| `hardware` / `--rig` | `#161514` | Matte-black hardware rig, KHQR tooltip, footer | Paired with `#FFFFFF` (`18.1:1`) and `white/80` (`>11:1`) |
| `electric` | `#006AFF` | Primary pill CTA fill, scroll progress bar, rush-hour bar | `#FFFFFF` on `#006AFF` (`4.57:1`) |
| `electric-ink` | `#0052CC` | Accessible text links, active nav text, SKU prices, eyebrows | `#0052CC` on `#FFFFFF` (`7.5:1`) and `#F7F5F2` (`6.9:1`) |
| `electric-soft` | `#E6F0FF` | Active nav pill (`aria-current="page"`), Telegram bubbles, selection | Paired with `#0052CC` / `#141312` |
| `signal` | `#B83200` | PIN-locked warnings, Before shrinkage bars, overdue status | `#B83200` on `#FFFFFF` (`5.9:1`) and `#F7F5F2` (`5.5:1`) |
| `safe` | `#15803D` | Verified KHQR, After shrinkage bars, online LED, on-time loans | `#15803D` on `#FFFFFF` (`5.1:1`) |
| `amber` | `#B45309` | Low-stock (`<= 5`), waiting KHQR, queued offline receipt | `#B45309` on `#FFFFFF` (`5.0:1`) |
| `rule` | `#DDD8D0` | `1px` card borders, dashed chart gridlines | Non-text divider |

### Typography & Khmer Script Guardrails
- **Khmer Primary (`html[lang="km"]`, default):** `Kantumruy Pro` with `line-height: 1.75` on `html[lang="km"]` and `letter-spacing: 0; line-height: 1.55` on Khmer headings (`h1`–`h4`) so subscripts (*ជើង*) and upper/lower vowels never clip.
- **Latin Display & UI (`html[lang="en"]`):** `Outfit` (`600`, `700`, `-0.03em` tracking) for headings and `Work Sans` (`400`, `500`, `600`) for body copy.
- **Numeric / Receipt Monospace:** `JetBrains Mono` (`400`, `500`, `600`) with `font-variant-numeric: tabular-nums` on all prices (`$`, `៛`), stock counts, barcodes, 80mm thermal receipts, and SVG chart axes.

### Shape & Edge Language
- `9999px` (`rounded-full`) pill buttons and segmented controls with physical key-press bottom bevel (`box-shadow: 0 3px 0 ...`, `transform: translateY(2px)` on `:active`).
- `12px` (`rounded-tile`) SKU touch tiles, input fields, and inset summary boxes.
- `20px` (`rounded-frame`) matte-black hardware rigs (`.rig`) and surface cards (`.card`).
- Serrated `80mm` thermal receipt bottom edge (`.thermal-edge-bottom` inline SVG tooth pattern).

---

## 2. Front-Page Architecture (Layout 2.1 · Asymmetric Hardware Counter Split) & 5-Page System

`index.html` runs `<body class="c02-front" data-page="index" data-variant="2.1">` and loads the shared front-page controller without `./app.js`:
`../../shared/bayon-config.js` → `../../shared/bayon-2x-i18n.js` → `../../shared/bayon-2x-engine.js` → `../../shared/bayon-2x-front.js` → `../../shared/concept-switcher.js`.

Subpages (`demos.html`, `solutions.html`, `rollout.html`, `contact.html`) load `./app.js` instead of `bayon-2x-front.js`. All 5 pages default to `<html lang="km">`, include `[data-lang-toggle]` (`ខ្មែរ / EN`) in the sticky header, and mark the active page with `aria-current="page"`.

| Band / Page | Purpose | Interactive & Visual Elements |
| :--- | :--- | :--- |
| [`index.html`](./index.html) · Hero (`#F7F5F2`) | 50/50 Asymmetric Hardware Counter Split | Left: Cambodian vertical selector (`[data-c02-vertical="retail\|pharmacy\|pawn"]`), dynamic headline/promise/badge (`[data-c02-v-headline]`, `[data-c02-v-promise]`, `[data-c02-v-badge]`), dual pill CTAs (`demos.html`, `contact.html`), zero public pricing notice. Right: `#161514` `20px` counter rig (`.c02-rig`) with Bakong KHQR verified badge, `[data-c02-tiles data-count="3"]`, live `USD` + `KHR (4,050 ៛)` totals, `[data-c02-complete]`, `[data-c02-msg]`, and recessed printer slot dropping the 80mm serrated slip (`[data-c02-receipt]`). |
| [`index.html`](./index.html) · Band 2 (`#FFFFFF`) | Hardware, Simulators & Rules | Phnom Penh counter hardware strip (`80mm`, `2D scanner`, `Bakong KHQR`, `RJ11 drawer`), 3 clickable Simulator Test cards (`demos.html#coffee`, `demos.html#retail`, `demos.html#loan`), and an Enforced Rules teaser linking to `solutions.html`. |
| [`index.html`](./index.html) · Band 3 (`#F7F5F2`) | Live KPIs & Dual Charts | 4 live KPI tiles (`[data-c02-kpi="todayUsd\|todayKhr\|orders\|peak"]`) with count-up animation + side-by-side `[data-c02-chart="a"]` and `[data-c02-chart="b"]` inline SVGs synced from `BAYON_2X_ENGINE`. |
| [`index.html`](./index.html) · Band 4 (`#161514`) | 6 PM Stress-Test Console & Subpage Nav | 2-pane interactive 18:00 failure console (`[data-c02-stress="router\|void\|drift"]`, `[data-c02-s-kicker]`, `[data-c02-s-badge]`, `[data-c02-s-title]`, `[data-c02-s-log]`, `[data-c02-s-guarantee]`, `[data-c02-s-metric]`), followed by 4 subpage cards (`demos.html`, `solutions.html`, `rollout.html`, `contact.html`) and footer. |
| [`demos.html`](./demos.html) | Live Counter Simulators | Tabbed workspace (`Coffee shop`, `Mini-mart & pharmacy`, `Pawn & micro-loan`) paired with a **sticky 80mm bilingual receipt column** (`.sticky-receipt`). Includes: (1) Coffee POS with `M`/`L` (+`$0.50`), ice/sugar (`0% / 50% / 100%`), mixed USD/KHR cash tender (`100 ៛` change rounding), and **Bakong KHQR Verify Popup** with pulse ring; (2) Mini-mart/Pharmacy with 6 SKUs, live stock deduction (`<= 5` low-stock flag), **Manager PIN `4050`** guard for `> 5%` discounts & line voids, and **Simulate Wi-Fi Drop** offline queue + sync; (3) Pawn/Micro-Loan calculator (`Flat` vs. `Reducing balance`, `$500–$25,000`, `3–24` months) + **Simulate Day +1 Overdue** bilingual Telegram preview; plus **Chart A**, **Chart B**, and **Chart C** inline SVGs. |
| [`solutions.html`](./solutions.html) | Operational Rules | Before/After rule cards with interactive proofs (`Try a 15% discount`, `Simulate Day +1 overdue` with bilingual Telegram alert preview, `Transfer 20 units`, `Blind shift close`) + **Chart B** (`Before vs. After Shrinkage & Cash Leakage`) and blocked-attempts KPI counter. |
| [`rollout.html`](./rollout.html) | Rollout & Hardware | 4-stage onboarding timeline (`Day 1` → `Day 4` → `Day 8` → `Go-Live`), interactive matte-black **Offline Continuity Drill** (`Simulate Wi-Fi drop`, `Ring a test sale`, `Sync now` + live receipt feed), and Phnom Penh hardware specification cards (`Xprinter / Epson 80mm`, `2D Scanners`, `Bakong KHQR Stand`, `Windows / Android Touch`, `RJ11 Cash Drawer`). |
| [`contact.html`](./contact.html) | Counter Lab & Inquiry | Toul Tom Poung Counter Lab story, data-ownership & zero-fixed-public-pricing guarantee, business-type setup chips, and a 4-field consultation form generating a live bilingual preview + prefilled `https://t.me/BayonSolution?text=...` link alongside `+855 12 888 999`. |

---

## 3. Motion, Scroll & Accessibility Guardrails

- **Scroll & Transitions:** Top `#006AFF` hairline scroll-progress bar (`#scroll-progress`, `transform: scaleX(...)` via `requestAnimationFrame`), `@view-transition { navigation: auto; }`, `IntersectionObserver` scroll-reveal and SVG bar grow-in (`transform: scaleY(0 -> 1)`).
- **Tactile & Touch-Safe Hovers:** Physical hardware key-press (`translateY(2px)` on `:active`), receipt slide-out animation (`.receipt-slide`), Bakong KHQR dual pulse ring (`.khqr-pulse-ring`), and pointer hovers scoped inside `@media (hover: hover) and (pointer: fine)`.
- **Keyboard & Screen-Reader Rigor:** Roving arrow-key tablist navigation on `demos.html`, focus trap + `Escape` close + trigger focus restoration on the KHQR modal, `tabindex="0"` + `aria-label` + `aria-live` announcements on all SVG chart bars, and `>= 44px` touch targets across all controls.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables animations/transitions and locks SVG bars and reveals into their final visible state immediately.
