#!/usr/bin/env node
/**
 * Aether Workbench — ASAR Deployment & Archive Inspector CLI
 * Copyright 2026 nomskii. Licensed under the Apache License, Version 2.0.
 *
 * Subcommands:
 *   deploy   (alias: install)   — Inject Aether Workbench into Antigravity's app.asar
 *   revert   (alias: uninstall) — Restore byte-verified stock app.asar backup
 *   inspect  (alias: doctor)    — Run 8-stage environment, fuse & archive diagnostics
 *   check    (alias: verify)    — Dry-run ASAR rebuild & multi-block SHA-256 validation
 *   state    (alias: status)    — Print current archive state
 *   catalog  (alias: list)      — List all 65 mathematical & holographic scenes
 */
'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const vm = require('vm');
const os = require('os');
const { execFileSync } = require('child_process');

const ROOT_DIR = path.resolve(__dirname, '..');
const SIGNATURE = '/* === NOMSKII AETHER WORKBENCH RUNTIME === */';
const CONFLICT_MARKERS = ['// BEGIN LOCAL ASCII WALLPAPERS'];
const ELECTRON_FUSE_MAGIC = Buffer.from('dL7pKGdnNz796PbbjQWNKmHXBZaB9tsX');
const HASH_BLOCK_BYTES = 4 * 1024 * 1024;

const digestHex = buf => crypto.createHash('sha256').update(buf).digest('hex');
const fileExists = p => {
  try { return fs.existsSync(p) && fs.statSync(p).isFile(); } catch { return false; }
};

function locateTargetAsar(hint) {
  const raw = hint || process.argv[3] || process.env.ANTIGRAVITY_ASAR || process.env.ANTIGRAVITY_APP_PATH;
  if (raw) {
    const abs = path.resolve(raw);
    if (fileExists(abs)) return abs;
    const sub = [
      path.join(abs, 'Contents', 'Resources', 'app.asar'),
      path.join(abs, 'resources', 'app.asar'),
      path.join(abs, 'app.asar')
    ].find(fileExists);
    if (sub) return sub;
    try {
      if (fs.existsSync(abs) && fs.statSync(abs).isDirectory()) return path.join(abs, 'app.asar');
    } catch {}
    return abs;
  }

  const search = process.platform === 'darwin'
    ? [
        '/Applications/Antigravity.app/Contents/Resources/app.asar',
        path.join(os.homedir(), 'Applications', 'Antigravity.app', 'Contents', 'Resources', 'app.asar')
      ]
    : process.platform === 'win32'
    ? [
        ...(process.env.LOCALAPPDATA ? [
          path.join(process.env.LOCALAPPDATA, 'Programs', 'antigravity', 'resources', 'app.asar'),
          path.join(process.env.LOCALAPPDATA, 'Programs', 'Antigravity', 'resources', 'app.asar')
        ] : []),
        ...(process.env.ProgramFiles ? [
          path.join(process.env.ProgramFiles, 'Antigravity', 'resources', 'app.asar'),
          path.join(process.env.ProgramFiles, 'antigravity', 'resources', 'app.asar')
        ] : [])
      ]
    : [
        '/opt/Antigravity/resources/app.asar',
        '/opt/antigravity/resources/app.asar',
        '/usr/lib/antigravity/resources/app.asar',
        '/usr/share/antigravity/resources/app.asar',
        path.join(os.homedir(), '.local', 'share', 'antigravity', 'resources', 'app.asar')
      ];

  return search.find(fs.existsSync) || search[0] || '';
}

const resolveAppRoot = asar => path.dirname(path.dirname(asar || ''));

function decodeAsarHeader(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 16 || buf.readUInt32LE(0) !== 4) {
    throw new Error('Malformed ASAR binary header');
  }
  const bodyOffset = 8 + buf.readUInt32LE(4);
  const strBytes = buf.readUInt32LE(12);
  if (bodyOffset < 16 || bodyOffset > buf.length || 16 + strBytes > bodyOffset) {
    throw new Error('Out-of-bounds ASAR header table');
  }
  return {
    tree: JSON.parse(buf.subarray(16, 16 + strBytes).toString('utf8')),
    bodyOffset
  };
}

