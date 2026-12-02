# Concept 05 — Dark Precision Telemetry (`DESIGN.md`)

> **Brand:** BayonSolution · Toul Tom Poung, Chamkarmon, Phnom Penh, Cambodia  
> **Concept ID:** `05-dark-telemetry`  
> **Primary DNA:** `linear.app` (command-first dark architecture, `Ctrl+K` launcher, `J`/`K` keyboard row velocity) + `midday.ai` dark (compact financial telemetry, dual-currency ledger clarity, flat hairline cards)

---

## 1. Concept Thesis & What It Does

**Dark Precision Telemetry** frames BayonSolution as high-velocity operational command infrastructure for growing Cambodian multi-branch businesses. Rather than presenting custom POS, collateral loan, and warehouse ERP software as passive brochure copy, Concept 05 opens directly with a **command-first header** and a **live, layered Phnom Penh branch telemetry console** visible inside the first `1440×900` viewport.

The site proves four operational guarantees interactively in the browser without requiring login or sales calls:

1. **Multi-Branch Real-Time Mesh:** Live branch event streaming across `Toul Tom Poung HQ`, `Daun Penh`, `Sen Sok`, and `Tuol Kork` with `Pause/Live` control, node filtering, and live KPI counters (`Today Settled`, `Pending Overdue`, `Local Queue`).
2. **Dual-Currency Precision (`4,050 ៛ / USD`):** Instant toggling between `Dual $ + ៛` and `USD $` across hero KPIs, live event rows, and the full split master-detail inspector, including exact 100 ៛ receipt change math.
3. **Keyboard-First Executive Speed:** Global `Ctrl+K` / `/` Command Palette modal (`#cmd-palette-modal`) plus `J` / `K` and `↑` / `↓` row inspection and `←` / `→` tab switching in `#previews`.
4. **Anti-Leakage & Offline Resilience:** Live simulations for Manager PIN Void Overrides (`PIN #0102`), 3-second local SQLite offline failover queues, Telegram void payload inspection, loan-aging distribution, and 3-step warehouse transfer locks.

---

## 2. Benchmark DNA (`linear.app` + `midday.ai` Dark)

| Reference Trait | Linear (`linear.app`) Influence | Midday Dark (`midday.ai`) Influence | BayonSolution Concept 05 Implementation |
| :--- | :--- | :--- | :--- |
| **Navigation** | Slim dark bar + persistent `Ctrl+K` search/command pill | Clean operational status pill alongside nav | Sticky `#090A0C/95` header with `4,050 ៛ · 4 Nodes` badge + `Ctrl+K` Command Palette pill (`min-h-[44px]`) |
| **Above the Fold** | Compact headline + layered angled dark workspace frame | Live financial KPIs + tabular transaction stream | Command header above a layered perspective ERP console (`hero-console-stage`) inside `1440×900` |
| **Surface Depth** | Stepped obsidian luminance (`#090A0C` -> `#101216` -> `#16191F`) | Flat hairline-separated financial panels | 4-tier neutral dark ladder with `1px rgba(255,255,255,0.08)` borders and zero drop shadows |
| **Accent Restraint** | Crisp cyan/blue signal focus (strictly zero purple/violet) | Semantic emerald/amber/red status pills | Single interactive accent `#38BDF8` (electric cyan) + semantic telemetry dots only |
| **Typography** | Tight geometric display + tabular monospace metadata | High-legibility sans body + aligned currency figures | `Sora` display + `IBM Plex Sans` UI/body + `JetBrains Mono` (`tabular-nums`) for IDs, PINs, and `៛` amounts |

---

## 3. Target Buyer & Executive Telemetry Ad Psychology

