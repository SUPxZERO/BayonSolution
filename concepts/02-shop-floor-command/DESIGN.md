# Concept 02 — Shop-Floor Operational Command (`Square + Toast` DNA)

> **Entrypoint:** [`index.html`](./index.html) · **Logic:** [`app.js`](./app.js) · **Styles:** [`src.css`](./src.css) / [`styles.css`](./styles.css) · **Tokens:** [`tailwind.config.js`](./tailwind.config.js)

---

## 1. Concept Thesis & What It Does

**Shop-Floor Operational Command** treats B2B software as **physical counter equipment**, not abstract cloud SaaS. Where Concept 01 leads with institutional settlement routing, Concept 02 puts tactile 80mm thermal receipts, 1-tap quick-ring counter keys, Manager PIN (`4050`) discount guards, and Bakong KHQR pulses right on the first screen.

The product promise is engineered for real Phnom Penh counter conditions:
- **Dual-Currency Checkout (`1 USD = 4,050 ៛`):** Cashiers ring items in USD or KHR, accept mixed USD + Riel bills, and read exact Riel split change (`4,050 ៛` parity) without mental math.
- **PIN-Locked Void & Discount Control:** Staff discounts above `5%` (`10%` or `-$1.00`) and line-item voids lock behind a 4-digit Manager PIN (`4050`) with every attempt logged for the evening Telegram close.
- **Offline Encrypted Continuity:** When branch Wi-Fi drops mid-queue, the register keeps scanning USB HID barcodes, printing 80mm ESC/POS receipts, kicking RJ11 cash drawers, and queuing encrypted tickets locally until the connection returns.
- **Pawn, Pharmacy & Multi-Branch Rules:** Vertical selectors swap counter workflows across retail mini-marts, FEFO batch pharmacies, and collateral pawn counters with Day +1 overdue Telegram alerts and branch-receiving transfer locks.

---

## 2. Benchmark DNA (`squareup.com`, `pos.toasttab.com`, `shopify.com/pos`)

| Benchmark Source | Borrowed Structural & Visual Grammar | How Concept 02 Adapts It for Cambodia |
| :--- | :--- | :--- |
| **Square** (`squareup.com`) | Warm stone (`#F7F5F2`) alternating with matte-black hardware bands (`#161514`), `#006AFF` electric pill CTAs (`9999px`), tight `-0.03em` display tracking, and `1px` surface dividers | Replaces generic SaaS hero bullet lists with an interactive Matte-Black Counter Rig (`#161514`) and serrated 80mm thermal receipt slot above the fold |
| **Toast POS** (`pos.toasttab.com`) | High-visibility orange (`#FF4C00`) reserved strictly for urgent operational alerts, semantic status tags (`safe`, `signal`, `amber`), and FOH/counter hardware durability proof | Uses `#B83200` / `#FF4C00` for `PIN-LOCKED VOID`, `OFFLINE QUEUE`, and `Manager PIN Required` alerts alongside the interactive *6 PM Rush-Hour Stress Test* console |
| **Shopify POS** (`shopify.com/pos`) | Two-pane touch-tile Smart Grid register where tapping SKU tiles updates live cart quantities, warehouse inventory, and thermal receipt output | Implements an 8-SKU Phnom Penh Touch-POS simulator (`Angkor Pure Milk 1L`, `Phka Rumduol Rice 5kg`, `Kampot Black Pepper`) with live `4,050 ៛` split tender and Bakong KHQR matching |

---

## 3. Target Buyer & Shop-Floor Ad Psychology

### Primary Buyer Profile
- **Who:** Owners and branch supervisors of Phnom Penh mini-marts, pharmacies, wholesale counters, and pawn/micro-loan desks running 1 to 10 counters.
- **Current Pain:** Brittle Excel sheets, cashiers deleting ticket lines before close, handwritten pawn tickets smudging, and mental `4,050 ៛` change errors during the 6 PM rush.
- **Commercial Boundary:** **Zero fixed public package prices** (`$X/mo` never appears). Every engagement starts with a scoped consultation and hardware walk at the Toul Tom Poung Counter Lab, pairing a one-time custom build & migration fee with an optional support SLA.

