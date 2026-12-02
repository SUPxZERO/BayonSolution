# Concept 2.4 — Centered 80mm Receipt Showcase & Sticky Ticket Bar

> **Entrypoint:** [`index.html`](./index.html) (`body.c02-front`, `data-variant="2.4"`) · **Demos:** [`demos.html`](./demos.html) · **Solutions:** [`solutions.html`](./solutions.html) · **Rollout:** [`rollout.html`](./rollout.html) · **Contact:** [`contact.html`](./contact.html)
> **Front Controller:** [`../../shared/bayon-2x-front.js`](../../shared/bayon-2x-front.js) · **Subpage Logic:** [`app.js`](./app.js) · **Styles:** [`src.css`](./src.css) / [`styles.css`](./styles.css) · **Tokens:** [`tailwind.config.js`](./tailwind.config.js)

---

## 1. Concept Thesis & Layout 2.4 Architecture

Variation **2.4 (Centered 80mm Receipt Showcase & Sticky Ticket Bar)** unifies the front page ([`index.html`](./index.html)) into **Concept 02's Stone & Electric Visual Family** while preserving the warm café/espresso tokens in [`src.css`](./src.css) and [`tailwind.config.js`](./tailwind.config.js) for the interactive subpages ([`demos.html`](./demos.html), [`solutions.html`](./solutions.html), [`rollout.html`](./rollout.html), [`contact.html`](./contact.html)).

All Concept 02 front-page styling is strictly scoped under `html:has(body.c02-front)` and `body.c02-front`, powered by [`../../shared/bayon-2x-front.js`](../../shared/bayon-2x-front.js) alongside [`../../shared/bayon-config.js`](../../shared/bayon-config.js), [`../../shared/bayon-2x-i18n.js`](../../shared/bayon-2x-i18n.js), [`../../shared/bayon-2x-engine.js`](../../shared/bayon-2x-engine.js), and [`../../shared/concept-switcher.js`](../../shared/concept-switcher.js).

Key Layout 2.4 elements on [`index.html`](./index.html):
- **Sticky Concept 02 Header + Sticky `#161514` Live Ticket Summary Bar (`[data-c02-ticket-bar]`):** Keeps the 5-page navigation, `ខ្មែរ / EN` language toggle (`[data-lang-toggle]`), live order number (`[data-c02-tk="no"]`), dual-currency total (`[data-c02-tk="usd"]`, `[data-c02-tk="khr"]`), order count (`[data-c02-tk="orders"]`), scroll progress indicator (`#c02-progress`), and 1-click `#006AFF` pill CTA (`demos.html#coffee`) pinned across scroll.
- **Band 1 — Centered Showcase Hero & 3-Column Centerpiece Stage (`#F7F5F2` Stone):** Centered Retail / Pharmacy / Pawn vertical selector pills (`[data-c02-vertical]`), dynamic headline/promise (`[data-c02-v-headline]`, `[data-c02-v-promise]`), dual pill CTAs, and a 12-column centerpiece stage:
  - **Left (4 cols):** Tactile Quick-Ring Card (`[data-c02-tiles data-count="3"]`, `[data-c02-complete]`, `[data-c02-msg]`) with `12px` SKU tiles.
  - **Center (4 cols, elevated focal point):** `#161514` 80mm thermal printer slot (`.c02-centerpiece-lift`) dispensing `[data-c02-receipt]` with a CSS serrated bottom edge (`.c02-serrated`).
  - **Right (4 cols):** Dual-Currency & Bakong KHQR Card (`[data-c02-total-usd]`, `[data-c02-total-khr]`, `1 USD = 4,050 ៛` / `100 ៛` rounding) plus live count-up KPIs (`todayUsd`, `todayKhr`, `orders`, `peak`).
- **Band 2 — Horizontal 3-Simulator Test Deck & Enforced Rules (`#FFFFFF` Canvas):** Direct launch cards for **Coffee POS** (`demos.html#coffee`), **Mini-Mart & Pharmacy PIN 4050** (`demos.html#retail`), and **Pawn & Overdue** (`demos.html#loan`), paired with enforced 6 PM cash rules and Phnom Penh counter hardware specs.
- **Band 3 — Full-Width Live Charts (`#F7F5F2` Stone):** Full-width interactive inline SVG **Chart A** (`[data-c02-chart="a"]`, 6 PM rush-hour revenue) and **Chart B** (`[data-c02-chart="b"]`, Before vs. After monthly leakage) with keyboard tooltips and live session sync.
- **Band 4 — Interactive 6 PM Stress-Test Console & Subpage Directory (`#161514` Hardware):** Interactive failure trace console (`[data-c02-stress="router|void|drift"]`), 4 subpage cards, and zero-public-price footer.

---

## 2. Visual System & Accessible Contrast Tokens

### Front Page (`body.c02-front`, Concept 02 Unified Family)

