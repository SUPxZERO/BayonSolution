/*
 * BayonSolution · Concept 02 variations (2.1–2.5) shared simulator engine.
 * Global: window.BAYON_2X_ENGINE
 *
 * State lives in sessionStorage['bayon_2x_state'] so a sale rung on demos.html shows up
 * on index.html / solutions.html charts immediately. Every mutation dispatches
 * window 'bayon:statechange' with detail { type, state }.
 *
 * Mutators return { ok: boolean, reason?: string, ... }.
 *   reasons: 'empty' | 'insufficient' | 'khqr-pending' | 'out-of-stock' | 'pin-required' | 'wrong-pin' | 'unknown-item'
 *
 * Public API
 *   getState(), resetDemoState(), subscribe(fn), getRate()
 *   Coffee : setCoffeeDraft({size,ice,sugar}), addCoffeeItem(itemId, {size,ice,sugar,qty}),
 *            removeCoffeeItem(lineId, qty?), setCoffeeTender(usd, khr) | ({usd,khr}),
 *            setCoffeeTenderExact(), setPaymentMethod('cash'|'khqr'), startKhqrPayment(),
 *            verifyKhqrPayment(), cancelKhqrPayment(), completeCoffeeOrder(), getCoffeeTotals()
 *   Retail : addRetailSku(skuId, qty?), removeRetailSku(skuId, qty?), requestDiscount(pct),
 *            verifyManagerPin(pin), cancelPendingAction(), toggleOfflineMode(), setOfflineMode(bool),
 *            completeRetailOrder(), syncOfflineQueue(), getRetailTotals()
 *   Loan   : updateLoanParams({principalUsd, termMonths, method, monthlyRatePct}),
 *            getLoanSchedule(), simulateDay1Overdue()
 *   Charts : getChartAData(), getChartBData(), getChartCData()
 *   Helpers: roundKhr100(khr)
 */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'bayon_2x_state';
  var VERSION = 1;
  var MANAGER_PIN = '4050';
  var RUSH_HOUR = '18:00';
  var LOW_STOCK = 5;
  var EVENT_NAME = 'bayon:statechange';
  var SIZE_UPCHARGE = 0.5;
  var MODS = ['0%', '50%', '100%'];

  /* ------------------------------------------------------------------ helpers */

  function clone(o) {
    return JSON.parse(JSON.stringify(o));
  }

  function round2(n) {
    return Math.round((Number(n) + 1e-9) * 100) / 100;
  }

  function roundKhr100(khr) {
    var n = Number(khr);
    if (!isFinite(n)) return 0;
    var r = Math.round(n / 100) * 100;
    return r === 0 ? 0 : r;
  }

  function getRate() {
    var cfg = global.BAYON_CONFIG;
    return cfg && Number(cfg.khrRate) > 0 ? Number(cfg.khrRate) : 4050;
  }

  function num(v, fallback) {
    var n = Number(v);
    return isFinite(n) ? n : fallback;
  }

  function clamp(n, lo, hi) {
    return Math.min(hi, Math.max(lo, n));
  }

  function pad(n, w) {
    var s = String(n);
    while (s.length < w) s = '0' + s;
    return s;
  }

  function timeLabel(d) {
    return pad(d.getHours(), 2) + ':' + pad(d.getMinutes(), 2);
  }

  /* ------------------------------------------------------------------ defaults */

  function defaults() {
    return {
      version: VERSION,
      coffee: {
        items: [
          { id: 'iced-latte', nameEn: 'Iced Latte', nameKm: 'កាហ្វេទឹកដោះគោទឹកកក', priceUsd: 2.75, drink: true },
          { id: 'khmer-iced-coffee', nameEn: 'Khmer Iced Coffee', nameKm: 'កាហ្វេទឹកដោះគោខាប់', priceUsd: 2.1, drink: true },
          { id: 'matcha-latte', nameEn: 'Matcha Latte', nameKm: 'ម៉ាត់ឆាឡាតេ', priceUsd: 3.25, drink: true },
          { id: 'passion-soda', nameEn: 'Passion Soda', nameKm: 'ផាសិនសូដា', priceUsd: 2.25, drink: true },
          { id: 'palm-sugar-espresso', nameEn: 'Palm Sugar Espresso', nameKm: 'អេស្ប្រេសសូស្ករត្នោត', priceUsd: 2.6, drink: true },
          { id: 'butter-croissant', nameEn: 'Butter Croissant', nameKm: 'នំក្រូសង់ប៊ឺ', priceUsd: 2.4, drink: false }
        ],
        draft: { size: 'M', ice: '50%', sugar: '50%' },
        cart: [],
        tenderUsd: 0,
        tenderKhr: 0,
        paymentMethod: 'cash',
        khqrStatus: 'idle',
        khqr: null,
        orderSeq: 0,
        lastReceipt: null
      },
      retail: {
        skus: [
          { id: 'angkor-pure-milk-1l', barcode: '8851001000014', nameEn: 'Angkor Pure Milk 1L', nameKm: 'ទឹកដោះគោស្រស់អង្គរ 1L', priceUsd: 1.8, stock: 14, initialStock: 14 },
          { id: 'phka-rumduol-rice-5kg', barcode: '8851001000021', nameEn: 'Phka Rumduol Rice 5kg', nameKm: 'អង្ករផ្ការំដួល 5kg', priceUsd: 7.5, stock: 6, initialStock: 6 },
          { id: 'kampot-black-pepper-100g', barcode: '8851001000038', nameEn: 'Kampot Black Pepper 100g', nameKm: 'ម្រេចខ្មៅកំពត 100g', priceUsd: 3.2, stock: 5, initialStock: 5 },
          { id: 'amoxicillin-500mg-strip', barcode: '8851001000045', nameEn: 'Amoxicillin 500mg Strip', nameKm: 'អាម៉ុកស៊ីស៊ីលីន 500mg (មួយបន្ទះ)', priceUsd: 2.4, stock: 4, initialStock: 4 },
          { id: 'electrolyte-ors-pack', barcode: '8851001000052', nameEn: 'Electrolyte ORS Pack', nameKm: 'ថ្នាំម្សៅ ORS បំប៉នជាតិទឹក', priceUsd: 0.6, stock: 9, initialStock: 9 },
          { id: 'mineral-water-case', barcode: '8851001000069', nameEn: 'Mineral Water Case', nameKm: 'ទឹកបរិសុទ្ធមួយកេស', priceUsd: 3.0, stock: 12, initialStock: 12 }
        ],
        cart: [],
        discountPct: 0,
        pinVerified: false,
        pendingAction: null,
        offlineMode: false,
        offlineQueue: [],
        orderSeq: 0,
        lastReceipt: null,
        lastSync: null,
        stats: { blockedDiscounts: 0, blockedVoids: 0, pinFailures: 0, approvals: 0 }
      },
      loan: {
        ticket: '#PK-804',
        principalUsd: 2000,
        termMonths: 12,
        method: 'flat',
        monthlyRatePct: 2.5,
        onTimeCount: 42,
        overdueCount: 3,
        day1Simulated: false,
        overdueAlertPreview: null
      },
      hourlySales: [
        { hour: '12:00', usd: 120.5, orders: 8 },
        { hour: '13:00', usd: 168.25, orders: 11 },
        { hour: '14:00', usd: 96.0, orders: 6 },
        { hour: '15:00', usd: 84.75, orders: 5 },
        { hour: '16:00', usd: 132.4, orders: 9 },
        { hour: '17:00', usd: 215.6, orders: 14 },
        { hour: '18:00', usd: 342.8, orders: 23 },
        { hour: '19:00', usd: 276.3, orders: 19 }
      ],
      liveSales: { orders: 0, usd: 0 }
    };
  }

  /* ------------------------------------------------------------------ storage */

  var memoryState = null;

  function store() {
    try {
      return global.sessionStorage || null;
    } catch (e) {
      return null;
    }
  }

  function load() {
    var s = store();
    if (s) {
      try {
        var raw = s.getItem(STORAGE_KEY);
        if (raw) {
          var parsed = JSON.parse(raw);
          if (parsed && parsed.version === VERSION && parsed.coffee && parsed.retail && parsed.loan && parsed.hourlySales) {
            return parsed;
          }
        }
      } catch (e) {
        /* fall through to defaults */
      }
    } else if (memoryState) {
      return clone(memoryState);
    }
    return defaults();
  }

  function save(st) {
    memoryState = st;
    var s = store();
    if (!s) return;
    try {
      s.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch (e) {
      /* storage may be full or blocked */
    }
  }

  function emit(type, st) {
    if (typeof global.dispatchEvent !== 'function' || typeof global.CustomEvent !== 'function') return;
    global.dispatchEvent(new global.CustomEvent(EVENT_NAME, { detail: { type: type, state: clone(st) } }));
  }

  function mutate(type, fn) {
    var st = load();
    var result = fn(st) || { ok: true };
    save(st);
    emit(type, st);
    return result;
  }

  /* ------------------------------------------------------------------ hourly sales */

  function addSale(st, usd) {
    var bucket = null;
    for (var i = 0; i < st.hourlySales.length; i++) {
      if (st.hourlySales[i].hour === RUSH_HOUR) bucket = st.hourlySales[i];
    }
    if (!bucket) return;
    bucket.usd = round2(bucket.usd + usd);
    bucket.orders += 1;
    st.liveSales.orders += 1;
    st.liveSales.usd = round2(st.liveSales.usd + usd);
  }

  /* ------------------------------------------------------------------ coffee */

  function findById(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function normMod(v, fallback) {
    return MODS.indexOf(v) !== -1 ? v : fallback;
  }

  function coffeeLineId(itemId, size, ice, sugar) {
    return [itemId, size, ice || '-', sugar || '-'].join('|');
  }

  function coffeeTotalsOf(st) {
    var c = st.coffee;
    var rate = getRate();
    var subtotal = 0;
    c.cart.forEach(function (l) {
      subtotal += l.unitUsd * l.qty;
    });
    var totalUsd = round2(subtotal);
    var exactKhr = totalUsd * rate;
    var dueKhr = roundKhr100(exactKhr);
    var tenderUsd = num(c.tenderUsd, 0);
    var tenderKhr = num(c.tenderKhr, 0);
    var tenderEqKhr = tenderUsd * rate + tenderKhr;
    var isKhqr = c.paymentMethod === 'khqr';
    var changeKhr = isKhqr ? 0 : roundKhr100(tenderEqKhr - dueKhr);
    var enough = totalUsd > 0 && (isKhqr ? c.khqrStatus === 'verified' : changeKhr >= 0);
    return {
      itemCount: c.cart.reduce(function (n, l) { return n + l.qty; }, 0),
      subtotalUsd: totalUsd,
      totalUsd: totalUsd,
      totalKhr: dueKhr,
      roundingKhr: dueKhr - exactKhr,
      rate: rate,
      tenderUsd: tenderUsd,
      tenderKhr: tenderKhr,
      tenderEqKhr: tenderEqKhr,
      changeKhr: changeKhr > 0 ? changeKhr : 0,
      changeUsd: changeKhr > 0 ? round2(changeKhr / rate) : 0,
      shortKhr: changeKhr < 0 ? -changeKhr : 0,
      paymentMethod: c.paymentMethod,
      khqrStatus: c.khqrStatus,
      enough: enough
    };
  }

  function resetKhqr(c) {
    c.khqrStatus = 'idle';
    c.khqr = null;
  }

  function setCoffeeDraft(partial) {
    return mutate('coffee:draft', function (st) {
      var d = st.coffee.draft;
      partial = partial || {};
      if (partial.size === 'M' || partial.size === 'L') d.size = partial.size;
      d.ice = normMod(partial.ice, d.ice);
      d.sugar = normMod(partial.sugar, d.sugar);
      return { ok: true, draft: clone(d) };
    });
  }

  function addCoffeeItem(itemId, opts) {
    return mutate('coffee:add', function (st) {
      var c = st.coffee;
      var item = findById(c.items, itemId);
      if (!item) return { ok: false, reason: 'unknown-item' };
      opts = opts || {};
      var qty = Math.max(1, Math.floor(num(opts.qty, 1)));
      var size = 'M';
      var ice = null;
      var sugar = null;
      if (item.drink) {
        size = (opts.size || c.draft.size) === 'L' ? 'L' : 'M';
        ice = normMod(opts.ice, c.draft.ice);
        sugar = normMod(opts.sugar, c.draft.sugar);
      }
      var unit = round2(item.priceUsd + (item.drink && size === 'L' ? SIZE_UPCHARGE : 0));
      var lineId = coffeeLineId(item.id, size, ice, sugar);
      var line = findById(c.cart, lineId);
      if (line) {
        line.qty += qty;
      } else {
        line = { id: lineId, itemId: item.id, nameEn: item.nameEn, nameKm: item.nameKm, qty: qty, size: size, ice: ice, sugar: sugar, unitUsd: unit };
        c.cart.push(line);
      }
      resetKhqr(c);
      return { ok: true, lineId: lineId };
    });
  }

  function removeCoffeeItem(lineId, qty) {
    return mutate('coffee:remove', function (st) {
      var c = st.coffee;
      var line = findById(c.cart, lineId);
      if (!line) return { ok: false, reason: 'unknown-item' };
      var n = qty == null ? line.qty : Math.max(1, Math.floor(num(qty, 1)));
      line.qty -= n;
      if (line.qty <= 0) c.cart = c.cart.filter(function (l) { return l.id !== lineId; });
      resetKhqr(c);
      return { ok: true };
    });
  }

  function setCoffeeTender(usd, khr) {
    return mutate('coffee:tender', function (st) {
      var u = usd;
      var k = khr;
      if (usd && typeof usd === 'object') {
        u = usd.usd != null ? usd.usd : usd.tenderUsd;
        k = usd.khr != null ? usd.khr : usd.tenderKhr;
      }
      if (u != null) st.coffee.tenderUsd = Math.max(0, round2(num(u, 0)));
      if (k != null) st.coffee.tenderKhr = Math.max(0, Math.round(num(k, 0)));
      return { ok: true };
    });
  }

  function setCoffeeTenderExact() {
    return mutate('coffee:tender', function (st) {
      st.coffee.tenderUsd = coffeeTotalsOf(st).totalUsd;
      st.coffee.tenderKhr = 0;
      return { ok: true };
    });
  }

  function setPaymentMethod(method) {
    return mutate('coffee:payment', function (st) {
      var m = method === 'khqr' ? 'khqr' : 'cash';
      if (st.coffee.paymentMethod !== m) resetKhqr(st.coffee);
      st.coffee.paymentMethod = m;
      return { ok: true, paymentMethod: m };
    });
  }

  function startKhqrInternal(st) {
    var c = st.coffee;
    var totals = coffeeTotalsOf(st);
    if (!c.cart.length) return { ok: false, reason: 'empty' };
    c.paymentMethod = 'khqr';
    c.khqrStatus = 'pending';
    c.khqr = {
      ref: 'BKG' + pad(c.orderSeq + 1, 4) + String(Date.now()).slice(-6),
      amountUsd: totals.totalUsd,
      amountKhr: totals.totalKhr
    };
    return { ok: true, status: 'pending', khqr: clone(c.khqr) };
  }

  function startKhqrPayment() {
    return mutate('coffee:khqr', function (st) {
      return startKhqrInternal(st);
    });
  }

  function verifyKhqrPayment() {
    return mutate('coffee:khqr', function (st) {
      var c = st.coffee;
      if (c.khqrStatus === 'idle') {
        var started = startKhqrInternal(st);
        if (!started.ok) return started;
      }
      c.khqrStatus = 'verified';
      return { ok: true, status: 'verified', khqr: clone(c.khqr) };
    });
  }

  function cancelKhqrPayment() {
    return mutate('coffee:khqr', function (st) {
      resetKhqr(st.coffee);
      return { ok: true };
    });
  }

  function completeCoffeeOrder() {
    return mutate('coffee:complete', function (st) {
      var c = st.coffee;
      if (!c.cart.length) return { ok: false, reason: 'empty' };
      if (c.paymentMethod === 'khqr') {
        if (c.khqrStatus === 'idle') {
          var started = startKhqrInternal(st);
          return { ok: false, reason: 'khqr-pending', status: started.status || 'pending', khqr: started.khqr };
        }
        if (c.khqrStatus !== 'verified') return { ok: false, reason: 'khqr-pending', status: c.khqrStatus, khqr: clone(c.khqr) };
      }
      var totals = coffeeTotalsOf(st);
      if (c.paymentMethod === 'cash' && !totals.enough) {
        return { ok: false, reason: 'insufficient', shortKhr: totals.shortKhr || totals.totalKhr };
      }
      var now = new Date();
      c.orderSeq += 1;
      var isKhqr = c.paymentMethod === 'khqr';
      var receipt = {
        id: 'C-' + pad(c.orderSeq, 4),
        type: 'coffee',
        orderNo: c.orderSeq,
        createdAt: now.toISOString(),
        timeLabel: timeLabel(now),
        width: '80mm',
        status: 'paid',
        lines: c.cart.map(function (l) {
          return {
            nameEn: l.nameEn, nameKm: l.nameKm, qty: l.qty, size: l.size, ice: l.ice, sugar: l.sugar,
            unitUsd: l.unitUsd, lineUsd: round2(l.unitUsd * l.qty)
          };
        }),
        subtotalUsd: totals.subtotalUsd,
        discountPct: 0,
        discountUsd: 0,
        totalUsd: totals.totalUsd,
        totalKhr: totals.totalKhr,
        roundingKhr: totals.roundingKhr,
        rate: totals.rate,
        paymentMethod: c.paymentMethod,
        tenderUsd: isKhqr ? totals.totalUsd : totals.tenderUsd,
        tenderKhr: isKhqr ? 0 : totals.tenderKhr,
        changeKhr: totals.changeKhr,
        khqrRef: isKhqr && c.khqr ? c.khqr.ref : null
      };
      addSale(st, receipt.totalUsd);
      c.lastReceipt = receipt;
      c.cart = [];
      c.tenderUsd = 0;
      c.tenderKhr = 0;
      resetKhqr(c);
      return { ok: true, receipt: clone(receipt) };
    });
  }

  function getCoffeeTotals() {
    return coffeeTotalsOf(load());
  }

  /* ------------------------------------------------------------------ retail */

  function retailTotalsOf(st) {
    var r = st.retail;
    var rate = getRate();
    var subtotal = 0;
    r.cart.forEach(function (l) {
      subtotal += l.unitUsd * l.qty;
    });
    subtotal = round2(subtotal);
    var discountUsd = round2((subtotal * r.discountPct) / 100);
    var totalUsd = round2(subtotal - discountUsd);
    return {
      itemCount: r.cart.reduce(function (n, l) { return n + l.qty; }, 0),
      subtotalUsd: subtotal,
      discountPct: r.discountPct,
      discountUsd: discountUsd,
      totalUsd: totalUsd,
      totalKhr: roundKhr100(totalUsd * rate),
      rate: rate,
      pinRequiredAbove: 5
    };
  }

  function addRetailSku(skuId, qty) {
    return mutate('retail:add', function (st) {
      var r = st.retail;
      var sku = findById(r.skus, skuId);
      if (!sku) return { ok: false, reason: 'unknown-item' };
      var n = Math.max(1, Math.floor(num(qty, 1)));
      if (sku.stock < n) return { ok: false, reason: 'out-of-stock', stock: sku.stock };
      sku.stock -= n;
      var line = findById(r.cart, sku.id);
      if (line) {
        line.qty += n;
      } else {
        r.cart.push({ id: sku.id, skuId: sku.id, nameEn: sku.nameEn, nameKm: sku.nameKm, qty: n, unitUsd: sku.priceUsd });
      }
      return { ok: true, stock: sku.stock, lowStock: sku.stock <= LOW_STOCK };
    });
  }

  function applyVoid(st, skuId, qty) {
    var r = st.retail;
    var line = findById(r.cart, skuId);
    var sku = findById(r.skus, skuId);
    if (!line) return { ok: false, reason: 'unknown-item' };
    var n = qty == null ? line.qty : Math.min(line.qty, Math.max(1, Math.floor(num(qty, 1))));
    line.qty -= n;
    if (sku) sku.stock += n;
    if (line.qty <= 0) r.cart = r.cart.filter(function (l) { return l.id !== skuId; });
    if (!r.cart.length) r.discountPct = 0;
    return { ok: true, voided: n };
  }

  function removeRetailSku(skuId, qty) {
    return mutate('retail:void', function (st) {
      var r = st.retail;
      if (!findById(r.cart, skuId)) return { ok: false, reason: 'unknown-item' };
      if (!r.pinVerified) {
        r.pendingAction = { type: 'void', skuId: skuId, qty: qty == null ? null : qty };
        r.stats.blockedVoids += 1;
        return { ok: false, reason: 'pin-required', pendingAction: clone(r.pendingAction) };
      }
      return applyVoid(st, skuId, qty);
    });
  }

  function applyDiscount(r, pct) {
    r.discountPct = pct;
    r.pendingAction = null;
  }

  function requestDiscount(pct) {
    return mutate('retail:discount', function (st) {
      var r = st.retail;
      var p = clamp(Math.round(num(pct, 0)), 0, 100);
      if (p <= 5 || r.pinVerified) {
        applyDiscount(r, p);
        return { ok: true, discountPct: p };
      }
      r.pendingAction = { type: 'discount', pct: p };
      r.stats.blockedDiscounts += 1;
      return { ok: false, reason: 'pin-required', pendingAction: clone(r.pendingAction) };
    });
  }

  function verifyManagerPin(pin) {
    return mutate('retail:pin', function (st) {
      var r = st.retail;
      if (String(pin == null ? '' : pin).trim() !== MANAGER_PIN) {
        r.stats.pinFailures += 1;
        return { ok: false, reason: 'wrong-pin', failures: r.stats.pinFailures };
      }
      r.pinVerified = true;
      r.stats.approvals += 1;
      var pending = r.pendingAction;
      var applied = null;
      r.pendingAction = null;
      if (pending && pending.type === 'discount') {
        applyDiscount(r, pending.pct);
        applied = { type: 'discount', pct: pending.pct };
      } else if (pending && pending.type === 'void') {
        var res = applyVoid(st, pending.skuId, pending.qty);
        applied = { type: 'void', skuId: pending.skuId, ok: res.ok };
      }
      return { ok: true, applied: applied };
    });
  }

  function cancelPendingAction() {
    return mutate('retail:cancel', function (st) {
      st.retail.pendingAction = null;
      return { ok: true };
    });
  }

  function flushQueue(st) {
    var r = st.retail;
    var count = r.offlineQueue.length;
    var usd = 0;
    r.offlineQueue.forEach(function (q) {
      addSale(st, q.receipt.totalUsd);
      usd += q.receipt.totalUsd;
      if (r.lastReceipt && r.lastReceipt.id === q.receipt.id) r.lastReceipt.status = 'paid';
    });
    r.offlineQueue = [];
    r.offlineMode = false;
    r.lastSync = { count: count, usd: round2(usd), at: new Date().toISOString() };
    return { ok: true, count: count, usd: round2(usd) };
  }

  function setOfflineMode(flag) {
    return mutate('retail:offline', function (st) {
      var r = st.retail;
      var next = !!flag;
      if (!next && r.offlineMode && r.offlineQueue.length) {
        var synced = flushQueue(st);
        return { ok: true, offlineMode: false, synced: synced.count };
      }
      r.offlineMode = next;
      return { ok: true, offlineMode: next, synced: 0 };
    });
  }

  function toggleOfflineMode() {
    return setOfflineMode(!load().retail.offlineMode);
  }

  function completeRetailOrder() {
    return mutate('retail:complete', function (st) {
      var r = st.retail;
      if (!r.cart.length) return { ok: false, reason: 'empty' };
      var totals = retailTotalsOf(st);
      var now = new Date();
      r.orderSeq += 1;
      var queued = !!r.offlineMode;
      var receipt = {
        id: 'R-' + pad(r.orderSeq, 4),
        type: 'retail',
        orderNo: r.orderSeq,
        createdAt: now.toISOString(),
        timeLabel: timeLabel(now),
        width: '80mm',
        status: queued ? 'queued' : 'paid',
        lines: r.cart.map(function (l) {
          return { nameEn: l.nameEn, nameKm: l.nameKm, qty: l.qty, unitUsd: l.unitUsd, lineUsd: round2(l.unitUsd * l.qty) };
        }),
        subtotalUsd: totals.subtotalUsd,
        discountPct: totals.discountPct,
        discountUsd: totals.discountUsd,
        totalUsd: totals.totalUsd,
        totalKhr: totals.totalKhr,
        roundingKhr: totals.totalKhr - totals.totalUsd * totals.rate,
        rate: totals.rate,
        paymentMethod: 'cash',
        tenderUsd: totals.totalUsd,
        tenderKhr: 0,
        changeKhr: 0,
        khqrRef: null,
        managerApproved: r.pinVerified && totals.discountPct > 5
      };
      if (queued) {
        r.offlineQueue.push({ id: receipt.id, queuedAt: receipt.createdAt, receipt: clone(receipt) });
      } else {
        addSale(st, receipt.totalUsd);
      }
      r.lastReceipt = receipt;
      r.cart = [];
      r.discountPct = 0;
      r.pinVerified = false;
      r.pendingAction = null;
      return { ok: true, queued: queued, receipt: clone(receipt) };
    });
  }

  function syncOfflineQueue() {
    return mutate('retail:sync', function (st) {
      return flushQueue(st);
    });
  }

  function getRetailTotals() {
    return retailTotalsOf(load());
  }

  /* ------------------------------------------------------------------ loan */

  function loanScheduleOf(st) {
    var l = st.loan;
    var rate = getRate();
    var P = l.principalUsd;
    var n = l.termMonths;
    var r = l.monthlyRatePct / 100;
    var rows = [];
    var balance = P;
    var totalInterest = 0;
    var reducingPmt = r > 0 ? (P * r) / (1 - Math.pow(1 + r, -n)) : P / n;
    for (var m = 1; m <= n; m++) {
      var interest;
      var principal;
      if (l.method === 'reducing') {
        interest = round2(balance * r);
        principal = m === n ? round2(balance) : round2(reducingPmt - interest);
      } else {
        interest = round2(P * r);
        principal = m === n ? round2(balance) : round2(P / n);
      }
      balance = round2(balance - principal);
      if (balance < 0.005) balance = 0;
      var payment = round2(principal + interest);
      totalInterest += interest;
      rows.push({ month: m, paymentUsd: payment, paymentKhr: roundKhr100(payment * rate), principalUsd: principal, interestUsd: interest, balanceUsd: balance });
    }
    totalInterest = round2(totalInterest);
    var totalRepay = round2(P + totalInterest);
    return {
      method: l.method,
      principalUsd: P,
      termMonths: n,
      monthlyRatePct: l.monthlyRatePct,
      rate: rate,
      rows: rows,
      monthlyPaymentUsd: rows.length ? rows[0].paymentUsd : 0,
      monthlyPaymentKhr: rows.length ? rows[0].paymentKhr : 0,
      totalInterestUsd: totalInterest,
      totalInterestKhr: roundKhr100(totalInterest * rate),
      totalRepayUsd: totalRepay,
      totalRepayKhr: roundKhr100(totalRepay * rate)
    };
  }

  function updateLoanParams(params) {
    return mutate('loan:params', function (st) {
      var l = st.loan;
      params = params || {};
      if (params.principalUsd != null) l.principalUsd = clamp(Math.round(num(params.principalUsd, l.principalUsd)), 500, 25000);
      if (params.termMonths != null) l.termMonths = clamp(Math.round(num(params.termMonths, l.termMonths)), 3, 24);
      if (params.method === 'flat' || params.method === 'reducing') l.method = params.method;
      if (params.monthlyRatePct != null) l.monthlyRatePct = clamp(round2(num(params.monthlyRatePct, l.monthlyRatePct)), 0.5, 10);
      return { ok: true, loan: clone(l) };
    });
  }

  function getLoanSchedule() {
    return loanScheduleOf(load());
  }

  function buildOverdueAlert(st, alreadyOverdue) {
    var sched = loanScheduleOf(st);
    var usd = sched.monthlyPaymentUsd;
    var khr = sched.monthlyPaymentKhr;
    var usdTxt = '$' + usd.toFixed(2);
    var khrTxt = String(khr).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + ' \u17DB';
    var ticket = st.loan.ticket;
    return {
      ticket: ticket,
      channel: 'telegram',
      daysLate: 1,
      borrowerKm: 'បង សុខា',
      borrowerEn: 'Sokha',
      amountUsd: usd,
      amountKhr: khr,
      sentAt: new Date().toISOString(),
      alreadyOverdue: !!alreadyOverdue,
      textKm:
        '🔔 BayonSolution · រំលឹកការបង់ប្រាក់\n' +
        'សួស្តី បង សុខា! សំបុត្របញ្ចាំ ' + ticket + ' យឺតយ៉ាវ 1 ថ្ងៃហើយ។\n' +
        'ប្រាក់ត្រូវបង់៖ ' + usdTxt + ' (' + khrTxt + ')។\n' +
        'សូមបង់ក្នុងថ្ងៃនេះ ឬថ្ងៃស្អែក ដើម្បីជៀសវាងការប្រាក់ពិន័យ និងរក្សាទ្រព្យបញ្ចាំរបស់បង។ សូមអរគុណ។',
      textEn:
        '🔔 BayonSolution · Payment reminder\n' +
        'Hello Sokha! Pawn ticket ' + ticket + ' is 1 day overdue.\n' +
        'Amount due: ' + usdTxt + ' (' + khrTxt + ').\n' +
        'Please pay today or tomorrow to avoid penalty interest and keep your collateral safe. Thank you.'
    };
  }

  function simulateDay1Overdue() {
    return mutate('loan:overdue', function (st) {
      var l = st.loan;
      var already = l.day1Simulated;
      if (!already) {
        l.day1Simulated = true;
        l.overdueCount += 1;
        l.onTimeCount = Math.max(0, l.onTimeCount - 1);
      }
      l.overdueAlertPreview = buildOverdueAlert(st, already);
      return { ok: true, alreadyOverdue: already, preview: clone(l.overdueAlertPreview) };
    });
  }

  /* ------------------------------------------------------------------ charts */

  function getChartAData() {
    var st = load();
    var rate = getRate();
    var max = 0;
    var peak = null;
    st.hourlySales.forEach(function (b) {
      if (b.usd > max) {
        max = b.usd;
        peak = b.hour;
      }
    });
    var totalUsd = 0;
    var totalOrders = 0;
    var points = st.hourlySales.map(function (b) {
      totalUsd += b.usd;
      totalOrders += b.orders;
      return {
        hour: b.hour,
        usd: round2(b.usd),
        khr: roundKhr100(b.usd * rate),
        orders: b.orders,
        isRush: b.hour === RUSH_HOUR,
        isPeak: b.hour === peak
      };
    });
    return {
      rate: rate,
      rushHour: RUSH_HOUR,
      peakHour: peak,
      maxUsd: round2(max),
      totalUsd: round2(totalUsd),
      totalKhr: roundKhr100(totalUsd * rate),
      totalOrders: totalOrders,
      liveOrders: st.liveSales.orders,
      liveUsd: round2(st.liveSales.usd),
      points: points
    };
  }

  function getChartBData() {
    var st = load();
    var rate = getRate();
    var cats = [
      { key: 'discount', beforeUsd: 420, afterUsd: 35 },
      { key: 'void', beforeUsd: 310, afterUsd: 20 },
      { key: 'stock', beforeUsd: 380, afterUsd: 60 },
      { key: 'cash', beforeUsd: 190, afterUsd: 15 }
    ];
    var before = 0;
    var after = 0;
    cats.forEach(function (c) {
      c.savedUsd = c.beforeUsd - c.afterUsd;
      c.beforeKhr = roundKhr100(c.beforeUsd * rate);
      c.afterKhr = roundKhr100(c.afterUsd * rate);
      before += c.beforeUsd;
      after += c.afterUsd;
    });
    var s = st.retail.stats;
    return {
      rate: rate,
      categories: cats,
      maxUsd: 420,
      totalBeforeUsd: before,
      totalAfterUsd: after,
      savedUsd: before - after,
      reductionPct: Math.round(((before - after) / before) * 100),
      blocked: {
        discounts: s.blockedDiscounts,
        voids: s.blockedVoids,
        pinFailures: s.pinFailures,
        approvals: s.approvals,
        total: s.blockedDiscounts + s.blockedVoids
      }
    };
  }

  function getChartCData() {
    var st = load();
    var l = st.loan;
    var low = st.retail.skus
      .filter(function (s) { return s.stock <= LOW_STOCK; })
      .map(function (s) { return { id: s.id, nameEn: s.nameEn, nameKm: s.nameKm, stock: s.stock }; });
    var loanTotal = l.onTimeCount + l.overdueCount;
    return {
      loan: {
        onTime: l.onTimeCount,
        overdue: l.overdueCount,
        total: loanTotal,
        overduePct: loanTotal ? Math.round((l.overdueCount / loanTotal) * 1000) / 10 : 0,
        day1Simulated: l.day1Simulated
      },
      stock: {
        threshold: LOW_STOCK,
        total: st.retail.skus.length,
        lowCount: low.length,
        healthyCount: st.retail.skus.length - low.length,
        lowItems: low
      }
    };
  }

  /* ------------------------------------------------------------------ public */

  function getState() {
    var st = load();
    var out = clone(st);
    out.khrRate = getRate();
    out.derived = {
      coffee: coffeeTotalsOf(st),
      retail: retailTotalsOf(st)
    };
    return out;
  }

  function resetDemoState() {
    var st = defaults();
    save(st);
    emit('reset', st);
    return { ok: true };
  }

  function subscribe(fn) {
    if (typeof global.addEventListener !== 'function') return function () {};
    var handler = function (e) {
      fn(e.detail);
    };
    global.addEventListener(EVENT_NAME, handler);
    return function () {
      global.removeEventListener(EVENT_NAME, handler);
    };
  }

  global.BAYON_2X_ENGINE = {
    storageKey: STORAGE_KEY,
    lowStockThreshold: LOW_STOCK,
    getState: getState,
    resetDemoState: resetDemoState,
    subscribe: subscribe,
    getRate: getRate,
    roundKhr100: roundKhr100,
    setCoffeeDraft: setCoffeeDraft,
    addCoffeeItem: addCoffeeItem,
    removeCoffeeItem: removeCoffeeItem,
    setCoffeeTender: setCoffeeTender,
    setCoffeeTenderExact: setCoffeeTenderExact,
    setPaymentMethod: setPaymentMethod,
    startKhqrPayment: startKhqrPayment,
    verifyKhqrPayment: verifyKhqrPayment,
    cancelKhqrPayment: cancelKhqrPayment,
    completeCoffeeOrder: completeCoffeeOrder,
    getCoffeeTotals: getCoffeeTotals,
    addRetailSku: addRetailSku,
    removeRetailSku: removeRetailSku,
    requestDiscount: requestDiscount,
    verifyManagerPin: verifyManagerPin,
    cancelPendingAction: cancelPendingAction,
    toggleOfflineMode: toggleOfflineMode,
    setOfflineMode: setOfflineMode,
    completeRetailOrder: completeRetailOrder,
    syncOfflineQueue: syncOfflineQueue,
    getRetailTotals: getRetailTotals,
    updateLoanParams: updateLoanParams,
    getLoanSchedule: getLoanSchedule,
    simulateDay1Overdue: simulateDay1Overdue,
    getChartAData: getChartAData,
    getChartBData: getChartBData,
    getChartCData: getChartCData
  };

  // bfcache restores: re-announce current state so charts redraw.
  if (typeof global.addEventListener === 'function') {
    global.addEventListener('pageshow', function (e) {
      if (e && e.persisted) emit('pageshow', load());
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);
