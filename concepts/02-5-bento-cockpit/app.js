/*
 * BayonSolution · Concept 2.5 · High-Density Bento Command
 * Page logic for index / demos / solutions / rollout / contact.
 * Depends on window.BAYON_CONFIG, BAYON_2X_I18N and BAYON_2X_ENGINE (shared/).
 */
(function () {
  'use strict';

  var I18N = window.BAYON_2X_I18N;
  var ENG = window.BAYON_2X_ENGINE;
  var CFG = window.BAYON_CONFIG || {};
  if (!I18N || !ENG) return;

  /* ===================================================================== copy that is specific to 2.5 */
  /* EXTRAS:BEGIN */
  var PAIRS = {
    'x.sub.aria': ['ផ្នែកក្នុងទំព័រនេះ', 'Sections on this page'],
    'x.sub.cockpit': ['ផ្ទាំងបញ្ជា', 'Cockpit'],
    'x.sub.branches': ['សាខា', 'Branches'],
    'x.sub.leakage': ['ការបាត់បង់', 'Leakage'],
    'x.sub.pages': ['ទំព័រផ្សេងទៀត', 'More pages'],
    'x.sub.charts': ['តារាង', 'Charts'],
    'x.sub.matrix': ['តារាងការបាត់បង់', 'Loss matrix'],
    'x.sub.rules': ['ច្បាប់', 'Rules'],
    'x.sub.chartb': ['មុន និងក្រោយ', 'Before and after'],
    'x.sub.stages': ['ដំណាក់កាល', 'Stages'],
    'x.sub.drill': ['សាកល្បងដាច់អ៊ីនធឺណិត', 'Offline drill'],
    'x.sub.hardware': ['ឧបករណ៍', 'Hardware'],
    'x.sub.studio': ['ស្ទូឌីយោ', 'Studio'],
    'x.sub.form': ['ទម្រង់ពិភាក្សា', 'Consult form'],

    'x.title.index': ['BayonSolution | ផ្ទាំងបញ្ជាសាខាច្រើនសម្រាប់ម្ចាស់ហាង', 'BayonSolution | Multi-branch owner cockpit for Cambodian shops'],
    'x.title.demos': ['BayonSolution | សាកល្បងបញ្ជរផ្ទាល់ កាហ្វេ ម៉ាត និងបញ្ចាំ', 'BayonSolution | Live counters: coffee, mini-mart and pawn'],
    'x.title.solutions': ['BayonSolution | ច្បាប់ដែលបិទការបាត់បង់លុយតាមសាខា', 'BayonSolution | Rules that close cash leaks across branches'],
    'x.title.rollout': ['BayonSolution | ដាក់ឱ្យប្រើក្នុង 8 ថ្ងៃ និងសាកល្បងដាច់អ៊ីនធឺណិត', 'BayonSolution | Go live in 8 days, with an offline drill'],
    'x.title.contact': ['BayonSolution | ទំនាក់ទំនងវិស្វករនៅទួលទំពូង', 'BayonSolution | Talk to an engineer in Toul Tom Poung'],
    'x.desc.index': ['មើលចំណូល ស្តុក ឥណទាន និងការបាត់បង់ពី 4 សាខា នៅលើផ្ទាំងតែមួយ ជាដុល្លារ និងរៀលតាម 1 USD = 4,050 ៛។', 'See sales, stock, loans and losses from 4 branches on one board, in dollars and riel at 1 USD = 4,050 ៛.'],
    'x.desc.demos': ['សាកល្បងបញ្ជរកាហ្វេជាមួយ Bakong KHQR បញ្ជរម៉ាតជាមួយ PIN 4050 និងតុបញ្ចាំជាមួយសាររំលឹក Telegram។', 'Try the coffee counter with Bakong KHQR, the mini-mart with PIN 4050 and the pawn desk with a Telegram reminder.'],
    'x.desc.solutions': ['មើលតារាងការបាត់បង់តាមសាខា ហើយសាកល្បងបំពានច្បាប់បញ្ចុះតម្លៃ ការតាមទារ ការផ្ទេរស្តុក និងការបិទវេន។', 'See losses by branch, then try to break the discount, collection, stock transfer and shift close rules.'],
    'x.desc.rollout': ['ដំណើរការ 4 ដំណាក់កាលតាមសាខា ការសាកល្បងដាច់ Wi-Fi និងឧបករណ៍ដែលមានលក់ក្នុងភ្នំពេញ។', 'A four-stage rollout across branches, a Wi-Fi drop drill and hardware sold in Phnom Penh.'],
    'x.desc.contact': ['ក្រុមវិស្វករតូចនៅទួលទំពូង ភ្នំពេញ។ ទិន្នន័យជារបស់អ្នក គ្មានតម្លៃសាធារណៈថេរ ហើយឆ្លើយតាម Telegram។', 'A small engineering team in Toul Tom Poung, Phnom Penh. Your data stays yours, no fixed public prices, replies on Telegram.'],

    'x.kpi.sales': ['ចំណូលបណ្តាញថ្ងៃនេះ', 'Network sales today'],
    'x.kpi.branches4': ['4 សាខា · 12:00 ដល់ 19:00', '4 branches · 12:00 to 19:00'],
    'x.kpi.khr': ['ចំនួនដូចគ្នាជារៀល', 'The same total in riel'],
    'x.kpi.orders': ['ចំនួនការលក់', 'Sales rung'],
    'x.kpi.ordersSub': ['តាមម៉ោង ពី 12:00 ដល់ 19:00', 'By hour, 12:00 to 19:00'],
    'x.kpi.live': ['ការលក់សាកល្បងរបស់អ្នក', 'Your demo sales'],
    'x.kpi.liveUnit': ['ការលក់', 'sales'],
    'x.kpi.liveHint': ['ចូលទៅលក់នៅទំព័របង្ហាញផ្ទាល់', 'Ring one on Live Demos'],
    'x.chartA': ['តារាង A', 'Chart A'],
    'x.chartB': ['តារាង B', 'Chart B'],
    'x.chartC': ['តារាង C', 'Chart C'],
    'x.chartA.peak': ['ម៉ោងកំពូលរបស់បណ្តាញ៖ {hour}', 'Network peak: {hour}'],
    'x.chartA.rush': ['ម៉ោងប្រញាប់', 'Rush hour'],
    'x.demoNote': ['សាខាទួលទំពូងកើនឡើងតាមការលក់ដែលអ្នកគិតនៅទីនេះ។ ៣ សាខាផ្សេងទៀតជាទិន្នន័យគំរូ។', 'Toul Tom Poung moves with the sales you ring here. The other three branches are sample data.'],
    'x.branches.title': ['ប្រៀបធៀបសាខា', 'Branch comparison'],
    'x.branches.desc': ['ចុចសាខាមួយដើម្បីបន្លិចវានៅក្នុងតារាងម៉ោង។', 'Pick a branch to highlight it in the hourly chart.'],
    'x.branches.share': ['{pct}% នៃបណ្តាញ', '{pct}% of network'],
    'x.health.title': ['សុខភាពប្រតិបត្តិការ', 'Operations health'],
    'x.health.cut': ['ការបាត់បង់ថយចុះ', 'Loss reduced'],
    'x.health.saved': ['សន្សំបានក្នុងមួយខែ', 'Saved per month'],
    'x.health.overdue': ['ឥណទានយឺតយ៉ាវ', 'Overdue loans'],
    'x.health.low': ['ទំនិញស្តុកទាប', 'Low-stock items'],
    'x.health.blocked': ['ការទប់ស្កាត់', 'Blocked'],
    'x.health.cta': ['មើលច្បាប់ដែលទប់ស្កាត់ការបាត់បង់', 'See the rules that stop the loss'],
    'x.pages.title': ['ទំព័រផ្សេងទៀតដើម្បីសាកល្បង', 'More pages to try'],
    'x.exact': ['ទទួលចំនួនត្រឹមត្រូវ', 'Take the exact amount'],
    'x.spark.title': ['ចំណូលតាមសាខា ជាបន្ទាត់', 'Sales by branch as lines'],

    'x.matrix.title': ['ការបាត់បង់ក្នុងមួយខែ តាមសាខា', 'Monthly loss by branch'],
    'x.matrix.desc': ['ជាដុល្លារក្នុងមួយខែ។ ពណ៌កាន់តែចាស់ មានន័យថាបាត់កាន់តែច្រើន។', 'In dollars per month. A deeper tint means more money lost.'],
    'x.matrix.view': ['ជ្រើសទិដ្ឋភាព មុន ឬ ក្រោយ', 'Choose the before or after view'],
    'x.matrix.branch': ['សាខា', 'Branch'],
    'x.matrix.total': ['សរុប', 'Total'],
    'x.matrix.sample': ['តួលេខតាមសាខាគិតពីទំហំចំណូលរបស់សាខានីមួយៗ (ទិន្នន័យគំរូ)។', "Branch figures are scaled from each branch's sales (sample data)."],
    'x.rules.title': ['សាកល្បងបំពានច្បាប់', 'Try to break a rule'],
    'x.rules.sub': ['ចុចប៊ូតុង ហើយមើលថាប្រព័ន្ធឆ្លើយតបយ៉ាងណា។', 'Press a button and see how the system responds.'],
    'x.close.btn': ['បិទវេន', 'Close the shift'],
    'x.close.counted': ['លុយដែលអ្នករាប់ ($)', 'Cash you counted ($)'],
    'x.close.need': ['សូមបញ្ចូលចំនួនលុយដែលអ្នករាប់ជាមុន', 'Enter the cash you counted first'],
    'x.close.result': ['អ្នករាប់បាន {counted}។ ចំនួនប្រព័ន្ធគឺ {expected}។ ភាពខុសគ្នា {gap} ត្រូវបានកត់ត្រា។', 'You counted {counted}. The system total is {expected}. The gap of {gap} was logged.'],
    'x.log.title': ['កំណត់ត្រាសវនកម្ម', 'Audit log'],
    'x.log.empty': ['មិនទាន់មានព្រឹត្តិការណ៍ សូមសាកល្បងច្បាប់ណាមួយ។', 'No events yet. Try one of the rules.'],
    'x.log.discount': ['ទប់ស្កាត់ការបញ្ចុះតម្លៃ 15%', '15% discount blocked'],
    'x.log.overdue': ['ផ្ញើសាររំលឹកសម្រាប់ #PK-804', 'Reminder sent for #PK-804'],
    'x.log.transfer': ['ស្នើផ្ទេរស្តុក 20 ឯកតា', 'Transfer of 20 units requested'],
    'x.log.close': ['បិទវេនបិទភ្នែក ភាពខុសគ្នា {gap}', 'Blind close, gap {gap}'],

    'x.wave.title': ['រលកសាខាម្តងមួយៗ', 'Branch-by-branch waves'],
    'x.wave.note': ['សាខានីមួយៗចាប់ផ្តើមក្រោយសាខាមុនមួយដំណាក់កាល ដោយប្រើទិន្នន័យ និងច្បាប់ដដែល។', 'Each branch starts one stage after the one before it, reusing the same data and rules.'],
    'x.wave.slider': ['ទាញដើម្បីមើលវឌ្ឍនភាពនៃការដាក់ឱ្យប្រើ', 'Drag to move through the rollout'],
    'x.wave.step': ['ជំហានទី {n} ក្នុង {total}', 'Step {n} of {total}'],
    'x.wave.done': ['រួចរាល់', 'done'],
    'x.wave.now': ['កំពុងធ្វើ', 'in progress'],
    'x.wave.wait': ['រង់ចាំ', 'waiting'],
    'x.drill.kicker': ['សាកល្បងដាច់អ៊ីនធឺណិត', 'Offline drill'],
    'x.drill.cardTitle': ['ការលក់ក្នុងជួរ', 'Sales in the queue'],
    'x.drill.salesKept': ['រក្សាក្នុងជួរ', 'Kept in the queue'],
    'x.drill.salesSynced': ['ផ្ញើចុងក្រោយ', 'Sent in the last sync'],
    'x.drill.explain': ['ចុច ផ្តាច់ Wi-Fi លក់សាកល្បងមួយ ហើយភ្ជាប់វិញ។ ចំណូលនៅក្នុងតារាង A កើនឡើងតែពេលផ្ញើរួច។', 'Drop Wi-Fi, ring a test sale, then reconnect. Chart A only moves once the sale has been sent.'],
    'x.drill.ring': ['លក់សាកល្បងមួយ', 'Ring a test sale'],
    'x.drill.s1': ['1 · ផ្តាច់ Wi-Fi', '1 · Drop Wi-Fi'],
    'x.drill.s2': ['2 · លក់សាកល្បង', '2 · Ring a test sale'],
    'x.drill.s3': ['3 · ភ្ជាប់វិញ និងផ្ញើ', '3 · Reconnect and sync'],
    'x.drill.noStock': ['ទឹកបរិសុទ្ធអស់ហើយ សូមកំណត់ទិន្នន័យឡើងវិញនៅទំព័របង្ហាញផ្ទាល់។', 'Mineral water is sold out. Reset the demo data on Live Demos.'],
    'x.drill.rungOnline': ['លក់បាន {usd} ហើយផ្ញើភ្លាម', 'Sold {usd} and uploaded at once'],
    'x.drill.rungQueued': ['លក់បាន {usd} ហើយរក្សាទុកក្នុងជួរ', 'Sold {usd} and kept in the queue'],
    'x.hw.ready': ['មានរួចរាល់', 'We have it'],
    'x.hw.progress': ['រួចរាល់ {n} ក្នុង {total}', '{n} of {total} ready'],
    'x.hw.printerSpec': ['ក្រដាស 80mm តាម USB ឬ LAN', '80mm paper over USB or LAN'],
    'x.hw.scannerSpec': ['អានបាកូដ EAN-13 និង QR បានលឿន', 'Reads EAN-13 barcodes and QR codes'],
    'x.hw.khqrSpec': ['ឈរដែលបង្ហាញកូដ KHQR របស់ហាងអ្នក', "A stand that shows your shop's KHQR code"],
    'x.hw.touchSpec': ['អេក្រង់ 15 អ៊ីញ ឬថេប្លេត', 'A 15-inch screen or a tablet'],
    'x.hw.drawerSpec': ['បើកតាមម៉ាស៊ីនបោះពុម្ពតាមខ្សែ RJ11', 'Opens from the printer over RJ11'],

    'x.studio.kicker': ['ស្ទូឌីយោ', 'Studio'],
    'x.own.kicker': ['ការធានាទិន្នន័យ', 'Data guarantee'],
    'x.own.1': ['នាំទិន្នន័យចេញបានគ្រប់ពេល', 'Export your data at any time'],
    'x.own.2': ['គ្មានកិច្ចសន្យាចងអ្នកទុក', 'No contract that locks you in'],
    'x.own.3': ['សម្រង់តម្លៃមកក្រោយការពិភាក្សា', 'A quote comes after the consultation'],
    'x.chips.title': ['ប្រភេទហាងរបស់អ្នក', 'Your type of shop'],
    'x.loan.counts': ['បង់ទាន់ពេល {onTime} · យឺតយ៉ាវ {overdue}', 'On time {onTime} · Overdue {overdue}'],
    'x.loan.kmLabel': ['សារភាសាខ្មែរ', 'Khmer message'],
    'x.loan.enLabel': ['សារភាសាអង់គ្លេស', 'English message']
  };
  /* EXTRAS:END */

  Object.keys(PAIRS).forEach(function (k) {
    I18N.dict.km[k] = PAIRS[k][0];
    I18N.dict.en[k] = PAIRS[k][1];
  });

  /* ===================================================================== helpers */
  var doc = document;
  var page = (doc.body && doc.body.getAttribute('data-page')) || 'index';
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function $(sel, root) {
    return (root || doc).querySelector(sel);
  }
  function $$(sel, root) {
    return Array.prototype.slice.call((root || doc).querySelectorAll(sel));
  }
  function t(key, vars, lang) {
    return I18N.t(key, vars, lang);
  }
  function lang() {
    return I18N.getLang();
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function usd(n) {
    return I18N.formatUsd(n);
  }
  function khr(n) {
    return I18N.formatKhrAmount(n);
  }
  function commas(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function rate() {
    return ENG.getRate();
  }
  function pick(km, en) {
    return lang() === 'km' ? km : en;
  }
  function on(root, type, sel, fn) {
    root.addEventListener(type, function (e) {
      var el = e.target && e.target.closest ? e.target.closest(sel) : null;
      if (el && root.contains(el)) fn(el, e);
    });
  }
  function keepFocus(container, fn) {
    var a = doc.activeElement;
    var key = a && container.contains(a) ? a.getAttribute('data-key') : null;
    fn();
    if (key) {
      var again = container.querySelector('[data-key="' + key + '"]');
      if (again) again.focus();
    }
  }

  /* ===================================================================== branches (sample data around the live demo store) */
  var BASE_USD = [120.5, 168.25, 96, 84.75, 132.4, 215.6, 342.8, 276.3];
  var BASE_ORD = [8, 11, 6, 5, 9, 14, 23, 19];
  var BRANCHES = [
    { id: 'ttp', km: 'ទួលទំពូង', en: 'Toul Tom Poung', w: 1, c: '#2563EB' },
    { id: 'bkk', km: 'បឹងកេងកង', en: 'Boeng Keng Kang', w: 0.78, c: '#0F172A' },
    { id: 'ss', km: 'សែនសុខ', en: 'Sen Sok', w: 0.61, c: '#0F766E' },
    { id: 'ca', km: 'ច្បារអំពៅ', en: 'Chbar Ampov', w: 0.44, c: '#B45309' }
  ];
  var ui = { on: { ttp: true, bkk: true, ss: true, ca: true }, focus: null };

  function bname(b) {
    return pick(b.km, b.en);
  }
  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function netData() {
    var A = ENG.getChartAData();
    var series = BRANCHES.map(function (b, bi) {
      var pts = A.points.map(function (p, i) {
        if (b.id === 'ttp') return { hour: p.hour, usd: p.usd, orders: p.orders, isRush: p.isRush };
        var f = b.w * (1 + 0.07 * Math.sin(i * 1.7 + bi * 2.1));
        return { hour: p.hour, usd: round2(BASE_USD[i] * f), orders: Math.max(1, Math.round(BASE_ORD[i] * f)), isRush: p.isRush };
      });
      var tu = 0;
      var to = 0;
      pts.forEach(function (p) {
        tu += p.usd;
        to += p.orders;
      });
      return { b: b, pts: pts, totalUsd: round2(tu), orders: to };
    });
    var totalUsd = 0;
    var totalOrders = 0;
    series.forEach(function (s) {
      totalUsd += s.totalUsd;
      totalOrders += s.orders;
    });
    var hourTotals = A.points.map(function (p, i) {
      return series.reduce(function (a, s) {
        return a + s.pts[i].usd;
      }, 0);
    });
    var peak = 0;
    hourTotals.forEach(function (v, i) {
      if (v > hourTotals[peak]) peak = i;
    });
    return {
      A: A,
      rate: A.rate,
      hours: A.points.map(function (p) {
        return p.hour;
      }),
      series: series,
      totalUsd: round2(totalUsd),
      totalKhr: I18N.roundKhr100(totalUsd * A.rate),
      totalOrders: totalOrders,
      hourTotals: hourTotals,
      peakHour: A.points[peak].hour
    };
  }

  function niceScale(max) {
    var mag = Math.pow(10, Math.floor(Math.log(max) / Math.LN10));
    var n = max / mag;
    var step = (n <= 1 ? 0.2 : n <= 2 ? 0.5 : n <= 5 ? 1 : 2) * mag;
    var cnt = Math.ceil(max / step - 1e-9);
    return { step: step, n: cnt, max: step * cnt };
  }

  /* ===================================================================== tiles: staggered scale-in */
  function initReveal() {
    var tiles = $$('.tile[data-reveal]');
    function show(el, i) {
      if (i) el.style.transitionDelay = i * 70 + 'ms';
      el.classList.add('is-in');
      window.setTimeout(function () {
        el.style.transitionDelay = '';
      }, 800 + (i || 0) * 70);
    }
    if (reduce || !('IntersectionObserver' in window)) {
      tiles.forEach(function (el) {
        el.classList.add('is-in');
      });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        var vis = entries
          .filter(function (e) {
            return e.isIntersecting;
          })
          .sort(function (a, b) {
            return a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left;
          });
        vis.forEach(function (e, i) {
          show(e.target, Math.min(i, 8));
          io.unobserve(e.target);
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -4% 0px' }
    );
    tiles.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ===================================================================== KPI count-up (requestAnimationFrame) */
  function fmtCount(kind, v) {
    switch (kind) {
      case 'usd':
        return I18N.formatUsd(v);
      case 'usd0':
        return '$' + commas(Math.round(v));
      case 'khr':
        return I18N.formatKhrAmount(v);
      case 'pct':
        return Math.round(v) + '%';
      default:
        return commas(Math.round(v));
    }
  }
  function animateCount(el, to) {
    var kind = el.getAttribute('data-count');
    var from = el._v || 0;
    if (el._raf) window.cancelAnimationFrame(el._raf);
    if (reduce || from === to) {
      el._v = to;
      el.textContent = fmtCount(kind, to);
      return;
    }
    var t0 = null;
    var dur = 900;
    function step(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      el._v = from + (to - from) * e;
      el.textContent = fmtCount(kind, el._v);
      if (p < 1) {
        el._raf = window.requestAnimationFrame(step);
      } else {
        el._v = to;
        el.textContent = fmtCount(kind, to);
      }
    }
    el._raf = window.requestAnimationFrame(step);
  }
  var countIO = null;
  function setCount(el, value) {
    el._target = value;
    if (el._seen) animateCount(el, value);
    else if (!countIO) {
      el._seen = true;
      animateCount(el, value);
    }
  }
  function initCounts() {
    if (reduce || !('IntersectionObserver' in window)) return;
    countIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          var el = e.target;
          el._seen = true;
          animateCount(el, el._target || 0);
          countIO.unobserve(el);
        });
      },
      { threshold: 0.6 }
    );
    $$('[data-count]').forEach(function (el) {
      el.textContent = fmtCount(el.getAttribute('data-count'), 0);
      countIO.observe(el);
    });
  }

  function kpiValues() {
    var d = netData();
    var B = ENG.getChartBData();
    var C = ENG.getChartCData();
    var st = ENG.getState();
    return {
      totalUsd: d.totalUsd,
      totalKhr: d.totalKhr,
      totalOrders: d.totalOrders,
      liveUsd: d.A.liveUsd,
      liveOrders: d.A.liveOrders,
      reductionPct: B.reductionPct,
      savedUsd: B.savedUsd,
      overdue: C.loan.overdue,
      lowCount: C.stock.lowCount,
      blockedTotal: B.blocked.total,
      queueCount: st.retail.offlineQueue.length,
      syncedCount: st.retail.lastSync ? st.retail.lastSync.count : 0
    };
  }
  function updateKpis() {
    var v = kpiValues();
    $$('[data-kpi]').forEach(function (el) {
      var k = el.getAttribute('data-kpi');
      if (v[k] != null) setCount(el, v[k]);
    });
    $$('[data-live-orders]').forEach(function (el) {
      el.textContent = String(v.liveOrders);
    });
  }

  /* ===================================================================== charts */
  var tipsBound = new WeakSet();
  function bindTips(plot, tip) {
    if (tipsBound.has(plot)) return;
    tipsBound.add(plot);
    function show(g) {
      tip.innerHTML = g.getAttribute('data-tip') || '';
      tip.classList.add('is-on');
      var pr = plot.getBoundingClientRect();
      var gr = g.getBoundingClientRect();
      var tw = tip.offsetWidth;
      var left = gr.left - pr.left + gr.width / 2 - tw / 2;
      left = Math.max(0, Math.min(pr.width - tw, left));
      tip.style.left = left + 'px';
      tip.style.top = '-6px';
    }
    function hide() {
      tip.classList.remove('is-on');
    }
    plot.addEventListener('pointerover', function (e) {
      var g = e.target.closest ? e.target.closest('.hit-g') : null;
      if (g) show(g);
    });
    plot.addEventListener('pointerleave', hide);
    plot.addEventListener('focusin', function (e) {
      var g = e.target.closest ? e.target.closest('.hit-g') : null;
      if (g) show(g);
    });
    plot.addEventListener('focusout', hide);
  }

  function skeleton(mount, withLegend) {
    if (mount._parts) return mount._parts;
    mount.innerHTML =
      (withLegend ? '<div class="legend" data-role="legend"></div>' : '') +
      '<div class="plot mt-3" data-role="plot"><div data-role="svg"></div><div class="chart-tip" data-role="tip" aria-hidden="true"></div></div>' +
      '<p class="mt-2 text-sm font-semibold text-ink2" data-role="note"></p>';
    var parts = {
      legend: $('[data-role="legend"]', mount),
      plot: $('[data-role="plot"]', mount),
      svg: $('[data-role="svg"]', mount),
      tip: $('[data-role="tip"]', mount),
      note: $('[data-role="note"]', mount)
    };
    bindTips(parts.plot, parts.tip);
    mount._parts = parts;
    return parts;
  }

  /* ---- Chart A: stacked hourly sales by branch */
  function renderChartA(mount) {
    var s = skeleton(mount, true);
    var d = netData();
    var w = Math.max(240, Math.floor(s.plot.clientWidth || mount.clientWidth || 320));
    var h = w < 480 ? 230 : 270;
    var m = { l: 46, r: 8, t: 16, b: 30 };
    var pw = w - m.l - m.r;
    var ph = h - m.t - m.b;
    var vis = d.series.filter(function (x) {
      return ui.on[x.b.id];
    });
    var totals = d.hours.map(function (_, i) {
      return vis.reduce(function (a, x) {
        return a + x.pts[i].usd;
      }, 0);
    });
    var sc = niceScale(Math.max.apply(null, totals.concat([1])));
    var band = pw / d.hours.length;
    var bw = Math.min(44, band * 0.64);
    var svg = '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" role="group" aria-label="' + esc(t('charts.a.title')) + '">';
    for (var k = 0; k <= sc.n; k++) {
      var v = k * sc.step;
      var y = m.t + ph - (v / sc.max) * ph;
      svg += '<line class="grid-line" x1="' + m.l + '" x2="' + (w - m.r) + '" y1="' + y + '" y2="' + y + '" />';
      svg += '<text class="ax" x="' + (m.l - 6) + '" y="' + (y + 4) + '" text-anchor="end">$' + Math.round(v) + '</text>';
    }
    d.hours.forEach(function (hour, i) {
      var x0 = m.l + band * i;
      var bx = x0 + (band - bw) / 2;
      var pt0 = d.series[0].pts[i];
      var tipHtml = '<div>' + esc(t('charts.a.tooltip', { hour: hour, usd: usd(totals[i]), khr: khr(totals[i] * d.rate), orders: t('charts.a.orders', { n: vis.reduce(function (a, x) { return a + x.pts[i].orders; }, 0) }) })) + '</div>';
      if (pt0.isRush) tipHtml += '<div>' + esc(t('x.chartA.rush')) + '</div>';
      vis.forEach(function (x) {
        tipHtml += '<div><span class="swatch" style="background:' + x.b.c + ';outline:1px solid #fff"></span> ' + esc(bname(x.b)) + ': <b>' + usd(x.pts[i].usd) + '</b></div>';
      });
      var aria = t('charts.a.aria', { hour: hour, usd: usd(totals[i]), khr: khr(totals[i] * d.rate), orders: t('charts.a.orders', { n: vis.reduce(function (a, x) { return a + x.pts[i].orders; }, 0) }) });
      svg += '<g class="hit-g" tabindex="0" role="img" data-tip="' + esc(tipHtml) + '" aria-label="' + esc(aria) + '">';
      if (pt0.isRush) svg += '<rect x="' + x0 + '" y="' + m.t + '" width="' + band + '" height="' + ph + '" fill="#EFF6FF" />';
      svg += '<rect class="bar-hit" x="' + x0 + '" y="' + m.t + '" width="' + band + '" height="' + ph + '" />';
      var acc = 0;
      vis.forEach(function (x) {
        var segH = (x.pts[i].usd / sc.max) * ph;
        var yy = m.t + ph - ((acc + x.pts[i].usd) / sc.max) * ph;
        acc += x.pts[i].usd;
        var dim = ui.focus && ui.focus !== x.b.id;
        svg += '<rect class="chart-bar" style="--i:' + i + '" x="' + bx + '" y="' + yy + '" width="' + bw + '" height="' + Math.max(0, segH - 1) + '" rx="2" fill="' + x.b.c + '" fill-opacity="' + (dim ? 0.22 : 1) + '" />';
      });
      var label = band < 44 ? hour.slice(0, 2) : hour;
      svg += '<text class="ax' + (pt0.isRush ? ' ax-strong' : '') + '" x="' + (x0 + band / 2) + '" y="' + (h - 10) + '" text-anchor="middle">' + label + '</text>';
      svg += '</g>';
    });
    svg += '</svg>';
    s.svg.innerHTML = svg;
    keepFocus(s.legend, function () {
      s.legend.innerHTML = d.series
        .map(function (x) {
          return '<button type="button" data-key="' + x.b.id + '" data-legend="' + x.b.id + '" aria-pressed="' + (ui.on[x.b.id] ? 'true' : 'false') + '"><span class="swatch" style="background:' + x.b.c + '"></span>' + esc(bname(x.b)) + '</button>';
        })
        .join('');
    });
    s.note.textContent = t('x.chartA.peak', { hour: d.peakHour });
  }

  /* ---- sparklines (multi-series) */
  function renderSpark(mount) {
    var d = netData();
    var w = Math.max(80, Math.floor(mount.clientWidth || 200));
    var h = Math.max(40, Math.floor(mount.clientHeight || 56));
    var pad = 4;
    var kind = mount.getAttribute('data-spark');
    var n = d.hours.length;
    function px(i) {
      return pad + (i * (w - pad * 2)) / (n - 1);
    }
    var svg = '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true" focusable="false">';
    if (kind === 'orders') {
      var ords = d.hours.map(function (_, i) {
        return d.series.reduce(function (a, s) {
          return a + s.pts[i].orders;
        }, 0);
      });
      var mx = Math.max.apply(null, ords);
      var pts = ords.map(function (o, i) {
        return [px(i), h - pad - (o / mx) * (h - pad * 2)];
      });
      var path = pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
      svg += '<polygon points="' + pad + ',' + (h - pad) + ' ' + path + ' ' + (w - pad) + ',' + (h - pad) + '" fill="#EFF6FF" />';
      svg += '<polyline class="spark-line" pathLength="1" points="' + path + '" stroke="#2563EB" />';
      var rushI = d.series[0].pts.findIndex(function (p) { return p.isRush; });
      if (rushI > -1) svg += '<circle cx="' + pts[rushI][0] + '" cy="' + pts[rushI][1] + '" r="4" fill="#DC2626" stroke="#fff" stroke-width="2" />';
    } else {
      var vis = d.series.filter(function (x) {
        return ui.on[x.b.id];
      });
      var all = [];
      vis.forEach(function (x) {
        x.pts.forEach(function (p) {
          all.push(p.usd);
        });
      });
      var max = Math.max.apply(null, all.concat([1]));
      vis.forEach(function (x) {
        var dim = ui.focus && ui.focus !== x.b.id;
        var line = x.pts
          .map(function (p, i) {
            return px(i).toFixed(1) + ',' + (h - pad - (p.usd / max) * (h - pad * 2)).toFixed(1);
          })
          .join(' ');
        svg += '<polyline class="spark-line" pathLength="1" points="' + line + '" stroke="' + x.b.c + '" stroke-opacity="' + (dim ? 0.25 : 1) + '" />';
      });
    }
    svg += '</svg>';
    mount.innerHTML = svg;
  }

  /* ---- branch comparison bars */
  function renderBranchBars(mount) {
    var d = netData();
    var max = Math.max.apply(null, d.series.map(function (s) { return s.totalUsd; }));
    keepFocus(mount, function () {
      mount.innerHTML = d.series
        .map(function (s) {
          var pct = Math.round((s.totalUsd / d.totalUsd) * 100);
          return (
            '<button type="button" class="brow" data-key="' + s.b.id + '" data-branch="' + s.b.id + '" aria-pressed="' + (ui.focus === s.b.id ? 'true' : 'false') + '">' +
            '<span class="brow-head"><span class="inline-flex items-center gap-2"><span class="swatch" style="background:' + s.b.c + '"></span>' + esc(bname(s.b)) + '</span><span class="mono">' + usd(s.totalUsd) + '</span></span>' +
            '<span class="brow-track"><span class="brow-fill block" style="background:' + s.b.c + ';transform:scaleX(' + (s.totalUsd / max).toFixed(3) + ')"></span></span>' +
            '<span class="text-xs text-ink2">' + esc(t('x.branches.share', { pct: pct })) + ' · ' + esc(t('charts.a.orders', { n: s.orders })) + '</span>' +
            '</button>'
          );
        })
        .join('');
    });
  }

  /* ---- Chart B: shrinkage before vs after */
  function renderChartB(mount) {
    var s = skeleton(mount, true);
    var B = ENG.getChartBData();
    var w = Math.max(240, Math.floor(s.plot.clientWidth || mount.clientWidth || 320));
    var rowH = 64;
    var h = B.categories.length * rowH + 4;
    var valW = 52;
    var maxW = w - valW;
    var svg = '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" role="group" aria-label="' + esc(t('charts.b.title')) + '">';
    B.categories.forEach(function (c, i) {
      var y0 = i * rowH;
      var label = t('charts.b.' + c.key);
      var bw1 = Math.max(2, (c.beforeUsd / B.maxUsd) * maxW);
      var bw2 = Math.max(2, (c.afterUsd / B.maxUsd) * maxW);
      var tipHtml =
        '<div><b>' + esc(label) + '</b></div>' +
        '<div>' + esc(t('charts.b.tooltip', { label: label, series: t('charts.b.before'), usd: usd(c.beforeUsd) })) + '</div>' +
        '<div>' + esc(t('charts.b.tooltip', { label: label, series: t('charts.b.after'), usd: usd(c.afterUsd) })) + '</div>';
      svg += '<g class="hit-g" tabindex="0" role="img" data-tip="' + esc(tipHtml) + '" aria-label="' + esc(label + ': ' + t('charts.b.before') + ' ' + usd(c.beforeUsd) + ', ' + t('charts.b.after') + ' ' + usd(c.afterUsd)) + '">';
      svg += '<rect class="bar-hit" x="0" y="' + y0 + '" width="' + w + '" height="' + (rowH - 4) + '" rx="8" />';
      svg += '<text class="ax ax-strong" x="0" y="' + (y0 + 14) + '">' + esc(label) + '</text>';
      svg += '<rect class="chart-hbar" style="--i:' + i + '" x="0" y="' + (y0 + 22) + '" width="' + bw1 + '" height="12" rx="3" fill="#DC2626" />';
      svg += '<text class="ax" x="' + (bw1 + 6) + '" y="' + (y0 + 32) + '">' + usd(c.beforeUsd).replace('.00', '') + '</text>';
      svg += '<rect class="chart-hbar" style="--i:' + (i + 0.5) + '" x="0" y="' + (y0 + 38) + '" width="' + bw2 + '" height="12" rx="3" fill="#15803D" />';
      svg += '<text class="ax" x="' + (bw2 + 6) + '" y="' + (y0 + 48) + '">' + usd(c.afterUsd).replace('.00', '') + '</text>';
      svg += '</g>';
    });
    svg += '</svg>';
    s.svg.innerHTML = svg;
    s.legend.innerHTML =
      '<span class="badge"><span class="swatch" style="background:#DC2626"></span>' + esc(t('charts.b.before')) + '</span>' +
      '<span class="badge"><span class="swatch" style="background:#15803D"></span>' + esc(t('charts.b.after')) + '</span>';
    s.note.textContent = usd(B.totalBeforeUsd).replace('.00', '') + ' → ' + usd(B.totalAfterUsd).replace('.00', '') + ' (−' + B.reductionPct + '%) · ' + t('solutions.chartB.blocked', { n: B.blocked.total });
  }

  /* ---- Chart C: loan ring + low-stock stacked bar */
  function renderChartC(mount) {
    var C = ENG.getChartCData();
    var R = 54;
    var circ = 2 * Math.PI * R;
    var total = Math.max(1, C.loan.total);
    var a = (C.loan.onTime / total) * circ;
    var b = (C.loan.overdue / total) * circ;
    var ring =
      '<svg width="148" height="148" viewBox="0 0 148 148" role="img" aria-label="' + esc(t('charts.c.aria', { onTime: C.loan.onTime, overdue: C.loan.overdue, low: C.stock.lowCount })) + '">' +
      '<g transform="rotate(-90 74 74)">' +
      '<circle cx="74" cy="74" r="' + R + '" fill="none" stroke="#E2E8F0" stroke-width="14" />' +
      '<circle class="ring-seg" cx="74" cy="74" r="' + R + '" stroke="#15803D" stroke-dasharray="' + a.toFixed(2) + ' ' + circ.toFixed(2) + '" />' +
      '<circle class="ring-seg" cx="74" cy="74" r="' + R + '" stroke="#DC2626" stroke-dasharray="' + b.toFixed(2) + ' ' + circ.toFixed(2) + '" stroke-dashoffset="' + (-a).toFixed(2) + '" />' +
      '</g>' +
      '<text x="74" y="76" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="22" font-weight="600" fill="#0F172A">' + C.loan.overduePct + '%</text>' +
      '<text x="74" y="94" text-anchor="middle" class="ax">' + esc(t('demos.loan.overdue')) + '</text>' +
      '</svg>';
    var sw = Math.max(200, Math.floor(mount.clientWidth || 300));
    var healthy = C.stock.healthyCount;
    var low = C.stock.lowCount;
    var tot = Math.max(1, C.stock.total);
    var hw = (healthy / tot) * sw;
    var stack =
      '<svg width="' + sw + '" height="26" viewBox="0 0 ' + sw + ' 26" role="img" aria-label="' + esc(t('charts.c.lowStock') + ': ' + t('charts.c.lowStockCount', { n: low })) + '">' +
      '<rect class="chart-hbar" x="0" y="4" width="' + Math.max(0, hw - 2) + '" height="18" rx="4" fill="#15803D" />' +
      '<rect class="chart-hbar" style="--i:1" x="' + hw + '" y="4" width="' + Math.max(0, sw - hw) + '" height="18" rx="4" fill="#DC2626" />' +
      '</svg>';
    var items = C.stock.lowItems
      .map(function (it) {
        return '<li class="flex items-center justify-between gap-2 text-sm"><span>' + esc(pick(it.nameKm, it.nameEn)) + '</span><span class="badge badge-coral mono">' + it.stock + '</span></li>';
      })
      .join('');
    mount.innerHTML =
      '<div class="flex flex-wrap items-center gap-5">' +
      '<div class="plot">' + ring + '</div>' +
      '<ul class="grid gap-2 text-sm">' +
      '<li class="flex items-center gap-2"><span class="swatch" style="background:#15803D"></span>' + esc(t('charts.c.onTime')) + ': <b class="mono">' + C.loan.onTime + '</b></li>' +
      '<li class="flex items-center gap-2"><span class="swatch" style="background:#DC2626"></span>' + esc(t('charts.c.overdue')) + ': <b class="mono">' + C.loan.overdue + '</b></li>' +
      '<li class="text-ink2">' + esc(t('charts.c.loans', { n: C.loan.total })) + '</li>' +
      '</ul></div>' +
      '<div class="mt-5"><p class="kpi-label">' + esc(t('charts.c.lowStock')) + ' · ' + esc(t('charts.c.lowStockCount', { n: low })) + '</p>' +
      '<div class="mt-1">' + stack + '</div>' +
      '<ul class="mt-2 grid gap-1">' + (items || '<li class="text-sm text-ink2">' + esc(t('charts.noData')) + '</li>') + '</ul></div>';
  }

  var chartIO = null;
  function renderMount(mount) {
    var type = mount.getAttribute('data-chart');
    if (type === 'a') renderChartA(mount);
    else if (type === 'spark') renderSpark(mount);
    else if (type === 'branch-bars') renderBranchBars(mount);
    else if (type === 'b') renderChartB(mount);
    else if (type === 'c') renderChartC(mount);
    mount._w = mount.clientWidth;
  }
  function renderCharts() {
    $$('[data-chart]').forEach(renderMount);
  }
  function initCharts() {
    var mounts = $$('[data-chart]');
    mounts.forEach(function (m) {
      m.classList.add('chart-ready');
    });
    renderCharts();
    if (reduce || !('IntersectionObserver' in window)) {
      mounts.forEach(function (m) {
        m.classList.add('chart-in');
      });
    } else {
      chartIO = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) {
              e.target.classList.add('chart-in');
              chartIO.unobserve(e.target);
            }
          });
        },
        { threshold: 0.2 }
      );
      mounts.forEach(function (m) {
        chartIO.observe(m);
      });
    }
    if ('ResizeObserver' in window) {
      var ro = new ResizeObserver(function (entries) {
        entries.forEach(function (e) {
          var m = e.target;
          if (Math.abs((m._w || 0) - m.clientWidth) > 2 && m.clientWidth > 0) renderMount(m);
        });
      });
      mounts.forEach(function (m) {
        ro.observe(m);
      });
    }
    doc.addEventListener('click', function (e) {
      var lg = e.target.closest ? e.target.closest('[data-legend]') : null;
      if (lg) {
        var id = lg.getAttribute('data-legend');
        var onCount = Object.keys(ui.on).filter(function (k) { return ui.on[k]; }).length;
        if (ui.on[id] && onCount === 1) return;
        ui.on[id] = !ui.on[id];
        if (!ui.on[id] && ui.focus === id) ui.focus = null;
        renderCharts();
        return;
      }
      var br = e.target.closest ? e.target.closest('[data-branch]') : null;
      if (br) {
        var bid = br.getAttribute('data-branch');
        ui.focus = ui.focus === bid ? null : bid;
        ui.on[bid] = true;
        renderCharts();
      }
    });
  }

  /* ===================================================================== chrome: menu, scroll-spy, title, live region */
  function initChrome() {
    var header = $('#site-header');
    var btn = $('#menu-btn');
    function setMenu(open) {
      if (!header || !btn) return;
      header.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      var key = open ? 'nav.menuClose' : 'nav.menuOpen';
      btn.setAttribute('data-i18n-aria', key);
      btn.setAttribute('aria-label', t(key));
    }
    if (btn) {
      btn.addEventListener('click', function () {
        setMenu(!header.classList.contains('is-open'));
      });
      doc.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && header.classList.contains('is-open')) {
          setMenu(false);
          btn.focus();
        }
      });
      on(header, 'click', '.pnav a', function () {
        setMenu(false);
      });
      window.addEventListener('resize', function () {
        if (window.innerWidth >= 1024) setMenu(false);
      });
    }

    var links = $$('#subnav a');
    var map = {};
    links.forEach(function (a) {
      var id = (a.getAttribute('href') || '').replace('#', '');
      var sec = id ? doc.getElementById(id) : null;
      if (sec) map[id] = a;
    });
    function activate(id) {
      links.forEach(function (a) {
        var is = a === map[id];
        a.classList.toggle('is-active', is);
        if (is) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
        if (is && a.scrollIntoView && a.parentElement.scrollWidth > a.parentElement.clientWidth) {
          var p = a.parentElement;
          p.scrollLeft = a.offsetLeft - 16;
        }
      });
    }
    var ids = Object.keys(map);
    if (ids.length) {
      activate(ids[0]);
      if ('IntersectionObserver' in window) {
        var spy = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (e) {
              if (e.isIntersecting) activate(e.target.id);
            });
          },
          { rootMargin: '-30% 0px -60% 0px' }
        );
        ids.forEach(function (id) {
          spy.observe(doc.getElementById(id));
        });
      }
    }

    var live = doc.createElement('div');
    live.className = 'sr-only';
    live.setAttribute('role', 'status');
    live.setAttribute('aria-live', 'polite');
    live.id = 'chart-live';
    doc.body.appendChild(live);
  }
  function announceCharts() {
    var live = $('#chart-live');
    if (live) live.textContent = t('charts.updated') + ' ' + Date.now() % 10;
  }
  function setTitle() {
    doc.title = t('x.title.' + page);
    var meta = $('meta[name="description"]');
    if (meta) meta.setAttribute('content', t('x.desc.' + page));
  }

  /* ===================================================================== receipts (80mm, always bilingual) */
  function bi(key, vars) {
    return esc(t(key, vars, 'km')) + ' / ' + esc(t(key, vars, 'en'));
  }
  var shownReceipt = {};
  function receiptHTML(r, mountId) {
    if (!r) return '<p class="text-sm text-ink2">' + esc(t('receipt.empty')) + '</p>';
    var isNew = shownReceipt[mountId] !== r.id;
    shownReceipt[mountId] = r.id;
    var h = '<div class="receipt' + (isNew ? ' receipt-in' : '') + '">';
    h += '<div class="r-center"><b>' + esc(t('receipt.shop', null, 'km')) + '</b><br /><b>' + esc(t('receipt.shop', null, 'en')) + '</b><br /><span class="r-sub">' + esc(t('receipt.address', null, 'km')) + ' · ' + esc(t('receipt.address', null, 'en')) + '</span></div>';
    h += '<div class="r-rule"></div>';
    h += '<div class="r-row"><span>' + bi('receipt.order') + '</span><b>' + esc(r.id) + '</b></div>';
    h += '<div class="r-row"><span>' + bi('receipt.date') + '</span><span>' + esc(r.timeLabel) + '</span></div>';
    h += '<div class="r-rule"></div>';
    r.lines.forEach(function (l) {
      h += '<div class="r-row"><span>' + l.qty + ' × ' + esc(l.nameKm) + '</span><span>' + usd(l.lineUsd) + '</span></div>';
      h += '<div class="r-sub">' + esc(l.nameEn) + ' @ ' + usd(l.unitUsd) + '</div>';
      if (l.size) {
        h += '<div class="r-sub">' + esc(t('receipt.size', null, 'km')) + ' ' + esc(l.size) + ' · ' + esc(t('receipt.ice', null, 'km')) + ' ' + esc(l.ice) + ' · ' + esc(t('receipt.sugar', null, 'km')) + ' ' + esc(l.sugar) + '</div>';
        h += '<div class="r-sub">' + esc(t('receipt.size', null, 'en')) + ' ' + esc(l.size) + ' · ' + esc(t('receipt.ice', null, 'en')) + ' ' + esc(l.ice) + ' · ' + esc(t('receipt.sugar', null, 'en')) + ' ' + esc(l.sugar) + '</div>';
      }
    });
    h += '<div class="r-rule"></div>';
    h += '<div class="r-row"><span>' + bi('receipt.subtotal') + '</span><span>' + usd(r.subtotalUsd) + '</span></div>';
    if (r.discountPct > 0) h += '<div class="r-row"><span>' + bi('receipt.discount') + ' ' + r.discountPct + '%</span><span>-' + usd(r.discountUsd) + '</span></div>';
    h += '<div class="r-row"><b>' + bi('receipt.total') + '</b><b>' + usd(r.totalUsd) + '</b></div>';
    h += '<div class="r-row"><b>' + bi('receipt.totalKhr') + '</b><b>' + khr(r.totalKhr) + '</b></div>';
    h += '<div class="r-sub">' + bi('receipt.rounding') + ' · ' + bi('receipt.rate', { rate: commas(r.rate) }) + '</div>';
    h += '<div class="r-rule"></div>';
    h += '<div class="r-row"><span>' + bi('receipt.payment') + '</span><span>' + bi(r.paymentMethod === 'khqr' ? 'receipt.khqr' : 'receipt.cash') + '</span></div>';
    if (r.khqrRef) h += '<div class="r-row"><span>' + bi('khqr.ref') + '</span><span>' + esc(r.khqrRef) + '</span></div>';
    if (r.paymentMethod === 'cash') {
      h += '<div class="r-row"><span>' + bi('receipt.tendered') + '</span><span>' + usd(r.tenderUsd) + (r.tenderKhr ? ' + ' + khr(r.tenderKhr) : '') + '</span></div>';
      if (r.changeKhr > 0) h += '<div class="r-row"><span>' + bi('receipt.change') + '</span><span>' + khr(r.changeKhr) + '</span></div>';
    }
    if (r.status === 'queued') h += '<div class="r-center mt-1"><b>' + bi('receipt.queued') + '</b></div>';
    h += '<div class="r-rule"></div><div class="r-center r-sub">' + esc(t('receipt.thanks', null, 'km')) + '<br />' + esc(t('receipt.thanks', null, 'en')) + '</div>';
    return h + '</div>';
  }

  /* ===================================================================== demos: status helper */
  var status = {};
  function setStatus(id, key, cls, vars) {
    status[id] = key ? { key: key, cls: cls, vars: vars } : null;
    paintStatus(id);
  }
  function paintStatus(id) {
    var el = doc.getElementById(id);
    if (!el) return;
    var s = status[id];
    el.className = 'status-line ' + (s ? 'status-' + s.cls : '');
    el.textContent = s ? t(s.key, s.vars) : '';
  }

  /* ---- coffee */
  function segSync(id, attr, value) {
    $$('#' + id + ' [' + attr + ']').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute(attr) === String(value) ? 'true' : 'false');
    });
  }
  function renderCoffee() {
    var menu = $('#cf-menu');
    if (!menu) return;
    var st = ENG.getState();
    var c = st.coffee;
    var d = st.derived.coffee;
    menu.innerHTML = c.items
      .map(function (it) {
        return '<button type="button" class="item-btn" data-add="' + it.id + '"><span class="item-name">' + esc(pick(it.nameKm, it.nameEn)) + '</span><span class="item-meta">' + usd(it.priceUsd) + ' · ' + khr(it.priceUsd * rate()) + '</span></button>';
      })
      .join('');
    segSync('cf-size', 'data-val', c.draft.size);
    segSync('cf-ice', 'data-val', c.draft.ice);
    segSync('cf-sugar', 'data-val', c.draft.sugar);
    segSync('cf-pay', 'data-val', c.paymentMethod);
    var cart = $('#cf-cart');
    cart.innerHTML = c.cart.length
      ? c.cart
          .map(function (l) {
            var mods = l.size ? ' · ' + l.size + (l.ice ? ' · ' + t('demos.coffee.ice') + ' ' + l.ice : '') + (l.sugar ? ' · ' + t('demos.coffee.sugar') + ' ' + l.sugar : '') : '';
            return '<div class="line-row"><span class="min-w-0">' + l.qty + ' × ' + esc(pick(l.nameKm, l.nameEn)) + '<span class="block text-xs text-ink2">' + esc(mods.replace(/^ · /, '')) + '</span></span><span class="inline-flex items-center gap-1"><span class="mono">' + usd(l.unitUsd * l.qty) + '</span><button type="button" class="btn btn-ghost btn-sm !px-3" data-rm="' + esc(l.id) + '" aria-label="' + esc(t('demos.coffee.remove') + ' ' + pick(l.nameKm, l.nameEn)) + '">−</button></span></div>';
          })
          .join('')
      : '<p class="text-sm text-ink2">' + esc(t('demos.coffee.empty')) + '</p>';
    var tot = '<div><span>' + esc(t('demos.coffee.total')) + '</span><span class="mono grand">' + usd(d.totalUsd) + '</span></div>';
    tot += '<div><span>' + esc(t('demos.coffee.totalKhr')) + '</span><span class="mono">' + khr(d.totalKhr) + '</span></div>';
    tot += '<div class="text-xs text-ink2"><span>' + esc(t('demos.coffee.rounding', { rate: commas(d.rate) })) + '</span></div>';
    $('#cf-totals').innerHTML = tot;
    var tender = $('#cf-tender');
    tender.hidden = c.paymentMethod === 'khqr';
    var u = $('#cf-usd');
    var k = $('#cf-khr');
    if (doc.activeElement !== u) u.value = c.tenderUsd ? c.tenderUsd : '';
    if (doc.activeElement !== k) k.value = c.tenderKhr ? c.tenderKhr : '';
    var ch = $('#cf-change');
    if (c.paymentMethod === 'khqr') {
      ch.textContent = c.khqrStatus === 'verified' ? t('khqr.verified') : t('demos.coffee.pending');
    } else if (d.totalUsd > 0) {
      ch.textContent = d.shortKhr > 0 ? t('demos.coffee.insufficient') + ': ' + khr(d.shortKhr) : t('demos.coffee.changeKhr') + ': ' + khr(d.changeKhr) + ' (' + usd(d.changeUsd) + ')';
    } else {
      ch.textContent = '';
    }
    $('#cf-receipt').innerHTML = receiptHTML(c.lastReceipt, 'cf');
    paintStatus('cf-status');
  }

  function qrSvg(seedStr) {
    var N = 25;
    var seed = 7;
    for (var i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
    function rnd() {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    }
    var cell = 6;
    var size = N * cell;
    function finder(x, y) {
      return '<rect x="' + x * cell + '" y="' + y * cell + '" width="' + 7 * cell + '" height="' + 7 * cell + '" fill="#0F172A" /><rect x="' + (x + 1) * cell + '" y="' + (y + 1) * cell + '" width="' + 5 * cell + '" height="' + 5 * cell + '" fill="#fff" /><rect x="' + (x + 2) * cell + '" y="' + (y + 2) * cell + '" width="' + 3 * cell + '" height="' + 3 * cell + '" fill="#0F172A" />';
    }
    var s = '<svg width="168" height="168" viewBox="-6 -6 ' + (size + 12) + ' ' + (size + 12) + '" role="img" aria-label="' + esc(t('khqr.qrAria')) + '"><rect x="-6" y="-6" width="' + (size + 12) + '" height="' + (size + 12) + '" fill="#fff" />';
    for (var y = 0; y < N; y++) {
      for (var x = 0; x < N; x++) {
        var inF = (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9);
        if (!inF && rnd() > 0.52) s += '<rect x="' + x * cell + '" y="' + y * cell + '" width="' + cell + '" height="' + cell + '" fill="#0F172A" />';
      }
    }
    s += finder(0, 0) + finder(N - 7, 0) + finder(0, N - 7);
    s += '<rect x="' + (size / 2 - 14) + '" y="' + (size / 2 - 14) + '" width="28" height="28" rx="6" fill="#DC2626" /><text x="' + size / 2 + '" y="' + (size / 2 + 5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">KH</text></svg>';
    return s;
  }
  function renderKhqr() {
    var dlg = $('#khqr-dialog');
    if (!dlg) return;
    var c = ENG.getState().coffee;
    if (!c.khqr) return;
    $('#khqr-qr').innerHTML = qrSvg(c.khqr.ref);
    $('#khqr-usd').textContent = usd(c.khqr.amountUsd);
    $('#khqr-khr').textContent = khr(c.khqr.amountKhr);
    $('#khqr-ref').textContent = c.khqr.ref;
    var ok = c.khqrStatus === 'verified';
    var st = $('#khqr-status');
    st.textContent = ok ? t('khqr.verified') : t('khqr.waiting');
    st.className = 'mt-3 status-line ' + (ok ? 'status-ok' : 'status-info');
    $('#khqr-verify').hidden = ok;
    $('#khqr-confirm').hidden = !ok;
    $('#khqr-pulse').style.display = ok ? 'none' : '';
  }
  function openKhqr() {
    var dlg = $('#khqr-dialog');
    renderKhqr();
    if (dlg.open) return;
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', '');
    var v = $('#khqr-verify');
    if (v && !v.hidden) v.focus();
  }
  function closeKhqr() {
    var dlg = $('#khqr-dialog');
    if (dlg.open) {
      if (typeof dlg.close === 'function') dlg.close();
      else dlg.removeAttribute('open');
    }
  }
  function finishCoffee(res) {
    if (res.ok) setStatus('cf-status', 'demos.coffee.done', 'ok', { n: res.receipt.orderNo });
    else if (res.reason === 'insufficient') setStatus('cf-status', 'demos.coffee.insufficient', 'bad');
    else if (res.reason === 'empty') setStatus('cf-status', 'demos.coffee.cartEmpty', 'bad');
    else if (res.reason === 'khqr-pending') {
      setStatus('cf-status', 'demos.coffee.pending', 'info');
      openKhqr();
    }
  }
  function initCoffee() {
    if (!$('#cf-menu')) return;
    on(doc, 'click', '[data-add]', function (el) {
      setStatus('cf-status', null);
      ENG.addCoffeeItem(el.getAttribute('data-add'));
    });
    on(doc, 'click', '#cf-size [data-val]', function (el) {
      ENG.setCoffeeDraft({ size: el.getAttribute('data-val') });
    });
    on(doc, 'click', '#cf-ice [data-val]', function (el) {
      ENG.setCoffeeDraft({ ice: el.getAttribute('data-val') });
    });
    on(doc, 'click', '#cf-sugar [data-val]', function (el) {
      ENG.setCoffeeDraft({ sugar: el.getAttribute('data-val') });
    });
    on(doc, 'click', '[data-rm]', function (el) {
      ENG.removeCoffeeItem(el.getAttribute('data-rm'));
    });
    on(doc, 'click', '#cf-pay [data-val]', function (el) {
      setStatus('cf-status', null);
      ENG.setPaymentMethod(el.getAttribute('data-val'));
    });
    function tender() {
      ENG.setCoffeeTender(parseFloat($('#cf-usd').value) || 0, parseInt($('#cf-khr').value, 10) || 0);
    }
    $('#cf-usd').addEventListener('input', tender);
    $('#cf-khr').addEventListener('input', tender);
    $('#cf-exact').addEventListener('click', function () {
      ENG.setCoffeeTenderExact();
    });
    $('#cf-complete').addEventListener('click', function () {
      finishCoffee(ENG.completeCoffeeOrder());
    });
    $('#khqr-verify').addEventListener('click', function () {
      ENG.verifyKhqrPayment();
      $('#khqr-confirm').focus();
    });
    $('#khqr-confirm').addEventListener('click', function () {
      var res = ENG.completeCoffeeOrder();
      closeKhqr();
      finishCoffee(res);
    });
    $('#khqr-cancel').addEventListener('click', function () {
      ENG.cancelKhqrPayment();
      closeKhqr();
      setStatus('cf-status', null);
    });
    $('#khqr-dialog').addEventListener('cancel', function () {
      ENG.cancelKhqrPayment();
    });
  }

  /* ---- retail */
  function renderRetail() {
    var items = $('#rt-items');
    if (!items) return;
    var st = ENG.getState();
    var r = st.retail;
    items.innerHTML = r.skus
      .map(function (s) {
        var label = s.stock <= 0 ? t('demos.retail.stockOut') : s.stock <= ENG.lowStockThreshold ? t('demos.retail.stockLow', { n: s.stock }) : t('demos.retail.stock', { n: s.stock });
        var low = s.stock <= ENG.lowStockThreshold;
        return '<button type="button" class="item-btn" data-sku="' + s.id + '"' + (s.stock <= 0 ? ' disabled' : '') + '><span class="item-name">' + esc(pick(s.nameKm, s.nameEn)) + '</span><span class="item-meta">' + usd(s.priceUsd) + ' · <span class="' + (low ? 'status-bad font-semibold' : '') + '">' + esc(label) + '</span></span></button>';
      })
      .join('');
    $('#rt-cart').innerHTML = r.cart.length
      ? r.cart
          .map(function (l) {
            return '<div class="line-row"><span class="min-w-0">' + l.qty + ' × ' + esc(pick(l.nameKm, l.nameEn)) + '</span><span class="inline-flex items-center gap-1"><span class="mono">' + usd(l.unitUsd * l.qty) + '</span><button type="button" class="btn btn-ghost btn-sm !px-3" data-void="' + l.skuId + '" aria-label="' + esc(t('demos.retail.voidLine') + ' ' + pick(l.nameKm, l.nameEn)) + '">−</button></span></div>';
          })
          .join('')
      : '<p class="text-sm text-ink2">' + esc(t('demos.retail.empty')) + '</p>';
    segSync('rt-discount', 'data-val', r.discountPct);
    var d = st.derived.retail;
    var tot = '<div><span>' + esc(t('demos.retail.subtotal')) + '</span><span class="mono">' + usd(d.subtotalUsd) + '</span></div>';
    if (d.discountPct > 0) tot += '<div><span>' + esc(t('demos.retail.discountAmt')) + ' (' + d.discountPct + '%)</span><span class="mono">-' + usd(d.discountUsd) + '</span></div>';
    tot += '<div><span>' + esc(t('demos.retail.total')) + '</span><span class="mono grand">' + usd(d.totalUsd) + '</span></div>';
    tot += '<div><span>' + esc(t('demos.coffee.totalKhr')) + '</span><span class="mono">' + khr(d.totalKhr) + '</span></div>';
    $('#rt-totals').innerHTML = tot;
    $('#rt-pin').hidden = !r.pendingAction;
    var w = $('#rt-wifi');
    w.setAttribute('aria-pressed', r.offlineMode ? 'true' : 'false');
    var q = r.offlineQueue.length;
    $('#rt-queue').innerHTML =
      '<span class="badge ' + (r.offlineMode ? 'badge-coral' : 'badge-safe') + '">' + esc(r.offlineMode ? t('demos.retail.offline') : t('demos.retail.online')) + '</span> ' +
      esc(q ? t('demos.retail.queue', { n: q }) : t('demos.retail.queueEmpty'));
    $('#rt-sync').disabled = q === 0 && !r.offlineMode;
    $('#rt-receipt').innerHTML = receiptHTML(r.lastReceipt, 'rt');
    paintStatus('rt-status');
  }
  function initRetail() {
    if (!$('#rt-items')) return;
    on(doc, 'click', '[data-sku]', function (el) {
      setStatus('rt-status', null);
      var res = ENG.addRetailSku(el.getAttribute('data-sku'));
      if (!res.ok && res.reason === 'out-of-stock') setStatus('rt-status', 'demos.retail.outOfStock', 'bad');
    });
    on(doc, 'click', '[data-void]', function (el) {
      var res = ENG.removeRetailSku(el.getAttribute('data-void'));
      if (!res.ok && res.reason === 'pin-required') {
        setStatus('rt-status', 'demos.retail.blocked', 'bad');
        var p = $('#rt-pin-input');
        if (p) p.focus();
      }
    });
    on(doc, 'click', '#rt-discount [data-val]', function (el) {
      var res = ENG.requestDiscount(parseInt(el.getAttribute('data-val'), 10));
      if (!res.ok && res.reason === 'pin-required') {
        setStatus('rt-status', 'demos.retail.blocked', 'bad');
        $('#rt-pin-input').focus();
      } else setStatus('rt-status', null);
    });
    function approve() {
      var res = ENG.verifyManagerPin($('#rt-pin-input').value);
      $('#rt-pin-input').value = '';
      if (res.ok) setStatus('rt-status', 'demos.retail.pinOk', 'ok');
      else setStatus('rt-status', 'demos.retail.pinWrong', 'bad');
    }
    $('#rt-pin-ok').addEventListener('click', approve);
    $('#rt-pin-input').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        approve();
      }
    });
    $('#rt-pin-cancel').addEventListener('click', function () {
      ENG.cancelPendingAction();
      setStatus('rt-status', null);
    });
    $('#rt-wifi').addEventListener('click', function () {
      var res = ENG.toggleOfflineMode();
      if (res.synced) setStatus('rt-status', 'demos.retail.synced', 'ok', { n: res.synced });
      else setStatus('rt-status', null);
    });
    $('#rt-sync').addEventListener('click', function () {
      var res = ENG.syncOfflineQueue();
      setStatus('rt-status', 'demos.retail.synced', 'ok', { n: res.count || 0 });
    });
    $('#rt-complete').addEventListener('click', function () {
      var res = ENG.completeRetailOrder();
      if (res.ok) setStatus('rt-status', res.queued ? 'demos.retail.queued' : 'demos.retail.done', res.queued ? 'info' : 'ok', { n: res.receipt.orderNo });
      else setStatus('rt-status', 'demos.coffee.cartEmpty', 'bad');
    });
  }

  /* ---- loan */
  function alertBubbles(p) {
    return (
      '<p class="kpi-label mb-1">' + esc(t('demos.loan.alertTitle')) + '</p>' +
      '<p class="text-xs text-ink2">' + esc(t('x.loan.kmLabel')) + '</p><div class="bubble mb-2">' + esc(p.textKm) + '</div>' +
      '<p class="text-xs text-ink2">' + esc(t('x.loan.enLabel')) + '</p><div class="bubble">' + esc(p.textEn) + '</div>' +
      '<p class="mt-2 text-sm font-semibold status-ok">' + esc(t('demos.loan.alertSent')) + '</p>'
    );
  }
  function renderLoan() {
    var tb = $('#ln-table tbody');
    if (!tb) return;
    var st = ENG.getState();
    var L = st.loan;
    var S = ENG.getLoanSchedule();
    var p = $('#ln-principal');
    var tm = $('#ln-term');
    var rt = $('#ln-rate');
    if (doc.activeElement !== p) p.value = L.principalUsd;
    if (doc.activeElement !== tm) tm.value = L.termMonths;
    if (doc.activeElement !== rt) rt.value = L.monthlyRatePct;
    $('#ln-principal-out').textContent = usd(L.principalUsd);
    $('#ln-term-out').textContent = t('demos.loan.months', { n: L.termMonths });
    segSync('ln-method', 'data-val', L.method);
    $('#ln-summary').innerHTML =
      '<div><span>' + esc(t('demos.loan.monthly')) + '</span><span class="mono grand">' + usd(S.monthlyPaymentUsd) + '</span></div>' +
      '<div><span></span><span class="mono">' + khr(S.monthlyPaymentKhr) + '</span></div>' +
      '<div><span>' + esc(t('demos.loan.totalInterest')) + '</span><span class="mono">' + usd(S.totalInterestUsd) + ' · ' + khr(S.totalInterestKhr) + '</span></div>' +
      '<div><span>' + esc(t('demos.loan.totalRepay')) + '</span><span class="mono">' + usd(S.totalRepayUsd) + '</span></div>';
    tb.innerHTML = S.rows
      .map(function (r) {
        return '<tr><td>' + r.month + '</td><td>' + usd(r.paymentUsd) + '</td><td>' + khr(r.paymentKhr) + '</td><td>' + usd(r.principalUsd) + '</td><td>' + usd(r.interestUsd) + '</td><td>' + usd(r.balanceUsd) + '</td></tr>';
      })
      .join('');
    var tk = '<div class="receipt"><div class="r-center"><b>' + esc(t('receipt.pawnTicket', null, 'km')) + '</b><br /><b>' + esc(t('receipt.pawnTicket', null, 'en')) + '</b></div><div class="r-rule"></div>';
    tk += '<div class="r-row"><span>' + bi('demos.loan.collateral') + '</span></div><div class="r-sub">' + esc(t('demos.loan.collateralValue', null, 'km')) + '<br />' + esc(t('demos.loan.collateralValue', null, 'en')) + '</div>';
    tk += '<div class="r-rule"></div>';
    tk += '<div class="r-row"><span>' + bi('demos.loan.principal') + '</span><b>' + usd(L.principalUsd) + '</b></div>';
    tk += '<div class="r-row"><span>' + bi('demos.loan.term') + '</span><span>' + L.termMonths + '</span></div>';
    tk += '<div class="r-row"><span>' + bi('demos.loan.monthly') + '</span><b>' + usd(S.monthlyPaymentUsd) + '</b></div>';
    tk += '<div class="r-row"><span></span><span>' + khr(S.monthlyPaymentKhr) + '</span></div>';
    tk += '<div class="r-rule"></div><div class="r-center"><b>' + bi(L.day1Simulated ? 'demos.loan.overdue' : 'demos.loan.onTime') + '</b></div></div>';
    $('#ln-ticket').innerHTML = tk;
    $('#ln-counts').textContent = t('x.loan.counts', { onTime: L.onTimeCount, overdue: L.overdueCount });
    $('#ln-alert').innerHTML = L.overdueAlertPreview ? alertBubbles(L.overdueAlertPreview) : '<p class="text-sm text-ink2">' + esc(t('demos.loan.alertEmpty')) + '</p>';
  }
  function initLoan() {
    if (!$('#ln-table')) return;
    $('#ln-principal').addEventListener('input', function (e) {
      ENG.updateLoanParams({ principalUsd: e.target.value });
    });
    $('#ln-term').addEventListener('input', function (e) {
      ENG.updateLoanParams({ termMonths: e.target.value });
    });
    $('#ln-rate').addEventListener('input', function (e) {
      if (e.target.value !== '') ENG.updateLoanParams({ monthlyRatePct: e.target.value });
    });
    on(doc, 'click', '#ln-method [data-val]', function (el) {
      ENG.updateLoanParams({ method: el.getAttribute('data-val') });
    });
    $('#ln-sim').addEventListener('click', function () {
      ENG.simulateDay1Overdue();
    });
  }

  function initReset() {
    var b = $('#demo-reset');
    if (!b) return;
    b.addEventListener('click', function () {
      ENG.resetDemoState();
      status = {};
      shownReceipt = {};
      var s = $('#demo-reset-status');
      s.textContent = t('demos.resetDone');
      renderDemos();
    });
  }
  function renderDemos() {
    renderCoffee();
    renderRetail();
    renderLoan();
    renderKhqr();
  }

  /* ===================================================================== solutions */
  var logItems = [];
  function logEvent(key, vars) {
    var d = new Date();
    var hh = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2) + ':' + ('0' + d.getSeconds()).slice(-2);
    logItems.unshift({ key: key, vars: vars, time: hh });
    renderLog();
  }
  function renderLog() {
    var ol = $('#sx-log');
    if (!ol) return;
    ol.innerHTML = logItems.length
      ? logItems
          .slice(0, 8)
          .map(function (i) {
            return '<li class="flex gap-3 items-baseline border-b border-line pb-2"><span class="mono text-xs text-ink2">' + i.time + '</span><span>' + esc(t(i.key, i.vars)) + '</span></li>';
          })
          .join('')
      : '<li class="text-ink2">' + esc(t('x.log.empty')) + '</li>';
  }
  var matrixView = 'before';
  function renderMatrix() {
    var tb = $('#sx-matrix tbody');
    if (!tb) return;
    var B = ENG.getChartBData();
    var keys = ['discount', 'void', 'stock', 'cash'];
    var colTotals = [0, 0, 0, 0];
    var grand = 0;
    var rows = BRANCHES.map(function (b) {
      var rowTotal = 0;
      var cells = keys
        .map(function (k, ci) {
          var cat = B.categories.filter(function (c) { return c.key === k; })[0];
          var v = Math.round((matrixView === 'before' ? cat.beforeUsd : cat.afterUsd) * b.w);
          colTotals[ci] += v;
          rowTotal += v;
          return '<td class="heat' + (matrixView === 'after' ? ' heat-ok' : '') + '" style="--h:' + (v / B.maxUsd).toFixed(2) + '">$' + commas(v) + '</td>';
        })
        .join('');
      grand += rowTotal;
      return '<tr><th scope="row" class="font-semibold">' + esc(bname(b)) + '</th>' + cells + '<td class="font-semibold">$' + commas(rowTotal) + '</td></tr>';
    });
    rows.push('<tr><th scope="row" class="font-semibold">' + esc(t('x.matrix.total')) + '</th>' + colTotals.map(function (v) { return '<td class="font-semibold">$' + commas(v) + '</td>'; }).join('') + '<td class="font-semibold">$' + commas(grand) + '</td></tr>');
    tb.innerHTML = rows.join('');
    tb.className = 'mono';
    $$('#sx-view [data-val]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-val') === matrixView ? 'true' : 'false');
    });
  }
  function renderBlocked() {
    var el = $('#sx-blocked');
    if (!el) return;
    el.textContent = t('solutions.chartB.blocked', { n: ENG.getChartBData().blocked.total });
  }
  var outState = {};
  function setOut(id, html, cls) {
    outState[id] = { html: html, cls: cls };
    paintOut(id);
  }
  function paintOut(id) {
    var el = doc.getElementById(id);
    var o = outState[id];
    if (!el || !o) return;
    el.className = 'text-sm min-h-[3rem] ' + (o.cls ? 'status-' + o.cls + ' font-semibold' : '');
    el.innerHTML = typeof o.html === 'function' ? o.html() : o.html;
  }
  function initSolutions() {
    if (!$('#sx-matrix')) return;
    on(doc, 'click', '#sx-view [data-val]', function (el) {
      matrixView = el.getAttribute('data-val');
      renderMatrix();
    });
    $('#sx-discount-btn').addEventListener('click', function () {
      var res = ENG.requestDiscount(15);
      if (res.ok) {
        ENG.requestDiscount(0);
        setOut('sx-discount-out', function () { return esc(t('demos.retail.pinOk')); }, 'info');
      } else {
        ENG.cancelPendingAction();
        setOut('sx-discount-out', function () { return esc(t('solutions.discount.blocked')); }, 'ok');
        logEvent('x.log.discount');
      }
    });
    $('#sx-overdue-btn').addEventListener('click', function () {
      var res = ENG.simulateDay1Overdue();
      setOut('sx-overdue-out', function () {
        var p = ENG.getState().loan.overdueAlertPreview;
        return '<span class="status-ok font-semibold">' + esc(t('solutions.overdue.sent')) + '</span><div class="bubble mt-2">' + esc(pick(p.textKm, p.textEn)) + '</div>';
      });
      logEvent('x.log.overdue');
      return res;
    });
    $('#sx-transfer-btn').addEventListener('click', function () {
      setOut('sx-transfer-out', function () { return esc(t('solutions.transfer.done')); }, 'ok');
      logEvent('x.log.transfer');
    });
    $('#sx-close-btn').addEventListener('click', function () {
      var raw = $('#sx-close-input').value;
      if (raw === '') {
        setOut('sx-close-out', function () { return esc(t('x.close.need')); }, 'bad');
        return;
      }
      var counted = Math.max(0, parseFloat(raw) || 0);
      var expected = 842.5;
      var gap = round2(counted - expected);
      var gapTxt = (gap > 0 ? '+' : '') + usd(gap);
      setOut('sx-close-out', function () { return esc(t('x.close.result', { counted: usd(counted), expected: usd(expected), gap: gapTxt })); }, gap === 0 ? 'ok' : 'info');
      logEvent('x.log.close', { gap: gapTxt });
    });
    renderMatrix();
    renderLog();
    renderBlocked();
  }

  /* ===================================================================== rollout */
  var waveStep = 0;
  var STAGES = ['day1', 'day4', 'day8', 'live'];
  function renderWave() {
    var wrap = $('#ro-wave');
    if (!wrap) return;
    var total = 7;
    $('#ro-wave-step').textContent = t('x.wave.step', { n: waveStep + 1, total: total });
    wrap.innerHTML = BRANCHES.map(function (b, bi) {
      var idx = waveStep - bi;
      var chips = STAGES.map(function (s, j) {
        var state = idx < 0 ? 'wait' : j < idx ? 'done' : j === idx ? 'now' : 'wait';
        if (idx >= STAGES.length) state = 'done';
        var cls = state === 'done' ? 'is-done' : state === 'now' ? 'is-now' : '';
        var mark = state === 'done' ? '✓ ' : state === 'now' ? '● ' : '';
        return '<span class="step-chip ' + cls + '"><span aria-hidden="true">' + mark + '</span>' + esc(t('rollout.stage.' + s + '.label')) + '<span class="sr-only"> (' + esc(t('x.wave.' + state)) + ')</span></span>';
      }).join('');
      return '<div class="flex flex-wrap items-center gap-2 rounded-pill border border-line p-2"><span class="inline-flex items-center gap-2 min-w-[9.5rem] font-semibold text-sm"><span class="swatch" style="background:' + b.c + '"></span>' + esc(bname(b)) + '</span><span class="flex flex-wrap gap-1.5">' + chips + '</span></div>';
    }).join('');
  }
  function renderDrill() {
    var st = $('#ro-status');
    if (!st) return;
    var r = ENG.getState().retail;
    var q = r.offlineQueue.length;
    $('#ro-wifi').setAttribute('aria-pressed', r.offlineMode ? 'true' : 'false');
    st.className = 'status-line ' + (r.offlineMode ? 'status-bad' : 'status-ok');
    st.textContent = r.offlineMode ? t('demos.retail.offline') : t('demos.retail.online');
    $('#ro-queue').textContent = q ? t('demos.retail.queue', { n: q }) : t('demos.retail.queueEmpty');
    $('#ro-sync').disabled = q === 0 && !r.offlineMode;
    var done1 = r.offlineMode || q > 0 || !!r.lastSync;
    var done2 = q > 0 || !!r.lastSync;
    var done3 = !!r.lastSync && !r.offlineMode && q === 0;
    $('#ro-steps').innerHTML = [['x.drill.s1', done1], ['x.drill.s2', done2], ['x.drill.s3', done3]]
      .map(function (s) {
        return '<span class="step-chip ' + (s[1] ? 'is-done' : '') + '"><span aria-hidden="true">' + (s[1] ? '✓ ' : '') + '</span>' + esc(t(s[0])) + '</span>';
      })
      .join('');
    if (outMsg) $('#ro-msg').textContent = t(outMsg.key, outMsg.vars);
  }
  var outMsg = null;
  var HW_KEY = 'bayon25_hw';
  function hwState() {
    try {
      return JSON.parse(window.localStorage.getItem(HW_KEY) || '{}') || {};
    } catch (e) {
      return {};
    }
  }
  function renderHw() {
    var boxes = $$('[data-hw]');
    if (!boxes.length) return;
    var s = hwState();
    var n = 0;
    boxes.forEach(function (b) {
      b.checked = !!s[b.getAttribute('data-hw')];
      if (b.checked) n++;
    });
    $('#ro-hw-progress').textContent = t('x.hw.progress', { n: n, total: boxes.length });
    $('#ro-hw-bar').style.transform = 'scaleX(' + (n / boxes.length).toFixed(2) + ')';
  }
  function initRollout() {
    if (!$('#ro-wave')) return;
    $('#ro-wave-range').addEventListener('input', function (e) {
      waveStep = parseInt(e.target.value, 10) || 0;
      renderWave();
    });
    $('#ro-wifi').addEventListener('click', function () {
      var res = ENG.toggleOfflineMode();
      outMsg = res.synced ? { key: 'demos.retail.synced', vars: { n: res.synced } } : null;
      if (!outMsg) $('#ro-msg').textContent = '';
    });
    $('#ro-sync').addEventListener('click', function () {
      var res = ENG.syncOfflineQueue();
      outMsg = { key: 'demos.retail.synced', vars: { n: res.count || 0 } };
    });
    $('#ro-ring').addEventListener('click', function () {
      var add = ENG.addRetailSku('mineral-water-case', 1);
      if (!add.ok) {
        outMsg = { key: 'x.drill.noStock' };
        renderDrill();
        return;
      }
      var res = ENG.completeRetailOrder();
      if (res.ok) outMsg = { key: res.queued ? 'x.drill.rungQueued' : 'x.drill.rungOnline', vars: { usd: usd(res.receipt.totalUsd) } };
    });
    on(doc, 'change', '[data-hw]', function () {
      var s = {};
      $$('[data-hw]').forEach(function (b) {
        s[b.getAttribute('data-hw')] = b.checked;
      });
      try {
        window.localStorage.setItem(HW_KEY, JSON.stringify(s));
      } catch (e) {
        /* storage blocked */
      }
      renderHw();
    });
    renderWave();
    renderDrill();
    renderHw();
  }

  /* ===================================================================== contact */
  function initContact() {
    var form = $('#ct-form');
    if (!form) return;
    var name = $('#ct-name');
    var phone = $('#ct-phone');
    var biz = $('#ct-business');
    var need = $('#ct-need');
    var link = $('#ct-tg');
    var err = $('#ct-err');
    function message() {
      var b = biz.value ? t('contact.chip.' + biz.value) : '…';
      return t('contact.form.msgTemplate', { name: name.value.trim() || '…', business: b, phone: phone.value.trim() || '…', need: need.value.trim() || '…' });
    }
    function paint() {
      var msg = message();
      $('#ct-preview').textContent = msg;
      link.setAttribute('href', (CFG.telegramUrl || 'https://t.me/BayonSolution') + '?text=' + encodeURIComponent(msg));
      $$('#ct-chips [data-val]').forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-val') === biz.value ? 'true' : 'false');
      });
    }
    on(doc, 'click', '#ct-chips [data-val]', function (el) {
      biz.value = el.getAttribute('data-val');
      paint();
    });
    [name, phone, biz, need].forEach(function (f) {
      f.addEventListener('input', function () {
        err.textContent = '';
        paint();
      });
      f.addEventListener('change', paint);
    });
    link.addEventListener('click', function (e) {
      if (!name.value.trim() || !phone.value.trim()) {
        e.preventDefault();
        err.textContent = t('contact.form.required');
        (name.value.trim() ? phone : name).focus();
      }
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      link.click();
    });
    window.addEventListener('bayon:langchange', function () {
      if (err.textContent) err.textContent = t('contact.form.required');
    });
    paint();
    ctPaint = paint;
  }
  var ctPaint = null;

  /* ===================================================================== boot */
  function renderPage() {
    if (page === 'demos') renderDemos();
    if (page === 'solutions') {
      renderMatrix();
      renderLog();
      renderBlocked();
      ['sx-discount-out', 'sx-overdue-out', 'sx-transfer-out', 'sx-close-out'].forEach(paintOut);
    }
    if (page === 'rollout') {
      renderWave();
      renderDrill();
      renderHw();
    }
    if (page === 'contact' && ctPaint) ctPaint();
  }

  function boot() {
    doc.documentElement.classList.add('js');
    I18N.applyTranslations();
    setTitle();
    initChrome();
    initCoffee();
    initRetail();
    initLoan();
    initReset();
    initSolutions();
    initRollout();
    initContact();
    initCounts();
    initCharts();
    updateKpis();
    renderPage();
    initReveal();

    ENG.subscribe(function (detail) {
      updateKpis();
      renderCharts();
      renderPage();
      if (detail && detail.type !== 'pageshow') announceCharts();
    });
    window.addEventListener('bayon:langchange', function () {
      setTitle();
      renderCharts();
      renderPage();
      var menuBtn = $('#menu-btn');
      if (menuBtn) menuBtn.setAttribute('aria-label', t(menuBtn.getAttribute('data-i18n-aria')));
    });
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
