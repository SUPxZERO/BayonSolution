# Concept 2.2 — Night-Shift Dark Terminal (`DESIGN.md`)

> **Brand:** BayonSolution · Toul Tom Poung, Chamkarmon, Phnom Penh, Cambodia
> **Variation ID:** `2.2` (`concepts/02-2-night-terminal/`)
> **Persona:** Low-glare 24/7 Pharmacy & Night Counter Terminal

---

## 1. Concept & Target Counter

**Night-Shift Dark Terminal** is built for Cambodian businesses that do not close at sundown: 24/7 pharmacies, overnight mini-marts, and late-night coffee/loan counters. Rather than bright white daytime dashboards that blind staff at 3:00 AM, every surface sits on stepped obsidian layers with cyan focus hairlines and zero drop shadows.

All copy defaults to natural **Khmer (`<html lang="km">`)** with an instant `ខ្មែរ / EN` toggle (`[data-lang-toggle]`) backed by `shared/bayon-2x-i18n.js` (`localStorage['bayon_lang']`). All three simulators and live SVG charts read from and mutate the shared `sessionStorage['bayon_2x_state']` store (`shared/bayon-2x-engine.js`), so a sale rung on `demos.html` updates `index.html` and `solutions.html` immediately.

---

## 2. Visual & Typographic System

### 2.1 Color Tokens (Strictly Zero Purple / Violet)

| Token | Value | Role |
| :--- | :--- | :--- |
| `--obsidian` | `#090A0C` | Page floor, input wells, receipt cutout background |
| `--surface` | `#101216` | Left-rail navigation, secondary containers, table wells |
| `--panel` | `#14171D` | Bento frames, modal dialog, action panels |
| `--raised` | `#1A1E26` | Button/tile hover elevation |
| `--cyan` | `#38BDF8` | Primary CTA fill, crosshair, active borders, Chart A line |
| `--emerald` | `#22C55E` | Online/verified state, rush-hour band, "After" series, on-time loans |
| `--amber` | `#F59E0B` | Offline queue, PIN prompt, low-stock (`<= 5`), "Before" series |
| `--alert` / `--alert-ink` | `#EF4444` / `#F87171` | Expired FEFO locks, wrong PIN, overdue loans (`>= 4.5:1` AA ink) |
| `--ink-1` / `--ink-2` / `--ink-3` | `#F4F6F8` / `#B0B7C3` / `#8E97A8` | Primary, secondary, and muted text (`>= 4.5:1` on dark panels) |
| `--hair` | `rgba(255, 255, 255, 0.1)` | 1px structural borders (`box-shadow: none` everywhere) |

### 2.2 Typography & Khmer Script Guardrail

- **Fonts:** `Noto Sans Khmer` + `Sora` (display) + `IBM Plex Sans` (UI/body) + `JetBrains Mono` (`tabular-nums` for USD, KHR, barcodes, PINs, and clock).
- **Khmer Guardrail:** `html[lang="km"]` sets `line-height: 1.75` globally and `letter-spacing: 0` (`line-height: 1.55`) on `h1–h4` so Khmer subscripts (*ជើង*) and upper/lower vowels never clip. `html[lang="en"]` uses `-0.02em` display tracking.
- **Shape Language:** `6px` buttons/inputs/tiles, `10px` outer frames, `2px` 80mm paper thermal receipt card, zero drop shadows.

---

## 3. Navigation, Motion & Interaction Signature

