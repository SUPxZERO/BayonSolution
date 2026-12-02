# Concept 2.2 — Left-Rail Counter Cockpit (`DESIGN.md`)

> **Brand:** BayonSolution · Toul Tom Poung, Chamkarmon, Phnom Penh, Cambodia
> **Variation ID:** `2.2` (`concepts/02-2-night-terminal/`)
> **Front Page:** Unified Concept 02 Left-Rail Counter Cockpit (`index.html`, light `#F7F5F2` Stone + `#161514` Hardware Rail & Counter Deck)
> **Subpages:** Dark Night-Shift Terminal preserved on `demos.html`, `solutions.html`, `rollout.html`, and `contact.html`

---

## 1. Concept & Layout Architecture (2.2)

Variation **2.2** serves as **Concept 02 · Left-Rail Counter Cockpit & Wide Stage**:
- **Front Page (`index.html`):** Built in Concept 02's unified visual family (`Stone #F7F5F2`, `Canvas #FFFFFF`, `Hardware #161514`, `Electric #006AFF` / `#0052CC` ink, `Signal #B83200`, `Safe #15803D`, `Rule #DDD8D0`) with `<body class="c02-front" data-page="index" data-variant="2.2">` powered by `shared/bayon-2x-front.js`.
- **Dark Subpages (`demos.html`, `solutions.html`, `rollout.html`, `contact.html`):** Retain the existing low-glare dark terminal palette (`#090A0C` / `#101216` / `#38BDF8`) powered by `./app.js`, with all existing Tailwind keys and CSS layers preserved intact (`body.c02-front` scopes all Concept 02 light/hardware front-page styles).
- **Bilingual & Shared State:** Defaults to natural **Khmer (`<html lang="km">`)** with instant `ខ្មែរ / EN` toggle (`[data-lang-toggle]`) backed by `shared/bayon-2x-i18n.js` (`localStorage['bayon_lang']`). Quick-Ring sales on `index.html` and full registers on `demos.html` share `sessionStorage['bayon_2x_state']` via `shared/bayon-2x-engine.js`.

---

## 2. Visual & Typographic System

### 2.1 Concept 02 Unified Front-Page Tokens (`body.c02-front`)

| Token / Tailwind Key | Value | Role |
| :--- | :--- | :--- |
| `c02stone` / `--c02-stone` | `#F7F5F2` | Page canvas floor |
| `c02canvas` / `--c02-canvas` | `#FFFFFF` | Top utility bar, KPI cards, simulator launchers, chart cards, footer |
| `c02panel` / `--c02-panel` | `#EDE9E3` | Secondary warm panels and hardware checklist well |
| `c02rig` / `--c02-rig` | `#161514` | Collapsible left rail, 12-col Counter Deck, 6 PM diagnostic console |
| `c02ink` / `c02ink2` | `#141312` / `#4A4744` | Primary and secondary ink on light surfaces (`>= 4.5:1` AA contrast) |
| `c02electric` / `c02electricInk` | `#006AFF` / `#0052CC` | Pill CTA fill (`#006AFF` + `#FFFFFF`) and accessible blue text (`#0052CC`) |
| `c02electricSoft` | `#E6F0FF` | Selection highlight and electric soft badge fill |
| `c02signal` / `c02safe` / `c02amber` | `#B83200` / `#15803D` / `#B45309` | Before series / alerts, verified / after series, and low-stock warnings |
| `c02rule` | `#DDD8D0` | 1px hairline borders and animated `.c02-rule-draw` dividers |

### 2.2 Typography, Shape & Khmer Guardrail

- **Front-Page Fonts:** `Kantumruy Pro` (Khmer), `Outfit` (headings), `Work Sans` (UI/body), `JetBrains Mono` (`tabular-nums` for USD, KHR, clock, and receipt figures).
- **Shape Tokens:** `9999px` pill keys (CTAs, vertical tabs, stress-test buttons, badges), `12px` tiles and cards, `20px` hardware rig/console frames, and CSS serrated 80mm thermal receipt edge (`.c02-serrated`).
- **Khmer Guardrail:** `html[lang="km"]` preserves `line-height: 1.75` and `letter-spacing: 0` on headings so Khmer subscripts (*ជើង*) and vowels never clip.