function indexTree(tree) {
  const idx = new Map();
  (function walk(node, prefix) {
    for (const [k, v] of Object.entries(node.files || {})) {
      const p = prefix ? `${prefix}/${k}` : k;
      if (v.files) walk(v, p);
      else idx.set(p, v);
    }
  })(tree, '');
  return idx;
}

function extractUtf8Entry(buf, relPath) {
  const { tree, bodyOffset } = decodeAsarHeader(buf);
  const meta = indexTree(tree).get(relPath);
  if (!meta || meta.unpacked || meta.link) return null;
  const off = Number(meta.offset), sz = Number(meta.size);
  if (!Number.isFinite(off) || !Number.isFinite(sz) || off < 0 || sz < 0 || bodyOffset + off + sz > buf.length) {
    throw new Error(`Corrupted offset metadata for ${relPath}`);
  }
  return buf.subarray(bodyOffset + off, bodyOffset + off + sz).toString('utf8');
}

function scanFuseChunk(chunk, maxPos = chunk.length, tracker = { offFound: false, malformed: false }) {
  let cursor = 0;
  while ((cursor = chunk.indexOf(ELECTRON_FUSE_MAGIC, cursor)) >= 0 && cursor < maxPos) {
    const p = cursor + ELECTRON_FUSE_MAGIC.length;
    cursor++;
    if (p + 2 > chunk.length) { tracker.malformed = true; continue; }
    const ver = chunk[p], count = chunk[p + 1];
    if ((ver !== 1 && ver !== 2) || count <= 4 || p + 2 + count > chunk.length) {
      tracker.malformed = true;
      continue;
    }
    const asarFuse = chunk.subarray(p + 2, p + 2 + count).toString('latin1')[4];
    if (asarFuse === '1') return 'on';
    if (asarFuse === '0') tracker.offFound = true;
    else tracker.malformed = true;
  }
  return null;
}

function probeBinaryFuse(appRoot = resolveAppRoot(locateTargetAsar())) {
  const binPath = process.platform === 'darwin'
    ? path.join(appRoot, 'Frameworks', 'Electron Framework.framework', 'Electron Framework')
    : process.platform === 'win32'
    ? path.join(appRoot, 'Antigravity.exe')
    : [path.join(appRoot, 'antigravity'), path.join(appRoot, 'Antigravity')].find(fs.existsSync) || path.join(appRoot, 'antigravity');

  if (!fs.existsSync(binPath)) return 'unknown';
  const tracker = { offFound: false, malformed: false };
  let fd;
  try {
    fd = fs.openSync(binPath, 'r');
    const WINDOW = 4 * 1024 * 1024, TAIL = 512;
    const buf = Buffer.allocUnsafe(WINDOW + TAIL);
    let offset = 0;
    for (;;) {
      const n = fs.readSync(fd, buf, 0, buf.length, offset);
      if (n <= 0) break;
      const done = n < buf.length;
      const limit = done ? n : n - TAIL;
      if (scanFuseChunk(buf.subarray(0, n), limit, tracker) === 'on') return 'on';
      if (done) break;
      offset += limit;
    }
    return !tracker.malformed && tracker.offFound ? 'off' : 'unknown';
  } catch {
    return 'unknown';
  } finally {
    if (fd !== undefined) { try { fs.closeSync(fd); } catch {} }
  }
}

function validateCjsSyntax(src, label) {
  try {
    new vm.Script(`(function (exports, require, module, __filename, __dirname) {${src}\n})`, { filename: label });
    return true;
  } catch {
    return false;
  }
}