### Buyer Profile
- **Primary Persona:** Multi-branch retail/wholesale owners, hardware distributors, and pawn/micro-lending operators in Phnom Penh (`2–10+` counters or outlets) who currently stitch together Excel sheets, Telegram photos, and disconnected cashier PCs.
- **Core Operational Anxieties:**
  - Silent cash-drawer shrinkage via unlogged voids or manual price edits.
  - Missed collateral loan installments and delayed collector follow-up.
  - Shop Wi-Fi/ISP drops halting checkout during 6 PM rush hours.
  - Foreign SaaS tools that break on mixed USD + Khmer Riel (`4,050 ៛`) tender and change.

### Advertising Hook & Conversion Psychology
- **Headline Promise (`H1`):** *"Command every branch drawer, loan ledger, and stock bay in real time."* Replaces generic category labels with immediate multi-branch control.
- **Show-Before-Tell Proof:** Visitors interact with live Phnom Penh transactions, PIN void alerts, and offline failover queues in the first screen before reading a single paragraph of capability copy.
- **Zero-Price Consultation Posture:** Consistent with `PRODUCT.md`, zero fixed package prices (`$X/mo`) appear anywhere. Section 06 (`#about`) clarifies the hybrid model (custom one-time setup + optional monthly maintenance/SLA), and Section 07 (`#contact`) pairs 1-click scope chips with a prefilled Telegram consultation workflow.

---

## 4. Complete Design Token System

### 4.1 Surface & Ink Palette (Zero Purple / Violet Rule)
> **Strict Rule:** Zero purple, violet, or indigo hues anywhere in CSS, gradients, glows, or SVGs.

| Token | Hex / Value | Role | WCAG Contrast on `#090A0C` / `#16191F` |
| :--- | :--- | :--- | :--- |
| `--bg-floor` (`floor`) | `#090A0C` | Page canvas, input wells, telemetry grid floor | Base dark canvas |
| `--bg-surface` (`surface`) | `#101216` | Bento cards, console outer frame, table body | Stepped +1 luminance |
| `--bg-panel` (`panel`) | `#16191F` | Top bars, detail inspector, secondary buttons | Stepped +2 luminance |
| `--bg-active` (`active`) | `#1D2129` | Selected inspector row, hovered command item | Stepped +3 luminance |
| `--ink-primary` (`mercury`) | `#F4F6F8` | Headings, primary figures, active control text | `18.3:1` on `#090A0C` / `16.2:1` on `#16191F` |
| `--ink-secondary` (`secondary`) | `#B0B7C3` | Body copy, subtitles, nav links, table metadata | `9.9:1` on `#090A0C` / `8.7:1` on `#16191F` |
| `--ink-tertiary` (`tertiary`) | `#8E97A8` | KPI labels, timestamps, muted metadata | `6.5:1` on `#090A0C` / `5.7:1` on `#16191F` |
| `--accent-cyan` (`cyan`) | `#38BDF8` | Primary CTA fill (`#090A0C` ink), focus ring, active borders | `9.7:1` (`#38BDF8` on `#090A0C`) |
| `--accent-cyan-hover` | `#0EA5E9` | Primary CTA hover state | `7.3:1` (`#0EA5E9` on `#090A0C`) |
| `emerald.telemetry` | `#22C55E` | Settled, synced, current loan, healthy backup states | `8.9:1` on `#101216` |
| `amber.telemetry` | `#F59E0B` | Manager PIN override, due today, offline queue alert | `9.2:1` on `#101216` |
| `alert.telemetry` | `#EF4444` | Overdue `3d+` / `7d` loans, form validation errors | `5.3:1` on `#101216` |

### 4.2 Typography & Numeric Discipline
- **Display (`font-display`):** `Sora` (`400, 500, 600`), tight tracking (`-0.025em`) for authority without decorative flourish.
- **UI & Body (`font-sans`):** `IBM Plex Sans` (`400, 500`), `16px` base body with `1.6` line-height and `65ch–68ch` measure cap.
- **Telemetry & Ledger (`font-mono`):** `JetBrains Mono` (`400, 500`) paired with `tabular-nums` (`font-variant-numeric: tabular-nums`) on all USD (`$`), KHR (`៛`), PIN numbers, record IDs, and timestamps so live stream updates never cause layout jitter.

