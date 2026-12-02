/*
 * BayonSolution · Concept 2.4 · Warm Khmer Café
 * Page behaviour for the five pages. Depends on (loaded first):
 *   shared/bayon-config.js, bayon-2x-i18n.js, bayon-2x-engine.js
 * Everything the shared dictionary does not hold lives in LOCAL_DICT below ([km, en]).
 * Markup contract: data-t / data-t-aria / data-t-ph / data-t-title (local keys),
 * data-act (click actions), data-chart="a|b|c", data-ticket, data-draw, .rise.
 */
(function () {
  'use strict';

  var I18N = window.BAYON_2X_I18N;
  var E = window.BAYON_2X_ENGINE;
  var CFG = window.BAYON_CONFIG || {};
  var root = document.documentElement;
  root.classList.add('js');
  if (!I18N || !E) return;

  /* LOCAL_DICT_START */
  var L = {
    'c.ticket.label': ['សំបុត្របញ្ជា', 'Order ticket'],
    'c.ticket.items': ['{n} មុខ', '{n} items'],
    'c.ticket.empty': ['មិនទាន់មានមុខទំនិញ', 'Nothing on the ticket'],
    'c.ticket.open': ['ទៅបញ្ជរគិតលុយ', 'Open the counter'],
    'c.ticket.sales': ['លក់រួចក្នុងវគ្គនេះ {n}', 'Sold this session: {n}'],

    'c.hero.eyebrow': ['បញ្ជរហាងកាហ្វេ និងហាងលក់រាយ នៅភ្នំពេញ', 'Café and shop counters in Phnom Penh'],
    'c.hero.title': ['គិតលុយគ្រប់កែវកាហ្វេ ជាដុល្លារ រៀល ឬ KHQR សូម្បីម៉ោង 6 ល្ងាច', 'Ring up every cup in dollars, riel or KHQR, even at 6 PM'],
    'c.hero.sub': [
      'ជ្រើសទំហំ ទឹកកក និងស្ករ ហើយបង្កាន់ដៃពីរភាសាកត់ទុកគ្រប់ជម្រើស។ ស្តុកម៉ាត និងសំបុត្របញ្ចាំ ក៏នៅបញ្ជរតែមួយដែរ។',
      'Pick size, ice and sugar and the bilingual receipt records every choice. Mart stock and pawn tickets run at the same counter.'
    ],
    'c.quick.title': ['សាកល្បងភេសជ្ជៈរហ័ស', 'Quick drink tester'],
    'c.quick.hint': ['ចុចភេសជ្ជៈមួយ សំបុត្រនៅខាងលើនឹងកើនឡើងភ្លាម។', 'Tap a drink and the ticket bar above updates at once.'],
    'c.quick.added': ['បានបន្ថែម {name} ទំហំ {size}', 'Added {name}, size {size}'],
    'c.quick.idle': ['មិនទាន់ចុចភេសជ្ជៈទេ', 'No drink tapped yet'],
    'c.quick.total': ['សរុបនៅលើសំបុត្រ', 'On the ticket'],
    'c.quick.checkout': ['បន្តទៅគិតលុយ', 'Continue to checkout'],
    'c.quick.clear': ['សម្អាតសំបុត្រ', 'Clear ticket'],
    'c.home.live.title': ['តារាងផ្ទាល់ពីបញ្ជរ', 'Live from the counter'],
    'c.home.pages.title': ['ជ្រើសផ្នែកដែលអ្នកចង់មើលបន្ត', 'Pick where to look next'],
    'c.home.pillars.title': ['បញ្ជរមួយ សម្រាប់បញ្ហាប្រចាំថ្ងៃ', 'One counter for the daily problems'],

    'c.chart.liveSales': ['ការលក់ថ្មី +{n}', 'New sales +{n}'],
    'c.chart.total': ['សរុបថ្ងៃនេះ', 'Day total'],
    'c.chart.overdueLbl': ['យឺតយ៉ាវ', 'overdue'],
    'c.chart.loansRing': ['ឥណទាន', 'Loans'],
    'c.chart.stockRing': ['ស្តុក', 'Stock'],
    'c.chart.healthy': ['ស្តុកគ្រប់គ្រាន់', 'Stock in good supply'],
    'c.chart.saved': ['សន្សំបាន {usd} ក្នុងមួយខែ ({pct}%)', 'Saves {usd} a month ({pct}%)'],
    'c.chart.rowSaved': ['សន្សំ {usd}', 'saves {usd}'],

    'c.demos.startHere': ['ចាប់ផ្តើមនៅទីនេះ', 'Start here'],
    'c.demos.chartsTitle': ['តារាងទាំងបីកើនឡើងតាមការលក់របស់អ្នក', 'The three charts move with your sales'],
    'c.coffee.mods': ['ជម្រើសសម្រាប់ភេសជ្ជៈបន្ទាប់', 'Modifiers for the next drink'],
    'c.coffee.noMods': ['នំមិនមានជម្រើសទំហំ ឬទឹកកកទេ', 'Pastries take no size or ice'],
    'c.coffee.incAria': ['បន្ថែមមួយ', 'Add one'],
    'c.coffee.decAria': ['ដកមួយ', 'Remove one'],
    'c.coffee.exact': ['ប្រាក់គ្រប់ចំនួន', 'Exact amount'],
    'c.coffee.short': ['ខ្វះ {n}', 'Short by {n}'],
    'c.coffee.khqrIdle': ['KHQR នឹងបើកពេលអ្នកចុចបញ្ចប់ការលក់', 'KHQR opens when you complete the sale'],
    'c.coffee.khqrOk': ['KHQR បានទទួលប្រាក់ហើយ', 'KHQR payment received'],
    'c.coffee.khqrWait': ['កំពុងរង់ចាំ KHQR', 'Waiting for KHQR'],
    'c.coffee.lineMods': ['{size} · ទឹកកក {ice} · ស្ករ {sugar}', '{size} · ice {ice} · sugar {sugar}'],
    'c.coffee.receiptTitle': ['បង្កាន់ដៃ 80mm ពីរភាសា', 'Bilingual 80mm receipt'],

    'c.retail.noDiscount': ['គ្មានការបញ្ចុះតម្លៃ', 'No discount'],
    'c.retail.barcode': ['បាកូដ {code}', 'Barcode {code}'],
    'c.retail.blockedStat': ['ការព្យាយាមដែលត្រូវបានទប់ស្កាត់៖ {n}', 'Attempts blocked: {n}'],
    'c.retail.pinWaiting': ['កំពុងរង់ចាំ PIN អ្នកគ្រប់គ្រង', 'Waiting for the manager PIN'],
    'c.retail.cartHint': ['ចុចទំនិញខាងលើ ដើម្បីដកស្តុកភ្លាម', 'Tap an item above to deduct stock at once'],

    'c.loan.counts': ['បង់ទាន់ពេល {a} · យឺតយ៉ាវ {b}', 'On time {a} · overdue {b}'],
    'c.loan.borrower': ['អ្នកខ្ចី៖ បង សុខា', 'Borrower: Sokha'],
    'c.loan.dueNote': ['បង់ជារៀលបង្គត់ 100 ៛', 'Riel rounded to 100 ៛'],

    'c.sol.mod.title': ['គ្រប់ជម្រើសទៅដល់កែវ', 'Every modifier reaches the cup'],
    'c.sol.mod.body': [
      'ទំហំ ទឹកកក និងស្ករ ត្រូវកត់ជាជម្រើស មិនមែនជាសម្តីស្រែកពាសបារ។ ស្លាកកែវ និងបង្កាន់ដៃបង្ហាញបន្ទាត់ដូចគ្នា។',
      'Size, ice and sugar are stored as choices instead of shouted across the bar. The cup label and the receipt show the same line.'
    ],
    'c.sol.mod.before': ['«ទឹកកកតិច ស្ករតិច» ស្រែកពាសបារ ហើយភ្លេច', '"Less ice, less sugar" shouted across the bar, then forgotten'],
    'c.sol.mod.after': ['ស្លាកកែវបោះពុម្ព៖ L · ទឹកកក 50% · ស្ករ 0%', 'The cup label prints: L · ice 50% · sugar 0%'],
    'c.sol.slip.title': ['ខិតប័ណ្ណទៅបារ និងផ្ទះបាយ', 'Bar and kitchen slips'],
    'c.sol.slip.body': [
      'ភេសជ្ជៈទៅបារ នំទៅផ្ទះបាយ។ ជ្រើសមុខទំនិញ ហើយមើលខិតប័ណ្ណនីមួយៗចេញដាច់ពីគ្នា។',
      'Drinks go to the bar and pastries go to the kitchen. Tick items and watch each slip print on its own.'
    ],
    'c.sol.slip.bar': ['ខិតប័ណ្ណបារ', 'Bar slip'],
    'c.sol.slip.kitchen': ['ខិតប័ណ្ណផ្ទះបាយ', 'Kitchen slip'],
    'c.sol.slip.none': ['គ្មានមុខទំនិញ', 'No items'],
    'c.sol.slip.pick': ['ជ្រើសមុខទំនិញ', 'Choose items'],
    'c.sol.shrink.title': ['ការពារការបាត់បង់នៅបញ្ជរ', 'Shrinkage prevention at the counter'],
    'c.sol.shrink.body': [
      'សាកល្បងបំពានច្បាប់ទាំងបួនខាងក្រោម។ រាល់ការព្យាយាមដែលត្រូវទប់ស្កាត់ ត្រូវបានរាប់ក្នុងតារាងមុន និងក្រោយ។',
      'Try to break the four rules below. Every blocked attempt is counted in the before and after chart.'
    ],
    'c.sol.attempts': ['ការព្យាយាមដែលត្រូវបានទប់ស្កាត់៖ {n}', 'Attempts blocked: {n}'],
    'c.sol.transfer.from': ['ឃ្លាំងកណ្តាល', 'Central warehouse'],
    'c.sol.transfer.to': ['សាខាទួលទំពូង', 'Toul Tom Poung branch'],
    'c.sol.units': ['{n} ឯកតា', '{n} units'],
    'c.sol.transfer.pending': ['រង់ចាំការអនុម័ត', 'Pending approval'],
    'c.sol.close.input': ['ចំនួនលុយដែលរាប់បាន ($)', 'Counted cash ($)'],
    'c.sol.close.submit': ['បិទវេន', 'Close the shift'],
    'c.sol.close.invalid': ['សូមបញ្ចូលចំនួនលុយជាលេខ', 'Enter the counted cash as a number'],
    'c.sol.close.result': [
      'រាប់បាន {counted} ប្រឆាំងនឹងចំនួនប្រព័ន្ធ {expected}។ ភាពខុសគ្នា {gap} ត្រូវបានកត់ត្រា។',
      'Counted {counted} against a system total of {expected}. The gap of {gap} is logged.'
    ],

    'c.roll.rush.title': ['បន្តលក់ក្នុងម៉ោងប្រញាប់ ទោះ Wi-Fi ដាច់', 'Keep selling through the rush when Wi-Fi drops'],
    'c.roll.rush.body': [
      'បិទ Wi-Fi ហើយលក់ទឹកបរិសុទ្ធមួយកេស។ ការលក់ចូលក្នុងជួរ ហើយតារាងលក់មិនកើនរហូតដល់ធ្វើសមកាលកម្ម។',
      'Drop the Wi-Fi and ring a case of water. The sale waits in the queue, and the sales chart holds still until the sync.'
    ],
    'c.roll.test': ['លក់ទឹកបរិសុទ្ធ 1 កេស', 'Ring one case of water'],
    'c.roll.queueList': ['ជួរចាំផ្ញើ', 'Waiting to upload'],
    'c.roll.lastSync': ['ធ្វើសមកាលកម្មចុងក្រោយ៖ {n} បង្កាន់ដៃ ({usd})', 'Last sync: {n} receipts ({usd})'],
    'c.roll.noStock': ['ទឹកបរិសុទ្ធអស់ស្តុក សូមកំណត់ទិន្នន័យឡើងវិញ', 'Water is out of stock. Reset the demo data.'],
    'c.roll.flowTitle': ['បួនដំណាក់កាល ដោយមិនបិទហាង', 'Four stages without closing the shop'],
    'c.hw.printer.spec': ['USB និង LAN កាត់ក្រដាសស្វ័យប្រវត្តិ ក្រដាស 80mm', 'USB and LAN, auto-cutter, 80mm paper'],
    'c.hw.scanner.spec': ['អានបាកូដពីអេក្រង់ទូរស័ព្ទបាន', 'Reads barcodes off phone screens'],
    'c.hw.khqr.spec': ['ដាក់ក្បែរបញ្ជរ ហើយផ្ទៀងផ្ទាត់ក្នុងប្រព័ន្ធ', 'Sits beside the till and is matched inside the system'],
    'c.hw.touch.spec': ['អេក្រង់ធំសម្រាប់ដៃសើម និងចុចលឿន', 'A big screen for wet, quick fingers'],
    'c.hw.drawer.spec': ['បើកពីច្រកថតលុយនៃម៉ាស៊ីនបោះពុម្ព', 'Opens from the printer drawer port'],

    'c.contact.quick': ['ជ្រើសរហ័ស', 'Quick pick'],
    'c.contact.formNote': ['យើងមិនរក្សាទុកអ្វីពីទម្រង់នេះទេ។ សារទៅដល់ Telegram ដោយផ្ទាល់។', 'We store nothing from this form. The message goes straight to Telegram.'],
    'c.contact.labs': ['ក្រុមវិស្វករតូច នៅទួលទំពូង', 'A small engineering team in Toul Tom Poung'],

    'c.cta.title': ['ចង់បានបញ្ជរបែបនេះនៅហាងរបស់អ្នក?', 'Want this counter in your shop?'],
    'c.cta.body': ['ពិភាក្សាជាមួយវិស្វករ ហើយទទួលសម្រង់តម្លៃតាមហាងរបស់អ្នក។', 'Talk to an engineer and get a quote scoped to your shop.']
  };
  /* LOCAL_DICT_END */

  /* ------------------------------------------------------------ helpers */

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(sel, ctx) {
    return (ctx || document).querySelector(sel);
  }

  function $$(sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  }

  function lang() {
    return I18N.getLang();
  }

  function fill(str, vars) {
    if (!vars) return str;
    return str.replace(/\{(\w+)\}/g, function (m, k) {
      return vars[k] != null ? String(vars[k]) : m;
    });
  }

  function tr(key, vars, l) {
    var e = L[key];
    if (e) return fill(e[(l || lang()) === 'en' ? 1 : 0], vars);
    return I18N.t(key, vars, l);
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function usd(n) {
    return I18N.formatUsd(n);
  }

  function khr(n) {
    return I18N.formatKhrAmount(n);
  }

  function pad(n, w) {
    var s = String(n);
    while (s.length < w) s = '0' + s;
    return s;
  }

  function nameOf(o) {
    return lang() === 'km' ? o.nameKm : o.nameEn;
  }

  function altNameOf(o) {
    return lang() === 'km' ? o.nameEn : o.nameKm;
  }

  function clamp(n, lo, hi) {
    return Math.min(hi, Math.max(lo, n));
  }

  function setText(ctx, sel, text) {
    var el = $(sel, ctx);
    if (el && el.textContent !== text) el.textContent = text;
  }

  function setMsg(el, text, tone) {
    if (!el) return;
    el.textContent = text || '';
    if (tone) el.setAttribute('data-tone', tone);
    else el.removeAttribute('data-tone');
  }

  function parseVars(el) {
    var raw = el.getAttribute('data-t-vars');
    if (!raw) return undefined;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return undefined;
    }
  }

  function applyLocal(scope) {
    var ctx = scope || document;
    $$('[data-t]', ctx).forEach(function (el) {
      el.textContent = tr(el.getAttribute('data-t'), parseVars(el));
    });
    $$('[data-t-aria]', ctx).forEach(function (el) {
      el.setAttribute('aria-label', tr(el.getAttribute('data-t-aria'), parseVars(el)));
    });
    $$('[data-t-ph]', ctx).forEach(function (el) {
      el.setAttribute('placeholder', tr(el.getAttribute('data-t-ph'), parseVars(el)));
    });
    $$('[data-t-title]', ctx).forEach(function (el) {
      el.setAttribute('title', tr(el.getAttribute('data-t-title'), parseVars(el)));
    });
  }

  /* ------------------------------------------------------------ chrome: nav, reveal */

  function initNav() {
    var btn = $('[data-menu-btn]');
    var nav = $('[data-mobile-nav]');
    if (!btn || !nav) return;
    function setOpen(open) {
      btn.setAttribute('aria-expanded', String(open));
      nav.hidden = !open;
    }
    btn.addEventListener('click', function () {
      setOpen(btn.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        btn.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024) setOpen(false);
    });
  }

  function initReveal() {
    var rises = $$('.rise');
    var draws = $$('[data-draw]');
    rises.forEach(function (el) {
      var idx = 0;
      var sib = el.previousElementSibling;
      while (sib) {
        if (sib.classList.contains('rise')) idx++;
        sib = sib.previousElementSibling;
      }
      el.style.setProperty('--i', String(Math.min(idx, 5)));
    });
    var all = rises.concat(draws);
    if (!('IntersectionObserver' in window) || reduceMotion) {
      all.forEach(function (el) {
        el.classList.add('is-in');
      });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('is-in');
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -5% 0px' }
    );
    all.forEach(function (el) {
      io.observe(el);
    });
    window.setTimeout(function () {
      all.forEach(function (el) {
        el.classList.add('is-in');
      });
    }, 3500);
  }

  /* ------------------------------------------------------------ sticky order ticket bar */

  function renderTicket() {
    var bars = $$('[data-ticket]');
    if (!bars.length) return;
    var st = E.getState();
    var tot = st.derived.coffee;
    var no = '#' + pad(st.coffee.orderSeq + 1, 4);
    bars.forEach(function (bar) {
      setText(bar, '[data-tk="no"]', no);
      setText(bar, '[data-tk="items"]', tot.itemCount ? tr('c.ticket.items', { n: tot.itemCount }) : tr('c.ticket.empty'));
      setText(bar, '[data-tk="usd"]', usd(tot.totalUsd));
      setText(bar, '[data-tk="khr"]', khr(tot.totalKhr));
      setText(bar, '[data-tk="sales"]', st.liveSales.orders ? tr('c.ticket.sales', { n: st.liveSales.orders }) : '');
    });
  }

  /* ------------------------------------------------------------ chart A: smooth area curve */

  var CA = { W: 800, H: 260, top: 34, bot: 244, pad: 28 };

  function smoothPath(p) {
    var d = 'M' + p[0].x.toFixed(1) + ' ' + p[0].y.toFixed(1);
    for (var i = 0; i < p.length - 1; i++) {
      var p0 = p[i - 1] || p[i];
      var p1 = p[i];
      var p2 = p[i + 1];
      var p3 = p[i + 2] || p2;
      var c1x = p1.x + (p2.x - p0.x) / 6;
      var c1y = p1.y + (p2.y - p0.y) / 6;
      var c2x = p2.x - (p3.x - p1.x) / 6;
      var c2y = p2.y - (p3.y - p1.y) / 6;
      var lo = Math.min(p1.y, p2.y);
      var hi = Math.max(p1.y, p2.y);
      c1y = clamp(c1y, lo, hi);
      c2y = clamp(c2y, lo, hi);
      d += ' C' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ' ' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ' ' + p2.x.toFixed(1) + ' ' + p2.y.toFixed(1);
    }
    return d;
  }

  function ensureBody(host) {
    var body = $('[data-body]', host);
    if (!body) {
      host.innerHTML = '<p class="sr-only-live" aria-live="polite" data-live></p><div data-body></div>';
      body = $('[data-body]', host);
    }
    return body;
  }

  function announce(host, text) {
    var live = $('[data-live]', host);
    if (live) live.textContent = text;
  }

  function tipTextA(p) {
    return I18N.t('charts.a.tooltip', {
      hour: p.hour,
      usd: usd(p.usd),
      khr: khr(p.khr),
      orders: I18N.t('charts.a.orders', { n: p.orders })
    });
  }

  function placeTipA(host, i) {
    var a = host._a;
    var tip = $('[data-tip]', host);
    var plot = $('.chart-a__plot', host);
    if (!a || !tip || !plot) return;
    var p = a.pts[i];
    tip.textContent = tipTextA(p);
    var pw = plot.clientWidth;
    var ph = plot.clientHeight;
    var px = (a.xy[i].x / CA.W) * pw;
    var py = (a.xy[i].y / CA.H) * ph;
    var tw = tip.offsetWidth;
    var th = tip.offsetHeight;
    var left = clamp(px - tw / 2, 0, Math.max(0, pw - tw));
    var top = py - th - 16;
    if (top < 0) top = py + 18;
    if (!tip._placed) {
      tip.style.transition = 'none';
      tip.style.transform = 'translate(' + left.toFixed(1) + 'px,' + top.toFixed(1) + 'px)';
      void tip.offsetWidth;
      tip.style.transition = '';
      tip._placed = true;
    } else {
      tip.style.transform = 'translate(' + left.toFixed(1) + 'px,' + top.toFixed(1) + 'px)';
    }
    $$('.dot', host).forEach(function (d, k) {
      d.classList.toggle('is-active', k === i);
    });
    a.active = i;
  }

  function defaultTipIndex(host) {
    var a = host._a;
    if (!a) return 0;
    for (var i = 0; i < a.pts.length; i++) if (a.pts[i].isRush) return i;
    return a.pts.length - 1;
  }

  var chartAUid = 0;

  function renderChartA() {
    $$('[data-chart="a"]').forEach(function (host) {
      var body = ensureBody(host);
      var first = !host._a;
      var d = E.getChartAData();
      var pts = d.points;
      var n = pts.length;
      var scale = Math.max(100, Math.ceil(d.maxUsd / 100) * 100);
      var xy = pts.map(function (p, i) {
        return {
          x: CA.pad + (i * (CA.W - 2 * CA.pad)) / (n - 1),
          y: CA.bot - (p.usd / scale) * (CA.bot - CA.top)
        };
      });
      var line = smoothPath(xy);
      var area = line + ' L' + xy[n - 1].x.toFixed(1) + ' ' + CA.bot + ' L' + xy[0].x.toFixed(1) + ' ' + CA.bot + ' Z';
      var gid = host._gid || (host._gid = 'ca' + ++chartAUid);
      var grid = '';
      var ylab = '';
      for (var g = 0; g <= 4; g++) {
        var gy = CA.bot - (g / 4) * (CA.bot - CA.top);
        grid += '<line x1="0" x2="' + CA.W + '" y1="' + gy + '" y2="' + gy + '" stroke="#D9CDBB" stroke-width="1.5" stroke-dasharray="4 6" vector-effect="non-scaling-stroke"/>';
        ylab += '<span style="top:' + ((gy / CA.H) * 100).toFixed(2) + '%">$' + (scale * g) / 4 + '</span>';
      }
      var dots = '';
      var xl = '';
      pts.forEach(function (p, i) {
        var lp = ((xy[i].x / CA.W) * 100).toFixed(2);
        var tp = ((xy[i].y / CA.H) * 100).toFixed(2);
        var label = I18N.t('charts.a.aria', {
          hour: p.hour,
          usd: usd(p.usd),
          khr: khr(p.khr),
          orders: I18N.t('charts.a.orders', { n: p.orders })
        });
        dots +=
          '<button type="button" class="dot' + (p.isRush ? ' is-rush' : '') + '" style="left:' + lp + '%;top:' + tp + '%;--i:' + i + '" data-i="' + i + '" aria-label="' + esc(label) + '"></button>';
        xl += '<span style="left:' + lp + '%"><span class="h-full">' + esc(p.hour) + '</span><span class="h-short">' + esc(p.hour.slice(0, 2)) + '</span></span>';
      });
      var live = d.liveOrders > 0 ? '<span class="tag tag--ok">' + esc(tr('c.chart.liveSales', { n: d.liveOrders })) + '</span>' : '<span class="tag">' + esc(I18N.t('charts.live')) + '</span>';
      body.innerHTML =
        '<div class="mb-3 flex flex-wrap items-center justify-between gap-2">' +
        '<p class="mono text-sm"><span class="muted">' + esc(tr('c.chart.total')) + '</span> <strong>' + esc(usd(d.totalUsd)) + '</strong> · ' + esc(khr(d.totalKhr)) + '</p>' + live + '</div>' +
        '<div class="chart-a__plot">' +
        '<div class="chart-a__yaxis" aria-hidden="true">' + ylab + '</div>' +
        '<svg class="chart-a__svg" viewBox="0 0 ' + CA.W + ' ' + CA.H + '" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
        '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C2410C" stop-opacity="0.5"/><stop offset="1" stop-color="#C2410C" stop-opacity="0.03"/></linearGradient></defs>' +
        grid +
        '<path d="' + area + '" fill="url(#' + gid + ')"/>' +
        '<path d="' + line + '" fill="none" stroke="#9A3412" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>' +
        '</svg>' + dots +
        '<div class="pill-tip" data-tip aria-hidden="true"></div>' +
        '</div>' +
        '<div class="chart-a__xaxis" aria-hidden="true">' + xl + '</div>';
      var prevLive = host._a ? host._a.live : d.liveOrders;
      host._a = { pts: pts, xy: xy, active: 0, live: d.liveOrders };
      placeTipA(host, defaultTipIndex(host));
      if (!first && d.liveOrders > prevLive) {
        var rush = $('.dot.is-rush', host);
        if (rush) rush.classList.add('is-bump');
        announce(host, I18N.t('charts.updated') + ' · ' + usd(d.totalUsd));
      }
    });
  }

  function chartAHostOf(el) {
    return el && el.closest ? el.closest('[data-chart="a"]') : null;
  }

  function initChartAEvents() {
    document.addEventListener('pointerover', function (e) {
      var dot = e.target.closest && e.target.closest('[data-chart="a"] .dot');
      if (dot) placeTipA(chartAHostOf(dot), +dot.getAttribute('data-i'));
    });
    document.addEventListener('focusin', function (e) {
      var dot = e.target.closest && e.target.closest('[data-chart="a"] .dot');
      if (dot) placeTipA(chartAHostOf(dot), +dot.getAttribute('data-i'));
    });
    function reset(e) {
      var dot = e.target.closest && e.target.closest('[data-chart="a"] .dot');
      if (!dot) return;
      var rel = e.relatedTarget;
      if (rel && rel.closest && rel.closest('[data-chart="a"] .dot')) return;
      var host = chartAHostOf(dot);
      placeTipA(host, defaultTipIndex(host));
    }
    document.addEventListener('pointerout', reset);
    document.addEventListener('focusout', reset);
    document.addEventListener('keydown', function (e) {
      var dot = e.target.closest && e.target.closest('[data-chart="a"] .dot');
      if (!dot || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
      var host = chartAHostOf(dot);
      var dots = $$('.dot', host);
      var i = dots.indexOf(dot) + (e.key === 'ArrowRight' ? 1 : -1);
      if (dots[i]) {
        e.preventDefault();
        dots[i].focus();
      }
    });
    function refit() {
      $$('[data-chart="a"]').forEach(function (h) {
        if (h._a) placeTipA(h, h._a.active);
      });
    }
    window.addEventListener('resize', refit);
    window.addEventListener('load', refit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);
  }

  /* ------------------------------------------------------------ chart C: donut rings */

  function ringSvg(r, sw, segs) {
    var C = 2 * Math.PI * r;
    var cap = (sw / 2 / C) * 100;
    var gap = 1.8;
    var total = segs.reduce(function (n, s) {
      return n + s.val;
    }, 0);
    var live = segs.filter(function (s) {
      return s.val > 0;
    });
    var out = '<circle cx="100" cy="100" r="' + r + '" fill="none" stroke="#EAE2D6" stroke-width="' + sw + '"/>';
    if (!total) return out;
    var pos = 0;
    segs.forEach(function (s) {
      if (s.val <= 0) return;
      var pct = (s.val / total) * 100;
      var single = live.length === 1;
      var dash = single ? 100 : Math.max(0.5, pct - 2 * cap - gap);
      var off = single ? 0 : -(pos + cap + gap / 2);
      pos += pct;
      out +=
        '<circle class="donut__arc" tabindex="0" role="img" aria-label="' + esc(s.label) + '" data-tip="' + esc(s.label) + '" cx="100" cy="100" r="' + r + '" fill="none" stroke="' + s.color + '" stroke-width="' + sw + '"' +
        ' pathLength="100" stroke-dasharray="' + dash.toFixed(3) + ' ' + (100 - dash).toFixed(3) + '" stroke-dashoffset="' + off.toFixed(3) + '"' +
        ' stroke-linecap="' + (single ? 'butt' : 'round') + '" transform="rotate(-90 100 100)"/>';
    });
    return out;
  }

  function renderChartC() {
    $$('[data-chart="c"]').forEach(function (host) {
      var body = ensureBody(host);
      var d = E.getChartCData();
      var loanSegs = [
        { val: d.loan.onTime, color: '#15803D', label: I18N.t('charts.c.onTime') + ' · ' + I18N.t('charts.c.loans', { n: d.loan.onTime }) },
        { val: d.loan.overdue, color: '#C2410C', label: I18N.t('charts.c.overdue') + ' · ' + I18N.t('charts.c.loans', { n: d.loan.overdue }) }
      ];
      var stockSegs = [
        { val: d.stock.healthyCount, color: '#15803D', label: tr('c.chart.healthy') + ' · ' + I18N.t('charts.c.lowStockCount', { n: d.stock.healthyCount }) },
        { val: d.stock.lowCount, color: '#C2410C', label: I18N.t('charts.c.lowStock') + ' · ' + I18N.t('charts.c.lowStockCount', { n: d.stock.lowCount }) }
      ];
      var summary = I18N.t('charts.c.aria', { onTime: d.loan.onTime, overdue: d.loan.overdue, low: d.stock.lowCount });
      var prev = host._c;
      var lowNames = d.stock.lowItems
        .slice(0, 4)
        .map(function (it) {
          return '<span class="tag tag--warn">' + esc(nameOf(it)) + ' · ' + it.stock + '</span>';
        })
        .join(' ');
      body.innerHTML =
        '<div class="relative pt-12">' +
        '<div class="pill-tip" data-tip-c style="left:50%;top:0;transform:translateX(-50%)" aria-hidden="true">' + esc(summary) + '</div>' +
        '<div class="donut">' +
        '<svg viewBox="0 0 200 200" role="group" aria-label="' + esc(summary) + '">' + ringSvg(84, 18, loanSegs) + ringSvg(56, 18, stockSegs) + '</svg>' +
        '<div class="donut__center"><span class="mono text-3xl font-bold leading-none">' + d.loan.overdue + '</span><span class="text-xs muted">' + esc(tr('c.chart.overdueLbl')) + '</span></div>' +
        '</div></div>' +
        '<ul class="mt-4 grid gap-1 text-sm" style="list-style:none;padding:0;margin:16px 0 0">' +
        '<li class="legend-row"><span class="swatch" style="background:#15803D"></span><span>' + esc(tr('c.chart.loansRing')) + ': ' + esc(I18N.t('charts.c.onTime')) + ' <strong class="mono">' + d.loan.onTime + '</strong></span></li>' +
        '<li class="legend-row"><span class="swatch" style="background:#C2410C"></span><span>' + esc(tr('c.chart.loansRing')) + ': ' + esc(I18N.t('charts.c.overdue')) + ' <strong class="mono">' + d.loan.overdue + '</strong></span></li>' +
        '<li class="legend-row"><span class="swatch" style="background:#15803D;border-radius:50%"></span><span>' + esc(tr('c.chart.stockRing')) + ': ' + esc(tr('c.chart.healthy')) + ' <strong class="mono">' + d.stock.healthyCount + '</strong></span></li>' +
        '<li class="legend-row"><span class="swatch" style="background:#C2410C;border-radius:50%"></span><span>' + esc(tr('c.chart.stockRing')) + ': ' + esc(I18N.t('charts.c.lowStock')) + ' <strong class="mono">' + d.stock.lowCount + '</strong></span></li>' +
        '</ul>' + (lowNames ? '<p class="mt-3 flex flex-wrap gap-2">' + lowNames + '</p>' : '');
      host._c = { overdue: d.loan.overdue, low: d.stock.lowCount, summary: summary };
      if (prev && (prev.overdue !== d.loan.overdue || prev.low !== d.stock.lowCount)) announce(host, I18N.t('charts.updated') + ' · ' + summary);
    });
  }

  function initChartCEvents() {
    function show(e) {
      var arc = e.target.closest && e.target.closest('.donut__arc');
      if (!arc) return;
      var host = arc.closest('[data-chart="c"]');
      var tip = host && $('[data-tip-c]', host);
      if (tip) tip.textContent = arc.getAttribute('data-tip');
    }
    function hide(e) {
      var arc = e.target.closest && e.target.closest('.donut__arc');
      if (!arc) return;
      var host = arc.closest('[data-chart="c"]');
      var tip = host && $('[data-tip-c]', host);
      if (tip && host._c) tip.textContent = host._c.summary;
    }
    document.addEventListener('pointerover', show);
    document.addEventListener('focusin', show);
    document.addEventListener('pointerout', hide);
    document.addEventListener('focusout', hide);
  }

  /* ------------------------------------------------------------ chart B: before / after bars */

  function renderChartB() {
    $$('[data-chart="b"]').forEach(function (host) {
      var body = ensureBody(host);
      var d = E.getChartBData();
      var rows = d.categories
        .map(function (c, i) {
          var label = I18N.t('charts.b.' + c.key);
          var wb = Math.max(8, (c.beforeUsd / d.maxUsd) * 320).toFixed(1);
          var wa = Math.max(8, (c.afterUsd / d.maxUsd) * 320).toFixed(1);
          var tip =
            I18N.t('charts.b.tooltip', { label: label, series: I18N.t('solutions.before'), usd: usd(c.beforeUsd) + ' (' + khr(c.beforeKhr) + ')' }) +
            '\n' +
            I18N.t('charts.b.tooltip', { label: label, series: I18N.t('solutions.after'), usd: usd(c.afterUsd) + ' (' + khr(c.afterKhr) + ')' });
          var aria = label + ': ' + I18N.t('solutions.before') + ' ' + usd(c.beforeUsd) + ', ' + I18N.t('solutions.after') + ' ' + usd(c.afterUsd);
          return (
            '<li class="bchart__row" style="--i:' + i + '">' +
            '<div class="mb-1 flex flex-wrap items-baseline justify-between gap-x-3">' +
            '<span class="font-semibold">' + esc(label) + '</span>' +
            '<span class="mono text-sm"><span style="color:#9A3412">' + esc(usd(c.beforeUsd)) + '</span> → <span style="color:#15803D;font-weight:600">' + esc(usd(c.afterUsd)) + '</span></span></div>' +
            '<button type="button" class="bchart__bar" data-tip-b="' + esc(tip) + '" aria-label="' + esc(aria) + '">' +
            '<svg viewBox="0 0 320 38" aria-hidden="true" focusable="false">' +
            '<rect x="0" y="0" width="320" height="14" rx="7" fill="#EAE2D6"/><rect class="b-fill" x="0" y="0" width="' + wb + '" height="14" rx="7" fill="#C2410C"/>' +
            '<rect x="0" y="22" width="320" height="14" rx="7" fill="#EAE2D6"/><rect class="b-fill" x="0" y="22" width="' + wa + '" height="14" rx="7" fill="#15803D"/>' +
            '</svg></button></li>'
          );
        })
        .join('');
      body.innerHTML =
        '<div class="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">' +
        '<span class="legend-row"><span class="swatch" style="background:#C2410C"></span>' + esc(I18N.t('charts.b.before')) + '</span>' +
        '<span class="legend-row"><span class="swatch" style="background:#15803D"></span>' + esc(I18N.t('charts.b.after')) + '</span></div>' +
        '<div class="relative"><ul style="list-style:none;padding:0;margin:0">' + rows + '</ul>' +
        '<div class="pill-tip" data-tip-bar aria-hidden="true" style="opacity:0;white-space:pre-line"></div></div>' +
        '<div class="mt-5 flex flex-wrap items-center gap-3">' +
        '<span class="tag tag--ok">' + esc(tr('c.chart.saved', { usd: usd(d.savedUsd), pct: d.reductionPct })) + '</span>' +
        '<span class="tag tag--warn">' + esc(tr('c.sol.attempts', { n: d.blocked.total })) + '</span></div>';
      var prev = host._b;
      host._b = d.blocked.total;
      if (prev != null && prev !== d.blocked.total) announce(host, tr('c.sol.attempts', { n: d.blocked.total }));
    });
  }

  function initChartBEvents() {
    function show(e) {
      var bar = e.target.closest && e.target.closest('.bchart__bar');
      if (!bar) return;
      var wrap = bar.closest('[data-chart="b"]');
      var tip = $('[data-tip-bar]', wrap);
      var box = tip.parentNode.getBoundingClientRect();
      var r = bar.getBoundingClientRect();
      tip.textContent = bar.getAttribute('data-tip-b');
      var tw = tip.offsetWidth;
      var left = clamp(r.left - box.left + r.width / 2 - tw / 2, 0, Math.max(0, box.width - tw));
      var top = r.top - box.top - tip.offsetHeight - 6;
      tip.style.transform = 'translate(' + left.toFixed(1) + 'px,' + top.toFixed(1) + 'px)';
      tip.style.opacity = '1';
    }
    function hide(e) {
      var bar = e.target.closest && e.target.closest('.bchart__bar');
      if (!bar) return;
      var tip = $('[data-tip-bar]', bar.closest('[data-chart="b"]'));
      if (tip) tip.style.opacity = '0';
    }
    document.addEventListener('pointerover', show);
    document.addEventListener('focusin', show);
    document.addEventListener('pointerout', hide);
    document.addEventListener('focusout', hide);
  }

  /* ------------------------------------------------------------ 80mm receipt */

  function biRow(key, vars, value, strong) {
    return (
      '<div class="receipt__row' + (strong ? ' font-bold' : '') + '"><span><span class="receipt__km">' + esc(I18N.t(key, vars, 'km')) + '</span><br><span class="receipt__en">' + esc(I18N.t(key, vars, 'en')) + '</span></span><span>' + esc(value) + '</span></div>'
    );
  }

  function dateLabel(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return d.getFullYear() + '-' + pad(d.getMonth() + 1, 2) + '-' + pad(d.getDate(), 2) + ' ' + pad(d.getHours(), 2) + ':' + pad(d.getMinutes(), 2);
  }

  function receiptHtml(rc) {
    var rows = rc.lines
      .map(function (l) {
        var mods = '';
        if (l.size && l.ice) {
          mods =
            '<div class="receipt__km" style="font-size:11.5px">' + esc(fill(L['c.coffee.lineMods'][0], { size: l.size, ice: l.ice, sugar: l.sugar })) + '</div>' +
            '<div class="receipt__en" style="font-size:11.5px">' + esc(fill(L['c.coffee.lineMods'][1], { size: l.size, ice: l.ice, sugar: l.sugar })) + '</div>';
        }
        return (
          '<div class="receipt__km">' + esc(l.nameKm) + '</div><div class="receipt__en">' + esc(l.nameEn) + '</div>' + mods +
          '<div class="receipt__row"><span>' + l.qty + ' × ' + esc(usd(l.unitUsd)) + '</span><span>' + esc(usd(l.lineUsd)) + '</span></div>'
        );
      })
      .join('<hr class="receipt__rule" style="border-top-style:dotted">');
    var round = rc.roundingKhr ? Math.round(rc.roundingKhr) : 0;
    var pay = '';
    if (rc.paymentMethod === 'khqr') {
      pay += biRow('receipt.payment', null, I18N.t('receipt.khqr', null, 'en'));
      if (rc.khqrRef) pay += '<div class="receipt__row"><span>' + esc(I18N.t('khqr.ref', null, 'en')) + '</span><span>' + esc(rc.khqrRef) + '</span></div>';
    } else {
      pay += biRow('receipt.payment', null, I18N.t('receipt.cash', null, 'en'));
      pay += biRow('receipt.tendered', null, (rc.tenderUsd ? usd(rc.tenderUsd) : '') + (rc.tenderUsd && rc.tenderKhr ? ' + ' : '') + (rc.tenderKhr ? khr(rc.tenderKhr) : rc.tenderUsd ? '' : usd(0)));
      pay += biRow('receipt.change', null, khr(rc.changeKhr || 0));
    }
    return (
      '<div class="receipt" role="group" aria-label="' + esc(I18N.t('receipt.title')) + '">' +
      '<div class="receipt__center"><strong class="receipt__km">' + esc(I18N.t('receipt.shop', null, 'km')) + '</strong><br><strong>' + esc(I18N.t('receipt.shop', null, 'en')) + '</strong><br>' +
      '<span class="receipt__km">' + esc(I18N.t('receipt.address', null, 'km')) + '</span><br><span class="receipt__en">' + esc(I18N.t('receipt.address', null, 'en')) + '</span></div>' +
      '<hr class="receipt__rule">' +
      biRow('receipt.order', null, '#' + pad(rc.orderNo, 4)) +
      '<div class="receipt__row"><span>' + esc(I18N.t('receipt.date', null, 'en')) + '</span><span>' + esc(dateLabel(rc.createdAt)) + '</span></div>' +
      '<hr class="receipt__rule">' + rows + '<hr class="receipt__rule">' +
      biRow('receipt.subtotal', null, usd(rc.subtotalUsd)) +
      (rc.discountUsd ? biRow('receipt.discount', null, '-' + usd(rc.discountUsd) + ' (' + rc.discountPct + '%)') : '') +
      biRow('receipt.total', null, usd(rc.totalUsd), true) +
      biRow('receipt.totalKhr', null, khr(rc.totalKhr), true) +
      '<div class="receipt__row receipt__en" style="font-size:11.5px"><span>' + esc(I18N.t('receipt.rounding', null, 'en')) + '</span><span>' + (round >= 0 ? '+' : '') + round + ' ៛</span></div>' +
      '<hr class="receipt__rule">' + pay +
      '<div class="receipt__en" style="font-size:11.5px">' + esc(I18N.t('receipt.rate', { rate: String(rc.rate).replace(/\B(?=(\d{3})+(?!\d))/g, ',') }, 'en')) + '</div>' +
      (rc.status === 'queued' ? '<div class="receipt__center"><strong>' + esc(I18N.t('receipt.queued', null, 'en')) + '</strong></div>' : '') +
      '<hr class="receipt__rule"><div class="receipt__center"><span class="receipt__km">' + esc(I18N.t('receipt.thanks', null, 'km')) + '</span><br><span class="receipt__en">' + esc(I18N.t('receipt.thanks', null, 'en')) + '</span></div>' +
      '</div>'
    );
  }

  function renderReceipt(kind, rc) {
    $$('[data-receipt="' + kind + '"]').forEach(function (box) {
      if (!rc) {
        box.innerHTML = '<p class="muted text-sm text-center">' + esc(I18N.t('receipt.empty')) + '</p>';
        box.removeAttribute('data-rid');
        return;
      }
      var key = rc.id + ':' + rc.status + ':' + lang();
      if (box.getAttribute('data-rid') === key) return;
      var isNew = box.getAttribute('data-rid') && box.getAttribute('data-rid').split(':')[0] !== rc.id;
      box.innerHTML = '<div class="receipt-wrap' + (isNew ? ' receipt-slide' : '') + '">' + receiptHtml(rc) + '</div>';
      box.setAttribute('data-rid', key);
    });
  }

  /* ------------------------------------------------------------ coffee POS */

  var quickLast = null;

  function modsText(l) {
    return tr('c.coffee.lineMods', { size: l.size, ice: l.ice, sugar: l.sugar });
  }

  function renderCoffee() {
    var st = E.getState();
    var c = st.coffee;
    var tot = st.derived.coffee;

    $$('[data-act="size"]').forEach(function (b) {
      b.setAttribute('aria-checked', String(b.getAttribute('data-v') === c.draft.size));
    });
    $$('[data-act="ice"]').forEach(function (b) {
      b.setAttribute('aria-checked', String(b.getAttribute('data-v') === c.draft.ice));
    });
    $$('[data-act="sugar"]').forEach(function (b) {
      b.setAttribute('aria-checked', String(b.getAttribute('data-v') === c.draft.sugar));
    });

    var menu = $('[data-coffee-menu]');
    if (menu) {
      menu.innerHTML = c.items
        .map(function (it) {
          var unit = it.priceUsd + (it.drink && c.draft.size === 'L' ? 0.5 : 0);
          return (
            '<button type="button" class="tile" data-act="add" data-id="' + esc(it.id) + '">' +
            '<span class="tile__name">' + esc(nameOf(it)) + '</span><span class="tile__alt">' + esc(altNameOf(it)) + '</span>' +
            '<span class="tile__price mono">' + esc(usd(unit)) + '</span></button>'
          );
        })
        .join('');
    }

    var list = $('[data-coffee-cart]');
    if (list) {
      list.innerHTML = c.cart.length
        ? c.cart
            .map(function (l) {
              var mods = l.ice ? '<span class="block text-sm muted">' + esc(modsText(l)) + '</span>' : '';
              return (
                '<li class="line-item"><div><span class="font-semibold">' + esc(nameOf(l)) + '</span>' + mods +
                '<span class="mono text-sm">' + esc(usd(l.unitUsd * l.qty)) + '</span></div>' +
                '<div class="qty"><button type="button" data-act="dec" data-line="' + esc(l.id) + '" aria-label="' + esc(tr('c.coffee.decAria') + ' · ' + nameOf(l)) + '">−</button>' +
                '<span class="mono">' + l.qty + '</span>' +
                '<button type="button" data-act="inc" data-line="' + esc(l.id) + '" aria-label="' + esc(tr('c.coffee.incAria') + ' · ' + nameOf(l)) + '">+</button></div></li>'
              );
            })
            .join('')
        : '<li class="py-6 text-center muted">' + esc(I18N.t('demos.coffee.empty')) + '</li>';
    }

    setText(document, '[data-coffee-sub]', usd(tot.subtotalUsd));
    setText(document, '[data-coffee-total]', usd(tot.totalUsd));
    setText(document, '[data-coffee-total-khr]', khr(tot.totalKhr));

    var isKhqr = c.paymentMethod === 'khqr';
    $$('[data-act="pay"]').forEach(function (b) {
      b.setAttribute('aria-checked', String(b.getAttribute('data-v') === c.paymentMethod));
    });
    var cash = $('[data-cash-box]');
    var khqrBox = $('[data-khqr-box]');
    if (cash) cash.hidden = isKhqr;
    if (khqrBox) {
      khqrBox.hidden = !isKhqr;
      var s = c.khqrStatus === 'verified' ? tr('c.coffee.khqrOk') : c.khqrStatus === 'pending' ? tr('c.coffee.khqrWait') : tr('c.coffee.khqrIdle');
      setText(khqrBox, '[data-khqr-status]', s);
      var sl = $('[data-khqr-status]', khqrBox);
      if (sl) sl.setAttribute('data-tone', c.khqrStatus === 'verified' ? 'ok' : '');
    }
    syncInput($('#tender-usd'), c.tenderUsd);
    syncInput($('#tender-khr'), c.tenderKhr);
    var change = $('[data-coffee-change]');
    if (change) {
      if (tot.shortKhr) change.textContent = tr('c.coffee.short', { n: khr(tot.shortKhr) });
      else change.textContent = khr(tot.changeKhr) + ' (' + usd(tot.changeUsd) + ')';
      change.setAttribute('data-tone', tot.shortKhr ? 'warn' : '');
    }
    var charge = $('[data-act="complete"]');
    if (charge) charge.disabled = !c.cart.length;

    renderReceipt('coffee', c.lastReceipt);
    renderQuick(st);
  }

  function syncInput(input, value) {
    if (!input) return;
    var cur = parseFloat(input.value);
    var want = Number(value) || 0;
    if (document.activeElement === input && (isNaN(cur) ? 0 : cur) === want) return;
    if (document.activeElement === input) return;
    var txt = want ? String(want) : '';
    if (input.value !== txt) input.value = txt;
  }

  function renderQuick(st) {
    var box = $('[data-quick]');
    if (!box) return;
    st = st || E.getState();
    var qm = $('[data-quick-menu]', box);
    if (qm) {
      qm.innerHTML = st.coffee.items
        .slice(0, 3)
        .map(function (it) {
          var unit = it.priceUsd + (st.coffee.draft.size === 'L' ? 0.5 : 0);
          return (
            '<button type="button" class="tile" data-act="qadd" data-id="' + esc(it.id) + '">' +
            '<span class="tile__name">' + esc(nameOf(it)) + '</span><span class="tile__alt">' + esc(altNameOf(it)) + '</span>' +
            '<span class="tile__price mono">' + esc(usd(unit)) + '</span></button>'
          );
        })
        .join('');
    }
    var msg = $('[data-quick-msg]', box);
    if (msg) {
      if (quickLast) {
        var it = null;
        st.coffee.items.forEach(function (i) {
          if (i.id === quickLast.id) it = i;
        });
        msg.textContent = it ? tr('c.quick.added', { name: nameOf(it), size: quickLast.size }) : '';
      } else {
        msg.textContent = tr('c.quick.idle');
      }
    }
    setText(box, '[data-quick-total]', usd(st.derived.coffee.totalUsd) + ' · ' + khr(st.derived.coffee.totalKhr));
    var clear = $('[data-act="qclear"]', box);
    if (clear) clear.disabled = !st.coffee.cart.length;
  }

  function coffeeResult(r) {
    var msg = $('[data-coffee-msg]');
    if (r.ok) {
      setMsg(msg, I18N.t('demos.coffee.done', { n: r.receipt.orderNo }), 'ok');
      closeDialog($('#khqr-dialog'));
      return;
    }
    if (r.reason === 'khqr-pending') {
      openDialog($('#khqr-dialog'));
      renderKhqr();
      return;
    }
    if (r.reason === 'empty') setMsg(msg, I18N.t('demos.coffee.cartEmpty'), 'warn');
    else if (r.reason === 'insufficient') setMsg(msg, I18N.t('demos.coffee.insufficient'), 'warn');
  }

  /* ------------------------------------------------------------ dialogs + KHQR */

  function openDialog(dlg) {
    if (!dlg || dlg.open) return;
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', '');
  }

  function closeDialog(dlg) {
    if (!dlg || !dlg.open) return;
    if (typeof dlg.close === 'function') dlg.close();
    else dlg.removeAttribute('open');
  }

  function qrSvg(seed) {
    var n = 25;
    var h = 2166136261;
    for (var i = 0; i < seed.length; i++) {
      h ^= seed.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    function rnd() {
      h ^= h << 13;
      h ^= h >>> 17;
      h ^= h << 5;
      return (h >>> 0) / 4294967296;
    }
    function finder(x, y) {
      return '<rect x="' + x + '" y="' + y + '" width="7" height="7" fill="#1F1916"/><rect x="' + (x + 1) + '" y="' + (y + 1) + '" width="5" height="5" fill="#fff"/><rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="3" height="3" fill="#1F1916"/>';
    }
    var cells = '';
    for (var y = 0; y < n; y++) {
      for (var x = 0; x < n; x++) {
        var inFinder = (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
        var inLogo = x > 9 && x < 15 && y > 9 && y < 15;
        if (inFinder || inLogo) continue;
        if (rnd() > 0.52) cells += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="#1F1916"/>';
      }
    }
    return (
      '<svg viewBox="-1 -1 ' + (n + 2) + ' ' + (n + 2) + '" width="188" height="188" shape-rendering="crispEdges" role="img" aria-label="' + esc(I18N.t('khqr.qrAria')) + '">' +
      '<rect x="-1" y="-1" width="' + (n + 2) + '" height="' + (n + 2) + '" fill="#fff"/>' + cells + finder(0, 0) + finder(n - 7, 0) + finder(0, n - 7) +
      '<rect x="10" y="10" width="5" height="5" rx="1" fill="#C2410C"/><text x="12.5" y="13.9" font-size="3.6" text-anchor="middle" fill="#fff" font-family="sans-serif" font-weight="700">៛</text></svg>'
    );
  }

  function renderKhqr() {
    var dlg = $('#khqr-dialog');
    if (!dlg) return;
    var c = E.getState().coffee;
    if (!c.khqr) {
      closeDialog(dlg);
      return;
    }
    var verified = c.khqrStatus === 'verified';
    var frame = $('[data-qr-frame]', dlg);
    if (frame && frame.getAttribute('data-ref') !== c.khqr.ref) {
      frame.setAttribute('data-ref', c.khqr.ref);
      $('[data-qr]', dlg).innerHTML = qrSvg(c.khqr.ref);
    }
    if (frame) {
      frame.classList.toggle('is-waiting', !verified);
      frame.classList.toggle('is-settled', verified);
    }
    setText(dlg, '[data-khqr-usd]', usd(c.khqr.amountUsd));
    setText(dlg, '[data-khqr-khr]', khr(c.khqr.amountKhr));
    setText(dlg, '[data-khqr-ref]', c.khqr.ref);
    setText(dlg, '[data-khqr-state]', verified ? I18N.t('khqr.verified') : I18N.t('khqr.waiting'));
    var stateEl = $('[data-khqr-state]', dlg);
    if (stateEl) stateEl.setAttribute('data-tone', verified ? 'ok' : '');
    var verify = $('[data-act="khqr-verify"]', dlg);
    var confirm = $('[data-act="khqr-confirm"]', dlg);
    if (verify) verify.disabled = verified;
    if (confirm) confirm.disabled = !verified;
  }

  /* ------------------------------------------------------------ mini-mart / pharmacy */

  function renderRetail() {
    var rootEl = $('[data-retail]');
    if (!rootEl) return;
    var st = E.getState();
    var r = st.retail;
    var tot = st.derived.retail;

    var skus = $('[data-retail-skus]');
    if (skus) {
      skus.innerHTML = r.skus
        .map(function (s) {
          var out = s.stock <= 0;
          var low = s.stock <= E.lowStockThreshold;
          var tag = out
            ? '<span class="tag tag--warn">' + esc(I18N.t('demos.retail.stockOut')) + '</span>'
            : low
              ? '<span class="tag tag--warn">' + esc(I18N.t('demos.retail.stockLow', { n: s.stock })) + '</span>'
              : '<span class="tag tag--ok">' + esc(I18N.t('demos.retail.stock', { n: s.stock })) + '</span>';
          return (
            '<button type="button" class="tile" data-act="rsku" data-id="' + esc(s.id) + '"' + (out ? ' disabled' : '') + '>' +
            '<span class="tile__name">' + esc(nameOf(s)) + '</span><span class="tile__alt mono">' + esc(tr('c.retail.barcode', { code: s.barcode })) + '</span>' + tag +
            '<span class="tile__price mono">' + esc(usd(s.priceUsd)) + '</span></button>'
          );
        })
        .join('');
    }

    var cart = $('[data-retail-cart]');
    if (cart) {
      cart.innerHTML = r.cart.length
        ? r.cart
            .map(function (l) {
              return (
                '<li class="line-item"><div><span class="font-semibold">' + esc(nameOf(l)) + '</span>' +
                '<span class="block mono text-sm">' + l.qty + ' × ' + esc(usd(l.unitUsd)) + ' = ' + esc(usd(l.qty * l.unitUsd)) + '</span></div>' +
                '<button type="button" class="btn btn--sm" data-act="rvoid" data-id="' + esc(l.id) + '">' + esc(I18N.t('demos.retail.voidLine')) + '</button></li>'
              );
            })
            .join('')
        : '<li class="py-6 text-center muted">' + esc(I18N.t('demos.retail.empty')) + '</li>';
    }

    var sel = $('#discount-select');
    if (sel && document.activeElement !== sel) sel.value = String(r.discountPct);
    setText(rootEl, '[data-retail-sub]', usd(tot.subtotalUsd));
    setText(rootEl, '[data-retail-disc]', '-' + usd(tot.discountUsd));
    setText(rootEl, '[data-retail-total]', usd(tot.totalUsd));
    setText(rootEl, '[data-retail-total-khr]', khr(tot.totalKhr));
    setText(rootEl, '[data-retail-blocked]', tr('c.retail.blockedStat', { n: r.stats.blockedDiscounts + r.stats.blockedVoids }));

    var sw = $('[data-act="rwifi"]', rootEl);
    if (sw) sw.setAttribute('aria-checked', String(r.offlineMode));
    var net = $('[data-retail-net]', rootEl);
    if (net) {
      net.textContent = r.offlineMode ? I18N.t('demos.retail.offline') : I18N.t('demos.retail.online');
      net.setAttribute('data-tone', r.offlineMode ? 'warn' : 'ok');
    }
    setText(rootEl, '[data-retail-queue]', r.offlineQueue.length ? I18N.t('demos.retail.queue', { n: r.offlineQueue.length }) : I18N.t('demos.retail.queueEmpty'));
    var sync = $('[data-act="rsync"]', rootEl);
    if (sync) sync.disabled = !r.offlineQueue.length;
    var done = $('[data-act="rcomplete"]', rootEl);
    if (done) done.disabled = !r.cart.length;
    renderReceipt('retail', r.lastReceipt);
  }

  function retailBlocked(r) {
    if (r && !r.ok && r.reason === 'pin-required') {
      var dlg = $('#pin-dialog');
      setMsg($('[data-pin-msg]'), '', '');
      var input = $('#pin-input');
      if (input) input.value = '';
      openDialog(dlg);
      if (input) input.focus();
      setMsg($('[data-retail-msg]'), I18N.t('demos.retail.blocked'), 'warn');
      return true;
    }
    return false;
  }

  /* ------------------------------------------------------------ pawn / micro-loan */

  function renderLoan() {
    var rootEl = $('[data-loan]');
    if (!rootEl) return;
    var st = E.getState();
    var l = st.loan;
    var sch = E.getLoanSchedule();
    syncRange($('#loan-principal'), l.principalUsd);
    syncRange($('#loan-term'), l.termMonths);
    syncRange($('#loan-rate'), l.monthlyRatePct);
    setText(rootEl, '[data-loan-principal-out]', usd(l.principalUsd) + ' · ' + khr(l.principalUsd * st.khrRate));
    setText(rootEl, '[data-loan-term-out]', I18N.t('demos.loan.months', { n: l.termMonths }));
    setText(rootEl, '[data-loan-rate-out]', l.monthlyRatePct + '%');
    $$('[data-act="lmethod"]', rootEl).forEach(function (b) {
      b.setAttribute('aria-checked', String(b.getAttribute('data-v') === l.method));
    });
    setText(rootEl, '[data-loan-monthly]', usd(sch.monthlyPaymentUsd));
    setText(rootEl, '[data-loan-monthly-khr]', khr(sch.monthlyPaymentKhr));
    setText(rootEl, '[data-loan-interest]', usd(sch.totalInterestUsd));
    setText(rootEl, '[data-loan-total]', usd(sch.totalRepayUsd));
    setText(rootEl, '[data-loan-total-khr]', khr(sch.totalRepayKhr));
    setText(rootEl, '[data-loan-counts]', tr('c.loan.counts', { a: l.onTimeCount, b: l.overdueCount }));
    var body = $('[data-loan-rows]', rootEl);
    if (body) {
      body.innerHTML = sch.rows
        .map(function (r) {
          return (
            '<tr><td class="mono">' + r.month + '</td><td class="mono">' + esc(usd(r.paymentUsd)) + '</td><td class="mono">' + esc(usd(r.principalUsd)) + '</td>' +
            '<td class="mono">' + esc(usd(r.interestUsd)) + '</td><td class="mono">' + esc(usd(r.balanceUsd)) + '</td><td class="mono">' + esc(khr(r.paymentKhr)) + '</td></tr>'
          );
        })
        .join('');
    }
    var ticket = $('[data-loan-ticket]', rootEl);
    if (ticket) {
      ticket.innerHTML =
        '<div class="receipt-wrap"><div class="receipt">' +
        '<div class="receipt__center"><strong class="receipt__km">' + esc(I18N.t('receipt.shop', null, 'km')) + '</strong><br><strong>' + esc(I18N.t('receipt.shop', null, 'en')) + '</strong></div><hr class="receipt__rule">' +
        '<div class="receipt__center"><strong class="receipt__km">' + esc(I18N.t('receipt.pawnTicket', null, 'km')) + '</strong><br><span class="receipt__en">' + esc(I18N.t('receipt.pawnTicket', null, 'en')) + '</span></div><hr class="receipt__rule">' +
        '<div class="receipt__km">' + esc(I18N.t('demos.loan.collateralValue', null, 'km')) + '</div><div class="receipt__en">' + esc(I18N.t('demos.loan.collateralValue', null, 'en')) + '</div><hr class="receipt__rule">' +
        biRow('demos.loan.principal', null, usd(l.principalUsd)) +
        biRow('demos.loan.term', null, String(l.termMonths)) +
        biRow('demos.loan.monthly', null, usd(sch.monthlyPaymentUsd)) +
        '<div class="receipt__row"><span></span><span>' + esc(khr(sch.monthlyPaymentKhr)) + '</span></div>' +
        biRow('demos.loan.totalRepay', null, usd(sch.totalRepayUsd), true) +
        '<div class="receipt__en" style="font-size:11.5px">' + esc(I18N.t('receipt.rate', { rate: String(st.khrRate).replace(/\B(?=(\d{3})+(?!\d))/g, ',') }, 'en')) + '</div>' +
        '</div></div>';
    }
    renderTelegram($('[data-tg-bubble]', rootEl), l.overdueAlertPreview);
  }

  function renderTelegram(el, preview) {
    if (!el) return;
    if (!preview) {
      el.textContent = I18N.t('demos.loan.alertEmpty');
      el.style.opacity = '0.75';
      return;
    }
    el.style.opacity = '1';
    el.textContent = lang() === 'km' ? preview.textKm : preview.textEn;
  }

  function syncRange(input, value) {
    if (!input) return;
    if (document.activeElement === input) return;
    if (String(input.value) !== String(value)) input.value = String(value);
  }

  /* ------------------------------------------------------------ solutions page */

  var transferDone = false;
  var slipPick = { 'iced-latte': true, 'butter-croissant': true };

  function renderSolutions() {
    var rootEl = $('[data-solutions]');
    if (!rootEl) return;
    var st = E.getState();
    var blocked = st.retail.stats.blockedDiscounts + st.retail.stats.blockedVoids;
    setText(rootEl, '[data-sol-blocked]', tr('c.sol.attempts', { n: blocked }));
    renderTelegram($('[data-tg-bubble]', rootEl), st.loan.overdueAlertPreview);
    var ledger = $('[data-transfer-ledger]', rootEl);
    if (ledger) {
      ledger.innerHTML =
        '<p class="flex justify-between gap-3"><span>' + esc(tr('c.sol.transfer.from')) + '</span><strong class="mono">' + esc(tr('c.sol.units', { n: transferDone ? 40 : 60 })) + '</strong></p>' +
        '<p class="flex justify-between gap-3"><span>' + esc(tr('c.sol.transfer.to')) + '</span><strong class="mono">' + esc(tr('c.sol.units', { n: transferDone ? 3 : 3 })) + (transferDone ? ' + 20' : '') + '</strong></p>' +
        (transferDone ? '<p class="mt-1"><span class="tag tag--warn">' + esc(tr('c.sol.transfer.pending')) + '</span></p>' : '');
    }
    var tbtn = $('[data-act="sol-transfer"]', rootEl);
    if (tbtn) tbtn.disabled = transferDone;

    var pick = $('[data-slip-pick]', rootEl);
    if (pick) {
      pick.innerHTML = st.coffee.items
        .map(function (it) {
          var on = !!slipPick[it.id];
          return (
            '<label class="chip" style="gap:8px;justify-content:flex-start;cursor:pointer;' + (on ? 'background:#1F1916;color:#FAF7F2' : '') + '">' +
            '<input type="checkbox" class="sr-only-live" data-slip="' + esc(it.id) + '"' + (on ? ' checked' : '') + '><span aria-hidden="true">' + (on ? '✓' : '+') + '</span>' + esc(nameOf(it)) + '</label>'
          );
        })
        .join('');
      var bar = [];
      var kit = [];
      st.coffee.items.forEach(function (it) {
        if (!slipPick[it.id]) return;
        var line = it.drink ? esc(nameOf(it)) + ' · L · ' + esc(fill(L['c.coffee.lineMods'][lang() === 'en' ? 1 : 0], { size: 'L', ice: '50%', sugar: '0%' }).replace(/^L · /, '')) : esc(nameOf(it));
        (it.drink ? bar : kit).push('<li>' + line + '</li>');
      });
      var none = '<li class="muted">' + esc(tr('c.sol.slip.none')) + '</li>';
      $('[data-slip-bar]', rootEl).innerHTML = bar.join('') || none;
      $('[data-slip-kitchen]', rootEl).innerHTML = kit.join('') || none;
    }
  }

  /* ------------------------------------------------------------ rollout page */

  function renderRollout() {
    var rootEl = $('[data-roll]');
    if (!rootEl) return;
    var r = E.getState().retail;
    var sw = $('[data-act="roll-wifi"]', rootEl);
    if (sw) sw.setAttribute('aria-checked', String(r.offlineMode));
    var net = $('[data-roll-net]', rootEl);
    if (net) {
      net.textContent = r.offlineMode ? I18N.t('demos.retail.offline') : I18N.t('demos.retail.online');
      net.setAttribute('data-tone', r.offlineMode ? 'warn' : 'ok');
    }
    setText(rootEl, '[data-roll-queue]', r.offlineQueue.length ? I18N.t('demos.retail.queue', { n: r.offlineQueue.length }) : I18N.t('demos.retail.queueEmpty'));
    var list = $('[data-roll-list]', rootEl);
    if (list) {
      list.innerHTML = r.offlineQueue
        .map(function (q) {
          return '<li class="mono flex justify-between gap-3 text-sm"><span>' + esc(q.id) + '</span><span>' + esc(usd(q.receipt.totalUsd)) + '</span></li>';
        })
        .join('');
    }
    setText(rootEl, '[data-roll-sync]', r.lastSync ? tr('c.roll.lastSync', { n: r.lastSync.count, usd: usd(r.lastSync.usd) }) : '');
    var sync = $('[data-act="roll-sync"]', rootEl);
    if (sync) sync.disabled = !r.offlineQueue.length;
  }

  /* ------------------------------------------------------------ contact page */

  function contactParts() {
    var form = $('[data-contact-form]');
    if (!form) return null;
    var biz = $('#f-business');
    var bizLabel = biz && biz.selectedOptions && biz.selectedOptions[0] ? biz.selectedOptions[0].textContent : '';
    var v = {
      name: ($('#f-name').value || '').trim(),
      phone: ($('#f-phone').value || '').trim(),
      business: bizLabel,
      need: ($('#f-need').value || '').trim()
    };
    var msg = I18N.t('contact.form.msgTemplate', { name: v.name || '…', business: v.business || '…', phone: v.phone || '…', need: v.need || '…' });
    var base = CFG.telegramUrl || 'https://t.me/BayonSolution';
    return { v: v, msg: msg, link: base + '?text=' + encodeURIComponent(msg) };
  }

  function renderContact() {
    var p = contactParts();
    if (!p) return;
    setText(document, '[data-contact-preview]', p.msg);
    $$('[data-tg-link]').forEach(function (a) {
      a.setAttribute('href', p.link);
    });
    $$('[data-biz]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-biz') === ($('#f-business').value || '')));
    });
  }

  /* ------------------------------------------------------------ tabs (demos) */

  function initTabs() {
    var tabs = $$('[role="tab"][data-tab]');
    if (!tabs.length) return;
    function select(id, focus, scroll) {
      var known = tabs.some(function (t) {
        return t.getAttribute('data-tab') === id;
      });
      if (!known) id = tabs[0].getAttribute('data-tab');
      tabs.forEach(function (t) {
        var on = t.getAttribute('data-tab') === id;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
        if (on && focus) t.focus();
      });
      if (scroll) {
        var target = document.getElementById(id);
        if (target) target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      }
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () {
        select(t.getAttribute('data-tab'), false, false);
        if (window.history && history.replaceState) history.replaceState(null, '', '#' + t.getAttribute('data-tab'));
      });
      t.addEventListener('keydown', function (e) {
        var j = null;
        if (e.key === 'ArrowRight') j = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') j = 0;
        else if (e.key === 'End') j = tabs.length - 1;
        if (j !== null) {
          e.preventDefault();
          select(tabs[j].getAttribute('data-tab'), true, false);
        }
      });
    });
    window.addEventListener('hashchange', function () {
      select(location.hash.replace('#', ''), false, true);
    });
    select(location.hash.replace('#', ''), false, !!location.hash);
  }

  /* ------------------------------------------------------------ actions */

  function inputNum(el) {
    var n = parseFloat(el && el.value);
    return isFinite(n) ? n : 0;
  }

  function onClick(e) {
    var el = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el || el.disabled) return;
    var act = el.getAttribute('data-act');
    var v = el.getAttribute('data-v');
    var id = el.getAttribute('data-id');
    var r;

    switch (act) {
      case 'size':
        E.setCoffeeDraft({ size: v });
        break;
      case 'ice':
        E.setCoffeeDraft({ ice: v });
        break;
      case 'sugar':
        E.setCoffeeDraft({ sugar: v });
        break;
      case 'add':
        E.addCoffeeItem(id, {});
        setMsg($('[data-coffee-msg]'), '', '');
        break;
      case 'qadd':
        quickLast = { id: id, size: E.getState().coffee.draft.size };
        E.addCoffeeItem(id, {});
        break;
      case 'qclear':
        E.getState().coffee.cart.forEach(function (l) {
          E.removeCoffeeItem(l.id);
        });
        quickLast = null;
        renderQuick();
        break;
      case 'inc': {
        var line = null;
        E.getState().coffee.cart.forEach(function (l) {
          if (l.id === el.getAttribute('data-line')) line = l;
        });
        if (line) E.addCoffeeItem(line.itemId, { size: line.size, ice: line.ice, sugar: line.sugar, qty: 1 });
        break;
      }
      case 'dec':
        E.removeCoffeeItem(el.getAttribute('data-line'), 1);
        break;
      case 'pay':
        E.setPaymentMethod(v);
        break;
      case 'exact':
        E.setCoffeeTenderExact();
        break;
      case 'complete':
        coffeeResult(E.completeCoffeeOrder());
        break;
      case 'khqr-verify':
        E.verifyKhqrPayment();
        break;
      case 'khqr-confirm':
        coffeeResult(E.completeCoffeeOrder());
        break;
      case 'khqr-cancel':
        E.cancelKhqrPayment();
        closeDialog($('#khqr-dialog'));
        break;
      case 'rsku':
        r = E.addRetailSku(id, 1);
        if (!r.ok && r.reason === 'out-of-stock') setMsg($('[data-retail-msg]'), I18N.t('demos.retail.outOfStock'), 'warn');
        else setMsg($('[data-retail-msg]'), '', '');
        break;
      case 'rvoid':
        retailBlocked(E.removeRetailSku(id));
        break;
      case 'rwifi':
        E.toggleOfflineMode();
        break;
      case 'rsync': {
        var n = E.getState().retail.offlineQueue.length;
        E.syncOfflineQueue();
        setMsg($('[data-retail-msg]'), I18N.t('demos.retail.synced', { n: n }), 'ok');
        break;
      }
      case 'rcomplete':
        r = E.completeRetailOrder();
        if (r.ok) setMsg($('[data-retail-msg]'), r.queued ? I18N.t('demos.retail.queued') : I18N.t('demos.retail.done', { n: r.receipt.orderNo }), r.queued ? 'warn' : 'ok');
        else setMsg($('[data-retail-msg]'), I18N.t('demos.coffee.cartEmpty'), 'warn');
        break;
      case 'pin-approve':
        r = E.verifyManagerPin($('#pin-input').value);
        if (r.ok) {
          closeDialog($('#pin-dialog'));
          setMsg($('[data-retail-msg]'), I18N.t('demos.retail.pinOk'), 'ok');
        } else {
          setMsg($('[data-pin-msg]'), I18N.t('demos.retail.pinWrong'), 'warn');
          $('#pin-input').select();
        }
        break;
      case 'pin-cancel':
        E.cancelPendingAction();
        closeDialog($('#pin-dialog'));
        break;
      case 'lmethod':
        E.updateLoanParams({ method: v });
        break;
      case 'overdue':
        E.simulateDay1Overdue();
        setMsg($('[data-loan-msg]'), I18N.t('demos.loan.alertSent'), 'ok');
        break;
      case 'reset':
        E.resetDemoState();
        quickLast = null;
        transferDone = false;
        setMsg($('[data-reset-msg]'), I18N.t('demos.resetDone'), 'ok');
        break;
      case 'sol-discount':
        r = E.requestDiscount(15);
        if (!r.ok && r.reason === 'pin-required') E.cancelPendingAction();
        setMsg($('[data-sol-discount-msg]'), I18N.t('solutions.discount.blocked'), 'warn');
        break;
      case 'sol-overdue':
        E.simulateDay1Overdue();
        setMsg($('[data-sol-overdue-msg]'), I18N.t('solutions.overdue.sent'), 'ok');
        break;
      case 'sol-transfer':
        transferDone = true;
        setMsg($('[data-sol-transfer-msg]'), I18N.t('solutions.transfer.done'), 'ok');
        renderSolutions();
        break;
      case 'sol-close': {
        var counted = parseFloat($('#close-counted').value);
        var msg = $('[data-sol-close-msg]');
        if (!isFinite(counted) || counted < 0) {
          setMsg(msg, tr('c.sol.close.invalid'), 'warn');
          break;
        }
        var expected = 412.5;
        var gap = Math.round((counted - expected) * 100) / 100;
        setMsg(msg, tr('c.sol.close.result', { counted: usd(counted), expected: usd(expected), gap: (gap > 0 ? '+' : '') + usd(gap) }), gap === 0 ? 'ok' : 'warn');
        break;
      }
      case 'roll-wifi':
        E.toggleOfflineMode();
        break;
      case 'roll-sale':
        r = E.addRetailSku('mineral-water-case', 1);
        if (!r.ok) {
          setMsg($('[data-roll-msg]'), tr('c.roll.noStock'), 'warn');
          break;
        }
        r = E.completeRetailOrder();
        if (r.ok) setMsg($('[data-roll-msg]'), r.queued ? I18N.t('demos.retail.queued') : I18N.t('demos.retail.done', { n: r.receipt.orderNo }), r.queued ? 'warn' : 'ok');
        break;
      case 'roll-sync': {
        var q = E.getState().retail.offlineQueue.length;
        E.syncOfflineQueue();
        setMsg($('[data-roll-msg]'), I18N.t('demos.retail.synced', { n: q }), 'ok');
        break;
      }
      case 'biz':
        $('#f-business').value = v;
        renderContact();
        break;
      case 'print':
        window.print();
        break;
      default:
        break;
    }
  }

  function onInput(e) {
    var t = e.target;
    if (!t || !t.id) return;
    if (t.id === 'tender-usd' || t.id === 'tender-khr') {
      E.setCoffeeTender(inputNum($('#tender-usd')), inputNum($('#tender-khr')));
    } else if (t.id === 'loan-principal') {
      E.updateLoanParams({ principalUsd: inputNum(t) });
    } else if (t.id === 'loan-term') {
      E.updateLoanParams({ termMonths: inputNum(t) });
    } else if (t.id === 'loan-rate') {
      E.updateLoanParams({ monthlyRatePct: inputNum(t) });
    } else if (t.id === 'f-name' || t.id === 'f-phone' || t.id === 'f-need' || t.id === 'f-business') {
      renderContact();
    }
  }

  function onChange(e) {
    var t = e.target;
    if (!t) return;
    if (t.id === 'discount-select') {
      var r = E.requestDiscount(parseInt(t.value, 10) || 0);
      if (!retailBlocked(r)) setMsg($('[data-retail-msg]'), '', '');
      t.value = String(E.getState().retail.discountPct);
    } else if (t.getAttribute && t.getAttribute('data-slip')) {
      slipPick[t.getAttribute('data-slip')] = t.checked;
      renderSolutions();
      var again = $('[data-slip="' + t.getAttribute('data-slip') + '"]');
      if (again) again.focus();
    } else if (t.id === 'f-business') {
      renderContact();
    }
  }

  function initForms() {
    var form = $('[data-contact-form]');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var p = contactParts();
        var msg = $('[data-form-msg]');
        if (!p.v.name || !p.v.phone) {
          setMsg(msg, I18N.t('contact.form.required'), 'warn');
          (p.v.name ? $('#f-phone') : $('#f-name')).focus();
          return;
        }
        setMsg(msg, '', '');
        window.open(p.link, '_blank', 'noopener');
      });
    }
    var pinForm = $('#pin-form');
    if (pinForm) {
      pinForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var btn = $('[data-act="pin-approve"]');
        if (btn) btn.click();
      });
    }
    var khqr = $('#khqr-dialog');
    if (khqr) {
      khqr.addEventListener('cancel', function () {
        E.cancelKhqrPayment();
      });
    }
    var pin = $('#pin-dialog');
    if (pin) {
      pin.addEventListener('cancel', function () {
        E.cancelPendingAction();
      });
    }
  }

  /* ------------------------------------------------------------ boot */

  function renderAll() {
    renderTicket();
    renderChartA();
    renderChartB();
    renderChartC();
    renderCoffee();
    renderRetail();
    renderLoan();
    renderSolutions();
    renderRollout();
    renderContact();
    renderKhqr();
    renderPhone();
  }

  function renderPhone() {
    $$('[data-phone-link]').forEach(function (a) {
      if (CFG.phoneHref) a.setAttribute('href', CFG.phoneHref);
    });
  }

  function init() {
    applyLocal(document);
    initNav();
    initTabs();
    initForms();
    initChartAEvents();
    initChartBEvents();
    initChartCEvents();
    document.addEventListener('click', onClick);
    document.addEventListener('input', onInput);
    document.addEventListener('change', onChange);
    window.addEventListener('bayon:statechange', function () {
      renderAll();
    });
    window.addEventListener('bayon:langchange', function () {
      applyLocal(document);
      renderAll();
    });
    renderAll();
    initReveal();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