function loadCompiledPayloads() {
  const preloadFile = path.join(ROOT_DIR, 'build', 'workbench-preload.bundle.js');
  const daemonFile = path.join(ROOT_DIR, 'build', 'host-daemon.bundle.js');
  if (!fileExists(preloadFile) || !fileExists(daemonFile)) {
    const compiler = path.join(ROOT_DIR, 'tools', 'compile-bundles.mjs');
    if (fileExists(compiler)) execFileSync(process.execPath, [compiler], { stdio: 'ignore' });
  }
  if (!fileExists(preloadFile) || !fileExists(daemonFile)) {
    throw new Error('Compiled runtime bundles missing under build/. Run: npm run compile');
  }
  return {
    preloadBundle: fs.readFileSync(preloadFile, 'utf8'),
    daemonBundle: fs.readFileSync(daemonFile, 'utf8')
  };
}

function auditArchive(cleanBuf, preloadBundle, daemonBundle, appRoot = resolveAppRoot(locateTargetAsar())) {
  const blockers = [], notes = [];
  let pkg = {};
  try { pkg = JSON.parse(extractUtf8Entry(cleanBuf, 'package.json') || '{}'); } catch {}

  const preloadSrc = extractUtf8Entry(cleanBuf, 'dist/preload.js');
  const mainSrc = extractUtf8Entry(cleanBuf, 'dist/main.js');

  if (pkg.productName !== 'Antigravity') blockers.push('Target package.json does not belong to Antigravity');
  if (pkg.main !== 'dist/main.js') blockers.push('Unexpected main entry point in package.json');
  if (preloadSrc === null) blockers.push('dist/preload.js is absent or unpacked');
  if (mainSrc === null) blockers.push('dist/main.js is absent or unpacked');

  if (preloadSrc?.includes(SIGNATURE) || mainSrc?.includes(SIGNATURE)) {
    blockers.push('Aether Workbench is already present in app.asar without a matching receipt');
  }
  for (const foreign of CONFLICT_MARKERS) {
    if (preloadSrc?.includes(foreign) || mainSrc?.includes(foreign)) {
      blockers.push('Conflicting third-party modification detected in app.asar; revert to clean stock first');
    }
  }

  if (preloadSrc !== null && !validateCjsSyntax(`${preloadSrc}\n\n${SIGNATURE}\n;\n${preloadBundle}`, 'dist/preload.js')) {
    blockers.push('Combined dist/preload.js failed VM compilation check');
  }
  if (mainSrc !== null && !validateCjsSyntax(`${mainSrc}\n\n${SIGNATURE}\n;\n${daemonBundle}`, 'dist/main.js')) {
    blockers.push('Combined dist/main.js failed VM compilation check');
  }

  const fuse = probeBinaryFuse(appRoot);
  if (fuse === 'on') blockers.push('Embedded ASAR integrity fuse is active on this executable');
  else if (fuse === 'unknown' && process.platform === 'darwin') blockers.push('Unable to verify macOS Electron fuse state');
  else if (fuse === 'unknown') notes.push('Executable fuse table is packed/custom; atomic backup will be kept for instant revert');

  const capabilities = {
    ipc: Boolean(preloadSrc?.includes('const electron_1 = require("electron")')),
    overlay: Boolean(preloadSrc?.includes('electronNativeAPI')),
    agents: Boolean(preloadSrc?.includes("'agent:update-active-count'"))
  };

  return { version: pkg.version || 'unknown', fuse, capabilities, blockers, notes };
}