| Role | Element / Class | Font Family | Size & Weight | Line Height / Tracking |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Command H1** | `#hero h1` | `Sora` | `30px` -> `42.4px` (`600`) | `1.12` / `-0.025em` |
| **Section Headings** | `h2` | `Sora` | `24px` -> `30px` (`600`) | `1.20` / `-0.025em` |
| **Card Titles** | `h3` | `Sora` | `18px` -> `20px` (`500`) | `1.30` / `-0.025em` |
| **Body Prose** | `p`, `dd` | `IBM Plex Sans` | `16px` (`400`) | `1.60` / `0` |
| **Controls & Buttons** | `.btn-primary`, `.btn-secondary` | `IBM Plex Sans` | `15px` (`500`) | `1.00` / `min-h-[44px]` |
| **Telemetry & Ledgers** | `.font-mono.tabular-nums` | `JetBrains Mono` | `11px–14px` (`400–500`) | Tabular aligned |

---

## 5. Shape, Border & Shadow Geometry

- **Hairline Border Ladder:**
  - Default structural hairlines: `1px solid rgba(255, 255, 255, 0.08)` (`border-white/[0.08]`)
  - Interactive control borders: `1px solid rgba(255, 255, 255, 0.12)` to `0.16`
  - Active selection / focus borders: `#38BDF8` (`2px` inset bar on `.inspector-row[aria-selected='true']` and `.cmd-item[aria-selected='true']`)
- **Corner Radius Scale:**
  - Buttons, inputs, command pills, scope chips: `6px` (`rounded-btn`)
  - Bento cards, hero console frame, inspector frame, command dialog: `10px` (`rounded-bento`)
- **Elevation Model (Zero Drop Shadows):**
  - Cards use `box-shadow: none` and derive visual separation solely from stepped obsidian surface fills (`#090A0C` -> `#101216` -> `#16191F`) and `1px` hairlines.
  - **Hero Layered Perspective (`lg:` only):** `.hero-console-stage` sets `perspective: 1800px` with an offset `.hero-console-backplate` (`#0D0F13`) and subtle `rotateX(1.5deg)` on `.hero-console-frame`. On viewports `< 1024px`, the console collapses to a crisp flat stack (`0deg`) with zero horizontal overflow.

| Viewport Breakpoint | Navigation Layout | Hero Console Geometry | Grid & Inspector Behavior |
| :--- | :--- | :--- | :--- |
| **`320px–390px` (Mobile)** | Brand + compact `Ctrl+K` pill + `44px` menu toggle | Flat stacked console (`0deg`), KPI 1-col stack, branch filter wrap | Single-col cards, `pb-24` footer clearance above switcher |
| **`768px` (Tablet)** | Brand + `Ctrl+K` pill + CTA + `44px` menu toggle (`lg:flex` nav) | Flat stacked console (`0deg`), 3-col KPI grid (`sm:grid-cols-3`) | 2-col process & continuity grids, stacked inspector detail |
| **`1440px` (Desktop)** | Full nav + `4,050 ៛ · 4 Nodes` badge + `Ctrl+K` pill + CTA | Layered perspective frame (`rotateX(1.5deg)` + offset backplate) inside `900px` fold | `12`-col bento (`12` / `6+6`), `7+5` split master-detail inspector |

---

## 6. Visual Focus Points & Eye-Tracking Hierarchy

