# Variation 2.5 — High-Density Bento Command

> **Entrypoint:** [`index.html`](./index.html) · **Pages:** [`demos.html`](./demos.html), [`solutions.html`](./solutions.html), [`rollout.html`](./rollout.html), [`contact.html`](./contact.html) · **Logic:** [`app.js`](./app.js) · **Styles:** [`src.css`](./src.css) / [`styles.css`](./styles.css) · **Tokens:** [`tailwind.config.js`](./tailwind.config.js)

---

## 1. Variation Thesis & Multi-Branch Cockpit Architecture

**High-Density Bento Command (`2.5`)** presents BayonSolution as an executive multi-store telemetry board built for owners overseeing 1–4+ Phnom Penh branches (`Toul Tom Poung`, `Boeng Keng Kang`, `Sen Sok`, `Chbar Ampov`). Instead of long editorial bands, every page packs metrics, simulators, leakage matrices, rollout trackers, and consultation controls into an asymmetric **12-column Bento grid** (`14px` outer tiles, `8px` inner pills, `1px solid #E2E8F0` borders, and soft `0 4px 16px rgba(15, 23, 42, 0.06)` elevation).

- **Khmer Default & Instant Bilingual Switching:** Every page ships with `<html lang="km">` as the default render, paired with a persistent `ខ្មែរ / EN` `[data-lang-toggle]` button backed by [`../../shared/bayon-2x-i18n.js`](../../shared/bayon-2x-i18n.js). Khmer mode sets `line-height: 1.75` on `html[lang="km"]`, `line-height: 1.5` on `h1`–`h4`, and `letter-spacing: 0` so Khmer subscripts (*ជើង*) and diacritics never clip.
- **Cross-Page Live State (`BAYON_2X_ENGINE`):** All 3 simulators on [`demos.html`](./demos.html), the rule triggers on [`solutions.html`](./solutions.html), and the offline failover drill on [`rollout.html`](./rollout.html) share `sessionStorage['bayon_2x_state']`. Ringing a sale or simulating a Day +1 overdue ticket immediately updates the `requestAnimationFrame` KPI readouts and inline SVG charts on [`index.html`](./index.html).
- **Zero Fixed Public Pricing:** All pages enforce BayonSolution's commercial rule—no fixed `$X/mo` tiers, full client data ownership, and scoped quotes following a direct engineering consultation in Toul Tom Poung.

---

## 2. Design Token System

All tokens are defined in [`tailwind.config.js`](./tailwind.config.js) (`content: [path.join(__dirname, '*.html'), path.join(__dirname, '*.js')]`) and [`src.css`](./src.css), compiled into minified [`styles.css`](./styles.css).

### Color Palette

| Token | Hex | Surface / Semantic Role |
| :--- | :--- | :--- |
| `canvas` | `#F8FAFC` | Crisp Slate outer page canvas and sticky subnav backdrop |
| `surface` | `#FFFFFF` | Bento tile surface (`14px` radius, `1px solid #E2E8F0` border) |
| `navy` | `#0F172A` | Deep Navy primary ink, active nav pills, dark status bento tiles, footer |
| `ink2` | `#475569` | Secondary copy, axis labels, muted metadata (`>= 4.5:1` on `#FFFFFF` and `#F8FAFC`) |
| `cobalt` | `#2563EB` | Primary CTA fill, active subnav pill, Toul Tom Poung live branch series |
| `cobalt-hover` | `#1D4ED8` | Primary CTA hover fill and accessible ink accent |
| `coral` | `#DC2626` | Shrinkage "Before" bars, Day +1 Overdue alerts, low-stock (`<= 5`) indicators, Manager PIN `4050` guard |
| `safe` | `#15803D` | Shrinkage "After" bars, verified KHQR/PIN state, online/synced badges, on-time loans |
| `amber` | `#B45309` | Chbar Ampov branch series |
| `teal` | `#0F766E` | Sen Sok branch series |
| `line` | `#E2E8F0` | `1px` tile borders, SVG gridlines, table and receipt dividers |

### Typography Stack (Non-Slop)

| Role | Family Stack | Rules |
| :--- | :--- | :--- |
| **Display (`font-display`)** | `Manrope`, `Noto Sans Khmer`, `system-ui`, `sans-serif` | `-0.02em` tracking in EN; `Noto Sans Khmer` with `letter-spacing: 0` in KM |
| **Body (`font-sans`)** | `IBM Plex Sans`, `Noto Sans Khmer`, `system-ui`, `sans-serif` | `16px` base; `html[lang="km"] { line-height: 1.75; }` |
| **Monospace (`font-mono`)** | `JetBrains Mono`, `Noto Sans Khmer`, `monospace` | `font-variant-numeric: tabular-nums` on every USD, KHR (`100 ៛`), PIN, order count, and 80mm receipt |