function buildPatchedAsar(cleanBuf, preloadBundle, daemonBundle) {
  const { tree, bodyOffset } = decodeAsarHeader(cleanBuf);
  const blobs = [];
  let cursor = 0;

  (function rewrite(node, prefix = '') {
    for (const [name, meta] of Object.entries(node.files || {})) {
      const rel = prefix ? `${prefix}/${name}` : name;
      if (meta.files) { rewrite(meta, rel); continue; }
      if (meta.unpacked || meta.link) continue;

      const off = Number(meta.offset), sz = Number(meta.size);
      let slice = cleanBuf.subarray(bodyOffset + off, bodyOffset + off + sz);
      if (rel === 'dist/preload.js' || rel === 'dist/main.js') {
        const extra = rel === 'dist/preload.js' ? preloadBundle : daemonBundle;
        slice = Buffer.concat([slice, Buffer.from(`\n\n${SIGNATURE}\n;\n`, 'utf8'), Buffer.from(extra, 'utf8')]);
        const bs = meta.integrity?.blockSize || HASH_BLOCK_BYTES;
        const blocks = [];
        for (let i = 0; i < slice.length; i += bs) blocks.push(digestHex(slice.subarray(i, i + bs)));
        meta.integrity = { algorithm: 'SHA256', hash: digestHex(slice), blockSize: bs, blocks };
      }
      meta.offset = String(cursor);
      meta.size = slice.length;
      cursor += slice.length;
      blobs.push(slice);
    }
  })(tree);

  const jsonBytes = Buffer.from(JSON.stringify(tree), 'utf8');
  const alignedLen = Math.ceil((4 + jsonBytes.length) / 4) * 4;
  const hdrBuf = Buffer.alloc(4 + alignedLen);
  hdrBuf.writeUInt32LE(alignedLen, 0);
  hdrBuf.writeUInt32LE(jsonBytes.length, 4);
  jsonBytes.copy(hdrBuf, 8);

  const preBuf = Buffer.alloc(8);
  preBuf.writeUInt32LE(4, 0);
  preBuf.writeUInt32LE(hdrBuf.length, 4);

  const packed = Buffer.concat([preBuf, hdrBuf, ...blobs]);

  // Verify every entry & SHA-256 block before returning
  const check = decodeAsarHeader(packed);
  (function verifyTree(node) {
    for (const meta of Object.values(node.files || {})) {
      if (meta.files) { verifyTree(meta); continue; }
      if (meta.unpacked || meta.link) continue;
      const part = packed.subarray(check.bodyOffset + Number(meta.offset), check.bodyOffset + Number(meta.offset) + meta.size);
      if (part.length !== meta.size) throw new Error('ASAR verification error: byte length mismatch');
      if (meta.integrity) {
        if (digestHex(part) !== meta.integrity.hash) throw new Error('ASAR verification error: file hash mismatch');
        if (Array.isArray(meta.integrity.blocks)) {
          const bs = meta.integrity.blockSize || HASH_BLOCK_BYTES;
          for (let i = 0, b = 0; i < part.length; i += bs, b++) {
            if (digestHex(part.subarray(i, i + bs)) !== meta.integrity.blocks[b]) {
              throw new Error('ASAR verification error: block hash mismatch');
            }
          }
        }
      }
    }
  })(check.tree);

  return packed;
}

function swapFileAtomically(dest, bytes) {
  const tmp = `${dest}.aether-swap.${process.pid}.${Date.now()}.${Math.random().toString(36).slice(2)}`;
  try {
    fs.writeFileSync(tmp, bytes);
    fs.renameSync(tmp, dest);
  } catch (err) {
    try { fs.unlinkSync(tmp); } catch {}
    if (err.code === 'EBUSY') throw new Error('Archive is locked by Antigravity. Quit the app completely (including system tray) and retry.');
    if (err.code === 'EACCES' || err.code === 'EPERM') {
      throw new Error(
        process.platform === 'win32'
          ? `Access denied writing ${dest}. Launch PowerShell as Administrator.`
          : `Access denied writing ${dest}. Re-run with sudo.`
      );
    }
    throw err;
  }
}

function loadReceiptJson(receiptFile, backupFile) {
  if (!fs.existsSync(receiptFile)) return null;
  try {
    const obj = JSON.parse(fs.readFileSync(receiptFile, 'utf8'));
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) throw new Error('bad');
    return obj;
  } catch {
    throw new Error(`Malformed receipt at ${receiptFile}; delete it or revert manually from ${backupFile}`);
  }
}

