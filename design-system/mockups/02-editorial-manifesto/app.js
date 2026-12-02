(function () {
  'use strict';

  var root = document.documentElement;
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js-anim-ready');

  var hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  var hasLenis = typeof window.Lenis !== 'undefined';
  var lenis = null;

  if (hasGsap) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  /* -------------------------------------------------------------------------
     1. Scroll-Linked Reading Progress Hairline, Ribbon Shift & Clip Reveals
     ------------------------------------------------------------------------- */
  var ribbonTrack = document.getElementById('vf-spec-ribbon');
  var revealTargets = Array.prototype.slice.call(document.querySelectorAll('[data-reveal="clip"]'));
  var scrollRafPending = false;
  var currentScrollProgress = 0;

  function revealVisibleElements() {
    var viewportCutoff = window.innerHeight * 0.98;
    for (var i = 0; i < revealTargets.length; i += 1) {
      var el = revealTargets[i];
      if (el.classList.contains('is-revealed')) continue;
      var rect = el.getBoundingClientRect();
      if (rect.top <= viewportCutoff) {
        el.classList.add('is-revealed');
      }
    }
  }

  function updateScrollDrivenChrome() {
    scrollRafPending = false;
    var maxScroll = root.scrollHeight - window.innerHeight;
    var scrollTop = lenis ? lenis.scroll : window.scrollY;
    var progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
    currentScrollProgress = progress;
    root.style.setProperty('--vf-read-progress', progress.toFixed(4));

    if (ribbonTrack && !prefersReduced) {
      var rect = ribbonTrack.getBoundingClientRect();
      var vh = window.innerHeight || 900;
      var ribbonProgress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      var maxShift = window.innerWidth >= 1024 ? 36 : 14;
      var shiftPx = ((ribbonProgress - 0.5) * -2 * maxShift).toFixed(2);
      ribbonTrack.style.setProperty('--vf-ribbon-shift', shiftPx + 'px');
    } else if (ribbonTrack) {
      ribbonTrack.style.setProperty('--vf-ribbon-shift', '0px');
    }

    revealVisibleElements();
  }

  function requestScrollUpdate() {
    if (!scrollRafPending) {
      scrollRafPending = true;
      window.requestAnimationFrame(updateScrollDrivenChrome);
    }
  }

  /* -------------------------------------------------------------------------
     2. Lenis + GSAP ScrollTrigger Sync & Anchor Routing
     ------------------------------------------------------------------------- */
  if (!prefersReduced && hasLenis && hasGsap) {
    lenis = new window.Lenis({
      duration: 1.05,
      smoothWheel: true,
    });

    lenis.on('scroll', function () {
      window.ScrollTrigger.update();
      requestScrollUpdate();
    });

    window.gsap.ticker.add(function (time) {
      lenis.raf(time * 1000);
    });
    window.gsap.ticker.lagSmoothing(0);
  }

  if (hasGsap && document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      window.ScrollTrigger.refresh();
    });
  }

  /* -------------------------------------------------------------------------
     3. Masked Clip-Path Headline & Storyboard Reveals
     ------------------------------------------------------------------------- */
  if (prefersReduced || !('IntersectionObserver' in window)) {
    for (var r = 0; r < revealTargets.length; r += 1) {
      revealTargets[r].classList.add('is-revealed');
    }
  } else {
    revealVisibleElements();

    var observer = new IntersectionObserver(
      function (entries) {
        for (var i = 0; i < entries.length; i += 1) {
          if (entries[i].isIntersecting) {
            entries[i].target.classList.add('is-revealed');
            observer.unobserve(entries[i].target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -3% 0px' }
    );

    for (var j = 0; j < revealTargets.length; j += 1) {
      if (!revealTargets[j].classList.contains('is-revealed')) {
        observer.observe(revealTargets[j]);
      }
    }
  }

  updateScrollDrivenChrome();
  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate, { passive: true });

  /* -------------------------------------------------------------------------
     4. Draggable Before / After Split-Screen UI Wiper (Pointer + Keyboard + Snaps)
     ------------------------------------------------------------------------- */
  var wiperStage = document.getElementById('vf-wiper-stage');
  var wiperViewport = document.getElementById('vf-wiper-viewport');
  var wiperHandle = document.getElementById('vf-wiper-handle');
  var wiperPctLabel = document.getElementById('vf-wiper-pct');
  var wiperSnapBtns = Array.prototype.slice.call(document.querySelectorAll('[data-wiper-snap]'));

  if (wiperStage && wiperViewport && wiperHandle) {
    var wiperPos = 50;
    var isDraggingWiper = false;

    function syncSnapButtons(pct) {
      for (var i = 0; i < wiperSnapBtns.length; i += 1) {
        var btn = wiperSnapBtns[i];
        var snapVal = Number(btn.getAttribute('data-wiper-snap'));
        var active = Math.abs(pct - snapVal) <= 1;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.classList.toggle('border-accent-border', active);
        btn.classList.toggle('bg-accent-soft', active);
        btn.classList.toggle('text-accent-ink', active);
        btn.classList.toggle('border-subtle', !active);
        btn.classList.toggle('bg-surface-subtle', !active);
        btn.classList.toggle('text-ink-secondary', !active);
      }
    }

    function setWiperPos(nextPct) {
      wiperPos = Math.min(100, Math.max(0, Math.round(nextPct)));
      wiperStage.style.setProperty('--vf-wiper-pos', wiperPos + '%');
      var afterPct = 100 - wiperPos;
      var textSummary = wiperPos + '% Before · ' + afterPct + '% After';
      if (wiperPctLabel) {
        wiperPctLabel.textContent = textSummary;
      }
      wiperHandle.setAttribute('aria-valuenow', String(wiperPos));
      wiperHandle.setAttribute('aria-valuetext', textSummary);
      syncSnapButtons(wiperPos);
    }

    function updateWiperFromClientX(clientX) {
      var rect = wiperViewport.getBoundingClientRect();
      if (!rect.width) return;
      var pct = ((clientX - rect.left) / rect.width) * 100;
      setWiperPos(pct);
    }

    wiperViewport.addEventListener('pointerdown', function (event) {
      if (event.button && event.button !== 0) return;
      isDraggingWiper = true;
      if (wiperViewport.setPointerCapture) {
        try {
          wiperViewport.setPointerCapture(event.pointerId);
        } catch (err) {
          /* ignore capture errors */
        }
      }
      updateWiperFromClientX(event.clientX);
    });

    wiperViewport.addEventListener('pointermove', function (event) {
      if (!isDraggingWiper) return;
      updateWiperFromClientX(event.clientX);
    });

    function endWiperDrag(event) {
      if (!isDraggingWiper) return;
      isDraggingWiper = false;
      if (wiperViewport.releasePointerCapture && event && event.pointerId !== undefined) {
        try {
          wiperViewport.releasePointerCapture(event.pointerId);
        } catch (err) {
          /* ignore release errors */
        }
      }
    }

    wiperViewport.addEventListener('pointerup', endWiperDrag);
    wiperViewport.addEventListener('pointercancel', endWiperDrag);

    wiperHandle.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setWiperPos(wiperPos - 5);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setWiperPos(wiperPos + 5);
      } else if (event.key === 'Home') {
        event.preventDefault();
        setWiperPos(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        setWiperPos(100);
      }
    });

    for (var sb = 0; sb < wiperSnapBtns.length; sb += 1) {
      wiperSnapBtns[sb].addEventListener('click', function (event) {
        var targetPct = Number(event.currentTarget.getAttribute('data-wiper-snap'));
        if (!Number.isNaN(targetPct)) {
          setWiperPos(targetPct);
        }
      });
    }

    setWiperPos(50);
  }

  /* -------------------------------------------------------------------------
     5. Generative Artifact (Bottom Tech Team Band): Procedural Topographic Canvas
     ------------------------------------------------------------------------- */
  var topoCanvas = document.getElementById('vf-topo-canvas');
  var topoWrap = document.getElementById('vf-topo-wrap');

  if (topoCanvas && topoWrap) {
    var topoCtx = topoCanvas.getContext('2d');
    var topoW = 0;
    var topoH = 0;
    var topoDpr = 1;
    var topoTime = 0.6;
    var topoRafId = 0;
    var topoInView = false;
    var pointerActive = false;
    var pointerX = 0.5;
    var pointerY = 0.5;
    var smoothPointerX = 0.5;
    var smoothPointerY = 0.5;

    function resizeTopoCanvas() {
      var rect = topoWrap.getBoundingClientRect();
      topoW = Math.max(280, Math.round(rect.width || topoWrap.clientWidth || 920));
      topoH = Math.max(150, Math.round(rect.height || topoWrap.clientHeight || 190));
      topoDpr = Math.min(window.devicePixelRatio || 1, 2);
      topoCanvas.width = Math.round(topoW * topoDpr);
      topoCanvas.height = Math.round(topoH * topoDpr);
      if (topoCtx) {
        topoCtx.setTransform(topoDpr, 0, 0, topoDpr, 0, 0);
      }
      drawTopoFrame(topoTime);
    }

    function drawTopoFrame(t) {
      if (!topoCtx || topoW <= 0 || topoH <= 0) return;

      smoothPointerX += (pointerX - smoothPointerX) * 0.1;
      smoothPointerY += (pointerY - smoothPointerY) * 0.1;

      topoCtx.fillStyle = '#F7F5F2';
      topoCtx.fillRect(0, 0, topoW, topoH);

      topoCtx.strokeStyle = '#DDD8D0';
      topoCtx.lineWidth = 1;
      for (var tx = 32; tx < topoW; tx += 64) {
        topoCtx.beginPath();
        topoCtx.moveTo(tx, topoH - 8);
        topoCtx.lineTo(tx, topoH);
        topoCtx.stroke();
      }

      var contourCount = 11;
      var activeIndex = 5;
      var scrollPhase = currentScrollProgress * Math.PI * 2.2;
      var stepX = 10;

      for (var row = 0; row < contourCount; row += 1) {
        var normRow = row / (contourCount - 1);
        var baseY = 22 + normRow * (topoH - 44);
        var isSignal = row === activeIndex;

        topoCtx.beginPath();
        for (var x = 0; x <= topoW + stepX; x += stepX) {
          var nx = x / topoW;
          var waveA = Math.sin(nx * 5.2 + t * 0.9 + row * 0.42 + scrollPhase * 0.35) * (isSignal ? 13 : 9);
          var waveB = Math.cos(nx * 10.6 - t * 0.65 + row * 0.7) * (isSignal ? 6 : 4);

          var dx = nx - smoothPointerX;
          var dy = (baseY / topoH) - smoothPointerY;
          var distSq = dx * dx + dy * dy;
          var ripple = pointerActive
            ? Math.exp(-distSq * 22) * Math.sin(Math.sqrt(distSq) * 26 - t * 2.5) * 14
            : Math.exp(-distSq * 14) * 5;

          var y = baseY + waveA + waveB + ripple;
          if (x === 0) {
            topoCtx.moveTo(x, y);
          } else {
            topoCtx.lineTo(x, y);
          }
        }

        if (isSignal) {
          topoCtx.strokeStyle = '#006AFF';
          topoCtx.lineWidth = 2;
        } else if (row % 2 === 0) {
          topoCtx.strokeStyle = '#C4BEB4';
          topoCtx.lineWidth = 1.15;
        } else {
          topoCtx.strokeStyle = '#DDD8D0';
          topoCtx.lineWidth = 1;
        }
        topoCtx.stroke();

        if (isSignal) {
          var markerNx = 0.25 + ((t * 0.06 + currentScrollProgress * 0.4) % 0.55);
          var markerX = markerNx * topoW;
          var markerY =
            baseY +
            Math.sin(markerNx * 5.2 + t * 0.9 + row * 0.42 + scrollPhase * 0.35) * 13 +
            Math.cos(markerNx * 10.6 - t * 0.65 + row * 0.7) * 6;
          topoCtx.fillStyle = '#006AFF';
          topoCtx.beginPath();
          topoCtx.arc(markerX, markerY, 3.5, 0, Math.PI * 2);
          topoCtx.fill();
        }
      }
    }

    function tickTopo() {
      topoRafId = 0;
      if (prefersReduced || !topoInView || document.hidden) return;
      topoTime += 0.018;
      drawTopoFrame(topoTime);
      topoRafId = window.requestAnimationFrame(tickTopo);
    }

    function startTopoLoop() {
      drawTopoFrame(topoTime);
      if (prefersReduced) return;
      if (!topoRafId && topoInView && !document.hidden) {
        topoRafId = window.requestAnimationFrame(tickTopo);
      }
    }

    function stopTopoLoop() {
      if (topoRafId) {
        window.cancelAnimationFrame(topoRafId);
        topoRafId = 0;
      }
    }

    resizeTopoCanvas();

    if ('ResizeObserver' in window) {
      var topoResizeObserver = new window.ResizeObserver(function () {
        resizeTopoCanvas();
      });
      topoResizeObserver.observe(topoWrap);
    } else {
      window.addEventListener('resize', resizeTopoCanvas, { passive: true });
    }

    if ('IntersectionObserver' in window) {
      var topoVisObserver = new window.IntersectionObserver(
        function (entries) {
          topoInView = entries[0] ? entries[0].isIntersecting : true;
          if (topoInView) {
            resizeTopoCanvas();
            startTopoLoop();
          } else {
            stopTopoLoop();
          }
        },
        { threshold: 0.01 }
      );
      topoVisObserver.observe(topoWrap);
    } else {
      topoInView = true;
      startTopoLoop();
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        stopTopoLoop();
      } else {
        startTopoLoop();
      }
    });

    topoWrap.addEventListener('pointermove', function (e) {
      var rect = topoWrap.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        pointerActive = true;
        pointerX = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
        pointerY = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
        if (prefersReduced) drawTopoFrame(topoTime);
      }
    });

    topoWrap.addEventListener('pointerleave', function () {
      pointerActive = false;
      pointerX = 0.5;
      pointerY = 0.5;
    });
  }

  /* -------------------------------------------------------------------------
     6. GSAP + ScrollTrigger: Word-by-Word Promise Scrub & Stacking Story Sheets
     ------------------------------------------------------------------------- */
  if (!prefersReduced && hasGsap) {
    var scrubWords = Array.prototype.slice.call(document.querySelectorAll('#vf-scrub-thesis .vf-scrub-word'));
    var thesisSection = document.getElementById('vf-scrub-thesis');

    if (scrubWords.length > 0 && thesisSection) {
      var normalWords = scrubWords.filter(function (el) {
        return !el.classList.contains('vf-scrub-accent');
      });
      var accentWords = scrubWords.filter(function (el) {
        return el.classList.contains('vf-scrub-accent');
      });

      var scrubTl = window.gsap.timeline({
        scrollTrigger: {
          trigger: thesisSection,
          start: 'top 86%',
          end: 'top 38%',
          scrub: 0.6,
        },
      });

      if (normalWords.length > 0) {
        scrubTl.fromTo(
          normalWords,
          { color: '#C4BEB4' },
          { color: '#141312', stagger: 0.04, ease: 'none' },
          0
        );
      }

      if (accentWords.length > 0) {
        scrubTl.fromTo(
          accentWords,
          { color: '#99C2FF' },
          { color: '#006AFF', stagger: 0.04, ease: 'none' },
          0.45
        );
      }
    }

    var mm = window.gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', function () {
      var sheets = Array.prototype.slice.call(document.querySelectorAll('#vf-dossier-deck .vf-dossier-sheet'));
      for (var s = 0; s < sheets.length - 1; s += 1) {
        var sheet = sheets[s];
        var nextSheet = sheets[s + 1];
        window.gsap.fromTo(
          sheet,
          { scale: 1, borderColor: '#DDD8D0' },
          {
            scale: 0.97,
            borderColor: '#C4BEB4',
            ease: 'none',
            scrollTrigger: {
              trigger: nextSheet,
              start: 'top 78%',
              end: 'top 180px',
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    });
  }

  /* -------------------------------------------------------------------------
     7. Mobile Navigation Drawer (Escape & Scrim Close + Focus Restore)
     ------------------------------------------------------------------------- */
  var menuBtn = document.getElementById('vf-menu-btn');
  var mobileDrawer = document.getElementById('vf-mobile-drawer');
  var drawerScrim = document.getElementById('vf-drawer-scrim');
  var iconOpen = document.getElementById('vf-menu-icon-open');
  var iconClose = document.getElementById('vf-menu-icon-close');
  var mobileLinks = document.querySelectorAll('.vf-mobile-link');

  function setDrawerOpen(isOpen, restoreFocus) {
    if (!menuBtn || !mobileDrawer || !drawerScrim) return;
    menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    mobileDrawer.classList.toggle('hidden', !isOpen);
    drawerScrim.classList.toggle('hidden', !isOpen);
    if (iconOpen && iconClose) {
      iconOpen.classList.toggle('hidden', isOpen);
      iconClose.classList.toggle('hidden', !isOpen);
    }
    if (!isOpen && restoreFocus) {
      menuBtn.focus();
    }
  }

  if (menuBtn && mobileDrawer && drawerScrim) {
    menuBtn.addEventListener('click', function () {
      var expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!expanded, false);
    });

    drawerScrim.addEventListener('click', function () {
      setDrawerOpen(false, false);
    });

    for (var m = 0; m < mobileLinks.length; m += 1) {
      mobileLinks[m].addEventListener('click', function () {
        setDrawerOpen(false, false);
      });
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setDrawerOpen(false, true);
      }
    });
  }

  /* Route in-page anchor clicks smoothly via Lenis when available */
  var anchorLinks = document.querySelectorAll('a[href^="#"]');
  for (var al = 0; al < anchorLinks.length; al += 1) {
    anchorLinks[al].addEventListener('click', function (event) {
      var href = event.currentTarget.getAttribute('href');
      if (!href || href === '#') return;
      var target = document.querySelector(href);
      if (!target) return;
      if (lenis && !prefersReduced) {
        event.preventDefault();
        lenis.scrollTo(target, { offset: -64 });
      }
    });
  }

  /* -------------------------------------------------------------------------
     8. Smooth CSS Grid-Row Accordion Drawers (Story Sheets + Tech Specs)
     ------------------------------------------------------------------------- */
  var allTriggers = Array.prototype.slice.call(document.querySelectorAll('[data-accordion-trigger]'));
  var storyTriggers = allTriggers.filter(function (btn) {
    return !!btn.closest('#vf-dossier-deck');
  });
  var toggleAllBtn = document.getElementById('vf-toggle-all-diffs');

  function setAccordionState(trigger, open) {
    var panelId = trigger.getAttribute('aria-controls');
    var panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;
    trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    panel.setAttribute('data-open', open ? 'true' : 'false');
    panel.setAttribute('aria-hidden', open ? 'false' : 'true');
  }

  function syncToggleAllButton() {
    if (!toggleAllBtn || storyTriggers.length === 0) return;
    var allOpen = storyTriggers.every(function (btn) {
      return btn.getAttribute('aria-expanded') === 'true';
    });
    toggleAllBtn.setAttribute('aria-pressed', allOpen ? 'true' : 'false');
    toggleAllBtn.textContent = allOpen ? 'Collapse all stories' : 'Expand all stories';
  }

  function refreshScrollTriggersSoon() {
    if (hasGsap && window.ScrollTrigger) {
      window.setTimeout(function () {
        window.ScrollTrigger.refresh();
        requestScrollUpdate();
      }, 300);
    }
  }

  for (var a = 0; a < allTriggers.length; a += 1) {
    (function (btn) {
      var initialOpen = btn.getAttribute('aria-expanded') === 'true';
      setAccordionState(btn, initialOpen);
      btn.addEventListener('click', function () {
        var nextOpen = btn.getAttribute('aria-expanded') !== 'true';
        setAccordionState(btn, nextOpen);
        syncToggleAllButton();
        refreshScrollTriggersSoon();
      });
    })(allTriggers[a]);
  }

  if (toggleAllBtn) {
    syncToggleAllButton();
    toggleAllBtn.addEventListener('click', function () {
      var expandAll = toggleAllBtn.getAttribute('aria-pressed') !== 'true';
      for (var i = 0; i < storyTriggers.length; i += 1) {
        setAccordionState(storyTriggers[i], expandAll);
      }
      syncToggleAllButton();
      refreshScrollTriggersSoon();
    });
  }

  /* -------------------------------------------------------------------------
     9. SaaS Monthly / Annual Switch & Tier Context Selector
     ------------------------------------------------------------------------- */
  var monthlyBtn = document.getElementById('vf-billing-monthly');
  var annualBtn = document.getElementById('vf-billing-annual');
  var tierPrices = {
    sandbox: document.querySelector('[data-tier-price="sandbox"]'),
    pro: document.querySelector('[data-tier-price="pro"]'),
    scale: document.querySelector('[data-tier-price="scale"]'),
  };
  var tierNotes = {
    sandbox: document.querySelector('[data-tier-note="sandbox"]'),
    pro: document.querySelector('[data-tier-note="pro"]'),
    scale: document.querySelector('[data-tier-note="scale"]'),
  };

  function setBillingInterval(mode) {
    var isAnnual = mode === 'annual';
    if (monthlyBtn && annualBtn) {
      monthlyBtn.setAttribute('aria-pressed', isAnnual ? 'false' : 'true');
      annualBtn.setAttribute('aria-pressed', isAnnual ? 'true' : 'false');

      monthlyBtn.classList.toggle('bg-surface-subtle', !isAnnual);
      monthlyBtn.classList.toggle('text-ink-primary', !isAnnual);
      monthlyBtn.classList.toggle('border-subtle', !isAnnual);
      monthlyBtn.classList.toggle('text-ink-secondary', isAnnual);
      monthlyBtn.classList.toggle('border-transparent', isAnnual);

      annualBtn.classList.toggle('bg-surface-subtle', isAnnual);
      annualBtn.classList.toggle('text-ink-primary', isAnnual);
      annualBtn.classList.toggle('border-subtle', isAnnual);
      annualBtn.classList.toggle('text-ink-secondary', !isAnnual);
      annualBtn.classList.toggle('border-transparent', !isAnnual);
    }

    if (tierPrices.pro && tierNotes.pro) {
      tierPrices.pro.innerHTML = (isAnnual ? '$119' : '$149') + '<span class="text-body-sm font-sans text-ink-secondary">/mo</span>';
      tierNotes.pro.textContent = isAnnual ? 'Billed $1,428/yr (Save 20%)' : 'Billed monthly';
    }
    if (tierPrices.scale && tierNotes.scale) {
      tierPrices.scale.innerHTML = (isAnnual ? '$472' : '$590') + '<span class="text-body-sm font-sans text-ink-muted-on-subtle">/mo</span>';
      tierNotes.scale.textContent = isAnnual ? 'Billed $5,664/yr (Save 20%)' : 'Billed monthly';
    }
  }

  if (monthlyBtn && annualBtn) {
    monthlyBtn.addEventListener('click', function () {
      setBillingInterval('monthly');
    });
    annualBtn.addEventListener('click', function () {
      setBillingInterval('annual');
    });
  }

  /* -------------------------------------------------------------------------
     10. 4-Field Consultation Form Validation & Tier Pre-Selection
     ------------------------------------------------------------------------- */
  var auditForm = document.getElementById('vf-audit-form');
  var emailInput = document.getElementById('vf-email');
  var orgInput = document.getElementById('vf-org');
  var trackSelect = document.getElementById('vf-track');
  var briefTextarea = document.getElementById('vf-brief');
  var tierSelectButtons = document.querySelectorAll('[data-select-track]');
  var selectedTierBanner = document.getElementById('vf-selected-tier-banner');
  var selectedTierName = document.getElementById('vf-selected-tier-name');
  var clearTierBannerBtn = document.getElementById('vf-clear-tier-banner');

  var auditResult = document.getElementById('vf-audit-result');
  var dossierId = document.getElementById('vf-dossier-id');
  var dossierSummary = document.getElementById('vf-dossier-summary');
  var dossierPayload = document.getElementById('vf-dossier-payload');
  var resetFormBtn = document.getElementById('vf-reset-form');

  for (var t = 0; t < tierSelectButtons.length; t += 1) {
    tierSelectButtons[t].addEventListener('click', function (event) {
      var btn = event.currentTarget;
      var track = btn.getAttribute('data-select-track');
      var label = btn.getAttribute('data-tier-label');
      if (trackSelect && track) {
        trackSelect.value = track;
        clearFieldError(trackSelect, 'vf-track-error');
      }
      if (selectedTierBanner && selectedTierName && label) {
        selectedTierName.textContent = label;
        selectedTierBanner.classList.remove('hidden');
      }
      var auditSection = document.getElementById('audit');
      if (auditSection) {
        if (lenis && !prefersReduced) {
          lenis.scrollTo(auditSection, { offset: -64 });
        } else {
          auditSection.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
        }
      }
      if (emailInput) {
        window.setTimeout(function () {
          emailInput.focus({ preventScroll: true });
        }, prefersReduced ? 0 : 250);
      }
    });
  }

  if (clearTierBannerBtn && selectedTierBanner) {
    clearTierBannerBtn.addEventListener('click', function () {
      selectedTierBanner.classList.add('hidden');
      if (selectedTierName) selectedTierName.textContent = '';
    });
  }

  function setFieldError(field, errorId, message) {
    var errorEl = document.getElementById(errorId);
    if (!field || !errorEl) return;
    field.classList.add('vf-input-invalid');
    field.setAttribute('aria-invalid', 'true');
    errorEl.textContent = message;
    errorEl.classList.remove('hidden');
  }

  function clearFieldError(field, errorId) {
    var errorEl = document.getElementById(errorId);
    if (!field || !errorEl) return;
    field.classList.remove('vf-input-invalid');
    field.removeAttribute('aria-invalid');
    errorEl.textContent = '';
    errorEl.classList.add('hidden');
  }

  if (auditForm && emailInput && orgInput && trackSelect && briefTextarea) {
    var fields = [
      { el: emailInput, errId: 'vf-email-error' },
      { el: orgInput, errId: 'vf-org-error' },
      { el: trackSelect, errId: 'vf-track-error' },
      { el: briefTextarea, errId: 'vf-brief-error' },
    ];

    for (var f = 0; f < fields.length; f += 1) {
      (function (item) {
        item.el.addEventListener('input', function () {
          clearFieldError(item.el, item.errId);
        });
        item.el.addEventListener('change', function () {
          clearFieldError(item.el, item.errId);
        });
      })(fields[f]);
    }

    auditForm.addEventListener('submit', function (event) {
      event.preventDefault();

      var emailVal = emailInput.value.trim();
      var orgVal = orgInput.value.trim();
      var trackVal = trackSelect.value.trim();
      var briefVal = briefTextarea.value.trim();

      var firstInvalid = null;

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setFieldError(emailInput, 'vf-email-error', 'Enter a valid work email address so our team can reply.');
        firstInvalid = firstInvalid || emailInput;
      } else {
        clearFieldError(emailInput, 'vf-email-error');
      }

      if (orgVal.length < 2) {
        setFieldError(orgInput, 'vf-org-error', 'Provide your company or team name (2+ characters).');
        firstInvalid = firstInvalid || orgInput;
      } else {
        clearFieldError(orgInput, 'vf-org-error');
      }

      if (!trackVal) {
        setFieldError(trackSelect, 'vf-track-error', 'Choose how we can help your team.');
        firstInvalid = firstInvalid || trackSelect;
      } else {
        clearFieldError(trackSelect, 'vf-track-error');
      }

      if (briefVal.length < 12) {
        setFieldError(briefTextarea, 'vf-brief-error', 'Tell us what bottleneck you want fixed first (at least 12 characters).');
        firstInvalid = firstInvalid || briefTextarea;
      } else {
        clearFieldError(briefTextarea, 'vf-brief-error');
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      var refNumber = 'VF-AUD-' + String(Math.floor(1000 + Math.random() * 9000));
      var tierCtx = selectedTierName && selectedTierName.textContent ? selectedTierName.textContent : 'Custom Scope';
      if (dossierId) dossierId.textContent = refNumber;
      if (dossierSummary) {
        dossierSummary.textContent =
          'Request logged for ' + orgVal + ' (' + emailVal + '). Our lead architect will reply within 1 business day.';
      }
      if (dossierPayload) {
        dossierPayload.textContent =
          'request_id: ' + refNumber + '\n' +
          'company: ' + orgVal + '\n' +
          'contact: ' + emailVal + '\n' +
          'help_track: ' + trackVal + '\n' +
          'selected_plan: ' + tierCtx + '\n' +
          'first_bottleneck: ' + briefVal;
      }

      auditForm.classList.add('hidden');
      if (selectedTierBanner) selectedTierBanner.classList.add('hidden');
      if (auditResult) {
        auditResult.classList.remove('hidden');
        auditResult.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'nearest' });
      }
      refreshScrollTriggersSoon();
    });

    if (resetFormBtn && auditResult) {
      resetFormBtn.addEventListener('click', function () {
        auditForm.reset();
        for (var k = 0; k < fields.length; k += 1) {
          clearFieldError(fields[k].el, fields[k].errId);
        }
        auditResult.classList.add('hidden');
        auditForm.classList.remove('hidden');
        emailInput.focus();
        refreshScrollTriggersSoon();
      });
    }
  }
})();
