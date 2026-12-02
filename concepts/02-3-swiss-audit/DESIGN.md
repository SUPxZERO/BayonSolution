# Variation 2.3 — Swiss Ledger & Sharp Grid (`FOLIO 2.3`)

> **Strict `0px` Architectural Accounting & Pawn Audit System**  
> Directory: `concepts/02-3-swiss-audit/` · Brand: `BayonSolution` · Location: Toul Tom Poung, Chamkarmon, Phnom Penh, Cambodia

---

## 1. Visual System & Tokens

| Token | Hex | Role |
| :--- | :--- | :--- |
| Limestone | `#F3F1EC` | Primary page canvas and alternating bands |
| White | `#FFFFFF` | Ledger cards, tables, simulator cells, 80mm receipt |
| Header | `#EAE6DD` | Sticky header bar, table headers, footer base |
| Banknote Dark | `#10241B` | Dark bands, active nav/tabs, hover inversion surface |
| Forest | `#135D3A` | Primary CTAs, baseline bars, verified/pass states (`#0D462B` active) |
| Brass Ink | `#765214` | Serial numbers, kickers, low-stock badges (AA contrast on light paper) |
| Graphic Brass | `#B4832E` | Rule accents, cumulative stepped line, live-sales segment, dots |
| Risk | `#B91C1C` | Before-leakage bars, overdue pawn segment, PIN/validation errors |
| Grid | `#CBC5B9` | Exposed `1px` structural gridlines (`#274235` inside dark bands) |

- **Typography:** `Noto Sans Khmer` + `Bricolage Grotesque` (display) + `IBM Plex Sans` (body) + `IBM Plex Mono` (`tabular-nums` on all prices, rates, counts, and chart axes).
- **Khmer Guardrail:** `html[lang="km"]` sets `line-height: 1.75`, headings reset `letter-spacing: 0` and `line-height: 1.55`, and `.kicker` / `.tbl th` / `.lbl` disable uppercase/letter-spacing transforms in Khmer.

---

## 2. Shape, Scroll & Hover Signature

1. **Strict `0px` Geometry:** `tailwind.config.js` zeroes every `borderRadius` and `boxShadow` token, and `.ledger-page *` enforces `border-radius: 0 !important; box-shadow: none !important;` across all page elements (while leaving `#bayon-concept-switcher` unclipped).
2. **Sticky Section-Index Counter (`01 / 05` .. `05 / 05`):** `.site-header` tracks `[data-section]` elements on scroll with `requestAnimationFrame` and updates `[data-sec-counter]` in monospace tabular numerals.
3. **Rule Draw-In (`scaleX(0 -> 1)`):** Each section's top `2px` hairline `.rule` animates across the frame via `IntersectionObserver` (`prefers-reduced-motion: reduce` shows `scaleX(1)` immediately).
4. **Instant Contrast Inversion:** Gated inside `@media (hover: hover) and (pointer: fine)`, rows, tiles, buttons, and SVG chart columns/rows invert instantly (`#10241B` background / `#FFFFFF` text) with zero bounce or shadow.
5. **View Transitions:** `@view-transition { navigation: auto; }` with a `120ms linear` crossfade (disabled under `prefers-reduced-motion: reduce`).

---

## 3. Five Linked Pages & Shared Engine Integration

All 5 pages default to `<html lang="km">`, share `[data-lang-toggle]` (`ខ្មែរ / EN`), mark the active route with `aria-current="page"`, and load `bayon-config.js`, `bayon-2x-i18n.js`, `bayon-2x-engine.js`, `concept-switcher.js`, and `./app.js` in order.

1. **`index.html`:** Exposed-grid wholesale & pawn audit dossier hero (`A-01..A-04`), live KPI strip, **Chart A** (stepped cumulative revenue line over sharp stacked hourly bars with monospace callouts on hover/Tab), **Chart B** (before vs. after leakage bars), 3 counter pillars, and links to the 4 companion files.
2. **`demos.html`:** All 3 interactive simulators synced via `BAYON_2X_ENGINE`:
   - **Coffee Shop POS:** Drink tiles, `M`/`L` size, `0%/50%/100%` ice & sugar, mixed USD + KHR (`100 ៛` rounding at `1 USD = 4,050 ៛`), interactive **Bakong KHQR Verify Popup** (`<dialog>`), and bilingual 80mm thermal receipt.
   - **Mini-Mart / Pharmacy Counter:** Barcode SKU grid with live stock deduction, **Manager PIN `4050`** gate for discounts `> 5%` or line voids, and **Simulate Wi-Fi Drop** offline queue + sync.
   - **Pawn & Micro-Loan Desk:** Principal/term/rate/`Flat` vs. `Reducing` schedule in USD + KHR and **Simulate Day +1 Overdue** updating **Chart C** and previewing the bilingual Telegram reminder for `#PK-804`.
   - **Charts A, B & C:** All 3 pure inline SVG charts with keyboard-focusable bars/columns and live `aria-live` readouts.
3. **`solutions.html`:** Multi-branch wholesale & pawn rule matrix (`R-01` Discount PIN, `R-02` Day +1 Overdue, `R-03` Branch Transfer, `R-04` Blind Shift Close) with live audit log, branch stock table, and **Chart B**.
4. **`rollout.html`:** Contracted 4-gate onboarding ledger (`G-01..G-04`) with sequential sign-off checks, 3-step offline failover audit wired to `BAYON_2X_ENGINE`, and Phnom Penh counter hardware table.
5. **`contact.html`:** Toul Tom Poung engineering practice, data-ownership guarantee, zero fixed public prices, quick business-type chips, and serialized 4-field dossier form (`BS-23-2026-XXX`) generating a prefilled `@BayonSolution` Telegram link.