### Persuasion Arc (5-Second Hook to Lead Capture)
1. **Immediate Speed + Control Hook (`H1`):** *"Ring up mixed USD & Riel in 4 seconds. Lock every void behind your PIN."* directly names the two things counter owners care about: queue speed and cash shrinkage.
2. **Tactile Proof Before Scrolling:** Visitors tap `Angkor Milk $2.40`, `Amoxicillin Strip`, or `Pawn Ticket #PK-804` and trigger the **Bakong KHQR Verified Pulse** inside `#hero` before reading a single paragraph of body copy.
3. **Rule Verification Over Claims:** In `#solutions`, instead of reading passive paragraphs, buyers press `Try 15% Discount`, `Simulate Day +1 Overdue`, and `Transfer 20 Units` to verify how the software blocks leakage.
4. **Hardware Confidence:** Showing `Xprinter/Epson 80mm`, `2D Scanners`, `Bakong KHQR Stand`, and `Windows/Android Touch` plus the Toul Tom Poung Counter Lab card grounds the software in physical local support.

---

## 4. Complete Design Token System

All tokens are codified in [`tailwind.config.js`](./tailwind.config.js) using `path.join(__dirname, ...)` content resolution and compiled into [`styles.css`](./styles.css).

### Color Palette & Accessible Contrast Pairings

| Token Name | Hex Value | Role & Surface Usage | Accessibility & Contrast Guard |
| :--- | :--- | :--- | :--- |
| `canvas` | `#FFFFFF` | Primary light section & receipt paper surface | Base light surface |
| `stone` | `#F7F5F2` | Warm counter stone band (`#hero`, `#previews`, cards) | Paired with `#141312` (`16.7:1`) and `#4A4744` (`8.2:1`) |
| `panel` | `#EDE9E3` | Secondary counter tray (`#contact`, subtle card headers) | Paired with `#141312` (`15.0:1`) and `#4A4744` (`7.3:1`) |
| `hardware` | `#161514` | Matte-black hardware counter rig (`#hero`, `#previews`, `#why-us`, `<footer>`) | Paired with `#FFFFFF` (`18.1:1`) and `white/80` (`>11:1`) |
| `ink` | `#141312` | Primary headings, active tabs, receipt text | `>= 15:1` on `canvas`, `stone`, `panel` |
| `ink-secondary` | `#4A4744` | Body prose, secondary labels, nav links | `>= 7.3:1` on `canvas`, `stone`, `panel` |
| `ink-muted` | `#76716B` | Non-critical subtle metadata on `#FFFFFF` | Reserved for `#FFFFFF` (`4.86:1`) |
| `electric` | `#006AFF` | Primary pill button fill (`Book Counter Demo`, `Complete & Print`) | Paired with `#FFFFFF` text (`4.57:1`) |
| `electric-hover` | `#0052CC` | Primary button hover state | Paired with `#FFFFFF` text (`6.8:1`) |
| `electric-ink` | `#0052CC` | Inline text links, SKU prices, badge text on `electric-soft` | `>= 6.0:1` on `#E6F0FF` and `#FFFFFF` |
| `electric-soft` | `#E6F0FF` | Pill tag fill for module badges (`01 · POINT OF SALE`) | Paired strictly with `electric-ink` (`#0052CC`) |
| `signal` | `#FF4C00` | Graphic-only SVG KHQR marker accent (non-text) | Never used as text on white (`< 3.5:1`) |
| `signal-ink` | `#B83200` | Alert text (`BEFORE`, `Short $`, `MANAGER PIN REQUIRED`) | `>= 5.4:1` on `canvas` and `stone` |
| `signal-fill` | `#B83200` | Solid alert badge & offline banner fill (`PIN-LOCKED VOID`, `OFFLINE QUEUE`) | Paired with `#FFFFFF` text (`6.1:1`) |
| `safe` | `#15803D` | Verified status (`Bakong KHQR Verified`, `SYNCED`, `AFTER`) | Paired with `#FFFFFF` (`5.1:1`) or as text on `canvas` |
| `amber` | `#B45309` | Low-stock (`Stock <= 5`) and queued offline counter badges | Paired with `#FFFFFF` (`5.0:1`) |
| `rule` | `#DDD8D0` | `1px` hairline borders and dashed receipt dividers | Structural separation without heavy shadows |

