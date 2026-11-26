/* Aether Workbench v1.0.0 | Copyright 2026 nomskii | SPDX-License-Identifier: Apache-2.0 */
;(() => {
  'use strict';
/**
 * Aether Studio â€” 65 All-Original High-Concept Theme Definitions
 * Copyright 2026 nomskii | SPDX-License-Identifier: Apache-2.0
 *
 * Zero clichÃ© wallpaper clones. Every theme is an original architectural, 3D holographic,
 * signal-processing, megastructure, mathematical, surreal, or editorial artwork.
 * Split: 42 Dark & 23 Light across 6 bespoke categories.
 */
const CATEGORIES = [
  { id: 'all', labelEn: 'All', labelId: 'Semua' },
  { id: 'holo', labelEn: '3D Holo', labelId: '3D Holo' },
  { id: 'signal', labelEn: 'Signal & Audio', labelId: 'Sinyal & Audio' },
  { id: 'megastruct', labelEn: 'Megastructures', labelId: 'Megastruktur' },
  { id: 'mathlab', labelEn: 'Math Lab', labelId: 'Lab Matematika' },
  { id: 'surreal', labelEn: 'Surreal', labelId: 'Surealis' },
  { id: 'editorial', labelEn: 'Editorial', labelId: 'Editorial' }
];

// Index 0..11 = 12-step density ramp; 12..21 = directional & accent glyphs: | - / \ ~ ^ v * o +
const EDGE_GLYPHS = '|-/\\~^v*o+';
const GLYPH_SETS = {
  ascii:    ' .Â·:-=+*x#%@' + EDGE_GLYPHS,
  braille:  ' â â ƒâ ‡â â Ÿâ ¿â¡¿â£¿â–Šâ–‰â–ˆ' + EDGE_GLYPHS,
  blocks:   ' Â·â–‘â–’â–“â–ˆâ–€â–„â–Œâ–â– â–ˆ' + EDGE_GLYPHS,
  katakana: ' ï½¡ï½¥ï½°+=*ï¾…ï¾“ï¾ï½¼#' + EDGE_GLYPHS,
  binary:   '  Â·010101101' + EDGE_GLYPHS,
  hex:      ' .013579ACEF' + EDGE_GLYPHS,
  math:     ' Â·âˆ˜âˆ™âˆ†âˆ‡âˆ‘âˆâˆ«â‰ˆâ‰ âˆž' + EDGE_GLYPHS,
  minimal:  '  Â·âˆ™â€¢â—¦â—‹â—Žâ—â—‰â¬¤â–ˆ' + EDGE_GLYPHS
};
const DENSITIES = {
  micro: 10,
  fine: 12,
  balanced: 15,
  bold: 19
};
function buildCustomGlyphRamp(text) {
  const clean = String(text || 'NOMSKII').replace(/\s+/g, '').slice(0, 16) || 'NOMSKII';
  let ramp = ' .Â·:';
  for (let i = 0; ramp.length < 12; i++) {
    ramp += clean[i % clean.length];
  }
  return ramp.slice(0, 12) + EDGE_GLYPHS;
}
const THEMES = [
  // ==================== 1. 3D HOLOGRAPHIC & GEOMETRY (12: 9 Dark, 3 Light) ====================
  {
    id: 'tesseract-4d', name: 'Tesseract 4D', cat: 'holo', light: false, gen: 'polytope4d',
    top: '#040714', bottom: '#0a132c', glow: '#38efff',
    chrome: '#070d20', panel: '#0a122b', card: '#132146', fg: '#ecfeff', muted: '#99c2dc', border: '#254a7c', accent: '#38efff',
    pal: ['#ffffff', '#7af5ff', '#22b8cf', '#6366f1', '#c084fc', '#172e5c'],
    cfg: { mode: 'tesseract', speed: 0.55, scale: 0.31 }
  },
  {
    id: 'torus-knot', name: 'Chromatic Torus Knot', cat: 'holo', light: false, gen: 'knot3d',
    top: '#080414', bottom: '#150a2a', glow: '#ff4ecd',
    chrome: '#0d071f', panel: '#120a28', card: '#211445', fg: '#fdf2ff', muted: '#cab0de', border: '#4c2c7a', accent: '#ff5cd6',
    pal: ['#ffffff', '#ff7ae0', '#a855f7', '#38bdf8', '#fbbf24', '#2a1654'],
    cfg: { p: 3, q: 7, radius: 0.25, tube: 0.062, speed: 0.5 }
  },
  {
    id: 'dna-helix', name: 'Bio-Helix Strand', cat: 'holo', light: false, gen: 'helix3d',
    top: '#021014', bottom: '#06242b', glow: '#10f5b8',
    chrome: '#04161c', panel: '#071d24', card: '#0f313b', fg: '#e6fff9', muted: '#94cfc4', border: '#1d5b66', accent: '#1ef5be',
    pal: ['#ffffff', '#6bffda', '#10d9a3', '#38bdf8', '#f472b6', '#0d3d47'],
    cfg: { turns: 3.2, rungs: 18, speed: 0.65 }
  },
  {
    id: 'mobius-strip', name: 'Infinite Mobius', cat: 'holo', light: false, gen: 'knot3d',
    top: '#090710', bottom: '#181129', glow: '#a78bfa',
    chrome: '#0e0b1a', panel: '#130f24', card: '#221c3d', fg: '#f4f0ff', muted: '#b8afd6', border: '#433875', accent: '#b39dfa',
    pal: ['#ffffff', '#d8b4fe', '#8b5cf6', '#38bdf8', '#f472b6', '#271e4a'],
    cfg: { mobius: true, radius: 0.27, speed: 0.45 }
  },
  {
    id: 'icosa-core', name: 'Geodesic Reactor', cat: 'holo', light: false, gen: 'polytope4d',
    top: '#0d0704', bottom: '#211108', glow: '#ff9b38',
    chrome: '#130a06', panel: '#1a0e08', card: '#2e1a10', fg: '#fff4e8', muted: '#d4b499', border: '#5c361c', accent: '#ffa94d',
    pal: ['#fffbe8', '#ffd166', '#ff922b', '#f76707', '#66d9e8', '#3d2210'],
    cfg: { mode: 'icosa', speed: 0.5, scale: 0.32 }
  },
  {
    id: 'gyroid-lattice', name: 'Gyroid Minimal Surface', cat: 'holo', light: false, gen: 'implicit3d',
    top: '#050c12', bottom: '#0d1e2b', glow: '#4dabf7',
    chrome: '#08121b', panel: '#0b1724', card: '#152a40', fg: '#ebf6ff', muted: '#9ec0db', border: '#264d73', accent: '#5cb8ff',
    pal: ['#f8fcff', '#94d2ff', '#3b9eff', '#1d6fa5', '#f783ac', '#112a42'],
    cfg: { mode: 'gyroid', freq: 8.5, speed: 0.4 }
  },
  {
    id: 'klein-manifold', name: 'Topology Manifold', cat: 'holo', light: false, gen: 'knot3d',
    top: '#060c10', bottom: '#102129', glow: '#2dd4bf',
    chrome: '#091318', panel: '#0c1920', card: '#162f3b', fg: '#ebfffa', muted: '#9cc9c4', border: '#245461', accent: '#38e8d0',
    pal: ['#ffffff', '#7bf5e6', '#20c997', '#339af0', '#fcc419', '#123842'],
    cfg: { p: 2, q: 5, radius: 0.26, tube: 0.055, speed: 0.42 }
  },
  {
    id: 'crystal-monolith', name: 'Obsidian Monolith', cat: 'holo', light: false, gen: 'polytope4d',
    top: '#06050b', bottom: '#141024', glow: '#e879f9',
    chrome: '#0a0812', panel: '#0f0c1c', card: '#1d1836', fg: '#faf0ff', muted: '#c2b0d4', border: '#443266', accent: '#e879f9',
    pal: ['#ffffff', '#f0abfc', '#c026d3', '#6366f1', '#38bdf8', '#1e1638'],
    cfg: { mode: 'obelisk', speed: 0.45, scale: 0.34 }
  },
  {
    id: 'prism-refraction', name: 'Newtonian Prism', cat: 'holo', light: false, gen: 'prismbeam',
    top: '#040407', bottom: '#0b0c14', glow: '#ffffff',
    chrome: '#07070c', panel: '#0b0c13', card: '#161826', fg: '#f8fafc', muted: '#a3adc2', border: '#323852', accent: '#60a5fa',
    pal: ['#ffffff', '#ff4d4d', '#ffa94d', '#ffe066', '#51cf66', '#339af0'],
    cfg: { dispersion: 1.0, speed: 0.55 }
  },
  {
    id: 'voxel-citadel', name: 'Isometric Voxel Spires', cat: 'holo', light: true, gen: 'isometric',
    top: '#e6eff7', bottom: '#f7fafc', glow: '#94c5f7',
    chrome: '#dce8f2', panel: '#f7fbff', card: '#edf4fa', fg: '#172a3a', muted: '#4e677d', border: '#adc5db', accent: '#2563eb',
    pal: ['#1e40af', '#3b82f6', '#93c5fd', '#f59e0b', '#ffffff', '#64748b'],
    cfg: { grid: 8, speed: 0.5 }
  },
  {
    id: 'chrono-astrolabe', name: 'Armillary Gimbal', cat: 'holo', light: true, gen: 'polytope4d',
    top: '#f7f1e3', bottom: '#ebe0c9', glow: '#e0b973',
    chrome: '#efe6d5', panel: '#fcf9f2', card: '#f4ede0', fg: '#2b2216', muted: '#695740', border: '#d4c2a5', accent: '#b47824',
    pal: ['#8c5814', '#c2852b', '#e0ab4f', '#2b4c7e', '#4a3b2c', '#d9c5a3'],
    cfg: { mode: 'armillary', speed: 0.4, scale: 0.33 }
  },
  {
    id: 'origami-polyhedra', name: 'Porcelain Polyhedra', cat: 'holo', light: true, gen: 'polytope4d',
    top: '#eef2ff', bottom: '#fdf2f8', glow: '#c7d2fe',
    chrome: '#e8edfc', panel: '#fafbff', card: '#f1f4fc', fg: '#1e2440', muted: '#565f82', border: '#c2cbe8', accent: '#4f46e5',
    pal: ['#4f46e5', '#ec4899', '#06b6d4', '#8b5cf6', '#334155', '#94a3b8'],
    cfg: { mode: 'icosa', speed: 0.35, scale: 0.29 }
  },

  // ==================== 2. SIGNAL, AUDIO & KINETIC TYPOGRAPHY (11: 7 Dark, 4 Light) ====================
  {
    id: 'joy-pulsar', name: 'Pulsar CP-1919 Ridges', cat: 'signal', light: false, gen: 'ridgelines',
    top: '#050508', bottom: '#0b0c12', glow: '#e2e8f0',
    chrome: '#08090e', panel: '#0c0d14', card: '#181a26', fg: '#f8fafc', muted: '#94a3b8', border: '#33384d', accent: '#38bdf8',
    pal: ['#ffffff', '#cbd5e1', '#38bdf8', '#818cf8', '#64748b', '#090a0f'],
    cfg: { lines: 20, amp: 0.12, speed: 0.75 }
  },
  {
    id: 'spectrum-eq', name: 'Mastering Spectrum', cat: 'signal', light: false, gen: 'equalizer',
    top: '#060812', bottom: '#0e1326', glow: '#22d3ee',
    chrome: '#090c1a', panel: '#0c1122', card: '#17203d', fg: '#eef6ff', muted: '#9cb0cf', border: '#2b3d69', accent: '#22d3ee',
    pal: ['#ffffff', '#22d3ee', '#34d399', '#fbbf24', '#f43f5e', '#1e293b'],
    cfg: { bars: 36, speed: 1.15 }
  },
  {
    id: 'bauhaus-kinetic', name: 'Bauhaus Construct', cat: 'signal', light: true, gen: 'constructivist',
    top: '#f5f0e6', bottom: '#ebe3d3', glow: '#e63946',
    chrome: '#ede6d8', panel: '#fbf9f4', card: '#f2ece0', fg: '#181818', muted: '#57534e', border: '#cfc6b6', accent: '#e63946',
    pal: ['#e63946', '#1d3557', '#f4a261', '#181818', '#457b9d', '#a89f91'],
    cfg: { speed: 0.45 }
  },
  {
    id: 'swiss-grid', name: 'Helvetica Modular Grid', cat: 'signal', light: true, gen: 'constructivist',
    top: '#f4f4f5', bottom: '#e4e4e7', glow: '#ef4444',
    chrome: '#ebebee', panel: '#fafafa', card: '#f0f0f3', fg: '#111113', muted: '#52525b', border: '#d4d4d8', accent: '#ef4444',
    pal: ['#111113', '#ef4444', '#3f3f46', '#71717a', '#2563eb', '#a1a1aa'],
    cfg: { swiss: true, speed: 0.35 }
  },
  {
    id: 'sonar-bathymetry', name: 'Abyssal Bathymetry', cat: 'signal', light: false, gen: 'topography',
    top: '#031117', bottom: '#06202b', glow: '#2dd4bf',
    chrome: '#05161e', panel: '#071c26', card: '#102e3d', fg: '#e6fffa', muted: '#8ec7c2', border: '#1d5361', accent: '#2dd4bf',
    pal: ['#ccfbf1', '#2dd4bf', '#0d9488', '#0284c7', '#f59e0b', '#134e4a'],
    cfg: { levels: 11, speed: 0.28 }
  },
  {
    id: 'morse-telegraph', name: 'Telemetry Ribbon', cat: 'signal', light: false, gen: 'telemetry',
    top: '#080b10', bottom: '#111824', glow: '#fbbf24',
    chrome: '#0b0f17', panel: '#0f1520', card: '#1b2538', fg: '#f8fafc', muted: '#94a3b8', border: '#334155', accent: '#fbbf24',
    pal: ['#fef3c7', '#fbbf24', '#38bdf8', '#34d399', '#64748b', '#1e293b'],
    cfg: { channels: 12, speed: 1.2 }
  },
  {
    id: 'vinyl-grooves', name: 'Mastering Lathe', cat: 'signal', light: false, gen: 'implicit3d',
    top: '#09080a', bottom: '#17141a', glow: '#f59e0b',
    chrome: '#0d0b0f', panel: '#121016', card: '#221e29', fg: '#faf5ff', muted: '#b8afc2', border: '#3f384a', accent: '#f59e0b',
    pal: ['#fffbeb', '#fbbf24', '#d97706', '#a855f7', '#52525b', '#27272a'],
    cfg: { mode: 'vinyl', speed: 0.7 }
  },
  {
    id: 'braille-symphony', name: 'Punched Pianola Score', cat: 'signal', light: true, gen: 'telemetry',
    top: '#faf3e3', bottom: '#efe4cc', glow: '#d97706',
    chrome: '#f2e9d5', panel: '#fdfaf3', card: '#f5ede0', fg: '#292116', muted: '#6b5b45', border: '#d6c7ae', accent: '#c25e1a',
    pal: ['#c25e1a', '#292116', '#2b6cb0', '#8c5828', '#9c8b73', '#d6c7ae'],
    cfg: { channels: 14, pianola: true, speed: 0.65 }
  },
  {
    id: 'smith-chart', name: 'RF Smith Chart', cat: 'signal', light: false, gen: 'epicycles',
    top: '#07120c', bottom: '#0c2116', glow: '#4ade80',
    chrome: '#091710', panel: '#0c1f15', card: '#163625', fg: '#ecfdf5', muted: '#94cbb0', border: '#245c3e', accent: '#4ade80',
    pal: ['#dcfce7', '#4ade80', '#22c55e', '#facc15', '#15803d', '#14532d'],
    cfg: { mode: 'smith', speed: 0.55 }
  },
  {
    id: 'ascii-fluid', name: 'Collider Vortex Plume', cat: 'signal', light: false, gen: 'topography',
    top: '#080614', bottom: '#160f2e', glow: '#ec4899',
    chrome: '#0c091d', panel: '#100c26', card: '#1f1845', fg: '#fdf2f8', muted: '#c4adc9', border: '#483275', accent: '#f472b6',
    pal: ['#ffffff', '#f472b6', '#c084fc', '#38bdf8', '#fb923c', '#2e1a5e'],
    cfg: { levels: 9, fluid: true, speed: 0.5 }
  },
  {
    id: 'seismograph-drum', name: 'Seismic Helicorder', cat: 'signal', light: true, gen: 'ridgelines',
    top: '#f8fafc', bottom: '#eef2f6', glow: '#0284c7',
    chrome: '#edf2f7', panel: '#ffffff', card: '#f1f5f9', fg: '#0f172a', muted: '#475569', border: '#cbd5e1', accent: '#0284c7',
    pal: ['#0f172a', '#dc2626', '#0284c7', '#475569', '#94a3b8', '#e2e8f0'],
    cfg: { lines: 18, amp: 0.06, speed: 0.6 }
  },

  // ==================== 3. FUTURISTIC MEGASTRUCTURES (11: 9 Dark, 2 Light) ====================
  {
    id: 'oneill-cylinder', name: 'ONeill Orbital Cylinder', cat: 'megastruct', light: false, gen: 'corridor3d',
    top: '#040d1a', bottom: '#0c2438', glow: '#67e8f9',
    chrome: '#071426', panel: '#0a1a30', card: '#142d4c', fg: '#ecfeff', muted: '#9ec5db', border: '#27517a', accent: '#38bdf8',
    pal: ['#ffffff', '#7dd3fc', '#34d399', '#fbbf24', '#3b82f6', '#1e3a5f'],
    cfg: { mode: 'cylinder', speed: 0.45 }
  },
  {
    id: 'tokamak-fusion', name: 'Tokamak Fusion Torus', cat: 'megastruct', light: false, gen: 'corridor3d',
    top: '#0f0419', bottom: '#260830', glow: '#f43f5e',
    chrome: '#150621', panel: '#1c092b', card: '#32124a', fg: '#fff0f6', muted: '#d4a6c4', border: '#63267a', accent: '#fb7185',
    pal: ['#ffffff', '#fda4af', '#f43f5e', '#c026d3', '#38bdf8', '#3b0a45'],
    cfg: { mode: 'tokamak', speed: 0.85 }
  },
  {
    id: 'quantum-chandelier', name: 'Quantum Cryostat', cat: 'megastruct', light: false, gen: 'chandelier',
    top: '#090704', bottom: '#1a1308', glow: '#fbbf24',
    chrome: '#0f0b06', panel: '#161008', card: '#291e10', fg: '#fffbeb', muted: '#d6be96', border: '#59411c', accent: '#fbbf24',
    pal: ['#fffbeb', '#fde047', '#f59e0b', '#b45309', '#38bdf8', '#42280b'],
    cfg: { stages: 5, speed: 0.5 }
  },
  {
    id: 'server-cathedral', name: 'Hyperscale Rack Aisle', cat: 'megastruct', light: false, gen: 'corridor3d',
    top: '#030812', bottom: '#081429', glow: '#00f5a0',
    chrome: '#050c1a', panel: '#081124', card: '#112142', fg: '#e8fff6', muted: '#95b8cf', border: '#214370', accent: '#00f5a0',
    pal: ['#ffffff', '#00f5a0', '#00d9f5', '#3b82f6', '#f59e0b', '#13284c'],
    cfg: { mode: 'racks', speed: 0.7 }
  },
  {
    id: 'silicon-wafer', name: 'Photolithography Die', cat: 'megastruct', light: false, gen: 'circuitdie',
    top: '#060a09', bottom: '#0e1a16', glow: '#10b981',
    chrome: '#09100e', panel: '#0c1613', card: '#162923', fg: '#ecfdf5', muted: '#98c4b5', border: '#245243', accent: '#34d399',
    pal: ['#fef08a', '#fbbf24', '#34d399', '#059669', '#38bdf8', '#13382c'],
    cfg: { speed: 0.85 }
  },
  {
    id: 'maglev-viaduct', name: 'Maglev Lightstream', cat: 'megastruct', light: false, gen: 'telemetry',
    top: '#070917', bottom: '#131836', glow: '#60a5fa',
    chrome: '#0a0d21', panel: '#0e122b', card: '#1a224d', fg: '#eff6ff', muted: '#a3b6db', border: '#31437a', accent: '#60a5fa',
    pal: ['#ffffff', '#93c5fd', '#3b82f6', '#f43f5e', '#fbbf24', '#1e2952'],
    cfg: { maglev: true, channels: 6, speed: 1.4 }
  },
  {
    id: 'orbital-elevator', name: 'Geostationary Tether', cat: 'megastruct', light: false, gen: 'chandelier',
    top: '#020612', bottom: '#0a1e3b', glow: '#38bdf8',
    chrome: '#040c1f', panel: '#07122b', card: '#10244d', fg: '#f0f9ff', muted: '#9cc2e0', border: '#244c80', accent: '#38bdf8',
    pal: ['#ffffff', '#7dd3fc', '#0284c7', '#fbbf24', '#818cf8', '#15325e'],
    cfg: { tether: true, speed: 0.75 }
  },
  {
    id: 'solar-sail', name: 'Photon Gossamer Sail', cat: 'megastruct', light: true, gen: 'polytope4d',
    top: '#fffbeb', bottom: '#e0f2fe', glow: '#fde047',
    chrome: '#f5f3e6', panel: '#fffdf7', card: '#f2f6fa', fg: '#1e293b', muted: '#59697d', border: '#cbd5e1', accent: '#d97706',
    pal: ['#d97706', '#f59e0b', '#0284c7', '#38bdf8', '#475569', '#ffffff'],
    cfg: { mode: 'sail', speed: 0.35, scale: 0.35 }
  },
  {
    id: 'dysonsphere-hex', name: 'Dyson Mirror Array', cat: 'megastruct', light: false, gen: 'quasicrystal',
    top: '#120902', bottom: '#291505', glow: '#ff922b',
    chrome: '#170c04', panel: '#1f1006', card: '#361d0c', fg: '#fff4e6', muted: '#d6b38e', border: '#613816', accent: '#ff922b',
    pal: ['#fff9db', '#ffd43b', '#ff922b', '#e8590c', '#5c3c1e', '#3b2109'],
    cfg: { symmetry: 6, freq: 24, speed: 0.35 }
  },
  {
    id: 'particle-collider', name: 'CERN Detector Tracks', cat: 'megastruct', light: false, gen: 'epicycles',
    top: '#030712', bottom: '#0a1429', glow: '#22d3ee',
    chrome: '#060c1c', panel: '#091126', card: '#132247', fg: '#f0f9ff', muted: '#9cb8d9', border: '#264678', accent: '#22d3ee',
    pal: ['#ffffff', '#22d3ee', '#f43f5e', '#facc15', '#a855f7', '#1e3a66'],
    cfg: { mode: 'collider', speed: 0.9 }
  },
  {
    id: 'solarpunk-terrace', name: 'Solarpunk Arcology', cat: 'megastruct', light: true, gen: 'isometric',
    top: '#dcfce7', bottom: '#fef9c3', glow: '#86efac',
    chrome: '#d9f5e0', panel: '#f7fee7', card: '#ecfccb', fg: '#143321', muted: '#466952', border: '#a3d9b4', accent: '#16a34a',
    pal: ['#15803d', '#22c55e', '#eab308', '#0284c7', '#ffffff', '#65a30d'],
    cfg: { grid: 7, speed: 0.4 }
  },

  // ==================== 4. ALGORITHMIC & MATH LAB (11: 8 Dark, 3 Light) ====================
  {
    id: 'penrose-quasicrystal', name: 'Penrose Quasicrystal', cat: 'mathlab', light: false, gen: 'quasicrystal',
    top: '#060417', bottom: '#120c30', glow: '#a855f7',
    chrome: '#0a0721', panel: '#0e0a2b', card: '#1c154d', fg: '#f5f0ff', muted: '#b9aee0', border: '#413280', accent: '#c084fc',
    pal: ['#ffffff', '#e879f9', '#a855f7', '#38bdf8', '#fbbf24', '#271b5e'],
    cfg: { symmetry: 5, freq: 34, speed: 0.4 }
  },
  {
    id: 'chladni-plate', name: 'Chladni Cymatics', cat: 'mathlab', light: false, gen: 'chladni',
    top: '#05080f', bottom: '#0d1424', glow: '#f59e0b',
    chrome: '#080c17', panel: '#0b1120', card: '#17223b', fg: '#fffbeb', muted: '#b0bdd1', border: '#2f4166', accent: '#fbbf24',
    pal: ['#fffbeb', '#fcd34d', '#f59e0b', '#38bdf8', '#64748b', '#1e293b'],
    cfg: { speed: 0.35 }
  },
  {
    id: 'fourier-epicycles', name: 'Fourier Epicycles', cat: 'mathlab', light: false, gen: 'epicycles',
    top: '#050914', bottom: '#0c162e', glow: '#38bdf8',
    chrome: '#080f21', panel: '#0b142b', card: '#16264c', fg: '#f0f9ff', muted: '#9ec0de', border: '#284a80', accent: '#38bdf8',
    pal: ['#ffffff', '#38bdf8', '#f472b6', '#fbbf24', '#34d399', '#1e3a6b'],
    cfg: { mode: 'fourier', speed: 0.6 }
  },
  {
    id: 'hex-truchet', name: 'Truchet Neon Labyrinth', cat: 'mathlab', light: false, gen: 'truchet',
    top: '#080412', bottom: '#160a29', glow: '#22d3ee',
    chrome: '#0c061c', panel: '#100924', card: '#201342', fg: '#f5f3ff', muted: '#bdb0d9', border: '#462e78', accent: '#22d3ee',
    pal: ['#ffffff', '#22d3ee', '#f43f5e', '#a855f7', '#facc15', '#2a1854'],
    cfg: { scale: 11, speed: 0.35 }
  },
  {
    id: 'voronoi-caustics', name: 'Refractive Caustics', cat: 'mathlab', light: true, gen: 'implicit3d',
    top: '#bae6fd', bottom: '#e0f7fa', glow: '#ffffff',
    chrome: '#c8eefc', panel: '#f2fbff', card: '#e3f6fc', fg: '#0c3547', muted: '#3b687d', border: '#8fd0e8', accent: '#0284c7',
    pal: ['#ffffff', '#0284c7', '#06b6d4', '#38bdf8', '#0e7490', '#bae6fd'],
    cfg: { mode: 'caustics', speed: 0.45 }
  },
  {
    id: 'mandelbrot-zoom', name: 'Cardioid Equipotential', cat: 'mathlab', light: false, gen: 'fractalset',
    top: '#03040f', bottom: '#0a0d29', glow: '#818cf8',
    chrome: '#06081a', panel: '#090c24', card: '#141a47', fg: '#eef2ff', muted: '#a5b4fc', border: '#313e85', accent: '#818cf8',
    pal: ['#ffffff', '#c7d2fe', '#818cf8', '#ec4899', '#2dd4bf', '#1e265c'],
    cfg: { speed: 0.35 }
  },
  {
    id: 'double-pendulum', name: 'Hamiltonian Phase Space', cat: 'mathlab', light: false, gen: 'topography',
    top: '#09070f', bottom: '#171126', glow: '#f472b6',
    chrome: '#0e0b17', panel: '#120e1f', card: '#221a38', fg: '#fdf2f8', muted: '#bfb2cf', border: '#47366b', accent: '#f472b6',
    pal: ['#ffffff', '#f9a8d4', '#ec4899', '#8b5cf6', '#38bdf8', '#2d1e4a'],
    cfg: { phase: true, speed: 0.45 }
  },
  {
    id: 'hyperbolic-poincare', name: 'Poincare Hyperbolic Disk', cat: 'mathlab', light: false, gen: 'quasicrystal',
    top: '#040d12', bottom: '#0a1f29', glow: '#38bdf8',
    chrome: '#07141c', panel: '#0a1a24', card: '#133042', fg: '#f0f9ff', muted: '#9ac2d4', border: '#23536e', accent: '#38bdf8',
    pal: ['#ffffff', '#7dd3fc', '#0ea5e9', '#eab308', '#f43f5e', '#143b52'],
    cfg: { poincare: true, speed: 0.4 }
  },
  {
    id: 'wave-packet', name: 'Quantum Wavefunction', cat: 'mathlab', light: false, gen: 'ridgelines',
    top: '#040814', bottom: '#0a142b', glow: '#34d399',
    chrome: '#070e1f', panel: '#0a1228', card: '#142347', fg: '#ecfdf5', muted: '#99c4bd', border: '#244d66', accent: '#34d399',
    pal: ['#ffffff', '#6ee7b7', '#10b981', '#38bdf8', '#a78bfa', '#15324a'],
    cfg: { wavepacket: true, lines: 9, speed: 0.85 }
  },
  {
    id: 'game-of-gliders', name: 'Automata Glider Fleet', cat: 'mathlab', light: false, gen: 'circuitdie',
    top: '#050807', bottom: '#0c1411', glow: '#4ade80',
    chrome: '#080e0c', panel: '#0b1310', card: '#152620', fg: '#ecfdf5', muted: '#95bfa9', border: '#234d3a', accent: '#4ade80',
    pal: ['#ffffff', '#86efac', '#22c55e', '#15803d', '#38bdf8', '#112e21'],
    cfg: { gliders: true, speed: 0.9 }
  },
  {
    id: 'golden-phyllotaxis', name: 'Fibonacci Phyllotaxis', cat: 'mathlab', light: true, gen: 'phyllotaxis',
    top: '#fefce8', bottom: '#f3e8ff', glow: '#fde047',
    chrome: '#f7f3e3', panel: '#fffef7', card: '#f7f2fa', fg: '#292136', muted: '#655878', border: '#d4c8e3', accent: '#ca8a04',
    pal: ['#ca8a04', '#eab308', '#7c3aed', '#db2777', '#059669', '#4c1d95'],
    cfg: { seeds: 150, speed: 0.35 }
  },

  // ==================== 5. SURREAL & ARTISTIC WORLDS (10: 6 Dark, 4 Light) ====================
  {
    id: 'eclipse-totality', name: 'Diamond Ring Totality', cat: 'surreal', light: false, gen: 'eclipse',
    top: '#020205', bottom: '#090914', glow: '#fff3c4',
    chrome: '#05050a', panel: '#080811', card: '#131426', fg: '#fffbeb', muted: '#a8b0c7', border: '#2e3352', accent: '#fde68a',
    pal: ['#ffffff', '#fef3c7', '#fcd34d', '#fb923c', '#818cf8', '#020205'],
    cfg: { speed: 0.4 }
  },
  {
    id: 'astral-hourglass', name: 'Chronos Stardust Glass', cat: 'surreal', light: false, gen: 'chandelier',
    top: '#080512', bottom: '#170d29', glow: '#fcd34d',
    chrome: '#0d081c', panel: '#110b24', card: '#211640', fg: '#fffbeb', muted: '#c4b4d9', border: '#473370', accent: '#fbbf24',
    pal: ['#ffffff', '#fde68a', '#f59e0b', '#c084fc', '#38bdf8', '#291a4d'],
    cfg: { hourglass: true, speed: 0.55 }
  },
  {
    id: 'kintsugi-porcelain', name: 'Kintsugi Gold Veins', cat: 'surreal', light: true, gen: 'kintsugi',
    top: '#faf8f5', bottom: '#efeae1', glow: '#eab308',
    chrome: '#f2ede4', panel: '#fcfbf9', card: '#f4f0e8', fg: '#26231e', muted: '#696256', border: '#d6cfc2', accent: '#ca8a04',
    pal: ['#b45309', '#eab308', '#fde047', '#44403c', '#a8a29e', '#d6d3d1'],
    cfg: { speed: 0.25 }
  },
  {
    id: 'prism-cathedral', name: 'Brutalist Sunbeam Hall', cat: 'surreal', light: false, gen: 'prismbeam',
    top: '#0a0a0c', bottom: '#17171c', glow: '#fde68a',
    chrome: '#0e0e12', panel: '#121217', card: '#202029', fg: '#fafaf9', muted: '#a8a29e', border: '#383845', accent: '#fbbf24',
    pal: ['#fffbeb', '#fde68a', '#d6d3d1', '#78716c', '#44403c', '#1c1917'],
    cfg: { brutalist: true, speed: 0.35 }
  },
  {
    id: 'mercury-ripples', name: 'Liquid Chrome Pool', cat: 'surreal', light: false, gen: 'implicit3d',
    top: '#090b10', bottom: '#161b24', glow: '#e2e8f0',
    chrome: '#0d1017', panel: '#11151f', card: '#1e2536', fg: '#f8fafc', muted: '#94a3b8', border: '#38445e', accent: '#cbd5e1',
    pal: ['#ffffff', '#e2e8f0', '#94a3b8', '#475569', '#38bdf8', '#1e293b'],
    cfg: { mode: 'mercury', speed: 0.55 }
  },
  {
    id: 'silk-aurora-veil', name: 'Iridescent Organza', cat: 'surreal', light: true, gen: 'ridgelines',
    top: '#fdf2f8', bottom: '#eef2ff', glow: '#f9a8d4',
    chrome: '#f9e8f3', panel: '#fffafc', card: '#f5f0fc', fg: '#331e36', muted: '#6e5273', border: '#dfc5e3', accent: '#db2777',
    pal: ['#db2777', '#9333ea', '#2563eb', '#0d9488', '#f472b6', '#c084fc'],
    cfg: { silk: true, lines: 14, speed: 0.45 }
  },
  {
    id: 'amber-inclusion', name: 'Fossilized Amber', cat: 'surreal', light: false, gen: 'implicit3d',
    top: '#170a02', bottom: '#381904', glow: '#f59e0b',
    chrome: '#1f0e03', panel: '#261205', card: '#40200a', fg: '#fffbeb', muted: '#d9b589', border: '#6e3b14', accent: '#f59e0b',
    pal: ['#fffbeb', '#fde047', '#f59e0b', '#d97706', '#92400e', '#451a03'],
    cfg: { mode: 'amber', speed: 0.3 }
  },
  {
    id: 'floating-archipelago', name: 'Levitating Monoliths', cat: 'surreal', light: true, gen: 'isometric',
    top: '#e0f2fe', bottom: '#f0fdf4', glow: '#7dd3fc',
    chrome: '#dcf0fa', panel: '#f7fcff', card: '#ebf7fc', fg: '#153040', muted: '#496a7d', border: '#9ecae0', accent: '#0284c7',
    pal: ['#0369a1', '#0ea5e9', '#10b981', '#64748b', '#ffffff', '#94a3b8'],
    cfg: { floating: true, grid: 6, speed: 0.35 }
  },
  {
    id: 'neon-topography', name: 'Wireframe Canyon Flight', cat: 'surreal', light: false, gen: 'ridgelines',
    top: '#080314', bottom: '#190830', glow: '#c026d3',
    chrome: '#0d051f', panel: '#120829', card: '#23114a', fg: '#fdf4ff', muted: '#c8abde', border: '#522882', accent: '#e879f9',
    pal: ['#ffffff', '#f0abfc', '#d946ef', '#38bdf8', '#f43f5e', '#2e1065'],
    cfg: { canyon: true, lines: 16, speed: 0.9 }
  },
  {
    id: 'rose-quartz-glass', name: 'Rose Quartz Caustics', cat: 'surreal', light: true, gen: 'implicit3d',
    top: '#ffe4e6', bottom: '#fae8ff', glow: '#fda4af',
    chrome: '#fce0e8', panel: '#fff7f9', card: '#fcedf3', fg: '#3f1d2b', muted: '#75485b', border: '#e5b8c9', accent: '#e11d48',
    pal: ['#e11d48', '#f43f5e', '#a855f7', '#fb7185', '#ffffff', '#fda4af'],
    cfg: { mode: 'caustics', speed: 0.35 }
  },

  // ==================== 6. EDITORIAL & PRECISION MINIMAL (10: 3 Dark, 7 Light) ====================
  {
    id: 'nomskii-signature', name: 'Nomskii Obsidian Pro', cat: 'editorial', light: false, gen: 'editorialgrid',
    top: '#04070d', bottom: '#09101d', glow: '#2bffa8',
    chrome: '#060b14', panel: '#09101d', card: '#121e36', fg: '#f0fdf9', muted: '#8da4bf', border: '#213859', accent: '#2bffa8',
    pal: ['#ffffff', '#2bffa8', '#38bdf8', '#64748b', '#334155', '#1e293b'],
    cfg: { signature: true, speed: 0.5 }
  },
  {
    id: 'linear-graphite', name: 'Graphite Spotlight', cat: 'editorial', light: false, gen: 'editorialgrid',
    top: '#09090b', bottom: '#121216', glow: '#818cf8',
    chrome: '#0c0c0f', panel: '#101014', card: '#1c1c24', fg: '#f4f4f5', muted: '#a1a1aa', border: '#2e2e3a', accent: '#818cf8',
    pal: ['#ffffff', '#a5b4fc', '#6366f1', '#52525b', '#3f3f46', '#27272a'],
    cfg: { speed: 0.35 }
  },
  {
    id: 'espresso-brass', name: 'Tourbillon Escapement', cat: 'editorial', light: false, gen: 'epicycles',
    top: '#120d0a', bottom: '#1f1610', glow: '#d99b4e',
    chrome: '#16100c', panel: '#1c140f', card: '#2e2219', fg: '#faf3eb', muted: '#c7b299', border: '#523d2b', accent: '#e0a458',
    pal: ['#fffbeb', '#eab308', '#ca8a04', '#a16207', '#78716c', '#44403c'],
    cfg: { mode: 'tourbillon', speed: 0.5 }
  },
  {
    id: 'alabaster-draft', name: 'Alabaster Architectural', cat: 'editorial', light: true, gen: 'editorialgrid',
    top: '#fafaf9', bottom: '#f0efec', glow: '#cbd5e1',
    chrome: '#f2f1ed', panel: '#ffffff', card: '#f5f4f0', fg: '#1c1917', muted: '#57534e', border: '#d6d3d1', accent: '#2563eb',
    pal: ['#1c1917', '#2563eb', '#64748b', '#94a3b8', '#0d9488', '#cbd5e1'],
    cfg: { speed: 0.3 }
  },
  {
    id: 'nord-frost-grid', name: 'Nordic Daylight Slate', cat: 'editorial', light: true, gen: 'editorialgrid',
    top: '#eceff4', bottom: '#e5e9f0', glow: '#88c0d0',
    chrome: '#e5e9f0', panel: '#f8fafc', card: '#edf2f7', fg: '#2e3440', muted: '#4c566a', border: '#cbd5e1', accent: '#5e81ac',
    pal: ['#2e3440', '#5e81ac', '#81a1c1', '#88c0d0', '#bf616a', '#aeb9cc'],
    cfg: { speed: 0.3 }
  },
  {
    id: 'paper-topography', name: 'Archival Sepia Map', cat: 'editorial', light: true, gen: 'topography',
    top: '#faf6ed', bottom: '#f0e8d8', glow: '#d6c4a5',
    chrome: '#f2eadb', panel: '#fdfbf7', card: '#f5efe2', fg: '#2c241b', muted: '#695a49', border: '#d9cbb5', accent: '#9c5a25',
    pal: ['#5c4732', '#8c6b4a', '#b08d6a', '#9c5a25', '#c4ab8e', '#dfd3be'],
    cfg: { levels: 10, speed: 0.22 }
  },
  {
    id: 'sage-botanica', name: 'Botanical Geometry', cat: 'editorial', light: true, gen: 'phyllotaxis',
    top: '#eef5ee', bottom: '#e2ede2', glow: '#a7d7a9',
    chrome: '#e4efe4', panel: '#f8fcf8', card: '#edf5ed', fg: '#1c3020', muted: '#4c6952', border: '#b5cfb8', accent: '#2f7a3e',
    pal: ['#1e562b', '#2f7a3e', '#5ca369', '#8cb86b', '#b58938', '#9ab89e'],
    cfg: { seeds: 110, speed: 0.28 }
  },
  {
    id: 'cobalt-cyanotype', name: 'Prussian Cyanotype', cat: 'editorial', light: true, gen: 'quasicrystal',
    top: '#e0f2fe', bottom: '#bae6fd', glow: '#38bdf8',
    chrome: '#d0ebfc', panel: '#f2faff', card: '#e3f3fc', fg: '#0c2d48', muted: '#365e7d', border: '#93c5fd', accent: '#0369a1',
    pal: ['#0c2d48', '#0369a1', '#0284c7', '#38bdf8', '#ffffff', '#7dd3fc'],
    cfg: { symmetry: 7, freq: 28, speed: 0.3 }
  },
  {
    id: 'titanium-mesh', name: 'Brushed Silver Matrix', cat: 'editorial', light: true, gen: 'truchet',
    top: '#f1f5f9', bottom: '#e2e8f0', glow: '#94a3b8',
    chrome: '#e8eef5', panel: '#f8fafc', card: '#eef2f6', fg: '#0f172a', muted: '#475569', border: '#cbd5e1', accent: '#0f172a',
    pal: ['#0f172a', '#334155', '#64748b', '#0284c7', '#94a3b8', '#cbd5e1'],
    cfg: { scale: 13, speed: 0.28 }
  },
  {
    id: 'terracotta-bauhaus', name: 'Terracotta Linen', cat: 'editorial', light: true, gen: 'constructivist',
    top: '#fbf3ec', bottom: '#f2e4d8', glow: '#e07a5f',
    chrome: '#f5e8dc', panel: '#fffaf5', card: '#f7ece2', fg: '#332018', muted: '#6e4f42', border: '#dec4b4', accent: '#c85a38',
    pal: ['#c85a38', '#3d405b', '#81b29a', '#e07a5f', '#332018', '#d4a373'],
    cfg: { speed: 0.32 }
  }
];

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
})();