| Token | Hex | Role & Usage | Contrast Guard |
| :--- | :--- | :--- | :--- |
| `c02stone` | `#F7F5F2` | Primary hero & charts band canvas | Paired with `#141312` (`>= 17:1`) |
| `c02canvas` | `#FFFFFF` | Header, Band 2 simulator deck, `20px` rig cards, 80mm receipt paper | Paired with `#141312` (`>= 18:1`) |
| `c02panel` | `#EDE9E3` | Receipt well, status baseline, subtle card contrast | Paired with `#141312` & `#4A4744` |
| `c02hardware` | `#161514` | Sticky ticket bar, 80mm printer slot, Band 4 stress console & footer | Paired with `#FFFFFF` / `#F7F5F2` (`>= 16:1`) and `#D6D1C9` (`>= 10:1`) |
| `c02electric` / `c02electricink` | `#006AFF` / `#0052CC` | Primary `9999px` pill CTAs (`#FFFFFF` text) and high-contrast electric ink on light surfaces | `#FFFFFF` on `#006AFF` (`4.7:1`); `#0052CC` on `#FFFFFF`/`#E6F0FF` (`>= 6.4:1`) |
| `c02signal` | `#B83200` | Before-system leakage bars, PIN `4050` rule markers, error/void states | `>= 5.9:1` on `#FFFFFF`; `#FF8A5C` on `#161514` (`7.7:1`) |
| `c02safe` | `#15803D` | Verified KHQR state, after-rule bars, offline-queue safe badges | `>= 5.1:1` on `#FFFFFF`; `#4ADE80` on `#161514` (`10.9:1`) |
| `c02rule` | `#DDD8D0` | `1px` crisp structural borders on cards, tiles, and dividers | Paired with `#8A847B` dashed receipt rules |

### Subpages (`demos.html`, `solutions.html`, `rollout.html`, `contact.html`)

Existing warm café tokens (`cream` `#FAF7F2`, `sand` `#EAE2D6`, `espresso` `#1F1916`, `terracotta` `#C2410C`, `terracotta-ink` `#9A3412`, `matcha` `#15803D`, `amber` `#B45309`, stepped `0 3px 0 #1F1916` shadows) remain preserved in [`tailwind.config.js`](./tailwind.config.js) and [`src.css`](./src.css) for all subpages driven by [`app.js`](./app.js).

---

## 3. Typography, Geometry & Motion Guardrails

| Role | Font Family | Usage | Rules |
| :--- | :--- | :--- | :--- |
| **Khmer Primary** | `Kantumruy Pro` | Default Khmer (`lang="km"`) headings, UI labels, bilingual 80mm receipts | `html[lang="km"]:has(body.c02-front) { line-height: 1.75; }` and `letter-spacing: 0;` on all Khmer headings so subscripts (*ជើង*) and vowels never clip |
| **Latin Display** | `Outfit` | English (`lang="en"`) section headings and hero display | `-0.025em` display tracking on `h1`/`h2` when `html[lang="en"]` is active |
| **Latin Body** | `Work Sans` | English prose, nav links, and form/tile labels | `line-height: 1.6` |
| **Numeric / Thermal Mono** | `JetBrains Mono` | USD/KHR figures, `100 ៛` rounding, timestamps, PINs, tooltips, 80mm receipts | `font-variant-numeric: tabular-nums` globally via `.mono` / `.num` |

- **Unified Geometry:** `9999px` pill keys and CTAs, `12px` quick-ring tiles (`.c02-tile`), `20px` rig cards (`.c02-rig-card`), and CSS serrated 80mm thermal slip (`.c02-serrated`).
- **Touch-Safe Hover & Reduced Motion:** Hover lifts (`.c02-centerpiece-lift`, `.c02-hover-lift`, `.c02-tile`) are gated inside `@media (hover: hover) and (pointer: fine)`; `@media (prefers-reduced-motion: reduce)` disables animations, transitions, and smooth scroll.

---

## 4. Five-Page Architecture & Live Simulator Sync

| Page | Purpose | Interactive & Visual Highlights |
| :--- | :--- | :--- |
| [`index.html`](./index.html) | **Home (2.4 Showcase)** | Sticky `#161514` Live Ticket Bar, vertical selector pills, **3-Column Centerpiece Stage** (Quick-Ring 3-SKU pad + elevated `#161514` 80mm serrated receipt dispenser + Dual-Currency/KHQR KPIs), 3-simulator deck, full-width Chart A & B, and interactive 6 PM Stress-Test console. |
| [`demos.html`](./demos.html) | **Live Demos** | Tabbed workbench with Coffee Shop POS (`M`/`L`, `0/50/100%` ice & sugar), Mini-Mart/Pharmacy Counter (Manager PIN `4050` + Wi-Fi Drop), Pawn/Loan Desk (`Flat`/`Reducing` + Day +1 Telegram preview), Bakong KHQR Verify Popup, bilingual 80mm receipt, and Chart A, B, C. |
| [`solutions.html`](./solutions.html) | **Solutions** | Modifier accuracy comparison, Bar & Kitchen slip routing, 4 shrinkage rule tests (`15%` discount block, Day +1 overdue, 20-unit branch transfer, blind shift close), and Chart B. |
| [`rollout.html`](./rollout.html) | **Rollout** | 4-stage onboarding (`Day 1` → `Day 4` → `Day 8` → `Go-Live`), offline rush-hour continuity test, and Phnom Penh counter hardware specifications. |
| [`contact.html`](./contact.html) | **Contact** | Toul Tom Poung Counter Lab story, data-ownership & zero-fixed-public-price guarantees, quick business-type chips, and 4-field form generating a prefilled `@BayonSolution` Telegram link. |