1. **Primary Focal Anchor (Top Left -> Center):** The emerald live badge (`LIVE · 4 BRANCHES · 4,050 ៛`) draws the eye into the `Sora` `H1` promise, then immediately right to the `#38BDF8` `Book Consultation` button and `Ctrl+K` launcher.
2. **Above-the-Fold Telemetry Stage (Center):** The high-contrast layered ERP console sits directly below the command header inside `1440×900`, anchoring attention on the 3 live KPI counters (`Today Settled`, `Pending Overdue`, `Local Queue`) and the 4-row Phnom Penh event stream.
3. **Interactive Mid-Page Anchors (`#solutions` & `#previews`):** Color is rationed to semantic status cues (`#38BDF8` cyan selection, `#22C55E` settled/current, `#F59E0B` PIN/due warning, `#EF4444` overdue) so the eye reads operational health in one scan.
4. **Conversion Anchor (`#contact`):** Scope chips (`#38BDF8` active state) lead cleanly into the 4-field consultation form and prefilled Telegram button.

---

## 7. Mermaid Layout Silhouette & Interactive Flow Diagrams

### 7.1 Page Silhouette & Section Cadence

```mermaid
flowchart TD
  H["Sticky Command Header: Brand | Links | 4,050 KHR Badge | Ctrl+K Pill | CTA"]
  S1["01 #hero: Compact Command Header + Layered Perspective Live ERP Console"]
  S2["02 #solutions: 3-Bento Grid (Telegram Void Preview | SVG Loan Sparkline | 3-Step Transfer)"]
  S3["03 #previews: Keyboard ERP Inspector (Filter + J/K + Simulate Sale + Dual/USD)"]
  S4["04 #process: Linear 4-Phase Interactive Delivery Cycle Bar"]
  S5["05 #why-us: 2x2 Continuity Cards (Verify Backup Hash + Test 3s Offline Queue)"]
  S6["06 #about: Toul Tom Poung Studio + Hybrid Engagement Model (Zero Fixed Prices)"]
  S7["07 #contact: 1-Click Scope Chips + 4-Field Form + Prefilled Telegram"]
  F["Footer: Location, Telegram, Phone, Copyright + Switcher Clearance"]

  H --> S1 --> S2 --> S3 --> S4 --> S5 --> S6 --> S7 --> F
```

### 7.2 Command Palette & Live Inspector State Architecture

```mermaid
sequenceDiagram
  actor User
  participant Trigger as "Ctrl+K / Slash / Pill"
  participant Palette as "Command Palette Modal"
  participant Hero as "Hero Stream & KPIs"
  participant Inspector as "#previews Inspector"

  User->>Trigger: "Press Ctrl+K or /"
  Trigger->>Palette: "Open dialog & focus search input"
  User->>Palette: "ArrowDown + Enter (e.g. Simulate ISP Drop)"
  Palette->>Hero: "Set Local Queue = 3 queued · Local SQLite"
  Hero-->>Hero: "3s timer reconciles queue -> Mesh Synced"
  User->>Inspector: "Type filter or press J / K or + Simulate Sale"
  Inspector->>Hero: "Increment Today Settled & prepend stream row"
```

---

## 8. Section-by-Section (`01–07`) & Motion / Accessibility Mechanics

### 8.1 Section Blueprint (`01–07`)
- **01 `#hero`:** `telemetry-grid-bg` (`48px` hairline grid), compact command header (`LIVE · 4 BRANCHES · 4,050 ៛`, `H1`, 3 CTAs), and `.hero-console-stage` with branch node filters (`All 4 Nodes`, `Toul Tom Poung HQ`, `Daun Penh`, `Sen Sok`, `Tuol Kork`), `Live/Paused` toggle, `Simulate Void PIN`, `Simulate Offline Sync`, 3 KPI tiles, and a 4-row live stream.
- **02 `#solutions`:**
  - *Panel 1 (`lg:col-span-12`):* POS Speed & Theft Audit + collapsible `#void-alert-preview` showing immutable Telegram void payload (`PIN #1084` -> `Manager PIN #0102`, `sha256` hash).
  - *Panel 2 (`lg:col-span-6`):* Loan & Delinquency Telemetry + inline SVG stacked aging bar (`80%` Current / `11%` Due Today / `9%` Overdue `3d+`) + SVG 7-day trend sparkline + clickable bucket buttons.
  - *Panel 3 (`lg:col-span-6`):* Multi-Warehouse ERP + clickable 3-state stock transfer stepper (`1. Request` -> `2. Dispatch Scan` -> `3. Branch Lock`).
