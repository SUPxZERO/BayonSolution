(function () {
  'use strict';

  var SUPERVISOR_PIN = '2048';

  function nowTimeLabel() {
    var d = new Date();
    var hh = String(d.getHours()).padStart(2, '0');
    var mm = String(d.getMinutes()).padStart(2, '0');
    var ss = String(d.getSeconds()).padStart(2, '0');
    return hh + ':' + mm + ':' + ss;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function triggerReveal(el) {
    if (!el) return;
    el.classList.remove('ds-reveal');
    void el.offsetWidth;
    el.classList.add('ds-reveal');
  }

  // 1. Mobile Navigation Drawer (Escape closes & restores focus)
  function initMobileNav() {
    var btn = document.getElementById('mobile-menu-btn');
    var menu = document.getElementById('mobile-menu');
    var scrim = document.getElementById('mobile-menu-scrim');
    var iconOpen = document.getElementById('menu-icon-open');
    var iconClose = document.getElementById('menu-icon-close');
    if (!btn || !menu) return;

    function setOpen(open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      menu.classList.toggle('hidden', !open);
      if (scrim) scrim.classList.toggle('hidden', !open);
      if (iconOpen) iconOpen.classList.toggle('hidden', open);
      if (iconClose) iconClose.classList.toggle('hidden', !open);
    }

    btn.addEventListener('click', function () {
      var isOpen = btn.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    if (scrim) {
      scrim.addEventListener('click', function () {
        setOpen(false);
      });
    }

    menu.querySelectorAll('.mobile-nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        btn.focus();
      }
    });
  }

  // 2. Hero Cargo Vertical Tabs + Matte-Black Telemetry Deck + Perforated Waybill Slip
  function initHeroTelemetryDeck() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-cargo-tab]'));
    var unitBtns = Array.prototype.slice.call(document.querySelectorAll('[data-hero-unit]'));
    var gpsBtn = document.getElementById('hero-gps-pulse-btn');
    var gpsLabelEl = document.getElementById('hero-gps-label');

    var panel = document.getElementById('hero-promise-panel');
    var headlineEl = document.getElementById('hero-mode-headline');
    var copyEl = document.getElementById('hero-mode-copy');

    var deckCorridorEl = document.getElementById('hero-deck-corridor');
    var deckSubEl = document.getElementById('hero-deck-sub');
    var deckBadgeEl = document.getElementById('hero-deck-badge');
    var deckAuditEl = document.getElementById('hero-deck-audit');

    var slipEl = document.getElementById('hero-waybill-slip');
    var slipTitleEl = document.getElementById('hero-slip-title');
    var slipStatusPillEl = document.getElementById('hero-slip-status-pill');
    var slipTempEl = document.getElementById('hero-slip-temp');
    var slipWeightEl = document.getElementById('hero-slip-weight');
    var slipSealEl = document.getElementById('hero-slip-seal');
    var slipRouteEl = document.getElementById('hero-slip-route');
    var slipSyncEl = document.getElementById('hero-slip-sync');
    var slipClearanceEl = document.getElementById('hero-slip-clearance');
    var slipFooterLeftEl = document.getElementById('hero-slip-footer-left');

    var CARGO_MODES = {
      pharma: {
        tabId: 'tab-pharma',
        unit: 'kf408',
        headline: 'Eliminate blind border handoffs and unlogged thermal drift across ASEAN crossings.',
        copy: 'Stream dual-probe 2.0–8.0°C vaccine and biologic telemetry from Phnom Penh Dry Port through Bavet-Moc Bai, enforce PIN-locked customs seal overrides, and buffer GPS coordinates locally across cellular deadzones.',
      },
      produce: {
        tabId: 'tab-produce',
        unit: 'kf512',
        headline: 'Protect Kampot mango and fresh durian export grades all the way to port gantry.',
        copy: 'Monitor humidity, return-air delta, and rear-door reed sensors from orchard packhouses to Sihanoukville Autonomous Port without losing telemetry during coastal carrier handoffs.',
      },
      air: {
        tabId: 'tab-air',
        unit: 'kf709',
        headline: 'Hold -20.0°C frozen cargo across high-speed Phnom Penh to Bangkok air-truck links.',
        copy: 'Sync LD3 thermal blankets, tarmac transfer timestamps, and Bangkok customs pre-clearance slips so frozen seafood and clinical reagents clear inspection on arrival.',
      },
    };

    var HERO_UNITS = {
      kf408: {
        corridor: 'Phnom Penh Dry Port → Bavet-Moc Bai',
        sub: 'Reefer Unit KF-408 · Dual-Probe Biologics',
        badge: '2–8°C GUARD',
        audit: 'Tamper-evident seal log · Black-box GPS buffer armed',
        slipTitle: 'WAYBILL · #WB-8841',
        statusText: 'TEMP NOMINAL',
        statusClass: 'rounded-pill bg-status-success-fill text-ink-inverse px-2.5 py-0.5 ds-mono-micro',
        temp: '+3.4°C (Target 2–8°C)',
        weight: '4,280 kg · 14 Pallets',
        seal: 'SL-BVT-8841 · Intact',
        route: 'Phnom Penh → Bavet',
        sync: '30s Live · 0 Buffered',
        clearance: 'Supervisor PIN Guarded',
        footerLeft: 'CUSTOMS PRE-CLEARED · ASN #408',
        coords: '11.0742°N 106.1781°E',
      },
      kf512: {
        corridor: 'Kampot Packhouse → Sihanoukville Port',
        sub: 'Reefer Unit KF-512 · Export Produce Grade A',
        badge: 'PORT BOUND',
        audit: 'Phytosanitary cert #KH-912 · Berth 04 gate slot locked',
        slipTitle: 'WAYBILL · #WB-4092',
        statusText: 'TEMP NOMINAL',
        statusClass: 'rounded-pill bg-status-success-fill text-ink-inverse px-2.5 py-0.5 ds-mono-micro',
        temp: '+4.1°C (Target 3–6°C)',
        weight: '6,150 kg · 18 Pallets',
        seal: 'SL-SHV-4092 · Intact',
        route: 'Kampot → Sihanoukville',
        sync: '30s Live · 0 Buffered',
        clearance: 'Port Gate Pre-Cleared',
        footerLeft: 'PHYTO EXPORT · PORT SLOT #19',
        coords: '10.6311°N 103.5224°E',
      },
      kf709: {
        corridor: 'Phnom Penh → Bangkok Suvarnabhumi',
        sub: 'Reefer Unit KF-709 · -20°C Deep Freeze',
        badge: '-20°C EXPRESS',
        audit: 'Poipet-Aranyaprathet priority lane · LD3 tarmac ready',
        slipTitle: 'WAYBILL · #WB-7315',
        statusText: 'DEEP FREEZE',
        statusClass: 'rounded-pill bg-accent-primary text-ink-inverse px-2.5 py-0.5 ds-mono-micro',
        temp: '-19.6°C (Target -20°C)',
        weight: '2,940 kg · 8 LD3 Units',
        seal: 'SL-BKK-7315 · Intact',
        route: 'Phnom Penh → Bangkok',
        sync: '30s Live · 0 Buffered',
        clearance: 'Supervisor PIN Guarded',
        footerLeft: 'AIR CARGO MANIFEST · BKK-09',
        coords: '13.6682°N 102.5489°E',
      },
    };

    var activeUnitKey = 'kf408';

    function renderHeroUnit(unitKey, animate) {
      var u = HERO_UNITS[unitKey];
      if (!u) return;
      activeUnitKey = unitKey;

      unitBtns.forEach(function (btn) {
        var isSelected = btn.getAttribute('data-hero-unit') === unitKey;
        btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        btn.className = isSelected
          ? 'min-h-cta-height rounded-md border border-accent-primary bg-accent-on-dark-tint px-3 py-2 text-left transition-colors'
          : 'min-h-cta-height rounded-md border border-inverse bg-surface-inverse-raised hover:bg-surface-inverse-hover px-3 py-2 text-left transition-colors';
      });

      if (deckCorridorEl) deckCorridorEl.textContent = u.corridor;
      if (deckSubEl) deckSubEl.textContent = u.sub;
      if (deckBadgeEl) deckBadgeEl.textContent = u.badge;
      if (deckAuditEl) deckAuditEl.textContent = u.audit;

      if (slipTitleEl) slipTitleEl.textContent = u.slipTitle;
      if (slipStatusPillEl) {
        slipStatusPillEl.textContent = u.statusText;
        slipStatusPillEl.className = u.statusClass;
      }
      if (slipTempEl) slipTempEl.textContent = u.temp;
      if (slipWeightEl) slipWeightEl.textContent = u.weight;
      if (slipSealEl) slipSealEl.textContent = u.seal;
      if (slipRouteEl) slipRouteEl.textContent = u.route;
      if (slipSyncEl) slipSyncEl.textContent = u.sync;
      if (slipClearanceEl) slipClearanceEl.textContent = u.clearance;
      if (slipFooterLeftEl) slipFooterLeftEl.textContent = u.footerLeft;

      if (animate) triggerReveal(slipEl);
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var key = tab.getAttribute('data-cargo-tab');
        var cfg = CARGO_MODES[key];
        if (!cfg) return;

        tabs.forEach(function (t) {
          var active = t === tab;
          t.setAttribute('aria-selected', active ? 'true' : 'false');
          t.className = active
            ? 'min-h-tap-min px-4 py-2 rounded-pill text-body-sm font-medium bg-ink-primary text-ink-inverse transition-colors'
            : 'min-h-tap-min px-4 py-2 rounded-pill text-body-sm font-medium text-ink-secondary hover:text-ink-primary transition-colors';
        });

        if (panel) panel.setAttribute('aria-labelledby', cfg.tabId);
        if (headlineEl) headlineEl.textContent = cfg.headline;
        if (copyEl) copyEl.textContent = cfg.copy;
        renderHeroUnit(cfg.unit, true);
      });
    });

    unitBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderHeroUnit(btn.getAttribute('data-hero-unit'), true);
      });
    });

    if (gpsBtn && gpsLabelEl) {
      var pinged = false;
      gpsBtn.addEventListener('click', function () {
        pinged = !pinged;
        var unit = HERO_UNITS[activeUnitKey] || HERO_UNITS.kf408;
        gpsLabelEl.textContent = pinged
          ? unit.coords + ' · ' + nowTimeLabel()
          : 'GPS Telemetry Live';
      });
    }
  }

  // 3. Compliance & SLA Rules (3 Interactive Rule Cards)
  function initComplianceRules() {
    var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-rule-btn]'));
    var RULE_OUTPUTS = {
      excursion: {
        targetId: 'rule-output-excursion',
        message: 'ALERT LOCKED: Probe A recorded +9.4°C at Bavet KM 142. Customs release frozen; supervisor notification dispatched.',
      },
      clearance: {
        targetId: 'rule-output-clearance',
        message: 'PIN 2048 VERIFIED: Officer #KR-14 unlocked seal SL-BVT-8841 at Moc Bai Gate 02; audit hash appended.',
      },
      deadzone: {
        targetId: 'rule-output-deadzone',
        message: 'BUFFER ARMED: Carrier signal lost across border ridge. 14 signed GPS+temp frames queued locally for auto-flush.',
      },
    };

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-rule-btn');
        var rule = RULE_OUTPUTS[key];
        if (!rule) return;
        var box = document.getElementById(rule.targetId);
        if (!box) return;

        var isExpanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', isExpanded ? 'false' : 'true');
        if (isExpanded) {
          box.classList.add('hidden');
          box.textContent = '';
        } else {
          box.textContent = '[' + nowTimeLabel() + '] ' + rule.message;
          box.classList.remove('hidden');
          triggerReveal(box);
        }
      });
    });
  }

  // 4. Cold-Chain Dispatch, Excursion Simulator, PIN 2048 Guard, & Black-Box Buffer
  function initDispatchSimulator() {
    var INITIAL_SHIPMENTS = [
      {
        id: 'KF-408',
        corridor: 'Phnom Penh → Bavet-Moc Bai',
        cargo: 'Pharma 2–8°C',
        seal: 'SL-BVT-8841',
        weight: '4,280 kg · 14 Pallets',
        nominalTemp: '+3.4°C',
        temp: '+3.4°C',
        targetBand: '2.0°C – 8.0°C',
        status: 'nominal',
        clearanceNote: 'Nominal state',
        dispatched: false,
      },
      {
        id: 'KF-512',
        corridor: 'Kampot → Sihanoukville Port',
        cargo: 'Fresh Produce',
        seal: 'SL-SHV-4092',
        weight: '6,150 kg · 18 Pallets',
        nominalTemp: '+4.1°C',
        temp: '+4.1°C',
        targetBand: '3.0°C – 6.0°C',
        status: 'nominal',
        clearanceNote: 'Nominal state',
        dispatched: false,
      },
      {
        id: 'KF-709',
        corridor: 'Phnom Penh → Bangkok BKK',
        cargo: 'Air Express -20°C',
        seal: 'SL-BKK-7315',
        weight: '2,940 kg · 8 LD3',
        nominalTemp: '-19.6°C',
        temp: '-19.6°C',
        targetBand: '-22.0°C – -18.0°C',
        status: 'nominal',
        clearanceNote: 'Nominal state',
        dispatched: false,
      },
      {
        id: 'KF-621',
        corridor: 'Bavet → Phnom Penh Dry Port',
        cargo: 'Biologics Return',
        seal: 'SL-PPD-5510',
        weight: '3,120 kg · 10 Pallets',
        nominalTemp: '+3.8°C',
        temp: '+9.4°C',
        targetBand: '2.0°C – 8.0°C',
        status: 'excursion',
        clearanceNote: 'Excursion hold (+9.4°C) — PIN 2048 required',
        dispatched: false,
      },
    ];

    var state = {
      shipments: JSON.parse(JSON.stringify(INITIAL_SHIPMENTS)),
      selectedId: 'KF-408',
      filter: 'all',
      search: '',
      blackout: false,
      bufferedPackets: [],
      logEntries: [
        { time: '08:10:12', tag: 'SYNCED', tone: 'success', text: 'PP-CORE-01 handshake verified across 4 active reefers.' },
        { time: '08:14:05', tag: 'ALERT', tone: 'danger', text: 'KF-621 chamber threshold breach (+9.4°C) — awaiting Supervisor PIN 2048.' },
      ],
    };

    var tbody = document.getElementById('sim-shipment-tbody');
    var tableWrap = document.getElementById('sim-table-wrap');
    var emptyState = document.getElementById('sim-empty-state');
    var emptyResetBtn = document.getElementById('sim-empty-reset-btn');
    var filterBtns = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
    var searchInput = document.getElementById('sim-search-input');

    var gpsPill = document.getElementById('sim-gps-pill');
    var gpsText = document.getElementById('sim-gps-text');
    var blackoutToggle = document.getElementById('gps-blackout-toggle');
    var blackoutDot = document.getElementById('gps-toggle-dot');
    var blackoutLabel = document.getElementById('gps-toggle-label');
    var flushBtn = document.getElementById('sim-flush-btn');
    var flushCountEl = document.getElementById('sim-flush-count');

    var banner = document.getElementById('sim-status-banner');
    var bannerText = document.getElementById('sim-status-banner-text');
    var bannerMeta = document.getElementById('sim-status-banner-meta');

    var bufferBadge = document.getElementById('sim-buffer-badge');
    var bufferLog = document.getElementById('sim-buffer-log');

    var selectedTitle = document.getElementById('sim-selected-title');
    var selectedMeta = document.getElementById('sim-selected-meta');
    var selectedBadge = document.getElementById('sim-selected-badge');
    var selectedTemp = document.getElementById('sim-selected-temp');
    var excursionBtn = document.getElementById('sim-excursion-btn');
    var clearanceAudit = document.getElementById('sim-clearance-audit');
    var openPinBtn = document.getElementById('sim-open-pin-btn');
    var logPacketBtn = document.getElementById('sim-log-packet-btn');

    var pinGuard = document.getElementById('sim-pin-guard');
    var pinAutofill = document.getElementById('sim-pin-autofill');
    var pinInput = document.getElementById('sim-pin-input');
    var pinVerify = document.getElementById('sim-pin-verify');
    var pinCancel = document.getElementById('sim-pin-cancel');
    var pinError = document.getElementById('sim-pin-error');

    var releaseBtn = document.getElementById('sim-release-btn');
    var releaseHint = document.getElementById('sim-release-hint');
    var slipStamp = document.getElementById('sim-slip-stamp');
    var waybillSlip = document.getElementById('sim-waybill-slip');
    var resetBtn = document.getElementById('sim-reset-btn');

    function getSelected() {
      return state.shipments.find(function (s) { return s.id === state.selectedId; }) || state.shipments[0];
    }

    function showBanner(type, text, meta) {
      if (!banner || !bannerText || !bannerMeta) return;
      var cls = 'mb-4 rounded-md px-4 py-3 text-body-sm font-medium flex flex-wrap items-center justify-between gap-2 ';
      if (type === 'danger') {
        cls += 'bg-status-danger-soft border border-status-danger-border text-status-danger-ink';
      } else if (type === 'warning') {
        cls += 'bg-status-warning-soft border border-status-warning-border text-status-warning-ink';
      } else {
        cls += 'bg-status-success-soft border border-status-success-border text-status-success-ink';
      }
      banner.className = cls;
      bannerText.textContent = text;
      bannerMeta.textContent = meta || '';
    }

    function hideBanner() {
      if (banner) banner.className = 'hidden';
    }

    function pushLog(tag, tone, text) {
      var entry = { time: nowTimeLabel(), tag: tag, tone: tone, text: text };
      if (state.blackout && tag !== 'FLUSHED') {
        state.bufferedPackets.unshift(entry);
      }
      state.logEntries.unshift(entry);
      if (state.logEntries.length > 5) {
        state.logEntries = state.logEntries.slice(0, 5);
      }
    }

    function renderTable() {
      if (!tbody || !tableWrap || !emptyState) return;
      var q = state.search.trim().toLowerCase();
      var rows = state.shipments.filter(function (s) {
        if (state.filter === 'transit' && s.status === 'excursion') return false;
        if (state.filter === 'alert' && s.status !== 'excursion') return false;
        if (state.filter === 'quarantine') return false;
        if (q) {
          var hay = (s.id + ' ' + s.corridor + ' ' + s.cargo + ' ' + s.seal).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      filterBtns.forEach(function (btn) {
        var f = btn.getAttribute('data-filter');
        var active = f === state.filter;
        btn.className = active
          ? 'min-h-tap-min px-3 py-1.5 rounded-pill ds-mono-micro bg-ink-primary text-ink-inverse transition-colors'
          : 'min-h-tap-min px-3 py-1.5 rounded-pill ds-mono-micro bg-surface-subtle hover:bg-surface-muted border border-subtle text-ink-primary transition-colors';
      });

      if (rows.length === 0) {
        tableWrap.classList.add('hidden');
        emptyState.classList.remove('hidden');
        return;
      }

      tableWrap.classList.remove('hidden');
      emptyState.classList.add('hidden');
      tbody.innerHTML = '';

      rows.forEach(function (s) {
        var isSelected = s.id === state.selectedId;
        var tr = document.createElement('tr');
        tr.className = isSelected
          ? 'bg-accent-soft/60 cursor-pointer transition-colors'
          : 'bg-surface-base hover:bg-surface-subtle cursor-pointer transition-colors';
        tr.setAttribute('tabindex', '0');
        tr.setAttribute('role', 'button');
        tr.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        tr.setAttribute('aria-label', 'Select shipment ' + s.id + ' ' + s.corridor);

        var badgeHtml = '';
        if (s.status === 'excursion') {
          badgeHtml = '<span class="inline-flex items-center rounded-pill bg-status-danger-soft border border-status-danger-border text-status-danger-ink px-2 py-0.5 ds-mono-micro">EXCURSION</span>';
        } else if (s.status === 'cleared') {
          badgeHtml = '<span class="inline-flex items-center rounded-pill bg-accent-soft border border-accent-border text-accent-ink px-2 py-0.5 ds-mono-micro">PIN CLEARED</span>';
        } else {
          badgeHtml = '<span class="inline-flex items-center rounded-pill bg-status-success-soft border border-status-success-border text-status-success-ink px-2 py-0.5 ds-mono-micro">NOMINAL</span>';
        }

        var tempColor = s.status === 'excursion' ? 'text-status-danger-ink font-medium' : 'text-ink-primary';

        tr.innerHTML =
          '<td class="py-2.5 px-3 ds-mono-sm font-medium text-ink-primary whitespace-nowrap">' + s.id + '</td>' +
          '<td class="py-2.5 px-3 text-body-sm text-ink-secondary">' + s.corridor + '</td>' +
          '<td class="py-2.5 px-3 ds-mono-sm text-ink-muted-on-subtle hidden sm:table-cell whitespace-nowrap">' + s.seal + '</td>' +
          '<td class="py-2.5 px-3 ds-mono-sm text-right ds-tabular whitespace-nowrap ' + tempColor + '">' + s.temp + '</td>' +
          '<td class="py-2.5 px-3 text-right whitespace-nowrap">' + badgeHtml + '</td>';

        function selectThis() {
          state.selectedId = s.id;
          if (pinError) pinError.classList.add('hidden');
          renderAll(true);
        }

        tr.addEventListener('click', selectThis);
        tr.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            selectThis();
          }
        });

        tbody.appendChild(tr);
      });
    }

    function renderBufferAndGps() {
      var count = state.bufferedPackets.length;
      if (bufferBadge) {
        bufferBadge.textContent = count + (count === 1 ? ' buffered packet' : ' buffered packets');
        bufferBadge.className = count > 0
          ? 'ds-mono-micro px-2.5 py-1 rounded-pill bg-status-warning-soft border border-status-warning-border text-status-warning-ink'
          : 'ds-mono-micro px-2.5 py-1 rounded-pill bg-surface-base border border-subtle text-ink-secondary';
      }

      if (gpsPill && gpsText && blackoutToggle && blackoutDot && blackoutLabel) {
        blackoutToggle.setAttribute('aria-checked', state.blackout ? 'true' : 'false');
        if (state.blackout) {
          gpsPill.className = 'inline-flex items-center gap-2 rounded-pill bg-status-warning-fill px-3 py-1 ds-mono-sm text-ink-inverse';
          gpsText.textContent = 'GPS BLACKOUT · LOCAL BUFFER';
          blackoutDot.className = 'w-3 h-3 rounded-pill bg-status-warning-on-dark border border-ink-inverse';
          blackoutLabel.textContent = 'Restore GPS Uplink';
        } else {
          gpsPill.className = 'inline-flex items-center gap-2 rounded-pill bg-status-success-fill px-3 py-1 ds-mono-sm text-ink-inverse';
          gpsText.textContent = 'GPS UPLINK LIVE · 30S SYNC';
          blackoutDot.className = 'w-3 h-3 rounded-pill bg-status-success-on-dark border border-ink-inverse';
          blackoutLabel.textContent = 'Simulate GPS Blackout';
        }
      }

      if (flushBtn && flushCountEl) {
        flushCountEl.textContent = String(count);
        if (count > 0) {
          flushBtn.classList.remove('hidden');
          flushBtn.classList.add('inline-flex');
        } else {
          flushBtn.classList.add('hidden');
          flushBtn.classList.remove('inline-flex');
        }
      }

      if (bufferLog) {
        bufferLog.innerHTML = '';
        state.logEntries.forEach(function (entry) {
          var row = document.createElement('div');
          var badgeClass = 'bg-status-success-soft text-status-success-ink border-status-success-border';
          if (entry.tone === 'danger') {
            badgeClass = 'bg-status-danger-soft text-status-danger-ink border-status-danger-border';
          } else if (entry.tone === 'warning') {
            badgeClass = 'bg-status-warning-soft text-status-warning-ink border-status-warning-border';
          } else if (entry.tone === 'info') {
            badgeClass = 'bg-accent-soft text-accent-ink border-accent-border';
          }

          row.className = 'rounded-md bg-surface-base border border-subtle px-3 py-2 flex flex-wrap items-center justify-between gap-2';
          row.innerHTML =
            '<span class="text-ink-primary">' + entry.text + '</span>' +
            '<span class="inline-flex items-center gap-2 shrink-0">' +
              '<span class="ds-mono-micro px-2 py-0.5 rounded-pill border ' + badgeClass + '">' + entry.tag + '</span>' +
              '<span class="ds-mono-micro text-ink-muted-on-subtle">' + entry.time + '</span>' +
            '</span>';
          bufferLog.appendChild(row);
        });
      }
    }

    function renderSelectedUnit(animateSlip) {
      var u = getSelected();
      if (!u) return;

      if (selectedTitle) selectedTitle.textContent = 'Unit ' + u.id + ' · ' + u.corridor;
      if (selectedMeta) selectedMeta.textContent = u.cargo + ' · ' + u.weight + ' · Seal ' + u.seal;
      if (selectedTemp) {
        selectedTemp.textContent = u.temp;
        selectedTemp.className = u.status === 'excursion'
          ? 'ds-mono-kpi text-status-danger-ink'
          : 'ds-mono-kpi text-ink-primary';
      }
      if (clearanceAudit) clearanceAudit.textContent = u.clearanceNote;

      if (selectedBadge) {
        if (u.status === 'excursion') {
          selectedBadge.textContent = 'EXCURSION HOLD';
          selectedBadge.className = 'shrink-0 rounded-pill bg-status-danger-soft border border-status-danger-border text-status-danger-ink px-2.5 py-1 ds-mono-micro';
        } else if (u.status === 'cleared') {
          selectedBadge.textContent = 'PIN 2048 CLEARED';
          selectedBadge.className = 'shrink-0 rounded-pill bg-accent-soft border border-accent-border text-accent-ink px-2.5 py-1 ds-mono-micro';
        } else {
          selectedBadge.textContent = 'NOMINAL';
          selectedBadge.className = 'shrink-0 rounded-pill bg-status-success-soft border border-status-success-border text-status-success-ink px-2.5 py-1 ds-mono-micro';
        }
      }

      if (pinGuard) {
        if (u.status === 'excursion') {
          pinGuard.classList.remove('hidden');
        }
      }

      if (releaseBtn && releaseHint) {
        if (u.status === 'excursion') {
          releaseBtn.disabled = true;
          releaseBtn.textContent = 'Release Customs Hold (PIN 2048 Required)';
          releaseHint.textContent = 'Disabled: Supervisor Clearance PIN 2048 must clear +9.4°C excursion before printing release waybill.';
          releaseHint.className = 'ds-mono-sm text-status-danger-ink';
        } else {
          releaseBtn.disabled = false;
          releaseBtn.textContent = 'Print & Dispatch Waybill Slip · ' + u.id;
          releaseHint.textContent = u.dispatched
            ? 'Waybill printed and transmitted to border checkpoint.'
            : 'Waybill ready for thermal print & customs release.';
          releaseHint.className = 'ds-mono-sm text-ink-muted-on-subtle';
        }
      }

      if (slipStamp) {
        if (u.status === 'excursion') {
          slipStamp.textContent = 'EXCURSION HOLD';
          slipStamp.className = 'ds-mono-micro px-2.5 py-0.5 rounded-pill bg-status-danger-soft border border-status-danger-border text-status-danger-ink';
        } else if (u.dispatched) {
          slipStamp.textContent = 'DISPATCHED';
          slipStamp.className = 'ds-mono-micro px-2.5 py-0.5 rounded-pill bg-status-success-soft border border-status-success-border text-status-success-ink';
        } else if (u.status === 'cleared') {
          slipStamp.textContent = 'PIN CLEARED';
          slipStamp.className = 'ds-mono-micro px-2.5 py-0.5 rounded-pill bg-accent-soft border border-accent-border text-accent-ink';
        } else {
          slipStamp.textContent = 'LIVE TELEMETRY';
          slipStamp.className = 'ds-mono-micro px-2.5 py-0.5 rounded-pill bg-surface-base border border-subtle text-ink-primary';
        }
      }

      if (waybillSlip) {
        var tempTone = u.status === 'excursion' ? 'text-status-danger-ink font-medium' : 'text-status-success-ink font-medium';
        var syncLabel = state.blackout
          ? 'BLACKOUT BUFFER (' + state.bufferedPackets.length + ' QUEUED)'
          : '30S LIVE UPLINK · SYNCED';
        var authorityLabel = u.status === 'excursion'
          ? 'LOCKED — AWAITING PIN 2048'
          : (u.status === 'cleared' ? 'SUPERVISOR PIN #2048' : 'AUTO-VERIFIED · SEAL INTACT');

        waybillSlip.innerHTML =
          '<div class="flex items-center justify-between gap-2 pb-2 border-b border-dashed border-subtle">' +
            '<span class="font-medium text-ink-primary">COLD-CHAIN WAYBILL · ' + u.id + '</span>' +
            '<span class="text-ink-muted-on-subtle">' + u.seal + '</span>' +
          '</div>' +
          '<div class="py-1.5 border-b border-dashed border-subtle space-y-1">' +
            '<div class="flex justify-between gap-2"><span>Corridor</span><span class="text-right">' + u.corridor + '</span></div>' +
            '<div class="flex justify-between gap-2"><span>Cargo Class</span><span class="text-right">' + u.cargo + '</span></div>' +
            '<div class="flex justify-between gap-2"><span>Gross Weight</span><span class="text-right">' + u.weight + '</span></div>' +
            '<div class="flex justify-between gap-2"><span>Chamber Temp</span><span class="' + tempTone + '">' + u.temp + ' (' + u.targetBand + ')</span></div>' +
          '</div>' +
          '<div class="pt-1.5 space-y-1">' +
            '<div class="flex justify-between gap-2"><span>Authority</span><span class="text-right">' + authorityLabel + '</span></div>' +
            '<div class="flex justify-between gap-2 text-ink-muted-on-subtle"><span>Telemetry</span><span class="text-right">' + syncLabel + '</span></div>' +
          '</div>';

        if (animateSlip) triggerReveal(waybillSlip);
      }
    }

    function renderAll(animateSlip) {
      renderTable();
      renderBufferAndGps();
      renderSelectedUnit(animateSlip);
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.filter = btn.getAttribute('data-filter');
        renderTable();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.search = searchInput.value || '';
        renderTable();
      });
    }

    if (emptyResetBtn) {
      emptyResetBtn.addEventListener('click', function () {
        state.filter = 'all';
        state.search = '';
        if (searchInput) searchInput.value = '';
        renderTable();
      });
    }

    if (excursionBtn) {
      excursionBtn.addEventListener('click', function () {
        var u = getSelected();
        u.temp = '+9.4°C';
        u.status = 'excursion';
        u.dispatched = false;
        u.clearanceNote = 'Excursion hold (+9.4°C) — PIN 2048 required';
        pushLog(
          state.blackout ? 'QUEUED' : 'EXCURSION',
          'danger',
          u.id + ' chamber spiked to +9.4°C. Release locked until Supervisor PIN 2048.'
        );
        showBanner('danger', 'Excursion Lockout on ' + u.id + ' (+9.4°C): Customs release disabled pending Supervisor PIN 2048.', nowTimeLabel());
        if (pinGuard) pinGuard.classList.remove('hidden');
        renderAll(true);
      });
    }

    if (openPinBtn && pinGuard) {
      openPinBtn.addEventListener('click', function () {
        pinGuard.classList.remove('hidden');
        if (pinError) pinError.classList.add('hidden');
        if (pinInput) pinInput.focus();
      });
    }

    if (pinAutofill && pinInput) {
      pinAutofill.addEventListener('click', function () {
        pinInput.value = SUPERVISOR_PIN;
        if (pinError) pinError.classList.add('hidden');
      });
    }

    if (pinCancel && pinGuard) {
      pinCancel.addEventListener('click', function () {
        pinGuard.classList.add('hidden');
        if (pinError) pinError.classList.add('hidden');
      });
    }

    if (pinVerify && pinInput) {
      pinVerify.addEventListener('click', function () {
        var val = (pinInput.value || '').trim();
        if (val !== SUPERVISOR_PIN) {
          if (pinError) {
            pinError.textContent = 'Invalid Supervisor PIN. Expected 2048 — customs hold remains locked.';
            pinError.classList.remove('hidden');
          }
          return;
        }
        var u = getSelected();
        u.status = 'cleared';
        u.temp = u.nominalTemp;
        u.clearanceNote = 'Cleared by Supervisor PIN #2048 at ' + nowTimeLabel();
        if (pinError) pinError.classList.add('hidden');
        if (pinGuard) pinGuard.classList.add('hidden');
        pinInput.value = '';
        pushLog(
          state.blackout ? 'QUEUED' : 'CLEARED',
          'info',
          u.id + ' hold cleared via Supervisor PIN 2048; probe restored to ' + u.temp + '.'
        );
        showBanner('success', 'Supervisor PIN 2048 accepted for ' + u.id + '. Waybill dispatch unlocked.', nowTimeLabel());
        renderAll(true);
      });
    }

    if (logPacketBtn) {
      logPacketBtn.addEventListener('click', function () {
        var u = getSelected();
        pushLog(
          state.blackout ? 'BUFFERED' : 'PING',
          state.blackout ? 'warning' : 'success',
          u.id + ' telemetry frame (' + u.temp + ', seal ' + u.seal + ') ' +
            (state.blackout ? 'stored in local black-box ring.' : 'synced to PP-CORE-01.')
        );
        renderAll(false);
      });
    }

    if (blackoutToggle) {
      blackoutToggle.addEventListener('click', function () {
        state.blackout = !state.blackout;
        var u = getSelected();
        if (state.blackout) {
          pushLog('BUFFERED', 'warning', 'Cellular deadzone entered near ' + u.corridor + '; packets queuing locally.');
          showBanner('warning', 'GPS Blackout Active: Telemetry is buffering locally in the black-box ring.', nowTimeLabel());
        } else {
          pushLog('UPLINK', 'info', 'Carrier uplink restored. ' + state.bufferedPackets.length + ' buffered packets ready to flush.');
          if (state.bufferedPackets.length > 0) {
            showBanner('warning', 'GPS Uplink Restored: Click Flush Buffer (' + state.bufferedPackets.length + ') to sync queued telemetry.', nowTimeLabel());
          } else {
            showBanner('success', 'GPS Uplink Restored: Live 30s corridor sync resumed.', nowTimeLabel());
          }
        }
        renderAll(false);
      });
    }

    if (flushBtn) {
      flushBtn.addEventListener('click', function () {
        var count = state.bufferedPackets.length;
        if (count === 0) return;
        state.blackout = false;
        state.bufferedPackets = [];
        pushLog('FLUSHED', 'success', 'Flushed ' + count + ' signed GPS+thermal black-box packets to Phnom Penh Dry Port.');
        showBanner('success', 'Black-Box Buffer Flushed: ' + count + ' queued telemetry packets verified.', nowTimeLabel());
        renderAll(true);
      });
    }

    if (releaseBtn) {
      releaseBtn.addEventListener('click', function () {
        var u = getSelected();
        if (u.status === 'excursion') return;
        u.dispatched = true;
        pushLog(
          state.blackout ? 'QUEUED' : 'WAYBILL',
          'success',
          u.id + ' perforated cold-chain waybill printed & transmitted (' + u.seal + ').'
        );
        showBanner('success', 'Waybill Slip Dispatched for ' + u.id + ' (' + u.corridor + ').', nowTimeLabel());
        renderAll(true);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state.shipments = JSON.parse(JSON.stringify(INITIAL_SHIPMENTS));
        state.selectedId = 'KF-408';
        state.filter = 'all';
        state.search = '';
        state.blackout = false;
        state.bufferedPackets = [];
        state.logEntries = [
          { time: nowTimeLabel(), tag: 'RESET', tone: 'info', text: 'Fleet telemetry reset to initial 4-corridor baseline.' },
        ];
        if (searchInput) searchInput.value = '';
        if (pinInput) pinInput.value = '';
        if (pinError) pinError.classList.add('hidden');
        if (pinGuard) pinGuard.classList.add('hidden');
        hideBanner();
        renderAll(true);
      });
    }

    renderAll(false);
  }

  // 5. Dark 2-Pane Incident Diagnostic Console
  function initDiagnosticConsole() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-diag-tab]'));
    var panel = document.getElementById('diag-console-panel');
    var kickerEl = document.getElementById('diag-output-kicker');
    var titleEl = document.getElementById('diag-output-title');
    var badgeEl = document.getElementById('diag-output-badge');
    var logEl = document.getElementById('diag-output-log');
    var guaranteeEl = document.getElementById('diag-output-guarantee');
    var metricEl = document.getElementById('diag-output-metric');

    var INCIDENTS = {
      compressor: {
        tabId: 'diag-tab-compressor',
        kicker: 'DIAGNOSTIC TRACE · UNIT KF-408',
        title: 'Secondary Reefer Relay & Customs Hold',
        badgeText: 'PIN 2048 LOCKED',
        badgeClass: 'rounded-pill bg-status-danger-fill px-3 py-1 ds-mono-micro text-ink-inverse',
        guarantee: 'Backup eutectic plates engage automatically while relay unit KF-419 dispatches from Bavet staging yard within 28 minutes.',
        metric: '+2.9°C restored',
        metricClass: 'ds-mono-sm text-status-success-on-dark shrink-0',
        logs: [
          { time: '04:18:04', level: 'FAULT', color: 'text-status-danger-on-dark', msg: 'Evaporator fan current drop (0.4A) 42 km west of Bavet.' },
          { time: '04:19:12', level: 'SPIKE', color: 'text-status-danger-on-dark', msg: 'Return-air probe crossed +9.4°C; customs waybill locked automatically.' },
          { time: '04:20:01', level: 'RELAY', color: 'text-status-warning-on-dark', msg: 'Eutectic holdover engaged; relay tractor KF-419 routed from Bavet yard.' },
          { time: '04:46:30', level: 'CLEAR', color: 'text-status-success-on-dark', msg: 'Supervisor PIN 2048 authorized pallet transfer; chamber stabilized at +2.9°C.' },
        ],
      },
      seal: {
        tabId: 'diag-tab-seal',
        kicker: 'DIAGNOSTIC TRACE · MOC BAI GATE 02',
        title: 'Customs Seal Mismatch Verification',
        badgeText: 'SEAL LOCKED',
        badgeClass: 'rounded-pill bg-status-warning-fill px-3 py-1 ds-mono-micro text-ink-inverse',
        guarantee: 'Dual-signed border inspection record links old seal SL-BVT-8841 and replacement seal SL-BVT-8890 without delaying release.',
        metric: '4m 12s clearance',
        metricClass: 'ds-mono-sm text-status-warning-on-dark shrink-0',
        logs: [
          { time: '11:40:09', level: 'GATE', color: 'text-status-warning-on-dark', msg: 'Handheld scanner read bolt #SL-BVT-8890 vs manifest #SL-BVT-8841.' },
          { time: '11:40:11', level: 'REED', color: 'text-status-success-on-dark', msg: 'Door-reed audit confirms zero unlogged openings since Phnom Penh Dry Port.' },
          { time: '11:42:18', level: 'PIN', color: 'text-accent-on-dark', msg: 'Supervisor PIN 2048 submitted with Moc Bai customs inspection stamp.' },
          { time: '11:44:21', level: 'SYNC', color: 'text-status-success-on-dark', msg: 'Updated waybill printed on cab thermal unit; truck cleared border gate.' },
        ],
      },
      reroute: {
        tabId: 'diag-tab-reroute',
        kicker: 'DIAGNOSTIC TRACE · SIHANOUKVILLE PORT',
        title: 'Dynamic Port Berth Congestion Reroute',
        badgeText: 'LANE REROUTED',
        badgeClass: 'rounded-pill bg-status-success-fill px-3 py-1 ds-mono-micro text-ink-inverse',
        guarantee: 'Automated slot rebooking shifts reefers to Expressway Gate 2 and preserves continuous power shore-plug monitoring.',
        metric: 'Zero thermal loss',
        metricClass: 'ds-mono-sm text-status-success-on-dark shrink-0',
        logs: [
          { time: '15:05:10', level: 'PORT', color: 'text-status-warning-on-dark', msg: 'Berth 3 crane queue exceeded 140 minutes; vessel cutoff at risk.' },
          { time: '15:06:02', level: 'ROUTE', color: 'text-accent-on-dark', msg: 'Dispatch reassigned KF-512 to Expressway Reefer Plug Zone B.' },
          { time: '15:18:44', level: 'POWER', color: 'text-status-success-on-dark', msg: '400V shore-power plug verified; chamber holding +4.1°C steady.' },
          { time: '15:24:19', level: 'MANIFEST', color: 'text-status-success-on-dark', msg: 'Digital phytosanitary & port slot slip updated for Berth 04.' },
        ],
      },
    };

    function renderIncident(key) {
      var item = INCIDENTS[key];
      if (!item) return;

      tabs.forEach(function (tab) {
        var active = tab.getAttribute('data-diag-tab') === key;
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
        tab.className = active
          ? 'min-h-tile-min rounded-lg border border-accent-primary bg-accent-on-dark-tint p-5 text-left transition-colors flex flex-col justify-between gap-1.5'
          : 'min-h-tile-min rounded-lg border border-inverse bg-surface-inverse-raised hover:bg-surface-inverse-hover p-5 text-left transition-colors flex flex-col justify-between gap-1.5';
      });

      if (panel) panel.setAttribute('aria-labelledby', item.tabId);
      if (kickerEl) kickerEl.textContent = item.kicker;
      if (titleEl) titleEl.textContent = item.title;
      if (badgeEl) {
        badgeEl.textContent = item.badgeText;
        badgeEl.className = item.badgeClass;
      }
      if (guaranteeEl) guaranteeEl.textContent = item.guarantee;
      if (metricEl) {
        metricEl.textContent = item.metric;
        metricEl.className = item.metricClass;
      }

      if (logEl) {
        logEl.innerHTML = '';
        item.logs.forEach(function (l) {
          var row = document.createElement('div');
          row.className = 'rounded-md border border-inverse bg-surface-inverse-raised px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5';
          row.innerHTML =
            '<div class="flex items-center gap-2.5 min-w-0">' +
              '<span class="ds-mono-micro shrink-0 ' + l.color + '">[' + l.level + ']</span>' +
              '<span class="text-ink-inverse">' + l.msg + '</span>' +
            '</div>' +
            '<span class="ds-mono-micro text-ink-inverse-muted shrink-0">' + l.time + ' ICT</span>';
          logEl.appendChild(row);
        });
      }
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        renderIncident(tab.getAttribute('data-diag-tab'));
      });
    });

    renderIncident('compressor');
  }

  // 6. Dispatch Intake Form (Cargo Spec Chips + 4-Field Validation + Formatted Summary)
  function initIntakeForm() {
    var chips = Array.prototype.slice.call(document.querySelectorAll('[data-cargo-chip]'));
    var form = document.getElementById('intake-form');
    var confirmation = document.getElementById('intake-confirmation');
    var summaryBox = document.getElementById('intake-summary-box');
    var mailtoLink = document.getElementById('intake-mailto-link');
    var copyBtn = document.getElementById('intake-copy-btn');
    var resetBtn = document.getElementById('intake-reset-btn');
    if (!form) return;

    var selectedSpecs = [];
    var latestBriefText = '';

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var val = chip.getAttribute('data-cargo-chip');
        var pressed = chip.getAttribute('aria-pressed') === 'true';
        var next = !pressed;
        chip.setAttribute('aria-pressed', next ? 'true' : 'false');
        chip.className = next
          ? 'kf-pill-tap border border-dark-frame bg-ink-primary text-ink-inverse px-4 py-2 text-label-xs sm:text-body-sm font-medium'
          : 'kf-pill-tap border border-subtle bg-surface-subtle hover:bg-surface-muted px-4 py-2 text-label-xs sm:text-body-sm font-medium text-ink-primary';

        if (next && selectedSpecs.indexOf(val) === -1) {
          selectedSpecs.push(val);
        } else if (!next) {
          selectedSpecs = selectedSpecs.filter(function (item) { return item !== val; });
        }
      });
    });

    var FIELDS = [
      { id: 'shipperName', msg: 'Enter the shipper or consignee company name.' },
      { id: 'corridorScope', msg: 'Specify the origin, border corridor, and pallet count.' },
      { id: 'cargoNotes', msg: 'Describe required temperature range and customs handling.' },
      { id: 'dispatchContact', msg: 'Provide an operations phone number or email address.' },
    ];

    function setFieldError(id, msg) {
      var input = document.getElementById(id);
      var err = document.getElementById(id + '-error');
      if (!input || !err) return;
      if (msg) {
        input.classList.add('kf-input-invalid');
        input.setAttribute('aria-invalid', 'true');
        err.textContent = msg;
        err.classList.remove('hidden');
      } else {
        input.classList.remove('kf-input-invalid');
        input.removeAttribute('aria-invalid');
        err.textContent = '';
        err.classList.add('hidden');
      }
    }

    FIELDS.forEach(function (f) {
      var input = document.getElementById(f.id);
      if (input) {
        input.addEventListener('input', function () {
          if ((input.value || '').trim().length > 0) {
            setFieldError(f.id, '');
          }
        });
      }
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var firstInvalid = null;
      var values = {};

      FIELDS.forEach(function (f) {
        var input = document.getElementById(f.id);
        var val = input ? (input.value || '').trim() : '';
        values[f.id] = val;
        if (!val) {
          setFieldError(f.id, f.msg);
          if (!firstInvalid && input) firstInvalid = input;
        } else {
          setFieldError(f.id, '');
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      var specsText = selectedSpecs.length > 0 ? selectedSpecs.join(', ') : 'Standard Cold-Chain';
      latestBriefText =
        'KROMAH FREIGHT DISPATCH BRIEF\n' +
        'Shipper: ' + values.shipperName + '\n' +
        'Corridor & Volume: ' + values.corridorScope + '\n' +
        'Cargo Specs: ' + specsText + '\n' +
        'Thermal & Customs: ' + values.cargoNotes + '\n' +
        'Ops Contact: ' + values.dispatchContact;

      if (summaryBox) {
        summaryBox.innerHTML =
          '<div><span class="text-ink-muted-on-subtle">Shipper:</span> ' + escapeHtml(values.shipperName) + '</div>' +
          '<div><span class="text-ink-muted-on-subtle">Corridor:</span> ' + escapeHtml(values.corridorScope) + '</div>' +
          '<div><span class="text-ink-muted-on-subtle">Specs:</span> ' + escapeHtml(specsText) + '</div>' +
          '<div><span class="text-ink-muted-on-subtle">Requirements:</span> ' + escapeHtml(values.cargoNotes) + '</div>' +
          '<div><span class="text-ink-muted-on-subtle">Contact:</span> ' + escapeHtml(values.dispatchContact) + '</div>';
      }

      if (mailtoLink) {
        mailtoLink.setAttribute(
          'href',
          'mailto:dispatch@kromahfreight.com?subject=' +
            encodeURIComponent('Cold-Chain Dispatch Brief — ' + values.shipperName) +
            '&body=' +
            encodeURIComponent(latestBriefText)
        );
      }

      form.classList.add('hidden');
      if (confirmation) {
        confirmation.classList.remove('hidden');
        triggerReveal(confirmation);
      }
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!latestBriefText) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(latestBriefText).then(function () {
            copyBtn.textContent = 'Brief Copied';
            setTimeout(function () { copyBtn.textContent = 'Copy Brief Text'; }, 2000);
          }).catch(function () {
            copyBtn.textContent = 'Ready to Copy';
          });
        } else {
          copyBtn.textContent = 'Brief Formatted';
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (confirmation) confirmation.classList.add('hidden');
        form.classList.remove('hidden');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initMobileNav();
    initHeroTelemetryDeck();
    initComplianceRules();
    initDispatchSimulator();
    initDiagnosticConsole();
    initIntakeForm();
  });
})();