### Typography & Numeric Discipline

| Role | Family Stack | Weights | Tracking & Rules |
| :--- | :--- | :--- | :--- |
| **Display (`font-display`)** | `Outfit`, `system-ui`, `-apple-system`, `sans-serif` | `600`, `700` | `-0.03em` (`h1..h4` in `src.css`) for compact Square-like counter authority |
| **Body (`font-sans`)** | `Work Sans`, `system-ui`, `-apple-system`, `sans-serif` | `400`, `500`, `600` | `16px` base, `1.6` line-height, high legibility on mobile `320px–390px` |
| **Monospace (`font-mono`)** | `JetBrains Mono`, `ui-monospace`, `monospace` | `500` | `tabular-nums` (`font-variant-numeric: tabular-nums`) on every USD, KHR, PIN, SKU, and timestamp |

---

## 5. Shape, Border & Shadow Geometry

Concept 02 rejects blurred drop shadows in favor of **crisp surface alternation, `1px` `#DDD8D0` rules, and physical hardware radii**:
- **`9999px` (`rounded-full`):** Primary CTAs (`Book Counter Demo`, `Try Live POS`), vertical selector pills, status chips, and Counter Setup Quick-Chips.
- **`12px` (`rounded-tile`):** Touch-POS SKU tiles (`min-h-[88px]`), discount keypad buttons (`min-h-[44px]`), payment tender presets, and hardware spec cells.
- **`20px` (`rounded-frame`):** Matte-black counter rig (`#hero` & `#previews`), interactive Before/After rule cards (`#solutions`), rollout timeline cards (`#process`), and form containers (`#contact`).
- **Serrated 80mm Thermal Edges (`.thermal-edge-bottom` & `.thermal-edge-bottom-hardware`):** Pure CSS dual `45°` linear gradients (`12px × 12px` `repeat-x`) that cut sawtooth paper edges directly against `#F7F5F2` (simulator) and `#161514` (hero rig) with zero external image requests.

---

## 6. Visual Focus Points & Eye-Tracking Hierarchy

1. **Above-the-Fold F-Pattern + Rig Anchor (`1440×900`):** The eye lands on the high-contrast `H1` (`#141312` on `#F7F5F2`), sweeps down through the 3 vertical selector pills to the `Book Counter Demo` `#006AFF` pill, and crosses horizontally to the `#161514` Matte-Black Counter Rig where the white serrated 80mm thermal receipt and pulsing green Bakong KHQR badge create immediate luminance contrast.
2. **Dark-Band Anchor (`#why-us`):** The second `#161514` band breaks mid-page rhythm, focusing attention on the 2-pane *6 PM Rush-Hour Stress Test* console where `#006AFF` active borders highlight the selected failure scenario.
3. **Touch-Target Ergonomics:** Every interactive button, tab, SKU tile, and chip enforces `min-h-[44px]` (`48px` on primary CTAs, `88px` on SKU touch tiles) for thumb accuracy on counter tablets and `320px–390px` phones.

---

## 7. Mermaid Layout Silhouette & POS / Offline State Diagrams

### Page Conversion & Surface Alternation Architecture

```mermaid
flowchart TD
  NAV["Header: BayonSolution + TTP Hardware Lab Dot + 4 Links + Pill CTAs"] --> S1["01 #hero (Stone #F7F5F2): H1 + Vertical Pills + Hardware Rig (#161514) + 80mm Receipt"]
  S1 --> S2["02 #solutions (Canvas #FFFFFF): 3 Interactive Test-the-Enforced-Rule Cards"]
  S2 --> S3["03 #previews (Stone #F7F5F2): Touch-POS + Hardware Bus + 4050 PIN Guard + Receipt Slide"]
  S3 --> S4["04 #process (Canvas #FFFFFF): 4-Stage Rollout Timeline (Day 1 to Go-Live) + Hardware Strip"]
  S4 --> S5["05 #why-us (Hardware #161514): 6 PM Rush-Hour Stress Test 2-Pane Console"]
  S5 --> S6["06 #about (Canvas #FFFFFF): Toul Tom Poung Counter Lab Card"]
  S6 --> S7["07 #contact (Panel #EDE9E3): Setup Quick-Chips + 4-Field Form + Telegram Prefill"]
  S7 --> FT["Footer (#161514): Location, Telegram, Phone + Switcher Clearance (pb-24)"]
```

