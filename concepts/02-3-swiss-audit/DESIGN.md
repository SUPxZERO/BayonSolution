# Variation 2.3 — Exposed-Grid Counter Ledger & `01 / 05` Index (`FOLIO 2.3`)

> **Concept 02 Unified Front-Page System (`index.html`, `body.c02-front`) + Strict `0px` Architectural Subpages (`demos.html`, `solutions.html`, `rollout.html`, `contact.html`)**  
> Directory: `concepts/02-3-swiss-audit/` · Brand: `BayonSolution` · Location: Toul Tom Poung, Chamkarmon, Phnom Penh, Cambodia

---

## 1. Visual System & Tokens

### Front Page (`index.html` · `body.c02-front`, Layout 2.3)

| Token | Hex | Role |
| :--- | :--- | :--- |
| Stone | `#F7F5F2` | Primary page canvas (`html:has(body.c02-front)`, `body.c02-front`) |
| Canvas | `#FFFFFF` | Exposed-grid masthead cells, Chart A card, directory rows, 80mm thermal receipt |
| Panel | `#EDE9E3` | Secondary ledger cells, mobile nav drawer, neutral chips/badges |
| Hardware | `#161514` | Counter Rig (`20px` radius), Stress-Test console, directory hover inversion, footer |
| Ink / Muted | `#141312` / `#4A4744` | Primary body ink and secondary captions (`>= 4.5:1` contrast) |
| Electric | `#006AFF` / `#0052CC` | Primary pill CTAs (`#006AFF` fill + `#FFFFFF` text) and blue text/kickers (`#0052CC` on light surfaces) |
| Signal | `#B83200` | Before-leakage bars, overdue/low-stock KPIs, PIN/error badges |
| Safe | `#15803D` | After-control bars, monthly savings KPI, verified/offline-queue pass badges |
| Rule | `#DDD8D0` | Exposed `1px` structural gridlines and hairline section borders |

- **Front-Page Typography:** `Kantumruy Pro` (Khmer) + `Outfit` (display) + `Work Sans` (body) + `JetBrains Mono` (`tabular-nums` on all prices, rates, counters, logs, and chart axes).
- **Explicit `.c02-*` Radii & Tactile Shadows (overriding `tailwind.config.js` `0px` subpage defaults):**
  - `.c02-key`, `.c02-chip`: `border-radius: 9999px` with tactile bottom lip shadows.
  - `.c02-tile`: `border-radius: 12px` hardware keycaps inside `#161514`.
  - `.c02-screen`: `border-radius: 14px` recessed dark readout (`#0B0A09`).
  - `.c02-card`: `border-radius: 16px` white chart/data cards.
  - `.c02-rig`: `border-radius: 20px` dark hardware strip.

### Companion Subpages (`demos.html`, `solutions.html`, `rollout.html`, `contact.html` · `body.ledger-page`)

- Retain `tailwind.config.js` top-level `borderRadius: '0px'` and `boxShadow: 'none'` overrides and `.ledger-page *` strict `0px` rules.
- Retain Limestone `#F3F1EC`, Header `#EAE6DD`, Banknote `#10241B`, Forest `#135D3A`, Brass `#B4832E`, Risk `#B91C1C`, Grid `#CBC5B9`, and `Bricolage Grotesque` / `IBM Plex Sans` / `IBM Plex Mono` / `Noto Sans Khmer`.

---

## 2. Layout 2.3 Front-Page Architecture (`index.html`)

`index.html` uses `<html lang="km">` and `<body class="c02-front" data-page="index" data-variant="2.3">`, loading `bayon-config.js`, `bayon-2x-i18n.js`, `bayon-2x-engine.js`, `bayon-2x-front.js`, and `concept-switcher.js` (without `./app.js`).

- **Sticky Header:** Top `#c02-progress` bar (`#006AFF` `scaleX`), 5-page pill navigation, live **`01 / 05` section scroll counter** (`[data-c02-sec-counter]`), `ខ្មែរ / EN` toggle (`[data-lang-toggle]`), and responsive mobile menu (`[data-c02-menu-btn]` + `#c02-mobile-nav`).
- **Section `01` (`data-c02-section="1"` · Exposed-Grid Masthead):** Framed by `1px solid #DDD8D0` rules and `.c02-rule-draw` (`scaleX`):
  - Top vertical selector bar (`[data-c02-vertical="retail|pharmacy|pawn"]`).
  - Left `7 cols` `#FFFFFF` cell: `<h1>`, `[data-c02-v-headline]`, `[data-c02-v-promise]`, pill CTAs to `demos.html` and `solutions.html`, zero-public-pricing note, and `2×2` live audit KPIs (`todayUsd`, `orders`, `savedUsd`, `blocked`).
  - Right `5 cols` `#FFFFFF` cell: live **Shrinkage Chart B** (`[data-c02-chart="b"]`) paired with **PIN `4050` proof** above the fold.
- **Section `02` (`data-c02-section="2"` · Counter Rig & 80mm Slip):** Horizontal `#161514` `20px` `.c02-rig` strip (`[data-c02-tiles data-count="4"]`, `.c02-screen` `[data-c02-total-usd]` / `[data-c02-total-khr]`, `[data-c02-complete]`, `[data-c02-msg]`) paired with the live `[data-c02-receipt]` 80mm bilingual serrated thermal slip.
- **Section `03` (`data-c02-section="3"` · 6 PM Rush-Hour Chart A):** Full-width `.c02-card` hosting live **Chart A** (`[data-c02-chart="a"]`) and operational KPI strip (`todayKhr`, `peak`, `lowStock`, `overdue`).
- **Section `04` (`data-c02-section="4"` · 6 PM Stress-Test Console):** Interactive failure trace switcher (`[data-c02-stress="router|void|drift"]`) rendering timestamped diagnostic logs (`[data-c02-s-log]`), guarantee copy (`[data-c02-s-guarantee]`), and metric badge (`[data-c02-s-metric]`).
- **Section `05` (`data-c02-section="5"` · Numbered Directory & Hardware Footer):** Full-width numbered interactive directory rows (`01–04`) that invert instantly to `#161514` / `#FFFFFF` on desktop hover (`@media (hover: hover) and (pointer: fine)`), linking directly to `demos.html` (plus `#coffee`, `#retail`, `#loan`), `solutions.html`, `rollout.html`, and `contact.html`, followed by the `#161514` footer with zero fixed public pricing.

---

## 3. Five Linked Pages & Shared Engine Integration

1. **`index.html`:** Layout 2.3 Exposed-Grid Counter Ledger & `01 / 05` Index powered by `BAYON_2X_ENGINE` and `BAYON_2X_FRONT`.
2. **`demos.html`:** All 3 interactive simulators synced via `BAYON_2X_ENGINE` (`#coffee`, `#retail` with PIN `4050` & Wi-Fi Drop, `#loan` with Day `+1` Telegram) plus SVG Charts A, B & C.
3. **`solutions.html`:** Multi-branch wholesale & pawn rule matrix (`R-01..R-04`) with live audit log, branch stock table, and Chart B.
4. **`rollout.html`:** Contracted 4-gate onboarding ledger (`G-01..G-04`), 3-step offline failover audit wired to `BAYON_2X_ENGINE`, and Phnom Penh counter hardware table.
5. **`contact.html`:** Toul Tom Poung engineering practice, data-ownership guarantee, zero fixed public prices, quick business-type chips, and serialized 4-field dossier form (`BS-23-2026-XXX`) generating a prefilled `@BayonSolution` Telegram link.
