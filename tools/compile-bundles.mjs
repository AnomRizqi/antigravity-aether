#!/usr/bin/env node
/**
 * Aether Workbench — Standalone Module Compiler
 * Copyright 2026 nomskii. Licensed under the Apache License, Version 2.0.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const coreDir = path.join(rootDir, 'core');
const buildDir = path.join(rootDir, 'build');

function stripModuleSyntax(relPath) {
  const full = path.join(coreDir, relPath);
  return fs.readFileSync(full, 'utf8')
    .replace(/MIT License\./g, 'Licensed under Apache-2.0.')
    .replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, '')
    .replace(/^\s*export\s+(const|let|var|function|class)\s+/gm, '$1 ')
    .replace(/^\s*export\s*\{[^}]*\};?\s*$/gm, '')
    .trim();
}

export function compileAllBundles() {
  fs.mkdirSync(buildDir, { recursive: true });
  const header = `/* Aether Workbench v1.0.0 | Copyright 2026 nomskii | SPDX-License-Identifier: Apache-2.0 */`;

  const manifest = stripModuleSyntax('catalog/scenes-manifest.js');
  const pipeline = stripModuleSyntax('rasterizer/glyph-pipeline.js');
  const locales = stripModuleSyntax('workbench/locale-dict.js');
  const telemetry = stripModuleSyntax('workbench/telemetry-bar.js');
  const shellUi = stripModuleSyntax('workbench/studio-shell.js');
  const daemon = stripModuleSyntax('host-ipc/storage-daemon.js');

  const preloadOut = `${header}\n;(() => {\n  'use strict';\n${manifest}\n\n${pipeline}\n\n${locales}\n\n${telemetry}\n\n${shellUi}\n})();\n`;
  const daemonOut = `${header}\n;(() => {\n  'use strict';\n${manifest}\n\n${daemon}\n})();\n`;
  const playgroundOut = `${header}\n;(() => {\n  'use strict';\n${manifest}\n\n${pipeline}\n\n${locales}\n\n  if (typeof window !== 'undefined') {\n    window.AetherCatalog = { THEMES, CATEGORIES, GLYPH_SETS, DENSITIES, I18N };\n    window.AetherEngine = createAetherEngine({ THEMES, GLYPH_SETS, DENSITIES });\n  }\n})();\n`;

  const targets = [
    ['build/workbench-preload.bundle.js', preloadOut],
    ['build/host-daemon.bundle.js', daemonOut],
    ['build/playground-engine.bundle.js', playgroundOut]
  ];

  for (const [rel, src] of targets) {
    new vm.Script(src, { filename: rel });
    fs.writeFileSync(path.join(rootDir, rel), src, 'utf8');
  }

  return {
    preloadKb: (Buffer.byteLength(preloadOut) / 1024).toFixed(1),
    daemonKb: (Buffer.byteLength(daemonOut) / 1024).toFixed(1),
    playgroundKb: (Buffer.byteLength(playgroundOut) / 1024).toFixed(1)
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const s = compileAllBundles();
  console.log(`[Aether Compiler] Built workbench-preload (${s.preloadKb} KB), host-daemon (${s.daemonKb} KB), playground-engine (${s.playgroundKb} KB)`);
}