### Touch-POS Checkout, Manager PIN (`4050`) & Offline Queue State Flow

```mermaid
stateDiagram-v2
  [*] --> LiveSync: "Wi-Fi Connected (Auto Sync)"
  LiveSync --> OfflineQueue: "Simulate Wi-Fi Drop"
  OfflineQueue --> LiveSync: "Wi-Fi Restored (Flush Queue)"

  state TicketFlow {
    [*] --> RingItems: "Tap SKU Tiles (Deduct Stock)"
    RingItems --> CapDiscount: "0% or 5% Staff Discount"
    RingItems --> PinPrompt: "Request 10% or -$1.00 Discount"
    PinPrompt --> PinError: "Wrong PIN (Logged)"
    PinError --> PinPrompt: "Retry 4-Digit Input"
    PinPrompt --> PinAuthorized: "Enter 4050 (PIN Verified)"
    CapDiscount --> PaymentSelect: "Cash USD/KHR Split or Bakong KHQR"
    PinAuthorized --> PaymentSelect: "Cash USD/KHR Split or Bakong KHQR"
    PaymentSelect --> PrintSlide: "Complete & Print Receipt (receipt-slide)"
  }
```

---

## 8. Section-by-Section (`01–07`) & Motion / Accessibility Mechanics

| Section | Layout Grid & Surface | Interactive Controls (`app.js`) | Accessibility & Motion Guard |
| :--- | :--- | :--- | :--- |
| **Header** | `h-16` sticky `canvas/95`, `TTP Hardware Lab` green dot, 4 links, 2 pill CTAs | Mobile hamburger drawer (`aria-expanded`), `Escape` closes and restores focus | Safe down to `320px`; `44px` tap targets |
| **01 `#hero`** | `bg-stone`, 12-col (`6/6`) split with `#161514` counter rig | Vertical tabs (`ArrowLeft`/`Right`/`Home`/`End`), 3 quick-ring keys, Bakong KHQR Verified Pulse | `.receipt-slide` & `.khqr-pulse-ring` disabled under `prefers-reduced-motion: reduce` |
| **02 `#solutions`** | `bg-canvas`, 3 full-width `rounded-frame` Before/After rule rows | `Try 15% Discount`, `Simulate Day +1 Overdue`, `Transfer 20 Units` (`aria-expanded`) | `role="status"` + `aria-live="polite"` rule feedback |
| **03 `#previews`** | `bg-stone` containing `#161514` bezel + Hardware Readiness Bar + `7/5` split | 8-SKU stock deduction, `#pos-pin-guard` (`4050`), Cash USD/KHR split + KHQR, Wi-Fi Drop toggle | Keyboard `Enter`/`Escape` in PIN input, `aria-checked` switch, `.receipt-slide` on print |
| **04 `#process`** | `bg-canvas`, 4-col connected timeline + 4-col Verified Hardware Strip | Stage progression (`Day 1`, `Day 4`, `Day 8`, `Go-Live`) + hardware specs | Semantic `<ol>` stage ordering |
| **05 `#why-us`** | `bg-hardware` (`#161514`), `5/7` 2-pane diagnostic console | 3 failure scenario tabs (`Router Drops`, `Blind Void`, `Drawer Drift`) | `role="tablist"` / `role="tabpanel"`, arrow-key switching, `aria-live="polite"` |
| **06 `#about`** | `bg-canvas`, `7/5` narrative + Toul Tom Poung Counter Lab card | Hydrated location, phone, and rate via `window.BAYON_CONFIG` | High-contrast `<dl>` rows on `#F7F5F2` |
| **07 `#contact`** | `bg-panel` (`#EDE9E3`), `5/7` direct channels + Quick-Chips + 4-field form | Multi-select chips (`aria-pressed`), inline field errors, Telegram `?text=` URL builder | `aria-invalid`, `role="alert"`, focus-on-first-error, `pb-24` footer clearance |

---

## 9. Responsive Breakpoints (`320px`–`1440px`) & Dual-Currency Ledger Rules

