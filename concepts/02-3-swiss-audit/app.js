/*
 * BayonSolution · Variation 2.3 · Swiss Ledger & Sharp Grid
 * Page behaviour for index, demos, solutions, rollout and contact.
 * Depends on BAYON_CONFIG, BAYON_2X_I18N and BAYON_2X_ENGINE (loaded before this file).
 */
(function () {
  'use strict';

  var LOCAL = {
  "x.idx.aria": [
    "លេខផ្នែកបច្ចុប្បន្ន",
    "Current section number"
  ],
  "x.brand.sub": [
    "សៀវភៅបញ្ជីក្រឡា 0px",
    "0px ledger grid"
  ],
  "x.foot.serial": [
    "FOLIO 2.3 · សៀវភៅបញ្ជីក្រឡា 0px · ទួលទំពូង ភ្នំពេញ",
    "FOLIO 2.3 · 0px ledger grid · Toul Tom Poung, Phnom Penh"
  ],
  "x.foot.pages": [
    "ឯកសារទាំង 5",
    "The 5 files"
  ],
  "x.home.kicker": [
    "ឯកសារ 01 · សវនកម្មលក់ដុំ និងបញ្ចាំ",
    "File 01 · wholesale & pawn audit"
  ],
  "x.home.dossier": [
    "សន្លឹកសង្ខេបឯកសារ",
    "Dossier summary"
  ],
  "x.home.strip": [
    "តួលេខផ្ទាល់ពីម៉ាស៊ីនក្លែងធ្វើ",
    "Live figures from the simulators"
  ],
  "x.kpi.revenue": [
    "ចំណូលសរុប 12:00 ដល់ 19:00",
    "Revenue, 12:00 to 19:00"
  ],
  "x.kpi.orders": [
    "ចំនួនលក់",
    "Sales count"
  ],
  "x.kpi.live": [
    "លក់ផ្ទាល់ពីការសាកល្បង",
    "Sales rung in the demo"
  ],
  "x.kpi.peak": [
    "ម៉ោងកំពូល",
    "Peak hour"
  ],
  "x.chartA.kicker": [
    "តារាង A · ចំណូលតាមម៉ោង",
    "Chart A · hourly revenue"
  ],
  "x.chartA.base": [
    "សៀវភៅមូលដ្ឋាន",
    "Baseline ledger"
  ],
  "x.chartA.live": [
    "ការលក់ផ្ទាល់ពីការសាកល្បង",
    "Live demo sales"
  ],
  "x.chartA.cum": [
    "ចំណូលបង្គរ (ជំហាន)",
    "Cumulative revenue (stepped)"
  ],
  "x.chartA.cumShort": [
    "បង្គរ",
    "Cumulative"
  ],
  "x.chartA.hint": [
    "ដាក់ទស្សន៍ទ្រនិច ឬចុច Tab លើជួរឈរ ដើម្បីអានតួលេខពិតប្រាកដ។",
    "Hover a column or press Tab onto it to read the exact figures."
  ],
  "x.chartA.region": [
    "តារាង A ចំណូលតាមម៉ោង អាចរំកិលបាន",
    "Chart A hourly revenue, scrollable"
  ],
  "x.chart.readout": [
    "ការអាន",
    "Reading"
  ],
  "x.chart.none": [
    "មិនទាន់ជ្រើសរើស",
    "Nothing selected"
  ],
  "x.chartB.kicker": [
    "តារាង B · សវនកម្មការបាត់បង់",
    "Chart B · leakage audit"
  ],
  "x.chartB.hint": [
    "ដាក់ទស្សន៍ទ្រនិច ឬចុច Tab លើជួរ ដើម្បីអានតួលេខមុន និងក្រោយ។",
    "Hover a row or press Tab onto it to read the before and after figures."
  ],
  "x.chartB.saved": [
    "សន្សំបានក្នុងមួយខែ",
    "Saved per month"
  ],
  "x.chartB.reduction": [
    "ការបាត់បង់ថយចុះ",
    "Loss reduced"
  ],
  "x.chartB.blockedLbl": [
    "ការព្យាយាមត្រូវបានទប់ស្កាត់",
    "Attempts blocked"
  ],
  "x.chartB.approvals": [
    "ការអនុម័តដោយ PIN",
    "PIN approvals"
  ],
  "x.chartB.pinFail": [
    "PIN ខុសដែលបានកត់ត្រា",
    "Wrong PINs logged"
  ],
  "x.chartB.total": [
    "សរុប",
    "Total"
  ],
  "x.chartB.row": [
    "{label}៖ មុន {before} ក្រោយ {after} សន្សំ {saved}",
    "{label}: before {before}, after {after}, saved {saved}"
  ],
  "x.chartC.kicker": [
    "តារាង C · សុខភាពឥណទាន និងស្តុក",
    "Chart C · loan & stock health"
  ],
  "x.chartC.stockAxis": [
    "ស្តុកតាមទំនិញ (ខ្សែដាច់ = 5)",
    "Stock per item (dashed line = 5)"
  ],
  "x.chartC.loanAxis": [
    "សំបុត្របញ្ចាំ ទាន់ពេល ទល់នឹងយឺត",
    "Pawn tickets, on time vs overdue"
  ],
  "x.chartC.hint": [
    "ចុច Tab លើរបារ ដើម្បីអានចំនួនពិតប្រាកដ។",
    "Press Tab onto a bar to read the exact count."
  ],
  "x.chartC.stockRow": [
    "{name}៖ ស្តុក {n}",
    "{name}: stock {n}"
  ],
  "x.chartC.low": [
    "ស្តុកទាប",
    "Low"
  ],
  "x.home.pillars": [
    "បីមុខងារនៅបញ្ជរ",
    "Three jobs at the counter"
  ],
  "x.home.pages": [
    "ឯកសារបួនទៀត",
    "The other four files"
  ],
  "x.home.ctaTitle": [
    "ចាប់ផ្តើមដោយការពិភាក្សាមួយ",
    "Start with one conversation"
  ],
  "x.home.ctaBody": [
    "វិស្វករឆ្លើយតបដោយផ្ទាល់ តាម Telegram ឬទូរស័ព្ទ។ គ្មានតម្លៃសាធារណៈថេរ។",
    "An engineer replies directly on Telegram or by phone. No fixed public prices."
  ],
  "x.home.chartBTitle": [
    "ការបាត់បង់មុន និងក្រោយច្បាប់ PIN",
    "Leakage before and after the PIN rules"
  ],
  "x.demos.kicker": [
    "ឯកសារ 02 · ម៉ាស៊ីនក្លែងធ្វើ 3 និងតារាង 3",
    "File 02 · 3 simulators and 3 charts"
  ],
  "x.demos.jump": [
    "រំលងទៅកាន់",
    "Jump to"
  ],
  "x.demos.chartsTitle": [
    "តារាង A, B និង C",
    "Charts A, B and C"
  ],
  "x.demos.chartsHint": [
    "តារាងទាំងបីកែតាមភ្លាមៗ ពេលអ្នកលក់ ឬក្លែងធ្វើនៅខាងលើ។",
    "All three charts change the moment you ring a sale or run a simulation above."
  ],
  "x.coffee.menuAria": [
    "ម៉ឺនុយភេសជ្ជៈ",
    "Drink menu"
  ],
  "x.coffee.exact": [
    "ទទួលគ្រប់ចំនួន",
    "Exact amount"
  ],
  "x.coffee.lineMods": [
    "{size} · ទឹកកក {ice} · ស្ករ {sugar}",
    "{size} · ice {ice} · sugar {sugar}"
  ],
  "x.coffee.removeAria": [
    "ដកចេញ {name}",
    "Remove {name}"
  ],
  "x.coffee.addAria": [
    "បន្ថែម {name} {price}",
    "Add {name} {price}"
  ],
  "x.coffee.tenderHint": [
    "អាចទទួលទាំងដុល្លារ និងរៀលក្នុងការលក់តែមួយ។",
    "Take dollars and riel in the same sale."
  ],
  "x.coffee.shortBy": [
    "ខ្វះ {khr}",
    "Short by {khr}"
  ],
  "x.retail.barcode": [
    "បាកូដ",
    "Barcode"
  ],
  "x.retail.price": [
    "តម្លៃ",
    "Price"
  ],
  "x.retail.approved": [
    "PIN បានអនុម័តរួច",
    "PIN approved"
  ],
  "x.retail.waiting": [
    "រង់ចាំការអនុម័ត៖ {action}",
    "Waiting for approval: {action}"
  ],
  "x.retail.actDiscount": [
    "បញ្ចុះ {n}%",
    "{n}% discount"
  ],
  "x.retail.actVoid": [
    "លុបមុខទំនិញ",
    "void line"
  ],
  "x.retail.addAria": [
    "ដាក់ {name} ចូលបញ្ជីលក់",
    "Add {name} to the sale"
  ],
  "x.retail.lastSync": [
    "សមកាលកម្មចុងក្រោយ៖ {n} បង្កាន់ដៃ · {usd}",
    "Last sync: {n} receipts · {usd}"
  ],
  "x.retail.pinFailTotal": [
    "PIN ខុស {n} ដង",
    "{n} wrong PIN attempts"
  ],
  "x.loan.counts": [
    "បង់ទាន់ពេល {a} · យឺតយ៉ាវ {b}",
    "On time {a} · overdue {b}"
  ],
  "x.loan.slip": [
    "ប័ណ្ណបញ្ចាំ",
    "Pawn slip"
  ],
  "x.loan.scroll": [
    "តារាងបង់ប្រាក់ អាចរំកិលបាន",
    "Repayment schedule, scrollable"
  ],
  "x.loan.already": [
    "សំបុត្រនេះយឺតរួចហើយ ចំនួនមិនរាប់ជាន់ទេ។",
    "This ticket is already overdue, so the count does not double."
  ],
  "x.loan.rateVal": [
    "{n}% ក្នុងមួយខែ",
    "{n}% per month"
  ],
  "x.loan.yearsBorrower": [
    "អ្នកខ្ចី",
    "Borrower"
  ],
  "x.loan.borrowerVal": [
    "បង សុខា",
    "Sokha"
  ],
  "x.sim.status": [
    "ស្ថានភាពម៉ាស៊ីន",
    "Simulator status"
  ],
  "x.sol.kicker": [
    "ឯកសារ 03 · ម៉ាទ្រីសច្បាប់",
    "File 03 · rule matrix"
  ],
  "x.sol.matrix": [
    "ម៉ាទ្រីសច្បាប់ ច្រើនសាខា លក់ដុំ និងបញ្ចាំ",
    "Multi-branch wholesale & pawn rule matrix"
  ],
  "x.sol.matrixHint": [
    "ច្បាប់ទាំង 4 ត្រូវផ្ទៀងផ្ទាត់បានភ្លាមៗ។ ចុច «សាកល្បង» ហើយមើលលទ្ធផលជាមួយកំណត់ត្រាសវនកម្ម។",
    "Each of the four rules can be checked on the spot. Press Try and watch the result land in the audit log."
  ],
  "x.sol.close.try": [
    "រាប់ថតរួច ហើយបិទវេន",
    "Count and close the shift"
  ],
  "x.sol.close.input": [
    "ចំនួនរាប់ជាដុល្លារ",
    "Counted cash (USD)"
  ],
  "x.sol.close.result": [
    "ភាពខុសគ្នា {v} ត្រូវបានកត់ត្រា ចំនួនប្រព័ន្ធនៅតែលាក់។",
    "A gap of {v} is logged. The system total stayed hidden."
  ],
  "x.sol.close.match": [
    "ចំនួនរាប់ត្រូវនឹងប្រព័ន្ធ ហើយត្រូវបានកត់ត្រា។",
    "The count matches the system and is logged."
  ],
  "x.sol.close.bad": [
    "សូមបញ្ចូលចំនួនរាប់ជាលេខ",
    "Enter the counted amount as a number"
  ],
  "x.sol.log.title": [
    "កំណត់ត្រាសវនកម្ម",
    "Audit log"
  ],
  "x.sol.log.empty": [
    "មិនទាន់មានការផ្ទៀងផ្ទាត់ ចុច «សាកល្បង» នៅក្នុងម៉ាទ្រីស។",
    "No checks yet. Press Try inside the matrix."
  ],
  "x.sol.log.entry": [
    "កំណត់ត្រា",
    "Entry"
  ],
  "x.sol.stock.title": [
    "ស្តុកឃ្លាំង និងសាខា",
    "Warehouse and branch stock"
  ],
  "x.sol.stock.item": [
    "ទំនិញ",
    "Item"
  ],
  "x.sol.stock.wh": [
    "ឃ្លាំងធំ",
    "Main warehouse"
  ],
  "x.sol.stock.ttp": [
    "ទួលទំពូង",
    "Toul Tom Poung"
  ],
  "x.sol.stock.bkk": [
    "បឹងកេងកង",
    "Boeung Keng Kang"
  ],
  "x.sol.stock.tk": [
    "ទួលគោក",
    "Toul Kork"
  ],
  "x.sol.stock.water": [
    "ទឹកបរិសុទ្ធមួយកេស",
    "Mineral water case"
  ],
  "x.sol.stock.approve": [
    "អនុម័តការផ្ទេរ",
    "Approve the transfer"
  ],
  "x.sol.stock.applied": [
    "បានអនុម័តការផ្ទេរ 20 ឯកតា ស្តុកទួលទំពូងឥឡូវ {n}។",
    "Transfer of 20 units approved. Toul Tom Poung now holds {n}."
  ],
  "x.sol.stock.short": [
    "ឃ្លាំងមានតិចជាង 20 ឯកតា",
    "The warehouse holds fewer than 20 units"
  ],
  "x.sol.stock.pending": [
    "ការផ្ទេរដែលកំពុងរង់ចាំ៖ 20 ឯកតា",
    "Pending transfer: 20 units"
  ],
  "x.sol.stock.reset": [
    "កំណត់ស្តុកឡើងវិញ",
    "Reset stock"
  ],
  "x.sol.rowAria": [
    "ច្បាប់ {n}",
    "Rule {n}"
  ],
  "x.sol.chartBTitle": [
    "ការបាត់បង់មុន និងក្រោយច្បាប់ PIN",
    "Leakage before and after the PIN rules"
  ],
  "x.roll.kicker": [
    "ឯកសារ 04 · ការដាក់ឱ្យប្រើតាមមាត់ទ្វារ",
    "File 04 · gated rollout"
  ],
  "x.roll.gatesTitle": [
    "សៀវភៅបញ្ជីមាត់ទ្វារ 4 តាមកិច្ចសន្យា",
    "Contracted 4-gate onboarding ledger"
  ],
  "x.roll.contract": [
    "តាមកិច្ចសន្យា មាត់ទ្វារនីមួយៗមានលក្ខខណ្ឌចេញជាលាយលក្ខណ៍អក្សរ មុនពេលមាត់ទ្វារបន្ទាប់ត្រូវបានបើក។",
    "By contract, each gate has a written exit test before the next gate opens."
  ],
  "x.roll.exit": [
    "លក្ខខណ្ឌចេញ",
    "Exit test"
  ],
  "x.roll.exit.day1": [
    "ច្បាប់ទាំងអស់ត្រូវបានសរសេរចុះ ហើយម្ចាស់ហាងបានអានឡើងវិញ។",
    "Every rule is written down and read back by the owner."
  ],
  "x.roll.exit.day4": [
    "ទំនិញ អតិថិជន និងសំបុត្របញ្ចាំចាស់ ត្រូវនឹងសៀវភៅដើមរបស់អ្នក។",
    "Items, customers and old pawn tickets match your original books."
  ],
  "x.roll.exit.day8": [
    "បុគ្គលិកម្នាក់ៗលក់ជាក់ស្តែងដោយគ្មានជំនួយ ហើយ PIN ត្រូវបានកំណត់។",
    "Each staff member rings a real sale unaided and the PINs are set."
  ],
  "x.roll.exit.live": [
    "វិស្វករនៅក្បែរអ្នក ហើយការបិទវេនដំបូងត្រូវនឹងប្រព័ន្ធ។",
    "An engineer is beside you and the first shift close balances."
  ],
  "x.roll.sign": [
    "ចុះហត្ថលេខាមាត់ទ្វារ",
    "Sign off this gate"
  ],
  "x.roll.signed": [
    "បានចុះហត្ថលេខា",
    "Signed"
  ],
  "x.roll.unsign": [
    "ដកហត្ថលេខា",
    "Withdraw sign-off"
  ],
  "x.roll.progress": [
    "{n} / 4 មាត់ទ្វារបានចុះហត្ថលេខា",
    "{n} / 4 gates signed"
  ],
  "x.roll.order": [
    "សូមចុះហត្ថលេខាមាត់ទ្វារមុនសិន",
    "Sign the earlier gate first"
  ],
  "x.roll.complete": [
    "មាត់ទ្វារទាំង 4 បានចុះហត្ថលេខា ហាងរបស់អ្នកដំណើរការជាផ្លូវការ។",
    "All 4 gates are signed. Your shop is live."
  ],
  "x.roll.failTitle": [
    "សវនកម្មការលក់បន្តពេលអ៊ីនធឺណិតដាច់",
    "Offline failover audit"
  ],
  "x.roll.check1": [
    "Wi-Fi ត្រូវបានផ្តាច់",
    "Wi-Fi cut"
  ],
  "x.roll.check2": [
    "ការលក់ចូលជួរ",
    "Sale queued"
  ],
  "x.roll.check3": [
    "ជួរត្រូវបានផ្ញើ",
    "Queue synced"
  ],
  "x.roll.pass": [
    "ជាប់",
    "Pass"
  ],
  "x.roll.wait": [
    "រង់ចាំ",
    "Pending"
  ],
  "x.roll.ring": [
    "លក់សាកល្បង 1 ដង (ទឹកបរិសុទ្ធ)",
    "Ring 1 test sale (mineral water)"
  ],
  "x.roll.ringOut": [
    "ទឹកបរិសុទ្ធអស់ស្តុកក្នុងការសាកល្បង សូមកំណត់ទិន្នន័យសាកល្បងឡើងវិញនៅទំព័របង្ហាញផ្ទាល់។",
    "The demo water stock is used up. Reset demo data on the Live Demos page."
  ],
  "x.roll.ringed": [
    "បានលក់សាកល្បង បង្កាន់ដៃ {id}",
    "Test sale rung, receipt {id}"
  ],
  "x.roll.hw.item": [
    "ឧបករណ៍",
    "Device"
  ],
  "x.roll.hw.iface": [
    "ច្រកភ្ជាប់",
    "Interface"
  ],
  "x.roll.hw.role": [
    "តួនាទីនៅបញ្ជរ",
    "Role at the counter"
  ],
  "x.roll.hw.printer": [
    "បោះពុម្ពបង្កាន់ដៃពីរភាសា",
    "Prints the bilingual receipt"
  ],
  "x.roll.hw.scanner": [
    "ស្កេនបាកូដ ហើយដកស្តុកភ្លាម",
    "Scans a barcode and deducts stock"
  ],
  "x.roll.hw.khqr": [
    "បង្ហាញ QR ដែលចាក់សោចំនួនទឹកប្រាក់",
    "Shows a QR with the amount locked"
  ],
  "x.roll.hw.touch": [
    "ទទួលការចុចរបស់អ្នកគិតលុយ",
    "Takes the cashier's taps"
  ],
  "x.roll.hw.drawer": [
    "បើកដោយប្រព័ន្ធពេលមានការលក់",
    "Opens on the sale event"
  ],
  "x.roll.ctaTitle": [
    "កក់ថ្ងៃទី 1 របស់ហាងអ្នក",
    "Book Day 1 for your shop"
  ],
  "x.con.kicker": [
    "ឯកសារ 05 · ទំនាក់ទំនង",
    "File 05 · contact"
  ],
  "x.con.practiceTitle": [
    "ការងារវិស្វកម្មនៅទួលទំពូង",
    "Engineering practice in Toul Tom Poung"
  ],
  "x.con.p1": [
    "ធ្វើការនៅបញ្ជរពិតរបស់អ្នកជាមុន មុនសរសេរកូដ។",
    "We work at your real counter before we write code."
  ],
  "x.con.p2": [
    "វិស្វករដែលមានឈ្មោះម្នាក់ជាអ្នកឆ្លើយតប។",
    "One named engineer answers you."
  ],
  "x.con.p3": [
    "ច្បាប់ និងទិន្នន័យជារបស់អ្នក។",
    "The rules and the data are yours."
  ],
  "x.con.guaranteeTitle": [
    "ការធានាកម្មសិទ្ធិ",
    "Ownership guarantee"
  ],
  "x.con.g1": [
    "នាំទិន្នន័យចេញបានគ្រប់ពេល ជាឯកសារដែលបើកបាន។",
    "Export your data at any time, in a file you can open."
  ],
  "x.con.g2": [
    "គ្មានកិច្ចសន្យាដែលចងអ្នកទុក។",
    "No contract that holds you hostage."
  ],
  "x.con.chips": [
    "ជ្រើសប្រភេទអាជីវកម្មរហ័ស",
    "Quick pick a business type"
  ],
  "x.con.formKicker": [
    "ឯកសារពិភាក្សាដែលមានលេខរៀង",
    "Serialized consultation dossier"
  ],
  "x.con.ref": [
    "លេខយោងឯកសារ",
    "Dossier reference"
  ],
  "x.con.link": [
    "តំណ Telegram សរសេរស្រាប់",
    "Prefilled Telegram link"
  ],
  "x.con.sent": [
    "បានបើក Telegram ជាមួយឯកសារ {ref}",
    "Telegram opened with dossier {ref}"
  ],
  "x.con.channels": [
    "ឆានែលទំនាក់ទំនង",
    "Contact channels"
  ],
  "x.con.formNote": [
    "វិស្វករឆ្លើយតបក្នុងម៉ោងធ្វើការ។",
    "An engineer replies during working hours."
  ],
  "x.con.pickPrompt": [
    "បានជ្រើសប្រភេទ៖ {b}",
    "Business type set: {b}"
  ]
};

  var I18N = window.BAYON_2X_I18N;
  var ENGINE = window.BAYON_2X_ENGINE;
  if (!I18N || !ENGINE) {
    return;
  }

  var PAGE = document.body.getAttribute('data-page') || 'index';
  var NAV_KEY = { index: 'nav.home', demos: 'nav.demos', solutions: 'nav.solutions', rollout: 'nav.rollout', contact: 'nav.contact' };
  var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------ helpers */

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function lang() {
    return I18N.getLang();
  }

  function tx(key, vars, l) {
    var entry = LOCAL[key];
    if (entry) {
      var s = entry[(l || lang()) === 'en' ? 1 : 0];
      if (vars) {
        s = s.replace(/\{(\w+)\}/g, function (m, k) {
          return vars[k] != null ? vars[k] : m;
        });
      }
      return s;
    }
    return I18N.t(key, vars, l);
  }

  function bi(key, vars) {
    return tx(key, vars, 'km') + ' / ' + tx(key, vars, 'en');
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function pad(n, w) {
    var s = String(n);
    while (s.length < w) s = '0' + s;
    return s;
  }

  function commas(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function usd(n) {
    return I18N.formatUsd(n);
  }

  function usd0(n) {
    return '$' + commas(Math.round(Number(n) || 0));
  }

  function khr(n) {
    return I18N.formatKhrAmount(n);
  }

  function round2(n) {
    return Math.round((Number(n) + 1e-9) * 100) / 100;
  }

  function rate() {
    return ENGINE.getRate();
  }

  function readJson(key, fallback) {
    try {
      var raw = window.sessionStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      window.sessionStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* storage may be blocked */
    }
  }

  function setStatus(el, msg, kind) {
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    el.className = 'status' + (kind === 'err' ? ' status-err' : kind === 'warn' ? ' status-warn' : '');
  }

  function setPressed(container, attr, value) {
    $$('button', container).forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute(attr) === String(value)));
    });
  }

  function syncInput(input, value) {
    if (input && document.activeElement !== input) {
      input.value = value === 0 || value == null ? '' : String(value);
    }
  }

  function applyLocal(root) {
    var scope = root || document;
    $$('[data-t]', scope).forEach(function (el) {
      var vars;
      try {
        vars = el.getAttribute('data-t-vars') ? JSON.parse(el.getAttribute('data-t-vars')) : undefined;
      } catch (e) {
        vars = undefined;
      }
      el.textContent = tx(el.getAttribute('data-t'), vars);
    });
    $$('[data-t-aria]', scope).forEach(function (el) {
      var vars;
      try {
        vars = el.getAttribute('data-t-vars') ? JSON.parse(el.getAttribute('data-t-vars')) : undefined;
      } catch (e) {
        vars = undefined;
      }
      el.setAttribute('aria-label', tx(el.getAttribute('data-t-aria'), vars));
    });
    $$('[data-t-placeholder]', scope).forEach(function (el) {
      el.setAttribute('placeholder', tx(el.getAttribute('data-t-placeholder')));
    });
  }

  function name(item) {
    return lang() === 'en' ? item.nameEn : item.nameKm;
  }

  /* ------------------------------------------------------------------ header, counter, rules */

  function initHeader() {
    var btn = $('[data-menu-btn]');
    var nav = $('#site-nav');
    function setMenu(open) {
      if (!btn || !nav) return;
      nav.setAttribute('data-open', String(open));
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', tx(open ? 'nav.menuClose' : 'nav.menuOpen'));
    }
    if (btn && nav) {
      btn.addEventListener('click', function () {
        setMenu(btn.getAttribute('aria-expanded') !== 'true');
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
          setMenu(false);
          btn.focus();
        }
      });
      window.addEventListener('resize', function () {
        if (window.innerWidth >= 1024) setMenu(false);
      });
    }

    var sections = $$('[data-section]');
    var counter = $('[data-sec-counter]');
    var ticking = false;

    function updateCounter() {
      ticking = false;
      if (!counter || !sections.length) return;
      var header = $('.site-header');
      var line = (header ? header.offsetHeight : 56) + window.innerHeight * 0.3;
      var idx = 0;
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top <= line) idx = i;
      }
      var doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) idx = sections.length - 1;
      var text = pad(idx + 1, 2) + ' / ' + pad(sections.length, 2);
      if (counter.textContent !== text) counter.textContent = text;
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateCounter);
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    updateCounter();

    var rules = $$('.rule');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.querySelector('.rule').classList.add('is-in');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0, rootMargin: '0px 0px -12% 0px' }
      );
      rules.forEach(function (rule) {
        io.observe(rule.parentElement);
      });
    } else {
      rules.forEach(function (rule) {
        rule.classList.add('is-in');
      });
    }

    return { setMenu: setMenu, btn: btn };
  }

  /* ------------------------------------------------------------------ SVG chart plumbing */

  function niceMax(v, n) {
    if (!(v > 0)) return n;
    var raw = v / n;
    var mag = Math.pow(10, Math.floor(Math.log10(raw)));
    var c = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
    for (var i = 0; i < c.length; i++) {
      if (c[i] * mag >= raw) return c[i] * mag * n;
    }
    return 10 * mag * n;
  }

  function fmtAxis(v) {
    if (v >= 1000) {
      var k = v / 1000;
      return '$' + (Math.round(k * 10) / 10) + 'k';
    }
    return '$' + Math.round(v);
  }

  function wrapWidth(wrap) {
    return Math.max(300, Math.floor(wrap.clientWidth) || 640);
  }

  function mountChart(wrap, svgMarkup, items, kind) {
    var old = $('svg', wrap);
    if (old) old.parentNode.removeChild(old);
    var callout = $('.callout', wrap);
    callout.insertAdjacentHTML('beforebegin', svgMarkup);
    wrap.__items = items;
    wrap.__kind = kind;
    callout.classList.remove('on');
    var ro = $('[data-readout="' + wrap.getAttribute('data-chart') + '"]');
    if (!wrap.__fresh) {
      wrap.__fresh = true;
      if (!REDUCED) {
        wrap.classList.add('chart-fresh');
        window.setTimeout(function () {
          wrap.classList.remove('chart-fresh');
        }, 800);
      }
    }
    if (ro && ro.getAttribute('data-has') === '1') {
      ro.removeAttribute('data-has');
    }
  }

  function activateItem(wrap, node) {
    var items = wrap.__items || [];
    var i = Number(node.getAttribute('data-i'));
    var item = items[i];
    if (!item) return;
    $$('.is-active', wrap).forEach(function (n) {
      n.classList.remove('is-active');
    });
    node.classList.add('is-active');
    var callout = $('.callout', wrap);
    callout.innerHTML = item.callout;
    callout.classList.add('on');
    var w = wrap.getBoundingClientRect();
    var r = node.getBoundingClientRect();
    var cw = callout.offsetWidth;
    var ch = callout.offsetHeight;
    var x = r.left - w.left + r.width / 2 - cw / 2;
    x = Math.max(0, Math.min(x, w.width - cw));
    var y = wrap.__kind === 'col' ? 24 : r.top - w.top - ch - 4;
    callout.style.left = x + 'px';
    callout.style.top = Math.max(0, y) + 'px';
    var ro = $('[data-readout="' + wrap.getAttribute('data-chart') + '"]');
    if (ro) ro.textContent = tx('x.chart.readout') + ': ' + item.readout;
  }

  function deactivate(wrap) {
    $$('.is-active', wrap).forEach(function (n) {
      n.classList.remove('is-active');
    });
    $('.callout', wrap).classList.remove('on');
  }

  function bindChartEvents(wrap) {
    if (wrap.__bound) return;
    wrap.__bound = true;
    wrap.addEventListener('pointerover', function (e) {
      if (e.pointerType === 'touch') return;
      var node = e.target.closest ? e.target.closest('[data-i]') : null;
      if (node && wrap.contains(node)) activateItem(wrap, node);
    });
    wrap.addEventListener('pointerleave', function (e) {
      if (e.pointerType === 'touch') return;
      if (!wrap.contains(document.activeElement)) deactivate(wrap);
    });
    wrap.addEventListener('focusin', function (e) {
      var node = e.target.closest ? e.target.closest('[data-i]') : null;
      if (node) activateItem(wrap, node);
    });
    wrap.addEventListener('focusout', function () {
      window.setTimeout(function () {
        if (!wrap.contains(document.activeElement)) deactivate(wrap);
      }, 0);
    });
    wrap.addEventListener('click', function (e) {
      var node = e.target.closest ? e.target.closest('[data-i]') : null;
      if (node) activateItem(wrap, node);
    });
  }

  /* Chart A: stepped cumulative line over sharp stacked hourly bars */
  function renderChartA(wrap) {
    var d = ENGINE.getChartAData();
    var W = wrapWidth(wrap);
    var narrow = W < 520;
    var H = narrow ? 290 : 330;
    var m = { l: narrow ? 42 : 54, r: narrow ? 44 : 56, t: 30, b: 40 };
    var pw = W - m.l - m.r;
    var ph = H - m.t - m.b;
    var n = d.points.length;
    var band = pw / n;
    var bw = Math.max(10, band * (narrow ? 0.62 : 0.56));
    var maxY = niceMax(d.maxUsd, 4);
    var cumMax = niceMax(d.totalUsd, 4);
    var yB = function (v) {
      return m.t + ph - (v / maxY) * ph;
    };
    var yC = function (v) {
      return m.t + ph - (v / cumMax) * ph;
    };
    var live = d.liveUsd || 0;
    var s = '';
    var items = [];
    var i;

    for (i = 0; i <= 4; i++) {
      var gy = m.t + ph - (i * ph) / 4;
      s += '<line class="c-grid" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + gy + '" y2="' + gy + '"/>';
      s += '<text class="c-t" x="' + (m.l - 6) + '" y="' + (gy + 4) + '" text-anchor="end">' + fmtAxis((maxY * i) / 4) + '</text>';
      s += '<text class="c-t" x="' + (W - m.r + 6) + '" y="' + (gy + 4) + '">' + fmtAxis((cumMax * i) / 4) + '</text>';
    }
    s += '<text class="c-t c-t-strong" x="0" y="12">' + esc(tx('charts.a.axisUsd')) + '</text>';
    s += '<text class="c-t c-t-strong" x="' + W + '" y="12" text-anchor="end">' + esc(tx('x.chartA.cumShort')) + ' (USD)</text>';

    var cum = 0;
    var path = '';
    var dots = '';
    for (i = 0; i < n; i++) {
      var p = d.points[i];
      var x0 = m.l + i * band;
      var cx = x0 + band / 2;
      var liveSeg = p.isRush ? Math.min(p.usd, live) : 0;
      var baseSeg = Math.max(0, p.usd - liveSeg);
      cum += p.usd;
      var yBase = yB(baseSeg);
      var yTop = yB(baseSeg + liveSeg);
      var ordersTxt = tx('charts.a.orders', { n: p.orders });
      var label = tx('charts.a.aria', { hour: p.hour, usd: usd(p.usd), khr: khr(p.khr), orders: ordersTxt });
      var callout =
        '<b>' + esc(p.hour) + '</b>' + (p.isPeak ? ' ▲ ' + esc(tx('charts.a.peak')) : '') +
        '<br>' + esc(usd(p.usd)) + ' · ' + esc(khr(p.khr)) +
        '<br>' + esc(ordersTxt) +
        '<br>Σ ' + esc(usd(cum)) +
        (liveSeg > 0 ? '<br>+ ' + esc(usd(liveSeg)) + ' ' + esc(tx('x.chartA.live')) : '');
      items.push({
        callout: callout,
        readout: p.hour + ' · ' + usd(p.usd) + ' · ' + khr(p.khr) + ' · ' + ordersTxt + ' · Σ ' + usd(cum)
      });
      s += '<g class="c-col" data-i="' + i + '" tabindex="0" role="img" aria-label="' + esc(label + ' · Σ ' + usd(cum)) + '">';
      s += '<rect class="c-bg" x="' + x0 + '" y="' + m.t + '" width="' + band + '" height="' + (H - m.t - 2) + '"/>';
      s += '<rect class="c-base c-rise" x="' + (cx - bw / 2) + '" y="' + yBase + '" width="' + bw + '" height="' + Math.max(0, m.t + ph - yBase) + '"/>';
      if (liveSeg > 0) {
        s += '<rect class="c-liveb c-rise" x="' + (cx - bw / 2) + '" y="' + yTop + '" width="' + bw + '" height="' + Math.max(0, yBase - yTop) + '"/>';
      }
      if (!narrow) {
        s += '<text class="c-t' + (p.isPeak ? ' c-t-strong' : '') + '" x="' + cx + '" y="' + (yTop - 5) + '" text-anchor="middle">' + (p.isPeak ? '▲ ' : '') + usd0(p.usd) + '</text>';
      }
      s += '<text class="c-t" x="' + cx + '" y="' + (H - m.b + 18) + '" text-anchor="middle">' + esc(narrow ? p.hour.slice(0, 2) : p.hour) + '</text>';
      s += '</g>';

      var yc = yC(cum);
      if (i === 0) path += 'M' + x0 + ' ' + yc + ' H' + (x0 + band);
      else path += ' V' + yc + ' H' + (x0 + band);
      dots += '<rect class="c-dot" x="' + (cx - 3.5) + '" y="' + (yc - 3.5) + '" width="7" height="7"/>';
    }
    s += '<line class="c-axis" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + (m.t + ph) + '" y2="' + (m.t + ph) + '"/>';
    s += '<g pointer-events="none"><path class="c-line" d="' + path + '"/>' + dots + '</g>';

    mountChart(wrap, '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="presentation" focusable="false">' + s + '</svg>', items, 'col');
  }

  /* Chart B: paired before/after bars per leakage category */
  function renderChartB(wrap) {
    var d = ENGINE.getChartBData();
    var W = wrapWidth(wrap);
    var narrow = W < 520;
    var rowH = narrow ? 76 : 70;
    var padR = 70;
    var H = d.categories.length * rowH + 40;
    var plotW = W - 12 - padR;
    var s = '';
    var items = [];
    d.categories.forEach(function (c, i) {
      var y0 = i * rowH;
      var wb = Math.max(2, (c.beforeUsd / d.maxUsd) * plotW);
      var wa = Math.max(2, (c.afterUsd / d.maxUsd) * plotW);
      var label = tx('charts.b.' + c.key);
      var saved = c.savedUsd;
      var aria = tx('x.chartB.row', { label: label, before: usd0(c.beforeUsd), after: usd0(c.afterUsd), saved: usd0(saved) });
      items.push({
        callout: '<b>' + esc(label) + '</b><br>' + esc(tx('charts.b.before')) + ': ' + esc(usd0(c.beforeUsd)) + ' · ' + esc(khr(c.beforeKhr)) + '<br>' + esc(tx('charts.b.after')) + ': ' + esc(usd0(c.afterUsd)) + ' · ' + esc(khr(c.afterKhr)) + '<br>' + esc(tx('x.chartB.saved')) + ': ' + esc(usd0(saved)),
        readout: aria
      });
      s += '<g class="c-row" data-i="' + i + '" tabindex="0" role="img" aria-label="' + esc(aria) + '">';
      s += '<rect class="c-bg" x="0" y="' + y0 + '" width="' + W + '" height="' + (rowH - 6) + '"/>';
      s += '<text class="c-t c-t-strong" x="8" y="' + (y0 + 17) + '">' + esc(label) + '</text>';
      s += '<rect class="c-before c-run" x="8" y="' + (y0 + 24) + '" width="' + wb + '" height="16"/>';
      s += '<text class="c-t" x="' + (8 + wb + 6) + '" y="' + (y0 + 36) + '">' + usd0(c.beforeUsd) + '</text>';
      s += '<rect class="c-after c-run" x="8" y="' + (y0 + 44) + '" width="' + wa + '" height="16"/>';
      s += '<text class="c-t" x="' + (8 + wa + 6) + '" y="' + (y0 + 56) + '">' + usd0(c.afterUsd) + '</text>';
      s += '</g>';
    });
    var yt = d.categories.length * rowH + 14;
    s += '<line class="c-axis" x1="0" x2="' + W + '" y1="' + (yt - 10) + '" y2="' + (yt - 10) + '"/>';
    s += '<text class="c-t c-t-strong" x="8" y="' + (yt + 8) + '">' + esc(tx('x.chartB.total')) + ': ' + usd0(d.totalBeforeUsd) + ' → ' + usd0(d.totalAfterUsd) + ' (−' + d.reductionPct + '%)</text>';
    mountChart(wrap, '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="presentation" focusable="false">' + s + '</svg>', items, 'row');
  }

  /* Chart C: loan on-time vs overdue stacked bar and per-item stock bars */
  function renderChartC(wrap) {
    var c = ENGINE.getChartCData();
    var st = ENGINE.getState();
    var W = wrapWidth(wrap);
    var skus = st.retail.skus;
    var rowH = 40;
    var top2 = 100;
    var H = top2 + skus.length * rowH + 8;
    var bw = W - 16;
    var s = '';
    var items = [];
    var total = Math.max(1, c.loan.total);
    var wOn = (c.loan.onTime / total) * bw;
    var wOff = (c.loan.overdue / total) * bw;
    var loanAria = tx('charts.c.aria', { onTime: c.loan.onTime, overdue: c.loan.overdue, low: c.stock.lowCount });
    items.push({
      callout: '<b>' + esc(tx('x.chartC.loanAxis')) + '</b><br>' + esc(tx('charts.c.onTime')) + ': ' + c.loan.onTime + '<br>' + esc(tx('charts.c.overdue')) + ': ' + c.loan.overdue + ' (' + c.loan.overduePct + '%)',
      readout: loanAria
    });
    s += '<g class="c-row" data-i="0" tabindex="0" role="img" aria-label="' + esc(loanAria) + '">';
    s += '<rect class="c-bg" x="0" y="0" width="' + W + '" height="84"/>';
    s += '<text class="c-t c-t-strong" x="8" y="18">' + esc(tx('x.chartC.loanAxis')) + '</text>';
    s += '<rect class="c-on c-run" x="8" y="30" width="' + wOn + '" height="30"/>';
    s += '<rect class="c-off c-run" x="' + (8 + wOn) + '" y="30" width="' + wOff + '" height="30"/>';
    s += '<text class="c-t c-bar-txt" x="' + (8 + wOn / 2) + '" y="49" text-anchor="middle">' + c.loan.onTime + '</text>';
    s += '<text class="c-t c-bar-txt c-bar-txt-off" x="' + (8 + wOn + wOff / 2) + '" y="49" text-anchor="middle">' + c.loan.overdue + '</text>';
    s += '<text class="c-t" x="8" y="76">' + esc(tx('charts.c.loans', { n: c.loan.total })) + ' · ' + c.loan.overduePct + '%</text>';
    s += '</g>';

    s += '<text class="c-t c-t-strong" x="8" y="' + (top2 - 14) + '">' + esc(tx('x.chartC.stockAxis')) + '</text>';
    var maxStock = 16;
    skus.forEach(function (k) {
      if (k.stock > maxStock) maxStock = k.stock;
    });
    var plotW = bw - 40;
    var x5 = 8 + (c.stock.threshold / maxStock) * plotW;
    skus.forEach(function (k, idx) {
      var y0 = top2 + idx * rowH;
      var low = k.stock <= c.stock.threshold;
      var w = Math.max(2, (k.stock / maxStock) * plotW);
      var nm = name(k);
      var aria = tx('x.chartC.stockRow', { name: nm, n: k.stock }) + (low ? ' · ' + tx('x.chartC.low') : '');
      items.push({
        callout: '<b>' + esc(nm) + '</b><br>' + esc(tx('demos.retail.stock', { n: k.stock })) + (low ? '<br>' + esc(tx('x.chartC.low')) + ' (≤ ' + c.stock.threshold + ')' : ''),
        readout: aria
      });
      s += '<g class="c-row" data-i="' + (idx + 1) + '" tabindex="0" role="img" aria-label="' + esc(aria) + '">';
      s += '<rect class="c-bg" x="0" y="' + y0 + '" width="' + W + '" height="' + (rowH - 4) + '"/>';
      s += '<text class="c-t" x="8" y="' + (y0 + 14) + '">' + esc(nm) + '</text>';
      s += '<rect class="' + (low ? 'c-liveb' : 'c-base') + ' c-run" x="8" y="' + (y0 + 19) + '" width="' + w + '" height="13"/>';
      s += '<text class="c-t c-t-strong" x="' + (8 + w + 6) + '" y="' + (y0 + 30) + '">' + k.stock + '</text>';
      s += '</g>';
    });
    s += '<g pointer-events="none"><line class="c-thresh" x1="' + x5 + '" x2="' + x5 + '" y1="' + (top2 - 8) + '" y2="' + (H - 4) + '"/></g>';
    mountChart(wrap, '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="presentation" focusable="false">' + s + '</svg>', items, 'row');
  }

  var CHARTS = { a: renderChartA, b: renderChartB, c: renderChartC };

  function renderCharts() {
    $$('[data-chart]').forEach(function (wrap) {
      var fn = CHARTS[wrap.getAttribute('data-chart')];
      if (!fn) return;
      bindChartEvents(wrap);
      wrap.__w = wrapWidth(wrap);
      fn(wrap);
    });
  }

  function watchChartSize() {
    if (!('ResizeObserver' in window)) return;
    var ro = new ResizeObserver(function (entries) {
      entries.forEach(function (entry) {
        var wrap = entry.target;
        var w = wrapWidth(wrap);
        if (wrap.__w === w) return;
        wrap.__w = w;
        var fn = CHARTS[wrap.getAttribute('data-chart')];
        if (fn) fn(wrap);
      });
    });
    $$('[data-chart]').forEach(function (wrap) {
      ro.observe(wrap);
    });
  }

  function updateKpis() {
    var els = $$('[data-kpi]');
    if (!els.length) return;
    var a = ENGINE.getChartAData();
    var b = ENGINE.getChartBData();
    var map = {
      revenue: usd(a.totalUsd),
      orders: String(a.totalOrders),
      peak: a.peakHour,
      live: a.liveOrders + ' · ' + usd(a.liveUsd),
      saved: usd0(b.savedUsd),
      reduction: b.reductionPct + '%',
      blocked: String(b.blocked.total),
      approvals: String(b.blocked.approvals)
    };
    els.forEach(function (el) {
      var key = el.getAttribute('data-kpi').replace(/\d$/, '');
      if (map[key] != null) el.textContent = map[key];
    });
    $$('[data-kpi-text="blockedLine"]').forEach(function (el) {
      el.textContent = tx('solutions.chartB.blocked', { n: b.blocked.total }) + ' · ' + tx('x.retail.pinFailTotal', { n: b.blocked.pinFailures });
    });
  }

  /* ------------------------------------------------------------------ 80mm receipt */

  function renderReceipt(el, r) {
    if (!el) return;
    if (!r) {
      el.innerHTML = '<p class="r-c m-0">' + esc(tx('receipt.empty')) + '</p>';
      return;
    }
    var h = [];
    var rt = commas(r.rate);
    var when = new Date(r.createdAt);
    var dateTxt = pad(when.getDate(), 2) + '/' + pad(when.getMonth() + 1, 2) + '/' + when.getFullYear() + ' ' + (r.timeLabel || '');
    h.push('<p class="r-c r-b m-0">' + esc(tx('receipt.shop', null, 'km')) + '<br>' + esc(tx('receipt.shop', null, 'en')) + '</p>');
    h.push('<p class="r-c m-0">' + esc(tx('receipt.address', null, 'km')) + '<br>' + esc(tx('receipt.address', null, 'en')) + '</p>');
    h.push('<div class="r-sep"></div>');
    h.push('<div class="r-row"><span>' + esc(bi('receipt.order')) + '</span><span>' + esc(r.id) + '</span></div>');
    h.push('<div class="r-row"><span>' + esc(bi('receipt.date')) + '</span><span>' + esc(dateTxt) + '</span></div>');
    h.push('<div class="r-sep"></div>');
    r.lines.forEach(function (l) {
      h.push('<div class="r-b">' + esc(l.nameKm) + '</div><div class="r-b">' + esc(l.nameEn) + '</div>');
      h.push('<div class="r-row r-sub"><span>' + l.qty + ' × ' + usd(l.unitUsd) + '</span><span>' + usd(l.lineUsd) + '</span></div>');
      if (l.size) {
        var v = { size: l.size, ice: l.ice || '-', sugar: l.sugar || '-' };
        h.push('<div class="r-sub">' + esc(tx('x.coffee.lineMods', v, 'km')) + '</div><div class="r-sub">' + esc(tx('x.coffee.lineMods', v, 'en')) + '</div>');
      }
    });
    h.push('<div class="r-sep"></div>');
    h.push('<div class="r-row"><span>' + esc(bi('receipt.subtotal')) + '</span><span>' + usd(r.subtotalUsd) + '</span></div>');
    if (r.discountPct > 0) {
      h.push('<div class="r-row"><span>' + esc(bi('receipt.discount')) + ' ' + r.discountPct + '%</span><span>-' + usd(r.discountUsd) + '</span></div>');
    }
    h.push('<div class="r-row r-b"><span>' + esc(bi('receipt.total')) + '</span><span>' + usd(r.totalUsd) + '</span></div>');
    h.push('<div class="r-row r-b"><span>' + esc(bi('receipt.totalKhr')) + '</span><span>' + khr(r.totalKhr) + '</span></div>');
    var rnd = Math.round(r.roundingKhr || 0);
    h.push('<div class="r-row r-sub"><span>' + esc(bi('receipt.rounding')) + '</span><span>' + (rnd >= 0 ? '+' : '-') + Math.abs(rnd) + ' ៛</span></div>');
    h.push('<div class="r-sep"></div>');
    h.push('<div class="r-row"><span>' + esc(bi('receipt.payment')) + '</span><span>' + esc(r.paymentMethod === 'khqr' ? 'Bakong KHQR' : tx('receipt.cash', null, 'km') + ' / ' + tx('receipt.cash', null, 'en')) + '</span></div>');
    if (r.paymentMethod === 'cash') {
      var tender = usd(r.tenderUsd) + (r.tenderKhr ? ' + ' + khr(r.tenderKhr) : '');
      h.push('<div class="r-row"><span>' + esc(bi('receipt.tendered')) + '</span><span>' + esc(tender) + '</span></div>');
      h.push('<div class="r-row"><span>' + esc(bi('receipt.change')) + '</span><span>' + khr(r.changeKhr) + '</span></div>');
    }
    if (r.khqrRef) {
      h.push('<div class="r-row"><span>' + esc(bi('khqr.ref')) + '</span><span>' + esc(r.khqrRef) + '</span></div>');
    }
    if (r.status === 'queued') {
      h.push('<p class="r-c r-b m-0">' + esc(bi('receipt.queued')) + '</p>');
    }
    h.push('<div class="r-sep"></div>');
    h.push('<p class="r-c m-0">' + esc(tx('receipt.rate', { rate: rt }, 'km')) + '<br>' + esc(tx('receipt.rate', { rate: rt }, 'en')) + '</p>');
    h.push('<p class="r-c r-b m-0 mt-2">' + esc(tx('receipt.thanks', null, 'km')) + '<br>' + esc(tx('receipt.thanks', null, 'en')) + '</p>');
    el.innerHTML = h.join('');
  }

  /* ------------------------------------------------------------------ coffee POS + KHQR */

  function drawQr(svg, seed) {
    var N = 25;
    var x = 2463534242;
    var i;
    for (i = 0; i < seed.length; i++) {
      x = (Math.imul(x ^ seed.charCodeAt(i), 16777619) >>> 0) || 1;
    }
    function rnd() {
      x ^= x << 13;
      x >>>= 0;
      x ^= x >>> 17;
      x ^= x << 5;
      x >>>= 0;
      return x / 4294967296;
    }
    var grid = [];
    var y;
    for (y = 0; y < N; y++) {
      grid.push([]);
      for (var xx = 0; xx < N; xx++) grid[y].push(rnd() > 0.52 ? 1 : 0);
    }
    function finder(ox, oy) {
      for (var yy = -1; yy <= 7; yy++) {
        for (var xi = -1; xi <= 7; xi++) {
          var px = ox + xi;
          var py = oy + yy;
          if (px < 0 || py < 0 || px >= N || py >= N) continue;
          var edge = xi === 0 || xi === 6 || yy === 0 || yy === 6;
          var core = xi >= 2 && xi <= 4 && yy >= 2 && yy <= 4;
          grid[py][px] = xi >= 0 && xi <= 6 && yy >= 0 && yy <= 6 && (edge || core) ? 1 : 0;
        }
      }
    }
    finder(0, 0);
    finder(N - 7, 0);
    finder(0, N - 7);
    var d = '';
    for (y = 0; y < N; y++) {
      for (var xj = 0; xj < N; xj++) {
        if (grid[y][xj]) d += 'M' + xj + ' ' + y + 'h1v1h-1z';
      }
    }
    svg.innerHTML = '<rect width="25" height="25" fill="#FFFFFF"/><path d="' + d + '" fill="#10241B"/>';
  }

  function initCoffee() {
    var root = $('#coffee');
    if (!root) return null;
    var menu = $('#coffee-menu');
    var cart = $('#coffee-cart');
    var statusEl = $('#coffee-status');
    var receiptEl = $('#coffee-receipt');
    var dlg = $('#khqr-dialog');
    var usdIn = $('#tender-usd');
    var khrIn = $('#tender-khr');
    var menuLang = null;

    function say(msg, kind) {
      setStatus(statusEl, msg, kind);
    }

    function buildMenu(items, draft) {
      if (menuLang === lang() && menu.children.length === items.length) return;
      menuLang = lang();
      menu.innerHTML = items
        .map(function (it) {
          return '<button type="button" class="tile inv" data-id="' + it.id + '" data-drink="' + (it.drink ? 1 : 0) + '" data-base="' + it.priceUsd + '" aria-label="' + esc(tx('x.coffee.addAria', { name: name(it), price: usd(it.priceUsd) })) + '">' +
            '<span class="font-medium">' + esc(name(it)) + '</span>' +
            '<span class="tile-en">' + esc(lang() === 'en' ? it.nameKm : it.nameEn) + '</span>' +
            '<span class="tile-price"></span></button>';
        })
        .join('');
    }

    function render() {
      var S = ENGINE.getState();
      var c = S.coffee;
      var t = S.derived.coffee;
      buildMenu(c.items, c.draft);
      $$('.tile', menu).forEach(function (b) {
        var price = Number(b.getAttribute('data-base')) + (b.getAttribute('data-drink') === '1' && c.draft.size === 'L' ? 0.5 : 0);
        $('.tile-price', b).textContent = usd(price);
      });
      setPressed($('#coffee-size'), 'data-val', c.draft.size);
      setPressed($('#coffee-ice'), 'data-val', c.draft.ice);
      setPressed($('#coffee-sugar'), 'data-val', c.draft.sugar);
      setPressed($('#coffee-pay'), 'data-pay', c.paymentMethod);

      if (!c.cart.length) {
        cart.innerHTML = '<p class="m-0 p-4 mut">' + esc(tx('demos.coffee.empty')) + '</p>';
      } else {
        cart.innerHTML = c.cart
          .map(function (l) {
            var mods = l.size && l.ice ? '<span class="tile-en">' + esc(tx('x.coffee.lineMods', { size: l.size, ice: l.ice, sugar: l.sugar })) + '</span>' : '';
            return '<div class="line-row"><span><span class="font-medium">' + esc(name(l)) + '</span><br>' + mods + '</span>' +
              '<span class="mono text-sm text-right">' + l.qty + ' × ' + usd(l.unitUsd) + '<br><b>' + usd(l.qty * l.unitUsd) + '</b></span>' +
              '<button type="button" class="btn btn-sm" data-remove="' + esc(l.id) + '" aria-label="' + esc(tx('x.coffee.removeAria', { name: name(l) })) + '">' + esc(tx('demos.coffee.remove')) + '</button></div>';
          })
          .join('');
      }
      $('[data-co="count"]').textContent = String(t.itemCount);
      $('[data-co="total"]').textContent = usd(t.totalUsd);
      $('[data-co="totalKhr"]').textContent = khr(t.totalKhr);
      $('[data-co="change"]').textContent = usd(t.changeUsd);
      $('[data-co="changeKhr"]').textContent = khr(t.changeKhr);
      $('[data-co="rounding"]').textContent = tx('demos.coffee.rounding', { rate: commas(t.rate) });
      $('#cash-fields').hidden = c.paymentMethod === 'khqr';
      syncInput(usdIn, c.tenderUsd);
      syncInput(khrIn, c.tenderKhr);
      renderReceipt(receiptEl, c.lastReceipt);
      if (dlg && dlg.open) updateKhqr(c);
    }

    function updateKhqr(c) {
      c = c || ENGINE.getState().coffee;
      var q = c.khqr;
      if (!q) return;
      $('[data-khqr="usd"]').textContent = usd(q.amountUsd);
      $('[data-khqr="khr"]').textContent = khr(q.amountKhr);
      $('[data-khqr="ref"]').textContent = q.ref;
      drawQr($('#khqr-qr'), q.ref + q.amountUsd);
      var ok = c.khqrStatus === 'verified';
      var st = $('[data-khqr="status"]');
      st.textContent = tx(ok ? 'khqr.verified' : 'khqr.waiting');
      st.className = 'status m-0' + (ok ? '' : ' status-warn');
      $('#khqr-verify').disabled = ok;
      $('#khqr-confirm').disabled = !ok;
    }

    function openKhqr() {
      var c = ENGINE.getState().coffee;
      if (!c.khqr) return;
      updateKhqr(c);
      if (typeof dlg.showModal === 'function') {
        if (!dlg.open) dlg.showModal();
      } else {
        dlg.setAttribute('open', '');
      }
      $('#khqr-verify').focus();
    }

    function closeKhqr() {
      if (typeof dlg.close === 'function') dlg.close();
      else dlg.removeAttribute('open');
    }

    menu.addEventListener('click', function (e) {
      var b = e.target.closest('.tile');
      if (!b) return;
      ENGINE.addCoffeeItem(b.getAttribute('data-id'));
    });
    cart.addEventListener('click', function (e) {
      var b = e.target.closest('[data-remove]');
      if (!b) return;
      ENGINE.removeCoffeeItem(b.getAttribute('data-remove'));
      var next = $('[data-remove]', cart);
      (next || $('.tile', menu)).focus();
    });
    $('#coffee-size').addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (b) ENGINE.setCoffeeDraft({ size: b.getAttribute('data-val') });
    });
    $('#coffee-ice').addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (b) ENGINE.setCoffeeDraft({ ice: b.getAttribute('data-val') });
    });
    $('#coffee-sugar').addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (b) ENGINE.setCoffeeDraft({ sugar: b.getAttribute('data-val') });
    });
    $('#coffee-pay').addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (b) ENGINE.setPaymentMethod(b.getAttribute('data-pay'));
    });
    function pushTender() {
      ENGINE.setCoffeeTender(usdIn.value === '' ? 0 : Number(usdIn.value), khrIn.value === '' ? 0 : Number(khrIn.value));
    }
    usdIn.addEventListener('input', pushTender);
    khrIn.addEventListener('input', pushTender);
    $('#tender-exact').addEventListener('click', function () {
      ENGINE.setCoffeeTenderExact();
    });
    $('#coffee-complete').addEventListener('click', function () {
      var r = ENGINE.completeCoffeeOrder();
      if (r.ok) {
        say(tx('demos.coffee.done', { n: r.receipt.orderNo }));
      } else if (r.reason === 'empty') {
        say(tx('demos.coffee.cartEmpty'), 'err');
      } else if (r.reason === 'insufficient') {
        say(tx('demos.coffee.insufficient') + ' · ' + tx('x.coffee.shortBy', { khr: khr(r.shortKhr || 0) }), 'err');
      } else if (r.reason === 'khqr-pending') {
        say(tx('demos.coffee.pending'), 'warn');
        openKhqr();
      }
    });
    $('#coffee-print').addEventListener('click', function () {
      window.print();
    });
    $('#khqr-verify').addEventListener('click', function () {
      ENGINE.verifyKhqrPayment();
      updateKhqr();
      $('#khqr-confirm').focus();
    });
    $('#khqr-confirm').addEventListener('click', function () {
      var r = ENGINE.completeCoffeeOrder();
      if (r.ok) {
        closeKhqr();
        say(tx('demos.coffee.done', { n: r.receipt.orderNo }));
        receiptEl.scrollIntoView({ block: 'nearest' });
      }
    });
    $('#khqr-cancel').addEventListener('click', function () {
      ENGINE.cancelKhqrPayment();
      closeKhqr();
      say(tx('khqr.cancel'), 'warn');
    });
    $('#khqr-close').addEventListener('click', closeKhqr);

    return { render: render, updateKhqr: function () { if (dlg.open) updateKhqr(); } };
  }

  /* ------------------------------------------------------------------ retail counter, PIN, Wi-Fi drop */

  function initRetail() {
    var root = $('#retail');
    if (!root) return null;
    var list = $('#retail-skus');
    var cart = $('#retail-cart');
    var statusEl = $('#retail-status');
    var pinPanel = $('#pin-panel');
    var pinIn = $('#pin-input');
    var pinMsg = $('#pin-msg');
    var listLang = null;
    var pinShown = false;

    function say(msg, kind) {
      setStatus(statusEl, msg, kind);
    }

    function stockBadge(k) {
      if (k.stock <= 0) return '<span class="badge badge-risk">' + esc(tx('demos.retail.stockOut')) + '</span>';
      if (k.stock <= ENGINE.lowStockThreshold) return '<span class="badge badge-brass">' + esc(tx('demos.retail.stockLow', { n: k.stock })) + '</span>';
      return '<span class="badge">' + esc(tx('demos.retail.stock', { n: k.stock })) + '</span>';
    }

    function render() {
      var S = ENGINE.getState();
      var r = S.retail;
      var t = S.derived.retail;
      if (listLang !== lang() || list.children.length !== r.skus.length) {
        listLang = lang();
        list.innerHTML = r.skus
          .map(function (k) {
            return '<button type="button" class="sku inv" data-sku="' + k.id + '" aria-label="' + esc(tx('x.retail.addAria', { name: name(k) })) + '">' +
              '<span><span class="font-medium">' + esc(name(k)) + '</span><br><span class="tile-en">' + esc(tx('x.retail.barcode')) + ' ' + k.barcode + ' · ' + usd(k.priceUsd) + '</span></span>' +
              '<span class="sku-badge"></span></button>';
          })
          .join('');
      }
      r.skus.forEach(function (k) {
        var b = $('[data-sku="' + k.id + '"]', list);
        $('.sku-badge', b).innerHTML = stockBadge(k);
        b.disabled = k.stock <= 0;
      });

      if (!r.cart.length) {
        cart.innerHTML = '<p class="m-0 p-4 mut">' + esc(tx('demos.retail.empty')) + '</p>';
      } else {
        cart.innerHTML = r.cart
          .map(function (l) {
            return '<div class="line-row"><span class="font-medium">' + esc(name(l)) + '</span>' +
              '<span class="mono text-sm text-right">' + l.qty + ' × ' + usd(l.unitUsd) + '<br><b>' + usd(l.qty * l.unitUsd) + '</b></span>' +
              '<button type="button" class="btn btn-sm" data-void="' + l.skuId + '" aria-label="' + esc(tx('demos.retail.voidLine') + ' ' + name(l)) + '">' + esc(tx('demos.retail.voidLine')) + '</button></div>';
          })
          .join('');
      }
      setPressed($('#retail-disc'), 'data-pct', r.discountPct);
      $('[data-re="subtotal"]').textContent = usd(t.subtotalUsd);
      $('[data-re="discount"]').textContent = '-' + usd(t.discountUsd);
      $('[data-re="total"]').textContent = usd(t.totalUsd);
      $('[data-re="totalKhr"]').textContent = khr(t.totalKhr);

      var p = r.pendingAction;
      pinPanel.hidden = !p;
      if (p) {
        var act = p.type === 'discount' ? tx('x.retail.actDiscount', { n: p.pct }) : tx('x.retail.actVoid');
        $('[data-re="pending"]').textContent = tx('x.retail.waiting', { action: act });
        if (!pinShown) pinIn.focus();
      } else {
        pinMsg.hidden = true;
      }
      pinShown = !!p;
      var ap = $('[data-re="approved"]');
      ap.hidden = !r.pinVerified;
      ap.textContent = tx('x.retail.approved');

      var wifi = $('#retail-wifi');
      wifi.setAttribute('aria-pressed', String(r.offlineMode));
      var net = $('#retail-net');
      net.textContent = tx(r.offlineMode ? 'demos.retail.offline' : 'demos.retail.online');
      net.className = 'status m-0' + (r.offlineMode ? ' status-err' : '');
      $('#retail-queue').textContent = r.offlineQueue.length ? tx('demos.retail.queue', { n: r.offlineQueue.length }) : tx('demos.retail.queueEmpty');
      $('#retail-sync').disabled = !(r.offlineQueue.length || r.offlineMode);
      var ls = $('#retail-lastsync');
      ls.textContent = r.lastSync ? tx('x.retail.lastSync', { n: r.lastSync.count, usd: usd(r.lastSync.usd) }) : '';
      renderReceipt($('#retail-receipt'), r.lastReceipt);
    }

    list.addEventListener('click', function (e) {
      var b = e.target.closest('[data-sku]');
      if (!b) return;
      var r = ENGINE.addRetailSku(b.getAttribute('data-sku'), 1);
      if (!r.ok && r.reason === 'out-of-stock') say(tx('demos.retail.outOfStock'), 'err');
    });
    cart.addEventListener('click', function (e) {
      var b = e.target.closest('[data-void]');
      if (!b) return;
      var r = ENGINE.removeRetailSku(b.getAttribute('data-void'));
      if (!r.ok && r.reason === 'pin-required') say(tx('demos.retail.blocked'), 'warn');
    });
    $('#retail-disc').addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      var n = Number(b.getAttribute('data-pct'));
      var r = ENGINE.requestDiscount(n);
      if (r.ok) say(tx('demos.retail.discountOpt', { n: n }));
      else if (r.reason === 'pin-required') say(tx('demos.retail.blocked'), 'warn');
    });
    function approve() {
      var r = ENGINE.verifyManagerPin(pinIn.value);
      if (r.ok) {
        pinIn.value = '';
        pinMsg.hidden = true;
        say(tx('demos.retail.pinOk'));
      } else {
        pinMsg.textContent = tx('demos.retail.pinWrong');
        pinMsg.hidden = false;
        pinIn.select();
      }
    }
    $('#pin-approve').addEventListener('click', approve);
    pinIn.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        approve();
      }
    });
    $('#pin-cancel').addEventListener('click', function () {
      pinIn.value = '';
      ENGINE.cancelPendingAction();
    });
    $('#retail-wifi').addEventListener('click', function () {
      var r = ENGINE.toggleOfflineMode();
      if (r.ok && !r.offlineMode && r.synced) say(tx('demos.retail.synced', { n: r.synced }));
      else say(tx(r.offlineMode ? 'demos.retail.offline' : 'demos.retail.online'), r.offlineMode ? 'warn' : '');
    });
    $('#retail-sync').addEventListener('click', function () {
      var r = ENGINE.syncOfflineQueue();
      say(tx('demos.retail.synced', { n: r.count }));
    });
    $('#retail-complete').addEventListener('click', function () {
      var r = ENGINE.completeRetailOrder();
      if (r.ok) say(r.queued ? tx('demos.retail.queued') : tx('demos.retail.done', { n: r.receipt.orderNo }), r.queued ? 'warn' : '');
      else say(tx('demos.retail.empty'), 'err');
    });

    return { render: render };
  }

  /* ------------------------------------------------------------------ pawn / loan desk */

  function initLoan() {
    var root = $('#loan');
    if (!root) return null;
    var pIn = $('#loan-principal');
    var tIn = $('#loan-term');
    var rIn = $('#loan-rate');

    function render() {
      var S = ENGINE.getState();
      var l = S.loan;
      var sch = ENGINE.getLoanSchedule();
      if (document.activeElement !== pIn) pIn.value = l.principalUsd;
      if (document.activeElement !== tIn) tIn.value = l.termMonths;
      if (document.activeElement !== rIn) rIn.value = l.monthlyRatePct;
      $('#loan-principal-val').textContent = usd0(l.principalUsd);
      $('#loan-term-val').textContent = tx('demos.loan.months', { n: l.termMonths });
      setPressed($('#loan-method'), 'data-method', l.method);
      $('[data-ln="monthly"]').textContent = usd(sch.monthlyPaymentUsd);
      $('[data-ln="monthlyKhr"]').textContent = khr(sch.monthlyPaymentKhr);
      $('[data-ln="interest"]').textContent = usd(sch.totalInterestUsd);
      $('[data-ln="repay"]').textContent = usd(sch.totalRepayUsd);
      $('[data-ln="repayKhr"]').textContent = khr(sch.totalRepayKhr);
      $('[data-ln="counts"]').textContent = l.onTimeCount + ' / ' + l.overdueCount;
      $('#loan-rows').innerHTML = sch.rows
        .map(function (r) {
          return '<tr><td class="r">' + r.month + '</td><td class="r">' + usd(r.paymentUsd) + '</td><td class="r">' + khr(r.paymentKhr) + '</td><td class="r">' + usd(r.principalUsd) + '</td><td class="r">' + usd(r.interestUsd) + '</td><td class="r">' + usd(r.balanceUsd) + '</td></tr>';
        })
        .join('');
      var box = $('#loan-alert');
      var pv = l.overdueAlertPreview;
      box.textContent = pv ? (lang() === 'en' ? pv.textEn : pv.textKm) : tx('demos.loan.alertEmpty');
    }

    pIn.addEventListener('input', function () {
      ENGINE.updateLoanParams({ principalUsd: Number(pIn.value) });
    });
    tIn.addEventListener('input', function () {
      ENGINE.updateLoanParams({ termMonths: Number(tIn.value) });
    });
    rIn.addEventListener('change', function () {
      ENGINE.updateLoanParams({ monthlyRatePct: Number(rIn.value) });
    });
    $('#loan-method').addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (b) ENGINE.updateLoanParams({ method: b.getAttribute('data-method') });
    });
    $('#loan-overdue').addEventListener('click', function () {
      var r = ENGINE.simulateDay1Overdue();
      setStatus($('#loan-status'), r.alreadyOverdue ? tx('x.loan.already') : tx('solutions.overdue.sent'), r.alreadyOverdue ? 'warn' : '');
    });

    return { render: render };
  }

  function initReset() {
    var btn = $('#demo-reset');
    if (!btn) return;
    btn.addEventListener('click', function () {
      ENGINE.resetDemoState();
      try {
        window.sessionStorage.removeItem('bayon_23_fail');
      } catch (e) {
        /* ignore */
      }
      setStatus($('#reset-status'), tx('demos.resetDone'));
    });
  }

  /* ------------------------------------------------------------------ solutions: rules, audit log, stock */

  var AUDIT_KEY = 'bayon_23_audit';
  var STOCK_KEY = 'bayon_23_stock';
  var STOCK_DEFAULT = { wh: 120, ttp: 4, bkk: 36, tk: 22, pending: false };

  function initSolutions() {
    var matrix = $('[data-rule]');
    if (!matrix) return null;
    var logEl = $('#audit-log');
    var stockBody = $('#stock-body');
    var stockStatus = $('#stock-status');
    var approveBtn = $('#stock-approve');
    var RULE_CODE = { discount: 'R-01', overdue: 'R-02', transfer: 'R-03', close: 'R-04' };

    function log(code, key, vars) {
      var list = readJson(AUDIT_KEY, []);
      list.unshift({ code: code, key: key, vars: vars || null, t: new Date().toISOString() });
      writeJson(AUDIT_KEY, list.slice(0, 40));
      renderLog();
    }

    function renderLog() {
      var list = readJson(AUDIT_KEY, []);
      if (!logEl) return;
      if (!list.length) {
        logEl.innerHTML = '<li class="p-4">' + esc(tx('x.sol.log.empty')) + '</li>';
        return;
      }
      var total = list.length;
      logEl.innerHTML = list
        .map(function (e, i) {
          var d = new Date(e.t);
          var time = pad(d.getHours(), 2) + ':' + pad(d.getMinutes(), 2) + ':' + pad(d.getSeconds(), 2);
          return '<li class="grid gap-x-4 gap-y-1 p-3 border-b border-gridline-dark last:border-b-0 sm:grid-cols-[110px_80px_60px_1fr]"><span>AUD-' + pad(total - i, 4) + '</span><span>' + time + '</span><span>' + e.code + '</span><span>' + esc(tx(e.key, e.vars)) + '</span></li>';
        })
        .join('');
    }

    function result(rule, msg, kind) {
      var el = $('[data-rule-result="' + rule + '"]');
      setStatus(el, msg, kind);
    }

    var stock = readJson(STOCK_KEY, null) || JSON.parse(JSON.stringify(STOCK_DEFAULT));

    function renderStock() {
      var skus = ENGINE.getState().retail.skus;
      function nm(id) {
        for (var i = 0; i < skus.length; i++) if (skus[i].id === id) return name(skus[i]);
        return id;
      }
      function cell(v) {
        return '<td class="r">' + v + (v <= 5 ? ' <span class="badge badge-brass">' + esc(tx('x.chartC.low')) + '</span>' : '') + '</td>';
      }
      stockBody.innerHTML =
        '<tr><td class="font-medium">' + esc(tx('x.sol.stock.water')) + '</td><td class="r">' + stock.wh + '</td>' + cell(stock.ttp) + '<td class="r">' + stock.bkk + '</td><td class="r">' + stock.tk + '</td></tr>' +
        '<tr><td>' + esc(nm('angkor-pure-milk-1l')) + '</td><td class="r">80</td><td class="r">30</td><td class="r">24</td><td class="r">18</td></tr>' +
        '<tr><td>' + esc(nm('phka-rumduol-rice-5kg')) + '</td><td class="r">60</td><td class="r">12</td><td class="r">20</td><td class="r">9</td></tr>';
      approveBtn.disabled = !stock.pending;
    }

    function requestTransfer() {
      if (stock.wh < 20) {
        setStatus(stockStatus, tx('x.sol.stock.short'), 'err');
        result('transfer', tx('x.sol.stock.short'), 'err');
        return;
      }
      stock.pending = true;
      writeJson(STOCK_KEY, stock);
      renderStock();
      setStatus(stockStatus, tx('solutions.transfer.done'), 'warn');
      result('transfer', tx('x.sol.stock.pending') + ' · ' + tx('solutions.transfer.done'), 'warn');
      log('R-03', 'solutions.transfer.done');
    }

    function approveTransfer() {
      if (!stock.pending) return;
      stock.pending = false;
      stock.wh -= 20;
      stock.ttp += 20;
      writeJson(STOCK_KEY, stock);
      renderStock();
      var msg = tx('x.sol.stock.applied', { n: stock.ttp });
      setStatus(stockStatus, msg);
      result('transfer', msg);
      log('R-03', 'x.sol.stock.applied', { n: stock.ttp });
    }

    $$('[data-rule]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var rule = btn.getAttribute('data-rule');
        if (rule === 'discount') {
          var r = ENGINE.requestDiscount(15);
          if (!r.ok && r.reason === 'pin-required') {
            ENGINE.cancelPendingAction();
            result('discount', tx('solutions.discount.blocked'));
            log(RULE_CODE.discount, 'solutions.discount.blocked');
          } else {
            result('discount', tx('demos.retail.discountOpt', { n: 15 }));
            log(RULE_CODE.discount, 'demos.retail.discountOpt', { n: 15 });
          }
        } else if (rule === 'overdue') {
          var o = ENGINE.simulateDay1Overdue();
          var k = o.alreadyOverdue ? 'x.loan.already' : 'solutions.overdue.sent';
          result('overdue', tx(k), o.alreadyOverdue ? 'warn' : '');
          log(RULE_CODE.overdue, k);
        } else if (rule === 'transfer') {
          requestTransfer();
        } else if (rule === 'close') {
          var input = $('#close-input');
          var counted = Number(input.value);
          if (input.value === '' || !isFinite(counted)) {
            result('close', tx('x.sol.close.bad'), 'err');
            input.setAttribute('aria-invalid', 'true');
            input.focus();
            return;
          }
          input.removeAttribute('aria-invalid');
          var gap = round2(counted - 412.5);
          if (Math.abs(gap) < 0.005) {
            result('close', tx('x.sol.close.match'));
            log(RULE_CODE.close, 'x.sol.close.match');
          } else {
            var v = (gap > 0 ? '+' : '') + usd(gap);
            result('close', tx('x.sol.close.result', { v: v }), 'warn');
            log(RULE_CODE.close, 'x.sol.close.result', { v: v });
          }
        }
      });
    });
    $('#stock-request').addEventListener('click', requestTransfer);
    approveBtn.addEventListener('click', approveTransfer);
    $('#stock-reset').addEventListener('click', function () {
      stock = JSON.parse(JSON.stringify(STOCK_DEFAULT));
      writeJson(STOCK_KEY, stock);
      renderStock();
      stockStatus.hidden = true;
    });

    return {
      render: function () {
        renderLog();
        renderStock();
      }
    };
  }

  /* ------------------------------------------------------------------ rollout: gates and failover */

  var GATE_KEY = 'bayon_23_gates';
  var FAIL_KEY = 'bayon_23_fail';

  function initRollout() {
    var gates = $$('[data-gate]');
    if (!gates.length) return null;
    var signed = readJson(GATE_KEY, [false, false, false, false]);
    var gateText = $('#gate-text');
    var failStatus = $('#fail-status');

    function renderGates() {
      var count = signed.filter(Boolean).length;
      gates.forEach(function (b) {
        var n = Number(b.getAttribute('data-gate'));
        var on = !!signed[n - 1];
        b.setAttribute('aria-pressed', String(on));
        b.textContent = on ? tx('x.roll.unsign') : tx('x.roll.sign');
        b.classList.toggle('btn-primary', !on);
        var cell = b.closest('[data-gate-cell]');
        cell.classList.toggle('gate-on', on);
      });
      $$('#gate-bar span').forEach(function (s, i) {
        s.classList.toggle('on', !!signed[i]);
      });
      gateText.textContent = count === 4 ? tx('x.roll.complete') : tx('x.roll.progress', { n: count });
      gateText.className = 'status m-0' + (count === 4 ? '' : ' status-warn');
    }

    gates.forEach(function (b) {
      b.addEventListener('click', function () {
        var n = Number(b.getAttribute('data-gate'));
        if (signed[n - 1]) {
          for (var i = n - 1; i < 4; i++) signed[i] = false;
        } else if (n > 1 && !signed[n - 2]) {
          renderGates();
          gateText.textContent = tx('x.roll.order');
          gateText.className = 'status status-err m-0';
          return;
        } else {
          signed[n - 1] = true;
        }
        writeJson(GATE_KEY, signed);
        renderGates();
      });
    });

    function flags() {
      return readJson(FAIL_KEY, { cut: false, queued: false, synced: false });
    }

    function setFlag(k) {
      var f = flags();
      f[k] = true;
      writeJson(FAIL_KEY, f);
    }

    function renderFail() {
      var r = ENGINE.getState().retail;
      var f = flags();
      $('#fail-wifi').setAttribute('aria-pressed', String(r.offlineMode));
      failStatus.textContent = failStatus.getAttribute('data-msg') || tx(r.offlineMode ? 'demos.retail.offline' : 'demos.retail.online');
      failStatus.className = 'status m-0' + (r.offlineMode ? ' status-err' : '');
      $('#fail-queue').textContent = r.offlineQueue.length ? tx('demos.retail.queue', { n: r.offlineQueue.length }) : tx('demos.retail.queueEmpty');
      $('#fail-sync').disabled = !(r.offlineQueue.length || r.offlineMode);
      [['1', f.cut], ['2', f.queued], ['3', f.synced]].forEach(function (p) {
        var el = $('[data-check="' + p[0] + '"]');
        el.textContent = tx(p[1] ? 'x.roll.pass' : 'x.roll.wait');
        el.className = 'badge' + (p[1] ? ' badge-ok' : '');
      });
    }

    function failSay(msg) {
      failStatus.setAttribute('data-msg', msg);
      renderFail();
      failStatus.removeAttribute('data-msg');
      failStatus.textContent = msg;
    }

    $('#fail-wifi').addEventListener('click', function () {
      var r = ENGINE.toggleOfflineMode();
      if (r.offlineMode) setFlag('cut');
      if (!r.offlineMode && r.synced) {
        setFlag('synced');
        failSay(tx('demos.retail.synced', { n: r.synced }));
      }
      renderFail();
    });
    $('#fail-ring').addEventListener('click', function () {
      var a = ENGINE.addRetailSku('mineral-water-case', 1);
      if (!a.ok) {
        failSay(tx('x.roll.ringOut'));
        failStatus.className = 'status status-err m-0';
        return;
      }
      var r = ENGINE.completeRetailOrder();
      if (r.ok && r.queued) setFlag('queued');
      renderFail();
      if (r.ok) failSay(tx('x.roll.ringed', { id: r.receipt.id }));
    });
    $('#fail-sync').addEventListener('click', function () {
      var r = ENGINE.syncOfflineQueue();
      if (r.count) setFlag('synced');
      renderFail();
      failSay(tx('demos.retail.synced', { n: r.count }));
    });

    return {
      render: function () {
        renderGates();
        renderFail();
      },
      onReset: function () {
        renderFail();
      }
    };
  }

  /* ------------------------------------------------------------------ contact: serialized dossier */

  var DOSSIER_KEY = 'bayon_23_dossier';

  function initContact() {
    var form = $('#dossier-form');
    if (!form) return null;
    var nameIn = $('#f-name');
    var phoneIn = $('#f-phone');
    var bizIn = $('#f-business');
    var needIn = $('#f-need');
    var err = $('#f-error');

    function ref() {
      var n = readJson(DOSSIER_KEY, 0);
      return 'BS-23-2026-' + pad(n + 1, 3);
    }

    function message() {
      var opt = bizIn.options[bizIn.selectedIndex];
      var biz = bizIn.value ? opt.textContent : '…';
      var body = tx('contact.form.msgTemplate', {
        name: nameIn.value.trim() || '…',
        business: biz,
        phone: phoneIn.value.trim() || '…',
        need: needIn.value.trim() || '…'
      });
      return '[' + ref() + '] ' + body;
    }

    function render() {
      var text = message();
      $('#f-ref').textContent = ref();
      $('#f-preview').textContent = text;
      $('#tg-prefill').setAttribute('href', 'https://t.me/BayonSolution?text=' + encodeURIComponent(text));
    }

    [nameIn, phoneIn, bizIn, needIn].forEach(function (el) {
      el.addEventListener('input', render);
      el.addEventListener('change', render);
    });

    $$('[data-biz]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        bizIn.value = chip.getAttribute('data-biz');
        render();
        var target = $('#form');
        if (target) target.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
        bizIn.focus({ preventScroll: true });
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = [];
      [nameIn, phoneIn].forEach(function (el) {
        var empty = !el.value.trim();
        if (empty) {
          el.setAttribute('aria-invalid', 'true');
          bad.push(el);
        } else {
          el.removeAttribute('aria-invalid');
        }
      });
      if (bad.length) {
        err.hidden = false;
        bad[0].focus();
        return;
      }
      err.hidden = true;
      var url = 'https://t.me/BayonSolution?text=' + encodeURIComponent(message());
      var used = ref();
      writeJson(DOSSIER_KEY, readJson(DOSSIER_KEY, 0) + 1);
      window.open(url, '_blank', 'noopener');
      setStatus($('#f-status'), tx('x.con.sent', { ref: used }));
      render();
    });

    return { render: render };
  }

  /* ------------------------------------------------------------------ boot */

  var header = initHeader();
  var modules = [initCoffee(), initRetail(), initLoan(), initSolutions(), initRollout(), initContact()].filter(Boolean);
  initReset();
  bindChartEventsOnce();

  function bindChartEventsOnce() {
    $$('[data-chart]').forEach(bindChartEvents);
  }

  function setTitle() {
    document.title = tx(NAV_KEY[PAGE] || 'nav.home') + ' · FOLIO 2.3 · BayonSolution';
  }

  var scheduled = false;
  function renderModules() {
    updateKpis();
    modules.forEach(function (m) {
      m.render();
    });
  }

  function renderAll() {
    scheduled = false;
    renderCharts();
    renderModules();
  }

  function scheduleRender() {
    renderModules();
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(function () {
      scheduled = false;
      renderCharts();
    });
  }

  function onLang() {
    applyLocal(document);
    setTitle();
    if (header && header.btn) {
      header.btn.setAttribute('aria-label', tx(header.btn.getAttribute('aria-expanded') === 'true' ? 'nav.menuClose' : 'nav.menuOpen'));
    }
    renderAll();
  }

  applyLocal(document);
  setTitle();
  renderAll();
  watchChartSize();

  window.addEventListener('bayon:langchange', onLang);
  ENGINE.subscribe(function (detail) {
    if (detail && detail.type === 'reset') {
      try {
        window.sessionStorage.removeItem(FAIL_KEY);
      } catch (e) {
        /* ignore */
      }
    }
    scheduleRender();
  });
  window.addEventListener('load', scheduleRender);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(scheduleRender);
  }
})();