- **Collapsible Left-Rail (`lg:` >= 1024px):** Persistent `264px` / `72px` collapsed left rail (`localStorage['bayon22_rail']`) with active-page cyan indicator (`aria-current="page"`) and live vertical **scroll-spy** section indicator (`.spy-ind`). Below `1024px` (`375px` mobile safe), switches to a clean sticky top bar with a focus-trapped slide-out drawer (`#drawer`).
- **Terminal Scan-Reveal:** Sections and panels use `clip-path: inset(0 0 100% 0)` -> `inset(-12px)` via `IntersectionObserver` (`[data-reveal]`), with instant visibility under `prefers-reduced-motion: reduce`.
- **Border Illumination & Cursor Spotlight:** `.lit` surfaces illuminate a localized cyan radial border and subtle glow strictly inside `@media (hover: hover) and (pointer: fine)` (plus `:focus-within`).
- **Keyboard Shortcuts:** Keys `1–4` switch register tabs on `demos.html` (ignored inside form inputs or open modals/drawers); arrow keys scrub Chart A's crosshair and focus bars/segments across Charts B and C.
- **Page Transitions:** `@view-transition { navigation: auto; }` across all 5 HTML pages.

---

## 4. Five-Page Contract (`concepts/02-2-night-terminal/`)

1. **`index.html` (Home):** 24/7 Pharmacy & Night Counter command hero with live Asia/Phnom Penh clock, interactive **Chart A** (glowing cyan/emerald line-area SVG with vertical crosshair), 6 live telemetry KPIs, **Chart B**, 3 AM operational pillars, and 4 destination cards.
2. **`demos.html` (Live Demos):** 4 keyboard-accessible registers (`1–4`):
   - **1 · Coffee POS:** `M`/`L` (+$0.50), `0%/50%/100%` ice & sugar, mixed USD + KHR (`1 USD = 4,050 ៛`, `100 ៛` rounding), **Bakong KHQR Verify Popup** (`<dialog>`), and bilingual 80mm thermal receipt (`print-in` clip reveal + receipt-only `@media print`).
   - **2 · Mini-Mart / Pharmacy Counter:** Barcode scanner input + 6 SKU tiles with live stock deduction, **Manager PIN (`4050`)** modal guard for `> 5%` discounts or line voids, and **Simulate Wi-Fi Drop** offline queue + auto-sync.
   - **3 · Pawn & Micro-Loan Desk:** Principal/term/rate sliders, `Flat` vs `Reducing` repayment table in USD + KHR, and **Simulate Day +1 Overdue** updating Chart C and previewing the bilingual Telegram reminder (`#PK-804`).
   - **4 · Shift Ledger:** Live cross-register night-shift digest and low-stock alert chips.
   - **Inline SVG Charts:** Chart A (line-area + vertical crosshair), Chart B (Before vs After horizontal comparison), Chart C (Loan health ring + Stock threshold bar).
3. **`solutions.html` (Solutions & Rules):** Interactive rule break tests (`Try 15% Discount`, `Simulate Day +1 Overdue`, `Transfer 20 Units`), interactive **FEFO (First Expiry, First Out)** batch picker locking expired/later lots, **Blind Shift Close** drawer count test (`EXPECTED_CASH = $1,284.50`), and live **Chart B**.
4. **`rollout.html` (Rollout & Hardware):** 4-stage cutover timeline (`Day 1` -> `Day 4` -> `Day 8` -> `Go-Live` at quiet 03:00 AM window), 3-step interactive **24/7 Offline Queue Drill** synced with `BAYON_2X_ENGINE`, and Phnom Penh dark-counter hardware specs (`Xprinter/Epson 80mm`, `2D USB/BT Scanner`, `Bakong KHQR Stand`, `Dark Touch POS`, `Cash Drawer`).
5. **`contact.html` (Contact):** Toul Tom Poung 24/7 engineering support desk, data-ownership & zero-lock-in guarantee, zero fixed public prices, and a 4-field consultation form generating a prefilled Khmer/English `@BayonSolution` Telegram URL + direct `+855 12 888 999` link.

---

## 5. File Inventory & Build Verification

- `tailwind.config.js` — `path.join(__dirname, '*.html')` and `path.join(__dirname, '*.js')`
- `src.css` & `styles.css` — compiled via `tailwindcss --minify`
- `app.js` — verified via `node --check app.js`
- `index.html`, `demos.html`, `solutions.html`, `rollout.html`, `contact.html` — verified via `copy-lint.mjs --kind software` (`0 FAIL` on all 5 files)
