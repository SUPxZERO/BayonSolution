# Concept 2.4 — Warm Khmer Café & Hospitality

> **Entrypoint:** [`index.html`](./index.html) · **Demos:** [`demos.html`](./demos.html) · **Solutions:** [`solutions.html`](./solutions.html) · **Rollout:** [`rollout.html`](./rollout.html) · **Contact:** [`contact.html`](./contact.html)
> **Logic:** [`app.js`](./app.js) · **Styles:** [`src.css`](./src.css) / [`styles.css`](./styles.css) · **Tokens:** [`tailwind.config.js`](./tailwind.config.js)

---

## 1. Concept Thesis & Persona

**Warm Khmer Café & Hospitality** translates the physical warmth and counter rhythm of a Phnom Penh specialty café and neighborhood shop into a tactile, Khmer-first (`<html lang="km">`) 5-page web application. Rather than sterile cloud dashboards or generic enterprise templates, every surface pairs warm espresso-and-cream materials with stepped physical counter shadows (`0 3px 0 #1F1916`), a persistent sticky order-ticket summary bar, and bilingual (`ខ្មែរ / EN`) receipt and payment flows.

The product addresses real Cambodian F&B and retail counter operations:
- **Cup Modifiers (`M`/`L`, Ice & Sugar `0%`/`50%`/`100%`):** Cashiers select cup size and ice/sugar modifiers before tapping drinks so kitchen/bar slips and 80mm thermal receipts stay unambiguous during the 6 PM rush.
- **Mixed USD + KHR Checkout (`1 USD = 4,050 ៛`):** Accepts dollars, riel, or mixed tender in a single transaction, deterministically rounding KHR totals and change to the nearest `100 ៛`.
- **Bakong KHQR Verify Popup:** Locks the exact USD and KHR amount inside a pulsing QR verification sheet before settling the order and printing the bilingual 80mm receipt.
- **Shrinkage & Offline Continuity:** Shares live state across all five pages via `window.BAYON_2X_ENGINE` (`sessionStorage['bayon_2x_state']`), including Mini-Mart/Pharmacy Manager PIN (`4050`) guards, Wi-Fi Drop queuing, and Pawn/Loan Day +1 Overdue Telegram alerts.

---

## 2. Visual System & Accessible Contrast Tokens

All tokens are configured in [`tailwind.config.js`](./tailwind.config.js) (`path.join(__dirname, '*.html')`, `path.join(__dirname, '*.js')`) and compiled into [`styles.css`](./styles.css).

| Token | Hex | Role & Usage | Contrast Guard |
| :--- | :--- | :--- | :--- |
| `cream` | `#FAF7F2` | Primary page canvas, header, ticket-no pill, dark-band ink | Paired with `#1F1916` (`>= 15:1`) |
| `sand` | `#EAE2D6` | Alternating section bands, status baselines, chart tracks | Paired with `#1F1916` and `#4E423B` |
| `paper` | `#FFFFFF` | Soft `16px` cards, drink tiles, 80mm receipt paper, dialogs | Base light surface |
| `espresso` | `#1F1916` | Primary display/body ink, `1.5px` borders, stepped shadows, sticky ticket bar & footer | `>= 15:1` on cream/paper |
| `roast` | `#4E423B` | Secondary body prose, nav links, field labels | `>= 7.5:1` on cream/paper |
| `muted` | `#6B5D54` | Subtle metadata, axis labels, secondary descriptions | `>= 5.3:1` on paper/cream |
| `terracotta` | `#C2410C` | Primary CTA fills, awning stripes, rush-hour markers, chart fills | Paired with `#FFFFFF` text (`>= 5.1:1`) |
| `terracotta-ink` | `#9A3412` | Accessible accent text & chart stroke on `#FAF7F2` / `#FFFFFF` | `>= 6.2:1` on light surfaces (`>= 4.5:1`) |
| `matcha` | `#15803D` | Verified KHQR settle state, healthy stock & on-time loans, after-rule bars | Paired with `#FFFFFF` / `#DCEFE2` (`#14532D` ink) |
| `amber` | `#B45309` | Low-stock / warning semantic accents | Paired with `#FDE6D2` / `#7C2D12` ink |

---

## 3. Anti-Slop Typography & Khmer Script Guardrail

