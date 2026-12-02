(() => {
  'use strict';

  const PROMPTS = {
    delivery: {
      id: 'delivery',
      promptText: "Move tomorrow's delivery to 3 PM",
      sender: 'Customer · Elena R. (8:42 PM)',
      incoming: '"Hi! Can we move tomorrow\'s Order #1042 delivery to 3:00 PM instead of morning?"',
      reply: 'Checked warehouse stock and Driver Route B. The 3:00 PM window is open with $0 extra fee.',
      orderLabel: '#1042 · 3:00 PM',
      ruleLabel: 'Slot & Stock OK',
      cardTitle: 'Move Order #1042 to 3:00 PM',
      cardMeta: 'Driver Route B · 24 cases reserved · $0 fee',
      checks: [
        { label: 'Warehouse inventory reserved', status: '24 / 24 Ready' },
        { label: 'Driver Route B afternoon window', status: '3:00 PM Open' },
        { label: 'Customer SMS confirmation draft', status: 'Prepared' },
      ],
      approvedNote: 'Updated Order #1042 to 3:00 PM and texted Elena R. + Driver.',
      declinedNote: 'Kept morning delivery slot and offered next-day options.',
    },
    discount: {
      id: 'discount',
      promptText: 'Staff requests $180 discount',
      sender: 'Store Manager · Sam T. (8:48 PM)',
      incoming: '"Regular client order #1049 is $1,420. Can we apply a $180 loyalty discount?"',
      reply: 'Verified order margin rules. After $180 off ($1,240 net), profit margin stays at 24.6% — above your 20% floor.',
      orderLabel: '#1049 · -$180',
      ruleLabel: '24.6% Margin OK',
      cardTitle: 'Approve $180 Discount on #1049',
      cardMeta: 'Net total $1,240 · Margin 24.6% (min 20%)',
      checks: [
        { label: 'Minimum profit guardrail (20%)', status: '24.6% Passed' },
        { label: 'Client repeat-buyer history', status: '14 Paid Orders' },
        { label: 'Invoice PDF & ledger entry', status: 'Ready to Update' },
      ],
      approvedNote: 'Applied $180 discount on #1049 and updated the client invoice.',
      declinedNote: 'Declined $180 discount; notified Sam T. with standard 5% option.',
    },
    summary: {
      id: 'summary',
      promptText: "Send me today's profit summary",
      sender: 'Owner Request · 7:00 PM Digest',
      incoming: '"Send me today\'s profit summary across all 3 locations."',
      reply: 'Compiled 48 completed orders today. Net profit is $4,820 with 0 missed follow-ups and 2 low-stock alerts queued.',
      orderLabel: '48 Orders · 7 PM',
      ruleLabel: 'Books Balanced',
      cardTitle: 'Send 7:00 PM Daily Profit Summary',
      cardMeta: '$14,600 sales · $4,820 net profit · 0 missed texts',
      checks: [
        { label: 'All 3 branch registers reconciled', status: '48 Orders OK' },
        { label: 'Discounts & refunds audited', status: '0 Outliers' },
        { label: 'Tomorrow morning reorder list', status: '2 Items Flagged' },
      ],
      approvedNote: 'Sent 7:00 PM profit summary to your inbox and archived daily report.',
      declinedNote: 'Held daily digest draft until final evening pickup closes.',
    },
  };

  const STAGES = {
    '01': {
      id: '01',
      name: 'Late Message',
      title: '01 · Customer & Staff Inbox',
      subtitle: 'Incoming request captured after hours with calm reply drafted.',
    },
    '02': {
      id: '02',
      name: 'Rule Checks',
      title: '02 · Automatic Stock & Margin Check',
      subtitle: 'Every rule is verified quietly before asking for your decision.',
    },
    '03': {
      id: '03',
      name: 'One-Tap OK',
      title: '03 · One-Tap Action Card',
      subtitle: 'Review the plain-English summary and approve or decline in one tap.',
    },
    '04': {
      id: '04',
      name: '7 PM Summary',
      title: '04 · 7:00 PM Daily Profit Summary',
      subtitle: 'Every evening wraps up cleanly with orders, approvals, and net profit.',
    },
  };

  const REGIONS = {
    'sgp-01': { label: 'sgp-01', city: 'Singapore Edge', baseLatency: 14, baseRps: 1240 },
    'tok-02': { label: 'tok-02', city: 'Tokyo Core', baseLatency: 22, baseRps: 1680 },
    'fra-01': { label: 'fra-01', city: 'Frankfurt EU', baseLatency: 38, baseRps: 980 },
  };

  const ROUTERS = {
    deterministic: { label: 'Deterministic', modelName: 'vektor-det-v4', latencyDelta: 0 },
    'multi-model': { label: 'Multi-Model', modelName: 'cascade-r3-auto', latencyDelta: 5 },
  };

  const state = {
    stage: '01',
    prompt: 'delivery',
    decision: 'pending', // 'pending' | 'approved' | 'declined'
    typing: false,
    feed: [],
    region: 'sgp-01',
    router: 'deterministic',
    spike: 'nominal', // 'nominal' | 'burst' | 'absorbed'
    latency: 14,
    rps: 1240,
    drop: '0.00%',
    techLogs: [],
    billing: 'monthly',
    selectedPlan: 'Team Pro ($149/mo)',
    typingTimer: null,
    spikeTimer: null,
    scrollLockUntil: 0,
  };

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined';
  const hasScrollTrigger = typeof window.ScrollTrigger !== 'undefined';
  const hasLenis = typeof window.Lenis !== 'undefined';
  let lenis = null;

  if (!prefersReduced && hasGsap && hasScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    if (hasLenis) {
      lenis = new window.Lenis({ duration: 1.05, smoothWheel: true });
      lenis.on('scroll', () => window.ScrollTrigger.update());
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => window.ScrollTrigger.refresh());
    }
  }

  function scrollToTarget(el, offset = -64) {
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { offset });
      return;
    }
    el.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: offset < -70 ? 'center' : 'start',
    });
  }

  // DOM References — Top Storyboard & Chat-to-Action Playground
  const playgroundEl = document.getElementById('vektor-playground');
  const stagePanelEl = document.getElementById('pg-stage-panel');
  const stageTitleEl = document.getElementById('pg-stage-title');
  const stageSubtitleEl = document.getElementById('pg-stage-subtitle');
  const stageViewEl = document.getElementById('pg-stage-view');
  const scenarioPillEl = document.getElementById('pg-scenario-pill');
  const chapterReadoutEl = document.getElementById('pg-chapter-readout');
  const leftChapterCounterEl = document.getElementById('left-chapter-counter');
  const chapterRingEl = document.getElementById('pg-chapter-ring');
  const ringPctEl = document.getElementById('pg-ring-pct');
  const statusBadgeEl = document.getElementById('pg-status-badge');
  const statusDotEl = document.getElementById('pg-status-dot');
  const statusTextEl = document.getElementById('pg-status-text');
  const beaconRingEl = document.getElementById('pg-beacon-ring');
  const beaconCoreEl = document.getElementById('pg-beacon-core');
  const kpiOrderEl = document.getElementById('pg-kpi-order');
  const kpiRuleEl = document.getElementById('pg-kpi-rule');
  const kpiDecisionEl = document.getElementById('pg-kpi-decision');
  const feedStatusEl = document.getElementById('pg-feed-status');
  const activityFeedEl = document.getElementById('pg-activity-feed');

  const stageTabBtns = Array.from(document.querySelectorAll('[data-stage-tab]'));
  const stepPillBtns = Array.from(document.querySelectorAll('[data-step-pill]'));
  const activateChapterBtns = Array.from(document.querySelectorAll('[data-activate-chapter]'));
  const chapterCards = Array.from(document.querySelectorAll('.vf-chapter-card'));
  const promptBtns = Array.from(document.querySelectorAll('[data-prompt-btn]'));

  // DOM References — Tech Team Oscilloscope & Spike Lab
  const techConsoleEl = document.getElementById('vektor-tech-console');
  const techBeaconDotEl = document.getElementById('tech-beacon-dot');
  const techStatusBadgeEl = document.getElementById('tech-status-badge');
  const techStatusDotEl = document.getElementById('tech-status-dot');
  const techStatusTextEl = document.getElementById('tech-status-text');
  const techKpiLatencyEl = document.getElementById('tech-kpi-latency');
  const techKpiRpsEl = document.getElementById('tech-kpi-rps');
  const techKpiDropEl = document.getElementById('tech-kpi-drop');
  const techLogPopEl = document.getElementById('tech-log-pop');
  const techLogOutputEl = document.getElementById('tech-log-output');
  const spikeBtnEl = document.getElementById('pg-spike-btn');
  const spikeBtnLabelEl = document.getElementById('pg-spike-btn-label');
  const scopeCanvasEl = document.getElementById('vf-scope-canvas');
  const regionBtns = Array.from(document.querySelectorAll('[data-region-btn]'));
  const routerBtns = Array.from(document.querySelectorAll('[data-router-btn]'));

  function formatTime() {
    const now = new Date();
    return [now.getHours(), now.getMinutes(), now.getSeconds()]
      .map((n) => String(n).padStart(2, '0'))
      .join(':');
  }

  function appendFeed(tag, message) {
    state.feed.push({ time: formatTime(), tag, message });
    if (state.feed.length > 16) state.feed.shift();
    if (!activityFeedEl) return;
    activityFeedEl.innerHTML = state.feed
      .map((item) => {
        const tagClass =
          item.tag === 'OK'
            ? 'text-status-success-on-dark'
            : item.tag === 'HOLD'
              ? 'text-status-warning-on-dark'
              : 'text-accent-on-dark';
        return `
          <div class="flex items-start gap-2.5 leading-snug">
            <span class="text-ink-inverse-muted shrink-0">${item.time}</span>
            <span class="${tagClass} shrink-0 w-10">${item.tag}</span>
            <span class="text-ink-inverse-secondary break-words">${item.message}</span>
          </div>
        `;
      })
      .join('');
    activityFeedEl.scrollTop = activityFeedEl.scrollHeight;
  }

  function renderActionCard(scenario) {
    const isApproved = state.decision === 'approved';
    const isDeclined = state.decision === 'declined';
    const badgeText = isApproved ? 'APPROVED · SENT' : isDeclined ? 'DECLINED · HELD' : 'NEEDS 1-TAP OK';
    const badgeColor = isApproved
      ? 'text-status-success-on-dark'
      : isDeclined
        ? 'text-status-warning-on-dark'
        : 'text-accent-on-dark';

    return `
      <div class="rounded-md border border-inverse bg-surface-inverse p-3.5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="font-display font-semibold text-body-md text-ink-inverse">${scenario.cardTitle}</div>
          <span class="font-mono text-mono-micro ${badgeColor} ds-tabular">${badgeText}</span>
        </div>
        <div class="text-body-sm text-ink-inverse-secondary">${scenario.cardMeta}</div>
        <div class="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            data-action-btn="approve"
            aria-pressed="${isApproved}"
            class="vf-pill-tap px-4 text-body-sm font-medium border ${
              isApproved
                ? 'bg-status-success-fill border-status-success-border text-ink-inverse'
                : 'bg-accent-primary hover:bg-accent-hover border-accent-border text-ink-inverse'
            }"
          >
            ${isApproved ? 'Approved ✓' : 'Approve'}
          </button>
          <button
            type="button"
            data-action-btn="decline"
            aria-pressed="${isDeclined}"
            class="vf-pill-tap px-4 text-body-sm font-medium border ${
              isDeclined
                ? 'bg-surface-inverse-active border-inverse-strong text-status-warning-on-dark'
                : 'bg-surface-inverse-raised hover:bg-surface-inverse-hover border-inverse text-ink-inverse-secondary'
            }"
          >
            ${isDeclined ? 'Declined' : 'Decline'}
          </button>
        </div>
      </div>
    `;
  }

  function renderStageScene() {
    const scenario = PROMPTS[state.prompt];
    const replyHtml = state.typing
      ? '<div class="text-body-sm text-accent-on-dark font-mono">Checking stock &amp; rules...</div>'
      : `<div class="text-body-sm text-ink-inverse">${scenario.reply}</div>`;

    if (state.stage === '02') {
      return `
        <div class="space-y-2.5">
          <div class="rounded-md border border-inverse bg-surface-inverse p-3 space-y-2">
            ${scenario.checks
              .map(
                (chk) => `
              <div class="flex items-center justify-between gap-2 text-body-sm">
                <span class="text-ink-inverse-secondary">${chk.label}</span>
                <span class="font-mono text-mono-micro text-status-success-on-dark ds-tabular">${chk.status}</span>
              </div>
            `,
              )
              .join('')}
          </div>
          ${renderActionCard(scenario)}
        </div>
      `;
    }

    if (state.stage === '03') {
      return `
        <div class="space-y-2.5">
          <div class="rounded-md border border-inverse bg-surface-inverse px-3.5 py-2.5 text-body-sm text-ink-inverse-secondary">
            <span class="font-mono text-mono-micro text-accent-on-dark uppercase mr-2">Assistant</span>
            ${state.typing ? 'Checking stock &amp; rules...' : scenario.reply}
          </div>
          ${renderActionCard(scenario)}
        </div>
      `;
    }

    if (state.stage === '04') {
      return `
        <div class="space-y-2.5">
          <div class="rounded-md border border-inverse bg-surface-inverse p-3.5">
            <div class="flex items-center justify-between gap-2 pb-2 border-b border-inverse">
              <span class="font-display font-semibold text-body-sm text-ink-inverse">7:00 PM Daily Profit Summary</span>
              <span class="font-mono text-mono-micro text-status-success-on-dark ds-tabular">ALL SYNCED</span>
            </div>
            <div class="mt-2.5 grid grid-cols-3 gap-2 font-mono text-mono-sm ds-tabular">
              <div>
                <div class="text-mono-micro text-ink-inverse-muted">Sales</div>
                <div class="text-ink-inverse">$14,600</div>
              </div>
              <div>
                <div class="text-mono-micro text-ink-inverse-muted">Net Profit</div>
                <div class="text-status-success-on-dark">$4,820</div>
              </div>
              <div>
                <div class="text-mono-micro text-ink-inverse-muted">Missed Msgs</div>
                <div class="text-ink-inverse">0</div>
              </div>
            </div>
          </div>
          ${renderActionCard(scenario)}
        </div>
      `;
    }

    // Default Stage 01: Incoming Customer / Staff Inbox + Assistant Reply + Live Action Card
    return `
      <div class="space-y-2.5">
        <div class="rounded-md border border-inverse bg-surface-inverse p-3 space-y-2">
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono text-mono-micro text-ink-inverse-muted">${scenario.sender}</span>
            <span class="font-mono text-mono-micro text-accent-on-dark">INBOX</span>
          </div>
          <div class="text-body-sm text-ink-inverse-secondary">${scenario.incoming}</div>
          <div class="pt-2 border-t border-inverse">
            <span class="font-mono text-mono-micro text-status-success-on-dark uppercase block mb-1">Vektor Assistant</span>
            ${replyHtml}
          </div>
        </div>
        ${renderActionCard(scenario)}
      </div>
    `;
  }

  function updatePlaygroundHeaderBadge() {
    if (!statusBadgeEl || !statusTextEl || !statusDotEl) return;
    playgroundEl.dataset.decisionState = state.decision;

    statusBadgeEl.classList.remove('text-status-success-on-dark', 'text-status-warning-on-dark', 'text-accent-on-dark');
    statusDotEl.classList.remove('bg-status-success-on-dark', 'bg-status-warning-on-dark', 'bg-accent-on-dark');
    beaconRingEl.classList.remove('bg-status-success-on-dark', 'bg-status-warning-on-dark');
    beaconCoreEl.classList.remove('bg-status-success-on-dark', 'bg-status-warning-on-dark');

    if (state.decision === 'approved') {
      statusBadgeEl.classList.add('text-status-success-on-dark');
      statusDotEl.classList.add('bg-status-success-on-dark');
      beaconRingEl.classList.add('bg-status-success-on-dark');
      beaconCoreEl.classList.add('bg-status-success-on-dark');
      statusTextEl.textContent = 'APPROVED · NOTIFIED';
      if (feedStatusEl) feedStatusEl.textContent = 'Customer updated';
    } else if (state.decision === 'declined') {
      statusBadgeEl.classList.add('text-status-warning-on-dark');
      statusDotEl.classList.add('bg-status-warning-on-dark');
      beaconRingEl.classList.add('bg-status-warning-on-dark');
      beaconCoreEl.classList.add('bg-status-warning-on-dark');
      statusTextEl.textContent = 'DECLINED · KEPT PLAN';
      if (feedStatusEl) feedStatusEl.textContent = 'Original kept';
    } else {
      statusBadgeEl.classList.add('text-status-success-on-dark');
      statusDotEl.classList.add('bg-status-success-on-dark');
      beaconRingEl.classList.add('bg-status-success-on-dark');
      beaconCoreEl.classList.add('bg-status-success-on-dark');
      statusTextEl.textContent = 'READY · NEEDS 1-TAP OK';
      if (feedStatusEl) feedStatusEl.textContent = 'Auto-synced';
    }
  }

  const RING_CIRC = 75.398;
  function setRingProgress(fraction) {
    if (!chapterRingEl) return;
    const clamped = Math.max(0.08, Math.min(1, fraction));
    chapterRingEl.setAttribute('stroke-dashoffset', (RING_CIRC * (1 - clamped)).toFixed(2));
    if (ringPctEl) ringPctEl.textContent = `${Math.round(clamped * 100)}%`;
  }

  function bindActionButtons() {
    if (!stageViewEl) return;
    Array.from(stageViewEl.querySelectorAll('[data-action-btn]')).forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.actionBtn;
        const scenario = PROMPTS[state.prompt];
        if (action === 'approve') {
          state.decision = 'approved';
          appendFeed('OK', scenario.approvedNote);
        } else {
          state.decision = 'declined';
          appendFeed('HOLD', scenario.declinedNote);
        }
        renderPlayground(false);
      });
    });
  }

  function renderPlayground(withMorph = false) {
    const stageDef = STAGES[state.stage];
    const scenario = PROMPTS[state.prompt];
    playgroundEl.dataset.activeStage = state.stage;

    const applyContent = () => {
      stageTitleEl.textContent = stageDef.title;
      stageSubtitleEl.textContent = stageDef.subtitle;
      chapterReadoutEl.textContent = `${stageDef.id} / 04 · ${stageDef.name}`;
      leftChapterCounterEl.textContent = `Step ${stageDef.id} / 04`;
      scenarioPillEl.textContent = scenario.orderLabel;
      stageViewEl.innerHTML = renderStageScene();
      bindActionButtons();

      kpiOrderEl.textContent = scenario.orderLabel;
      kpiRuleEl.textContent = scenario.ruleLabel;
      if (state.decision === 'approved') {
        kpiDecisionEl.textContent = 'Approved · Sent';
        kpiDecisionEl.className = 'mt-0.5 font-mono text-mono-sm text-status-success-on-dark ds-tabular';
      } else if (state.decision === 'declined') {
        kpiDecisionEl.textContent = 'Declined · Held';
        kpiDecisionEl.className = 'mt-0.5 font-mono text-mono-sm text-status-warning-on-dark ds-tabular';
      } else {
        kpiDecisionEl.textContent = 'Needs 1-Tap OK';
        kpiDecisionEl.className = 'mt-0.5 font-mono text-mono-sm text-accent-on-dark ds-tabular';
      }
      updatePlaygroundHeaderBadge();
    };

    applyContent();

    if (withMorph && !prefersReduced && hasGsap && stagePanelEl) {
      window.gsap.killTweensOf(stagePanelEl);
      window.gsap.fromTo(
        stagePanelEl,
        { clipPath: 'inset(0 0 100% 0)', y: 12, opacity: 0.72 },
        {
          clipPath: 'inset(0 0 0% 0)',
          y: 0,
          opacity: 1,
          duration: 0.34,
          ease: 'power3.out',
          clearProps: 'clipPath,transform,opacity',
        },
      );
    }

    if (prefersReduced || !hasScrollTrigger) {
      setRingProgress(Number(state.stage) * 0.25);
    }

    // Update Stage Tabs
    stageTabBtns.forEach((btn) => {
      const isSelected = btn.dataset.stageTab === state.stage;
      btn.setAttribute('aria-selected', String(isSelected));
      btn.classList.toggle('bg-accent-on-dark-tint', isSelected);
      btn.classList.toggle('border-inverse-strong', isSelected);
      btn.classList.toggle('text-ink-inverse', isSelected);
      btn.classList.toggle('bg-surface-inverse-raised', !isSelected);
      btn.classList.toggle('border-inverse', !isSelected);
      btn.classList.toggle('text-ink-inverse-secondary', !isSelected);
    });

    // Update Prompt Buttons
    promptBtns.forEach((btn) => {
      const active = btn.dataset.promptBtn === state.prompt;
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('bg-accent-on-dark-tint', active);
      btn.classList.toggle('border-inverse-strong', active);
      btn.classList.toggle('text-ink-inverse', active);
      btn.classList.toggle('bg-surface-inverse-raised', !active);
      btn.classList.toggle('border-inverse', !active);
      btn.classList.toggle('text-ink-inverse-secondary', !active);
    });

    // Update Left Step Pills
    stepPillBtns.forEach((btn) => {
      const isSelected = btn.dataset.stepPill === state.stage;
      if (isSelected) {
        btn.setAttribute('aria-current', 'step');
      } else {
        btn.removeAttribute('aria-current');
      }
      btn.classList.toggle('border-accent-primary', isSelected);
      btn.classList.toggle('bg-accent-soft', isSelected);
      btn.classList.toggle('text-accent-ink', isSelected);
      btn.classList.toggle('border-subtle', !isSelected);
      btn.classList.toggle('bg-surface-base', !isSelected);
      btn.classList.toggle('text-ink-secondary', !isSelected);
    });

    // Update Left Chapter Cards
    chapterCards.forEach((card) => {
      const id = card.dataset.chapter;
      const isActive = id === state.stage;
      card.classList.toggle('border-accent-primary', isActive);
      card.classList.toggle('border-subtle', !isActive);

      const badge = card.querySelector(`[data-chapter-badge="${id}"]`);
      if (badge) {
        badge.textContent = isActive ? 'Active' : 'Standby';
        badge.classList.toggle('bg-accent-soft', isActive);
        badge.classList.toggle('text-accent-ink', isActive);
        badge.classList.toggle('border-accent-border', isActive);
        badge.classList.toggle('bg-surface-subtle', !isActive);
        badge.classList.toggle('text-ink-muted-on-subtle', !isActive);
        badge.classList.toggle('border-subtle', !isActive);
      }
    });
  }

  function setStage(nextStage, { source = 'manual', scrollToChapter = false } = {}) {
    if (!STAGES[nextStage]) return;
    if (scrollToChapter) {
      const targetCard = document.getElementById(`chapter-${nextStage}`);
      if (targetCard) {
        state.scrollLockUntil = Date.now() + 800;
        scrollToTarget(targetCard, -96);
      }
    }
    if (state.stage === nextStage) return;
    state.stage = nextStage;
    renderPlayground(true);
    appendFeed('STEP', `Moved to ${STAGES[nextStage].title} (${source})`);
  }

  function selectPrompt(promptId) {
    if (!PROMPTS[promptId]) return;
    window.clearTimeout(state.typingTimer);
    state.prompt = promptId;
    state.decision = 'pending';

    if (prefersReduced) {
      state.typing = false;
      renderPlayground(true);
      appendFeed('MSG', `Loaded "${PROMPTS[promptId].promptText}" — ready for 1-tap decision`);
      return;
    }

    state.typing = true;
    renderPlayground(true);
    appendFeed('MSG', `Prompt: "${PROMPTS[promptId].promptText}"`);
    state.typingTimer = window.setTimeout(() => {
      state.typing = false;
      renderPlayground(false);
    }, 220);
  }

  // Event Listeners — Top Storyboard
  stageTabBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => setStage(btn.dataset.stageTab, { source: 'preview tab' }));
    btn.addEventListener('keydown', (e) => {
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % stageTabBtns.length;
      if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + stageTabBtns.length) % stageTabBtns.length;
      if (e.key === 'Home') nextIdx = 0;
      if (e.key === 'End') nextIdx = stageTabBtns.length - 1;
      if (nextIdx !== null) {
        e.preventDefault();
        stageTabBtns[nextIdx].focus();
        setStage(stageTabBtns[nextIdx].dataset.stageTab, { source: 'keyboard tab' });
      }
    });
  });

  promptBtns.forEach((btn) => {
    btn.addEventListener('click', () => selectPrompt(btn.dataset.promptBtn));
  });

  stepPillBtns.forEach((btn) => {
    btn.addEventListener('click', () => setStage(btn.dataset.stepPill, { source: 'step rail', scrollToChapter: true }));
  });

  activateChapterBtns.forEach((btn) => {
    btn.addEventListener('click', () => setStage(btn.dataset.activateChapter, { source: 'chapter card' }));
  });

  // Scroll-Driven Sticky Stage Morphing
  function syncStageToScroll() {
    if (Date.now() < state.scrollLockUntil) return;
    const viewportMid = window.innerHeight * 0.42;
    let closestId = null;
    let closestDist = Infinity;

    const splitBand = document.getElementById('split-playground');
    if (splitBand) {
      const bandRect = splitBand.getBoundingClientRect();
      if (bandRect.bottom < 120 || bandRect.top > window.innerHeight) return;
    }

    chapterCards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const cardMid = rect.top + rect.height / 2;
      const dist = Math.abs(cardMid - viewportMid);
      if (dist < closestDist) {
        closestDist = dist;
        closestId = card.dataset.chapter;
      }
    });

    if (closestId && closestId !== state.stage) {
      setStage(closestId, { source: 'scroll' });
    }
  }

  let scrollRafPending = false;
  window.addEventListener(
    'scroll',
    () => {
      if (scrollRafPending) return;
      scrollRafPending = true;
      window.requestAnimationFrame(() => {
        scrollRafPending = false;
        syncStageToScroll();
      });
    },
    { passive: true },
  );

  // ========================================================================
  // Bottom "For Your Tech Team" Oscilloscope & Spike Lab (#tech-team)
  // ========================================================================
  const scopeState = {
    width: 560,
    height: 136,
    dpr: 1,
    phase: 0,
    shockwave: 0,
    visible: true,
    rafId: null,
  };

  function computeTechMetrics() {
    const reg = REGIONS[state.region];
    const rtr = ROUTERS[state.router];
    const baseLat = Math.max(8, reg.baseLatency + rtr.latencyDelta);

    if (state.spike === 'burst') {
      state.latency = Math.round(baseLat * 2.6);
      state.rps = reg.baseRps * 10;
      state.drop = '0.02%';
    } else if (state.spike === 'absorbed') {
      state.latency = baseLat + 4;
      state.rps = Math.round(reg.baseRps * 9.8);
      state.drop = '0.00%';
    } else {
      state.latency = baseLat;
      state.rps = reg.baseRps;
      state.drop = '0.00%';
    }
  }

  function appendTechLog(level, message) {
    state.techLogs.push({ time: formatTime(), level, message });
    if (state.techLogs.length > 20) state.techLogs.shift();
    if (!techLogOutputEl) return;
    techLogOutputEl.innerHTML = state.techLogs
      .map((entry) => {
        const levelClass =
          entry.level === 'WARN'
            ? 'text-status-warning-on-dark'
            : entry.level === 'OK'
              ? 'text-status-success-on-dark'
              : 'text-accent-on-dark';
        return `
          <div class="flex items-start gap-2.5 leading-snug">
            <span class="text-ink-inverse-muted shrink-0">${entry.time}</span>
            <span class="${levelClass} shrink-0 w-10">${entry.level}</span>
            <span class="text-ink-inverse-secondary break-words">${entry.message}</span>
          </div>
        `;
      })
      .join('');
    techLogOutputEl.scrollTop = techLogOutputEl.scrollHeight;
  }

  function renderTechConsole() {
    computeTechMetrics();
    if (techConsoleEl) techConsoleEl.dataset.spikeState = state.spike;
    if (techKpiLatencyEl) techKpiLatencyEl.textContent = `${state.latency} ms`;
    if (techKpiRpsEl) techKpiRpsEl.textContent = `${state.rps.toLocaleString()} req/s`;
    if (techKpiDropEl) {
      techKpiDropEl.textContent = state.drop;
      techKpiDropEl.className = `mt-0.5 font-mono text-mono-kpi ds-tabular ${
        state.spike === 'burst' ? 'text-status-warning-on-dark' : 'text-status-success-on-dark'
      }`;
    }
    if (techLogPopEl) techLogPopEl.textContent = `POP: ${state.region} · ${ROUTERS[state.router].label}`;

    if (techStatusBadgeEl && techStatusDotEl && techStatusTextEl && techBeaconDotEl) {
      techStatusBadgeEl.classList.remove('text-status-success-on-dark', 'text-status-warning-on-dark');
      techStatusDotEl.classList.remove('bg-status-success-on-dark', 'bg-status-warning-on-dark');
      techBeaconDotEl.classList.remove('bg-status-success-on-dark', 'bg-status-warning-on-dark');

      if (state.spike === 'burst') {
        techStatusBadgeEl.classList.add('text-status-warning-on-dark');
        techStatusDotEl.classList.add('bg-status-warning-on-dark');
        techBeaconDotEl.classList.add('bg-status-warning-on-dark');
        techStatusTextEl.textContent = '10x BURST · BALANCING';
        if (spikeBtnLabelEl) spikeBtnLabelEl.textContent = 'Absorbing 10x Burst...';
      } else if (state.spike === 'absorbed') {
        techStatusBadgeEl.classList.add('text-status-success-on-dark');
        techStatusDotEl.classList.add('bg-status-success-on-dark');
        techBeaconDotEl.classList.add('bg-status-success-on-dark');
        techStatusTextEl.textContent = 'SPIKE ABSORBED · 99.98% OK';
        if (spikeBtnLabelEl) spikeBtnLabelEl.textContent = 'Reset Nominal';
      } else {
        techStatusBadgeEl.classList.add('text-status-success-on-dark');
        techStatusDotEl.classList.add('bg-status-success-on-dark');
        techBeaconDotEl.classList.add('bg-status-success-on-dark');
        techStatusTextEl.textContent = 'NOMINAL · 99.99% OK';
        if (spikeBtnLabelEl) spikeBtnLabelEl.textContent = 'Simulate 10x Spike';
      }
    }
  }

  function setRegion(nextRegion) {
    if (!REGIONS[nextRegion] || state.region === nextRegion) return;
    state.region = nextRegion;
    regionBtns.forEach((btn) => {
      const active = btn.dataset.regionBtn === nextRegion;
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('bg-accent-on-dark-tint', active);
      btn.classList.toggle('border-inverse-strong', active);
      btn.classList.toggle('text-ink-inverse', active);
      btn.classList.toggle('border-transparent', !active);
      btn.classList.toggle('text-ink-inverse-secondary', !active);
    });
    renderTechConsole();
    if (prefersReduced) drawScopeFrame(scopeState.phase);
    appendTechLog('INFO', `Switched POP to ${nextRegion} (${REGIONS[nextRegion].city}) · p99 ${state.latency}ms`);
  }

  function setRouter(nextRouter) {
    if (!ROUTERS[nextRouter] || state.router === nextRouter) return;
    state.router = nextRouter;
    routerBtns.forEach((btn) => {
      const active = btn.dataset.routerBtn === nextRouter;
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('bg-surface-inverse-active', active);
      btn.classList.toggle('border-inverse-strong', active);
      btn.classList.toggle('text-ink-inverse', active);
      btn.classList.toggle('border-transparent', !active);
      btn.classList.toggle('text-ink-inverse-secondary', !active);
    });
    renderTechConsole();
    if (prefersReduced) drawScopeFrame(scopeState.phase);
    appendTechLog('INFO', `Router set to ${ROUTERS[nextRouter].label} (${ROUTERS[nextRouter].modelName})`);
  }

  function triggerSpikeDrill() {
    window.clearTimeout(state.spikeTimer);
    if (state.spike === 'absorbed' || state.spike === 'burst') {
      state.spike = 'nominal';
      scopeState.shockwave = 0;
      renderTechConsole();
      if (prefersReduced) drawScopeFrame(scopeState.phase);
      appendTechLog('OK', `Spike drill reset · ${state.region} back to nominal (${state.rps.toLocaleString()} req/s)`);
      return;
    }

    state.spike = 'burst';
    scopeState.shockwave = 1.0;
    renderTechConsole();
    if (prefersReduced) drawScopeFrame(scopeState.phase);
    appendTechLog('WARN', `10x burst injected on ${state.region}: ${state.rps.toLocaleString()} req/s · engaging shedding`);

    state.spikeTimer = window.setTimeout(() => {
      state.spike = 'absorbed';
      renderTechConsole();
      if (prefersReduced) drawScopeFrame(scopeState.phase);
      appendTechLog('OK', `Anycast pool rebalanced across ${state.region} · 0.00% dropped · p99 ${state.latency}ms`);
    }, 950);
  }

  regionBtns.forEach((btn) => btn.addEventListener('click', () => setRegion(btn.dataset.regionBtn)));
  routerBtns.forEach((btn) => btn.addEventListener('click', () => setRouter(btn.dataset.routerBtn)));
  if (spikeBtnEl) spikeBtnEl.addEventListener('click', triggerSpikeDrill);

  function resizeScopeCanvas() {
    if (!scopeCanvasEl) return;
    const rect = scopeCanvasEl.getBoundingClientRect();
    const w = Math.max(240, Math.round(rect.width || scopeCanvasEl.parentElement?.clientWidth || 560));
    const h = Math.max(96, Math.round(rect.height || 136));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    scopeState.width = w;
    scopeState.height = h;
    scopeState.dpr = dpr;
    scopeCanvasEl.width = Math.round(w * dpr);
    scopeCanvasEl.height = Math.round(h * dpr);
  }

  function drawScopeFrame(phase) {
    if (!scopeCanvasEl) return;
    const ctx = scopeCanvasEl.getContext('2d');
    if (!ctx) return;

    const w = scopeState.width;
    const h = scopeState.height;
    ctx.setTransform(scopeState.dpr, 0, 0, scopeState.dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // Oscilloscope Grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    for (let c = 1; c < 8; c += 1) {
      const x = Math.round((w / 8) * c) + 0.5;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let r = 1; r < 4; r += 1) {
      const y = Math.round((h / 4) * r) + 0.5;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const regionFreq = state.region === 'tok-02' ? 1.32 : state.region === 'fra-01' ? 0.82 : 1.0;
    const multiHarmonic = state.router === 'multi-model' ? 0.44 : 0.14;
    const shock = scopeState.shockwave;

    // 24-bar FFT Spectrum
    const barCount = 24;
    const barSlot = w / barCount;
    const barWidth = Math.max(2, Math.floor(barSlot * 0.45));
    for (let b = 0; b < barCount; b += 1) {
      const norm = b / barCount;
      const spectral =
        0.24 +
        0.48 * Math.abs(Math.sin(phase * 1.4 + b * 0.55 * regionFreq)) +
        0.26 * Math.abs(Math.cos(phase * 0.9 - b * 0.32));
      const spikeBoost = shock * (0.45 + 0.55 * Math.abs(Math.sin(phase * 4.5 + b * 0.7)));
      const barH = Math.min(h * 0.72, Math.max(6, (spectral + spikeBoost) * h * 0.36));
      const bx = Math.round(b * barSlot + (barSlot - barWidth) * 0.5);
      const by = h - barH;
      ctx.fillStyle =
        shock > 0.25 && norm > 0.3
          ? `rgba(255, 76, 0, ${(0.3 + shock * 0.42).toFixed(2)})`
          : 'rgba(96, 165, 250, 0.22)';
      ctx.fillRect(bx, by, barWidth, barH);
    }

    const channels = [
      { color: shock > 0.25 ? '#FF8A5B' : '#60A5FA', amp: 16 + shock * 22, freq: 0.032 * regionFreq, speed: 1.0, offsetY: h * 0.38, shift: 0 },
      { color: '#4ADE80', amp: 13 + shock * 12, freq: 0.025 * regionFreq, speed: 1.35, offsetY: h * 0.5, shift: 1.8 },
      { color: shock > 0.35 ? '#FF4C00' : '#FBBF24', amp: 10 + shock * 18, freq: 0.044 * regionFreq, speed: 0.85, offsetY: h * 0.64, shift: 3.4 },
    ];

    channels.forEach((ch) => {
      ctx.strokeStyle = ch.color;
      ctx.lineWidth = 1.75;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 3) {
        const baseWave = Math.sin(x * ch.freq + phase * ch.speed + ch.shift);
        const harmonic = Math.sin(x * ch.freq * 2.3 - phase * 1.4) * multiHarmonic;
        const burstRipple = shock * Math.sin(x * 0.14 - phase * 5.2) * 0.65;
        const y = Math.max(6, Math.min(h - 6, ch.offsetY + (baseWave + harmonic + burstRipple) * ch.amp));
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });
  }

  function startScopeLoop() {
    if (!scopeCanvasEl) return;
    resizeScopeCanvas();
    drawScopeFrame(scopeState.phase);
    if (prefersReduced) return;

    const tick = () => {
      if (scopeState.visible) {
        scopeState.phase += state.spike === 'burst' ? 0.11 : 0.045;
        if (state.spike === 'burst') {
          scopeState.shockwave = Math.max(scopeState.shockwave, 0.85);
        } else if (scopeState.shockwave > 0.005) {
          scopeState.shockwave *= 0.962;
        } else {
          scopeState.shockwave = 0;
        }
        drawScopeFrame(scopeState.phase);
      }
      scopeState.rafId = window.requestAnimationFrame(tick);
    };
    scopeState.rafId = window.requestAnimationFrame(tick);
  }

  if (scopeCanvasEl) {
    if (typeof window.ResizeObserver === 'function') {
      const ro = new window.ResizeObserver(() => {
        resizeScopeCanvas();
        drawScopeFrame(scopeState.phase);
      });
      ro.observe(scopeCanvasEl);
    }
    if (typeof window.IntersectionObserver === 'function') {
      const io = new window.IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            scopeState.visible = entry.isIntersecting;
            if (entry.isIntersecting) {
              resizeScopeCanvas();
              drawScopeFrame(scopeState.phase);
            }
          });
        },
        { threshold: 0.01 },
      );
      io.observe(scopeCanvasEl);
    }
    startScopeLoop();
  }

  // Mobile Drawer
  const mobileToggleEl = document.getElementById('mobile-menu-toggle');
  const mobileDrawerEl = document.getElementById('mobile-drawer');
  const mobileScrimEl = document.getElementById('mobile-drawer-scrim');
  const mobileCloseEl = document.getElementById('mobile-drawer-close');
  const drawerLinks = Array.from(document.querySelectorAll('[data-drawer-link]'));

  function openMobileDrawer() {
    if (!mobileDrawerEl || !mobileToggleEl) return;
    mobileDrawerEl.classList.remove('hidden');
    mobileToggleEl.setAttribute('aria-expanded', 'true');
    if (mobileCloseEl) mobileCloseEl.focus();
  }

  function closeMobileDrawer({ restoreFocus = true } = {}) {
    if (!mobileDrawerEl || !mobileToggleEl) return;
    if (mobileDrawerEl.classList.contains('hidden')) return;
    mobileDrawerEl.classList.add('hidden');
    mobileToggleEl.setAttribute('aria-expanded', 'false');
    if (restoreFocus) mobileToggleEl.focus();
  }

  if (mobileToggleEl) mobileToggleEl.addEventListener('click', openMobileDrawer);
  if (mobileCloseEl) mobileCloseEl.addEventListener('click', () => closeMobileDrawer({ restoreFocus: true }));
  if (mobileScrimEl) mobileScrimEl.addEventListener('click', () => closeMobileDrawer({ restoreFocus: true }));
  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const jumpChapter = link.dataset.jumpChapter;
      closeMobileDrawer({ restoreFocus: false });
      if (jumpChapter) setStage(jumpChapter, { source: 'drawer jump' });
    });
  });

  // Command Palette Modal (Ctrl+K / / + Escape focus restoration)
  const paletteModalEl = document.getElementById('cmd-palette-modal');
  const paletteScrimEl = document.getElementById('cmd-palette-scrim');
  const paletteCloseEl = document.getElementById('cmd-palette-close');
  const paletteInputEl = document.getElementById('cmd-palette-input');
  const paletteListEl = document.getElementById('cmd-palette-list');
  const paletteOpenBtns = Array.from(document.querySelectorAll('[data-open-palette]'));

  let lastFocusedBeforePalette = null;
  let paletteActiveIndex = 0;

  const COMMANDS = [
    {
      id: 'chat-delivery',
      label: 'Try Chat Demo: Move delivery to 3 PM',
      hint: 'Chat Demo',
      run: () => {
        scrollToTarget(document.getElementById('split-playground'), -64);
        selectPrompt('delivery');
      },
    },
    {
      id: 'chat-discount',
      label: 'Try Chat Demo: Staff requests $180 discount',
      hint: 'Chat Demo',
      run: () => {
        scrollToTarget(document.getElementById('split-playground'), -64);
        selectPrompt('discount');
      },
    },
    {
      id: 'chat-summary',
      label: "Try Chat Demo: Today's profit summary",
      hint: 'Chat Demo',
      run: () => {
        scrollToTarget(document.getElementById('split-playground'), -64);
        selectPrompt('summary');
      },
    },
    {
      id: 'ch-01',
      label: 'Step 01 · A customer messages late',
      hint: 'Chapter 01',
      run: () => setStage('01', { source: 'command palette', scrollToChapter: true }),
    },
    {
      id: 'ch-02',
      label: 'Step 02 · The system checks stock & rules',
      hint: 'Chapter 02',
      run: () => setStage('02', { source: 'command palette', scrollToChapter: true }),
    },
    {
      id: 'ch-03',
      label: 'Step 03 · You approve in one tap',
      hint: 'Chapter 03',
      run: () => setStage('03', { source: 'command palette', scrollToChapter: true }),
    },
    {
      id: 'ch-04',
      label: 'Step 04 · Daily summary lands at 7 PM',
      hint: 'Chapter 04',
      run: () => setStage('04', { source: 'command palette', scrollToChapter: true }),
    },
    {
      id: 'go-tech',
      label: 'Jump to Tech Specs & Oscilloscope Lab',
      hint: '#tech-team',
      run: () => scrollToTarget(document.getElementById('tech-team'), -64),
    },
    {
      id: 'go-pricing',
      label: 'Compare Plans & Pricing',
      hint: '#pricing',
      run: () => scrollToTarget(document.getElementById('pricing'), -64),
    },
    {
      id: 'go-consult',
      label: 'Book a Walkthrough',
      hint: '#consult',
      run: () => {
        scrollToTarget(document.getElementById('consult'), -64);
        window.setTimeout(() => document.getElementById('field-email')?.focus(), 250);
      },
    },
  ];

  function getFilteredCommands() {
    const query = (paletteInputEl?.value || '').trim().toLowerCase();
    if (!query) return COMMANDS;
    return COMMANDS.filter(
      (cmd) => cmd.label.toLowerCase().includes(query) || cmd.hint.toLowerCase().includes(query),
    );
  }

  function renderPaletteList() {
    if (!paletteListEl) return;
    const items = getFilteredCommands();
    if (items.length === 0) {
      paletteListEl.innerHTML = `
        <div class="px-4 py-6 text-center text-body-sm text-ink-muted">
          No matching command. Try "chat", "delivery", "tech", or "plans".
        </div>
      `;
      return;
    }

    if (paletteActiveIndex >= items.length) paletteActiveIndex = 0;

    paletteListEl.innerHTML = items
      .map((cmd, idx) => {
        const active = idx === paletteActiveIndex;
        return `
          <button
            type="button"
            role="option"
            aria-selected="${active}"
            data-cmd-id="${cmd.id}"
            class="w-full min-h-tap-min px-4 py-2.5 flex items-center justify-between gap-3 text-left transition-colors ${
              active ? 'bg-accent-soft text-accent-ink' : 'bg-surface-base hover:bg-surface-subtle text-ink-primary'
            }"
          >
            <span class="text-body-sm font-medium">${cmd.label}</span>
            <span class="font-mono text-mono-micro text-ink-muted-on-subtle shrink-0 ds-tabular">${cmd.hint}</span>
          </button>
        `;
      })
      .join('');

    Array.from(paletteListEl.querySelectorAll('[data-cmd-id]')).forEach((btn) => {
      btn.addEventListener('click', () => {
        const match = COMMANDS.find((c) => c.id === btn.dataset.cmdId);
        closePalette({ restoreFocus: false });
        if (match) match.run();
      });
    });
  }

  function openPalette() {
    if (!paletteModalEl) return;
    closeMobileDrawer({ restoreFocus: false });
    lastFocusedBeforePalette = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    paletteModalEl.classList.remove('hidden');
    if (paletteInputEl) {
      paletteInputEl.value = '';
      paletteActiveIndex = 0;
      renderPaletteList();
      paletteInputEl.focus();
    }
  }

  function closePalette({ restoreFocus = true } = {}) {
    if (!paletteModalEl || paletteModalEl.classList.contains('hidden')) return;
    paletteModalEl.classList.add('hidden');
    if (restoreFocus && lastFocusedBeforePalette && typeof lastFocusedBeforePalette.focus === 'function') {
      lastFocusedBeforePalette.focus();
    }
  }

  paletteOpenBtns.forEach((btn) => btn.addEventListener('click', openPalette));
  if (paletteCloseEl) paletteCloseEl.addEventListener('click', () => closePalette({ restoreFocus: true }));
  if (paletteScrimEl) paletteScrimEl.addEventListener('click', () => closePalette({ restoreFocus: true }));

  if (paletteInputEl) {
    paletteInputEl.addEventListener('input', () => {
      paletteActiveIndex = 0;
      renderPaletteList();
    });
    paletteInputEl.addEventListener('keydown', (e) => {
      const items = getFilteredCommands();
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (items.length > 0) {
          paletteActiveIndex = (paletteActiveIndex + 1) % items.length;
          renderPaletteList();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (items.length > 0) {
          paletteActiveIndex = (paletteActiveIndex - 1 + items.length) % items.length;
          renderPaletteList();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const selected = items[paletteActiveIndex];
        if (selected) {
          closePalette({ restoreFocus: false });
          selected.run();
        }
      }
    });
  }

  // Global Keyboard Shortcuts (Ctrl+K, /, Escape)
  document.addEventListener('keydown', (e) => {
    const isPaletteOpen = paletteModalEl && !paletteModalEl.classList.contains('hidden');
    const isDrawerOpen = mobileDrawerEl && !mobileDrawerEl.classList.contains('hidden');

    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (isPaletteOpen) closePalette({ restoreFocus: true });
      else openPalette();
      return;
    }

    if (e.key === '/' && !isPaletteOpen) {
      const tag = document.activeElement?.tagName;
      const isEditable =
        tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.isContentEditable;
      if (!isEditable) {
        e.preventDefault();
        openPalette();
        return;
      }
    }

    if (e.key === 'Escape') {
      if (isPaletteOpen) {
        e.preventDefault();
        closePalette({ restoreFocus: true });
      } else if (isDrawerOpen) {
        e.preventDefault();
        closeMobileDrawer({ restoreFocus: true });
      }
    }
  });

  // SaaS Billing Toggle & Plan Selection
  const billingBtns = Array.from(document.querySelectorAll('[data-billing-btn]'));
  const planPriceEls = {
    sandbox: document.querySelector('[data-plan-price="sandbox"]'),
    pro: document.querySelector('[data-plan-price="pro"]'),
    scale: document.querySelector('[data-plan-price="scale"]'),
  };
  const selectPlanBtns = Array.from(document.querySelectorAll('[data-select-plan]'));
  const consultSelectedPlanEl = document.getElementById('consult-selected-plan');
  const trackSelectEl = document.getElementById('field-track');

  function setBilling(mode) {
    state.billing = mode;
    billingBtns.forEach((btn) => {
      const active = btn.dataset.billingBtn === mode;
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('bg-ink-primary', active);
      btn.classList.toggle('text-ink-inverse', active);
      btn.classList.toggle('text-ink-secondary', !active);
    });
    if (planPriceEls.sandbox) planPriceEls.sandbox.textContent = '$0';
    if (planPriceEls.pro) planPriceEls.pro.textContent = mode === 'annual' ? '$127' : '$149';
    if (planPriceEls.scale) planPriceEls.scale.textContent = mode === 'annual' ? '$502' : '$590';
  }

  billingBtns.forEach((btn) => btn.addEventListener('click', () => setBilling(btn.dataset.billingBtn)));

  selectPlanBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const planName = btn.dataset.selectPlan;
      const trackName = btn.dataset.selectTrack;
      state.selectedPlan = planName;
      if (consultSelectedPlanEl) consultSelectedPlanEl.textContent = planName;
      if (trackSelectEl && trackName) trackSelectEl.value = trackName;
      scrollToTarget(document.getElementById('consult'), -64);
      window.setTimeout(() => document.getElementById('field-email')?.focus(), 300);
    });
  });

  // 4-Field Walkthrough Form Validation & Submission
  const consultFormEl = document.getElementById('pod-consult-form');
  const consultSuccessEl = document.getElementById('consult-success');
  const consultSummaryEl = document.getElementById('consult-summary');
  const consultRefIdEl = document.getElementById('consult-ref-id');
  const consultResetBtn = document.getElementById('consult-reset-btn');

  const fieldEmail = document.getElementById('field-email');
  const fieldOrg = document.getElementById('field-org');
  const fieldBrief = document.getElementById('field-brief');
  const errorEmail = document.getElementById('error-email');
  const errorOrg = document.getElementById('error-org');
  const errorBrief = document.getElementById('error-brief');

  function setFieldError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) return;
    if (message) {
      inputEl.classList.add('vf-input-invalid');
      inputEl.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
      errorEl.classList.remove('hidden');
    } else {
      inputEl.classList.remove('vf-input-invalid');
      inputEl.removeAttribute('aria-invalid');
      errorEl.textContent = '';
      errorEl.classList.add('hidden');
    }
  }

  if (consultFormEl) {
    consultFormEl.addEventListener('submit', (e) => {
      e.preventDefault();
      let hasError = false;
      const emailVal = (fieldEmail?.value || '').trim();
      const orgVal = (fieldOrg?.value || '').trim();
      const briefVal = (fieldBrief?.value || '').trim();
      const trackVal = trackSelectEl?.value || 'Late Customer Messages';

      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setFieldError(fieldEmail, errorEmail, 'Enter a valid work email address (e.g. alex@company.dev).');
        hasError = true;
      } else {
        setFieldError(fieldEmail, errorEmail, '');
      }

      if (orgVal.length < 2) {
        setFieldError(fieldOrg, errorOrg, 'Enter your name and business so we can match the right specialist.');
        hasError = true;
      } else {
        setFieldError(fieldOrg, errorOrg, '');
      }

      if (briefVal.length < 10) {
        setFieldError(fieldBrief, errorBrief, 'Tell us what manual routine you want to simplify (at least 10 characters).');
        hasError = true;
      } else {
        setFieldError(fieldBrief, errorBrief, '');
      }

      if (hasError) return;

      const refNum = 4000 + Math.floor(Math.random() * 5000);
      if (consultRefIdEl) consultRefIdEl.textContent = `REF: VF-POD-${refNum}`;
      if (consultSummaryEl) {
        consultSummaryEl.textContent = `Queued for ${orgVal} (${emailVal}) · Focus: ${trackVal} · Plan: ${state.selectedPlan}.`;
      }
      consultFormEl.classList.add('hidden');
      consultSuccessEl?.classList.remove('hidden');
    });
  }

  if (consultResetBtn) {
    consultResetBtn.addEventListener('click', () => {
      consultFormEl?.reset();
      consultSuccessEl?.classList.add('hidden');
      consultFormEl?.classList.remove('hidden');
      fieldEmail?.focus();
    });
  }

  // Route anchor links via Lenis / scrollToTarget
  Array.from(document.querySelectorAll('a[href^="#"]')).forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      scrollToTarget(target, -64);
    });
  });

  // GSAP ScrollTrigger SVG Chapter Progress Ring (0 -> 100% across Chapters 01-04)
  if (!prefersReduced && hasGsap && hasScrollTrigger && chapterRingEl) {
    window.ScrollTrigger.create({
      trigger: '#chapter-01',
      endTrigger: '#chapter-04',
      start: 'top 60%',
      end: 'bottom 45%',
      scrub: true,
      onUpdate(self) {
        setRingProgress(self.progress);
      },
    });
  }

  // Initialize Both Top Storyboard & Bottom Tech Team Console
  renderPlayground(false);
  appendFeed('MSG', 'Elena R. asked to move Order #1042 to 3:00 PM.');
  appendFeed('OK', 'Stock & Route B checked — ready for 1-tap approval.');

  renderTechConsole();
  appendTechLog('INFO', 'Runtime initialized on sgp-01 · Deterministic AST Guard active');
  appendTechLog('OK', '3-channel oscilloscope & 24-bar FFT active · click Simulate 10x Spike');
})();