- **03 `#previews`:** 3-tab accessible `tablist` (`Branch POS Feed`, `Loan Portfolio & Overdue Watch`, `Inventory & Staff Audit Log`), live search filter (`#inspector-filter`), `+ Simulate New POS Sale` button, `Dual $ + ៛` / `USD $` currency toggle, `J`/`K` + `↑`/`↓` row selection, and live detail pane with receipt line items, amortization tables, and checksum/Telegram actions.
- **04 `#process`:** Linear-style 4-phase interactive cycle bar (`#cycle-progress-bar` animating `25%` -> `100%`) updating `#process-deliverable-panel` with concrete deliverables and sign-off gates.
- **05 `#why-us`:** `2×2` hairline cards featuring `Verify Backup Hash` (`#verify-backup-btn`) and `Test 3s Offline Queue` (`#test-offline-queue-btn`) micro-controls synced with the hero offline queue indicator.
- **06 `#about`:** Toul Tom Poung studio context + `Engagement and pricing structure` panel stating custom initial build + optional ongoing support with zero fixed public rates.
- **07 `#contact`:** Direct Telegram (`@BayonSolution`) & phone (`+855 12 888 999`) links alongside 1-click module scope chips (`Multi-Branch POS`, `Loan & Pawn`, `Warehouse ERP`, `Excel Migration`), 4-field validated form, and instant prefilled Telegram confirmation panel.

### 8.2 Motion & Accessibility Mechanics
- **Reduced Motion:** `.hero-enter` (`420ms`) and `.stream-row-enter` (`220ms`) are wrapped inside `@media (prefers-reduced-motion: no-preference)`. Users can also pause the live event stream anytime via `#stream-pause-btn`.
- **Keyboard & Screen-Reader Parity:**
  - Global `Ctrl+K` / `Cmd+K` and `/` (suppressed when typing inside `input`, `textarea`, `select`, or `contenteditable`) open `#cmd-palette-modal`, trapping focus on the command input and restoring focus on `Esc`.
  - `role="tablist"` / `role="tab"` (`ArrowLeft`/`ArrowRight`/`Home`/`End`), `role="listbox"` / `role="option"` (`ArrowUp`/`ArrowDown`/`J`/`K`), and `aria-live="polite"` regions on live telemetry updates and form status.
  - All interactive controls maintain `>= 44px` touch targets in primary navigation/forms and `>= 4.5:1` text contrast across `#090A0C`, `#101216`, `#16191F`, and `#1D2129`.
  - `<footer>` uses `pb-24 sm:pb-14` so the floating `shared/concept-switcher.js` pill never overlaps footer links at `320px–390px` or `1440px`.

### 8.3 Keyboard Shortcuts & Verification Gate
| Shortcut / Control | Scope | Action |
| :--- | :--- | :--- |
| `Ctrl+K` / `Cmd+K` / `/` | Global (outside inputs) | Open or toggle `#cmd-palette-modal` |
| `↑` / `↓` / `Enter` / `Esc` | Command Palette | Navigate filtered commands, execute action, or restore focus |
| `J` / `K` / `↑` / `↓` | `#previews` Inspector | Move selection across POS, Loan, and Audit records |
| `←` / `→` / `Home` / `End` | `#previews` Tablist | Switch between POS, Loans, and Audit feeds |
| `Build & Lint Gate` | `concepts/05-dark-telemetry/` | `npx tailwindcss ... --minify`, `node --check app.js`, `copy-lint.mjs` (`0 FAIL`) |
