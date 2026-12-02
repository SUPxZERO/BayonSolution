/*
 * BayonSolution · Concept 2.1 Tactile Hardware Counter
 * Page behaviour: scroll hairline, hero rig, demos simulators, SVG charts, solutions, rollout drill, contact form.
 * Depends on window.BAYON_CONFIG, window.BAYON_2X_I18N and window.BAYON_2X_ENGINE (loaded before this file).
 */
(function () {
  'use strict';

  var E = window.BAYON_2X_ENGINE;
  var I = window.BAYON_2X_I18N;
  var CFG = window.BAYON_CONFIG || {};
  if (!E || !I) return;

  document.documentElement.classList.add('js');

  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var page = (document.body && document.body.getAttribute('data-page')) || 'index';

  /* ------------------------------------------------------------------ helpers */

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }
  function r1(n) { return Math.round(n * 10) / 10; }
  function t(key, vars, lang) { return I.t(key, vars, lang); }
  function lang() { return I.getLang(); }
  function usd(n) { return I.formatUsd(n); }
  function khr(n) { return I.formatKhrAmount(n); }
  function khrOf(u) { return I.formatKhr(u); }
  function commas(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function signed(n) { var r = Math.round(n); return (r > 0 ? '+' : r < 0 ? '-' : '') + commas(Math.abs(r)) + ' \u17DB'; }
  function nameOf(o) { return lang() === 'km' ? o.nameKm : o.nameEn; }
  function nameAlt(o) { return lang() === 'km' ? o.nameEn : o.nameKm; }

  /* Local copy that is not in the shared dictionary. [km, en] */
  var X = {
    healthy: ['ស្តុកគ្រប់គ្រាន់', 'Healthy stock'],
    dayUsd: ['សរុបថ្ងៃនេះ (ដុល្លារ)', 'Day total (USD)'],
    dayKhr: ['សរុបថ្ងៃនេះ (រៀល)', 'Day total (riel)'],
    salesCount: ['ការលក់សរុប', 'Total sales'],
    liveTag: ['ផ្ទាល់', 'Live'],
    reduced: ['ការខាតបង់ថយចុះ', 'Loss reduced'],
    saved: ['សន្សំបានក្នុងមួយខែ', 'Saved per month'],
    blockedLabel: ['ការព្យាយាមដែលត្រូវទប់', 'Attempts blocked'],
    paid: ['បានបង់', 'Paid'],
    draft: ['ព្រាង', 'Draft'],
    sample: ['ឧទាហរណ៍', 'Sample'],
    none: ['–', '–']
  };
  function x(key) { return X[key][lang() === 'km' ? 0 : 1]; }

  /* Status messages survive a language switch (stored as keys). */
  var MSG = {};
  function paintMsg(id) {
    var el = document.getElementById(id);
    if (!el) return;
    var m = MSG[id];
    if (!m) { el.textContent = ''; el.removeAttribute('data-tone'); return; }
    el.textContent = t(m.key, m.vars);
    if (m.tone) el.setAttribute('data-tone', m.tone); else el.removeAttribute('data-tone');
  }
  function say(id, key, vars, tone) {
    MSG[id] = key ? { key: key, vars: vars || null, tone: tone || '' } : null;
    paintMsg(id);
  }

  function withFocus(fn) {
    var a = document.activeElement;
    var fk = a && a.getAttribute ? a.getAttribute('data-fk') : null;
    fn();
    if (fk) {
      var n = null;
      $$('[data-fk]').forEach(function (el) { if (el.getAttribute('data-fk') === fk) n = el; });
      if (n && n !== document.activeElement) n.focus({ preventScroll: true });
    }
  }

  /* ------------------------------------------------------------------ chrome */

  function initChrome() {
    var bar = $('#scroll-progress');
    var ticking = false;
    function update() {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var p = max > 0 ? clamp(h.scrollTop / max, 0, 1) : 0;
      if (bar) bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();

    var btn = $('[data-menu-toggle]');
    var nav = $('#mobile-nav');
    function setMenu(open) {
      if (!btn || !nav) return;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) nav.removeAttribute('hidden'); else nav.setAttribute('hidden', '');
    }
    if (btn && nav) {
      btn.addEventListener('click', function () { setMenu(btn.getAttribute('aria-expanded') !== 'true'); });
      nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { setMenu(false); btn.focus(); }
      });
      window.addEventListener('resize', function () { if (window.innerWidth >= 1024) setMenu(false); });
    }

    var reveals = $$('.reveal');
    if (!reveals.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      reveals.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  }

  function applyBi() {
    var l = lang();
    $$('[data-km][data-en]').forEach(function (el) { el.textContent = el.getAttribute('data-' + l); });
  }

  /* ------------------------------------------------------------------ receipts */

  function bi(key, vars) {
    return esc(t(key, vars, 'km')) + '<small>' + esc(t(key, vars, 'en')) + '</small>';
  }

  function rcRow(labelHtml, valueHtml, cls) {
    return '<div class="rc-row' + (cls ? ' ' + cls : '') + '"><span class="rc-l">' + labelHtml + '</span><span class="rc-r">' + valueHtml + '</span></div>';
  }

  function stampLabel(status) {
    if (status === 'queued') return esc(t('receipt.queued'));
    if (status === 'paid') return esc(x('paid'));
    if (status === 'sample') return esc(x('sample'));
    return esc(x('draft'));
  }

  function receiptHtml(r) {
    var o = '';
    o += '<div class="receipt" data-rid="' + esc(r.id || 'draft') + '">';
    o += '<div class="rc-center"><div class="rc-shop">' + esc(t('receipt.shop', null, 'km')) + '</div><small>' + esc(t('receipt.shop', null, 'en')) + '</small>';
    o += '<small>' + esc(t('receipt.address', null, 'km')) + ' / ' + esc(t('receipt.address', null, 'en')) + '</small></div>';
    o += '<div class="rc-rule"></div>';
    o += rcRow(bi('receipt.order') + '', '<span class="num">' + esc(r.id || '\u2013') + '</span>');
    if (r.timeLabel) o += rcRow(bi('receipt.date'), '<span class="num">' + esc(r.timeLabel) + '</span>');
    o += '<div class="rc-center" style="padding:4px 0"><span class="rc-stamp" data-s="' + esc(r.status) + '">' + stampLabel(r.status) + '</span></div>';
    o += '<div class="rc-rule"></div>';
    (r.lines || []).forEach(function (l) {
      o += rcRow(esc(l.nameKm) + '<small>' + esc(l.nameEn) + '</small>', l.qty + '\u00D7 ' + usd(l.unitUsd) + '<br><strong>' + usd(l.lineUsd) + '</strong>');
      if (l.size) {
        o += '<div class="rc-mods">' + esc(t('receipt.size', null, 'km')) + '/' + esc(t('receipt.size', null, 'en')) + ' ' + esc(l.size) +
          ' \u00B7 ' + esc(t('receipt.ice', null, 'km')) + '/' + esc(t('receipt.ice', null, 'en')) + ' ' + esc(l.ice) +
          ' \u00B7 ' + esc(t('receipt.sugar', null, 'km')) + '/' + esc(t('receipt.sugar', null, 'en')) + ' ' + esc(l.sugar) + '</div>';
      }
    });
    o += '<div class="rc-rule"></div>';
    o += rcRow(bi('receipt.subtotal'), '<span class="num">' + usd(r.subtotalUsd) + '</span>');
    if (r.discountPct > 0) {
      o += rcRow(bi('receipt.discount') + '', '-' + usd(r.discountUsd) + '<br>(' + r.discountPct + '%)');
    }
    o += rcRow(bi('receipt.total'), '<span class="num">' + usd(r.totalUsd) + '</span>', 'rc-total');
    o += rcRow(bi('receipt.totalKhr'), '<span class="num">' + khr(r.totalKhr) + '</span>', 'rc-total');
    o += rcRow(bi('receipt.rounding'), '<span class="num">' + signed(r.roundingKhr || 0) + '</span>');
    if (r.paymentMethod === 'cash' && (r.tenderUsd > 0 || r.tenderKhr > 0)) {
      o += rcRow(bi('receipt.tendered'), usd(r.tenderUsd) + (r.tenderKhr > 0 ? '<br>+ ' + khr(r.tenderKhr) : ''));
      o += rcRow(bi('receipt.change'), '<span class="num">' + khr(r.changeKhr || 0) + '</span>');
    }
    o += rcRow(bi('receipt.payment'), esc(t(r.paymentMethod === 'khqr' ? 'receipt.khqr' : 'receipt.cash', null, 'km')) + '<br>' + esc(t(r.paymentMethod === 'khqr' ? 'receipt.khqr' : 'receipt.cash', null, 'en')));
    if (r.khqrRef) o += rcRow('KHQR ref', '<span class="num">' + esc(r.khqrRef) + '</span>');
    if (r.managerApproved) o += rcRow(bi('demos.retail.pinOk'), '<span class="num">PIN</span>');
    o += '<div class="rc-rule"></div>';
    o += '<div class="rc-center"><small>' + esc(t('receipt.rate', { rate: commas(r.rate || E.getRate()) }, 'km')) + '</small><small>' + esc(t('receipt.rate', { rate: commas(r.rate || E.getRate()) }, 'en')) + '</small></div>';
    o += '<div class="rc-center" style="margin-top:8px">' + esc(t('receipt.thanks', null, 'km')) + '<small>' + esc(t('receipt.thanks', null, 'en')) + '</small></div>';
    o += '<div class="rc-center" style="margin-top:6px"><small>' + esc(t('receipt.size80', null, 'km')) + ' / ' + esc(t('receipt.size80', null, 'en')) + '</small></div>';
    o += '</div><div class="thermal-edge-bottom" aria-hidden="true"></div>';
    return o;
  }

  function emptyReceiptHtml() {
    return '<div class="receipt"><div class="rc-center" style="padding:28px 0">' + esc(t('receipt.empty', null, 'km')) + '<small>' + esc(t('receipt.empty', null, 'en')) + '</small></div></div><div class="thermal-edge-bottom" aria-hidden="true"></div>';
  }

  function paintReceipt(host, html, rid, skipAnim) {
    if (!host) return;
    var prev = host.getAttribute('data-rid');
    host.innerHTML = html;
    host.setAttribute('data-rid', rid);
    if (prev !== null && prev !== rid && !skipAnim && !reduceMotion && /:(paid|queued)$/.test(rid)) {
      host.classList.remove('receipt-slide');
      void host.offsetWidth;
      host.classList.add('receipt-slide');
    }
  }

  function coffeeDraftReceipt(S) {
    var c = S.coffee; var d = S.derived.coffee;
    var lines = c.cart.map(function (l) {
      return { nameEn: l.nameEn, nameKm: l.nameKm, qty: l.qty, size: l.ice ? l.size : null, ice: l.ice, sugar: l.sugar, unitUsd: l.unitUsd, lineUsd: Math.round(l.unitUsd * l.qty * 100) / 100 };
    });
    return {
      id: 'C-' + ('000' + (c.orderSeq + 1)).slice(-4), status: 'draft', lines: lines,
      subtotalUsd: d.subtotalUsd, discountPct: 0, discountUsd: 0, totalUsd: d.totalUsd, totalKhr: d.totalKhr,
      roundingKhr: d.roundingKhr, rate: d.rate, paymentMethod: c.paymentMethod, tenderUsd: d.tenderUsd, tenderKhr: d.tenderKhr, changeKhr: d.changeKhr
    };
  }

  function retailDraftReceipt(S) {
    var r = S.retail; var d = S.derived.retail;
    var lines = r.cart.map(function (l) {
      return { nameEn: l.nameEn, nameKm: l.nameKm, qty: l.qty, unitUsd: l.unitUsd, lineUsd: Math.round(l.unitUsd * l.qty * 100) / 100 };
    });
    return {
      id: 'R-' + ('000' + (r.orderSeq + 1)).slice(-4), status: 'draft', lines: lines,
      subtotalUsd: d.subtotalUsd, discountPct: d.discountPct, discountUsd: d.discountUsd, totalUsd: d.totalUsd, totalKhr: d.totalKhr,
      roundingKhr: d.totalKhr - d.totalUsd * d.rate, rate: d.rate, paymentMethod: 'cash', tenderUsd: 0, tenderKhr: 0, changeKhr: 0
    };
  }

  function sampleReceipt(S) {
    var rate = S.khrRate;
    var items = {};
    S.coffee.items.forEach(function (it) { items[it.id] = it; });
    var latte = items['iced-latte']; var cro = items['butter-croissant'];
    var lines = [
      { nameKm: latte.nameKm, nameEn: latte.nameEn, qty: 1, size: 'M', ice: '50%', sugar: '50%', unitUsd: latte.priceUsd, lineUsd: latte.priceUsd },
      { nameKm: cro.nameKm, nameEn: cro.nameEn, qty: 1, size: null, ice: null, sugar: null, unitUsd: cro.priceUsd, lineUsd: cro.priceUsd }
    ];
    var total = 5.15;
    var exact = total * rate;
    var due = E.roundKhr100(exact);
    return {
      id: 'C-0000', status: 'sample', timeLabel: '18:05', lines: lines, subtotalUsd: total, discountPct: 0, discountUsd: 0,
      totalUsd: total, totalKhr: due, roundingKhr: due - exact, rate: rate, paymentMethod: 'cash', tenderUsd: 10, tenderKhr: 0,
      changeKhr: E.roundKhr100(10 * rate - due)
    };
  }

  function pawnReceiptHtml(S) {
    var sch = E.getLoanSchedule();
    var o = '<div class="receipt">';
    o += '<div class="rc-center"><div class="rc-shop">' + esc(t('receipt.shop', null, 'km')) + '</div><small>' + esc(t('receipt.shop', null, 'en')) + '</small></div>';
    o += '<div class="rc-rule"></div>';
    o += '<div class="rc-center">' + esc(t('receipt.pawnTicket', null, 'km')) + '<small>' + esc(t('receipt.pawnTicket', null, 'en')) + '</small></div>';
    o += '<div class="rc-rule"></div>';
    o += rcRow(bi('demos.loan.collateral'), esc(t('demos.loan.collateralValue', null, 'km')) + '<br>' + esc(t('demos.loan.collateralValue', null, 'en')));
    o += rcRow(bi('demos.loan.principal'), '<span class="num">' + usd(sch.principalUsd) + '</span><br>' + khrOf(sch.principalUsd));
    o += rcRow(bi('demos.loan.term'), '<span class="num">' + sch.termMonths + '</span>');
    o += rcRow(bi('demos.loan.rate'), '<span class="num">' + sch.monthlyRatePct + '%</span>');
    o += rcRow(bi(sch.method === 'flat' ? 'demos.loan.flat' : 'demos.loan.reducing'), '');
    o += '<div class="rc-rule"></div>';
    o += rcRow(bi('demos.loan.monthly'), '<span class="num">' + usd(sch.monthlyPaymentUsd) + '</span><br>' + khr(sch.monthlyPaymentKhr), 'rc-total');
    o += rcRow(bi('demos.loan.totalInterest'), '<span class="num">' + usd(sch.totalInterestUsd) + '</span>');
    o += rcRow(bi('demos.loan.totalRepay'), '<span class="num">' + usd(sch.totalRepayUsd) + '</span><br>' + khr(sch.totalRepayKhr), 'rc-total');
    if (S.loan.day1Simulated) {
      o += '<div class="rc-center" style="padding:6px 0"><span class="rc-stamp" data-s="queued">' + esc(t('demos.loan.overdue', null, 'km')) + ' / ' + esc(t('demos.loan.overdue', null, 'en')) + '</span></div>';
    }
    o += '<div class="rc-rule"></div>';
    o += '<div class="rc-center"><small>' + esc(t('receipt.rate', { rate: commas(S.khrRate) }, 'km')) + '</small><small>' + esc(t('receipt.rate', { rate: commas(S.khrRate) }, 'en')) + '</small></div>';
    o += '<div class="rc-center" style="margin-top:8px">' + esc(t('receipt.thanks', null, 'km')) + '<small>' + esc(t('receipt.thanks', null, 'en')) + '</small></div>';
    o += '</div><div class="thermal-edge-bottom" aria-hidden="true"></div>';
    return o;
  }

  /* ------------------------------------------------------------------ SVG charts */

  function barPath(bx, by, bw, bh, rad) {
    var r = Math.max(0, Math.min(rad, bh, bw / 2));
    return 'M' + r1(bx) + ',' + r1(by + bh) + 'V' + r1(by + r) + 'Q' + r1(bx) + ',' + r1(by) + ' ' + r1(bx + r) + ',' + r1(by) +
      'H' + r1(bx + bw - r) + 'Q' + r1(bx + bw) + ',' + r1(by) + ' ' + r1(bx + bw) + ',' + r1(by + r) + 'V' + r1(by + bh) + 'Z';
  }

  function yScale(maxVal) {
    var steps = [25, 50, 100, 200, 250, 500, 1000, 2000];
    var target = Math.max(maxVal, 1) * 1.05;
    var step = steps[steps.length - 1];
    for (var i = 0; i < steps.length; i++) { if (Math.ceil(target / steps[i]) <= 5) { step = steps[i]; break; } }
    var max = Math.ceil(target / step) * step;
    var ticks = [];
    for (var v = 0; v <= max; v += step) ticks.push(v);
    return { max: max, ticks: ticks };
  }

  function hostWidth(host) { return Math.max(280, Math.floor(host.clientWidth) || 600); }

  function chartShell(host, svg, extra) {
    host.classList.add('chart');
    host.innerHTML = svg + (extra || '') + '<div class="chart-tip" role="tooltip"></div><p class="sr-live" aria-live="polite"></p>';
    host.__w = Math.floor(host.clientWidth);
    bindTip(host);
    armDraw(host);
  }

  function bindTip(host) {
    if (host.__tipBound) return;
    host.__tipBound = true;
    function show(el) {
      var tip = $('.chart-tip', host);
      var live = $('.sr-live', host);
      if (!tip) return;
      var text = el.getAttribute('data-tip') || '';
      tip.textContent = text;
      var hr = host.getBoundingClientRect();
      var shape = $('.bar-shape', el) || el;
      var tr = shape.getBoundingClientRect();
      tip.classList.add('is-on');
      var w = tip.offsetWidth;
      var cx = clamp(tr.left - hr.left + tr.width / 2, w / 2 + 2, Math.max(w / 2 + 2, hr.width - w / 2 - 2));
      tip.style.left = cx + 'px';
      tip.style.top = Math.max(tr.top - hr.top, 28) + 'px';
      if (live) live.textContent = text;
    }
    function hide() { var tip = $('.chart-tip', host); if (tip) tip.classList.remove('is-on'); }
    host.addEventListener('pointerover', function (e) { var el = e.target.closest ? e.target.closest('[data-tip]') : null; if (el && host.contains(el)) show(el); });
    host.addEventListener('pointerout', function (e) {
      var el = e.target.closest ? e.target.closest('[data-tip]') : null;
      if (!el) return;
      var to = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest('[data-tip]') : null;
      if (to !== el) hide();
    });
    host.addEventListener('focusin', function (e) { var el = e.target.closest ? e.target.closest('[data-tip]') : null; if (el) show(el); });
    host.addEventListener('focusout', hide);
    host.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
    if ('ResizeObserver' in window) {
      var pending = false;
      new ResizeObserver(function () {
        var w = Math.floor(host.clientWidth);
        if (!w || w === host.__w || pending) return;
        pending = true;
        window.requestAnimationFrame(function () { pending = false; if (CHARTS[host.getAttribute('data-chart')]) CHARTS[host.getAttribute('data-chart')](host); });
      }).observe(host);
    }
  }

  function armDraw(host) {
    if (host.__armed) return;
    host.__armed = true;
    if (reduceMotion || !('IntersectionObserver' in window)) { host.classList.add('is-drawn'); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { host.classList.add('is-drawn'); io.disconnect(); } });
    }, { threshold: 0.2 });
    io.observe(host);
  }

  function axisRow(labels, padL, padR) {
    return '<div class="chart-axis-row" style="grid-template-columns:repeat(' + labels.length + ',minmax(0,1fr));padding:6px ' + padR + 'px 0 ' + padL + 'px">' +
      labels.map(function (l) { return '<span>' + esc(l) + '</span>'; }).join('') + '</div>';
  }

  function gridLines(ticks, max, m, iw, ih, withLabels, fmt) {
    var o = '<g class="chart-grid" aria-hidden="true">';
    ticks.forEach(function (v) {
      var y = r1(m.t + ih - (v / max) * ih);
      o += '<line' + (v === 0 ? ' class="base"' : '') + ' x1="' + m.l + '" x2="' + (m.l + iw) + '" y1="' + y + '" y2="' + y + '"/>';
      if (withLabels) o += '<text x="' + (m.l - 8) + '" y="' + (y + 4) + '" text-anchor="end">' + esc(fmt(v)) + '</text>';
    });
    return o + '</g>';
  }

  function renderChartA(host, flash) {
    var d = E.getChartAData();
    var W = hostWidth(host);
    var H = 300;
    var m = { l: 46, r: 10, t: 22, b: 34 };
    var iw = W - m.l - m.r;
    var ih = H - m.t - m.b;
    var sc = yScale(d.maxUsd);
    var n = d.points.length;
    var band = iw / n;
    var bw = Math.min(44, band * 0.62);
    var o = '<svg class="chart-svg" viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-labelledby="chart-a-title" focusable="false">';
    o += gridLines(sc.ticks, sc.max, m, iw, ih, true, function (v) { return '$' + v; });
    d.points.forEach(function (p, i) {
      var h = Math.max(3, (p.usd / sc.max) * ih);
      var bx = m.l + band * i + (band - bw) / 2;
      var by = m.t + ih - h;
      var vars = { hour: p.hour, usd: usd(p.usd), khr: khr(p.khr), orders: t('charts.a.orders', { n: p.orders }) };
      var tip = t('charts.a.tooltip', vars);
      o += '<g class="bar' + (p.isRush ? ' is-rush' : '') + (p.isRush && flash ? ' is-flash' : '') + '" tabindex="0" role="img" aria-label="' + esc(t('charts.a.aria', vars)) + '" data-tip="' + esc(tip) + '" style="--i:' + i + '">';
      o += '<rect class="bar-hit" x="' + r1(m.l + band * i) + '" y="' + m.t + '" width="' + r1(band) + '" height="' + ih + '"/>';
      o += '<path class="bar-shape" d="' + barPath(bx, by, bw, h, 6) + '"/>';
      o += '<text class="bar-val" x="' + r1(bx + bw / 2) + '" y="' + r1(by - 6) + '" text-anchor="middle">' + Math.round(p.usd) + '</text></g>';
      o += '<text class="axis-x' + (p.isRush ? ' is-rush' : '') + '" x="' + r1(bx + bw / 2) + '" y="' + (H - 12) + '" text-anchor="middle" aria-hidden="true">' + (band < 40 ? p.hour.slice(0, 2) : p.hour) + '</text>';
    });
    o += '</svg>';
    chartShell(host, o);
  }

  function renderChartB(host) {
    var d = E.getChartBData();
    var W = hostWidth(host);
    var compact = host.hasAttribute('data-compact');
    var H = compact ? 250 : 280;
    var m = { l: 46, r: 10, t: 22, b: 8 };
    var iw = W - m.l - m.r;
    var ih = H - m.t - m.b;
    var sc = yScale(d.maxUsd);
    var n = d.categories.length;
    var band = iw / n;
    var bw = Math.min(30, band * 0.3);
    var gap = 6;
    var o = '<svg class="chart-svg" viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-labelledby="chart-b-title" focusable="false">';
    o += gridLines(sc.ticks, sc.max, m, iw, ih, true, function (v) { return '$' + v; });
    var labels = [];
    d.categories.forEach(function (c, i) {
      var label = t('charts.b.' + c.key);
      labels.push(label);
      var cx = m.l + band * i + band / 2;
      [['before', c.beforeUsd, cx - gap / 2 - bw], ['after', c.afterUsd, cx + gap / 2]].forEach(function (s, j) {
        var h = Math.max(3, (s[1] / sc.max) * ih);
        var by = m.t + ih - h;
        var tip = t('charts.b.tooltip', { label: label, series: t('charts.b.' + s[0]), usd: usd(s[1]) });
        o += '<g class="bar bar-' + s[0] + '" tabindex="0" role="img" aria-label="' + esc(tip) + '" data-tip="' + esc(tip) + '" style="--i:' + (i * 2 + j) + '">';
        o += '<path class="bar-shape" d="' + barPath(s[2], by, bw, h, 6) + '"/>';
        o += '<text class="bar-val" x="' + r1(s[2] + bw / 2) + '" y="' + r1(by - 6) + '" text-anchor="middle">' + s[1] + '</text></g>';
      });
    });
    o += '</svg>';
    chartShell(host, o, axisRow(labels, m.l, m.r));
  }

  function renderChartC(host) {
    var d = E.getChartCData();
    var W = hostWidth(host);
    var H = 260;
    var m = { l: 10, r: 10, t: 24, b: 8 };
    var iw = W - m.l - m.r;
    var ih = H - m.t - m.b;
    var band = iw / 4;
    var bw = Math.min(46, band * 0.5);
    var lowNames = d.stock.lowItems.map(function (it) { return nameOf(it); }).join(', ');
    var bars = [
      { cls: 'bar-ok', v: d.loan.onTime, group: 0, label: t('charts.c.onTime'), tip: t('charts.c.onTime') + ' \u00B7 ' + t('charts.c.loans', { n: d.loan.onTime }) },
      { cls: 'bar-bad', v: d.loan.overdue, group: 0, label: t('charts.c.overdue'), tip: t('charts.c.overdue') + ' \u00B7 ' + t('charts.c.loans', { n: d.loan.overdue }) },
      { cls: 'bar-info', v: d.stock.healthyCount, group: 1, label: x('healthy'), tip: x('healthy') + ' \u00B7 ' + t('charts.c.lowStockCount', { n: d.stock.healthyCount }) },
      { cls: 'bar-warn', v: d.stock.lowCount, group: 1, label: t('charts.c.lowStock'), tip: t('charts.c.lowStock') + ' \u00B7 ' + t('charts.c.lowStockCount', { n: d.stock.lowCount }) + (lowNames ? ' \u00B7 ' + lowNames : '') }
    ];
    var maxes = [Math.max(d.loan.onTime, d.loan.overdue, 1), Math.max(d.stock.healthyCount, d.stock.lowCount, 1)];
    var o = '<svg class="chart-svg" viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-labelledby="chart-c-title" aria-label="' + esc(t('charts.c.aria', { onTime: d.loan.onTime, overdue: d.loan.overdue, low: d.stock.lowCount })) + '" focusable="false">';
    o += gridLines([0, 1, 2, 3, 4], 4, m, iw, ih, false, null);
    bars.forEach(function (b, i) {
      var h = b.v > 0 ? Math.max(4, (b.v / maxes[b.group]) * ih) : 2;
      var bx = m.l + band * i + (band - bw) / 2;
      var by = m.t + ih - h;
      o += '<g class="bar ' + b.cls + '" tabindex="0" role="img" aria-label="' + esc(b.tip) + '" data-tip="' + esc(b.tip) + '" style="--i:' + i + '">';
      o += '<rect class="bar-hit" x="' + r1(m.l + band * i) + '" y="' + m.t + '" width="' + r1(band) + '" height="' + ih + '"/>';
      o += '<path class="bar-shape" d="' + barPath(bx, by, bw, h, 8) + '"/>';
      o += '<text class="bar-val" x="' + r1(bx + bw / 2) + '" y="' + r1(by - 6) + '" text-anchor="middle">' + b.v + '</text></g>';
    });
    o += '</svg>';
    chartShell(host, o, axisRow(bars.map(function (b) { return b.label; }), m.l, m.r));
  }

  var CHARTS = { a: renderChartA, b: renderChartB, c: renderChartC };

  function kpi(label, value, extra) {
    return '<div class="rounded-tile bg-stone border border-rule p-3"><p class="text-xs text-ink-secondary">' + esc(label) + '</p><p class="num text-lg font-semibold">' + esc(value) + '</p>' + (extra || '') + '</div>';
  }

  function renderKpisA() {
    var host = $('#chart-a-kpis');
    if (!host) return;
    var d = E.getChartAData();
    var live = d.liveOrders > 0 ? '<p class="mt-1"><span class="chip chip-safe num">' + esc(x('liveTag')) + ' +' + d.liveOrders + '</span></p>' : '';
    host.innerHTML = kpi(x('dayUsd'), usd(d.totalUsd), live) + kpi(x('dayKhr'), khr(d.totalKhr)) +
      kpi(x('salesCount'), t('charts.a.orders', { n: d.totalOrders })) + kpi(t('charts.a.peak'), d.peakHour || '\u2013');
  }

  function renderKpisB() {
    var host = $('#chart-b-kpis');
    var d = E.getChartBData();
    var chip = $('#blocked-chip');
    if (chip) chip.textContent = t('solutions.chartB.blocked', { n: d.blocked.total });
    if (!host) return;
    host.innerHTML = kpi(x('reduced'), d.reductionPct + '%') + kpi(x('saved'), usd(d.savedUsd)) + kpi(x('blockedLabel'), String(d.blocked.total));
  }

  /* ------------------------------------------------------------------ hero (index) */

  function renderHero(S) {
    var tiles = $('#hero-tiles');
    if (!tiles) return;
    var c = S.coffee;
    var upcharge = c.draft.size === 'L' ? 0.5 : 0;
    tiles.innerHTML = c.items.slice(0, 3).map(function (it) {
      return '<button type="button" class="sku-tile" data-act="hero-add" data-id="' + it.id + '" data-fk="hero-add:' + it.id + '"><span class="sku-name">' + esc(nameOf(it)) +
        '</span><span class="sku-sub">' + esc(nameAlt(it)) + '</span><span class="sku-price num">' + usd(it.priceUsd + (it.drink ? upcharge : 0)) + '</span></button>';
    }).join('');
    var d = S.derived.coffee;
    $('#hero-total-usd').textContent = usd(d.totalUsd);
    $('#hero-total-khr').textContent = khr(d.totalKhr);
    var led = $('#hero-led');
    if (led) led.setAttribute('data-state', S.retail.offlineMode ? 'offline' : 'online');
    var r;
    if (c.cart.length) r = coffeeDraftReceipt(S); else r = c.lastReceipt || sampleReceipt(S);
    paintReceipt($('#hero-receipt'), receiptHtml(r), r.id + ':' + r.status);
  }

  /* ------------------------------------------------------------------ demos */

  var activeTab = 'coffee';
  var khqrOpen = false;
  var khqrTrigger = null;
  var skipAnimOnce = false;

  function setTab(name, focus) {
    if (['coffee', 'retail', 'loan'].indexOf(name) === -1) name = 'coffee';
    activeTab = name;
    skipAnimOnce = true;
    $$('[data-tab]').forEach(function (b) {
      var on = b.getAttribute('data-tab') === name;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.setAttribute('tabindex', on ? '0' : '-1');
      if (on && focus) b.focus();
    });
    $$('[data-panel]').forEach(function (p) {
      if (p.getAttribute('data-panel') === name) p.removeAttribute('hidden'); else p.setAttribute('hidden', '');
    });
    if (window.history && window.history.replaceState) window.history.replaceState(null, '', '#' + name);
    renderAll();
  }

  function pressed(sel, attr, value) {
    $$(sel).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute(attr)) === String(value) ? 'true' : 'false'); });
  }

  function setIfIdle(el, value) {
    if (el && document.activeElement !== el && String(el.value) !== String(value)) el.value = value;
  }

  function renderCoffee(S) {
    var c = S.coffee; var d = S.derived.coffee;
    var up = c.draft.size === 'L' ? 0.5 : 0;
    $('#coffee-menu').innerHTML = c.items.map(function (it) {
      return '<button type="button" class="sku-tile" data-act="coffee-add" data-id="' + it.id + '" data-fk="coffee-add:' + it.id + '"><span class="sku-name">' + esc(nameOf(it)) +
        '</span><span class="sku-sub">' + esc(nameAlt(it)) + '</span><span class="sku-price num">' + usd(it.priceUsd + (it.drink ? up : 0)) + '</span></button>';
    }).join('');
    pressed('[data-act="coffee-size"]', 'data-v', c.draft.size);
    pressed('[data-act="coffee-ice"]', 'data-v', c.draft.ice);
    pressed('[data-act="coffee-sugar"]', 'data-v', c.draft.sugar);

    var list = $('#coffee-cart');
    if (!c.cart.length) {
      list.innerHTML = '<li class="p-3 text-ink-secondary">' + esc(t('demos.coffee.empty')) + '</li>';
    } else {
      list.innerHTML = c.cart.map(function (l) {
        var mods = l.ice ? l.size + ' \u00B7 ' + t('demos.coffee.ice') + ' ' + l.ice + ' \u00B7 ' + t('demos.coffee.sugar') + ' ' + l.sugar : '';
        var nm = nameOf(l);
        return '<li class="flex items-center justify-between gap-3 rounded-tile bg-stone border border-rule p-3">' +
          '<div class="min-w-0"><p class="font-semibold">' + esc(nm) + '</p>' + (mods ? '<p class="text-xs text-ink-secondary num">' + esc(mods) + '</p>' : '') + '</div>' +
          '<div class="flex items-center gap-2 shrink-0">' +
          '<button type="button" class="key key-light !p-0 w-11" data-act="coffee-dec" data-id="' + esc(l.id) + '" data-fk="dec:' + esc(l.id) + '" aria-label="' + esc(t('demos.coffee.remove') + ': ' + nm) + '">&minus;</button>' +
          '<span class="num w-6 text-center font-semibold">' + l.qty + '</span>' +
          '<button type="button" class="key key-light !p-0 w-11" data-act="coffee-inc" data-id="' + esc(l.itemId) + '" data-size="' + esc(l.size) + '" data-ice="' + esc(l.ice || '') + '" data-sugar="' + esc(l.sugar || '') + '" data-fk="inc:' + esc(l.id) + '" aria-label="' + esc(t('demos.coffee.add') + ': ' + nm) + '">+</button>' +
          '<span class="num w-16 text-right">' + usd(l.unitUsd * l.qty) + '</span></div></li>';
      }).join('');
    }
    $('#coffee-subtotal').textContent = usd(d.subtotalUsd);
    $('#coffee-total').textContent = usd(d.totalUsd);
    $('#coffee-total-khr').textContent = khr(d.totalKhr);
    pressed('[data-act="coffee-pay"]', 'data-v', c.paymentMethod);
    var isK = c.paymentMethod === 'khqr';
    $('#coffee-cash-box').hidden = isK;
    $('#coffee-khqr-box').hidden = !isK;
    setIfIdle($('#tender-usd'), c.tenderUsd);
    setIfIdle($('#tender-khr'), c.tenderKhr);
    $('#coffee-change-usd').textContent = usd(d.changeUsd);
    $('#coffee-change-khr').textContent = khr(d.changeKhr);
    var st = $('#coffee-khqr-status');
    if (st) {
      var ver = c.khqrStatus === 'verified';
      st.textContent = t(ver ? 'khqr.verified' : 'khqr.waiting');
      st.className = 'mt-2 chip ' + (ver ? 'chip-safe' : 'chip-amber');
    }
  }

  function renderRetail(S) {
    var r = S.retail; var d = S.derived.retail;
    $('#retail-skus').innerHTML = r.skus.map(function (s) {
      var out = s.stock <= 0;
      var low = s.stock <= E.lowStockThreshold;
      var stockTxt = out ? t('demos.retail.stockOut') : low ? t('demos.retail.stockLow', { n: s.stock }) : t('demos.retail.stock', { n: s.stock });
      return '<button type="button" class="sku-tile" data-act="retail-add" data-id="' + s.id + '" data-fk="retail-add:' + s.id + '"' + (out ? ' disabled' : '') + '><span class="sku-name">' + esc(nameOf(s)) +
        '</span><span class="sku-sub num">' + esc(s.barcode) + '</span><span class="sku-sub ' + (low ? 'text-amber font-semibold' : '') + '">' + esc(stockTxt) +
        '</span><span class="sku-price num">' + usd(s.priceUsd) + '</span></button>';
    }).join('');
    var list = $('#retail-cart');
    if (!r.cart.length) {
      list.innerHTML = '<li class="p-3 text-ink-secondary">' + esc(t('demos.retail.empty')) + '</li>';
    } else {
      list.innerHTML = r.cart.map(function (l) {
        var nm = nameOf(l);
        return '<li class="flex items-center justify-between gap-3 rounded-tile bg-stone border border-rule p-3"><div class="min-w-0"><p class="font-semibold">' + esc(nm) +
          '</p><p class="text-xs text-ink-secondary num">' + l.qty + '\u00D7 ' + usd(l.unitUsd) + '</p></div><div class="flex items-center gap-3 shrink-0"><span class="num">' + usd(l.unitUsd * l.qty) +
          '</span><button type="button" class="key key-light key-sm" data-act="retail-void" data-id="' + esc(l.id) + '" data-fk="void:' + esc(l.id) + '" aria-label="' + esc(t('demos.retail.voidLine') + ': ' + nm) + '">' + esc(t('demos.retail.voidLine')) + '</button></div></li>';
      }).join('');
    }
    pressed('[data-act="retail-discount"]', 'data-v', r.discountPct);
    var pin = $('#retail-pin');
    var wasHidden = pin.hidden;
    pin.hidden = !r.pendingAction;
    if (wasHidden && r.pendingAction) { window.setTimeout(function () { var pi = $('#pin-input'); if (pi) pi.focus(); }, 30); }
    $('#retail-subtotal').textContent = usd(d.subtotalUsd);
    $('#retail-discount-usd').textContent = '-' + usd(d.discountUsd);
    $('#retail-total').textContent = usd(d.totalUsd);
    $('#retail-total-khr').textContent = khr(d.totalKhr);
    var w = $('#retail-wifi');
    w.setAttribute('aria-pressed', r.offlineMode ? 'true' : 'false');
    var net = $('#retail-net');
    net.className = 'chip ' + (r.offlineMode ? 'chip-signal' : 'chip-safe');
    $('#retail-net-text').textContent = t(r.offlineMode ? 'demos.retail.offline' : 'demos.retail.online');
    $('#retail-queue').textContent = r.offlineQueue.length ? t('demos.retail.queue', { n: r.offlineQueue.length }) : t('demos.retail.queueEmpty');
    $('#retail-sync').disabled = !r.offlineQueue.length && !r.offlineMode;
  }

  function renderLoan(S) {
    var sch = E.getLoanSchedule();
    var l = S.loan;
    setIfIdle($('#loan-principal'), l.principalUsd);
    setIfIdle($('#loan-term'), l.termMonths);
    setIfIdle($('#loan-rate'), l.monthlyRatePct);
    $('#loan-principal-out').textContent = '$' + commas(l.principalUsd);
    $('#loan-term-out').textContent = t('demos.loan.months', { n: l.termMonths });
    $('#loan-rate-out').textContent = l.monthlyRatePct + '%';
    pressed('[data-act="loan-method"]', 'data-v', l.method);
    $('#loan-monthly-usd').textContent = usd(sch.monthlyPaymentUsd);
    $('#loan-monthly-khr').textContent = khr(sch.monthlyPaymentKhr);
    $('#loan-interest-usd').textContent = usd(sch.totalInterestUsd);
    $('#loan-interest-khr').textContent = khr(sch.totalInterestKhr);
    $('#loan-repay-usd').textContent = usd(sch.totalRepayUsd);
    $('#loan-repay-khr').textContent = khr(sch.totalRepayKhr);
    $('#loan-rows').innerHTML = sch.rows.map(function (rw) {
      return '<tr><td>' + rw.month + '</td><td>' + usd(rw.paymentUsd) + '</td><td>' + usd(rw.principalUsd) + '</td><td>' + usd(rw.interestUsd) + '</td><td>' + usd(rw.balanceUsd) + '</td><td>' + khr(rw.paymentKhr) + '</td></tr>';
    }).join('');
    $('#loan-health').innerHTML = '<span class="chip chip-safe num"><span class="dot"></span>' + esc(t('demos.loan.onTime')) + ' ' + l.onTimeCount + '</span>' +
      '<span class="chip chip-signal num"><span class="dot"></span>' + esc(t('demos.loan.overdue')) + ' ' + l.overdueCount + '</span>';
    renderAlert($('#loan-alert'), S, true);
  }

  function renderAlert(host, S, withTitle) {
    if (!host) return;
    var a = S.loan.overdueAlertPreview;
    if (!a) {
      host.innerHTML = '<p class="text-ink-secondary">' + esc(t('demos.loan.alertEmpty')) + '</p>';
      return;
    }
    host.innerHTML = (withTitle ? '<p class="chip chip-safe">' + esc(t('demos.loan.alertSent')) + '</p>' : '') +
      '<div class="tg-bubble">' + esc(a.textKm) + '</div><div class="tg-bubble">' + esc(a.textEn) + '</div>';
  }

  function renderDemoReceipt(S) {
    var host = $('#demo-receipt');
    if (!host) return;
    var kind = $('#receipt-kind');
    var html; var rid; var r = null;
    if (activeTab === 'coffee') {
      r = S.coffee.cart.length ? coffeeDraftReceipt(S) : S.coffee.lastReceipt;
    } else if (activeTab === 'retail') {
      r = S.retail.cart.length ? retailDraftReceipt(S) : S.retail.lastReceipt;
    }
    if (activeTab === 'loan') {
      html = pawnReceiptHtml(S);
      rid = 'pawn:' + S.loan.principalUsd + ':' + S.loan.termMonths + ':' + S.loan.method + ':' + S.loan.monthlyRatePct + ':' + S.loan.day1Simulated + ':' + lang();
      if (kind) kind.textContent = t('demos.tab.loan');
    } else if (r) {
      html = receiptHtml(r);
      rid = r.id + ':' + r.status;
      if (kind) kind.textContent = t(activeTab === 'coffee' ? 'demos.tab.coffee' : 'demos.tab.retail');
    } else {
      html = emptyReceiptHtml();
      rid = 'empty:' + activeTab;
      if (kind) kind.textContent = t(activeTab === 'coffee' ? 'demos.tab.coffee' : 'demos.tab.retail');
    }
    paintReceipt(host, html, rid, skipAnimOnce);
    skipAnimOnce = false;
  }

  /* KHQR popup */

  function qrSvg(seed) {
    var N = 25;
    var s = 0;
    for (var i = 0; i < seed.length; i++) s = (s * 31 + seed.charCodeAt(i)) >>> 0;
    function rnd() { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }
    var grid = [];
    for (var y = 0; y < N; y++) { grid.push([]); for (var xx = 0; xx < N; xx++) grid[y].push(rnd() > 0.52 ? 1 : 0); }
    function finder(ox, oy) {
      for (var j = -1; j <= 7; j++) for (var k = -1; k <= 7; k++) {
        var gx = ox + k; var gy = oy + j;
        if (gx < 0 || gy < 0 || gx >= N || gy >= N) continue;
        var edge = j === 0 || j === 6 || k === 0 || k === 6;
        var core = j >= 2 && j <= 4 && k >= 2 && k <= 4;
        grid[gy][gx] = (j >= 0 && j <= 6 && k >= 0 && k <= 6 && (edge || core)) ? 1 : 0;
      }
    }
    finder(0, 0); finder(N - 7, 0); finder(0, N - 7);
    for (var cy = 9; cy <= 15; cy++) for (var cx = 9; cx <= 15; cx++) grid[cy][cx] = 0;
    var d = '';
    for (var py = 0; py < N; py++) for (var px = 0; px < N; px++) if (grid[py][px]) d += 'M' + (px + 2) + ' ' + (py + 2) + 'h1v1h-1z';
    return '<svg viewBox="0 0 ' + (N + 4) + ' ' + (N + 4) + '" role="img" aria-label="' + esc(t('khqr.qrAria')) + '" shape-rendering="crispEdges"><rect width="' + (N + 4) + '" height="' + (N + 4) + '" fill="#fff"/><path d="' + d + '" fill="#161514"/>' +
      '<circle cx="' + ((N + 4) / 2) + '" cy="' + ((N + 4) / 2) + '" r="3.6" fill="#006AFF"/><text x="' + ((N + 4) / 2) + '" y="' + ((N + 4) / 2 + 1.5) + '" text-anchor="middle" font-size="4.4" font-weight="700" fill="#fff" font-family="Kantumruy Pro, sans-serif" shape-rendering="auto">\u17DB</text></svg>';
  }

  function renderKhqr(S) {
    var root = $('#khqr-root');
    if (!root) return;
    var c = S.coffee;
    if (!khqrOpen || c.khqrStatus === 'idle' || !c.khqr) {
      if (root.firstChild) { root.innerHTML = ''; document.body.style.overflow = ''; }
      return;
    }
    var ver = c.khqrStatus === 'verified';
    var q = c.khqr;
    var wasOpen = !!root.firstChild;
    root.innerHTML = '<div class="khqr-backdrop" data-act="khqr-backdrop"><div class="khqr-dialog" role="dialog" aria-modal="true" aria-labelledby="khqr-title" data-state="' + (ver ? 'verified' : 'pending') + '" tabindex="-1">' +
      '<h2 id="khqr-title" class="text-xl font-bold">' + esc(t('khqr.title')) + '</h2><p class="mt-1 text-sm text-ink-secondary">' + esc(t('khqr.scan')) + '</p>' +
      '<div class="khqr-code mt-5"><span class="khqr-pulse-ring" aria-hidden="true"></span><span class="khqr-pulse-ring is-second" aria-hidden="true"></span>' + qrSvg(q.ref) + '</div>' +
      '<p class="mt-5 text-center"><span class="chip chip-rig"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><rect x="2" y="5" width="8" height="6" rx="1.5" fill="currentColor"/><path d="M4 5V3.5a2 2 0 014 0V5" stroke="currentColor" stroke-width="1.5"/></svg>' + esc(t('khqr.amountLocked')) + '</span></p>' +
      '<dl class="mt-4 grid gap-1 text-sm">' +
      '<div class="flex justify-between gap-3"><dt class="text-ink-secondary">' + esc(t('khqr.amountUsd')) + '</dt><dd class="num font-semibold">' + usd(q.amountUsd) + '</dd></div>' +
      '<div class="flex justify-between gap-3"><dt class="text-ink-secondary">' + esc(t('khqr.amountKhr')) + '</dt><dd class="num font-semibold">' + khr(q.amountKhr) + '</dd></div>' +
      '<div class="flex justify-between gap-3"><dt class="text-ink-secondary">' + esc(t('khqr.merchant')) + '</dt><dd>' + esc(t('receipt.shop')) + '</dd></div>' +
      '<div class="flex justify-between gap-3"><dt class="text-ink-secondary">' + esc(t('khqr.ref')) + '</dt><dd class="num">' + esc(q.ref) + '</dd></div></dl>' +
      '<p class="mt-4 text-center font-semibold ' + (ver ? 'text-safe' : 'text-amber') + '" role="status">' + esc(t(ver ? 'khqr.verified' : 'khqr.waiting')) + '</p>' +
      '<div class="mt-4 grid gap-3">' +
      (ver ? '<button type="button" class="key key-safe" data-act="khqr-confirm" data-fk="khqr-confirm">' + esc(t('khqr.confirm')) + '</button>'
        : '<button type="button" class="key key-primary" data-act="khqr-verify" data-fk="khqr-verify">' + esc(t('khqr.verify')) + '</button>') +
      '<button type="button" class="key key-light" data-act="khqr-cancel" data-fk="khqr-cancel">' + esc(t('khqr.cancel')) + '</button>' +
      '<button type="button" class="key key-light" data-act="khqr-close" data-fk="khqr-close">' + esc(t('khqr.close')) + '</button></div>' +
      '<p class="mt-3 text-center text-xs text-ink-secondary">' + esc(t('khqr.demoNote')) + '</p></div></div>';
    document.body.style.overflow = 'hidden';
    var dlg = $('.khqr-dialog', root);
    if (!wasOpen || !root.contains(document.activeElement)) {
      var first = $('button', dlg);
      window.setTimeout(function () { if (first && document.body.contains(first) && !root.contains(document.activeElement)) first.focus(); }, 20);
    }
  }

  function closeKhqr() {
    khqrOpen = false;
    renderAll();
    if (khqrTrigger && document.body.contains(khqrTrigger)) khqrTrigger.focus();
  }

  /* ------------------------------------------------------------------ solutions / rollout / contact */

  var transfers = [];

  function renderSolutions(S) {
    renderAlert($('#overdue-alert'), S, false);
    var log = $('#transfer-log');
    if (log) {
      log.innerHTML = transfers.map(function (tr) {
        return '<li class="rounded-tile bg-stone border border-rule p-3 text-sm"><span class="num font-semibold">' + esc(tr) + '</span> \u00B7 ' + esc(t('solutions.transfer.done')) + '</li>';
      }).join('');
    }
  }

  function renderRollout(S) {
    var r = S.retail;
    var led = $('#drill-led');
    if (!led) return;
    led.setAttribute('data-state', r.offlineMode ? 'offline' : 'online');
    $('#drill-status').textContent = t(r.offlineMode ? 'demos.retail.offline' : 'demos.retail.online');
    $('#drill-queue').textContent = String(r.offlineQueue.length);
    $('#drill-sync').textContent = r.lastSync ? t('demos.retail.synced', { n: r.lastSync.count }) : x('none');
    $('#drill-wifi').setAttribute('aria-pressed', r.offlineMode ? 'true' : 'false');
    var rc = r.lastReceipt;
    paintReceipt($('#drill-receipt'), rc ? receiptHtml(rc) : emptyReceiptHtml(), rc ? rc.id + ':' + rc.status : 'empty', false);
  }

  function businessText() {
    var sel = $('#f-business');
    if (!sel || !sel.value) return '\u2026';
    return sel.options[sel.selectedIndex].textContent;
  }

  function buildMessage() {
    var name = ($('#f-name').value || '').trim() || '\u2026';
    var phone = ($('#f-phone').value || '').trim() || '\u2026';
    var need = ($('#f-need').value || '').trim() || '\u2026';
    return t('contact.form.msgTemplate', { name: name, business: businessText(), phone: phone, need: need });
  }

  function renderContact() {
    var form = $('#consult-form');
    if (!form) return;
    var msg = buildMessage();
    $('#msg-preview').textContent = msg;
    var base = CFG.telegramUrl || 'https://t.me/BayonSolution';
    var url = base + '?text=' + encodeURIComponent(msg);
    var link = $('#tg-link');
    link.setAttribute('href', url);
    link.textContent = url;
    var sel = $('#f-business').value;
    $$('[data-chip]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-chip') === sel ? 'true' : 'false'); });
  }

  /* ------------------------------------------------------------------ render all */

  var scheduled = false;
  var lastEvent = null;
  function renderAll(detail) {
    if (detail) lastEvent = detail;
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(function () {
      scheduled = false;
      var ev = lastEvent; lastEvent = null;
      var S = E.getState();
      var sale = ev && /^(coffee:complete|retail:complete|retail:sync|retail:offline)$/.test(ev.type);
      withFocus(function () {
        if ($('#hero-tiles')) renderHero(S);
        if ($('#coffee-menu')) { renderCoffee(S); renderRetail(S); renderLoan(S); renderDemoReceipt(S); renderKhqr(S); }
        if ($('#overdue-alert')) renderSolutions(S);
        if ($('#drill-led')) renderRollout(S);
        renderContact();
        $$('.chart-wrap[data-chart]').forEach(function (h) {
          var k = h.getAttribute('data-chart');
          if (CHARTS[k]) CHARTS[k](h, k === 'a' && sale);
        });
        renderKpisA();
        renderKpisB();
        Object.keys(MSG).forEach(paintMsg);
      });
    });
  }

  /* ------------------------------------------------------------------ actions */

  var ACTIONS = {
    'hero-add': function (el) {
      if (E.getState().coffee.paymentMethod !== 'cash') E.setPaymentMethod('cash');
      E.addCoffeeItem(el.getAttribute('data-id'));
      say('hero-msg', null);
    },
    'hero-complete': function () {
      var S = E.getState();
      if (!S.coffee.cart.length) { say('hero-msg', 'demos.coffee.cartEmpty', null, 'bad'); return; }
      if (S.coffee.paymentMethod !== 'cash') E.setPaymentMethod('cash');
      E.setCoffeeTenderExact();
      var r = E.completeCoffeeOrder();
      if (r.ok) say('hero-msg', 'demos.coffee.done', { n: r.receipt.orderNo }, 'ok'); else say('hero-msg', 'demos.coffee.insufficient', null, 'bad');
    },
    'demo-reset': function () {
      khqrOpen = false;
      E.resetDemoState();
      Object.keys(MSG).forEach(function (k) { MSG[k] = null; });
      say('demo-msg', 'demos.resetDone', null, 'ok');
    },
    'coffee-size': function (el) { E.setCoffeeDraft({ size: el.getAttribute('data-v') }); },
    'coffee-ice': function (el) { E.setCoffeeDraft({ ice: el.getAttribute('data-v') }); },
    'coffee-sugar': function (el) { E.setCoffeeDraft({ sugar: el.getAttribute('data-v') }); },
    'coffee-add': function (el) { E.addCoffeeItem(el.getAttribute('data-id')); say('coffee-msg', null); },
    'coffee-dec': function (el) { E.removeCoffeeItem(el.getAttribute('data-id'), 1); },
    'coffee-inc': function (el) {
      E.addCoffeeItem(el.getAttribute('data-id'), { size: el.getAttribute('data-size'), ice: el.getAttribute('data-ice') || undefined, sugar: el.getAttribute('data-sugar') || undefined, qty: 1 });
    },
    'coffee-pay': function (el) { E.setPaymentMethod(el.getAttribute('data-v')); say('coffee-msg', null); },
    'coffee-exact': function () { E.setCoffeeTenderExact(); },
    'coffee-complete': function (el) {
      var S = E.getState();
      var c = S.coffee;
      khqrTrigger = el;
      if (!c.cart.length) { say('coffee-msg', 'demos.coffee.cartEmpty', null, 'bad'); return; }
      if (c.paymentMethod === 'khqr' && c.khqrStatus !== 'verified') {
        if (c.khqrStatus === 'idle') E.startKhqrPayment();
        khqrOpen = true;
        say('coffee-msg', 'demos.coffee.pending', null, 'warn');
        renderAll();
        return;
      }
      var r = E.completeCoffeeOrder();
      if (r.ok) say('coffee-msg', 'demos.coffee.done', { n: r.receipt.orderNo }, 'ok');
      else if (r.reason === 'insufficient') say('coffee-msg', 'demos.coffee.insufficient', null, 'bad');
      else if (r.reason === 'empty') say('coffee-msg', 'demos.coffee.cartEmpty', null, 'bad');
    },
    'khqr-verify': function () { E.verifyKhqrPayment(); },
    'khqr-confirm': function () {
      var r = E.completeCoffeeOrder();
      if (r.ok) { khqrOpen = false; say('coffee-msg', 'demos.coffee.done', { n: r.receipt.orderNo }, 'ok'); }
      renderAll();
      if (r.ok && khqrTrigger && document.body.contains(khqrTrigger)) khqrTrigger.focus();
    },
    'khqr-cancel': function () { E.cancelKhqrPayment(); say('coffee-msg', null); closeKhqr(); },
    'khqr-close': function () { closeKhqr(); },
    'khqr-backdrop': function (el, e) { if (e.target === el) closeKhqr(); },

    'retail-add': function (el) {
      var r = E.addRetailSku(el.getAttribute('data-id'), 1);
      if (!r.ok && r.reason === 'out-of-stock') say('retail-msg', 'demos.retail.outOfStock', null, 'bad'); else say('retail-msg', null);
    },
    'retail-void': function (el) {
      var r = E.removeRetailSku(el.getAttribute('data-id'));
      if (!r.ok && r.reason === 'pin-required') say('retail-msg', 'demos.retail.blocked', null, 'warn'); else say('retail-msg', null);
    },
    'retail-discount': function (el) {
      var r = E.requestDiscount(Number(el.getAttribute('data-v')));
      if (!r.ok && r.reason === 'pin-required') say('retail-msg', 'demos.retail.blocked', null, 'warn'); else say('retail-msg', null);
    },
    'retail-pin-cancel': function () { E.cancelPendingAction(); say('retail-msg', null); },
    'retail-wifi': function () {
      var r = E.toggleOfflineMode();
      if (r.offlineMode) say('retail-msg', 'demos.retail.offline', null, 'warn');
      else if (r.synced > 0) say('retail-msg', 'demos.retail.synced', { n: r.synced }, 'ok');
      else say('retail-msg', 'demos.retail.online', null, 'ok');
    },
    'retail-sync': function () {
      var r = E.syncOfflineQueue();
      say('retail-msg', 'demos.retail.synced', { n: r.count }, 'ok');
    },
    'retail-complete': function () {
      var r = E.completeRetailOrder();
      if (!r.ok) say('retail-msg', 'demos.coffee.cartEmpty', null, 'bad');
      else if (r.queued) say('retail-msg', 'demos.retail.queued', null, 'warn');
      else say('retail-msg', 'demos.retail.done', { n: r.receipt.orderNo }, 'ok');
    },

    'loan-method': function (el) { E.updateLoanParams({ method: el.getAttribute('data-v') }); },
    'loan-overdue': function () { E.simulateDay1Overdue(); say('loan-msg', 'demos.loan.alertSent', null, 'ok'); },

    'sol-discount': function () {
      var r = E.requestDiscount(15);
      if (!r.ok && r.reason === 'pin-required') { E.cancelPendingAction(); say('result-discount', 'solutions.discount.blocked', null, 'bad'); }
      else { E.requestDiscount(0); say('result-discount', 'demos.retail.pinOk', null, 'ok'); }
    },
    'sol-overdue': function () { E.simulateDay1Overdue(); say('result-overdue', 'solutions.overdue.sent', null, 'ok'); },
    'sol-transfer': function () {
      var d = new Date();
      transfers.unshift(('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2));
      transfers = transfers.slice(0, 3);
      say('result-transfer', 'solutions.transfer.done', null, 'ok');
      renderAll();
    },

    'drill-wifi': function () {
      var r = E.toggleOfflineMode();
      if (r.offlineMode) say('drill-msg', 'demos.retail.offline', null, 'warn');
      else if (r.synced > 0) say('drill-msg', 'demos.retail.synced', { n: r.synced }, 'ok');
      else say('drill-msg', 'demos.retail.online', null, 'ok');
    },
    'drill-ring': function () {
      var S = E.getState();
      var sku = null;
      S.retail.skus.forEach(function (s) { if (!sku && s.stock > 0) sku = s; });
      if (!sku) { say('drill-msg', 'demos.retail.outOfStock', null, 'bad'); return; }
      E.addRetailSku(sku.id, 1);
      var r = E.completeRetailOrder();
      if (r.ok && r.queued) say('drill-msg', 'demos.retail.queued', null, 'warn');
      else if (r.ok) say('drill-msg', 'demos.retail.done', { n: r.receipt.orderNo }, 'ok');
    },
    'drill-sync': function () {
      var r = E.syncOfflineQueue();
      say('drill-msg', 'demos.retail.synced', { n: r.count }, 'ok');
    }
  };

  function bindEvents() {
    document.addEventListener('click', function (e) {
      var el = e.target.closest ? e.target.closest('[data-act]') : null;
      if (el && ACTIONS[el.getAttribute('data-act')]) { ACTIONS[el.getAttribute('data-act')](el, e); return; }
      var tab = e.target.closest ? e.target.closest('[data-tab]') : null;
      if (tab) setTab(tab.getAttribute('data-tab'));
    });

    document.addEventListener('keydown', function (e) {
      if (khqrOpen) {
        if (e.key === 'Escape') { e.preventDefault(); closeKhqr(); return; }
        if (e.key === 'Tab') {
          var dlg = $('.khqr-dialog');
          if (!dlg) return;
          var f = $$('button', dlg).filter(function (b) { return !b.disabled; });
          if (!f.length) return;
          var firstEl = f[0]; var lastEl = f[f.length - 1];
          if (e.shiftKey && (document.activeElement === firstEl || document.activeElement === dlg)) { e.preventDefault(); lastEl.focus(); }
          else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); firstEl.focus(); }
        }
        return;
      }
      var tabBtn = e.target.closest ? e.target.closest('[data-tab]') : null;
      if (tabBtn && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        var order = ['coffee', 'retail', 'loan'];
        var i = order.indexOf(tabBtn.getAttribute('data-tab'));
        i = (i + (e.key === 'ArrowRight' ? 1 : order.length - 1)) % order.length;
        e.preventDefault();
        setTab(order[i], true);
      }
    });

    var tu = $('#tender-usd'); var tk = $('#tender-khr');
    function tender() { E.setCoffeeTender(parseFloat(tu.value) || 0, parseInt(tk.value, 10) || 0); say('coffee-msg', null); }
    if (tu) tu.addEventListener('input', tender);
    if (tk) tk.addEventListener('input', tender);

    var pf = $('#pin-form');
    if (pf) pf.addEventListener('submit', function (e) {
      e.preventDefault();
      var inp = $('#pin-input');
      var r = E.verifyManagerPin(inp.value);
      inp.value = '';
      if (r.ok) say('retail-msg', 'demos.retail.pinOk', null, 'ok');
      else { say('retail-msg', 'demos.retail.pinWrong', null, 'bad'); inp.focus(); }
    });

    var lp = $('#loan-principal'); var lt = $('#loan-term'); var lr = $('#loan-rate');
    if (lp) lp.addEventListener('input', function () { E.updateLoanParams({ principalUsd: Number(lp.value) }); });
    if (lt) lt.addEventListener('input', function () { E.updateLoanParams({ termMonths: Number(lt.value) }); });
    if (lr) lr.addEventListener('input', function () { E.updateLoanParams({ monthlyRatePct: Number(lr.value) }); });

    var cf = $('#consult-form');
    if (cf) {
      ['f-name', 'f-phone', 'f-need'].forEach(function (id) { $('#' + id).addEventListener('input', function () { $('#' + id).removeAttribute('aria-invalid'); renderContact(); }); });
      $('#f-business').addEventListener('change', renderContact);
      $$('[data-chip]').forEach(function (b) {
        b.addEventListener('click', function () { $('#f-business').value = b.getAttribute('data-chip'); renderContact(); });
      });
      cf.addEventListener('submit', function (e) {
        e.preventDefault();
        var nm = $('#f-name'); var ph = $('#f-phone');
        var bad = !nm.value.trim() ? nm : !ph.value.trim() ? ph : null;
        nm.setAttribute('aria-invalid', nm.value.trim() ? 'false' : 'true');
        ph.setAttribute('aria-invalid', ph.value.trim() ? 'false' : 'true');
        if (bad) { say('form-msg', 'contact.form.required', null, 'bad'); bad.focus(); return; }
        say('form-msg', 'contact.telegram', null, 'ok');
        renderContact();
        window.open($('#tg-link').getAttribute('href'), '_blank', 'noopener');
      });
    }
  }

  /* ------------------------------------------------------------------ boot */

  function boot() {
    if (page === 'demos') {
      var root = document.createElement('div');
      root.id = 'khqr-root';
      document.body.appendChild(root);
      var h = (window.location.hash || '').replace('#', '');
      if (['coffee', 'retail', 'loan'].indexOf(h) !== -1) activeTab = h;
      setTab(activeTab);
    }
    initChrome();
    applyBi();
    bindEvents();
    E.subscribe(function (detail) { renderAll(detail); });
    window.addEventListener('bayon:langchange', function () { applyBi(); renderAll(); });
    renderAll();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
