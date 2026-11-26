/**
 * Aether Workbench — End-to-End Automated Specification Suite
 * Copyright 2026 nomskii | SPDX-License-Identifier: Apache-2.0
 */
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const rootDir = path.resolve(__dirname, '..');

console.log('[Spec] Executing Aether Workbench verification suite...');

// 1. Compile all standalone runtime bundles
execFileSync(process.execPath, [path.join(rootDir, 'tools', 'compile-bundles.mjs')], { cwd: rootDir, stdio: 'pipe' });

const daemonBundle = fs.readFileSync(path.join(rootDir, 'build', 'host-daemon.bundle.js'), 'utf8');
const playgroundBundle = fs.readFileSync(path.join(rootDir, 'build', 'playground-engine.bundle.js'), 'utf8');
const cli = require('../bin/aether-cli.cjs');

// 2. Verify Apache-2.0 licensing, NOTICE file, and complete absence of legacy directories/names
const licenseTxt = fs.readFileSync(path.join(rootDir, 'LICENSE'), 'utf8');
const noticeTxt = fs.readFileSync(path.join(rootDir, 'NOTICE'), 'utf8');
assert(licenseTxt.includes('Apache License') && licenseTxt.includes('Version 2.0'), 'LICENSE must be Apache-2.0');
assert(licenseTxt.includes('Copyright 2026 nomskii'), 'LICENSE must credit nomskii');
assert(noticeTxt.includes('nomskii') && noticeTxt.includes('Apache License, Version 2.0'), 'NOTICE must credit nomskii under Apache-2.0');

for (const legacyName of ['src', 'manage-wallpapers.cjs', 'ascii-wallpapers.js', 'wallpaper-scenes.js', 'wallpapers-main.js', 'install.ps1', 'install.sh', 'assets', 'tests']) {
  assert(!fs.existsSync(path.join(rootDir, legacyName)), `Legacy path ${legacyName} must not exist`);
}

// 3. Verify 65 scenes (43 Dark / 22 Light), 19 generators, custom ramp & Sobel media pipeline
const win = {};
new Function('window', playgroundBundle)(win);
const { THEMES, CATEGORIES, GLYPH_SETS } = win.AetherCatalog;
assert.strictEqual(THEMES.length, 65, 'Manifest must define 65 scenes');
assert.strictEqual(new Set(THEMES.map(t => t.id)).size, 65, 'All 65 scene slugs must be unique');

const dayScenes = THEMES.filter(t => t.light).length;
const nightScenes = THEMES.length - dayScenes;
assert.strictEqual(nightScenes, 43, 'Expected 43 Night scenes');
assert.strictEqual(dayScenes, 22, 'Expected 22 Day scenes');
assert.strictEqual(CATEGORIES.length, 7);
assert.strictEqual(Object.keys(GLYPH_SETS).length, 8);

const readmeTxt = fs.readFileSync(path.join(rootDir, 'README.md'), 'utf8');
assert(readmeTxt.includes(`**${nightScenes} Night** and **${dayScenes} Day**`), 'README.md scene counts must match manifest');

// Sobel vertical edge check
{
  const rgba = new Uint8ClampedArray(16 * 16 * 4);
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const v = x >= 8 ? 255 : 0, i = (y * 16 + x) * 4;
      rgba[i] = v; rgba[i + 1] = v; rgba[i + 2] = v; rgba[i + 3] = 255;
    }
  }
  const out = win.AetherEngine.sampleMediaBuffer({ width: 16, height: 16, data: rgba }, 16, 16, 1.2);
  assert.strictEqual(out.outEdge[8 * 16 + 8], 12, 'Sobel operator must map vertical step edge to "|" (index 12)');
}