*(Neither `Space Grotesk` nor `Inter` is used anywhere in this variation.)*

---

## 3. Shape, Motion & Hover Signature

- **Geometry:** `14px` (`--radius-tile` / `rounded-tile`) on outer `.tile` bento cards, `8px` (`rounded-pill`) on inner segmented controls, buttons, badges, and inputs, and `0 4px 16px rgba(15, 23, 42, 0.06)` soft shadow.
- **Sticky Pill-Tab Subnav (`.subnav-wrap`):** Docked below the sticky top navigation bar (`top: 3.5rem`) with `IntersectionObserver` scroll-spy highlighting active sections via `aria-current="location"`.
- **Staggered Bento Scale-In & `rAF` Count-Up:** `.tile[data-reveal]` enters via `IntersectionObserver` scaling from `0.97` to `1` (`480ms cubic-bezier(0.22, 1, 0.36, 1)`), while `[data-count]` KPIs animate via `requestAnimationFrame` with cubic ease-out (`900ms`).
- **Focused Bento Elevation:** Inside `@media (hover: hover) and (pointer: fine)`, hovering a tile lifts it `translateY(-2px)` (`0 10px 28px rgba(15, 23, 42, 0.12)`) while sibling `.tile.is-in:not(:hover)` cards inside the same `.bento` grid dim to `opacity: 0.88`. Touch devices skip hover dimming.
- **Cross-Page Transitions & Reduced Motion:** `@view-transition { navigation: auto; }` handles smooth multi-page transitions, and `@media (prefers-reduced-motion: reduce)` disables animations, scroll smoothing, and `rAF` count delays immediately.

---

## 4. Five-Page Map & Interactive Modules

| Page | Purpose | Key Interactive Bento Modules |
| :--- | :--- | :--- |
| [`index.html`](./index.html) | Multi-Branch Owner Cockpit | Hero + live `1 USD = 4,050 ៛` status tile, 4 `rAF` KPI tiles with multi-series SVG sparklines, interactive **Chart A** (stacked hourly branch bars + legend toggles + keyboard-focusable `<g tabindex="0">` tooltips), interactive branch comparison bars, **Chart B** leakage summary, and 4 subpage cards. |
| [`demos.html`](./demos.html) | All 3 Simulators + 3 SVG Charts | **1. Coffee POS** (`M`/`L`, `0%/50%/100%` ice & sugar, mixed USD + KHR `100 ៛` change rounding, **Bakong KHQR Verify Popup** modal `<dialog>`, bilingual 80mm thermal receipt); **2. Mini-Mart/Pharmacy Counter** (6 SKUs with live stock deduction, **Manager PIN `4050`** guard for `> 5%` discounts & line voids, **Simulate Wi-Fi Drop** queue & auto-sync); **3. Pawn & Micro-Loan Desk** (Flat vs. Reducing schedule in USD/KHR + **Simulate Day +1 Overdue** Telegram bilingual alert); plus **Charts A, B, and C** (radial loan health ring + low-stock `<= 5` stacked bar). |
| [`solutions.html`](./solutions.html) | Theft & Leakage Matrix | Branch-by-branch **Before vs. After** heat-tinted loss matrix, 4 interactive rule triggers (`15% Discount`, `Day +1 Overdue`, `Transfer 20 Units`, `Blind Shift Close`), live audit log, and **Chart B**. |
| [`rollout.html`](./rollout.html) | Multi-Branch Onboarding | 4-stage onboarding bento (`Day 1` → `Day 4` → `Day 8` → `Go-Live`), interactive 7-step branch-by-branch rollout wave slider, live **Offline Failover Drill** synced with `BAYON_2X_ENGINE`, and persistent Phnom Penh hardware readiness checklist (`80mm printer`, `2D scanner`, `KHQR stand`, `Touch POS`, `Cash drawer`). |
| [`contact.html`](./contact.html) | Toul Tom Poung Studio & Form | Counter Lab story, data-ownership guarantee (zero hostage contracts, zero fixed public prices), business-type quick chips, 4-field consultation form generating a live Khmer/English message preview and prefilled `@BayonSolution` Telegram link (`+855 12 888 999`). |

---

## 5. Verification Checklist

- **Script Order on All 5 Pages:** `../../shared/bayon-config.js` → `../../shared/bayon-2x-i18n.js` → `../../shared/bayon-2x-engine.js` → `../../shared/concept-switcher.js` → `./app.js`.
- **Checks Run:**
  - `node --check concepts/02-5-bento-cockpit/app.js`
  - `npx tailwindcss -c tailwind.config.js -i src.css -o styles.css --minify` and `npm run build:css`
  - `node .agents/skills/design-taste-frontend/scripts/copy-lint.mjs` on all 5 Khmer HTML files (and English rendered equivalents): `0 FAIL`.
