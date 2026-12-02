/*
 * BayonSolution · Concept 02 variations (2.1–2.5) shared front-page controller.
 * Global: window.BAYON_2X_FRONT
 *
 * Runs ONLY when document.body && document.body.classList.contains('c02-front').
 * Depends on window.BAYON_CONFIG, window.BAYON_2X_I18N (I), window.BAYON_2X_ENGINE (E).
 */
(function (global) {
  'use strict';

  var PAIRS = {
    /* ---------- vertical selector ---------- */
    'vertical.eyebrow': ['ប្រភេទអាជីវកម្មនៅកម្ពុជា', 'Cambodian Shop Verticals'],
    'vertical.tab.retail': ['ម៉ាត និងលក់រាយ', 'Mini-Mart & Retail'],
    'vertical.tab.pharmacy': ['ឱសថស្ថាន', 'Pharmacy'],
    'vertical.tab.pawn': ['បញ្ចាំ និងឥណទាន', 'Pawn & Micro-Loan'],
    'vertical.retail.headline': [
      'បញ្ឈប់ការខ្វះលុយបញ្ជរ និងការកកស្ទះម៉ោងប្រញាប់ 6 ល្ងាច។',
      'Stop blind drawer variances and queue slowdowns during rush hour.'
    ],
    'vertical.retail.promise': [
      'ស្កេនបាកូដ ទទួលលុយដុល្លារ និងរៀលរួមគ្នា តាមអត្រា 1 USD = 4,050 ៛ ផ្ទៀងផ្ទាត់ Bakong KHQR និងបន្តបោះពុម្ពបង្កាន់ដៃទោះ Wi-Fi ដាច់។',
      'Scan barcodes, take split USD and Khmer Riel at 1 USD = 4,050 ៛, verify Bakong KHQR payments, and keep printing receipts locally when shop Wi-Fi drops.'
    ],
    'vertical.retail.badge': ['គិតលុយ 4 វិនាទី', '4S CHECKOUT'],
    'vertical.pharmacy.headline': [
      'គ្រប់គ្រងថ្ងៃផុតកំណត់ថ្នាំ (FEFO) និងការលក់ជាប្រអប់ បន្ទះ ឬគ្រាប់ឆ្លងសាខា។',
      'Control batch expiry dates and box-to-strip unit pricing across branches.'
    ],
    'vertical.pharmacy.promise': [
      'លក់ជាប្រអប់ បន្ទះ ឬគ្រាប់ពីស្តុករួមតែមួយ។ ប្រាប់ដំណឹងថ្នាំជិតផុតកំណត់ 60 ថ្ងៃ និងបោះពុម្ពស្លាកថ្នាំពីរភាសា ខ្មែរ-អង់គ្លេស។',
      'Sell full boxes, blister strips, or single tablets from one synced inventory count. Flag batches expiring within 60 days and print Khmer and English dosing labels.'
    ],
    'vertical.pharmacy.badge': ['ការពារផុតកំណត់ FEFO', 'EXPIRY GUARD'],
    'vertical.pawn.headline': [
      'តាមដានរូបភាពទ្រព្យបញ្ចាំ តារាងការប្រាក់ពិតប្រាកដ និងសាររំលឹក Telegram។',
      'Track pawn collateral photos, exact interest schedules, and collector reminders.'
    ],
    'vertical.pawn.promise': [
      'រក្សាទុកអត្តសញ្ញាណប័ណ្ណ និងរូបភាពទ្រព្យបញ្ចាំលើសំបុត្រនីមួយៗ អនុវត្តច្បាប់ការប្រាក់ថេរ ឬថយចុះ និងផ្ញើសាររំលឹក Telegram ដោយស្វ័យប្រវត្តិពេលយឺត +1 ថ្ងៃ។',
      'Store customer ID and collateral photos on every ticket, enforce flat or reducing-balance rules, and send automated Telegram reminders on Day +1 overdue.'
    ],
    'vertical.pawn.badge': ['រំលឹក Telegram បើក', 'REMINDERS ON'],

    /* ---------- 3 simulator launchers ---------- */
    'sim.eyebrow': ['ម៉ាស៊ីនបញ្ជរ ៣ ប្រភេទ · សាកល្បងផ្ទាល់', '3 Live Counter Simulators'],
    'sim.title': ['សាកល្បងលំហូរការងារពិតនៅលើទំព័របង្ហាញផ្ទាល់', 'Launch the 3 live counter simulators'],
    'sim.subtitle': [
      'រាល់ការលក់ និងការកំណត់នៅក្នុងកម្មវិធីសាកល្បង រក្សាទុកក្នុង sessionStorage និងធ្វើបច្ចុប្បន្នភាពតារាង 6 ល្ងាចភ្លាមៗ។',
      'Every sale and rule check runs live in your browser and updates the 6 PM charts across pages immediately.'
    ],
    'sim.coffee.kicker': ['ម៉ាស៊ីនបញ្ជរ ០១ · ហាងកាហ្វេ', 'COUNTER 01 · COFFEE POS'],
    'sim.coffee.title': ['ម៉ាស៊ីនគិតលុយហាងកាហ្វេ', 'Coffee POS'],
    'sim.coffee.body': [
      'ទំហំ M/L ទឹកកក និងស្ករ 0/50/100% ទទួលលុយដុល្លារ+រៀល បង្គត់ 100 ៛ ផ្ទៀងផ្ទាត់ Bakong KHQR និងបង្កាន់ដៃ 80mm។',
      'M/L sizing, 0/50/100% ice & sugar, mixed USD+KHR 100 ៛ rounding, Bakong KHQR check & bilingual 80mm slip.'
    ],
    'sim.coffee.cta': ['បើកម៉ាស៊ីនហាងកាហ្វេ', 'Open Coffee POS'],
    'sim.retail.kicker': ['ម៉ាស៊ីនបញ្ជរ ០២ · PIN 4050', 'COUNTER 02 · PIN 4050'],
    'sim.retail.title': ['ម៉ាត និងឱសថស្ថាន (PIN 4050)', 'Mini-Mart & Pharmacy (PIN 4050)'],
    'sim.retail.body': [
      'ស្កេនបាកូដដកស្តុកភ្លាម ព្រមានស្តុក ≤5 បង្ខំ PIN 4050 ពេលបញ្ចុះលើស 5% ឬលុបទំនិញ និងក្លែងធ្វើ Wi-Fi ដាច់។',
      'Instant stock drop, ≤5 low-stock alert, Manager PIN 4050 guard on >5% discounts or voids, and Wi-Fi drop queue.'
    ],
    'sim.retail.cta': ['បើកម៉ាស៊ីនម៉ាត/ឱសថស្ថាន', 'Open Retail & Pharmacy'],
    'sim.loan.kicker': ['ម៉ាស៊ីនបញ្ជរ ០៣ · TELEGRAM ថ្ងៃ +1', 'COUNTER 03 · DAY +1 TELEGRAM'],
    'sim.loan.title': ['តុបញ្ចាំ និងឥណទាន (Telegram +1 ថ្ងៃ)', 'Pawn & Micro-Loan (Day +1 Telegram)'],
    'sim.loan.body': [
      'គណនាការប្រាក់ថេរ ឬថយចុះតាមខែជាដុល្លារ និងរៀល ហើយក្លែងធ្វើការផ្ញើសាររំលឹក Telegram ថ្ងៃ +1 យឺតយ៉ាវ។',
      'Flat vs reducing schedules in USD & KHR, plus automated Day +1 overdue Telegram borrower reminder.'
    ],
    'sim.loan.cta': ['បើកតុបញ្ចាំ និងឥណទាន', 'Open Pawn & Loan Desk'],

    /* ---------- 6 PM hardware & cash rules ---------- */
    'hardware.eyebrow': ['ឧបករណ៍បញ្ជរពិតនៅភ្នំពេញ', 'Phnom Penh Counter Hardware'],
    'hardware.title': [
      'សាងសង់សម្រាប់ម៉ាស៊ីនកម្ដៅ 80mm ស្កេន 2D និង Bakong KHQR',
      'Built for 80mm thermal printers, 2D scanners & Bakong KHQR'
    ],
    'hardware.printer': [
      'ម៉ាស៊ីនបោះពុម្ពកម្ដៅ 80mm (Xprinter / Epson) · កាត់ក្រដាសស្វ័យប្រវត្តិ',
      '80mm thermal printer (Xprinter / Epson) · auto-cut'
    ],
    'hardware.scanner': [
      'ស្កេនបាកូដ 2D USB / Bluetooth · ដកស្តុកភ្លាម',
      '2D USB / Bluetooth barcode scanner · instant stock drop'
    ],
    'hardware.khqr': [
      'ឈរ Bakong KHQR លើតុ · ចាក់សោចំនួនទឹកប្រាក់ពិត',
      'Countertop Bakong KHQR stand · exact amount locked'
    ],
    'hardware.drawer': [
      'ថតលុយ RJ11 · បើកស្វ័យប្រវត្តិ និងបិទវេនបិទភ្នែក',
      'RJ11 cash drawer · auto-kick & blind shift close'
    ],
    'rules.eyebrow': ['ច្បាប់ការពារសាច់ប្រាក់ម៉ោង 6 ល្ងាច', '6 PM Cash-Protection Rules'],
    'rules.title': ['ច្បាប់ដែលប្រព័ន្ធអនុវត្តជំនួសការសន្យាផ្ទាល់មាត់', 'Rules enforced automatically at 6 PM'],
    'rules.pin': [
      'PIN អ្នកគ្រប់គ្រង 4050 · ទប់ស្កាត់បញ្ចុះ >5% និងការលុបទំនិញ',
      'Manager PIN 4050 · blocks >5% discounts & line voids'
    ],
    'rules.offline': [
      'ជួរអ៊ីនធឺណិតដាច់អ៊ិនគ្រីប · 0 បង្កាន់ដៃបាត់ពេល Wi-Fi ដាច់',
      'Encrypted offline queue · 0 lost receipts on Wi-Fi drop'
    ],
    'rules.rate': [
      'អត្រាចាក់សោ 1 USD = 4,050 ៛ · បង្គត់ប្រាក់អាប់ 100 ៛',
      'Locked 1 USD = 4,050 ៛ · automatic 100 ៛ change rounding'
    ],
    'rules.telegram': [
      'សាររំលឹក Telegram ថ្ងៃ +1 និងរបាយការណ៍បិទវេនប្រចាំថ្ងៃ',
      'Day +1 Telegram loan alerts & blind shift-close digest'
    ],

    /* ---------- 6 PM rush-hour stress test ---------- */
    'stress.eyebrow': ['តេស្តសម្ពាធម៉ោងប្រញាប់ 6 ល្ងាច', '6 PM Rush-Hour Stress Test'],
    'stress.title': ['សាកល្បងឧបសគ្គ ៣ យ៉ាងនៅបញ្ជរម៉ោង 18:00', 'Test 3 real 18:00 rush-hour failures'],
    'stress.subtitle': [
      'ជ្រើសរើសសេណារីយ៉ូខាងក្រោម ដើម្បីមើលរបៀបដែលប្រព័ន្ធការពារការលក់ និងសាច់ប្រាក់នៅម៉ោងប្រញាប់។',
      'Pick a failure scenario below to see how the counter protects sales and cash at 18:00.'
    ],
    'stress.guaranteeLabel': ['ការធានារបស់ប្រព័ន្ធ', 'System Guarantee'],
    'stress.tab.router': ['Wi-Fi ដាច់ម៉ោង 6 ល្ងាច', 'Wi-Fi Router Drop'],
    'stress.tab.void': ['បញ្ចុះ >5% / លុបទំនិញ', 'Cashier >5% Discount / Void'],
    'stress.tab.drift': ['ប្រាក់អាប់ដុល្លារ + រៀល', 'Mixed USD + KHR Change'],
    'stress.router.kicker': ['កំណត់ត្រា · 18:12 ICT · បញ្ជរ TTP-01', 'DIAGNOSTIC TRACE · 18:12 ICT · REGISTER TTP-01'],
    'stress.router.title': ['ជួរអ៊ីនធឺណិតដាច់អ៊ិនគ្រីប · 0 បង្កាន់ដៃបាត់', 'Encrypted Offline Queue · 0 Lost Receipts'],
    'stress.router.badge': ['0 បង្កាន់ដៃបាត់', '0 LOST RECEIPTS'],
    'stress.router.guarantee': [
      'ពេល Wi-Fi ដាច់ បង្កាន់ដៃ 80mm នៅតែបោះពុម្ពភ្លាមៗពីជួរអ៊ីនធឺណិតដាច់អ៊ិនគ្រីប ដោយគ្មានបង្កាន់ដៃបាត់ 0 ហើយធ្វើសមកាលកម្មដោយស្វ័យប្រវត្តិពេលភ្ជាប់វិញ។',
      '80mm thermal receipts keep printing locally via the Encrypted Offline Queue with 0 lost receipts and auto-sync within 3 seconds of router recovery.'
    ],
    'stress.router.metric': ['0 បាត់ · < 15 ms', '0 lost receipts · < 15 ms'],
    'stress.void.kicker': ['កំណត់ត្រា · 18:29 ICT · បញ្ជរ TTP-02', 'DIAGNOSTIC TRACE · 18:29 ICT · REGISTER TTP-02'],
    'stress.void.title': ['ទប់ស្កាត់បញ្ចុះ >5% និងការលុបទំនិញដោយ PIN 4050', 'Blocked Without Manager PIN 4050'],
    'stress.void.badge': ['ទប់ស្កាត់ · PIN 4050', 'BLOCKED · PIN 4050'],
    'stress.void.guarantee': [
      'រាល់ការបញ្ចុះតម្លៃលើស 5% ឬការលុបមុខទំនិញ ត្រូវបានទប់ស្កាត់ភ្លាម បើគ្មាន PIN អ្នកគ្រប់គ្រង 4050 ហើយការព្យាយាមត្រូវបានកត់ត្រាទុក។',
      'Every >5% discount and line-item void is blocked immediately without Manager PIN 4050, logging cashier ID, SKU, and timestamp.'
    ],
    'stress.void.metric': ['100% PIN 4050', '100% void & discount trace'],
    'stress.drift.kicker': ['កំណត់ត្រា · 18:44 ICT · ថតលុយដុល្លារ+រៀល', 'DIAGNOSTIC TRACE · 18:44 ICT · DUAL-CURRENCY DRAWER'],
    'stress.drift.title': ['ចាក់សោអត្រា 1 USD = 4,050 ៛ និងបង្គត់ 100 ៛', 'Locked 1 USD = 4,050 ៛ · 100 ៛ Rounding'],
    'stress.drift.badge': ['ចាក់សោ 4,050 ៛', 'LOCKED 4,050 ៛'],
    'stress.drift.guarantee': [
      'អត្រាប្តូរប្រាក់ចាក់សោ 1 USD = 4,050 ៛ ជាមួយការបង្គត់ប្រាក់អាប់ជារៀលត្រឹម 100 ៛ ការពារលំអៀងដុល្លារ និងរៀលនៅម៉ោងប្រញាប់។',
      'Locked 1 USD = 4,050 ៛ conversion with automatic 100 ៛ rounding eliminates mixed USD + KHR change drift during rush hour.'
    ],
    'stress.drift.metric': ['4,050 ៛ · បង្គត់ 100 ៛', '1 USD = 4,050 ៛ · 100 ៛ step'],

    /* ---------- hero quick-ring & 80mm receipt ---------- */
    'hero.rigTitle': ['សាកល្បងចុចលក់រហ័សនៅបញ្ជរ', 'Quick-Ring Counter Rig'],
    'hero.rigHint': [
      'ចុចមុខទំនិញខាងក្រោម រួចចុចបញ្ចប់ការលក់ ដើម្បីបោះពុម្ពបង្កាន់ដៃ 80mm និងបង្កើនតារាង 6 ល្ងាច។',
      'Tap a SKU below, then complete the sale to print the 80mm slip and move the 6 PM chart live.'
    ],
    'hero.totalLabel': ['សរុបកន្ត្រកបច្ចុប្បន្ន', 'Current cart total'],
    'hero.complete': ['បញ្ចប់ការលក់ (80mm)', 'Complete sale (80mm)'],
    'hero.receiptLabel': ['បង្កាន់ដៃកម្ដៅ 80mm (ពីរភាសា)', '80mm Bilingual Thermal Slip'],

    /* ---------- KPIs ---------- */
    'kpi.todayUsd': ['ចំណូលថ្ងៃនេះ (USD)', "Today's revenue (USD)"],
    'kpi.todayKhr': ['ចំណូលថ្ងៃនេះ (រៀល)', "Today's revenue (KHR)"],
    'kpi.orders': ['ការលក់សរុប', 'Total orders'],
    'kpi.peak': ['ម៉ោងកំពូល', 'Peak hour'],
    'kpi.savedUsd': ['សន្សំបានក្នុងមួយខែ', 'Monthly leakage saved'],
    'kpi.reductionPct': ['ការបាត់បង់ថយចុះ', 'Loss reduction'],
    'kpi.blocked': ['ការព្យាយាមដែលទប់', 'Attempts blocked'],
    'kpi.lowStock': ['ទំនិញស្តុកទាប (≤5)', 'Low-stock SKUs (≤5)'],
    'kpi.overdue': ['បញ្ចាំយឺត +1 ថ្ងៃ', 'Overdue Day +1'],

    /* ---------- layout chrome ---------- */
    'ticket.order': ['បង្កាន់ដៃ', 'Slip'],
    'ticket.total': ['សរុប', 'Total'],
    'ticket.orders': ['ការលក់', 'Orders'],
    'rail.collapse': ['បង្រួមរបារ', 'Collapse rail'],
    'rail.expand': ['ពង្រីករបារ', 'Expand rail'],
    'rail.clockLabel': ['ម៉ោងភ្នំពេញ (ICT)', 'Phnom Penh (ICT)'],
    'sec.counterLabel': ['ផ្នែក', 'Section'],
    'receipt.sample': ['ឧទាហរណ៍', 'Sample'],
    'receipt.draft': ['ព្រាង', 'Draft'],
    'receipt.paid': ['បានបង់', 'Paid'],
    'stock.healthy': ['ស្តុកគ្រប់គ្រាន់', 'Healthy stock']
  };

  var STRESS_LOGS = {
    router: [
      {
        tag: 'TRIGGER',
        km: 'អ៊ីនធឺណិតហាងដាច់ ខណៈអតិថិជន 6 នាក់កំពុងរង់ចាំនៅបញ្ជរ 18:12 ICT។',
        en: 'Wi-Fi router dropped during a 6-customer rush queue at 18:12 ICT.'
      },
      {
        tag: 'QUEUE',
        km: 'បញ្ជរប្តូរទៅជួរអ៊ីនធឺណិតដាច់អ៊ិនគ្រីបភ្លាម · ស្កេនបាកូដ 2D នៅដំណើរការធម្មតា។',
        en: 'Terminal switched to Encrypted Offline Queue; 2D barcode scanner stayed armed.'
      },
      {
        tag: 'RECEIPT',
        km: 'បោះពុម្ព #OFF-1043 ទំហំ 80mm និងបើកថតលុយ RJ11 ជាធម្មតា។',
        en: 'Printed #OFF-1043 on 80mm thermal paper and kicked RJ11 cash drawer.'
      },
      {
        tag: 'RECOVERY',
        km: '18:15 ICT ភ្ជាប់អ៊ីនធឺណិតវិញ -> សមកាលកម្មបង្កាន់ដៃទាំង 4 ដោយ 0 បាត់។',
        en: '18:15 ICT link restored -> flushed 4 queued receipts with 0 lost receipts.'
      }
    ],
    void: [
      {
        tag: 'TRIGGER',
        km: 'អ្នកគិតលុយសាកល្បងលុបទំនិញ និងបញ្ចុះតម្លៃ 15% លើបង្កាន់ដៃ #RCP-1048។',
        en: 'Cashier attempted line void + 15% manual discount on #RCP-1048.'
      },
      {
        tag: 'GUARD',
        km: 'ប្រព័ន្ធទប់ស្កាត់ការគិតលុយ និងទាមទារ PIN អ្នកគ្រប់គ្រង 4050។',
        en: 'Checkout blocked immediately without Manager PIN 4050 authorization.'
      },
      {
        tag: 'AUDIT',
        km: 'កត់ត្រាការព្យាយាមគ្មាន PIN ជាមួយឈ្មោះអ្នកគិតលុយ SKU និងម៉ោង 18:29:14 ICT។',
        en: 'Unverified attempt logged with cashier ID, SKU, and 18:29:14 ICT timestamp.'
      },
      {
        tag: 'TELEGRAM',
        km: 'ផ្ញើសារជូនដំណឹងទៅ Telegram ម្ចាស់ហាង និងបន្ថែមចំនួនការទប់ស្កាត់ក្នុងតារាង B។',
        en: 'Owner Telegram digest flagged PIN challenge and updated Chart B blocked count.'
      }
    ],
    drift: [
      {
        tag: 'TRIGGER',
        km: 'អតិថិជនត្រូវបង់ $5.15 ហើយហុចប្រាក់ចម្រុះ $2.00 + 20,000 ៛។',
        en: 'Customer owes $5.15 and tenders mixed $2.00 USD + 20,000 ៛ notes.'
      },
      {
        tag: 'LOCKED',
        km: 'គណនាតាមអត្រាចាក់សោ 1 USD = 4,050 ៛ (ត្រូវបង់ 20,900 ៛ · ទទួល 28,100 ៛)។',
        en: 'Locked 1 USD = 4,050 ៛ applied (due 20,900 ៛ · tendered 28,100 ៛ eq).'
      },
      {
        tag: 'ROUNDING',
        km: 'ប្រាក់អាប់បង្គត់ត្រឹម 100 ៛ -> អាប់ជូនវិញ 7,200 ៛ យ៉ាងជាក់លាក់ គ្មានលំអៀង។',
        en: '100 ៛ rounding applied -> exact 7,200 ៛ change due, zero conversion drift.'
      },
      {
        tag: 'LEDGER',
        km: 'បិទវេនបំបែកដុល្លារ រៀល និង Bakong KHQR ដាច់ដោយឡែកសម្រាប់ម្ចាស់ហាង។',
        en: 'Shift close isolates USD bills, KHR notes, and Bakong KHQR cleanly.'
      }
    ]
  };

  var STRESS_TONES = { router: 'safe', void: 'bad', drift: 'electric' };

  function initFront() {
    var doc = global.document;
    if (!doc || !doc.body || !doc.body.classList || !doc.body.classList.contains('c02-front')) {
      return;
    }

    var I = global.BAYON_2X_I18N;
    var E = global.BAYON_2X_ENGINE;
    if (!I || !E) return;

    if (doc.documentElement && doc.documentElement.classList) {
      doc.documentElement.classList.add('js');
    }

    var reduceMotion = !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);

    /* ---------------------------------------------------------------- helpers */

    function $(sel, root) { return (root || doc).querySelector(sel); }
    function $$(sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); }
    function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }
    function r1(n) { return Math.round(n * 10) / 10; }
    function pad(n, w) {
      var s = String(n);
      while (s.length < w) s = '0' + s;
      return s;
    }
    function esc(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }
    function lang() { return I.getLang(); }
    function usd(n) { return I.formatUsd(n); }
    function khr(n) { return I.formatKhrAmount(n); }
    function commas(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
    function signed(n) {
      var r = Math.round(n);
      return (r > 0 ? '+' : r < 0 ? '-' : '') + commas(Math.abs(r)) + ' \u17DB';
    }
    function nameOf(o) { return lang() === 'km' ? o.nameKm : o.nameEn; }
    function nameAlt(o) { return lang() === 'km' ? o.nameEn : o.nameKm; }

    function interpolate(str, vars) {
      if (!vars) return str;
      return str.replace(/\{(\w+)\}/g, function (m, k) {
        return Object.prototype.hasOwnProperty.call(vars, k) && vars[k] != null ? String(vars[k]) : m;
      });
    }

    function ft(key, vars, langOverride) {
      var l = langOverride === 'km' || langOverride === 'en' ? langOverride : lang();
      var pair = PAIRS[key];
      if (pair) {
        return interpolate(l === 'km' ? pair[0] : pair[1], vars);
      }
      return I.t(key, vars, langOverride);
    }

    function parseVars(el) {
      var raw = el.getAttribute('data-c02-i18n-vars') || el.getAttribute('data-i18n-vars');
      if (!raw) return undefined;
      try {
        return JSON.parse(raw);
      } catch (e) {
        return undefined;
      }
    }

    /* ---------------------------------------------------------------- i18n */

    function applyFrontI18n() {
      $$('[data-c02-i18n]').forEach(function (el) {
        el.textContent = ft(el.getAttribute('data-c02-i18n'), parseVars(el));
      });
      $$('[data-c02-i18n-aria]').forEach(function (el) {
        el.setAttribute('aria-label', ft(el.getAttribute('data-c02-i18n-aria'), parseVars(el)));
      });
      $$('[data-km][data-en]').forEach(function (el) {
        el.textContent = el.getAttribute('data-' + lang());
      });
    }

    /* ---------------------------------------------------------------- status msg */

    var currentMsg = null;

    function paintMsg() {
      var hosts = $$('[data-c02-msg]');
      if (!hosts.length) return;
      hosts.forEach(function (el) {
        if (!currentMsg) {
          el.textContent = '';
          el.removeAttribute('data-tone');
          return;
        }
        el.textContent = I.t(currentMsg.key, currentMsg.vars);
        if (currentMsg.tone) el.setAttribute('data-tone', currentMsg.tone);
        else el.removeAttribute('data-tone');
      });
    }

    function setMsg(key, vars, tone) {
      currentMsg = key ? { key: key, vars: vars || null, tone: tone || '' } : null;
      paintMsg();
    }

    /* ---------------------------------------------------------------- vertical selector */

    var activeVertical = 'retail';

    function renderVertical() {
      var btns = $$('[data-c02-vertical]');
      if (!btns.length && !$('[data-c02-v-headline]') && !$('[data-c02-v-promise]') && !$('[data-c02-v-badge]')) {
        return;
      }
      btns.forEach(function (btn) {
        var on = btn.getAttribute('data-c02-vertical') === activeVertical;
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.classList.toggle('is-active', on);
      });
      $$('[data-c02-v-headline]').forEach(function (el) {
        el.textContent = ft('vertical.' + activeVertical + '.headline');
      });
      $$('[data-c02-v-promise]').forEach(function (el) {
        el.textContent = ft('vertical.' + activeVertical + '.promise');
      });
      $$('[data-c02-v-badge]').forEach(function (el) {
        el.textContent = ft('vertical.' + activeVertical + '.badge');
      });
    }

    function bindVerticals() {
      var btns = $$('[data-c02-vertical]');
      if (!btns.length) return;
      var firstPressed = btns.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; })[0];
      if (firstPressed) {
        var initial = firstPressed.getAttribute('data-c02-vertical');
        if (initial === 'retail' || initial === 'pharmacy' || initial === 'pawn') activeVertical = initial;
      }
      btns.forEach(function (btn, idx) {
        btn.addEventListener('click', function () {
          var v = btn.getAttribute('data-c02-vertical');
          if (v === 'retail' || v === 'pharmacy' || v === 'pawn') {
            activeVertical = v;
            renderVertical();
          }
        });
        btn.addEventListener('keydown', function (e) {
          var next = null;
          if (e.key === 'ArrowRight') next = (idx + 1) % btns.length;
          else if (e.key === 'ArrowLeft') next = (idx - 1 + btns.length) % btns.length;
          if (next !== null) {
            e.preventDefault();
            btns[next].focus();
            var v = btns[next].getAttribute('data-c02-vertical');
            if (v) {
              activeVertical = v;
              renderVertical();
            }
          }
        });
      });
      renderVertical();
    }

    /* ---------------------------------------------------------------- 6 PM stress test */

    var activeStress = 'router';

    function renderStress() {
      var btns = $$('[data-c02-stress]');
      if (!btns.length && !$('[data-c02-s-title]') && !$('[data-c02-s-log]')) return;
      var s = activeStress;
      btns.forEach(function (btn) {
        var on = btn.getAttribute('data-c02-stress') === s;
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.classList.toggle('is-active', on);
      });
      $$('[data-c02-s-kicker]').forEach(function (el) {
        el.textContent = ft('stress.' + s + '.kicker');
      });
      $$('[data-c02-s-title]').forEach(function (el) {
        el.textContent = ft('stress.' + s + '.title');
      });
      $$('[data-c02-s-badge]').forEach(function (el) {
        el.textContent = ft('stress.' + s + '.badge');
        el.setAttribute('data-tone', STRESS_TONES[s] || 'electric');
      });
      $$('[data-c02-s-guarantee]').forEach(function (el) {
        el.textContent = ft('stress.' + s + '.guarantee');
      });
      $$('[data-c02-s-metric]').forEach(function (el) {
        el.textContent = ft('stress.' + s + '.metric');
      });
      $$('[data-c02-s-log]').forEach(function (logEl) {
        logEl.textContent = '';
        var rows = STRESS_LOGS[s] || STRESS_LOGS.router;
        var l = lang();
        rows.forEach(function (item) {
          var row = doc.createElement('div');
          row.className = 'c02-log-row';
          var tag = doc.createElement('span');
          tag.className = 'c02-log-tag';
          tag.textContent = '[' + item.tag + ']';
          var txt = doc.createElement('span');
          txt.className = 'c02-log-text';
          txt.textContent = l === 'km' ? item.km : item.en;
          row.appendChild(tag);
          row.appendChild(txt);
          logEl.appendChild(row);
        });
      });
    }

    function bindStress() {
      var btns = $$('[data-c02-stress]');
      if (!btns.length) return;
      var firstPressed = btns.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; })[0];
      if (firstPressed) {
        var initial = firstPressed.getAttribute('data-c02-stress');
        if (initial === 'router' || initial === 'void' || initial === 'drift') activeStress = initial;
      }
      btns.forEach(function (btn, idx) {
        btn.addEventListener('click', function () {
          var s = btn.getAttribute('data-c02-stress');
          if (s === 'router' || s === 'void' || s === 'drift') {
            activeStress = s;
            renderStress();
          }
        });
        btn.addEventListener('keydown', function (e) {
          var next = null;
          if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (idx + 1) % btns.length;
          else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (idx - 1 + btns.length) % btns.length;
          if (next !== null) {
            e.preventDefault();
            btns[next].focus();
            var s = btns[next].getAttribute('data-c02-stress');
            if (s) {
              activeStress = s;
              renderStress();
            }
          }
        });
      });
      renderStress();
    }

    /* ---------------------------------------------------------------- 80mm receipt & quick-ring */

    function bi(key, vars) {
      return esc(I.t(key, vars, 'km')) + '<small>' + esc(I.t(key, vars, 'en')) + '</small>';
    }

    function rcRow(labelHtml, valueHtml, cls) {
      return '<div class="c02-rc-row' + (cls ? ' ' + cls : '') + '"><span class="c02-rc-l">' + labelHtml + '</span><span class="c02-rc-r">' + valueHtml + '</span></div>';
    }

    function stampLabel(status) {
      if (status === 'queued') return esc(I.t('receipt.queued'));
      if (status === 'paid') return esc(ft('receipt.paid'));
      if (status === 'sample') return esc(ft('receipt.sample'));
      return esc(ft('receipt.draft'));
    }

    function receiptHtml(r) {
      var rate = r.rate || E.getRate();
      var o = '';
      o += '<div class="c02-receipt-paper" data-rid="' + esc(r.id || 'C-0000') + '">';
      o += '<div class="c02-rc-center"><div class="c02-rc-shop">' + esc(I.t('receipt.shop', null, 'km')) + '</div><small>' + esc(I.t('receipt.shop', null, 'en')) + '</small>';
      o += '<small>' + esc(I.t('receipt.address', null, 'km')) + ' / ' + esc(I.t('receipt.address', null, 'en')) + '</small></div>';
      o += '<div class="c02-rc-rule"></div>';
      o += rcRow(bi('receipt.order'), '<span class="num">' + esc(r.id || '\u2013') + '</span>');
      if (r.timeLabel) o += rcRow(bi('receipt.date'), '<span class="num">' + esc(r.timeLabel) + '</span>');
      o += '<div class="c02-rc-center" style="padding:4px 0"><span class="c02-rc-stamp" data-s="' + esc(r.status) + '">' + stampLabel(r.status) + '</span></div>';
      o += '<div class="c02-rc-rule"></div>';
      (r.lines || []).forEach(function (l) {
        o += rcRow(esc(l.nameKm) + '<small>' + esc(l.nameEn) + '</small>', l.qty + '\u00D7 ' + usd(l.unitUsd) + '<br><strong>' + usd(l.lineUsd) + '</strong>');
        if (l.size) {
          o += '<div class="c02-rc-mods">' + esc(I.t('receipt.size', null, 'km')) + '/' + esc(I.t('receipt.size', null, 'en')) + ' ' + esc(l.size) +
            ' \u00B7 ' + esc(I.t('receipt.ice', null, 'km')) + '/' + esc(I.t('receipt.ice', null, 'en')) + ' ' + esc(l.ice) +
            ' \u00B7 ' + esc(I.t('receipt.sugar', null, 'km')) + '/' + esc(I.t('receipt.sugar', null, 'en')) + ' ' + esc(l.sugar) + '</div>';
        }
      });
      o += '<div class="c02-rc-rule"></div>';
      o += rcRow(bi('receipt.subtotal'), '<span class="num">' + usd(r.subtotalUsd) + '</span>');
      if (r.discountPct > 0) {
        o += rcRow(bi('receipt.discount'), '-' + usd(r.discountUsd) + '<br>(' + r.discountPct + '%)');
      }
      o += rcRow(bi('receipt.total'), '<span class="num">' + usd(r.totalUsd) + '</span>', 'c02-rc-total');
      o += rcRow(bi('receipt.totalKhr'), '<span class="num">' + khr(r.totalKhr) + '</span>', 'c02-rc-total');
      o += rcRow(bi('receipt.rounding'), '<span class="num">' + signed(r.roundingKhr || 0) + '</span>');
      if (r.paymentMethod === 'cash' && (r.tenderUsd > 0 || r.tenderKhr > 0)) {
        o += rcRow(bi('receipt.tendered'), usd(r.tenderUsd) + (r.tenderKhr > 0 ? '<br>+ ' + khr(r.tenderKhr) : ''));
        o += rcRow(bi('receipt.change'), '<span class="num">' + khr(r.changeKhr || 0) + '</span>');
      }
      o += rcRow(
        bi('receipt.payment'),
        esc(I.t(r.paymentMethod === 'khqr' ? 'receipt.khqr' : 'receipt.cash', null, 'km')) + '<br>' +
        esc(I.t(r.paymentMethod === 'khqr' ? 'receipt.khqr' : 'receipt.cash', null, 'en'))
      );
      if (r.khqrRef) o += rcRow('KHQR ref', '<span class="num">' + esc(r.khqrRef) + '</span>');
      o += '<div class="c02-rc-rule"></div>';
      o += '<div class="c02-rc-center"><small>' + esc(I.t('receipt.rate', { rate: commas(rate) }, 'km')) + '</small><small>' + esc(I.t('receipt.rate', { rate: commas(rate) }, 'en')) + '</small></div>';
      o += '<div class="c02-rc-center" style="margin-top:8px">' + esc(I.t('receipt.thanks', null, 'km')) + '<small>' + esc(I.t('receipt.thanks', null, 'en')) + '</small></div>';
      o += '<div class="c02-rc-center" style="margin-top:6px"><small>' + esc(I.t('receipt.size80', null, 'km')) + ' / ' + esc(I.t('receipt.size80', null, 'en')) + '</small></div>';
      o += '</div><div class="c02-serrated" aria-hidden="true"></div>';
      return o;
    }

    function coffeeDraftReceipt(S) {
      var c = S.coffee;
      var d = S.derived.coffee;
      var lines = c.cart.map(function (l) {
        return {
          nameEn: l.nameEn,
          nameKm: l.nameKm,
          qty: l.qty,
          size: l.ice ? l.size : null,
          ice: l.ice,
          sugar: l.sugar,
          unitUsd: l.unitUsd,
          lineUsd: Math.round(l.unitUsd * l.qty * 100) / 100
        };
      });
      return {
        id: 'C-' + pad(c.orderSeq + 1, 4),
        status: 'draft',
        lines: lines,
        subtotalUsd: d.subtotalUsd,
        discountPct: 0,
        discountUsd: 0,
        totalUsd: d.totalUsd,
        totalKhr: d.totalKhr,
        roundingKhr: d.roundingKhr,
        rate: d.rate,
        paymentMethod: c.paymentMethod,
        tenderUsd: d.tenderUsd,
        tenderKhr: d.tenderKhr,
        changeKhr: d.changeKhr
      };
    }

    function sampleReceipt(S) {
      var rate = S.khrRate || E.getRate();
      var items = {};
      S.coffee.items.forEach(function (it) { items[it.id] = it; });
      var latte = items['iced-latte'] || S.coffee.items[0];
      var cro = items['butter-croissant'] || S.coffee.items[1];
      var lines = [];
      if (latte) {
        lines.push({
          nameKm: latte.nameKm, nameEn: latte.nameEn, qty: 1,
          size: latte.drink ? 'M' : null, ice: latte.drink ? '50%' : null, sugar: latte.drink ? '50%' : null,
          unitUsd: latte.priceUsd, lineUsd: latte.priceUsd
        });
      }
      if (cro) {
        lines.push({
          nameKm: cro.nameKm, nameEn: cro.nameEn, qty: 1,
          size: null, ice: null, sugar: null,
          unitUsd: cro.priceUsd, lineUsd: cro.priceUsd
        });
      }
      var total = 5.15;
      var exact = total * rate;
      var due = E.roundKhr100(exact);
      return {
        id: 'C-0000',
        status: 'sample',
        timeLabel: '18:05',
        lines: lines,
        subtotalUsd: total,
        discountPct: 0,
        discountUsd: 0,
        totalUsd: total,
        totalKhr: due,
        roundingKhr: due - exact,
        rate: rate,
        paymentMethod: 'cash',
        tenderUsd: 10,
        tenderKhr: 0,
        changeKhr: E.roundKhr100(10 * rate - due)
      };
    }

    function activeReceiptOf(S) {
      if (S.coffee.cart.length) return coffeeDraftReceipt(S);
      if (S.coffee.lastReceipt) return S.coffee.lastReceipt;
      return sampleReceipt(S);
    }

    function renderQuickRing(S, flashSlide) {
      var c = S.coffee;
      var d = S.derived.coffee;
      var upcharge = c.draft && c.draft.size === 'L' ? 0.5 : 0;

      $$('[data-c02-tiles]').forEach(function (host) {
        var countAttr = parseInt(host.getAttribute('data-count'), 10);
        var count = countAttr === 3 || countAttr === 4 ? countAttr : 3;
        var activeId = doc.activeElement && doc.activeElement.getAttribute ? doc.activeElement.getAttribute('data-c02-tile-id') : null;
        var html = c.items.slice(0, clamp(count, 1, c.items.length)).map(function (it) {
          var price = it.priceUsd + (it.drink ? upcharge : 0);
          return '<button type="button" class="c02-tile min-h-[44px]" data-c02-tile-id="' + esc(it.id) + '">' +
            '<span class="c02-tile-name">' + esc(nameOf(it)) + '</span>' +
            '<span class="c02-tile-sub">' + esc(nameAlt(it)) + '</span>' +
            '<span class="c02-tile-price num">' + esc(usd(price)) + '</span>' +
            '</button>';
        }).join('');
        host.innerHTML = html;
        if (activeId && host.contains && doc.activeElement && !doc.body.contains(doc.activeElement)) {
          var refocus = host.querySelector('[data-c02-tile-id="' + activeId + '"]');
          if (refocus) refocus.focus({ preventScroll: true });
        }
      });

      $$('[data-c02-total-usd]').forEach(function (el) {
        el.textContent = usd(d.totalUsd || 0);
      });
      $$('[data-c02-total-khr]').forEach(function (el) {
        el.textContent = khr(d.totalKhr || 0);
      });

      var receipt = activeReceiptOf(S);
      var rid = receipt.id + ':' + receipt.status;
      var html = receiptHtml(receipt);
      $$('[data-c02-receipt]').forEach(function (host) {
        var prev = host.getAttribute('data-rid');
        host.innerHTML = html;
        host.setAttribute('data-rid', rid);
        if ((flashSlide || (prev !== null && prev !== rid && /:(paid|queued)$/.test(rid))) && !reduceMotion) {
          host.classList.remove('c02-receipt-slide');
          void host.offsetWidth;
          host.classList.add('c02-receipt-slide');
        }
      });
    }

    function bindQuickRing() {
      doc.addEventListener('click', function (e) {
        var tile = e.target && e.target.closest ? e.target.closest('[data-c02-tile-id]') : null;
        if (tile) {
          var id = tile.getAttribute('data-c02-tile-id');
          if (!id) return;
          E.addCoffeeItem(id);
          if (currentMsg && currentMsg.tone === 'bad') setMsg(null);
          var newTile = doc.querySelector('[data-c02-tile-id="' + id + '"]');
          if (newTile && newTile !== doc.activeElement) {
            newTile.focus({ preventScroll: true });
          }
          return;
        }

        var completeBtn = e.target && e.target.closest ? e.target.closest('[data-c02-complete]') : null;
        if (completeBtn) {
          var st = E.getState();
          if (!st.coffee.cart.length) {
            setMsg('demos.coffee.cartEmpty', null, 'bad');
            return;
          }
          E.setPaymentMethod('cash');
          E.setCoffeeTenderExact();
          var res = E.completeCoffeeOrder();
          if (res && res.ok && res.receipt) {
            setMsg('demos.coffee.done', { n: res.receipt.orderNo }, 'ok');
            if (typeof global.CustomEvent !== 'function') {
              renderAll({ flashChart: true, flashReceipt: true });
            }
          }
        }
      });
    }

    /* ---------------------------------------------------------------- sticky ticket bar (2.4) */

    function renderTicketBar(S) {
      var bar = $('[data-c02-ticket-bar]');
      if (!bar) return;
      var receipt = activeReceiptOf(S);
      var a = E.getChartAData();
      $$('[data-c02-tk]', bar).forEach(function (el) {
        var key = el.getAttribute('data-c02-tk');
        if (key === 'no') el.textContent = receipt.id || 'C-0000';
        else if (key === 'usd') el.textContent = usd(receipt.totalUsd || 0);
        else if (key === 'khr') el.textContent = khr(receipt.totalKhr || 0);
        else if (key === 'orders') el.textContent = String(a.totalOrders);
      });
    }

    /* ---------------------------------------------------------------- KPIs */

    var kpiShown = {};
    var kpiLastVal = {};

    function formatKpiValue(key, n) {
      if (key === 'todayUsd' || key === 'savedUsd') return usd(n);
      if (key === 'todayKhr') return khr(n);
      if (key === 'reductionPct') return Math.round(n) + '%';
      return String(Math.round(n));
    }

    function animateKpi(el, key, targetNum, finalStr) {
      if (reduceMotion || typeof global.requestAnimationFrame !== 'function' || el.getAttribute('data-countup') !== '1') {
        el.textContent = finalStr;
        kpiLastVal[key] = targetNum;
        return;
      }
      var from = typeof kpiLastVal[key] === 'number' ? kpiLastVal[key] : targetNum * 0.75;
      if (from === targetNum && kpiShown[key]) {
        el.textContent = finalStr;
        return;
      }
      kpiShown[key] = true;
      var start = null;
      var duration = 600;
      if (el.__c02Raf) global.cancelAnimationFrame(el.__c02Raf);
      function step(ts) {
        if (start === null) start = ts;
        var p = clamp((ts - start) / duration, 0, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        var val = from + (targetNum - from) * eased;
        el.textContent = formatKpiValue(key, val);
        if (p < 1) {
          el.__c02Raf = global.requestAnimationFrame(step);
        } else {
          el.textContent = finalStr;
          kpiLastVal[key] = targetNum;
          el.__c02Raf = null;
        }
      }
      el.__c02Raf = global.requestAnimationFrame(step);
    }

    function renderKpis() {
      var els = $$('[data-c02-kpi]');
      if (!els.length) return;
      var a = E.getChartAData();
      var b = E.getChartBData();
      var c = E.getChartCData();
      var map = {
        todayUsd: { num: a.totalUsd, str: usd(a.totalUsd) },
        todayKhr: { num: a.totalKhr, str: khr(a.totalKhr) },
        orders: { num: a.totalOrders, str: String(a.totalOrders) },
        peak: { num: null, str: a.peakHour || '18:00' },
        savedUsd: { num: b.savedUsd, str: usd(b.savedUsd) },
        reductionPct: { num: b.reductionPct, str: b.reductionPct + '%' },
        blocked: { num: b.blocked.total, str: String(b.blocked.total) },
        lowStock: { num: c.stock.lowCount, str: String(c.stock.lowCount) },
        overdue: { num: c.loan.overdue, str: String(c.loan.overdue) }
      };

      els.forEach(function (el) {
        var key = el.getAttribute('data-c02-kpi');
        var item = map[key];
        if (!item) return;
        if (item.num === null) {
          el.textContent = item.str;
          return;
        }
        if (el.getAttribute('data-countup') === '1' && !reduceMotion && 'IntersectionObserver' in global && !el.__c02Observed) {
          el.__c02Observed = true;
          el.__c02Latest = item;
          var rect = el.getBoundingClientRect ? el.getBoundingClientRect() : null;
          if (!rect || rect.top < (global.innerHeight || 900) + 80) {
            el.textContent = item.str;
            kpiLastVal[key] = item.num;
            kpiShown[key] = true;
            el.__c02Visible = true;
            return;
          }
          el.textContent = formatKpiValue(key, item.num * 0.75);
          var fallbackTimer = null;
          var io = null;
          var revealKpi = function () {
            if (el.__c02Visible) return;
            el.__c02Visible = true;
            if (io) io.disconnect();
            if (fallbackTimer && typeof global.clearTimeout === 'function') global.clearTimeout(fallbackTimer);
            var latest = el.__c02Latest || item;
            animateKpi(el, key, latest.num, latest.str);
          };
          io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
              if (en.isIntersecting) revealKpi();
            });
          }, { threshold: 0.15 });
          io.observe(el);
          if (typeof global.setTimeout === 'function') {
            fallbackTimer = global.setTimeout(revealKpi, 450);
          }
        } else if (el.getAttribute('data-countup') === '1' && el.__c02Observed && !el.__c02Visible) {
          el.__c02Latest = item;
          el.textContent = formatKpiValue(key, item.num * 0.75);
        } else {
          el.__c02Latest = item;
          animateKpi(el, key, item.num, item.str);
        }
      });
    }

    /* ---------------------------------------------------------------- inline SVG charts */

    function barPath(bx, by, bw, bh, rad) {
      var r = Math.max(0, Math.min(rad, bh, bw / 2));
      return 'M' + r1(bx) + ',' + r1(by + bh) + 'V' + r1(by + r) + 'Q' + r1(bx) + ',' + r1(by) + ' ' + r1(bx + r) + ',' + r1(by) +
        'H' + r1(bx + bw - r) + 'Q' + r1(bx + bw) + ',' + r1(by) + ' ' + r1(bx + bw) + ',' + r1(by + r) + 'V' + r1(by + bh) + 'Z';
    }

    function yScale(maxVal) {
      var steps = [25, 50, 100, 200, 250, 500, 1000, 2000];
      var target = Math.max(maxVal, 1) * 1.05;
      var step = steps[steps.length - 1];
      for (var i = 0; i < steps.length; i++) {
        if (Math.ceil(target / steps[i]) <= 5) {
          step = steps[i];
          break;
        }
      }
      var max = Math.ceil(target / step) * step;
      var ticks = [];
      for (var v = 0; v <= max; v += step) ticks.push(v);
      return { max: max, ticks: ticks };
    }

    function hostWidth(host) {
      return Math.max(280, Math.floor(host.clientWidth) || 600);
    }

    function gridLines(ticks, max, m, iw, ih, fmt) {
      var o = '<g class="c02-grid" aria-hidden="true">';
      ticks.forEach(function (v) {
        var y = r1(m.t + ih - (v / max) * ih);
        var isBase = v === 0;
        o += '<line' + (isBase ? ' class="base" stroke="#A39C90"' : ' stroke="#DDD8D0" stroke-dasharray="4 4"') +
          ' stroke-width="1" shape-rendering="crispEdges" x1="' + m.l + '" x2="' + (m.l + iw) + '" y1="' + y + '" y2="' + y + '"/>';
        if (fmt) {
          o += '<text x="' + (m.l - 8) + '" y="' + (y + 4) + '" text-anchor="end" fill="#4A4744" font-size="11" font-family="JetBrains Mono, monospace">' + esc(fmt(v)) + '</text>';
        }
      });
      return o + '</g>';
    }

    function axisRow(labels, padL, padR) {
      return '<div class="c02-axis-row" style="display:grid;grid-template-columns:repeat(' + labels.length + ',minmax(0,1fr));padding:6px ' + padR + 'px 0 ' + padL + 'px;font-size:12px;text-align:center;color:#4A4744">' +
        labels.map(function (l) { return '<span>' + esc(l) + '</span>'; }).join('') + '</div>';
    }

    function bindChartHost(host) {
      if (host.__c02TipBound) return;
      host.__c02TipBound = true;
      function show(el) {
        var tip = $('.c02-tip', host);
        var live = $('.sr-live', host);
        if (!tip) return;
        var text = el.getAttribute('data-tip') || '';
        tip.textContent = text;
        var hr = host.getBoundingClientRect();
        var shape = $('.c02-bar-shape', el) || el;
        var tr = shape.getBoundingClientRect();
        tip.classList.add('is-on');
        var w = tip.offsetWidth || 120;
        var cx = clamp(tr.left - hr.left + tr.width / 2, w / 2 + 2, Math.max(w / 2 + 2, hr.width - w / 2 - 2));
        tip.style.left = cx + 'px';
        tip.style.top = Math.max(tr.top - hr.top, 28) + 'px';
        if (live) live.textContent = text;
      }
      function hide() {
        var tip = $('.c02-tip', host);
        if (tip) tip.classList.remove('is-on');
      }
      host.addEventListener('pointerover', function (e) {
        var el = e.target && e.target.closest ? e.target.closest('[data-tip]') : null;
        if (el && host.contains(el)) show(el);
      });
      host.addEventListener('pointerout', function (e) {
        var el = e.target && e.target.closest ? e.target.closest('[data-tip]') : null;
        if (!el) return;
        var to = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest('[data-tip]') : null;
        if (to !== el) hide();
      });
      host.addEventListener('focusin', function (e) {
        var el = e.target && e.target.closest ? e.target.closest('[data-tip]') : null;
        if (el) show(el);
      });
      host.addEventListener('focusout', hide);
      host.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') hide();
      });
      if ('ResizeObserver' in global) {
        var pending = false;
        new ResizeObserver(function () {
          var w = Math.floor(host.clientWidth);
          if (!w || w === host.__w || pending) return;
          pending = true;
          global.requestAnimationFrame(function () {
            pending = false;
            var kind = host.getAttribute('data-c02-chart');
            if (kind === 'a') renderChartA(host, false);
            else if (kind === 'b') renderChartB(host);
          });
        }).observe(host);
      }
    }

    function armChart(host) {
      if (host.__c02Armed) return;
      host.__c02Armed = true;
      if (reduceMotion || !('IntersectionObserver' in global)) {
        host.classList.add('is-drawn');
        return;
      }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            host.classList.add('is-drawn');
            io.disconnect();
          }
        });
      }, { threshold: 0.15 });
      io.observe(host);
    }

    function chartShell(host, svg, extra) {
      host.classList.add('c02-chart');
      if (getComputedStyleFallback(host) === 'static') {
        host.style.position = 'relative';
      }
      host.innerHTML = svg + (extra || '') + '<div class="c02-tip" role="tooltip"></div><p class="sr-live" aria-live="polite"></p>';
      host.__w = Math.floor(host.clientWidth);
      bindChartHost(host);
      armChart(host);
    }

    function getComputedStyleFallback(el) {
      try {
        return global.getComputedStyle ? global.getComputedStyle(el).position : 'static';
      } catch (e) {
        return 'static';
      }
    }

    function renderChartA(host, flash) {
      var d = E.getChartAData();
      var W = hostWidth(host);
      var H = 280;
      var m = { l: 46, r: 10, t: 22, b: 34 };
      var iw = W - m.l - m.r;
      var ih = H - m.t - m.b;
      var sc = yScale(d.maxUsd);
      var n = d.points.length;
      var band = iw / n;
      var bw = Math.min(44, band * 0.62);
      var o = '<svg class="c02-chart-svg" viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="' + esc(I.t('charts.a.title')) + '" focusable="false">';
      o += gridLines(sc.ticks, sc.max, m, iw, ih, function (v) { return '$' + v; });
      d.points.forEach(function (p, i) {
        var h = Math.max(3, (p.usd / sc.max) * ih);
        var bx = m.l + band * i + (band - bw) / 2;
        var by = m.t + ih - h;
        var vars = { hour: p.hour, usd: usd(p.usd), khr: khr(p.khr), orders: I.t('charts.a.orders', { n: p.orders }) };
        var tip = I.t('charts.a.tooltip', vars);
        var fill = p.isRush ? '#006AFF' : '#161514';
        o += '<g class="c02-bar' + (p.isRush ? ' is-rush' : '') + (p.isRush && flash ? ' is-flash' : '') +
          '" tabindex="0" role="img" aria-label="' + esc(I.t('charts.a.aria', vars)) + '" data-tip="' + esc(tip) + '" style="--i:' + i + '">';
        o += '<rect class="c02-bar-hit" x="' + r1(m.l + band * i) + '" y="' + m.t + '" width="' + r1(band) + '" height="' + ih + '" fill="transparent"/>';
        o += '<path class="c02-bar-shape" fill="' + fill + '" d="' + barPath(bx, by, bw, h, 6) + '"/>';
        o += '<text class="c02-bar-val" x="' + r1(bx + bw / 2) + '" y="' + r1(by - 6) + '" text-anchor="middle" fill="#141312" font-size="11" font-weight="600" font-family="JetBrains Mono, monospace">' + Math.round(p.usd) + '</text></g>';
        o += '<text class="c02-axis-x' + (p.isRush ? ' is-rush' : '') + '" x="' + r1(bx + bw / 2) + '" y="' + (H - 12) +
          '" text-anchor="middle" aria-hidden="true" fill="' + (p.isRush ? '#0052CC' : '#4A4744') + '" font-weight="' + (p.isRush ? '700' : '500') +
          '" font-size="11" font-family="JetBrains Mono, monospace">' + (band < 40 ? p.hour.slice(0, 2) : p.hour) + '</text>';
      });
      o += '</svg>';
      chartShell(host, o);
    }

    function renderChartB(host) {
      var d = E.getChartBData();
      var W = hostWidth(host);
      var H = host.hasAttribute('data-compact') ? 240 : 270;
      var m = { l: 46, r: 10, t: 22, b: 8 };
      var iw = W - m.l - m.r;
      var ih = H - m.t - m.b;
      var sc = yScale(d.maxUsd);
      var n = d.categories.length;
      var band = iw / n;
      var bw = Math.min(30, band * 0.3);
      var gap = 6;
      var o = '<svg class="c02-chart-svg" viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="' + esc(I.t('charts.b.title')) + '" focusable="false">';
      o += gridLines(sc.ticks, sc.max, m, iw, ih, function (v) { return '$' + v; });
      var labels = [];
      d.categories.forEach(function (c, i) {
        var label = I.t('charts.b.' + c.key);
        labels.push(label);
        var cx = m.l + band * i + band / 2;
        var series = [
          { key: 'before', val: c.beforeUsd, khrVal: c.beforeKhr, x: cx - gap / 2 - bw, fill: '#B83200' },
          { key: 'after', val: c.afterUsd, khrVal: c.afterKhr, x: cx + gap / 2, fill: '#15803D' }
        ];
        series.forEach(function (s, j) {
          var h = Math.max(3, (s.val / sc.max) * ih);
          var by = m.t + ih - h;
          var tip = I.t('charts.b.tooltip', { label: label, series: I.t('charts.b.' + s.key), usd: usd(s.val) }) + ' · ' + khr(s.khrVal);
          o += '<g class="c02-bar c02-bar-' + s.key + '" tabindex="0" role="img" aria-label="' + esc(tip) + '" data-tip="' + esc(tip) + '" style="--i:' + (i * 2 + j) + '">';
          o += '<rect class="c02-bar-hit" x="' + r1(s.x - 4) + '" y="' + m.t + '" width="' + r1(bw + 8) + '" height="' + ih + '" fill="transparent"/>';
          o += '<path class="c02-bar-shape" fill="' + s.fill + '" d="' + barPath(s.x, by, bw, h, 6) + '"/>';
          o += '<text class="c02-bar-val" x="' + r1(s.x + bw / 2) + '" y="' + r1(by - 6) + '" text-anchor="middle" fill="#141312" font-size="11" font-weight="600" font-family="JetBrains Mono, monospace">' + s.val + '</text></g>';
        });
      });
      o += '</svg>';
      chartShell(host, o, axisRow(labels, m.l, m.r));
    }

    function renderAllCharts(flashA) {
      $$('[data-c02-chart="a"]').forEach(function (host) { renderChartA(host, !!flashA); });
      $$('[data-c02-chart="b"]').forEach(function (host) { renderChartB(host); });
    }

    /* ---------------------------------------------------------------- layout chrome hooks */

    function initProgress() {
      var el = $('#c02-progress');
      if (!el) return;
      var bar = $('span', el) || el;
      var ticking = false;
      function update() {
        var h = doc.documentElement;
        var max = h.scrollHeight - h.clientHeight;
        var p = max > 0 ? clamp(h.scrollTop / max, 0, 1) : 0;
        bar.style.transformOrigin = '0 50%';
        bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
        ticking = false;
      }
      global.addEventListener('scroll', function () {
        if (!ticking && typeof global.requestAnimationFrame === 'function') {
          ticking = true;
          global.requestAnimationFrame(update);
        }
      }, { passive: true });
      global.addEventListener('resize', update);
      update();
    }

    function initMobileNav() {
      var btn = $('[data-c02-menu-btn]');
      var nav = $('#c02-mobile-nav');
      if (!btn || !nav) return;
      function setOpen(open) {
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        nav.classList.toggle('is-open', open);
        if (open) nav.removeAttribute('hidden');
        else nav.setAttribute('hidden', '');
      }
      btn.addEventListener('click', function () {
        setOpen(btn.getAttribute('aria-expanded') !== 'true');
      });
      nav.addEventListener('click', function (e) {
        if (e.target && e.target.closest && e.target.closest('a')) setOpen(false);
      });
      doc.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
          setOpen(false);
          btn.focus();
        }
      });
      global.addEventListener('resize', function () {
        if (global.innerWidth >= 1024) setOpen(false);
      });
    }

    var syncRailLabel = function () {};

    function initRail() {
      var rail = $('#c02-rail');
      var toggle = $('[data-c02-rail-toggle]');
      var RAIL_KEY = 'bayon22_rail';

      function readRailCollapsed() {
        try {
          var v = global.localStorage && global.localStorage.getItem(RAIL_KEY);
          return v === '1' || v === 'collapsed';
        } catch (e) {
          return false;
        }
      }

      function applyRail(collapsed) {
        if (!rail) return;
        rail.setAttribute('data-collapsed', collapsed ? 'true' : 'false');
        rail.classList.toggle('is-collapsed', collapsed);
        doc.body.setAttribute('data-rail-collapsed', collapsed ? 'true' : 'false');
        if (toggle) {
          toggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
          var lbl = $('[data-c02-rail-label]', toggle);
          if (lbl) lbl.textContent = ft(collapsed ? 'rail.expand' : 'rail.collapse');
        }
      }

      if (rail && toggle) {
        var collapsed = readRailCollapsed();
        syncRailLabel = function () { applyRail(collapsed); };
        applyRail(collapsed);
        toggle.addEventListener('click', function () {
          collapsed = !collapsed;
          try {
            if (global.localStorage) global.localStorage.setItem(RAIL_KEY, collapsed ? '1' : '0');
          } catch (e) {
            /* ignore storage restrictions */
          }
          applyRail(collapsed);
        });
      }

      // Live Phnom Penh clock
      var clocks = $$('[data-c02-clock]');
      if (clocks.length) {
        var fmt = null;
        try {
          if (typeof Intl !== 'undefined' && Intl.DateTimeFormat) {
            fmt = new Intl.DateTimeFormat('en-GB', {
              timeZone: 'Asia/Phnom_Penh',
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
              hour12: false
            });
          }
        } catch (e) {
          fmt = null;
        }
        var updateClock = function () {
          var now = new Date();
          var text;
          if (fmt) {
            text = fmt.format(now) + ' ICT';
          } else {
            var utc = now.getTime() + now.getTimezoneOffset() * 60000;
            var ict = new Date(utc + 7 * 3600000);
            text = pad(ict.getHours(), 2) + ':' + pad(ict.getMinutes(), 2) + ':' + pad(ict.getSeconds(), 2) + ' ICT';
          }
          clocks.forEach(function (el) { el.textContent = text; });
        };
        updateClock();
        global.setInterval(updateClock, 1000);
      }

      // Scroll-spy for [data-c02-spy] and [data-c02-subnav]
      bindScrollSpy($$('[data-c02-spy]'));
      var subnav = $('[data-c02-subnav]');
      if (subnav) {
        bindScrollSpy($$('a[href^="#"]', subnav));
      }
    }

    function bindScrollSpy(links) {
      if (!links.length) return;
      var pairs = [];
      links.forEach(function (link) {
        var targetId = link.getAttribute('data-c02-spy') || '';
        if (!targetId || targetId === 'true' || targetId === '1') {
          var href = link.getAttribute('href') || '';
          if (href.charAt(0) === '#') targetId = href.slice(1);
        }
        if (!targetId) return;
        var target = doc.getElementById(targetId);
        if (target) pairs.push({ link: link, target: target, id: targetId });
      });
      if (!pairs.length) return;

      function setActive(id) {
        pairs.forEach(function (p) {
          var on = p.id === id;
          p.link.classList.toggle('is-active', on);
          if (on) p.link.setAttribute('aria-current', 'true');
          else p.link.removeAttribute('aria-current');
        });
      }

      setActive(pairs[0].id);

      if ('IntersectionObserver' in global) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) setActive(en.target.id);
          });
        }, { rootMargin: '-25% 0px -60% 0px', threshold: 0.01 });
        pairs.forEach(function (p) { io.observe(p.target); });
      }
    }

    function initSectionsAndRules() {
      var sections = $$('[data-c02-section]');
      var counter = $('[data-c02-sec-counter]');
      var rules = $$('.c02-rule-draw');

      if (sections.length && counter) {
        var total = pad(sections.length, 2);
        var setCounter = function (idx) {
          counter.textContent = pad(idx + 1, 2) + ' / ' + total;
          sections.forEach(function (s, i) { s.classList.toggle('is-active', i === idx); });
        };
        setCounter(0);
        if ('IntersectionObserver' in global) {
          var secIo = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
              if (en.isIntersecting) {
                var idx = sections.indexOf(en.target);
                if (idx !== -1) setCounter(idx);
              }
            });
          }, { rootMargin: '-25% 0px -55% 0px', threshold: 0.01 });
          sections.forEach(function (s) { secIo.observe(s); });
        }
      }

      if (rules.length) {
        if (reduceMotion || !('IntersectionObserver' in global)) {
          rules.forEach(function (r) { r.classList.add('is-drawn'); });
        } else {
          var ruleIo = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
              if (en.isIntersecting) {
                en.target.classList.add('is-drawn');
                ruleIo.unobserve(en.target);
              }
            });
          }, { threshold: 0.15 });
          rules.forEach(function (r) { ruleIo.observe(r); });
        }
      }
    }

    /* ---------------------------------------------------------------- master render & events */

    function renderAll(opts) {
      opts = opts || {};
      var S = E.getState();
      applyFrontI18n();
      syncRailLabel();
      renderVertical();
      renderStress();
      renderQuickRing(S, !!opts.flashReceipt);
      renderTicketBar(S);
      renderKpis();
      renderAllCharts(!!opts.flashChart);
      paintMsg();
    }

    initProgress();
    initMobileNav();
    initRail();
    initSectionsAndRules();
    bindVerticals();
    bindStress();
    bindQuickRing();
    renderAll();

    global.addEventListener('bayon:langchange', function () {
      renderAll();
    });

    global.addEventListener('bayon:statechange', function (e) {
      var type = e && e.detail && e.detail.type;
      var flash = type === 'coffee:complete' || type === 'retail:complete' || type === 'retail:sync';
      renderAll({ flashChart: flash, flashReceipt: flash });
    });

    global.BAYON_2X_FRONT = {
      dict: PAIRS,
      t: ft,
      renderAll: renderAll,
      getActiveVertical: function () { return activeVertical; },
      getActiveStress: function () { return activeStress; }
    };
  }

  if (global.document) {
    if (global.document.readyState === 'loading') {
      global.document.addEventListener('DOMContentLoaded', initFront);
    } else {
      initFront();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