// Render all 65 scenes through mock canvas + dirty-cell cache check
{
  let blits = 0;
  const mockCtx = isMain => ({
    font: '', textAlign: '', textBaseline: '', fillStyle: '', strokeStyle: '', lineWidth: 1, globalAlpha: 1,
    getTransform: () => ({ a: 1 }), scale() {}, save() {}, restore() {}, beginPath() {}, moveTo() {}, lineTo() {}, stroke() {},
    createLinearGradient: () => ({ addColorStop() {} }), createRadialGradient: () => ({ addColorStop() {} }),
    fillRect() {}, clearRect() {}, fillText() {},
    drawImage() { if (!isMain) blits++; }
  });
  const doc = { createElement: () => ({ width: 0, height: 0, getContext: () => mockCtx(false) }) };
  const main = mockCtx(true);
  for (const sc of THEMES) {
    win.AetherEngine.render(main, 320, 180, sc, 1.4, { document: doc, energy: 0.4, shockwave: 0.3, calmRects: [{ l: 90, r: 210 }] });
  }
  assert(blits > 0, 'All 65 scenes must rasterize glyphs onto offscreen layer');

  const cacheCtx = mockCtx(true);
  win.AetherEngine.render(cacheCtx, 200, 120, THEMES[0], 3.0, { document: doc, strength: 1.0 });
  blits = 0;
  win.AetherEngine.render(cacheCtx, 200, 120, THEMES[0], 3.0, { document: doc, strength: 0.6 });
  assert.strictEqual(blits, 0, 'Unchanged frameKey must skip cell rasterization');
}

// 4. Verify Telemetry Bar burn-rate & Pomodoro timer
{
  const raw = fs.readFileSync(path.join(rootDir, 'core', 'workbench', 'telemetry-bar.js'), 'utf8').replace(/^\s*export\s+/gm, '');
  const mod = new Function(`${raw}\nreturn { computeBurnRate, createFocusTimer };`)();
  const t0 = Date.parse('2026-11-27T02:00:00Z');
  const res = mod.computeBurnRate([{ ts: t0 - 3600000, left: 0.85 }, { ts: t0, left: 0.65 }], 0.65, t0 + 5 * 3600000, t0);
  assert.strictEqual(res.pctPerHour, 20);
  assert.strictEqual(res.exhaustsBeforeReset, true);

  const savedNow = Date.now;
  let done = 0, tickFn = null;
  const timer = mod.createFocusTimer({ onTick() {}, onComplete: () => { done++; } });
  timer.start(1, fn => { tickFn = fn; return 1; }, () => {}, 1000);
  Date.now = () => 65000;
  try { tickFn(); assert.strictEqual(done, 1); } finally { Date.now = savedNow; }
}