| Role | Font Family | Usage | Rules |
| :--- | :--- | :--- | :--- |
| **Khmer Primary** | `Kantumruy Pro` | Default Khmer (`lang="km"`) headings, UI labels, bilingual receipts | `html[lang="km"] { line-height: 1.75; }` and `letter-spacing: 0` on all Khmer headings so subscripts (*ជើង*) and vowels never clip |
| **Latin Display & Body** | `DM Sans` | English (`lang="en"`) headings and prose (explicitly avoids `Plus Jakarta Sans`) | `-0.025em` display tracking on `h1`/`h2` when `html[lang="en"]` is active |
| **Numeric / Thermal Mono** | `JetBrains Mono` | USD/KHR figures, `100 ៛` rounding, timestamps, PINs, tooltips, 80mm receipts | `font-variant-numeric: tabular-nums` globally via `.mono` / `.tabular-nums` |

---

## 4. Shape, Motion, Scroll & Hover Signature

- **Soft Tactile Geometry:** `16px` (`rounded-card`) soft cards, `8px` (`rounded-chip`) modifier chips, `1.5px solid #1F1916` borders, and stepped tactile shadows (`0 3px 0 #1F1916`).
- **Sticky Order-Ticket Summary Bar:** Positioned sticky at the top of every page (`.ticket-bar`) with a scalloped bottom edge (`radial-gradient`), displaying the live ticket number, item count, USD/KHR total, session sale count, and direct link to `demos.html#coffee`.
- **Springy Staggered Rise:** `.rise` elements and `[data-draw]` SVG charts enter via `IntersectionObserver` using `cubic-bezier(0.22, 1, 0.36, 1)` (`--spring`) with staggered `--i` delays.
- **Touch-Safe Hover & Press Physics:** Card lifts (`translateY(-3px)`, shadow deepening to `0 6px 0 #1F1916`) are gated inside `@media (hover: hover) and (pointer: fine)`; `:active` states press crisply downward (`translateY(2px)` / `translateY(3px)`).
- **Navigation & Reduced Motion:** Includes `@view-transition { navigation: auto; }` and complete `@media (prefers-reduced-motion: reduce)` fallbacks disabling animations and scroll smoothing.

---

## 5. Five-Page Architecture & Live Simulator Sync

| Page | Purpose | Interactive & Visual Highlights |
| :--- | :--- | :--- |
| [`index.html`](./index.html) | **Home** | Café counter hero with awning/shelf framing, above-the-fold **Quick Drink Tester** (`M`/`L` + 3 drinks synced to the sticky ticket bar), and live **Chart A** & **Chart C** previews. |
| [`demos.html`](./demos.html) | **Live Demos** | Tabbed workbench with Coffee Shop POS highlighted first (`Start here`), Mini-Mart/Pharmacy Counter (Manager PIN `4050` + Wi-Fi Drop), Pawn/Loan Desk (`Flat`/`Reducing` + Day +1 Telegram preview), **Bakong KHQR Verify Popup**, bilingual 80mm receipt, and all 3 inline SVG charts (**Chart A, B, C**). |
| [`solutions.html`](./solutions.html) | **Solutions** | Modifier accuracy comparison, interactive Bar & Kitchen slip routing checkboxes, 4 shrinkage rule tests (`15%` discount block, Day +1 overdue, 20-unit branch transfer, blind shift close), and **Chart B**. |
| [`rollout.html`](./rollout.html) | **Rollout** | 4-stage onboarding (`Day 1` → `Day 4` → `Day 8` → `Go-Live`), interactive offline rush-hour continuity test, and Phnom Penh counter hardware specifications. |
| [`contact.html`](./contact.html) | **Contact** | Toul Tom Poung Counter Lab story, data-ownership & zero-fixed-public-price guarantees, quick business-type chips, and 4-field form generating a prefilled `@BayonSolution` Telegram link. |

---

## 6. Inline SVG Charts (Zero Libraries)

- **Chart A (6 PM Rush-Hour Sales):** Smooth cubic-bezier area curve (`smoothPath`) with terracotta gradient fill, interactive keyboard-focusable node buttons (`44×44px` hit targets, Left/Right arrow navigation), floating pill tooltip, and live bump animation when a sale lands.
- **Chart B (Before vs. After Shrinkage):** Rounded horizontal comparison bars contrasting unlogged Excel losses against PIN `4050` + blind close enforcement, with hover/focus pill tooltips and live blocked-attempt counter.
- **Chart C (Loan & Inventory Health):** Dual concentric rounded donut rings (`pathLength="100"`, `stroke-linecap="round"`) in Matcha (`#15803D`) and Terracotta (`#C2410C`), tracking On-Time vs. Overdue Day +1 loans and healthy vs. low-stock SKUs (`Stock <= 5`).