function normalizeVerb(raw) {
  const map = {
    install: 'deploy', deploy: 'deploy',
    uninstall: 'revert', restore: 'revert', revert: 'revert',
    doctor: 'inspect', inspect: 'inspect',
    verify: 'check', check: 'check',
    status: 'state', state: 'state',
    list: 'catalog', catalog: 'catalog'
  };
  return map[String(raw || 'state').toLowerCase()] || '';
}

function executeCli() {
  const verb = normalizeVerb(process.argv[2]);
  if (!verb) {
    throw new Error('Usage: node bin/aether-cli.cjs <deploy|revert|inspect|check|state|catalog> [target-path]');
  }

  if (verb === 'catalog') {
    const manifestPath = path.join(ROOT_DIR, 'core', 'catalog', 'scenes-manifest.js');
    const preloadPath = path.join(ROOT_DIR, 'build', 'workbench-preload.bundle.js');
    const src = fileExists(manifestPath) ? fs.readFileSync(manifestPath, 'utf8') : fs.readFileSync(preloadPath, 'utf8');
    const rows = [...src.matchAll(/id:\s*'([^']+)',\s*name:\s*'([^']+)',\s*cat:\s*'([^']+)',\s*light:\s*(true|false)/g)];
    console.log(`\n┌── Aether Workbench Scene Manifest (${rows.length} Scenes) ──┐\n`);
    const groups = {};
    for (const [, id, title, cat, isLight] of rows) {
      (groups[cat] ||= []).push(`${title.padEnd(26)} (${id}) [${isLight === 'true' ? 'Day' : 'Night'}]`);
    }
    for (const [cat, items] of Object.entries(groups)) {
      console.log(`  ◆ ${cat.toUpperCase()} (${items.length})`);
      for (const line of items) console.log(`    ├─ ${line}`);
      console.log('');
    }
    return;
  }

  const { preloadBundle, daemonBundle } = loadCompiledPayloads();
  const asar = locateTargetAsar();
  if (!asar || !fileExists(asar)) {
    throw new Error(`Could not locate Antigravity archive at: ${asar || '(none)'}`);
  }

  const backupFile = `${asar}.aether-workbench.bak`;
  const receiptFile = `${asar}.aether-workbench.receipt.json`;
  const diskBytes = fs.readFileSync(asar);
  const diskHash = digestHex(diskBytes);
  const receipt = loadReceiptJson(receiptFile, backupFile);

  if (verb === 'revert') {
    if (!receipt || !fileExists(backupFile)) throw new Error('No Aether Workbench backup archive found to revert.');
    if (diskHash === receipt.stockSha256) { console.log('[Aether] Archive is already at clean stock state.'); return; }
    if (diskHash !== receipt.deployedSha256) {
      throw new Error('Archive hash differs from deployed receipt (an app update likely replaced it already).');
    }
    const bakBytes = fs.readFileSync(backupFile);
    if (digestHex(bakBytes) !== receipt.stockSha256) throw new Error('Backup SHA-256 mismatch; aborting revert.');
    swapFileAtomically(asar, bakBytes);
    console.log(`[Aether] Reverted Antigravity ${receipt.appVersion || ''} to stock archive.`);
    return;
  }

  let stockBytes = diskBytes;
  let deploymentState = 'stock (unmodified)';
  if (receipt && diskHash === receipt.deployedSha256) {
    if (!fileExists(backupFile)) throw new Error('Workbench is deployed, but backup archive is missing.');
    stockBytes = fs.readFileSync(backupFile);
    if (digestHex(stockBytes) !== receipt.stockSha256) throw new Error('Backup SHA-256 verification failed.');
    deploymentState = `deployed (${receipt.timestamp})`;
  } else if (receipt && diskHash !== receipt.stockSha256) {
    deploymentState = 'overwritten by upstream app update';
  }

  const audit = auditArchive(stockBytes, preloadBundle, daemonBundle, resolveAppRoot(asar));

  if (verb === 'inspect') {
    console.log('\n┌── Aether Workbench Inspector · System & Binary Report ──┐\n');
    console.log(`  • Node Engine       : ${process.version} (${process.platform}/${process.arch})`);
    console.log(`  • Archive Target    : ${asar} (${(diskBytes.length / 1048576).toFixed(2)} MB)`);
    console.log(`  • Antigravity Build : v${audit.version}`);
    console.log(`  • Deployment State  : ${deploymentState}`);
    console.log(`  • Binary Fuse State : ${audit.fuse}`);
    console.log(`  • Bridge Hooks      : ipc=${audit.capabilities.ipc} | titlebar=${audit.capabilities.overlay} | telemetry=${audit.capabilities.agents}`);
    for (const n of audit.notes) console.log(`  • Advisory          : ${n}`);
    if (audit.blockers.length) {
      for (const b of audit.blockers) console.log(`  ✖ Blocker           : ${b}`);
      process.exitCode = 1;
    } else {
      console.log('\n  ✔ VERDICT: READY FOR DEPLOYMENT (`node bin/aether-cli.cjs deploy`)\n');
    }
    return;
  }

  for (const n of audit.notes) console.warn(`[Advisory] ${n}`);

  if (verb === 'state') {
    console.log(`Antigravity v${audit.version} — State: ${deploymentState}.`);
    console.log(audit.blockers.length ? `Blocked:\n - ${audit.blockers.join('\n - ')}` : 'Archive passed preflight checks.');
    return;
  }

  if (audit.blockers.length) {
    throw new Error(`Deployment aborted for Antigravity v${audit.version}:\n - ${audit.blockers.join('\n - ')}`);
  }

  const rebuilt = buildPatchedAsar(stockBytes, preloadBundle, daemonBundle);
  if (verb === 'check') {
    console.log(`[Aether] Dry-run repack & SHA-256 block audit succeeded for Antigravity v${audit.version}. Zero files touched.`);
    return;
  }

  if (diskHash === digestHex(rebuilt)) {
    console.log(`[Aether] Current deployment for Antigravity v${audit.version} is already up-to-date.`);
    return;
  }

  let wroteNewBak = false, archivedPriorBak = '', swappedAsar = false;
  try {
    if (fileExists(backupFile) && digestHex(fs.readFileSync(backupFile)) !== digestHex(stockBytes)) {
      const legacyName = `${backupFile}.${receipt?.appVersion || 'old'}-${Date.now()}`;
      fs.renameSync(backupFile, legacyName);
      archivedPriorBak = legacyName;
    }
    if (!fileExists(backupFile)) {
      fs.writeFileSync(backupFile, stockBytes, { flag: 'wx' });
      wroteNewBak = true;
    }
    const nextReceipt = {
      suite: 'Aether Workbench by nomskii',
      license: 'Apache-2.0',
      appVersion: audit.version,
      stockSha256: digestHex(stockBytes),
      deployedSha256: digestHex(rebuilt),
      timestamp: new Date().toISOString(),
      backupFile
    };
    swapFileAtomically(asar, rebuilt);
    swappedAsar = true;
    swapFileAtomically(receiptFile, JSON.stringify(nextReceipt, null, 2));
    console.log(`[Aether] Deployed Workbench into Antigravity v${audit.version}. Stock backup preserved at ${backupFile}`);
  } catch (err) {
    if (swappedAsar) { try { swapFileAtomically(asar, stockBytes); } catch {} }
    if (wroteNewBak) { try { fs.unlinkSync(backupFile); } catch {} }
    if (archivedPriorBak) { try { fs.renameSync(archivedPriorBak, backupFile); } catch {} }
    throw err;
  }
}

if (require.main === module) {
  try { executeCli(); } catch (err) { console.error(err.message); process.exitCode = 1; }
}

module.exports = {
  SIGNATURE,
  locateTargetAsar,
  decodeAsarHeader,
  probeBinaryFuse,
  auditArchive,
  buildPatchedAsar,
  swapFileAtomically,
  executeCli
};
