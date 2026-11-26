/**
 * Aether Studio â€” Smart Quota Telemetry, Burn-Rate Predictor & Focus Timer
 * Copyright 2026 nomskii | SPDX-License-Identifier: Apache-2.0
 */

export function parseQuotaSummary(groups) {
  const winNames = { weekly: 'Weekly', '5h': '5-Hour' };
  return (groups || [])
    .map(g => {
      const buckets = (g?.buckets || [])
        .filter(b => b && (b.resetTime || 'remainingFraction' in b))
        .map(b => ({
          label: winNames[b.window] || String(b.displayName || 'Window'),
          left: Math.min(1, Math.max(0, Number(b.remainingFraction) || 0)),
          reset: Date.parse(b.resetTime) || 0
        }));
      const minLeft = buckets.length ? Math.min(...buckets.map(b => b.left)) : 1;
      const earliestReset = buckets.reduce((acc, b) => (b.reset && (!acc || b.reset < acc) ? b.reset : acc), 0);
      return {
        name: String(g?.displayName || 'Models'),
        info: String(g?.description || ''),
        buckets,
        left: minLeft,
        reset: earliestReset
      };
    })
    .filter(g => g.buckets.length > 0);
}

export function parseFallbackQuotaGroups(configs) {
  const map = new Map();
  for (const m of configs || []) {
    const q = m?.quotaInfo;
    if (!q || (!q.resetTime && !('remainingFraction' in q))) continue;
    const baseName = String(m.label || 'Model').replace(/\s*\((?:low|medium|high)\)$/i, '');
    const left = Math.min(1, Math.max(0, Number(q.remainingFraction) || 0));
    const reset = Date.parse(q.resetTime) || 0;
    const prev = map.get(baseName);
    if (!prev || left < prev.left) {
      map.set(baseName, {
        name: baseName,
        info: '',
        left,
        reset,
        buckets: [{ label: 'Limit', left, reset }]
      });
    }
  }
  return [...map.values()].sort((a, b) => a.left - b.left || a.name.localeCompare(b.name));
}

export function computeBurnRate(history, currentLeft, resetMs, nowMs = Date.now()) {
  if (!Array.isArray(history) || history.length < 2) {
    return { pctPerHour: 0, exhaustsBeforeReset: false, etaMinutes: null };
  }
  const first = history[0];
  const last = history[history.length - 1];
  const elapsedHours = (last.ts - first.ts) / 3600000;
  if (elapsedHours < 0.01) {
    return { pctPerHour: 0, exhaustsBeforeReset: false, etaMinutes: null };
  }
  const drop = Math.max(0, first.left - last.left);
  const pctPerHour = (drop * 100) / elapsedHours;
  if (pctPerHour < 0.2) {
    return { pctPerHour: 0, exhaustsBeforeReset: false, etaMinutes: null };
  }
  const hoursLeft = (currentLeft * 100) / pctPerHour;
  const etaMinutes = Math.round(hoursLeft * 60);
  const exhaustsBeforeReset = resetMs > nowMs ? nowMs + hoursLeft * 3600000 < resetMs : false;
  return { pctPerHour: Math.round(pctPerHour * 10) / 10, exhaustsBeforeReset, etaMinutes };
}

export function buildSparklinePoints(history, width = 64, height = 16) {
  if (!Array.isArray(history) || history.length < 2) {
    return `0,${height * 0.5} ${width},${height * 0.5}`;
  }
  return history
    .map((pt, idx) => {
      const x = ((idx / (history.length - 1)) * width).toFixed(1);
      const y = ((1 - Math.min(1, Math.max(0, pt.left))) * (height - 4) + 2).toFixed(1);
      return `${x},${y}`;
    })
    .join(' ');
}

export function createFocusTimer({ onTick, onComplete }) {
  let endTime = 0;
  let remainingMs = 0;
  let timerId = 0;
  let active = false;

  const stopInterval = (clearFn = clearInterval) => {
    if (timerId) {
      clearFn(timerId);
      timerId = 0;
    }
  };

  return {
    isActive: () => active,
    getRemainingSeconds: (now = Date.now()) => (active ? Math.max(0, Math.ceil((endTime - now) / 1000)) : 0),
    start(minutes, setIntervalFn = setInterval, clearIntervalFn = clearInterval, now = Date.now()) {
      stopInterval(clearIntervalFn);
      remainingMs = Math.max(1, minutes) * 60000;
      endTime = now + remainingMs;
      active = true;
      onTick?.(Math.ceil(remainingMs / 1000));
      timerId = setIntervalFn(() => {
        const leftSec = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
        onTick?.(leftSec);
        if (leftSec <= 0) {
          stopInterval(clearIntervalFn);
          active = false;
          onComplete?.();
        }
      }, 1000);
    },
    stop(clearIntervalFn = clearInterval) {
      stopInterval(clearIntervalFn);
      active = false;
      remainingMs = 0;
      onTick?.(0);
    }
  };
}
