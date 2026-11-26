/**
 * Aether Studio â€” Hardened Electron Main Process Storage Bridge
 * Copyright 2026 nomskii | SPDX-License-Identifier: Apache-2.0
 *
 * Isolates preferences in userData/aether-studio-preferences.json without touching
 * Antigravity's native configuration. Enforces strict top-frame localhost origin checks.
 */

const { app, ipcMain } = require('electron');
const fs = require('fs');
const path = require('path');

const PREF_KEY = 'aetherStudioPreferences.v1';
const ALLOWED_THEMES = new Set(['off', ...THEMES.map(t => t.id)]);
const ALLOWED_GLYPHS = new Set(['ascii', 'braille', 'blocks', 'katakana', 'binary', 'hex', 'math', 'minimal', 'custom']);
const ALLOWED_DENSITY = new Set(['micro', 'fine', 'balanced', 'bold']);

function prefsFilePath() {
  return path.join(app.getPath('userData'), 'aether-studio-preferences.json');
}

function verifyTrustedSender(event) {
  const frame = event?.senderFrame;
  const sender = event?.sender;
  if (
    !frame ||
    frame.parent ||
    (sender?.mainFrame && frame !== sender.mainFrame) ||
    sender?.getType?.() === 'webview' ||
    !/^https:\/\/127\.0\.0\.1:\d+\//.test(frame.url || '')
  ) {
    throw new Error('Untrusted Aether Studio IPC origin');
  }
}

function sanitizePreferences(rawStr) {
  if (typeof rawStr !== 'string' || rawStr.length > 4096) {
    throw new Error('Invalid Aether Studio payload size');
  }
  let parsed;
  try {
    parsed = JSON.parse(rawStr);
  } catch {
    throw new Error('Malformed Aether Studio JSON');
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Invalid Aether Studio preferences object');
  }
  if (!ALLOWED_THEMES.has(parsed.theme)) {
    throw new Error('Unknown Aether Studio theme identifier');
  }
  if (!Number.isFinite(parsed.intensity) || parsed.intensity < 10 || parsed.intensity > 100) {
    throw new Error('Invalid Aether Studio intensity range');
  }
  if (typeof parsed.paused !== 'boolean') {
    throw new Error('Invalid Aether Studio paused flag');
  }
  if (parsed.glyphs !== undefined && !ALLOWED_GLYPHS.has(parsed.glyphs)) {
    throw new Error('Invalid Aether Studio glyph mode');
  }
  if (parsed.density !== undefined && !ALLOWED_DENSITY.has(parsed.density)) {
    throw new Error('Invalid Aether Studio grid density');
  }

  const favorites = Array.isArray(parsed.favorites)
    ? parsed.favorites.filter(id => typeof id === 'string' && ALLOWED_THEMES.has(id)).slice(0, 65)
    : [];

  return {
    theme: parsed.theme,
    intensity: Math.round(parsed.intensity),
    speed: Number.isFinite(parsed.speed) ? Math.min(2.5, Math.max(0.25, Number(parsed.speed))) : 1,
    blur: Number.isFinite(parsed.blur) ? Math.min(36, Math.max(0, Math.round(parsed.blur))) : 12,
    chromeAlpha: Number.isFinite(parsed.chromeAlpha) ? Math.min(90, Math.max(10, Math.round(parsed.chromeAlpha))) : 32,
    customAccent: typeof parsed.customAccent === 'string' && /^#[0-9a-fA-F]{6}$/.test(parsed.customAccent) ? parsed.customAccent : '',
    paused: parsed.paused,
    recolor: parsed.recolor !== false,
    reactive: parsed.reactive !== false,
    cursorPhysics: Boolean(parsed.cursorPhysics),
    scanlines: Boolean(parsed.scanlines),
    fps60: parsed.fps60 !== false,
    glyphs: parsed.glyphs || 'ascii',
    customText: typeof parsed.customText === 'string' ? parsed.customText.slice(0, 16) : 'NOMSKII',
    density: parsed.density || 'balanced',
    quota: parsed.quota !== false,
    autoCycleMinutes: Number.isFinite(parsed.autoCycleMinutes) ? Math.max(0, Math.min(120, Math.round(parsed.autoCycleMinutes))) : 0,
    dayNight: Boolean(parsed.dayNight),
    lang: parsed.lang === 'id' ? 'id' : 'en',
    favorites
  };
}

ipcMain.handle('aether-studio:get', event => {
  verifyTrustedSender(event);
  try {
    return JSON.parse(fs.readFileSync(prefsFilePath(), 'utf8'));
  } catch {
    return {};
  }
});

ipcMain.handle('aether-studio:save', (event, payload) => {
  verifyTrustedSender(event);
  const raw = payload?.[PREF_KEY];
  const clean = sanitizePreferences(raw);
  const serialized = JSON.stringify({ [PREF_KEY]: JSON.stringify(clean) });

  const target = prefsFilePath();
  const tmp = `${target}.${process.pid}.${Date.now()}.${Math.random().toString(36).slice(2)}.tmp`;
  fs.mkdirSync(path.dirname(target), { recursive: true });
  try {
    fs.writeFileSync(tmp, serialized, 'utf8');
    fs.renameSync(tmp, target);
  } catch (err) {
    try { fs.unlinkSync(tmp); } catch {}
    throw err;
  }
  return true;
});
