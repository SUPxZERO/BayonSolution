/*
 * BayonSolution · Concept 02 variations (2.1–2.5) shared i18n.
 * Global: window.BAYON_2X_I18N
 *
 * Markup contract
 *   [data-i18n="key"]                 -> textContent
 *   [data-i18n-placeholder="key"]     -> placeholder attribute
 *   [data-i18n-aria="key"]            -> aria-label attribute
 *   [data-i18n-title="key"]           -> title attribute
 *   [data-i18n-vars='{"n":3}']        -> optional {var} interpolation values (JSON)
 *   [data-lang-toggle]                -> click toggles km <-> en
 *   [data-lang-set="km|en"]           -> click sets that language (aria-pressed kept in sync)
 *
 * API
 *   t(key, vars, langOverride), getLang(), setLang(lang), toggleLang(),
 *   applyTranslations(root), roundKhr100(khr), formatUsd(n), formatKhr(usd, rate),
 *   formatKhrAmount(khr), has(key), keys(), dict
 *
 * Event: window 'bayon:langchange' { detail: { lang } }
 */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'bayon_lang';
  var DEFAULT_LANG = 'km';
  var LANGS = ['km', 'en'];

  /* Each entry: key: [Khmer, English]. Numbers stay Western so that USD/KHR figures match the receipt. */
  var PAIRS = {
    /* ---------- nav / chrome ---------- */
    'nav.home': ['ទំព័រដើម', 'Home'],
    'nav.demos': ['បង្ហាញផ្ទាល់', 'Live Demos'],
    'nav.solutions': ['ដំណោះស្រាយ', 'Solutions'],
    'nav.rollout': ['ការដាក់ឱ្យប្រើ', 'Rollout'],
    'nav.contact': ['ទំនាក់ទំនង', 'Contact'],
    'nav.cta': ['កក់ការពិភាក្សា', 'Book a consultation'],
    'nav.menu': ['ម៉ឺនុយ', 'Menu'],
    'nav.menuOpen': ['បើកម៉ឺនុយ', 'Open menu'],
    'nav.menuClose': ['បិទម៉ឺនុយ', 'Close menu'],
    'nav.skip': ['រំលងទៅមាតិកាសំខាន់', 'Skip to main content'],
    'nav.primaryAria': ['ម៉ឺនុយមេ', 'Primary navigation'],
    'nav.langToggleAria': ['ប្តូរភាសា ខ្មែរ ឬ អង់គ្លេស', 'Switch language between Khmer and English'],
    'nav.langKm': ['ខ្មែរ', 'ខ្មែរ'],
    'nav.langEn': ['EN', 'EN'],
    'nav.langLabel': ['ភាសា', 'Language'],
    'nav.brandTag': ['ប្រព័ន្ធ POS និងគ្រប់គ្រងអាជីវកម្មសម្រាប់កម្ពុជា', 'POS & business control for Cambodia'],
    'nav.gallery': ['ត្រឡប់ទៅវិចិត្រសាល', 'Back to gallery'],

    /* ---------- hero / home ---------- */
    'hero.eyebrow': ['ប្រព័ន្ធ POS សម្រាប់ហាងនៅកម្ពុជា', 'POS built for Cambodian shops'],
    'hero.title': ['លក់ឱ្យលឿន រាប់ស្តុកឱ្យត្រូវ លុយមិនបាត់', 'Sell fast. Count stock right. Never lose a riel.'],
    'hero.subtitle': [
      'ប្រព័ន្ធបញ្ជរ ស្តុក និងបញ្ចាំ/ឥណទានខ្នាតតូច ដែលដើរតាមរបៀបហាងរបស់អ្នក ទាំងដុល្លារ និងរៀល ទាំងភាសាខ្មែរ និងអង់គ្លេស។',
      'A counter, stock and pawn/micro-loan system that follows the way your shop already works: dollars and riel, Khmer and English.'
    ],
    'hero.ctaDemo': ['សាកល្បងផ្ទាល់', 'Try the live demo'],
    'hero.ctaContact': ['និយាយជាមួយវិស្វករ', 'Talk to an engineer'],
    'hero.noPrice': [
      'គ្មានតម្លៃសាធារណៈថេរ។ គ្រប់គម្រោងចាប់ផ្តើមដោយការពិភាក្សាតាមតម្រូវការរបស់អ្នក។',
      'No fixed public prices. Every project starts with a consultation scoped to your business.'
    ],
    'hero.stat.rate': ['អត្រាប្តូរប្រាក់ថ្ងៃនេះ', "Today's exchange rate"],
    'hero.stat.rateValue': ['1 USD = 4,050 ៛', '1 USD = 4,050 ៛'],
    'hero.stat.receipt': ['បង្កាន់ដៃកម្ដៅ 80mm ពីរភាសា', 'Bilingual 80mm thermal receipt'],
    'hero.stat.offline': ['លក់បន្តទោះ Wi-Fi ដាច់', 'Keep selling when Wi-Fi drops'],
    'hero.stat.pin': ['PIN អ្នកគ្រប់គ្រង 4050 ការពារការបញ្ចុះតម្លៃ', 'Manager PIN 4050 guards discounts'],
    'hero.pillar.counter.title': ['បញ្ជរលឿន', 'Faster counter'],
    'hero.pillar.counter.body': [
      'ចុចមុខទំនិញ ទទួលលុយដុល្លារ និងរៀលក្នុងពេលតែមួយ ហើយបោះពុម្ពបង្កាន់ដៃភ្លាមៗ។',
      'Tap an item, take dollars and riel in one sale, and print the receipt instantly.'
    ],
    'hero.pillar.stock.title': ['ស្តុកត្រឹមត្រូវ', 'Accurate stock'],
    'hero.pillar.stock.body': [
      'រាល់ការលក់ដកស្តុកភ្លាម ហើយសញ្ញាព្រមានឡើងពេលស្តុកទាបជាង 5។',
      'Every sale deducts stock at once, and a warning fires when stock drops to 5 or below.'
    ],
    'hero.pillar.loan.title': ['បញ្ចាំ និងឥណទានក្នុងការគ្រប់គ្រង', 'Pawn & loans under control'],
    'hero.pillar.loan.body': [
      'តារាងបង់ប្រាក់ច្បាស់លាស់ និងសារតាមដានតាម Telegram ពេលយឺតយ៉ាវ។',
      'A clear repayment schedule and an automatic Telegram reminder the moment a payment is late.'
    ],
    'hero.liveTitle': ['ចំណូលម៉ោងប្រញាប់ 6 ល្ងាច (ផ្ទាល់)', '6 PM rush-hour sales (live)'],
    'hero.liveHint': [
      'លក់ម្តងនៅទំព័រ «បង្ហាញផ្ទាល់» ហើយត្រឡប់មកមើលតារាងនេះកើនឡើងភ្លាម។',
      'Ring a sale on the Live Demos page, then come back and watch this chart move.'
    ],
    'hero.card.demos.title': ['សាកល្បងម៉ាស៊ីនបញ្ជរ', 'Try the counter'],
    'hero.card.demos.body': [
      'ហាងកាហ្វេ ម៉ាត/ឱសថស្ថាន និងតុបញ្ចាំ ដំណើរការពិតនៅទីនេះ។',
      'Coffee shop, mini-mart/pharmacy and pawn desk running for real, right here.'
    ],
    'hero.card.solutions.title': ['ច្បាប់ដែលការពារលុយ', 'Rules that protect cash'],
    'hero.card.solutions.body': [
      'មើលបញ្ហាមុន និងក្រោយ ហើយសាកល្បងបំពានច្បាប់ដោយខ្លួនឯង។',
      'See the before and after, then try to break the rules yourself.'
    ],
    'hero.card.rollout.title': ['ចាប់ផ្តើមក្នុង 8 ថ្ងៃ', 'Live in 8 days'],
    'hero.card.rollout.body': [
      'ពីថ្ងៃទី 1 ដល់ថ្ងៃដំណើរការ ជាមួយឧបករណ៍ដែលមានលក់ក្នុងភ្នំពេញ។',
      'From Day 1 to go-live, using hardware you can buy in Phnom Penh.'
    ],
    'hero.card.contact.title': ['និយាយតាម Telegram', 'Message us on Telegram'],
    'hero.card.contact.body': [
      'ប្រាប់យើងអំពីហាងរបស់អ្នក វិស្វករនឹងឆ្លើយតបដោយផ្ទាល់។',
      'Tell us about your shop and an engineer replies directly.'
    ],
    'hero.card.open': ['បើកទំព័រ', 'Open page'],

    /* ---------- demos ---------- */
    'demos.title': ['សាកល្បងផ្ទាល់៖ ម៉ាស៊ីនបញ្ជរ 3 ប្រភេទ', 'Live demos: three real counters'],
    'demos.subtitle': [
      'ទិន្នន័យទាំងអស់ត្រូវបានរក្សាទុកក្នុងកម្មវិធីរុករក។ លក់ម្តង ហើយតារាងនៅទំព័រផ្សេងទៀតកើនឡើងភ្លាម។',
      'All data stays in your browser. Ring one sale and the charts on the other pages update immediately.'
    ],
    'demos.reset': ['កំណត់ការបង្ហាញឡើងវិញ', 'Reset demo data'],
    'demos.resetDone': ['បានកំណត់ទិន្នន័យសាកល្បងឡើងវិញ', 'Demo data has been reset'],
    'demos.tab.coffee': ['ហាងកាហ្វេ', 'Coffee shop'],
    'demos.tab.retail': ['ម៉ាត និងឱសថស្ថាន', 'Mini-mart & pharmacy'],
    'demos.tab.loan': ['តុបញ្ចាំ និងឥណទាន', 'Pawn & micro-loan'],
    'demos.tabsAria': ['ជ្រើសរើសម៉ាស៊ីនបញ្ជរ', 'Choose a counter simulator'],

    'demos.coffee.title': ['ម៉ាស៊ីនគិតលុយហាងកាហ្វេ', 'Coffee shop POS'],
    'demos.coffee.hint': [
      'ជ្រើសទំហំ ទឹកកក និងស្ករ បន្ទាប់មកចុចភេសជ្ជៈ។ អាចបង់ជាដុល្លារ រៀល ឬ Bakong KHQR។',
      'Pick size, ice and sugar, then tap a drink. Pay in dollars, riel or Bakong KHQR.'
    ],
    'demos.coffee.menu': ['ម៉ឺនុយ', 'Menu'],
    'demos.coffee.size': ['ទំហំ', 'Size'],
    'demos.coffee.sizeM': ['M (មធ្យម)', 'M (medium)'],
    'demos.coffee.sizeL': ['L (ធំ +$0.50)', 'L (large +$0.50)'],
    'demos.coffee.ice': ['ទឹកកក', 'Ice'],
    'demos.coffee.sugar': ['ស្ករ', 'Sugar'],
    'demos.coffee.mod0': ['0%', '0%'],
    'demos.coffee.mod50': ['50%', '50%'],
    'demos.coffee.mod100': ['100%', '100%'],
    'demos.coffee.add': ['បន្ថែម', 'Add'],
    'demos.coffee.remove': ['ដកចេញ', 'Remove'],
    'demos.coffee.cart': ['កន្ត្រកបញ្ជា', 'Current order'],
    'demos.coffee.empty': ['មិនទាន់មានមុខទំនិញ ចុចភេសជ្ជៈដើម្បីចាប់ផ្តើម', 'No items yet. Tap a drink to start.'],
    'demos.coffee.qty': ['ចំនួន', 'Qty'],
    'demos.coffee.subtotal': ['សរុបរង', 'Subtotal'],
    'demos.coffee.total': ['សរុបត្រូវបង់', 'Total due'],
    'demos.coffee.totalKhr': ['សរុបជារៀល (បង្គត់ 100 ៛)', 'Total in riel (rounded to 100 ៛)'],
    'demos.coffee.payment': ['វិធីបង់ប្រាក់', 'Payment method'],
    'demos.coffee.cash': ['សាច់ប្រាក់', 'Cash'],
    'demos.coffee.khqr': ['Bakong KHQR', 'Bakong KHQR'],
    'demos.coffee.tenderUsd': ['ទទួលជាដុល្លារ ($)', 'Received in dollars ($)'],
    'demos.coffee.tenderKhr': ['ទទួលជារៀល (៛)', 'Received in riel (៛)'],
    'demos.coffee.change': ['ប្រាក់អាប់', 'Change due'],
    'demos.coffee.changeKhr': ['ប្រាក់អាប់ជារៀល (បង្គត់ 100 ៛)', 'Change in riel (rounded to 100 ៛)'],
    'demos.coffee.rounding': [
      'ប្រាក់អាប់បង្គត់ទៅ 100 ៛ ជិតបំផុត តាមអត្រា 1 USD = {rate} ៛',
      'Change is rounded to the nearest 100 ៛ at 1 USD = {rate} ៛'
    ],
    'demos.coffee.charge': ['បញ្ចប់ការលក់', 'Complete sale'],
    'demos.coffee.insufficient': ['ប្រាក់ទទួលមិនទាន់គ្រប់', 'Amount received is not enough'],
    'demos.coffee.cartEmpty': ['សូមបន្ថែមមុខទំនិញជាមុនសិន', 'Add an item first'],
    'demos.coffee.done': ['លក់រួចរាល់ លេខបញ្ជា #{n}', 'Sale complete, order #{n}'],
    'demos.coffee.pending': ['កំពុងរង់ចាំការបង់តាម KHQR', 'Waiting for the KHQR payment'],

    'demos.retail.title': ['បញ្ជរម៉ាត និងឱសថស្ថាន', 'Mini-mart & pharmacy counter'],
    'demos.retail.hint': [
      'ស្កេន ឬចុចទំនិញ ស្តុកថយភ្លាម។ បញ្ចុះលើស 5% ឬលុបមុខទំនិញ ត្រូវមាន PIN អ្នកគ្រប់គ្រង។',
      'Scan or tap an item and stock drops at once. Discounts above 5% or line voids need the manager PIN.'
    ],
    'demos.retail.items': ['ទំនិញ', 'Items'],
    'demos.retail.stock': ['ស្តុក {n}', 'Stock {n}'],
    'demos.retail.stockLow': ['ស្តុកទាប {n}', 'Low stock {n}'],
    'demos.retail.stockOut': ['អស់ស្តុក', 'Out of stock'],
    'demos.retail.cart': ['បញ្ជីទំនិញលក់', 'Sale lines'],
    'demos.retail.empty': ['មិនទាន់មានទំនិញក្នុងបញ្ជី', 'No lines yet'],
    'demos.retail.discount': ['បញ្ចុះតម្លៃ', 'Discount'],
    'demos.retail.discountOpt': ['បញ្ចុះ {n}%', '{n}% off'],
    'demos.retail.voidLine': ['លុបមុខទំនិញ', 'Void line'],
    'demos.retail.subtotal': ['សរុបរង', 'Subtotal'],
    'demos.retail.discountAmt': ['ចំនួនបញ្ចុះ', 'Discount amount'],
    'demos.retail.total': ['សរុបត្រូវបង់', 'Total due'],
    'demos.retail.pinTitle': ['ត្រូវការការអនុម័តពីអ្នកគ្រប់គ្រង', 'Manager approval required'],
    'demos.retail.pinHint': [
      'បញ្ចុះលើស 5% ឬលុបមុខទំនិញ ត្រូវបញ្ចូល PIN អ្នកគ្រប់គ្រង (សាកល្បង៖ 4050)។',
      'Discounts above 5% or line voids need the manager PIN (demo: 4050).'
    ],
    'demos.retail.pinLabel': ['PIN អ្នកគ្រប់គ្រង', 'Manager PIN'],
    'demos.retail.pinApprove': ['អនុម័ត', 'Approve'],
    'demos.retail.pinCancel': ['បោះបង់', 'Cancel'],
    'demos.retail.pinWrong': ['PIN មិនត្រឹមត្រូវ ការព្យាយាមត្រូវបានកត់ត្រា', 'Wrong PIN. The attempt has been logged.'],
    'demos.retail.pinOk': ['អនុម័តរួចរាល់', 'Approved'],
    'demos.retail.blocked': ['ត្រូវបានទប់ស្កាត់ ព្រោះគ្មាន PIN អ្នកគ្រប់គ្រង', 'Blocked: manager PIN needed'],
    'demos.retail.outOfStock': ['ស្តុកមិនគ្រប់គ្រាន់', 'Not enough stock'],
    'demos.retail.wifi': ['ក្លែងធ្វើ Wi-Fi ដាច់', 'Simulate Wi-Fi drop'],
    'demos.retail.online': ['បានភ្ជាប់អ៊ីនធឺណិត', 'Online'],
    'demos.retail.offline': ['អ៊ីនធឺណិតដាច់ កំពុងរក្សាការលក់ក្នុងជួរ', 'Offline: sales are being queued'],
    'demos.retail.queue': ['ជួរចាំធ្វើសមកាលកម្ម៖ {n} បង្កាន់ដៃ', 'Sync queue: {n} receipts'],
    'demos.retail.queueEmpty': ['គ្មានបង្កាន់ដៃក្នុងជួរ', 'No receipts queued'],
    'demos.retail.sync': ['ធ្វើសមកាលកម្មឥឡូវ', 'Sync now'],
    'demos.retail.synced': ['បានធ្វើសមកាលកម្ម {n} បង្កាន់ដៃ', 'Synced {n} receipts'],
    'demos.retail.complete': ['បញ្ចប់ការលក់', 'Complete sale'],
    'demos.retail.queued': ['រក្សាទុកក្នុងជួរ នឹងផ្ញើនៅពេលមានអ៊ីនធឺណិតត្រឡប់មកវិញ', 'Saved to the queue and will upload when the connection returns'],
    'demos.retail.done': ['លក់រួចរាល់ លេខបញ្ជា #{n}', 'Sale complete, order #{n}'],

    'demos.loan.title': ['តុបញ្ចាំ និងឥណទានខ្នាតតូច', 'Pawn & micro-loan desk'],
    'demos.loan.hint': [
      'កែតម្លៃដើម រយៈពេល និងវិធីគណនា ដើម្បីមើលតារាងបង់ប្រាក់ជាដុល្លារ និងរៀល។',
      'Adjust principal, term and method to see the repayment schedule in dollars and riel.'
    ],
    'demos.loan.principal': ['ប្រាក់ដើម', 'Principal'],
    'demos.loan.term': ['រយៈពេល (ខែ)', 'Term (months)'],
    'demos.loan.months': ['{n} ខែ', '{n} months'],
    'demos.loan.method': ['វិធីគណនាការប្រាក់', 'Interest method'],
    'demos.loan.flat': ['ការប្រាក់ថេរ (Flat)', 'Flat rate'],
    'demos.loan.reducing': ['ការប្រាក់ថយតាមសមតុល្យ (Reducing)', 'Reducing balance'],
    'demos.loan.rate': ['អត្រាការប្រាក់ប្រចាំខែ', 'Monthly interest rate'],
    'demos.loan.collateral': ['ទ្រព្យបញ្ចាំ', 'Collateral'],
    'demos.loan.collateralValue': ['ម៉ូតូ Honda Dream ឆ្នាំ 2019', 'Honda Dream motorbike, 2019'],
    'demos.loan.ticket': ['សំបុត្របញ្ចាំ', 'Pawn ticket'],
    'demos.loan.monthly': ['ប្រាក់បង់ប្រចាំខែ', 'Monthly payment'],
    'demos.loan.totalInterest': ['ការប្រាក់សរុប', 'Total interest'],
    'demos.loan.totalRepay': ['ប្រាក់ត្រូវសងសរុប', 'Total to repay'],
    'demos.loan.schedule': ['តារាងបង់ប្រាក់', 'Repayment schedule'],
    'demos.loan.col.month': ['ខែ', 'Month'],
    'demos.loan.col.payment': ['ប្រាក់បង់', 'Payment'],
    'demos.loan.col.principal': ['ប្រាក់ដើម', 'Principal'],
    'demos.loan.col.interest': ['ការប្រាក់', 'Interest'],
    'demos.loan.col.balance': ['សមតុល្យ', 'Balance'],
    'demos.loan.col.khr': ['ជារៀល', 'In riel'],
    'demos.loan.onTime': ['បង់ទាន់ពេល', 'On time'],
    'demos.loan.overdue': ['យឺតយ៉ាវ', 'Overdue'],
    'demos.loan.simulate': ['ក្លែងធ្វើយឺតយ៉ាវ +1 ថ្ងៃ', 'Simulate Day +1 overdue'],
    'demos.loan.alertTitle': ['សារ Telegram រំលឹកអ្នកខ្ចី', 'Telegram borrower reminder'],
    'demos.loan.alertEmpty': [
      'ចុចប៊ូតុងខាងលើ ដើម្បីមើលសាររំលឹកដែលប្រព័ន្ធផ្ញើដោយស្វ័យប្រវត្តិ។',
      'Press the button above to preview the reminder the system sends automatically.'
    ],
    'demos.loan.alertSent': ['បានផ្ញើទៅ Telegram របស់អ្នកខ្ចី', "Sent to the borrower's Telegram"],

    /* ---------- solutions ---------- */
    'solutions.title': ['ច្បាប់ដែលការពារលុយរបស់អ្នក', 'Rules that protect your money'],
    'solutions.subtitle': [
      'បញ្ហាដែលម្ចាស់ហាងជួបជារៀងរាល់ថ្ងៃ និងច្បាប់ដែលប្រព័ន្ធអនុវត្តជំនួសការសន្យាផ្ទាល់មាត់។',
      'The problems shop owners face every day, and the rules the system enforces in place of verbal promises.'
    ],
    'solutions.before': ['មុន', 'Before'],
    'solutions.after': ['ក្រោយ', 'After'],
    'solutions.tryIt': ['សាកល្បង', 'Try it'],
    'solutions.result': ['លទ្ធផល', 'Result'],

    'solutions.discount.title': ['ការបញ្ចុះតម្លៃតាមចិត្ត', 'Discounts at will'],
    'solutions.discount.before': [
      'អ្នកលក់បញ្ចុះតម្លៃឱ្យអតិថិជនស្គាល់ ហើយគ្មាននរណាដឹងពីចំនួនដែលបាត់។',
      'Staff quietly discount for friends and nobody knows how much went missing.'
    ],
    'solutions.discount.after': [
      'បញ្ចុះលើស 5% ត្រូវមាន PIN 4050 ហើយរាល់ការអនុម័តត្រូវបានកត់ត្រា។',
      'Anything above 5% needs PIN 4050, and every approval is logged.'
    ],
    'solutions.discount.try': ['សាកល្បងបញ្ចុះ 15%', 'Try a 15% discount'],
    'solutions.discount.blocked': [
      'ទប់ស្កាត់ហើយ! បញ្ចុះ 15% ត្រូវការ PIN អ្នកគ្រប់គ្រង ហើយការព្យាយាមនេះត្រូវបានកត់ត្រា។',
      'Blocked! A 15% discount needs the manager PIN, and this attempt has been logged.'
    ],

    'solutions.overdue.title': ['ការតាមទារយឺតយ៉ាវ', 'Late repayments'],
    'solutions.overdue.before': [
      'កត់ក្នុងសៀវភៅ ហើយភ្លេចតាមទារ រហូតដល់ឥណទានអាក្រក់។',
      'Loans are noted in a notebook and chasing is forgotten until the debt goes bad.'
    ],
    'solutions.overdue.after': [
      'ថ្ងៃ +1 យឺតយ៉ាវ ប្រព័ន្ធផ្ញើសាររំលឹកតាម Telegram ភ្លាមដោយស្វ័យប្រវត្តិ។',
      'On Day +1 overdue the system sends the Telegram reminder automatically.'
    ],
    'solutions.overdue.try': ['ក្លែងធ្វើយឺតយ៉ាវ +1 ថ្ងៃ', 'Simulate Day +1 overdue'],
    'solutions.overdue.sent': ['បានផ្ញើសាររំលឹកសម្រាប់សំបុត្រ #PK-804', 'Reminder sent for ticket #PK-804'],

    'solutions.transfer.title': ['ស្តុករវាងសាខា', 'Stock between branches'],
    'solutions.transfer.before': [
      'សាខាមួយអស់ស្តុក សាខាមួយទៀតលើស ហើយគ្មានអ្នកដឹង។',
      'One branch runs out while another sits on surplus, and nobody notices.'
    ],
    'solutions.transfer.after': [
      'ការផ្ទេរស្តុកមានការអនុម័ត និងកត់ត្រាទាំងសាខាចេញ និងសាខាចូល។',
      'Transfers are approved and logged at both the sending and receiving branch.'
    ],
    'solutions.transfer.try': ['ផ្ទេរ 20 ឯកតា', 'Transfer 20 units'],
    'solutions.transfer.done': [
      'បានស្នើផ្ទេរ 20 ឯកតាពីឃ្លាំងទៅសាខាទួលទំពូង រង់ចាំការអនុម័ត។',
      'Requested a transfer of 20 units from the warehouse to Toul Tom Poung, pending approval.'
    ],

    'solutions.close.title': ['បិទវេនបិទភ្នែក (Blind close)', 'Blind shift close'],
    'solutions.close.before': [
      'អ្នកគិតលុយឃើញចំនួនត្រូវមាន ហើយកែចំនួនរាប់ឱ្យត្រូវ។',
      'The cashier sees the expected total and nudges the count to match.'
    ],
    'solutions.close.after': [
      'អ្នកគិតលុយរាប់ជាមុន ដោយមិនឃើញចំនួនប្រព័ន្ធ ហើយភាពខុសគ្នាត្រូវបានកត់ត្រា។',
      'The cashier counts first without seeing the system total, and any gap is logged.'
    ],

    'solutions.chartB.title': ['មុន ទល់នឹង ក្រោយ៖ ការបាត់បង់ និងការលុបដែលគ្មានកំណត់ត្រា', 'Before vs after: shrinkage and unlogged voids'],
    'solutions.chartB.blocked': ['ការព្យាយាមដែលត្រូវបានទប់ស្កាត់៖ {n}', 'Attempts blocked: {n}'],

    /* ---------- rollout ---------- */
    'rollout.title': ['ពីថ្ងៃទី 1 ដល់ថ្ងៃដំណើរការ', 'From Day 1 to go-live'],
    'rollout.subtitle': [
      'ដំណើរការ 4 ដំណាក់កាល ដោយមិនបិទហាងរបស់អ្នក។',
      'Four stages, without ever closing your shop.'
    ],
    'rollout.stage.day1.label': ['ថ្ងៃទី 1', 'Day 1'],
    'rollout.stage.day1.title': ['មកមើលហាង', 'Visit the shop'],
    'rollout.stage.day1.body': [
      'យើងមកមើលបញ្ជរ ស្តុក និងសៀវភៅរបស់អ្នក ហើយកត់ច្បាប់ដែលអ្នកចង់ឱ្យប្រព័ន្ធអនុវត្ត។',
      'We watch your counter, stock and books, and write down the rules you want enforced.'
    ],
    'rollout.stage.day4.label': ['ថ្ងៃទី 4', 'Day 4'],
    'rollout.stage.day4.title': ['តំឡើង និងនាំចូលទិន្នន័យ', 'Install & import data'],
    'rollout.stage.day4.body': [
      'តំឡើងឧបករណ៍ នាំចូលទំនិញ អតិថិជន និងសំបុត្របញ្ចាំចាស់ៗរបស់អ្នក។',
      'We set up the hardware and import your items, customers and existing pawn tickets.'
    ],
    'rollout.stage.day8.label': ['ថ្ងៃទី 8', 'Day 8'],
    'rollout.stage.day8.title': ['បង្ហាត់បុគ្គលិក', 'Train your staff'],
    'rollout.stage.day8.body': [
      'បុគ្គលិកហាត់លក់ដោយទិន្នន័យពិត ហើយអ្នកគ្រប់គ្រងកំណត់ PIN និងសិទ្ធិ។',
      'Staff practise with real data while managers set their PINs and permissions.'
    ],
    'rollout.stage.live.label': ['ថ្ងៃដំណើរការ', 'Go-live'],
    'rollout.stage.live.title': ['ចាប់ផ្តើមលក់ជាផ្លូវការ', 'Start selling for real'],
    'rollout.stage.live.body': [
      'វិស្វករនៅក្បែរអ្នកក្នុងថ្ងៃដំបូង ហើយតាមដានរហូតទាល់តែអ្វីៗរលូន។',
      'An engineer stays beside you on the first day and keeps watching until everything runs smoothly.'
    ],
    'rollout.offline.title': ['ភស្តុតាងថាលក់បន្តបានពេលអ៊ីនធឺណិតដាច់', 'Proof that selling continues offline'],
    'rollout.offline.body': [
      'ពេល Wi-Fi ដាច់ ការលក់ត្រូវបានរក្សាទុកក្នុងជួរ ហើយផ្ញើដោយស្វ័យប្រវត្តិពេលអ៊ីនធឺណិតត្រឡប់មកវិញ។',
      'When Wi-Fi drops, sales wait in a queue and upload automatically once the connection returns.'
    ],
    'rollout.offline.toggle': ['ក្លែងធ្វើ Wi-Fi ដាច់', 'Simulate Wi-Fi drop'],
    'rollout.offline.status': ['ស្ថានភាព', 'Status'],
    'rollout.hardware.title': ['ឧបករណ៍ដែលមានលក់ក្នុងភ្នំពេញ', 'Hardware you can buy in Phnom Penh'],
    'rollout.hardware.printer': ['ម៉ាស៊ីនបោះពុម្ពកម្ដៅ 80mm (Xprinter / Epson)', '80mm thermal printer (Xprinter / Epson)'],
    'rollout.hardware.scanner': ['ម៉ាស៊ីនស្កេនបាកូដ 2D តាម USB ឬ Bluetooth', '2D barcode scanner over USB or Bluetooth'],
    'rollout.hardware.khqr': ['ឈរ Bakong KHQR សម្រាប់បញ្ជរ', 'Bakong KHQR counter stand'],
    'rollout.hardware.touch': ['អេក្រង់ប៉ះ POS', 'Touch-screen POS'],
    'rollout.hardware.drawer': ['ថតដាក់លុយ', 'Cash drawer'],
    'rollout.hardware.note': [
      'យើងណែនាំឧបករណ៍តាមថវិការបស់អ្នក ហើយមិនបង្ខំឱ្យទិញពីយើងទេ។',
      'We recommend hardware to fit your budget and never force you to buy it from us.'
    ],

    /* ---------- contact ---------- */
    'contact.title': ['និយាយជាមួយវិស្វករ មិនមែនជាមួយអ្នកលក់', 'Talk to an engineer, not a salesperson'],
    'contact.subtitle': [
      'ប្រាប់យើងអំពីហាងរបស់អ្នក ហើយយើងនឹងឆ្លើយតបតាម Telegram ឬទូរស័ព្ទ។',
      'Tell us about your shop and we reply on Telegram or by phone.'
    ],
    'contact.story.title': ['មន្ទីរពិសោធន៍បញ្ជរនៅទួលទំពូង', 'The Counter Lab in Toul Tom Poung'],
    'contact.story.body': [
      'យើងជាក្រុមវិស្វករតូចមួយនៅទួលទំពូង ខណ្ឌចំការមន។ យើងធ្វើការលក់ពិតនៅបញ្ជរពិត មុនពេលសរសេរកូដរាល់បន្ទាត់។',
      'We are a small engineering team in Toul Tom Poung, Chamkarmon. We ring real sales at real counters before we write a single line of code.'
    ],
    'contact.ownership.title': ['ទិន្នន័យជារបស់អ្នក', 'Your data is yours'],
    'contact.ownership.body': [
      'គ្មានកិច្ចសន្យាចងអ្នកទុកជាចំណាប់ខ្មាំង។ អ្នកអាចនាំទិន្នន័យចេញបានគ្រប់ពេល។',
      'No hostage contracts. You can export your data at any time.'
    ],
    'contact.ownership.noPrice': [
      'គ្មានតម្លៃសាធារណៈថេរ យើងផ្តល់សម្រង់តម្លៃក្រោយការពិភាក្សា។',
      'No fixed public prices. We give a quote after the consultation.'
    ],
    'contact.chip.coffee': ['ហាងកាហ្វេ', 'Coffee shop'],
    'contact.chip.mart': ['ម៉ាត', 'Mini-mart'],
    'contact.chip.pharmacy': ['ឱសថស្ថាន', 'Pharmacy'],
    'contact.chip.pawn': ['បញ្ចាំ និងឥណទាន', 'Pawn & loans'],
    'contact.chip.multi': ['ច្រើនសាខា', 'Multiple branches'],
    'contact.form.title': ['ទម្រង់ពិភាក្សា', 'Consultation form'],
    'contact.form.name': ['ឈ្មោះរបស់អ្នក', 'Your name'],
    'contact.form.namePh': ['ឧទាហរណ៍ សុខា', 'e.g. Sokha'],
    'contact.form.phone': ['លេខទូរស័ព្ទ', 'Phone number'],
    'contact.form.phonePh': ['ឧទាហរណ៍ 012 345 678', 'e.g. 012 345 678'],
    'contact.form.business': ['ប្រភេទអាជីវកម្ម', 'Business type'],
    'contact.form.businessPh': ['ជ្រើសរើសប្រភេទអាជីវកម្ម', 'Choose your business type'],
    'contact.form.need': ['អ្វីដែលអ្នកត្រូវការ', 'What you need'],
    'contact.form.needPh': ['ឧទាហរណ៍ ត្រូវការ POS ដែលដើរបានពេល Wi-Fi ដាច់', 'e.g. A POS that keeps working when Wi-Fi drops'],
    'contact.form.submit': ['បើក Telegram ជាមួយសារសរសេរស្រាប់', 'Open Telegram with a prefilled message'],
    'contact.form.call': ['ឬ ហៅទូរស័ព្ទផ្ទាល់', 'Or call us directly'],
    'contact.form.required': ['សូមបំពេញឈ្មោះ និងលេខទូរស័ព្ទ', 'Please fill in your name and phone number'],
    'contact.form.preview': ['មើលសារជាមុន', 'Message preview'],
    'contact.form.msgTemplate': [
      'សួស្តី BayonSolution! ខ្ញុំឈ្មោះ {name} ជាម្ចាស់ {business} លេខទូរស័ព្ទ {phone}។ ខ្ញុំត្រូវការ៖ {need}',
      'Hello BayonSolution! I am {name}, running a {business}. My phone is {phone}. I need: {need}'
    ],
    'contact.telegram': ['ជជែកតាម Telegram', 'Chat on Telegram'],
    'contact.phone': ['ទូរស័ព្ទ', 'Phone'],
    'contact.address': ['អាសយដ្ឋាន', 'Address'],
    'contact.addressValue': ['ទួលទំពូង ខណ្ឌចំការមន រាជធានីភ្នំពេញ កម្ពុជា', 'Toul Tom Poung, Chamkarmon, Phnom Penh, Cambodia'],
    'contact.hours': ['ម៉ោងធ្វើការ', 'Working hours'],
    'contact.hoursValue': ['រាល់ថ្ងៃ ម៉ោង 8:00 ព្រឹក ដល់ 8:00 យប់', 'Every day, 8:00 AM to 8:00 PM'],

    /* ---------- charts ---------- */
    'charts.a.title': ['ចំណូលតាមម៉ោង៖ ម៉ោងប្រញាប់ 6 ល្ងាច', 'Hourly sales: 6 PM rush hour'],
    'charts.a.desc': [
      'ចំណូលបញ្ជរតាមម៉ោង ជាដុល្លារ និងរៀល ពី 12:00 ដល់ 19:00។',
      'Counter revenue per hour in dollars and riel, from 12:00 to 19:00.'
    ],
    'charts.a.axisHour': ['ម៉ោង', 'Hour'],
    'charts.a.axisUsd': ['ចំណូល (USD)', 'Revenue (USD)'],
    'charts.a.axisKhr': ['ចំណូល (៛)', 'Revenue (៛)'],
    'charts.a.orders': ['{n} ការលក់', '{n} sales'],
    'charts.a.peak': ['ម៉ោងកំពូល', 'Peak hour'],
    'charts.a.tooltip': ['{hour} · {usd} · {khr} · {orders}', '{hour} · {usd} · {khr} · {orders}'],
    'charts.a.aria': ['ម៉ោង {hour} ចំណូល {usd} ឬ {khr} ពី {orders}', 'Hour {hour}: revenue {usd} or {khr} from {orders}'],
    'charts.b.title': ['មុន ទល់នឹង ក្រោយ៖ ការបាត់បង់ និងការលេចធ្លាយលុយ', 'Before vs after: shrinkage and cash leakage'],
    'charts.b.desc': [
      'ប្រៀបធៀបការបាត់បង់ជាមធ្យមក្នុងមួយខែ រវាង Excel ដែលគ្មានកំណត់ត្រា និងច្បាប់ PIN 4050 ជាមួយការបិទវេនបិទភ្នែក។',
      'Average monthly loss with unlogged Excel versus PIN 4050 rules plus blind shift close.'
    ],
    'charts.b.before': ['មុន (Excel គ្មានកំណត់ត្រា)', 'Before (unlogged Excel)'],
    'charts.b.after': ['ក្រោយ (PIN 4050 + បិទវេនបិទភ្នែក)', 'After (PIN 4050 + blind close)'],
    'charts.b.discount': ['បញ្ចុះតម្លៃលេចធ្លាយ', 'Discount leakage'],
    'charts.b.void': ['លុបបង្កាន់ដៃគ្មានកំណត់ត្រា', 'Unlogged voids'],
    'charts.b.stock': ['ស្តុកបាត់', 'Missing stock'],
    'charts.b.cash': ['លុយបញ្ជរខ្វះ', 'Cash drawer gaps'],
    'charts.b.axisUsd': ['ការបាត់បង់ក្នុងមួយខែ (USD)', 'Monthly loss (USD)'],
    'charts.b.tooltip': ['{label} · {series} · {usd}', '{label} · {series} · {usd}'],
    'charts.c.title': ['សុខភាពឥណទាន និងស្តុក', 'Loan & inventory health'],
    'charts.c.desc': [
      'សំបុត្របញ្ចាំបង់ទាន់ពេល ទល់នឹងយឺតយ៉ាវ និងទំនិញដែលស្តុកទាប (≤ 5)។',
      'Pawn tickets on time versus overdue, and low-stock items (5 or fewer).'
    ],
    'charts.c.onTime': ['បង់ទាន់ពេល', 'On time'],
    'charts.c.overdue': ['យឺតយ៉ាវ +1 ថ្ងៃ', 'Overdue Day +1'],
    'charts.c.lowStock': ['ទំនិញស្តុកទាប', 'Low-stock items'],
    'charts.c.lowStockCount': ['{n} ទំនិញ', '{n} items'],
    'charts.c.loans': ['{n} សំបុត្រ', '{n} tickets'],
    'charts.c.aria': [
      'ឥណទានទាន់ពេល {onTime} យឺតយ៉ាវ {overdue} ស្តុកទាប {low}',
      'Loans on time {onTime}, overdue {overdue}, low stock {low}'
    ],
    'charts.updated': ['តារាងត្រូវបានធ្វើបច្ចុប្បន្នភាព', 'Charts updated'],
    'charts.noData': ['មិនទាន់មានទិន្នន័យ', 'No data yet'],
    'charts.live': ['ផ្ទាល់', 'Live'],

    /* ---------- receipt (always shown bilingual on the paper) ---------- */
    'receipt.title': ['បង្កាន់ដៃ', 'Receipt'],
    'receipt.shop': ['ហាង បាយ័ន សាកល្បង', 'Bayon Demo Shop'],
    'receipt.address': ['ទួលទំពូង ភ្នំពេញ', 'Toul Tom Poung, Phnom Penh'],
    'receipt.order': ['លេខបញ្ជា', 'Order'],
    'receipt.date': ['កាលបរិច្ឆេទ', 'Date'],
    'receipt.cashier': ['អ្នកគិតលុយ', 'Cashier'],
    'receipt.item': ['មុខទំនិញ', 'Item'],
    'receipt.qty': ['ចំនួន', 'Qty'],
    'receipt.price': ['តម្លៃ', 'Price'],
    'receipt.size': ['ទំហំ', 'Size'],
    'receipt.ice': ['ទឹកកក', 'Ice'],
    'receipt.sugar': ['ស្ករ', 'Sugar'],
    'receipt.subtotal': ['សរុបរង', 'Subtotal'],
    'receipt.discount': ['បញ្ចុះតម្លៃ', 'Discount'],
    'receipt.total': ['សរុប', 'Total'],
    'receipt.totalKhr': ['សរុបជារៀល', 'Total in riel'],
    'receipt.tendered': ['ទទួលប្រាក់', 'Received'],
    'receipt.change': ['ប្រាក់អាប់', 'Change'],
    'receipt.rounding': ['បង្គត់ 100 ៛', 'Rounded to 100 ៛'],
    'receipt.rate': ['អត្រា 1 USD = {rate} ៛', 'Rate 1 USD = {rate} ៛'],
    'receipt.payment': ['បង់ដោយ', 'Paid by'],
    'receipt.cash': ['សាច់ប្រាក់', 'Cash'],
    'receipt.khqr': ['Bakong KHQR', 'Bakong KHQR'],
    'receipt.queued': ['រក្សាទុកក្នុងជួរ (គ្មានអ៊ីនធឺណិត)', 'Queued (offline)'],
    'receipt.thanks': ['សូមអរគុណ! សូមអញ្ជើញមកម្តងទៀត', 'Thank you! Please come again'],
    'receipt.empty': ['បង្កាន់ដៃនឹងបង្ហាញនៅទីនេះបន្ទាប់ពីលក់', 'Your receipt appears here after a sale'],
    'receipt.print': ['បោះពុម្ពបង្កាន់ដៃ', 'Print receipt'],
    'receipt.size80': ['ទំហំ 80mm', '80mm width'],
    'receipt.pawnTicket': ['បង្កាន់ដៃបញ្ចាំ #PK-804', 'Pawn ticket #PK-804'],

    /* ---------- khqr popup ---------- */
    'khqr.title': ['ផ្ទៀងផ្ទាត់ការបង់ប្រាក់ Bakong KHQR', 'Bakong KHQR payment check'],
    'khqr.scan': ['ស្កេន KHQR ដោយកម្មវិធីធនាគារ ដើម្បីបង់ប្រាក់', 'Scan the KHQR with your banking app to pay'],
    'khqr.amountLocked': ['ចំនួនទឹកប្រាក់ត្រូវបានចាក់សោ', 'Amount is locked'],
    'khqr.amountUsd': ['ជាដុល្លារ', 'In dollars'],
    'khqr.amountKhr': ['ជារៀល', 'In riel'],
    'khqr.merchant': ['អ្នកលក់', 'Merchant'],
    'khqr.ref': ['លេខយោង', 'Reference'],
    'khqr.waiting': ['កំពុងរង់ចាំការបង់ប្រាក់...', 'Waiting for payment...'],
    'khqr.verify': ['ក្លែងធ្វើការទទួលបានប្រាក់', 'Simulate payment received'],
    'khqr.verified': ['បានទទួលប្រាក់ហើយ', 'Payment received'],
    'khqr.close': ['បិទ', 'Close'],
    'khqr.cancel': ['បោះបង់ការបង់ប្រាក់', 'Cancel payment'],
    'khqr.confirm': ['បញ្ជាក់ការលក់', 'Confirm sale'],
    'khqr.qrAria': ['កូដ QR សម្រាប់ Bakong KHQR (គំរូ)', 'Bakong KHQR code (demo)'],
    'khqr.demoNote': ['នេះជាគំរូសាកល្បង មិនមែនការបង់ប្រាក់ពិតទេ។', 'This is a demo, not a real payment.'],

    /* ---------- footer ---------- */
    'footer.tagline': ['ប្រព័ន្ធដែលគោរពរបៀបធ្វើអាជីវកម្មរបស់ជនជាតិខ្មែរ។', 'Systems that respect the way Cambodians do business.'],
    'footer.address': ['ទួលទំពូង ខណ្ឌចំការមន រាជធានីភ្នំពេញ', 'Toul Tom Poung, Chamkarmon, Phnom Penh'],
    'footer.phone': ['ទូរស័ព្ទ', 'Phone'],
    'footer.telegram': ['Telegram', 'Telegram'],
    'footer.noPrice': ['គ្មានតម្លៃសាធារណៈថេរ', 'No fixed public prices'],
    'footer.dataOwnership': ['ទិន្នន័យជារបស់អ្នក', 'Your data is yours'],
    'footer.rights': ['រក្សាសិទ្ធិគ្រប់យ៉ាង', 'All rights reserved'],
    'footer.backToTop': ['ត្រឡប់ទៅលើ', 'Back to top'],
    'footer.explore': ['រុករក', 'Explore'],
    'footer.contact': ['ទំនាក់ទំនង', 'Contact']
  };

  var dict = { km: {}, en: {} };
  Object.keys(PAIRS).forEach(function (key) {
    dict.km[key] = PAIRS[key][0];
    dict.en[key] = PAIRS[key][1];
  });

  function storage() {
    try {
      return global.localStorage || null;
    } catch (e) {
      return null;
    }
  }

  function readLang() {
    var s = storage();
    var v = null;
    try {
      v = s ? s.getItem(STORAGE_KEY) : null;
    } catch (e) {
      v = null;
    }
    return LANGS.indexOf(v) !== -1 ? v : DEFAULT_LANG;
  }

  var currentLang = readLang();

  function interpolate(str, vars) {
    if (!vars) return str;
    return str.replace(/\{(\w+)\}/g, function (m, name) {
      return Object.prototype.hasOwnProperty.call(vars, name) && vars[name] != null ? String(vars[name]) : m;
    });
  }

  function t(key, vars, langOverride) {
    var lang = LANGS.indexOf(langOverride) !== -1 ? langOverride : currentLang;
    var str = dict[lang][key];
    if (str == null) str = dict.en[key];
    if (str == null) return key;
    return interpolate(str, vars);
  }

  function getLang() {
    return currentLang;
  }

  function addCommas(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function roundKhr100(khr) {
    var n = Number(khr);
    if (!isFinite(n)) return 0;
    var r = Math.round(n / 100) * 100;
    return r === 0 ? 0 : r; // avoid -0
  }

  function formatUsd(n) {
    var v = Number(n);
    if (!isFinite(v)) v = 0;
    var neg = v < 0;
    var fixed = Math.abs(v).toFixed(2).split('.');
    return (neg ? '-' : '') + '$' + addCommas(fixed[0]) + '.' + fixed[1];
  }

  function formatKhrAmount(khr) {
    var r = roundKhr100(khr);
    return (r < 0 ? '-' : '') + addCommas(Math.abs(r)) + ' \u17DB';
  }

  function getRate() {
    var cfg = global.BAYON_CONFIG;
    return cfg && Number(cfg.khrRate) > 0 ? Number(cfg.khrRate) : 4050;
  }

  function formatKhr(usd, rate) {
    var r = Number(rate) > 0 ? Number(rate) : getRate();
    return formatKhrAmount(Number(usd) * r);
  }

  function parseVars(el) {
    var raw = el.getAttribute('data-i18n-vars');
    if (!raw) return undefined;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return undefined;
    }
  }

  function applyTranslations(root) {
    var scope = root || (global.document && global.document.body);
    if (!scope || !scope.querySelectorAll) return;

    function each(selector, fn) {
      var list = scope.querySelectorAll(selector);
      for (var i = 0; i < list.length; i++) fn(list[i]);
      if (scope.matches && scope.matches(selector)) fn(scope);
    }

    each('[data-i18n]', function (el) {
      el.textContent = t(el.getAttribute('data-i18n'), parseVars(el));
    });
    each('[data-i18n-placeholder]', function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder'), parseVars(el)));
    });
    each('[data-i18n-aria]', function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'), parseVars(el)));
    });
    each('[data-i18n-title]', function (el) {
      el.setAttribute('title', t(el.getAttribute('data-i18n-title'), parseVars(el)));
    });
    each('[data-lang-set]', function (el) {
      el.setAttribute('aria-pressed', el.getAttribute('data-lang-set') === currentLang ? 'true' : 'false');
    });
  }

  function setLang(lang) {
    if (LANGS.indexOf(lang) === -1) lang = DEFAULT_LANG;
    currentLang = lang;
    var s = storage();
    try {
      if (s) s.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* storage may be blocked */
    }
    if (global.document && global.document.documentElement) {
      global.document.documentElement.lang = lang;
    }
    applyTranslations();
    if (typeof global.dispatchEvent === 'function' && typeof global.CustomEvent === 'function') {
      global.dispatchEvent(new global.CustomEvent('bayon:langchange', { detail: { lang: lang } }));
    }
    return lang;
  }

  function toggleLang() {
    return setLang(currentLang === 'km' ? 'en' : 'km');
  }

  var API = {
    dict: dict,
    languages: LANGS.slice(),
    defaultLang: DEFAULT_LANG,
    storageKey: STORAGE_KEY,
    t: t,
    getLang: getLang,
    setLang: setLang,
    toggleLang: toggleLang,
    applyTranslations: applyTranslations,
    roundKhr100: roundKhr100,
    formatUsd: formatUsd,
    formatKhr: formatKhr,
    formatKhrAmount: formatKhrAmount,
    has: function (key) {
      return Object.prototype.hasOwnProperty.call(dict.en, key);
    },
    keys: function () {
      return Object.keys(dict.en);
    }
  };

  global.BAYON_2X_I18N = API;

  function init() {
    var doc = global.document;
    if (!doc) return;
    doc.documentElement.lang = currentLang;
    applyTranslations();
    if (!doc.__bayon2xLangBound) {
      doc.__bayon2xLangBound = true;
      doc.addEventListener('click', function (event) {
        var target = event.target && event.target.closest ? event.target : null;
        if (!target) return;
        var setter = target.closest('[data-lang-set]');
        if (setter) {
          setLang(setter.getAttribute('data-lang-set'));
          return;
        }
        if (target.closest('[data-lang-toggle]')) {
          toggleLang();
        }
      });
    }
  }

  if (global.document) {
    global.document.documentElement.lang = currentLang;
    if (global.document.readyState === 'loading') {
      global.document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
