/**
 * Aether Studio â€” Shadow DOM UI, Glassmorphism Mixer, Live Media-to-ASCII & HUD Runtime
 * Copyright 2026 nomskii | SPDX-License-Identifier: Apache-2.0
 */

if (typeof window !== 'undefined' && window.self === window.top && !window.__aetherStudioInstalled) {
  window.__aetherStudioInstalled = true;

  const PREF_KEY = 'aetherStudioPreferences.v1';
  const engine = createAetherEngine({ THEMES, GLYPH_SETS, DENSITIES });
  const ipcBridge = typeof electron_1 !== 'undefined' && electron_1?.ipcRenderer
    ? {
        get: () => electron_1.ipcRenderer.invoke('aether-studio:get'),
        save: val => electron_1.ipcRenderer.invoke('aether-studio:save', { [PREF_KEY]: val })
      }
    : null;
  const nativeWin = typeof electronNativeAPI !== 'undefined' ? electronNativeAPI : window.electronNative;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/i.test((navigator.platform || '') + ' ' + (navigator.userAgent || ''));

  const DEFAULT_PREFS = {
    theme: 'tesseract-4d',
    intensity: 95,
    speed: 1.0,
    blur: 14,
    chromeAlpha: 34,
    customAccent: '',
    paused: Boolean(reducedMotion.matches),
    recolor: true,
    reactive: true,
    cursorPhysics: true,
    scanlines: false,
    fps60: true,
    glyphs: 'ascii',
    customText: 'NOMSKII',
    density: 'fine',
    quota: true,
    autoCycleMinutes: 0,
    dayNight: false,
    lang: 'en',
    favorites: ['tesseract-4d', 'torus-knot', 'dna-helix', 'joy-pulsar', 'penrose-quasicrystal', 'kintsugi-porcelain', 'nomskii-signature']
  };

  function validatePrefs(p) {
    if (!p || typeof p !== 'object') return { ...DEFAULT_PREFS };
    const validTheme = p.theme === 'off' || THEMES.some(t => t.id === p.theme) ? p.theme : DEFAULT_PREFS.theme;
    const allowedGlyphs = ['ascii', 'braille', 'blocks', 'katakana', 'binary', 'hex', 'math', 'minimal', 'custom'];
    return {
      theme: validTheme,
      intensity: Number.isFinite(p.intensity) ? Math.min(100, Math.max(10, Math.round(p.intensity))) : 95,
      speed: Number.isFinite(p.speed) ? Math.min(2.5, Math.max(0.25, Number(p.speed))) : 1.0,
      blur: Number.isFinite(p.blur) ? Math.min(36, Math.max(0, Math.round(p.blur))) : 12,
      chromeAlpha: Number.isFinite(p.chromeAlpha) ? Math.min(90, Math.max(10, Math.round(p.chromeAlpha))) : 32,
      customAccent: typeof p.customAccent === 'string' && /^#[0-9a-fA-F]{6}$/.test(p.customAccent) ? p.customAccent : '',
      paused: typeof p.paused === 'boolean' ? p.paused : Boolean(reducedMotion.matches),
      recolor: p.recolor !== false,
      reactive: p.reactive !== false,
      cursorPhysics: Boolean(p.cursorPhysics),
      scanlines: Boolean(p.scanlines),
      fps60: p.fps60 !== false,
      glyphs: allowedGlyphs.includes(p.glyphs) ? p.glyphs : 'ascii',
      customText: typeof p.customText === 'string' && p.customText.trim() ? p.customText.slice(0, 16) : 'NOMSKII',
      density: p.density in DENSITIES ? p.density : 'balanced',
      quota: p.quota !== false,
      autoCycleMinutes: Number.isFinite(p.autoCycleMinutes) ? Math.max(0, Math.min(120, Math.round(p.autoCycleMinutes))) : 0,
      dayNight: Boolean(p.dayNight),
      lang: p.lang === 'id' ? 'id' : 'en',
      favorites: Array.isArray(p.favorites) ? p.favorites.filter(id => THEMES.some(t => t.id === id)) : [...DEFAULT_PREFS.favorites]
    };
  }

  let prefs = { ...DEFAULT_PREFS };
  let alive = true, suspended = false, drawerOpen = false, activeTab = 'themes';
  let filterCat = 'all', filterTone = 'all';
  let shell = null, sheet = null, canvas = null, ctx = null, host = null, shadow = null, appStyle = null;
  let mutObserver = null, resObserver = null, triggerAnchor = null;
  let sceneW = 0, sceneH = 0, topBarH = 38, calmRects = [];
  let rafId = 0, resizeRaf = 0, previewRaf = 0, layoutTimer = 0, cycleTimer = 0;
  let lastTick = 0, simTime = 0, lastPreviewStep = -1;
  let activeAgents = 0, energy = 0, shockwave = 0, unhookIpc = null;
  let pointerState = { x: 0, y: 0, active: false, hideTimer: 0 };
  let customMedia = { active: false, type: '', videoEl: null, frame: null, contrast: 1.2, version: 0 };
  let originalChrome = null, capturedChrome = false, needsModeSync = false;
  let saveChain = Promise.resolve();
  const cleanups = [], trackedModeNodes = new Map();

  const tr = key => (I18N[prefs.lang] || I18N.en)[key] || I18N.en[key] || key;
  const activeTheme = () => {
    const base = THEMES.find(t => t.id === prefs.theme) || THEMES[0];
    return prefs.customAccent ? { ...base, accent: prefs.customAccent } : base;
  };

  function el(tag, attrs = {}, text = '') {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
    if (text) node.textContent = text;
    return node;
  }

  function on(target, event, handler, opts) {
    target.addEventListener(event, handler, opts);
    cleanups.push(() => target.removeEventListener(event, handler, opts));
  }

  // ==================== AGENT REACTIVITY HOOK ====================
  function installAgentHook() {
    const ipc = typeof electron_1 !== 'undefined' ? electron_1?.ipcRenderer : null;
    if (!ipc || typeof ipc.invoke !== 'function') return;
    const origInvoke = ipc.invoke;
    const wrapped = function (channel, ...args) {
      if (alive && !suspended && channel === 'agent:update-active-count') {
        try { handleAgentCount(Number(args[0])); } catch {}
      }
      return origInvoke.call(this, channel, ...args);
    };
    try { ipc.invoke = wrapped; } catch { return; }
    if (ipc.invoke === wrapped) {
      unhookIpc = () => { if (ipc.invoke === wrapped) ipc.invoke = origInvoke; };
    }
  }

  function handleAgentCount(count) {
    if (!Number.isFinite(count) || count < 0) return;
    const prev = activeAgents;
    activeAgents = count;
    if (count < prev && prefs.reactive && !prefs.paused && prefs.theme !== 'off') {
      shockwave = 1;
    }
    if (count < prev) {
      clearTimeout(quotaRetryTimer);
      quotaRetryTimer = setTimeout(() => { quotaRetryTimer = 0; refreshQuota(); }, 2800);
    }
    scheduleAnimation();
  }
  installAgentHook();

  // ==================== SMART QUOTA & FOCUS TIMER ====================
  let quotaGroupsData = [], quotaHistory = [], quotaPlan = '', quotaUpdatedAt = 0;
  let quotaOffline = false, quotaBusy = false, quotaSeq = 0, quotaAbort = null;
  let quotaPollTimer = 0, quotaRetryTimer = 0, csrfCached = '';

  const focusTimer = createFocusTimer({
    onTick(sec) {
      if (!shadow) return;
      const pill = shadow.querySelector('.focus-pill');
      if (!pill) return;
      if (sec <= 0) {
        pill.hidden = true;
      } else {
        pill.hidden = false;
        const mm = String(Math.floor(sec / 60)).padStart(2, '0');
        const ss = String(sec % 60).padStart(2, '0');
        pill.textContent = `â—Ž ${mm}:${ss}`;
      }
      positionTopControls();
    },
    onComplete() {
      if (prefs.theme !== 'off' && !prefs.paused) {
        shockwave = 1;
        scheduleAnimation();
      }
    }
  });

  function abortQuotaRequests() {
    quotaSeq++;
    clearTimeout(quotaRetryTimer);
    quotaRetryTimer = 0;
    quotaAbort?.abort();
    quotaAbort = null;
    quotaBusy = false;
  }

  async function resolveCsrfToken(forceRefresh, signal) {
    const prev = forceRefresh ? csrfCached : '';
    const sanitize = v => { const s = String(v || '').trim(); return s && s !== '[REDACTED]' ? s : ''; };
    const extract = s => sanitize(String(s || '').match(/"?csrfToken"?\s*:\s*"([^"]+)"/)?.[1]);
    const readLocal = skip => {
      const candidates = [];
      try { candidates.push(sanitize(localStorage.getItem('agy_session_csrf_token'))); } catch {}
      if (typeof document.cookie === 'string') {
        const hit = document.cookie.split('; ').find(c => c.startsWith('csrfToken='));
        if (hit) candidates.push(sanitize(hit.slice(10)));
      }
      return candidates.find(t => t && t !== skip) || '';
    };
    if (forceRefresh) csrfCached = '';
    if (!csrfCached && !forceRefresh) {
      csrfCached = readLocal('') || [...(document.scripts || [])].map(s => extract(s.textContent)).find(Boolean) || '';
    }
    if (!csrfCached) {
      const res = await fetch('/', { cache: 'no-store', signal });
      if (res.ok) csrfCached = extract(await res.text());
      else if (!forceRefresh) throw new Error('csrf fetch failed');
    }
    if (!csrfCached && forceRefresh) csrfCached = readLocal(prev);
    if (!csrfCached) throw new Error('csrf unavailable');
    return csrfCached;
  }

  async function refreshQuota() {
    if (!alive || suspended || !prefs.quota || document.hidden || !/^https:\/\/127\.0\.0\.1:\d+$/.test(location.origin)) return;
    const seq = ++quotaSeq;
    quotaAbort?.abort();
    const ctrl = new AbortController();
    quotaAbort = ctrl;
    quotaBusy = true;
    const timeoutId = setTimeout(() => ctrl.abort(), 8000);

    try {
      const invokeOnce = async force => {
        const tok = await resolveCsrfToken(force, ctrl.signal);
        const headers = { 'Content-Type': 'application/json', 'Connect-Protocol-Version': '1', 'x-codeium-csrf-token': tok };
        let authFailed = false;
        const callRpc = name => fetch(`/exa.language_server_pb.LanguageServerService/${name}`, {
          method: 'POST', cache: 'no-store', signal: ctrl.signal, headers, body: '{}'
        }).then(r => {
          if (r.status === 401 || r.status === 403) { csrfCached = ''; authFailed = true; }
          return r.ok ? r.json() : null;
        }, () => null);
        const [summary, user] = await Promise.all([callRpc('RetrieveUserQuotaSummary'), callRpc('GetUserStatus')]);
        return { summary, user, authFailed };
      };

      let res = await invokeOnce(false);
      if (res.authFailed && seq === quotaSeq && alive) res = await invokeOnce(true);
      if (seq !== quotaSeq || !alive) return;

      const userStatus = res.user?.userStatus;
      const parsedSummary = parseQuotaSummary(res.summary?.response?.groups);
      const rawConfigs = userStatus?.cascadeModelConfigData?.clientModelConfigs;
      if ((!res.summary && !userStatus) || (!parsedSummary.length && !Array.isArray(rawConfigs))) {
        throw new Error('empty quota');
      }
      quotaGroupsData = parsedSummary.length ? parsedSummary : parseFallbackQuotaGroups(rawConfigs);
      quotaPlan = String(userStatus?.userTier?.name || userStatus?.planStatus?.planInfo?.planName || quotaPlan);
      quotaUpdatedAt = Date.now();
      quotaOffline = false;

      const tightest = quotaGroupsData.reduce((a, g) => (!a || g.left < a.left ? g : a), null);
      if (tightest) {
        quotaHistory.push({ ts: quotaUpdatedAt, left: tightest.left });
        if (quotaHistory.length > 30) quotaHistory.shift();
      }
    } catch {
      if (seq !== quotaSeq || !alive) return;
      quotaOffline = true;
    } finally {
      clearTimeout(timeoutId);
      if (seq === quotaSeq) {
        quotaBusy = false;
        if (quotaAbort === ctrl) quotaAbort = null;
        if (alive) renderQuotaHud();
      }
    }
  }

  function renderQuotaHud() {
    if (!shadow) return;
    const chip = shadow.querySelector('.quota-chip');
    const pop = shadow.querySelector('.quota-pop');
    const low = quotaGroupsData.reduce((a, g) => (!a || g.left < a.left ? g : a), null);
    chip.hidden = !prefs.quota || (!low && !quotaOffline);
    if (chip.hidden) {
      pop.hidden = true;
      return;
    }

    const healthOf = f => (f < 0.2 ? 'low' : f < 0.5 ? 'warn' : 'ok');
    if (low) {
      const pts = buildSparklinePoints(quotaHistory, 38, 12);
      chip.innerHTML = '';
      for (const g of quotaGroupsData.slice(0, 3)) {
        const item = el('span', { class: 'q-item', 'data-health': healthOf(g.left) });
        const shortName = g.name.replace(/\s+models?$/i, '').replace(/\s+and\s+/i, '/');
        item.append(el('span', { class: 'q-dot' }), el('span', { class: 'q-lbl' }, shortName), el('span', {}, `${Math.round(g.left * 100)}%`));
        chip.append(item);
      }
      const svgNS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS ? document.createElementNS(svgNS, 'svg') : null;
      if (svg) {
        svg.setAttribute('viewBox', '0 0 38 12');
        svg.setAttribute('width', '38');
        svg.setAttribute('height', '12');
        svg.setAttribute('class', 'q-spark');
        const poly = document.createElementNS(svgNS, 'polyline');
        poly.setAttribute('fill', 'none');
        poly.setAttribute('stroke', 'currentColor');
        poly.setAttribute('stroke-width', '1.4');
        poly.setAttribute('points', pts);
        svg.append(poly);
        chip.append(svg);
      }
      chip.toggleAttribute('data-stale', quotaOffline);
    } else {
      chip.replaceChildren(el('span', {}, tr('quotaOffline')));
      chip.setAttribute('data-stale', '');
    }

    const head = el('div', { class: 'q-head' });
    const refBtn = el('button', { class: 'mini-btn q-refresh', type: 'button', title: 'Refresh' }, quotaBusy ? 'â€¦' : 'â†»');
    refBtn.onclick = refreshQuota;
    head.append(el('strong', {}, tr('quotaHeader')), el('span', { class: 'muted' }, quotaPlan), el('span', { class: 'spacer' }), refBtn);

    const bodyNodes = [head];
    if (low) {
      const burn = computeBurnRate(quotaHistory, low.left, low.reset);
      if (burn.pctPerHour > 0) {
        const burnNote = el(
          'div',
          { class: 'q-burn', 'data-warn': String(burn.exhaustsBeforeReset) },
          `Burn: ~${burn.pctPerHour}%/hr Â· ${burn.exhaustsBeforeReset ? tr('burnWarn') : tr('burnSafe')}`
        );
        bodyNodes.push(burnNote);
      }
    }
    for (const g of quotaGroupsData) {
      bodyNodes.push(el('div', { class: 'q-group' }, g.name));
      for (const b of g.buckets) {
        const row = el('div', { class: 'q-row' });
        const bar = el('span', { class: 'q-bar' });
        const fill = el('span', { class: 'q-fill', 'data-health': healthOf(b.left) });
        fill.style.setProperty('--p', `${Math.round(b.left * 100)}%`);
        bar.append(fill);
        row.append(el('span', { class: 'muted' }, b.label), bar, el('span', {}, `${Math.round(b.left * 100)}%`));
        bodyNodes.push(row);
      }
    }
    pop.replaceChildren(...bodyNodes);
    positionTopControls();
  }

  // ==================== PERSISTENCE & AUTOMATION ====================
  function persistPrefs() {
    const raw = JSON.stringify(prefs);
    const banner = shadow?.querySelector('.save-err');
    saveChain = saveChain
      .catch(() => {})
      .then(() => (ipcBridge ? ipcBridge.save(raw) : localStorage.setItem(PREF_KEY, raw)))
      .then(() => { if (banner) banner.hidden = true; })
      .catch(() => {
        if (banner) {
          banner.textContent = tr('saveError');
          banner.hidden = false;
        }
      });
  }

  function applyScheduleRules() {
    clearInterval(cycleTimer);
    cycleTimer = 0;
    if (prefs.dayNight && prefs.theme !== 'off') {
      const hr = new Date().getHours() + new Date().getMinutes() / 60;
      const wantLight = hr >= 6.5 && hr < 18.0;
      const cur = activeTheme();
      if (cur.light !== wantLight) {
        const candidates = THEMES.filter(t => t.light === wantLight);
        if (candidates.length) prefs.theme = candidates[0].id;
      }
    }
    if (prefs.autoCycleMinutes > 0 && !suspended && alive) {
      cycleTimer = setInterval(() => {
        if (prefs.theme === 'off' || document.hidden) return;
        const favPool = THEMES.filter(t => prefs.favorites.includes(t.id) && t.id !== prefs.theme);
        const pool = favPool.length ? favPool : THEMES.filter(t => t.id !== prefs.theme);
        if (pool.length) {
          selectTheme(pool[Math.floor(Math.random() * pool.length)].id);
        }
      }, prefs.autoCycleMinutes * 60000);
    }
  }

  // ==================== HOST CHROME & GLASSMORPHISM CSS ====================
  function detectHostLight() {
    if (shell?.closest?.('.light')) return true;
    const hasLight = Boolean(document.querySelector('#root .light'));
    const hasDark = Boolean(document.querySelector('#root .dark'));
    if (hasLight && !hasDark) return true;
    if (hasDark && !hasLight) return false;
    return false;
  }

  function captureStockChrome() {
    const target = document.querySelector('.agy-shell');
    if (!target || capturedChrome) return;
    const cs = getComputedStyle(target);
    const light = detectHostLight();
    originalChrome = {
      color: cs.getPropertyValue('--background').trim() || (light ? '#ffffff' : '#101010'),
      symbolColor: cs.getPropertyValue('--foreground').trim() || (light ? '#1f2328' : '#cccccc')
    };
    capturedChrome = true;
  }

  function syncThemeClasses(theme, revert) {
    for (const n of trackedModeNodes.keys()) {
      if (!n.isConnected) trackedModeNodes.delete(n);
    }
    needsModeSync = false;
    const clsNames = ['dark', 'light', 'dark-theme', 'light-theme', 'theme-dark', 'theme-light'];
    if (revert) {
      for (const [node, orig] of trackedModeNodes) {
        if (node.isConnected) {
          node.classList.remove(...clsNames);
          node.classList.add(...orig);
        }
      }
      trackedModeNodes.clear();
      return;
    }
    const targets = [document.body, ...document.querySelectorAll('#root .dark, #root .light')];
    for (const node of targets) {
      if (!trackedModeNodes.has(node)) {
        trackedModeNodes.set(node, clsNames.filter(c => node.classList.contains(c)));
      }
      node.classList.remove(...clsNames);
      node.classList.add(theme.light ? 'light' : 'dark');
      if (node === document.body) {
        node.classList.add(theme.light ? 'light-theme' : 'dark-theme', theme.light ? 'theme-light' : 'theme-dark');
      }
    }
  }

  function buildAppStylesheet(t, isOff) {
    const fullRecolor = !isOff && prefs.recolor;
    syncThemeClasses(t, !fullRecolor);

    const uiPalette = isOff
      ? (detectHostLight()
          ? { panel: '#ffffff', card: '#f4f4f5', fg: '#18181b', muted: '#52525b', border: '#d4d4d8', accent: '#2563eb' }
          : { panel: '#121318', card: '#1e2028', fg: '#f4f4f6', muted: '#9ca3af', border: '#343846', accent: '#38bdf8' })
      : t;

    for (const k of ['panel', 'card', 'fg', 'muted', 'border', 'accent']) {
      host.style.setProperty(`--ae-${k}`, uiPalette[k]);
    }

    if (isOff) {
      delete document.body.dataset.aetherTheme;
      delete document.body.dataset.aetherMode;
      appStyle.textContent = '';
      host.style.colorScheme = detectHostLight() ? 'light' : 'dark';
      if (originalChrome) nativeWin?.setTitleBarOverlay?.(originalChrome)?.catch?.(() => {});
      return;
    }

    document.body.dataset.aetherTheme = t.id;
    host.style.colorScheme = t.light ? 'light' : 'dark';
    const blurPx = `${prefs.blur}px`;
    const alphaPct = `${prefs.chromeAlpha}%`;
    const shadowTone = t.light ? t.bottom : t.top;

    const viewerIsolation = `
      body[data-aether-theme] .surface-composer,
      body[data-aether-theme] .agy-user-bubble,
      body[data-aether-theme] iframe,
      body[data-aether-theme] embed,
      body[data-aether-theme] object,
      body[data-aether-theme] .pdfViewer,
      body[data-aether-theme] .textLayer,
      body[data-aether-theme] [class*="pdf" i],
      body[data-aether-theme] [class*="pdf" i] *,
      body[data-aether-theme] .monaco-editor,
      body[data-aether-theme] .monaco-editor *,
      body[data-aether-theme] [class*="artifact" i],
      body[data-aether-theme] [class*="artifact" i] *,
      body[data-aether-theme] .markdown-body,
      body[data-aether-theme] .prose { text-shadow: none !important; }
      body[data-aether-theme] iframe,
      body[data-aether-theme] embed,
      body[data-aether-theme] object,
      body[data-aether-theme] .pdfViewer,
      body[data-aether-theme] [class*="pdf" i] { isolation: isolate; color: initial; }
      body[data-aether-theme] [class*="artifact" i] { isolation: isolate; }
      body[data-aether-theme] .agy-user-bubble { color: var(--foreground); }
    `;

    const glassRules = `
      body[data-aether-theme] .agy-shell { position: relative !important; isolation: isolate !important; background: transparent !important; --max-conversation-width: min(62rem, 52vw) !important; }
      @media (max-width: 920px) { body[data-aether-theme] .agy-shell { --max-conversation-width: 100% !important; } }
      body[data-aether-theme] .agy-inset-shell,
      body[data-aether-theme] .agy-sheet,
      body[data-aether-theme] .bg-sidebar,
      body[data-aether-theme] .agy-sheet[data-sheet-inset] [data-main-content-body],
      body[data-aether-theme] .agy-inset-shell [data-side-panel-body] { background: transparent !important; background-color: transparent !important; }
      body[data-aether-theme] .agy-sheet { isolation: isolate; color: ${t.fg}; text-shadow: 0 0 3px ${shadowTone}, 0 0 8px ${shadowTone}; }
      body[data-aether-theme] .agy-inset-shell > div:first-child > div:first-child,
      body[data-aether-theme] [aria-label="Sidebar"],
      body[data-aether-theme] nav.bg-sidebar {
        background-color: color-mix(in srgb, ${t.chrome} ${alphaPct}, transparent) !important;
        backdrop-filter: blur(${blurPx}) !important;
        -webkit-backdrop-filter: blur(${blurPx}) !important;
        border-right: 1px solid color-mix(in srgb, ${t.border} 35%, rgba(255,255,255,0.08)) !important;
      }
      body[data-aether-theme] .agy-shell > .shrink-0 {
        position: relative !important; z-index: 30 !important;
        background-color: color-mix(in srgb, ${t.chrome} ${alphaPct}, transparent) !important;
        backdrop-filter: blur(${blurPx}) !important;
        -webkit-backdrop-filter: blur(${blurPx}) !important;
        border-bottom: 0 !important;
      }
      body[data-aether-theme] .agy-sidebar-row { --row-bg: transparent !important; }
      body[data-aether-theme] .agy-sidebar-row:hover:not(.bg-sidebar-secondary) { background-color: color-mix(in srgb, ${t.fg} 8%, transparent) !important; }
      body[data-aether-theme] .agy-sidebar-row.bg-sidebar-secondary,
      body[data-aether-theme] .agy-sidebar-row[data-active="true"] {
        background-color: color-mix(in srgb, ${t.accent} 22%, ${t.panel}) !important;
        backdrop-filter: blur(16px) !important;
        -webkit-backdrop-filter: blur(16px) !important;
        border: 1px solid color-mix(in srgb, ${t.accent} 38%, transparent) !important;
      }
      body[data-aether-theme] :is(.agy-sidebar-row, [data-testid="conversation-row-history"]) .agy-row-actions::before { display: none !important; }
      body[data-aether-theme] .agy-sidebar-row:hover > div:nth-child(2),
      body[data-aether-theme] .agy-sidebar-row[data-active="true"] > div:nth-child(2) { padding-right: 76px !important; }
      body[data-aether-theme] .surface-opaque,
      body[data-aether-theme] .border-menu-border,
      body[data-aether-theme] [role="menu"],
      body[data-aether-theme] [data-radix-menu-content] {
        background-color: color-mix(in srgb, ${t.panel} 90%, transparent) !important;
        backdrop-filter: blur(24px) !important;
        -webkit-backdrop-filter: blur(24px) !important;
        border: 1px solid color-mix(in srgb, ${t.border} 48%, transparent) !important;
        border-radius: 9px !important;
      }
      body[data-aether-theme] .surface-composer {
        background: color-mix(in srgb, ${t.border} 34%, transparent) !important;
        border: 1px solid color-mix(in srgb, ${t.border} 52%, transparent) !important;
        box-shadow: 0 10px 32px rgba(0,0,0,0.26), 0 0 0 1px color-mix(in srgb, ${t.accent} 22%, transparent) !important;
        backdrop-filter: blur(${blurPx}) !important;
        -webkit-backdrop-filter: blur(${blurPx}) !important;
      }
      body[data-aether-theme] .surface-composer-card { background: color-mix(in srgb, ${t.card} 86%, transparent) !important; box-shadow: none !important; }
      body[data-aether-theme] .md-sticky-message-bleed,
      body[data-aether-theme] .md-sticky-message-bleed::before,
      body[data-aether-theme] .md-sticky-message-bleed::after { background: transparent !important; }
      body[data-aether-theme] .agy-sheet [class*="bottom-0"][class*="pointer-events-none"] { background-image: none !important; }
    `;

    if (!fullRecolor) {
      delete document.body.dataset.aetherMode;
      appStyle.textContent = glassRules + viewerIsolation;
    } else {
      document.body.dataset.aetherMode = t.light ? 'light' : 'dark';
      const vars = {
        secondary: `color-mix(in srgb, ${t.accent} ${t.light ? '18%' : '22%'}, ${t.panel})`,
        background: t.chrome, foreground: t.fg, 'secondary-foreground': t.muted, 'muted-foreground': t.muted,
        muted: t.card, card: t.card, 'card-border': t.border, border: t.border,
        sidebar: t.chrome, 'sidebar-muted': t.card, 'sidebar-secondary': t.panel,
        primary: t.accent, 'primary-foreground': t.fg, 'cta-foreground': t.light ? '#ffffff' : t.top,
        popover: t.panel, 'popover-foreground': t.fg, accent: t.card, 'accent-foreground': t.fg,
        input: t.border, ring: t.accent
      };
      const tokenDecl = Object.entries(vars).flatMap(([k, v]) => [`--${k}:${v}!important`, `--color-${k}:${v}!important`]).join(';');
      appStyle.textContent = `
        body[data-aether-theme], body[data-aether-theme] #root .dark, body[data-aether-theme] #root .light, body[data-aether-theme] .agy-shell {
          ${tokenDecl};
          --editor-code-block-background: ${t.panel} !important;
          --focus-ring-color: ${t.accent} !important;
          color-scheme: ${t.light ? 'light' : 'dark'};
          color: ${t.fg};
        }
        ${glassRules}
        ${viewerIsolation}
      `;
    }

    nativeWin?.setTitleBarOverlay?.({ color: '#00000000', symbolColor: t.fg })?.catch?.(() => {});
  }

  // ==================== BUILD SHADOW DOM STUDIO UI ====================
  function buildStudioDom() {
    host = el('div', { id: 'aether-studio-host' });
    if (isMac) host.setAttribute('data-platform', 'darwin');
    host.style.visibility = 'hidden';
    document.body.append(host);
    shadow = host.attachShadow({ mode: 'open' });

    const css = el('style');
    css.textContent = `
      :host { all: initial; position: fixed; top: 0; left: 0; width: 0; height: 0; z-index: 2147483000; pointer-events: none;
        font-family: "Inter", system-ui, -apple-system, Segoe UI, sans-serif; color: var(--ae-fg, #eef2ff);
        --ae-panel: #0c1020; --ae-card: #182038; --ae-fg: #eef2ff; --ae-muted: #9ca8c7; --ae-border: #334268; --ae-accent: #2bffa8; }
      * { box-sizing: border-box; }
      button, input, select, textarea { font: inherit; color: inherit; }
      button { cursor: pointer; }
      [hidden] { display: none !important; }
      .pill { position: fixed; top: 5px; height: 25px; padding: 0 9px; border-radius: 6px; border: 1px solid transparent;
        background: transparent; color: var(--ae-fg); font-size: 11px; font-weight: 500; display: flex; align-items: center; gap: 6px;
        pointer-events: auto; -webkit-app-region: no-drag; white-space: nowrap; }
      .pill:hover, .pill[aria-expanded="true"] { background: color-mix(in srgb, var(--ae-fg) 11%, transparent); border-color: color-mix(in srgb, var(--ae-border) 50%, transparent); }
      .trigger-btn { right: 155px; }
      :host([data-platform="darwin"]) .trigger-btn { right: 202px; }
      .spark-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--ae-accent); box-shadow: 0 0 8px var(--ae-accent); }
      .focus-pill { right: 240px; color: var(--ae-accent); font-variant-numeric: tabular-nums; border-color: color-mix(in srgb, var(--ae-accent) 40%, transparent); }
      .quota-chip { right: 320px; gap: 10px; font-variant-numeric: tabular-nums; }
      .quota-chip[data-stale] { opacity: 0.6; }
      .q-item { display: flex; align-items: center; gap: 4px; }
      .q-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--ae-accent); }
      .q-item[data-health="warn"] .q-dot { background: #f59e0b; }
      .q-item[data-health="low"] .q-dot { background: #ef4444; }
      .q-lbl { color: var(--ae-muted); }
      .q-spark { opacity: 0.85; color: var(--ae-accent); }
      .quota-pop { position: fixed; top: 36px; right: 220px; min-width: 290px; max-width: calc(100vw - 16px); padding: 11px 13px;
        border-radius: 10px; border: 1px solid var(--ae-border); background: color-mix(in srgb, var(--ae-panel) 95%, transparent);
        backdrop-filter: blur(20px); box-shadow: 0 14px 36px rgba(0,0,0,0.4); pointer-events: auto; -webkit-app-region: no-drag;
        display: grid; grid-template-columns: auto 1fr auto; gap: 7px 10px; align-items: center; font-size: 11px; }
      .q-head, .q-burn, .q-group { grid-column: 1 / -1; display: flex; align-items: center; gap: 8px; }
      .q-burn { padding: 5px 8px; border-radius: 6px; background: color-mix(in srgb, var(--ae-accent) 12%, transparent); font-size: 10.5px; }
      .q-burn[data-warn="true"] { background: rgba(239,68,68,0.18); color: #fca5a5; }
      .q-group { font-weight: 600; margin-top: 3px; }
      .q-row { display: contents; }
      .q-bar { height: 6px; border-radius: 99px; background: color-mix(in srgb, var(--ae-fg) 14%, transparent); overflow: hidden; }
      .q-fill { display: block; height: 100%; width: var(--p, 0%); background: var(--ae-accent); border-radius: inherit; }
      .q-fill[data-health="warn"] { background: #f59e0b; }
      .q-fill[data-health="low"] { background: #ef4444; }
      .drawer { position: fixed; top: 44px; right: 10px; bottom: 10px; width: min(368px, calc(100vw - 20px));
        display: flex; flex-direction: column; gap: 10px; padding: 13px; border-radius: 12px; border: 1px solid var(--ae-border);
        background: color-mix(in srgb, var(--ae-panel) 94%, transparent); backdrop-filter: blur(22px);
        box-shadow: 0 18px 48px rgba(0,0,0,0.42); pointer-events: auto; -webkit-app-region: no-drag; font-size: 12px; }
      .top-row { display: flex; align-items: center; gap: 6px; }
      .brand { font-weight: 700; font-size: 13px; letter-spacing: -0.01em; display: flex; align-items: center; gap: 6px; }
      .badge { font-size: 10px; padding: 1px 6px; border-radius: 99px; background: color-mix(in srgb, var(--ae-accent) 20%, transparent); color: var(--ae-accent); font-weight: 600; }
      .spacer { flex: 1; }
      .mini-btn { height: 24px; padding: 0 8px; border-radius: 5px; border: 1px solid transparent; background: none; color: var(--ae-muted); font-size: 11px; }
      .mini-btn:hover, .mini-btn[aria-pressed="true"] { color: var(--ae-fg); background: color-mix(in srgb, var(--ae-fg) 10%, transparent); }
      .tabs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3px; padding: 3px; border-radius: 8px; background: color-mix(in srgb, var(--ae-fg) 7%, transparent); }
      .tab-btn { height: 25px; border: 0; border-radius: 6px; background: none; color: var(--ae-muted); font-size: 11px; font-weight: 500; }
      .tab-btn[aria-selected="true"] { background: var(--ae-card); color: var(--ae-fg); box-shadow: 0 1px 4px rgba(0,0,0,0.25); }
      .pane { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 9px; overflow-y: auto; padding-right: 2px; scrollbar-width: thin; }
      .search-row { display: flex; gap: 6px; }
      .inp { flex: 1; min-width: 0; height: 29px; padding: 0 10px; border-radius: 7px; border: 1px solid var(--ae-border); background: var(--ae-card); font-size: 12px; }
      .act-btn { height: 29px; padding: 0 10px; border-radius: 7px; border: 1px solid var(--ae-border); background: var(--ae-card); font-size: 11px; font-weight: 500; }
      .act-btn:hover { border-color: var(--ae-accent); }
      .chips { display: flex; flex-wrap: wrap; gap: 4px; }
      .chip { height: 22px; padding: 0 8px; border-radius: 99px; border: 1px solid var(--ae-border); background: none; color: var(--ae-muted); font-size: 10.5px; }
      .chip[aria-pressed="true"] { background: color-mix(in srgb, var(--ae-accent) 22%, var(--ae-card)); border-color: var(--ae-accent); color: var(--ae-fg); }
      .grid { flex: 1; min-height: 0; overflow-y: auto; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; align-content: start; padding: 2px; }
      .card { position: relative; display: flex; flex-direction: column; gap: 4px; padding: 0; border: 0; background: none; text-align: left; }
      .thumb { width: 100%; aspect-ratio: 16 / 10; border-radius: 7px; display: block; border: 1px solid color-mix(in srgb, var(--ae-border) 60%, transparent); }
      .card[aria-pressed="true"] .thumb { box-shadow: 0 0 0 2px var(--ae-panel), 0 0 0 4px var(--ae-accent); }
      .card-meta { display: flex; align-items: center; justify-content: space-between; font-size: 11px; padding: 0 2px; }
      .card-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 500; }
      .fav-star { position: absolute; top: 5px; right: 5px; width: 22px; height: 22px; border-radius: 50%; border: 0;
        background: rgba(0,0,0,0.48); color: #cbd5e1; font-size: 11px; display: grid; place-items: center; }
      .fav-star[data-fav="true"] { color: #fbbf24; }
      .ctrl-group { display: flex; flex-direction: column; gap: 8px; padding: 10px; border-radius: 9px; border: 1px solid color-mix(in srgb, var(--ae-border) 65%, transparent); background: color-mix(in srgb, var(--ae-card) 55%, transparent); }
      .ctrl-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; font-size: 11.5px; }
      .ctrl-row input[type="range"] { width: 130px; accent-color: var(--ae-accent); }
      .ctrl-row select, .ctrl-row input[type="text"] { height: 26px; padding: 0 7px; border-radius: 6px; border: 1px solid var(--ae-border); background: var(--ae-card); font-size: 11px; max-width: 150px; }
      .dropzone { border: 1.5px dashed var(--ae-border); border-radius: 10px; padding: 22px 14px; text-align: center; color: var(--ae-muted); cursor: pointer; transition: border-color 0.15s; }
      .dropzone:hover { border-color: var(--ae-accent); color: var(--ae-fg); }
      .muted { color: var(--ae-muted); font-size: 11px; }
      .status-msg { font-size: 11px; color: var(--ae-accent); min-height: 15px; }
      .save-err { padding: 6px 8px; border-radius: 6px; background: rgba(239,68,68,0.18); border: 1px solid rgba(239,68,68,0.45); font-size: 11px; }
      .footer-sig { font-size: 10px; color: var(--ae-muted); text-align: center; opacity: 0.75; padding-top: 2px; }
    `;
    shadow.append(css);

    // Topbar Pills
    const triggerBtn = el('button', { class: 'pill trigger-btn', type: 'button', 'aria-expanded': 'false', title: `Aether Studio Â· ${isMac ? 'âŒ¥âŒ˜A' : 'Ctrl+Alt+A'}` });
    triggerBtn.append(el('span', { class: 'spark-dot' }), el('span', { class: 'trig-lbl' }, tr('studioBtn')));

    const focusPill = el('button', { class: 'pill focus-pill', type: 'button', hidden: '', title: 'Click to stop Focus Timer' });
    const quotaChip = el('button', { class: 'pill quota-chip', type: 'button', 'aria-expanded': 'false', hidden: '' });
    const quotaPop = el('section', { class: 'quota-pop', hidden: '' });

    // Studio Drawer
    const drawer = el('aside', { class: 'drawer', hidden: '', 'aria-label': 'Aether Studio' });
    const topRow = el('div', { class: 'top-row' });
    const brand = el('div', { class: 'brand' });
    brand.append(el('span', {}, 'Aether Studio'), el('span', { class: 'badge' }, '65'));
    const pauseBtn = el('button', { class: 'mini-btn pause-btn', type: 'button', 'aria-pressed': 'false' }, tr('pause'));
    const offBtn = el('button', { class: 'mini-btn off-btn', type: 'button' }, tr('stockOff'));
    const closeBtn = el('button', { class: 'mini-btn close-btn', type: 'button', 'aria-label': 'Close' }, 'âœ•');
    topRow.append(brand, el('span', { class: 'spacer' }), pauseBtn, offBtn, closeBtn);

    const tabsBar = el('div', { class: 'tabs', role: 'tablist' });
    const tabDefs = [
      ['themes', 'tabThemes'],
      ['mixer', 'tabMixer'],
      ['media', 'tabMedia'],
      ['auto', 'tabAuto']
    ];
    for (const [tid, tkey] of tabDefs) {
      const tb = el('button', { class: 'tab-btn', type: 'button', role: 'tab', 'data-tab': tid, 'aria-selected': String(tid === 'themes') }, tr(tkey));
      on(tb, 'click', () => switchTab(tid));
      tabsBar.append(tb);
    }

    // ---- PANE 1: THEMES ----
    const paneThemes = el('div', { class: 'pane', 'data-pane': 'themes' });
    const searchRow = el('div', { class: 'search-row' });
    const searchInp = el('input', { class: 'inp search-inp', type: 'search', placeholder: tr('searchPlaceholder'), spellcheck: 'false' });
    const shuffleBtn = el('button', { class: 'act-btn shuffle-btn', type: 'button' }, tr('shuffle'));
    searchRow.append(searchInp, shuffleBtn);

    const toneChips = el('div', { class: 'chips tone-chips' });
    for (const [id, lbl] of [['all', 'All'], ['dark', 'Dark'], ['light', 'Light'], ['fav', 'â˜…']]) {
      const c = el('button', { class: 'chip', type: 'button', 'data-tone': id, 'aria-pressed': String(id === 'all') }, lbl);
      on(c, 'click', () => {
        filterTone = id;
        toneChips.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', String(x === c)));
        filterThemeCards();
      });
      toneChips.append(c);
    }

    const catChips = el('div', { class: 'chips cat-chips' });
    for (const cat of CATEGORIES) {
      const c = el('button', { class: 'chip', type: 'button', 'data-cat': cat.id, 'aria-pressed': String(cat.id === 'all') }, prefs.lang === 'id' ? cat.labelId : cat.labelEn);
      on(c, 'click', () => {
        filterCat = cat.id;
        catChips.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', String(x === c)));
        filterThemeCards();
      });
      catChips.append(c);
    }

    const cardsGrid = el('div', { class: 'grid' });
    for (const t of THEMES) {
      const card = el('div', { class: 'card', role: 'button', tabindex: '0', 'data-theme': t.id, 'aria-pressed': 'false' });
      const thumb = el('canvas', { class: 'thumb', width: '160', height: '100' });
      const star = el('button', { class: 'fav-star', type: 'button', 'data-fav': 'false', title: 'Favorite' }, 'â˜…');
      const meta = el('div', { class: 'card-meta' });
      meta.append(el('span', { class: 'card-title' }, t.name), el('span', { class: 'muted' }, t.light ? 'Light' : 'Dark'));
      card.append(thumb, star, meta);

      on(card, 'click', e => {
        if (e.target === star) return;
        selectTheme(t.id);
      });
      on(star, 'click', e => {
        e.stopPropagation();
        const idx = prefs.favorites.indexOf(t.id);
        if (idx >= 0) prefs.favorites.splice(idx, 1);
        else prefs.favorites.push(t.id);
        syncUiControls();
        filterThemeCards();
        persistPrefs();
      });
      cardsGrid.append(card);
    }
    const emptyMsg = el('div', { class: 'muted empty-msg', hidden: '' }, tr('noMatch'));
    paneThemes.append(searchRow, toneChips, catChips, cardsGrid, emptyMsg);

    // ---- PANE 2: MIXER ----
    const paneMixer = el('div', { class: 'pane', 'data-pane': 'mixer', hidden: '' });
    const mixerSliders = el('div', { class: 'ctrl-group' });

    const makeRangeRow = (labelKey, cls, min, max, step) => {
      const row = el('label', { class: 'ctrl-row' });
      const txt = el('span', { 'data-i18n': labelKey }, tr(labelKey));
      const input = el('input', { type: 'range', class: cls, min, max, step });
      row.append(txt, input);
      return { row, input };
    };

    const rInten = makeRangeRow('intensity', 'rng-intensity', 10, 100, 1);
    const rSpeed = makeRangeRow('speed', 'rng-speed', 0.25, 2.5, 0.05);
    const rBlur = makeRangeRow('glassBlur', 'rng-blur', 0, 36, 1);
    const rAlpha = makeRangeRow('chromeAlpha', 'rng-alpha', 10, 90, 2);

    const accentRow = el('div', { class: 'ctrl-row' });
    const accentPicker = el('input', { type: 'color', class: 'inp-accent', value: '#2bffa8' });
    const accentReset = el('button', { type: 'button', class: 'mini-btn btn-reset-accent', 'data-i18n': 'resetAccent' }, tr('resetAccent'));
    const accentWrap = el('div', { style: 'display:flex;align-items:center;gap:6px' });
    accentWrap.append(accentPicker, accentReset);
    accentRow.append(el('span', { 'data-i18n': 'accentColor' }, tr('accentColor')), accentWrap);

    mixerSliders.append(rInten.row, rSpeed.row, rBlur.row, rAlpha.row, accentRow);

    const glyphGroup = el('div', { class: 'ctrl-group' });
    const glyphRow = el('label', { class: 'ctrl-row' });
    const glyphSel = el('select', { class: 'sel-glyphs' });
    for (const [id, label] of [
      ['ascii', 'ASCII Classic'], ['braille', 'Braille'], ['blocks', 'Blocks'], ['katakana', 'Katakana'],
      ['binary', 'Binary 01'], ['hex', 'Hexadecimal'], ['math', 'Math Symbols'], ['minimal', 'Minimal Dots'], ['custom', 'Custom Text']
    ]) {
      glyphSel.append(el('option', { value: id }, label));
    }
    glyphRow.append(el('span', { 'data-i18n': 'glyphSet' }, tr('glyphSet')), glyphSel);

    const customTxtRow = el('label', { class: 'ctrl-row' });
    const customTxtInp = el('input', { type: 'text', class: 'inp-custom-txt', maxlength: '16', value: 'NOMSKII' });
    customTxtRow.append(el('span', { 'data-i18n': 'customText' }, tr('customText')), customTxtInp);

    const densityRow = el('label', { class: 'ctrl-row' });
    const densitySel = el('select', { class: 'sel-density' });
    for (const [id, label] of [['micro', 'Micro (10px)'], ['fine', 'Fine (12px)'], ['balanced', 'Balanced (15px)'], ['bold', 'Bold (19px)']]) {
      densitySel.append(el('option', { value: id }, label));
    }
    densityRow.append(el('span', { 'data-i18n': 'gridDensity' }, tr('gridDensity')), densitySel);

    const fpsRow = el('label', { class: 'ctrl-row' });
    const fpsSel = el('select', { class: 'sel-fps' });
    fpsSel.append(el('option', { value: '60' }, '60 FPS Smooth'), el('option', { value: '30' }, '30 FPS Eco'));
    fpsRow.append(el('span', { 'data-i18n': 'fpsMode' }, tr('fpsMode')), fpsSel);

    glyphGroup.append(glyphRow, customTxtRow, densityRow, fpsRow);

    const togglesGroup = el('div', { class: 'ctrl-group' });
    const makeCheck = (labelKey, cls) => {
      const row = el('label', { class: 'ctrl-row' });
      const cb = el('input', { type: 'checkbox', class: cls });
      row.append(el('span', { 'data-i18n': labelKey }, tr(labelKey)), cb);
      return { row, cb };
    };
    const chkRecolor = makeCheck('recolorApp', 'chk-recolor');
    const chkReact = makeCheck('agentReact', 'chk-reactive');
    const chkCursor = makeCheck('cursorPhysics', 'chk-cursor');
    const chkCrt = makeCheck('crtScanlines', 'chk-crt');
    const chkQuota = makeCheck('showQuota', 'chk-quota');
    togglesGroup.append(chkRecolor.row, chkReact.row, chkCursor.row, chkCrt.row, chkQuota.row);

    const presetGroup = el('div', { class: 'ctrl-group' });
    const presetBtns = el('div', { style: 'display:flex;gap:6px' });
    const btnExport = el('button', { type: 'button', class: 'act-btn', style: 'flex:1', 'data-i18n': 'exportPreset' }, tr('exportPreset'));
    const btnImport = el('button', { type: 'button', class: 'act-btn', style: 'flex:1', 'data-i18n': 'importPreset' }, tr('importPreset'));
    const presetMsg = el('div', { class: 'status-msg preset-msg' });
    const presetArea = el('textarea', { class: 'inp', style: 'height:54px;padding:6px;font-family:monospace;font-size:10.5px', placeholder: '{"theme":"singularity","blur":18,...}' });
    presetBtns.append(btnExport, btnImport);
    presetGroup.append(presetBtns, presetArea, presetMsg);

    paneMixer.append(mixerSliders, glyphGroup, togglesGroup, presetGroup);

    // ---- PANE 3: LIVE MEDIA-TO-ASCII ----
    const paneMedia = el('div', { class: 'pane', 'data-pane': 'media', hidden: '' });
    const mediaBox = el('div', { class: 'ctrl-group' });
    const dropzone = el('div', { class: 'dropzone', tabindex: '0' }, tr('mediaHint'));
    const fileInp = el('input', { type: 'file', accept: 'image/*,video/mp4,video/webm', hidden: '' });
    const rMediaContrast = makeRangeRow('mediaContrast', 'rng-media-contrast', 0.6, 2.2, 0.05);
    rMediaContrast.input.value = '1.2';
    const mediaStatus = el('div', { class: 'status-msg media-status' });
    const btnClearMedia = el('button', { type: 'button', class: 'act-btn', 'data-i18n': 'mediaClear' }, tr('mediaClear'));
    mediaBox.append(el('strong', { 'data-i18n': 'mediaTitle' }, tr('mediaTitle')), dropzone, fileInp, rMediaContrast.row, mediaStatus, btnClearMedia);
    paneMedia.append(mediaBox);

    // ---- PANE 4: AUTOMATION & FOCUS ----
    const paneAuto = el('div', { class: 'pane', 'data-pane': 'auto', hidden: '' });
    const autoGroup = el('div', { class: 'ctrl-group' });
    const cycleRow = el('label', { class: 'ctrl-row' });
    const cycleSel = el('select', { class: 'sel-cycle' });
    for (const [v, lbl] of [['0', 'Off'], ['5', 'Every 5m'], ['15', 'Every 15m'], ['30', 'Every 30m'], ['60', 'Every 60m']]) {
      cycleSel.append(el('option', { value: v }, lbl));
    }
    cycleRow.append(el('span', { 'data-i18n': 'autoCycle' }, tr('autoCycle')), cycleSel);
    const chkDayNight = makeCheck('dayNight', 'chk-daynight');
    autoGroup.append(cycleRow, chkDayNight.row, el('div', { class: 'muted', 'data-i18n': 'dayNightDesc' }, tr('dayNightDesc')));

    const focusGroup = el('div', { class: 'ctrl-group' });
    const focusBtns = el('div', { style: 'display:flex;gap:6px;flex-wrap:wrap' });
    const btnF25 = el('button', { type: 'button', class: 'act-btn', style: 'flex:1', 'data-i18n': 'focus25' }, tr('focus25'));
    const btnF50 = el('button', { type: 'button', class: 'act-btn', style: 'flex:1', 'data-i18n': 'focus50' }, tr('focus50'));
    const btnFStop = el('button', { type: 'button', class: 'act-btn', 'data-i18n': 'focusStop' }, tr('focusStop'));
    focusBtns.append(btnF25, btnF50, btnFStop);
    focusGroup.append(el('strong', { 'data-i18n': 'focusTitle' }, tr('focusTitle')), focusBtns);

    const langGroup = el('div', { class: 'ctrl-group' });
    const langRow = el('label', { class: 'ctrl-row' });
    const langSel = el('select', { class: 'sel-lang' });
    langSel.append(el('option', { value: 'en' }, 'English'), el('option', { value: 'id' }, 'Bahasa Indonesia'));
    langRow.append(el('span', { 'data-i18n': 'language' }, tr('language')), langSel);
    langGroup.append(langRow);

    paneAuto.append(autoGroup, focusGroup, langGroup);

    const saveErr = el('div', { class: 'save-err', hidden: '' });
    const footerSig = el('div', { class: 'footer-sig' }, 'Aether Studio by nomskii Â· 100% Local');
    drawer.append(topRow, tabsBar, paneThemes, paneMixer, paneMedia, paneAuto, saveErr, footerSig);
    shadow.append(triggerBtn, focusPill, quotaChip, quotaPop, drawer);

    // ==================== EVENT WIRING ====================
    on(triggerBtn, 'click', () => toggleDrawer(!drawerOpen));
    on(closeBtn, 'click', () => toggleDrawer(false));
    on(offBtn, 'click', () => selectTheme('off'));
    on(pauseBtn, 'click', () => { prefs.paused = !prefs.paused; applyAll(); persistPrefs(); });
    on(focusPill, 'click', () => focusTimer.stop());
    on(quotaChip, 'click', () => {
      const show = quotaPop.hidden;
      if (show && drawerOpen) toggleDrawer(false);
      quotaPop.hidden = !show;
      quotaChip.setAttribute('aria-expanded', String(show));
      if (show) refreshQuota();
    });

    on(searchInp, 'input', filterThemeCards);
    on(searchInp, 'keydown', e => {
      if (e.key !== 'Escape') e.stopPropagation();
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        cardsGrid.querySelector('.card:not([hidden])')?.focus();
      }
    });
    on(shuffleBtn, 'click', () => {
      const visible = [...cardsGrid.querySelectorAll('.card:not([hidden])')].map(c => c.dataset.theme).filter(id => id !== prefs.theme);
      if (visible.length) {
        const pick = visible[Math.floor(Math.random() * visible.length)];
        selectTheme(pick);
        shadow.querySelector(`[data-theme="${pick}"]`)?.scrollIntoView({ block: 'nearest' });
      }
    });

    on(cardsGrid, 'keydown', e => {
      const list = [...cardsGrid.querySelectorAll('.card:not([hidden])')];
      const idx = list.indexOf(e.target.closest('.card'));
      if (idx < 0) return;
      let next = idx;
      if (e.key === 'ArrowRight') next = Math.min(list.length - 1, idx + 1);
      else if (e.key === 'ArrowLeft') next = Math.max(0, idx - 1);
      else if (e.key === 'ArrowDown') next = Math.min(list.length - 1, idx + 2);
      else if (e.key === 'ArrowUp') {
        if (idx < 2) { e.preventDefault(); searchInp.focus(); return; }
        next = idx - 2;
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectTheme(list[idx].dataset.theme);
        return;
      } else return;
      e.preventDefault();
      list[next].focus();
      selectTheme(list[next].dataset.theme);
    });

    // Mixer Controls
    on(rInten.input, 'input', () => { prefs.intensity = Number(rInten.input.value); renderMainFrame(); });
    on(rInten.input, 'change', persistPrefs);
    on(rSpeed.input, 'input', () => { prefs.speed = Number(rSpeed.input.value); });
    on(rSpeed.input, 'change', persistPrefs);
    on(rBlur.input, 'input', () => { prefs.blur = Number(rBlur.input.value); buildAppStylesheet(activeTheme(), prefs.theme === 'off'); });
    on(rBlur.input, 'change', persistPrefs);
    on(rAlpha.input, 'input', () => { prefs.chromeAlpha = Number(rAlpha.input.value); buildAppStylesheet(activeTheme(), prefs.theme === 'off'); });
    on(rAlpha.input, 'change', persistPrefs);

    on(accentPicker, 'input', () => { prefs.customAccent = accentPicker.value; applyAll(); });
    on(accentPicker, 'change', persistPrefs);
    on(accentReset, 'click', () => { prefs.customAccent = ''; applyAll(); persistPrefs(); });

    on(glyphSel, 'change', () => { prefs.glyphs = glyphSel.value; renderMainFrame(); queuePreviewCards(true); persistPrefs(); });
    on(customTxtInp, 'input', () => {
      prefs.customText = customTxtInp.value.slice(0, 16) || 'NOMSKII';
      if (prefs.glyphs === 'custom') { renderMainFrame(); queuePreviewCards(true); }
    });
    on(customTxtInp, 'change', persistPrefs);
    on(densitySel, 'change', () => { prefs.density = densitySel.value; renderMainFrame(); persistPrefs(); });
    on(fpsSel, 'change', () => { prefs.fps60 = fpsSel.value === '60'; persistPrefs(); });

    on(chkRecolor.cb, 'change', () => { prefs.recolor = chkRecolor.cb.checked; applyAll(); persistPrefs(); });
    on(chkReact.cb, 'change', () => { prefs.reactive = chkReact.cb.checked; if (!prefs.reactive) shockwave = 0; persistPrefs(); });
    on(chkCursor.cb, 'change', () => { prefs.cursorPhysics = chkCursor.cb.checked; persistPrefs(); });
    on(chkCrt.cb, 'change', () => { prefs.scanlines = chkCrt.cb.checked; renderMainFrame(); persistPrefs(); });
    on(chkQuota.cb, 'change', () => { prefs.quota = chkQuota.cb.checked; renderQuotaHud(); refreshQuota(); persistPrefs(); });

    // Preset Import/Export
    on(btnExport, 'click', () => {
      const json = JSON.stringify(prefs);
      presetArea.value = json;
      navigator.clipboard?.writeText?.(json)?.catch?.(() => {});
      presetMsg.textContent = tr('presetCopied');
    });
    on(btnImport, 'click', () => {
      try {
        const parsed = JSON.parse(presetArea.value);
        prefs = validatePrefs({ ...prefs, ...parsed });
        applyAll();
        applyScheduleRules();
        persistPrefs();
        presetMsg.textContent = tr('presetApplied');
      } catch {
        presetMsg.textContent = tr('presetInvalid');
      }
    });

    // Live Media-to-ASCII Handlers
    const loadMediaFile = file => {
      if (!file) return;
      if (customMedia.videoEl) { customMedia.videoEl.pause?.(); customMedia.videoEl = null; }
      const url = URL.createObjectURL(file);
      const offCanvas = document.createElement('canvas');
      offCanvas.width = 120;
      offCanvas.height = 68;
      const offCtx = offCanvas.getContext('2d', { willReadFrequently: true });

      if (file.type.startsWith('video/')) {
        const vid = document.createElement('video');
        vid.muted = true;
        vid.loop = true;
        vid.playsInline = true;
        vid.src = url;
        vid.onloadeddata = () => {
          vid.play?.();
          customMedia = { active: true, type: 'video', videoEl: vid, offCanvas, offCtx, frame: null, contrast: customMedia.contrast, version: 1 };
          mediaStatus.textContent = `${tr('mediaActive')}: ${file.name}`;
          scheduleAnimation();
        };
      } else {
        const img = new Image();
        img.onload = () => {
          offCtx.drawImage(img, 0, 0, offCanvas.width, offCanvas.height);
          const imgData = offCtx.getImageData(0, 0, offCanvas.width, offCanvas.height);
          customMedia = {
            active: true, type: 'image', videoEl: null,
            frame: { width: offCanvas.width, height: offCanvas.height, data: imgData.data, version: Date.now() },
            contrast: customMedia.contrast
          };
          URL.revokeObjectURL(url);
          mediaStatus.textContent = `${tr('mediaActive')}: ${file.name}`;
          renderMainFrame();
        };
        img.src = url;
      }
    };

    on(dropzone, 'click', () => fileInp.click());
    on(fileInp, 'change', () => loadMediaFile(fileInp.files?.[0]));
    on(dropzone, 'dragover', e => { e.preventDefault(); });
    on(dropzone, 'drop', e => { e.preventDefault(); loadMediaFile(e.dataTransfer?.files?.[0]); });
    on(rMediaContrast.input, 'input', () => {
      customMedia.contrast = Number(rMediaContrast.input.value);
      if (customMedia.frame) customMedia.frame.version = Date.now();
      renderMainFrame();
    });
    on(btnClearMedia, 'click', () => {
      if (customMedia.videoEl) customMedia.videoEl.pause?.();
      customMedia = { active: false, type: '', videoEl: null, frame: null, contrast: 1.2, version: 0 };
      mediaStatus.textContent = '';
      renderMainFrame();
    });

    // Automation & Language
    on(cycleSel, 'change', () => { prefs.autoCycleMinutes = Number(cycleSel.value); applyScheduleRules(); persistPrefs(); });
    on(chkDayNight.cb, 'change', () => { prefs.dayNight = chkDayNight.cb.checked; applyScheduleRules(); applyAll(); persistPrefs(); });
    on(btnF25, 'click', () => focusTimer.start(25));
    on(btnF50, 'click', () => focusTimer.start(50));
    on(btnFStop, 'click', () => focusTimer.stop());
    on(langSel, 'change', () => { prefs.lang = langSel.value === 'id' ? 'id' : 'en'; refreshTranslations(); persistPrefs(); });

    // Global Pointer, Outside Click, Shortcuts & Composer Slash Commands
    on(window, 'pointermove', e => {
      if (!prefs.cursorPhysics || prefs.paused || prefs.theme === 'off') return;
      pointerState.x = e.clientX;
      pointerState.y = e.clientY;
      pointerState.active = true;
      clearTimeout(pointerState.hideTimer);
      pointerState.hideTimer = setTimeout(() => { pointerState.active = false; }, 600);
    }, { passive: true });

    on(document, 'pointerdown', e => {
      if (e.composedPath().includes(host)) return;
      if (drawerOpen) toggleDrawer(false);
      quotaPop.hidden = true;
      quotaChip.setAttribute('aria-expanded', 'false');
    });

    on(document, 'keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.altKey && (e.code === 'KeyA' || e.code === 'KeyW')) {
        e.preventDefault();
        e.stopPropagation();
        toggleDrawer(!drawerOpen);
        return;
      }
      if (e.key === 'Escape') {
        if (!quotaPop.hidden) {
          e.preventDefault();
          quotaPop.hidden = true;
          quotaChip.focus();
          return;
        }
        if (drawerOpen) {
          e.preventDefault();
          e.stopPropagation();
          toggleDrawer(false);
          return;
        }
      }

      const editor = e.target?.closest?.('[contenteditable="true"], [contenteditable=""], textarea');
      if (e.key === 'Enter' && !e.shiftKey && editor) {
        const rawText = String(editor.value ?? editor.textContent ?? '').replace(/[\u200B-\u200D\u2060\uFEFF]/g, '').trim();
        const match = rawText.match(/^\/(?:aether|themes?)(?:\s+(.+))?$/i);
        if (match) {
          e.preventDefault();
          e.stopImmediatePropagation();
          if (editor.matches('textarea')) {
            const desc = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value');
            desc?.set?.call(editor, '');
            editor.dispatchEvent(new Event('input', { bubbles: true }));
          } else {
            const rng = document.createRange?.(), sel = getSelection?.();
            if (rng && sel) { rng.selectNodeContents(editor); sel.removeAllRanges(); sel.addRange(rng); }
            document.execCommand?.('delete');
          }
          const arg = match[1]?.trim().toLowerCase();
          if (!arg) toggleDrawer(true);
          else if (['off', 'reset', 'stock'].includes(arg)) selectTheme('off');
          else if (['focus', 'pomodoro'].includes(arg)) focusTimer.start(25);
          else if (['random', 'shuffle'].includes(arg)) {
            const pool = THEMES.filter(t => t.id !== prefs.theme);
            selectTheme(pool[Math.floor(Math.random() * pool.length)].id);
          } else {
            const hit = THEMES.find(t => t.id === arg || t.name.toLowerCase() === arg || t.name.toLowerCase().includes(arg));
            if (hit) selectTheme(hit.id);
            else toggleDrawer(true);
          }
        }
      }
    }, true);
  }

  function refreshTranslations() {
    if (!shadow) return;
    shadow.querySelector('.trig-lbl').textContent = tr('studioBtn');
    shadow.querySelector('.pause-btn').textContent = prefs.paused ? tr('resume') : tr('pause');
    shadow.querySelector('.off-btn').textContent = tr('stockOff');
    shadow.querySelector('.search-inp').placeholder = tr('searchPlaceholder');
    shadow.querySelector('.shuffle-btn').textContent = tr('shuffle');
    shadow.querySelector('.empty-msg').textContent = tr('noMatch');
    shadow.querySelector('.dropzone').textContent = tr('mediaHint');
    for (const [tid, tkey] of [['themes', 'tabThemes'], ['mixer', 'tabMixer'], ['media', 'tabMedia'], ['auto', 'tabAuto']]) {
      const btn = shadow.querySelector(`.tab-btn[data-tab="${tid}"]`);
      if (btn) btn.textContent = tr(tkey);
    }
    for (const cat of CATEGORIES) {
      const chip = shadow.querySelector(`.cat-chips [data-cat="${cat.id}"]`);
      if (chip) chip.textContent = prefs.lang === 'id' ? cat.labelId : cat.labelEn;
    }
    shadow.querySelectorAll('[data-i18n]').forEach(node => {
      node.textContent = tr(node.getAttribute('data-i18n'));
    });
    renderQuotaHud();
  }

  function switchTab(tabId) {
    activeTab = tabId;
    shadow.querySelectorAll('.tab-btn').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === tabId)));
    shadow.querySelectorAll('.pane').forEach(p => { p.hidden = p.dataset.pane !== tabId; });
    if (tabId === 'themes') queuePreviewCards(true);
  }

  function filterThemeCards() {
    if (!shadow) return;
    const q = shadow.querySelector('.search-inp').value.trim().toLowerCase();
    let count = 0;
    for (const card of shadow.querySelectorAll('.card')) {
      const t = THEMES.find(x => x.id === card.dataset.theme);
      const toneMatch = filterTone === 'all' ||
        (filterTone === 'light' && t.light) ||
        (filterTone === 'dark' && !t.light) ||
        (filterTone === 'fav' && prefs.favorites.includes(t.id));
      const catMatch = filterCat === 'all' || t.cat === filterCat;
      const qMatch = !q || t.name.toLowerCase().includes(q) || t.id.includes(q) || t.cat.includes(q);
      const show = toneMatch && catMatch && qMatch;
      card.hidden = !show;
      if (show) count++;
    }
    shadow.querySelector('.empty-msg').hidden = count > 0;
    queuePreviewCards(true);
  }

  function toggleDrawer(open) {
    drawerOpen = open;
    if (open) shadow.querySelector('.quota-pop').hidden = true;
    shadow.querySelector('.drawer').hidden = !open;
    shadow.querySelector('.trigger-btn').setAttribute('aria-expanded', String(open));
    syncWorkspaceLayout();
    if (open) {
      queuePreviewCards(true);
      const curCard = shadow.querySelector(`.card[data-theme="${prefs.theme}"]`);
      (curCard && !curCard.hidden ? curCard : shadow.querySelector('.search-inp'))?.focus?.({ preventScroll: true });
    } else {
      cancelAnimationFrame(previewRaf);
      previewRaf = 0;
    }
  }

  function selectTheme(id) {
    prefs.theme = id;
    applyAll();
    persistPrefs();
  }

  // ==================== LAYOUT & MULTI-PANE CALM ZONES ====================
  function positionTopControls() {
    if (!shadow) return;
    const trig = shadow.querySelector('.trigger-btn');
    if (!trig) return;

    let anchor = triggerAnchor?.isConnected && /Open\s+IDE/i.test(triggerAnchor.textContent || '') ? triggerAnchor : null;
    if (!anchor) {
      const topBar = document.querySelector('.agy-shell > .shrink-0');
      const scope = topBar || document;
      for (const node of scope.querySelectorAll('button, a, [role="button"]')) {
        const txt = (node.textContent || '').trim();
        if (/^Open\s+IDE$/i.test(txt)) {
          const r = node.getBoundingClientRect();
          if (r.top >= 0 && r.top < 60 && r.left > 50 && r.width > 10) {
            anchor = node;
            break;
          }
        }
      }
      triggerAnchor = anchor;
    }

    const vw = window.innerWidth || 1200;
    if (anchor) {
      const r = anchor.getBoundingClientRect();
      trig.style.right = `${Math.round(vw - r.left + 8)}px`;
      const topPx = Math.round(r.top + (r.height - 25) / 2);
      if (topPx >= 0 && topPx < 42) trig.style.top = `${topPx}px`;
    } else {
      trig.style.right = isMac ? '202px' : '155px';
      trig.style.top = '5px';
    }

    let cursorRight = Math.round(vw - trig.getBoundingClientRect().left + 6);
    const fPill = shadow.querySelector('.focus-pill');
    if (fPill && !fPill.hidden) {
      fPill.style.top = trig.style.top;
      fPill.style.right = `${cursorRight}px`;
      cursorRight = Math.round(vw - fPill.getBoundingClientRect().left + 6);
    }

    const qChip = shadow.querySelector('.quota-chip');
    const qPop = shadow.querySelector('.quota-pop');
    if (qChip && !qChip.hidden) {
      qChip.style.top = trig.style.top;
      qChip.style.right = `${cursorRight}px`;
      const cr = qChip.getBoundingClientRect();
      qPop.style.top = `${Math.round(cr.bottom + 6)}px`;
      qPop.style.right = `${Math.max(8, Math.min(vw - 300, Math.round(vw - cr.right)))}px`;
    }
  }

  function syncWorkspaceLayout(skipRender = false) {
    positionTopControls();
    const rootTarget = shell || sheet;
    if (!host || !rootTarget || !rootTarget.isConnected) return;
    const bounds = rootTarget.getBoundingClientRect();
    const topBar = document.querySelector('.agy-shell > .shrink-0');
    topBarH = Math.round(topBar?.getBoundingClientRect().height || 38);

    const nextRects = [];
    const sheetEl = document.querySelector('.agy-sheet') || rootTarget;
    const composer = sheetEl.querySelector('.surface-composer');
    const convCol = composer?.closest('[style*="--max-conversation-width"]') || composer;
    if (convCol) {
      const cr = convCol.getBoundingClientRect();
      if (cr.width > 40) nextRects.push({ l: Math.round(cr.left - bounds.left), r: Math.round(cr.right - bounds.left) });
    }

    // Antigravity 2.0 Right Auxiliary Pane (Subagents, Artifacts, Terminals)
    const auxPane = document.querySelector('[data-side-panel-body]');
    if (auxPane) {
      const ar = auxPane.getBoundingClientRect();
      if (ar.width > 40) nextRects.push({ l: Math.round(ar.left - bounds.left), r: Math.round(ar.right - bounds.left) });
    }

    const prevSig = calmRects.map(x => `${x.l}:${x.r}`).join('|');
    const nextSig = nextRects.map(x => `${x.l}:${x.r}`).join('|');
    if (prevSig !== nextSig) {
      calmRects = nextRects;
      if (!skipRender) renderMainFrame();
    }
    shadow.querySelector('.drawer').style.top = `${topBarH + 6}px`;
  }

  // ==================== RENDERING & PREVIEW QUEUE ====================
  function resizeCanvas() {
    const target = shell || sheet;
    if (!target || !canvas) return;
    const r = target.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    sceneW = r.width;
    sceneH = r.height;
    canvas.width = Math.max(1, Math.round(r.width * dpr));
    canvas.height = Math.max(1, Math.round(r.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function renderMainFrame() {
    if (!ctx || !canvas || canvas.hidden) return;
    if (customMedia.active && customMedia.type === 'video' && customMedia.videoEl && customMedia.videoEl.readyState >= 2) {
      const { offCanvas, offCtx, videoEl } = customMedia;
      offCtx.drawImage(videoEl, 0, 0, offCanvas.width, offCanvas.height);
      const data = offCtx.getImageData(0, 0, offCanvas.width, offCanvas.height).data;
      customMedia.frame = { width: offCanvas.width, height: offCanvas.height, data, version: simTime };
    }

    engine.render(ctx, sceneW, sceneH, activeTheme(), simTime, {
      strength: 0.25 + 0.75 * (prefs.intensity / 100),
      glyphs: prefs.glyphs,
      customText: prefs.customText,
      density: prefs.density,
      energy,
      shockwave,
      pointer: prefs.cursorPhysics ? pointerState : null,
      scanlines: prefs.scanlines,
      calmRects,
      topBarHeight: topBarH,
      mediaFrame: customMedia.active ? customMedia.frame : null,
      mediaContrast: customMedia.contrast
    });
  }

  function stampPreviewCanvas(c, themeObj) {
    const g = c.getContext('2d');
    engine.render(g, c.width, c.height, themeObj, simTime, {
      strength: 1,
      glyphs: prefs.glyphs,
      customText: prefs.customText,
      topBarHeight: 0
    });
    c.dataset.stampKey = `${prefs.glyphs}:${prefs.customText}`;
  }

  function queuePreviewCards(fullSweep = false) {
    if (!shadow || !drawerOpen || activeTab !== 'themes') return;
    const key = `${prefs.glyphs}:${prefs.customText}`;
    if (!fullSweep) {
      if (prefs.theme === 'off') return;
      const activeCanvas = shadow.querySelector(`.card[data-theme="${prefs.theme}"] canvas`);
      if (activeCanvas && !activeCanvas.parentNode.hidden) stampPreviewCanvas(activeCanvas, activeTheme());
      return;
    }

    cancelAnimationFrame(previewRaf);
    previewRaf = 0;
    const pending = [];
    for (const t of THEMES) {
      const card = shadow.querySelector(`.card[data-theme="${t.id}"]`);
      const c = card?.querySelector('canvas');
      if (!c || card.hidden || c.dataset.stampKey === key) continue;
      if (t.id === prefs.theme) stampPreviewCanvas(c, t);
      else pending.push([c, t]);
    }
    if (!pending.length) return;
    let cursor = 0;
    const step = () => {
      previewRaf = 0;
      if (!alive || !drawerOpen || document.hidden) return;
      for (let count = 0; count < 6 && cursor < pending.length;) {
        const [c, t] = pending[cursor++];
        if (c.parentNode.hidden || c.dataset.stampKey === key) continue;
        stampPreviewCanvas(c, t);
        count++;
      }
      if (cursor < pending.length) previewRaf = requestAnimationFrame(step);
    };
    previewRaf = requestAnimationFrame(step);
  }

  function syncUiControls() {
    if (!shadow) return;
    const isOff = prefs.theme === 'off';
    shadow.querySelectorAll('.card').forEach(card => {
      const id = card.dataset.theme;
      card.setAttribute('aria-pressed', String(id === prefs.theme));
      const star = card.querySelector('.fav-star');
      if (star) star.setAttribute('data-fav', String(prefs.favorites.includes(id)));
    });
    const pauseBtn = shadow.querySelector('.pause-btn');
    pauseBtn.textContent = prefs.paused ? tr('resume') : tr('pause');
    pauseBtn.setAttribute('aria-pressed', String(prefs.paused));
    pauseBtn.disabled = isOff;

    shadow.querySelector('.rng-intensity').value = String(prefs.intensity);
    shadow.querySelector('.rng-speed').value = String(prefs.speed);
    shadow.querySelector('.rng-blur').value = String(prefs.blur);
    shadow.querySelector('.rng-alpha').value = String(prefs.chromeAlpha);
    shadow.querySelector('.inp-accent').value = prefs.customAccent || activeTheme().accent;
    shadow.querySelector('.sel-glyphs').value = prefs.glyphs;
    shadow.querySelector('.inp-custom-txt').value = prefs.customText;
    shadow.querySelector('.sel-density').value = prefs.density;
    shadow.querySelector('.sel-fps').value = prefs.fps60 ? '60' : '30';
    shadow.querySelector('.chk-recolor').checked = prefs.recolor;
    shadow.querySelector('.chk-reactive').checked = prefs.reactive;
    shadow.querySelector('.chk-cursor').checked = prefs.cursorPhysics;
    shadow.querySelector('.chk-crt').checked = prefs.scanlines;
    shadow.querySelector('.chk-quota').checked = prefs.quota;
    shadow.querySelector('.sel-cycle').value = String(prefs.autoCycleMinutes);
    shadow.querySelector('.chk-daynight').checked = prefs.dayNight;
    shadow.querySelector('.sel-lang').value = prefs.lang;
  }

  function applyAll() {
    if (!shadow) return;
    const isOff = prefs.theme === 'off';
    buildAppStylesheet(activeTheme(), isOff);
    if (canvas) canvas.hidden = isOff;
    syncUiControls();
    renderMainFrame();
    syncWorkspaceLayout(true);
    scheduleAnimation();
  }

  function mountToShell() {
    const target = document.querySelector('.agy-shell') || document.querySelector('.agy-sheet');
    if (!target) return;
    host.style.visibility = 'visible';
    sheet = document.querySelector('.agy-sheet');

    if (shell !== target || !canvas?.isConnected) {
      resObserver?.disconnect();
      cancelAnimationFrame(resizeRaf);
      resizeRaf = 0;
      canvas?.remove();
      shell = target;
      captureStockChrome();
      canvas = el('canvas', { id: 'aether-studio-canvas', 'aria-hidden': 'true' });
      Object.assign(canvas.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', zIndex: '-1', pointerEvents: 'none' });
      shell.prepend(canvas);
      ctx = canvas.getContext('2d', { alpha: false });
      resObserver = new ResizeObserver(() => {
        if (!resizeRaf) {
          resizeRaf = requestAnimationFrame(() => {
            resizeRaf = 0;
            if (!alive) return;
            resizeCanvas();
            syncWorkspaceLayout(true);
            renderMainFrame();
          });
        }
      });
      resObserver.observe(shell);
      resizeCanvas();
      applyAll();
    } else {
      if (needsModeSync && prefs.theme !== 'off' && prefs.recolor) syncThemeClasses(activeTheme(), false);
      else needsModeSync = false;
      syncWorkspaceLayout();
    }
  }

  function scheduleAnimation() {
    cancelAnimationFrame(rafId);
    rafId = 0;
    lastTick = performance.now();
    if (alive && !suspended && !document.hidden && !prefs.paused && prefs.theme !== 'off') {
      rafId = requestAnimationFrame(frameLoop);
    }
  }

  function frameLoop(now) {
    if (!alive || suspended) return;
    const minInterval = prefs.fps60 ? 15 : 33;
    if (now - lastTick >= minInterval) {
      const dt = Math.min((now - lastTick) / 1000, 0.1);
      lastTick = now;
      const targetEnergy = prefs.reactive && activeAgents > 0 ? 1 : 0;
      energy += (targetEnergy - energy) * Math.min(1, dt * (targetEnergy ? 1.4 : 0.7));
      if (energy < 0.002) energy = 0;
      shockwave = Math.max(0, shockwave - dt / 1.75);
      simTime += dt * prefs.speed * (1 + 0.85 * energy);
      renderMainFrame();

      if (drawerOpen && activeTab === 'themes' && Math.floor(simTime * 5) !== lastPreviewStep) {
        lastPreviewStep = Math.floor(simTime * 5);
        queuePreviewCards(false);
      }
    }
    rafId = requestAnimationFrame(frameLoop);
  }

  function suspendRuntime(keepForBfcache) {
    if (keepForBfcache) suspended = true;
    else alive = false;
    cancelAnimationFrame(rafId); rafId = 0;
    cancelAnimationFrame(resizeRaf); resizeRaf = 0;
    cancelAnimationFrame(previewRaf); previewRaf = 0;
    clearTimeout(layoutTimer); layoutTimer = 0;
    clearInterval(quotaPollTimer); quotaPollTimer = 0;
    clearInterval(cycleTimer); cycleTimer = 0;
    focusTimer.stop();
    abortQuotaRequests();
    mutObserver?.disconnect();
    resObserver?.disconnect();
  }

  function resumeRuntime() {
    suspended = false;
    mutObserver?.observe(document.getElementById('root') || document.body, { childList: true, subtree: true });
    if (shell?.isConnected) resObserver?.observe(shell);
    else mountToShell();
    if (!quotaPollTimer) quotaPollTimer = setInterval(refreshQuota, 60000);
    applyScheduleRules();
    renderMainFrame();
    syncWorkspaceLayout(true);
    scheduleAnimation();
    refreshQuota();
  }

  function disposeAll() {
    suspendRuntime(false);
    unhookIpc?.();
    cleanups.forEach(fn => fn());
    syncThemeClasses(activeTheme(), true);
    delete document.body.dataset.aetherTheme;
    delete document.body.dataset.aetherMode;
    canvas?.remove();
    host?.remove();
    appStyle?.remove();
    if (originalChrome) nativeWin?.setTitleBarOverlay?.(originalChrome)?.catch?.(() => {});
    window.__aetherStudioInstalled = false;
  }

  async function boot() {
    window.__aetherStudioDispose = disposeAll;
    on(window, 'pagehide', e => { if (!e?.persisted) disposeAll(); else suspendRuntime(true); });
    on(window, 'pageshow', e => { if (e?.persisted && alive && suspended) resumeRuntime(); });

    try {
      const stored = ipcBridge ? await ipcBridge.get() : { [PREF_KEY]: localStorage.getItem(PREF_KEY) };
      if (stored?.[PREF_KEY]) prefs = validatePrefs(JSON.parse(stored[PREF_KEY]));
    } catch {}
    if (!alive) return;

    shell = document.querySelector('.agy-shell');
    captureStockChrome();
    appStyle = el('style', { id: 'aether-studio-style' });
    document.head.append(appStyle);
    buildStudioDom();
    refreshTranslations();
    applyScheduleRules();
    mountToShell();

    mutObserver = new MutationObserver(records => {
      if (records?.some(r => [...(r.addedNodes || [])].some(n => n.nodeType === 1))) needsModeSync = true;
      if (!layoutTimer) {
        layoutTimer = setTimeout(() => { layoutTimer = 0; mountToShell(); }, 120);
      }
    });
    mutObserver.observe(document.getElementById('root') || document.body, { childList: true, subtree: true });

    refreshQuota();
    quotaPollTimer = setInterval(refreshQuota, 60000);
    on(window, 'resize', () => syncWorkspaceLayout());
    on(document, 'visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(previewRaf);
        previewRaf = 0;
      } else {
        renderMainFrame();
        syncWorkspaceLayout(true);
        refreshQuota();
        if (drawerOpen) queuePreviewCards(true);
      }
      scheduleAnimation();
    });
    on(reducedMotion, 'change', () => {
      if (reducedMotion.matches) {
        prefs.paused = true;
        applyAll();
        persistPrefs();
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
}