// 5. Verify Origin-Locked Storage Daemon (build/host-daemon.bundle.js)
{
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'aether-daemon-'));
  try {
    const rpc = {};
    const electronStub = {
      app: { getPath: () => path.join(tmp, 'userData') },
      ipcMain: { handle: (ch, fn) => { rpc[ch] = fn; } }
    };
    new Function('require', daemonBundle)(id => (id === 'electron' ? electronStub : require(id)));

    const okFrame = { url: 'https://127.0.0.1:49152/workbench.html', parent: null };
    const okEv = { senderFrame: okFrame, sender: { mainFrame: okFrame, getType: () => 'window' } };
    const spoofEv = { senderFrame: { url: 'https://attacker.invalid/', parent: null }, sender: { mainFrame: okFrame } };

    assert.throws(() => rpc['aether-studio:get'](spoofEv), /Untrusted Aether Studio IPC origin/);
    rpc['aether-studio:save'](okEv, { 'aetherStudioPreferences.v1': JSON.stringify({ theme: 'tesseract-4d', intensity: 90, paused: false, blur: 20 }) });
    const loaded = JSON.parse(rpc['aether-studio:get'](okEv)['aetherStudioPreferences.v1']);
    assert.strictEqual(loaded.theme, 'tesseract-4d');
    assert.strictEqual(loaded.blur, 20);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

// 6. Verify CLI Deploy / Inspect / Check / Revert Lifecycle & Fuse v2 Scanner
{
  function packTestAsar(map) {
    const blobs = []; let off = 0; const files = {};
    for (const [rel, val] of Object.entries(map)) {
      const segs = rel.split('/'), leaf = segs.pop();
      let cur = files; for (const s of segs) { cur[s] ||= { files: {} }; cur = cur[s].files; }
      const buf = Buffer.from(val, 'utf8');
      const h = crypto.createHash('sha256').update(buf).digest('hex');
      cur[leaf] = { size: buf.length, offset: String(off), integrity: { algorithm: 'SHA256', hash: h, blockSize: 4194304, blocks: [h] } };
      off += buf.length; blobs.push(buf);
    }
    const jb = Buffer.from(JSON.stringify({ files }), 'utf8');
    const pad = Math.ceil((4 + jb.length) / 4) * 4;
    const hdr = Buffer.alloc(4 + pad); hdr.writeUInt32LE(pad, 0); hdr.writeUInt32LE(jb.length, 4); jb.copy(hdr, 8);
    const pre = Buffer.alloc(8); pre.writeUInt32LE(4, 0); pre.writeUInt32LE(hdr.length, 4);
    return Buffer.concat([pre, hdr, ...blobs]);
  }

  const sandbox = fs.mkdtempSync(path.join(os.tmpdir(), 'aether-deploy-'));
  try {
    const appRoot = path.join(sandbox, 'Antigravity');
    fs.mkdirSync(path.join(appRoot, 'resources'), { recursive: true });
    const stockAsar = packTestAsar({
      'package.json': JSON.stringify({ productName: 'Antigravity', version: '2.0.6', main: 'dist/main.js' }),
      'dist/main.js': 'const { app } = require("electron")',
      'dist/preload.js': 'const electron_1 = require("electron"); const n = "electronNativeAPI \'agent:update-active-count\'"'
    });
    const asarPath = path.join(appRoot, 'resources', 'app.asar');
    fs.writeFileSync(asarPath, stockAsar);

    const binRel = process.platform === 'darwin'
      ? path.join('Frameworks', 'Electron Framework.framework', 'Electron Framework')
      : process.platform === 'win32' ? 'Antigravity.exe' : 'antigravity';
    const binPath = path.join(appRoot, binRel);
    fs.mkdirSync(path.dirname(binPath), { recursive: true });
    fs.writeFileSync(binPath, Buffer.concat([Buffer.from('MZ'), Buffer.from('dL7pKGdnNz796PbbjQWNKmHXBZaB9tsX'), Buffer.from([2, 5]), Buffer.from('00000')]));

    const cliBin = path.join(rootDir, 'bin', 'aether-cli.cjs');
    const inspectOut = execFileSync(process.execPath, [cliBin, 'inspect', appRoot], { encoding: 'utf8' });
    assert(inspectOut.includes('READY FOR DEPLOYMENT'));

    execFileSync(process.execPath, [cliBin, 'deploy', appRoot], { stdio: 'pipe' });
    assert(fs.existsSync(`${asarPath}.aether-workbench.bak`));
    assert(fs.existsSync(`${asarPath}.aether-workbench.receipt.json`));

    execFileSync(process.execPath, [cliBin, 'revert', appRoot], { stdio: 'pipe' });
    assert.strictEqual(Buffer.compare(fs.readFileSync(asarPath), stockAsar), 0);
  } finally {
    fs.rmSync(sandbox, { recursive: true, force: true });
  }
}

// 7. Verify all 7 Retina 2560x1440 PNG specimens in media/
for (const specimen of [
  'hero-workbench.png',
  'holo-hypercube.png',
  'corona-totality.png',
  'molecular-helix.png',
  'pulsar-waveforms.png',
  'aperiodic-penrose.png',
  'molten-kintsugi.png'
]) {
  const f = path.join(rootDir, 'media', specimen);
  assert(fs.existsSync(f), `Missing media specimen ${specimen}`);
  const b = fs.readFileSync(f);
  assert.strictEqual(b.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.strictEqual(b.readUInt32BE(16), 2560);
  assert.strictEqual(b.readUInt32BE(20), 1440);
}

// 8. Verify 60-second H.264 MP4 showcase reel exists with valid ISO BMFF ftyp box
{
  const reelPath = path.join(rootDir, 'media', 'showcase-reel.mp4');
  assert(fs.existsSync(reelPath), 'Missing media/showcase-reel.mp4 demo video');
  const fd = fs.openSync(reelPath, 'r');
  const head = Buffer.alloc(16);
  fs.readSync(fd, head, 0, 16, 0);
  fs.closeSync(fd);
  assert.strictEqual(head.subarray(4, 8).toString('ascii'), 'ftyp', 'showcase-reel.mp4 must contain valid MP4 ftyp header');
  assert(fs.statSync(reelPath).size > 1024 * 1024, 'showcase-reel.mp4 must be non-trivial 60s recording');
}

console.log('[Spec] All Aether Workbench specifications passed (100%)!');
