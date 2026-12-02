# Variation 2.5 — High-Density Bento Command Cockpit

> **Entrypoint:** [`index.html`](./index.html) (`body.c02-front`, `data-variant="2.5"`) · **Subpages:** [`demos.html`](./demos.html), [`solutions.html`](./solutions.html), [`rollout.html`](./rollout.html), [`contact.html`](./contact.html) · **Controllers:** [`../../shared/bayon-2x-front.js`](../../shared/bayon-2x-front.js) (`index.html`), [`app.js`](./app.js) (subpages) · **Styles:** [`src.css`](./src.css) / [`styles.css`](./styles.css) · **Tokens:** [`tailwind.config.js`](./tailwind.config.js)

---

## 1. Variation Thesis & Layout 2.5 Front-Page Architecture

**2.5 · High-Density Bento Command Cockpit** opens [`index.html`](./index.html) directly into a **12-column asymmetric Concept 02 Bento grid** (`.c02-bento-grid`) without a traditional top editorial hero banner. It shares Concept 02's unified warm stone and hardware visual system (`#F7F5F2` Stone, `#FFFFFF` Canvas, `#EDE9E3` Panel, `#161514` Hardware, `#006AFF` Electric, `#B83200` Signal, `#15803D` Safe, `#DDD8D0` Rule) scoped strictly under `body.c02-front`, while preserving the existing Slate/Navy tokens on subpages (`demos.html`, `solutions.html`, `rollout.html`, `contact.html`).

- **Sticky Pill Subnav (`[data-c02-subnav]`):** Docked beneath the sticky Concept 02 header (`top: 4rem`), with `IntersectionObserver` scroll-spy highlighting `#bento-cockpit`, `#bento-charts`, `#bento-simulators`, and `#bento-stress`.
- **Band 1 (`#bento-cockpit`) — 12-Col Asymmetric Bento Split:**
  - **Tile 1 (`col-span-12 lg:col-span-7`, `#FFFFFF` `20px` bento card):** Retail/Pharmacy/Pawn vertical pill switcher (`[data-c02-vertical]`), dynamic H1 (`[data-c02-v-headline]`), promise copy (`[data-c02-v-promise]`), primary `#006AFF` pill CTA (`Launch Simulators → demos.html`), zero-pricing statement, and 4 `rAF` count-up KPI sub-tiles (`todayUsd`, `todayKhr`, `orders`, `savedUsd` via `data-countup="1"`).
  - **Tile 2 (`col-span-12 lg:col-span-5`, `#161514` `20px` bento rig):** Interactive Quick-Ring counter (`[data-c02-tiles data-count="3"]`, `12px` tiles), live dual-currency totals (`[data-c02-total-usd]`, `[data-c02-total-khr]`), `[data-c02-complete]`, status readout (`[data-c02-msg]`), and compact 80mm bilingual thermal receipt (`[data-c02-receipt]`) with CSS serrated bottom edge (`.c02-serrated`).