### Breakpoint & Overflow Contract
- **`320px` (Small Mobile):** Header shrinks brand wordmark to `text-base` and keeps `TTP Hardware Lab` on a compact `11px` pill alongside the `44×44px` menu toggle with `0px` horizontal overflow (`overflow-x: clip` on `html` and `body`). Counter Setup Quick-Chips wrap cleanly onto two rows with `min-h-[44px]`.
- **`390px` (Standard Mobile):** 1-tap quick-ring buttons in `#hero` stack comfortably inside the `#161514` counter rig; Touch-POS SKU tiles fill full width above the ticket drawer; `#contact` form inputs maintain `16px` (`text-base`) font size to prevent iOS Safari auto-zoom.
- **`768px` (Tablet Counter):** `#process` 4-stage rollout shifts to a `2×2` grid; `#previews` SKU grid renders 2 columns; `#why-us` diagnostic trace rows align tags horizontally (`sm:flex-row`).
- **`1440px` (Desktop):** Full `max-w-7xl` 12-column grid displays the `#hero` left persuasion stack beside the `#161514` Hardware Counter Rig above the fold, and pairs the 2-pane Touch-POS workspace (`7/5`) and Stress-Test Console (`5/7`) cleanly.

### Dual-Currency (`4,050 ៛`) & Receipt Precision Rules
- **Rate Source:** `KHR_RATE` hydrates dynamically from `window.BAYON_CONFIG.khrRate` (`4050`).
- **KHR Rounding:** `formatKhr(usd)` converts `usdAmount * KHR_RATE` and rounds to the nearest `100 ៛` (`Math.round((usdAmount * KHR_RATE) / 100) * 100`), matching physical Khmer Riel banknote denominations in daily shop-floor circulation.
- **Mixed-Tender Math:** Cashiers can enter a USD bill preset (`$10`, `$20`, `$50`) plus `+10,000 ៛` increments; `getPaymentSummary(netTotal)` converts the KHR component at `KHR_RATE`, computes shortfall or change due in both USD and rounded Riel, and stamps the itemized breakdown onto the 80mm thermal receipt.
- **Manager PIN (`4050`) Audit Trail:** Discounts of `0%` and `5%` execute within cashier authority; `10%` and `-$1.00` open `#pos-pin-guard`, block application until `4050` is verified, and print the authorization status on the customer and ledger receipt.

### Key DOM & Script Contracts (`index.html` <-> `app.js`)
- `[data-vertical-tab]` & `[data-quick-ring]`: Synchronize `#hero` industry copy with the Matte-Black Counter Rig receipt slot; `#hero-khqr-pulse-btn` triggers Bakong KHQR settlement confirmation.
- `[data-rule-btn]`: Toggles live terminal enforcement responses (`#rule-output-discount`, `#rule-output-overdue`, `#rule-output-transfer`) inside `#solutions`.
- `#pos-sku-grid`, `#pos-pin-guard`, `#wifi-drop-toggle`, `#pos-charge-btn`: Drive stock deduction, Manager PIN (`4050`) verification, encrypted offline queuing, and `.receipt-slide` animation on `#pos-thermal-receipt`.
- `[data-stress-scenario]`: Switches `#stress-console-panel` diagnostics in `#why-us` (`router`, `void`, `drift`).
- `[data-setup-chip]` & `#consultation-form`: Appends selected hardware/branch chips to `#form-summary-box` and the `?text=` query of `#telegram-prefill-link`.

---

## 10. Build & Verification Checklist

- **CSS Compilation:** `npx tailwindcss -c tailwind.config.js -i src.css -o styles.css --minify` (inside `concepts/02-shop-floor-command/`).
- **JavaScript Syntax:** `node --check concepts/02-shop-floor-command/app.js`.
- **Copy Discipline:** `node .agents/skills/design-taste-frontend/scripts/copy-lint.mjs concepts/02-shop-floor-command/index.html` (`0 FAIL`, `0 WARN`).
- **Switcher Isolation:** Appending `?clean=1` suppresses `shared/concept-switcher.js`; standard mode renders the switcher clear of footer links via `pb-24 sm:pb-14`.
- **Zero Fixed Pricing Rule:** No `$X/mo` or fixed package rates appear anywhere in visible copy, simulator receipts, or consultation briefs.