---

## 3. Navigation, Chrome & Stage Structure (`index.html`)

- **Collapsible Left Vertical Rail (`#c02-rail`):** `248px` `#161514` desktop sidebar (`lg` >= `1024px`) collapsing cleanly to `76px` via `[data-c02-rail-toggle]` (`localStorage['bayon22_rail']`). Includes `BayonSolution 2.2` identity, 5-page navigation, `01–04` vertical scroll-spy (`[data-c02-spy]`), live Asia/Phnom Penh clock (`[data-c02-clock]`), and primary `Open POS Demo -> demos.html` pill CTA. On mobile/tablet (`< 1024px`), `[data-c02-menu-btn]` opens the `#c02-mobile-nav` drawer.
- **Crisp `#FFFFFF` Top Utility Bar:** Mobile menu trigger, vertical selector pills (`Retail` / `Pharmacy` / `Pawn` via `[data-c02-vertical]`), live section counter (`[data-c02-sec-counter]`), and `ខ្មែរ / EN` toggle (`[data-lang-toggle]`).
- **Stage 01 (`#stage-counter`):** 4-KPI live ribbon (`todayUsd`, `todayKhr`, `orders`, `savedUsd` with `data-countup="1"`) above a wide 12-col `#161514` Counter Deck:
  - **Left 7 cols:** Active vertical badge (`[data-c02-v-badge]`), headline (`h1[data-c02-v-headline]`), promise (`[data-c02-v-promise]`), 4-item Quick-Ring grid (`[data-c02-tiles data-count="4"]`), live cart total (`[data-c02-total-usd]` / `[data-c02-total-khr]`), `[data-c02-complete]`, and `Open Full POS -> demos.html`.
  - **Right 5 cols:** `[data-c02-receipt]` 80mm serrated bilingual thermal slip dock, Bakong KHQR verified badge (`1 USD = 4,050 ៛`), and live status readout (`[data-c02-msg]`).
- **Stage 02 (`#stage-simulators`):** 3 simulator launcher cards linking to `demos.html#coffee`, `demos.html#retail` (PIN 4050 + `lowStock` KPI), and `demos.html#loan` (`overdue` KPI).
- **Stage 03 (`#stage-charts`):** Full-width `#FFFFFF` telemetry cards rendering live `[data-c02-chart="a"]` (hourly 6 PM rush bar chart) and `[data-c02-chart="b"]` (Before vs After leakage reduction).
- **Stage 04 (`#stage-stress`):** Interactive 6 PM Stress-Test console (`[data-c02-stress="router|void|drift"]`) with live diagnostic trace (`[data-c02-s-log]`) and system guarantee, Phnom Penh hardware checklist, destination cards (`solutions.html`, `rollout.html`, `contact.html`), and footer (zero fixed public `$X/mo` pricing).

---

## 4. File Inventory & Build Verification

- `tailwind.config.js` — CommonJS config preserving dark subpage tokens, adding `../../shared/bayon-2x-front.js` to `content` and `c02*` colors/fonts.
- `src.css` & `styles.css` — Preserves subpage dark terminal CSS and appends scoped `body.c02-front` system; compiled via `npx tailwindcss -c tailwind.config.js -i src.css -o styles.css --minify`.
- `index.html` — Layout 2.2 front page loading `bayon-config.js`, `bayon-2x-i18n.js`, `bayon-2x-engine.js`, `bayon-2x-front.js`, and `concept-switcher.js` (without `./app.js`).
- `demos.html`, `solutions.html`, `rollout.html`, `contact.html`, `app.js` — Preserved as dark Night-Shift Terminal subpages.