- **Band 2 (`#bento-charts`) — Telemetry & Risk Monitor:**
  - **Tile 3 (`col-span-12 lg:col-span-8`):** Live 6 PM Rush-Hour SVG Chart A (`[data-c02-chart="a"]`) with peak-hour readout (`[data-c02-kpi="peak"]`) and keyboard-accessible bar tooltips.
  - **Tile 4 (`col-span-12 lg:col-span-4`):** Live Stock (`[data-c02-kpi="lowStock"]`), Day `+1` Overdue (`[data-c02-kpi="overdue"]`), and Blocked Voids (`[data-c02-kpi="blocked"]`) alert monitor with direct buttons to [`demos.html#retail`](./demos.html#retail) and [`demos.html#loan`](./demos.html#loan).
- **Band 3 (`#bento-simulators`) — 6-Tile Bento Action Matrix:** 3 simulator launch tiles (`demos.html#coffee`, `demos.html#retail`, `demos.html#loan`) paired with 3 `#EDE9E3` Panel subpage tiles (`solutions.html`, `rollout.html`, `contact.html`).
- **Band 4 (`#bento-stress`) — 6 PM Stress-Test Bento Console:** Interactive selector (`[data-c02-stress="router|void|drift"]`) driving the `#161514` diagnostic trace console (`[data-c02-s-log]`, `[data-c02-s-badge]`, `[data-c02-s-guarantee]`, `[data-c02-s-metric]`), followed by the `#161514` zero-public-pricing footer.
- **Khmer Default & Cross-Page State:** `<html lang="km">` with `ខ្មែរ / EN` `[data-lang-toggle]` backed by [`../../shared/bayon-2x-i18n.js`](../../shared/bayon-2x-i18n.js) and live `sessionStorage['bayon_2x_state']` synced via [`../../shared/bayon-2x-engine.js`](../../shared/bayon-2x-engine.js).

---

## 2. Design Token System

[`tailwind.config.js`](./tailwind.config.js) includes `path.join(__dirname, '../../shared/bayon-2x-front.js')` in `content` and extends `colors` with Concept 02 `c02*` tokens alongside the existing subpage Slate/Navy tokens.

### Concept 02 Front-Page Palette (`body.c02-front`)

| Token | Hex | Surface / Semantic Role |
| :--- | :--- | :--- |
| `c02Stone` | `#F7F5F2` | Outer page canvas, sticky subnav backdrop, inset rig screen, sub-tiles |
| `c02Canvas` | `#FFFFFF` | Primary `20px` bento tile surface and 80mm receipt paper |
| `c02Panel` | `#EDE9E3` | Secondary bento action matrix tile surface (`solutions`, `rollout`, `contact`) |
| `c02Hardware` | `#161514` | Counter rig tile, stress-test diagnostic console, active pills, footer |
| `c02Electric` / `c02ElectricInk` | `#006AFF` / `#0052CC` | Primary `#006AFF` pill CTA fill (`#FFFFFF` text) and `#0052CC` accessible ink (`>= 4.5:1`) |
| `c02Signal` | `#B83200` | Day `+1` Overdue alert, error states, `Before` bars |
| `c02Safe` | `#15803D` | Monthly savings KPI, blocked-voids metric, verified live badges, `After` bars |
| `c02Rule` | `#DDD8D0` | `1px` bento card borders, SVG gridlines, tactile key shadows |
| `c02Ink` / `c02Ink2` | `#141312` / `#4A4744` | Primary and secondary copy (`>= 4.5:1` contrast) |

### Concept 02 Front-Page Typography (`body.c02-front`)

| Role | Family Stack | Rules |
| :--- | :--- | :--- |
| **Display** | `Outfit`, `Kantumruy Pro`, `system-ui`, `sans-serif` | `-0.03em` tracking in EN; `Kantumruy Pro` with `letter-spacing: 0` and `line-height: 1.5` in KM |
| **Body** | `Work Sans`, `Kantumruy Pro`, `system-ui`, `sans-serif` | `16px` base; `html[lang="km"] { line-height: 1.75; }` |
| **Monospace** | `JetBrains Mono`, `Kantumruy Pro`, `monospace` | `font-variant-numeric: tabular-nums` on USD, KHR (`100 ៛`), KPIs, order counts, diagnostic logs, and 80mm receipt |

*(Subpages `demos.html`, `solutions.html`, `rollout.html`, and `contact.html` continue using the untouched Slate/Navy `#F8FAFC`/`#0F172A`/`#2563EB` and `Manrope`/`IBM Plex Sans`/`Noto Sans Khmer` token system.)*

---

## 3. Shape, Motion & Hover Signature

- **Geometry:** `9999px` pill keys and subnav pills, `12px` quick-ring SKU tiles and bento sub-tiles, `20px` outer bento cards and hardware rig, and a CSS serrated 80mm receipt bottom edge (`.c02-serrated`).
- **Desktop Bento Sibling-Dimming:** Inside `@media (hover: hover) and (pointer: fine)`, hovering over `.c02-bento-grid` dims non-hovered `.c02-bento-tile:not(:hover)` cards to `opacity: 0.88` while lifting the focused tile `translateY(-2px)`.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables transitions, `rAF` count delays, and chart/receipt slide animations immediately.

---

## 4. Verification Checklist

- **Front-Page Scripts (`index.html`):** `../../shared/bayon-config.js` → `../../shared/bayon-2x-i18n.js` → `../../shared/bayon-2x-engine.js` → `../../shared/bayon-2x-front.js` → `../../shared/concept-switcher.js` (does not load `./app.js`).
- **Build Command:** `npx tailwindcss -c tailwind.config.js -i src.css -o styles.css --minify` inside `concepts/02-5-bento-cockpit`.
