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
 * Aether Studio â€” 3D Holographic, Signal, Megastructure & Mathematical Engine
 * Copyright 2026 nomskii | SPDX-License-Identifier: Apache-2.0
 *
 * 19 completely original mathematical & 3D rasterized scene generators:
 * polytope4d, knot3d, helix3d, implicit3d, prismbeam, isometric,
 * ridgelines, equalizer, constructivist, topography, telemetry,
 * epicycles, corridor3d, chandelier, circuitdie, quasicrystal,
 * chladni, truchet, fractalset, phyllotaxis, eclipse, kintsugi, editorialgrid.
 */
function createAetherEngine({ THEMES, GLYPH_SETS, DENSITIES }) {
  const EDGE_CHARS = '|-/\\~^v*o+';
  const MAX_ATLASES = 40;
  const ALPHA_STEPS = [0.40, 0.65, 0.86, 1.0];
  const MASK_DIM = [0.24, 0.50, 0.74, 1.0];
  const SOLID_RAMP = [4, 6, 8, 9, 10, 11, 7, 5];

  function hash2(x, y) {
    let h = Math.imul(x | 0, 0x27d4eb2d) ^ Math.imul(y | 0, 0x165667b1);
    h = Math.imul(h ^ (h >>> 15), 0x85ebca6b);
    return ((h ^ (h >>> 13)) >>> 0) / 4294967296;
  }

  const clamp01 = v => (v < 0 ? 0 : v > 1 ? 1 : v);
  const smooth = t => t * t * (3 - 2 * t);
  const smoothstep = (a, b, v) => smooth(clamp01((v - a) / (b - a || 1e-6)));
  const mod = (v, m) => ((v % m) + m) % m;

  function valueNoise(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y);
    const u = smooth(x - xi), v = smooth(y - yi);
    const n00 = hash2(xi, yi), n10 = hash2(xi + 1, yi);
    const n01 = hash2(xi, yi + 1), n11 = hash2(xi + 1, yi + 1);
    return n00 + (n10 - n00) * u + (n01 - n00) * v + (n00 - n10 - n01 + n11) * u * v;
  }

  function fbm(x, y) {
    return (
      valueNoise(x, y) * 0.56 +
      valueNoise(x * 2.05 + 11.3, y * 2.05 + 7.9) * 0.29 +
      valueNoise(x * 4.11 + 3.7, y * 4.11 + 23.1) * 0.15
    );
  }

  let vCellId = 0;
  function voronoiDist(x, y, s) {
    const gx = x / s, gy = y / s;
    const ix = Math.floor(gx), iy = Math.floor(gy);
    let d1 = 99, d2 = 99, bestId = 0;
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const cx = ix + dx, cy = iy + dy;
        const px = cx + hash2(cx, cy), py = cy + hash2(cy + 29, cx + 13);
        const d = (gx - px) * (gx - px) + (gy - py) * (gy - py);
        if (d < d1) { d2 = d1; d1 = d; bestId = hash2(cx * 7 + 3, cy * 17 + 5); }
        else if (d < d2) d2 = d;
      }
    }
    vCellId = bestId;
    return (Math.sqrt(d2) - Math.sqrt(d1)) * s * 0.5;
  }

  function distToSegment(px, py, ax, ay, bx, by) {
    const vx = bx - ax, vy = by - ay;
    const wx = px - ax, wy = py - ay;
    const lenSq = vx * vx + vy * vy || 1e-6;
    const t = clamp01((wx * vx + wy * vy) / lenSq);
    return Math.hypot(px - (ax + t * vx), py - (ay + t * vy));
  }

  function angleGlyph(dx, dy) {
    const a = mod((Math.atan2(dy, dx) * 180) / Math.PI, 180);
    return (a < 22.5 || a >= 157.5) ? 13 : a < 67.5 ? 15 : a < 112.5 ? 12 : 14;
  }

  function resolveGlyphString(glyphKey, customText) {
    if (glyphKey === 'custom') {
      const clean = String(customText || 'NOMSKII').replace(/\s+/g, '').slice(0, 16) || 'NOMSKII';
      let ramp = ' .Â·:';
      for (let i = 0; ramp.length < 12; i++) ramp += clean[i % clean.length];
      return ramp.slice(0, 12) + EDGE_CHARS;
    }
    return GLYPH_SETS[glyphKey] || GLYPH_SETS.ascii;
  }

  // Precomputed 4D Hypercube 16 vertices & 32 edges
  const TESS_VERTS = [];
  for (let i = 0; i < 16; i++) {
    TESS_VERTS.push([(i & 1) ? 1 : -1, (i & 2) ? 1 : -1, (i & 4) ? 1 : -1, (i & 8) ? 1 : -1]);
  }
  const TESS_EDGES = [];
  for (let i = 0; i < 16; i++) {
    for (let b = 0; b < 4; b++) {
      const j = i ^ (1 << b);
      if (i < j) TESS_EDGES.push([i, j, b]);
    }
  }

  // Golden-ratio Icosahedron 12 vertices & 30 edges
  const PHI = 1.6180339887;
  const ICOSA_RAW = [
    [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
    [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
    [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1]
  ].map(([x, y, z]) => { const L = Math.hypot(x, y, z); return [x / L, y / L, z / L]; });
  const ICOSA_EDGES = [];
  for (let i = 0; i < 12; i++) {
    for (let j = i + 1; j < 12; j++) {
      const d = Math.hypot(ICOSA_RAW[i][0] - ICOSA_RAW[j][0], ICOSA_RAW[i][1] - ICOSA_RAW[j][1], ICOSA_RAW[i][2] - ICOSA_RAW[j][2]);
      if (d < 1.15) ICOSA_EDGES.push([i, j]);
    }
  }

  // Per-frame precomputed projection cache for fast O(1)/O(E) per-cell queries
  let framePre = { tag: '', segs: [], pts: [] };

  function prepare3DGeometry(genName, cfg, t, A) {
    const tag = `${genName}|${cfg.mode || ''}|${cfg.p || 0}|${t.toFixed(3)}|${A.toFixed(3)}`;
    if (framePre.tag === tag) return;
    framePre = { tag, segs: [], pts: [] };
    const spd = t * (cfg.speed || 0.5);
    const cx = A * 0.54, cy = 0.49;
    const sc = cfg.scale || 0.31;

    const rot3D = (x, y, z, ax, ay, az) => {
      let y1 = y * Math.cos(ax) - z * Math.sin(ax), z1 = y * Math.sin(ax) + z * Math.cos(ax);
      let x2 = x * Math.cos(ay) + z1 * Math.sin(ay), z2 = -x * Math.sin(ay) + z1 * Math.cos(ay);
      let x3 = x2 * Math.cos(az) - y1 * Math.sin(az), y3 = x2 * Math.sin(az) + y1 * Math.cos(az);
      const persp = 2.4 / (2.9 - z2);
      return [cx + x3 * sc * persp, cy + y3 * sc * persp, z2];
    };

    if (genName === 'polytope4d') {
      if (cfg.mode === 'tesseract') {
        const c1 = Math.cos(spd * 0.7), s1 = Math.sin(spd * 0.7);
        const c2 = Math.cos(spd * 0.45), s2 = Math.sin(spd * 0.45);
        const proj = TESS_VERTS.map(([x, y, z, w]) => {
          // 4D XW and YZ plane rotations
          const xw = x * c1 - w * s1, ww = x * s1 + w * c1;
          const yz = y * c2 - z * s2, zz = y * s2 + z * c2;
          const wPersp = 1.65 / (2.5 - ww * 0.65);
          return rot3D(xw * wPersp * 0.65, yz * wPersp * 0.65, zz * wPersp * 0.65, 0.45, spd * 0.35, 0.2);
        });
        for (const [a, b, dim] of TESS_EDGES) {
          framePre.segs.push([proj[a][0], proj[a][1], proj[b][0], proj[b][1], dim, (proj[a][2] + proj[b][2]) * 0.5]);
        }
        for (const p of proj) framePre.pts.push(p);
      } else if (cfg.mode === 'icosa' || cfg.mode === 'sail' || cfg.mode === 'obelisk') {
        const verts = cfg.mode === 'obelisk'
          ? [[0, -1.25, 0], [0.42, 0.2, 0.42], [-0.42, 0.2, 0.42], [-0.42, 0.2, -0.42], [0.42, 0.2, -0.42], [0, 1.15, 0]]
          : ICOSA_RAW;
        const edges = cfg.mode === 'obelisk'
          ? [[0, 1], [0, 2], [0, 3], [0, 4], [5, 1], [5, 2], [5, 3], [5, 4], [1, 2], [2, 3], [3, 4], [4, 1]]
          : ICOSA_EDGES;
        const proj = verts.map(([x, y, z]) => rot3D(x, y, z, spd * 0.45, spd * 0.7, 0.25));
        edges.forEach(([a, b], idx) => {
          framePre.segs.push([proj[a][0], proj[a][1], proj[b][0], proj[b][1], idx % 4, (proj[a][2] + proj[b][2]) * 0.5]);
        });
        for (const p of proj) framePre.pts.push(p);
      }
    } else if (genName === 'knot3d') {
      const N = 84;
      const p = cfg.p || 3, q = cfg.q || 7;
      const pts = [];
      for (let i = 0; i <= N; i++) {
        const u = (i / N) * Math.PI * 2;
        let x, y, z;
        if (cfg.mobius) {
          const r = 0.85 + 0.32 * Math.cos(u * 0.5);
          x = r * Math.cos(u);
          y = r * Math.sin(u);
          z = 0.42 * Math.sin(u * 0.5);
        } else {
          const r = 0.68 + 0.28 * Math.cos(q * u);
          x = r * Math.cos(p * u);
          y = r * Math.sin(p * u);
          z = 0.36 * Math.sin(q * u);
        }
        pts.push(rot3D(x, y, z, 0.55 + Math.sin(spd * 0.4) * 0.25, spd * 0.65, spd * 0.25));
      }
      for (let i = 0; i < N; i++) {
        framePre.segs.push([pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], i % 5, pts[i][2]]);
      }
    } else if (genName === 'helix3d') {
      const rungs = cfg.rungs || 18;
      let prevA = null, prevB = null;
      for (let k = 0; k <= rungs; k++) {
        const yf = -0.38 + (k / rungs) * 0.76;
        const ang = (k / rungs) * Math.PI * (cfg.turns || 3.2) * 2 - spd * 1.4;
        const rad = 0.16;
        const zA = Math.sin(ang), zB = -zA;
        const pA = [cx + rad * Math.cos(ang), cy + yf, zA];
        const pB = [cx - rad * Math.cos(ang), cy + yf, zB];
        framePre.pts.push([pA[0], pA[1], zA, 0], [pB[0], pB[1], zB, 3]);
        framePre.segs.push([pA[0], pA[1], pB[0], pB[1], k % 2 ? 2 : 4, 0]);
        if (prevA) {
          framePre.segs.push([prevA[0], prevA[1], pA[0], pA[1], 1, zA]);
          framePre.segs.push([prevB[0], prevB[1], pB[0], pB[1], 3, zB]);
        }
        prevA = pA; prevB = pB;
      }
    }
  }

  // ==================== 19 ALL-ORIGINAL SCENE GENERATORS ====================
  const GENERATORS = {
    polytope4d(x, y, t, A, cfg, cell, i, j) {
      if (cfg.mode === 'armillary') {
        const cx = A * 0.54, cy = 0.49;
        const dx = x - cx, dy = y - cy;
        const spd = t * (cfg.speed || 0.4);
        for (let rIdx = 0; rIdx < 5; rIdx++) {
          const R = 0.10 + rIdx * 0.058;
          const ang = spd * (rIdx % 2 ? 0.5 : -0.4) + rIdx * 0.8;
          const ux = dx * Math.cos(ang) + dy * Math.sin(ang);
          const uy = (-dx * Math.sin(ang) + dy * Math.cos(ang)) * (1.2 + rIdx * 0.35);
          const d = Math.abs(Math.hypot(ux, uy) - R);
          if (d < cell.ch * 0.7) {
            cell.solid = rIdx === 0 || d < cell.ch * 0.35 ? 1 : 0;
            cell.v = 0.92;
            cell.c = rIdx % 4;
            cell.g = angleGlyph(-uy, ux);
            return;
          }
        }
        if (Math.hypot(dx, dy) < 0.028) { cell.solid = 1; cell.c = 0; }
        return;
      }

      prepare3DGeometry('polytope4d', cfg, t, A);
      for (const p of framePre.pts) {
        if (Math.hypot(x - p[0], y - p[1]) < 0.015) {
          cell.solid = 1;
          cell.c = 0;
          return;
        }
      }
      let bestD = 99, bestCol = 1, bestZ = 0, bestDx = 1, bestDy = 0;
      for (const [ax, ay, bx, by, col, z] of framePre.segs) {
        const d = distToSegment(x, y, ax, ay, bx, by);
        if (d < bestD) { bestD = d; bestCol = (col % 4) + 1; bestZ = z; bestDx = bx - ax; bestDy = by - ay; }
      }
      const thick = cell.ch * (bestZ > 0 ? 0.82 : 0.52);
      if (bestD < thick) {
        cell.solid = bestZ > 0.25 && bestD < thick * 0.55 ? 1 : 0;
        cell.v = bestZ > 0 ? 0.96 : 0.58;
        cell.c = bestCol;
        cell.g = angleGlyph(bestDx, bestDy);
        return;
      }
      if (bestD < 0.026) {
        cell.v = (1 - bestD / 0.026) * 0.38;
        cell.c = bestCol;
        return;
      }
      if (hash2(i, j) > 0.988) { cell.v = 0.35; cell.c = 4; cell.g = 1; }
    },

    knot3d(x, y, t, A, cfg, cell) {
      prepare3DGeometry('knot3d', cfg, t, A);
      const tube = cfg.tube || 0.056;
      let bestZ = -99, hitD = 99, hitCol = 0, hitDx = 1, hitDy = 0;
      for (const [ax, ay, bx, by, col, z] of framePre.segs) {
        if (Math.min(ax, bx) - tube > x || Math.max(ax, bx) + tube < x) continue;
        if (Math.min(ay, by) - tube > y || Math.max(ay, by) + tube < y) continue;
        const d = distToSegment(x, y, ax, ay, bx, by);
        const effTube = tube * (0.82 + 0.25 * (z + 1));
        if (d < effTube && z > bestZ) {
          bestZ = z; hitD = d / effTube; hitCol = col; hitDx = bx - ax; hitDy = by - ay;
        }
      }
      if (bestZ > -90) {
        const spec = Math.sqrt(Math.max(0, 1 - hitD * hitD));
        cell.solid = spec > 0.62 ? 1 : 0;
        cell.v = 0.35 + 0.65 * spec;
        cell.c = spec > 0.86 ? 0 : (hitCol % 4) + 1;
        cell.g = angleGlyph(hitDx, hitDy);
      }
    },

    helix3d(x, y, t, A, cfg, cell, i, j) {
      prepare3DGeometry('helix3d', cfg, t, A);
      for (const [px, py, z, c] of framePre.pts) {
        const r = z > 0 ? 0.022 : 0.015;
        if (Math.hypot(x - px, y - py) < r) {
          cell.solid = 1;
          cell.c = z > 0.3 ? 0 : c + 1;
          return;
        }
      }
      for (const [ax, ay, bx, by, c, z] of framePre.segs) {
        const d = distToSegment(x, y, ax, ay, bx, by);
        if (d < cell.ch * 0.72) {
          cell.v = z >= 0 ? 0.92 : 0.52;
          cell.c = c;
          cell.g = angleGlyph(bx - ax, by - ay);
          return;
        }
      }
      // Floating molecular bokeh spores
      for (let k = 0; k < 18; k++) {
        const bx = mod(hash2(k, 2) * A + t * 0.02, A);
        const by = mod(hash2(k, 5) - t * 0.03 * (0.5 + hash2(k, 8)), 1);
        if (Math.hypot(x - bx, y - by) < cell.ch * 0.7) {
          cell.v = 0.55; cell.c = k % 2 ? 2 : 3; cell.g = 20; return;
        }
      }
      if (i % 6 === 0 && j % 4 === 0) { cell.v = 0.18; cell.c = 5; cell.g = 1; }
    },

    implicit3d(x, y, t, A, cfg, cell) {
      const spd = t * (cfg.speed || 0.45);
      if (cfg.mode === 'vinyl' || cfg.mode === 'mercury') {
        const cx = A * 0.54, cy = 0.5;
        const dx = x - cx, dy = y - cy, r = Math.hypot(dx, dy);
        if (cfg.mode === 'vinyl') {
          if (r < 0.04) { cell.solid = 1; cell.c = 1; return; }
          if (r < 0.12) { cell.solid = 1; cell.c = 2; return; }
          if (r < 0.43) {
            const ang = Math.atan2(dy, dx);
            const sheen = Math.pow(Math.abs(Math.cos(ang * 2 - spd * 0.8)), 6);
            const groove = 0.5 + 0.5 * Math.sin(r * 210 - spd * 3);
            cell.v = 0.2 + sheen * 0.75 * groove;
            cell.c = sheen > 0.65 ? 0 : sheen > 0.3 ? 1 : 4;
            cell.g = angleGlyph(-dy, dx);
          }
          return;
        }
        // Liquid chrome ripples
        const wave = Math.sin(r * 42 - spd * 4) * Math.exp(-r * 1.4) + 0.5 * Math.sin(Math.hypot(dx + 0.25, dy - 0.1) * 36 - spd * 3.2);
        const v = 0.5 + 0.5 * wave;
        if (v > 0.52) {
          cell.solid = v > 0.86 ? 1 : 0;
          cell.v = v;
          cell.c = v > 0.85 ? 0 : v > 0.7 ? 1 : 2;
        }
        return;
      }

      if (cfg.mode === 'caustics' || cfg.mode === 'amber') {
        const d = voronoiDist(x + 0.04 * Math.sin(y * 5 + spd), y + 0.04 * Math.cos(x * 5 - spd * 0.8), 0.14);
        const ridge = Math.exp(-d * 48);
        if (ridge > 0.18) {
          cell.solid = ridge > 0.78 ? 1 : 0;
          cell.v = Math.min(1, ridge * 1.15);
          cell.c = ridge > 0.75 ? 0 : ridge > 0.45 ? 1 : 2;
        }
        return;
      }

      // 3D Triply Periodic Gyroid: sin(X)cos(Y) + sin(Y)cos(Z) + sin(Z)cos(X)
      const f = cfg.freq || 8.5;
      const X = x * f, Y = y * f, Z = spd * 1.4;
      const g = Math.sin(X) * Math.cos(Y) + Math.sin(Y) * Math.cos(Z) + Math.sin(Z) * Math.cos(X);
      const band = 1 - Math.abs(g) * 2.2;
      if (band > 0.08) {
        cell.solid = band > 0.76 ? 1 : 0;
        cell.v = band;
        cell.c = g > 0 ? (band > 0.7 ? 0 : 1) : (band > 0.7 ? 4 : 2);
      }
    },

    prismbeam(x, y, t, A, cfg, cell, i, j) {
      const spd = t * (cfg.speed || 0.45);
      if (cfg.brutalist) {
        // Diagonal volumetric sunbeam piercing dark architectural hall + floating motes
        const beamCenter = 0.18 * A + y * 0.62;
        const hw = 0.09 + y * 0.14;
        const dist = Math.abs(x - beamCenter);
        if (dist < hw) {
          const inten = (1 - dist / hw) * (0.45 + 0.55 * fbm(x * 6, y * 6 - spd * 0.3));
          cell.v = Math.min(1, inten);
          cell.c = inten > 0.65 ? 0 : 1;
          if (hash2(i, j + Math.floor(spd * 3)) > 0.96) { cell.solid = 1; cell.c = 0; }
        } else if (x > A * 0.78 || y > 0.88) {
          cell.solid = 1; cell.c = 4;
        }
        return;
      }

      // Equilateral Glass Prism at center splitting incoming white laser into 5 rainbow beams
      const cx = A * 0.48, cy = 0.52, R = 0.18;
      const dy = y - cy, dx = x - cx;
      const inTri = dy > -R * 0.85 && dy < R * 0.65 && Math.abs(dx) < (dy + R * 0.85) * 0.68;
      if (inTri) {
        const edge = Math.abs(Math.abs(dx) - (dy + R * 0.85) * 0.68) < 0.012 || Math.abs(dy - R * 0.65) < 0.012;
        cell.solid = edge ? 1 : 0;
        cell.v = edge ? 1 : 0.45;
        cell.c = edge ? 0 : 5;
        return;
      }
      // Incoming white beam from left
      const inY = cy + 0.05 - (cx - 0.06 - x) * 0.12;
      if (x < cx - 0.04 && Math.abs(y - inY) < 0.011) {
        cell.solid = 1; cell.c = 0; return;
      }
      // Dispersed rainbow fan to the right
      if (x > cx + 0.04) {
        const rx = x - (cx + 0.04);
        for (let b = 0; b < 5; b++) {
          const slope = -0.24 + b * 0.13 + 0.015 * Math.sin(spd * 2 + b);
          const by = cy - 0.02 + rx * slope;
          if (Math.abs(y - by) < 0.013 + rx * 0.018) {
            cell.solid = rx < 0.35 ? 1 : 0;
            cell.v = 0.92;
            cell.c = b + 1;
            return;
          }
        }
      }
    },

    isometric(x, y, t, A, cfg, cell) {
      const spd = t * (cfg.speed || 0.45);
      const N = cfg.grid || 7;
      const tileW = 0.13, tileH = 0.068;
      const cx = A * 0.52, base = cfg.floating ? 0.44 : 0.62;

      for (let gx = 0; gx < N; gx++) {
        for (let gy = 0; gy < N; gy++) {
          if (cfg.floating && hash2(gx, gy) < 0.38) continue;
          const isoX = cx + (gx - gy) * tileW * 0.5;
          const wave = 0.5 + 0.5 * Math.sin(spd * 1.6 - Math.hypot(gx - N * 0.5, gy - N * 0.5) * 0.85);
          const h = 0.05 + 0.16 * wave;
          const isoY = base + (gx + gy - N) * tileH * 0.5 - h;
          const dx = x - isoX, dy = y - isoY;
          // Diamond top cap
          if (Math.abs(dx) / (tileW * 0.5) + Math.abs(dy) / (tileH * 0.5) < 1) {
            cell.solid = 1;
            cell.c = wave > 0.78 ? 3 : 2;
            return;
          }
          // Left & right extruded vertical faces
          if (Math.abs(dx) < tileW * 0.5 && dy > 0 && dy < h + (tileH * 0.5) * (1 - Math.abs(dx) / (tileW * 0.5))) {
            if (dy > (tileH * 0.5) * (1 - Math.abs(dx) / (tileW * 0.5))) {
              cell.solid = 1;
              cell.c = dx < 0 ? 1 : 0;
              return;
            }
          }
        }
      }
    },

    ridgelines(x, y, t, A, cfg, cell) {
      const spd = t * (cfg.speed || 0.7);
      const count = cfg.lines || 18;
      if (cfg.wavepacket) {
        const env = Math.exp(-Math.pow((x - A * 0.5) / (A * 0.28), 2));
        const re = env * Math.cos(x * 38 - spd * 5) * 0.22;
        const im = env * Math.sin(x * 38 - spd * 5) * 0.22;
        if (Math.abs(y - (0.5 - re)) < cell.ch * 0.85) { cell.solid = 1; cell.c = 1; return; }
        if (Math.abs(y - (0.5 - im)) < cell.ch * 0.75) { cell.v = 0.85; cell.c = 3; cell.g = 16; return; }
        if (Math.abs(y - (0.5 - env * 0.22)) < cell.ch * 0.6 || Math.abs(y - (0.5 + env * 0.22)) < cell.ch * 0.6) {
          cell.v = 0.55; cell.c = 0; cell.g = 13;
        }
        return;
      }

      // Pulsar CP-1919 / Silk / Canyon occluded horizon ridgelines (front-to-back occlusion!)
      for (let k = count - 1; k >= 0; k--) {
        const q = k / (count - 1);
        const baseY = 0.20 + q * 0.66;
        const centerBell = cfg.canyon
          ? (0.04 + 0.16 * Math.pow(Math.abs(x - A * 0.5) / (A * 0.5), 1.4))
          : cfg.silk
            ? 0.09
            : 0.015 + 0.14 * Math.exp(-Math.pow((x - A * 0.52) / (A * 0.19), 2));
        const elev = centerBell * (0.55 + 0.45 * fbm(x * 7.5 + k * 1.7, k * 2.3 - spd * 0.8)) * (0.6 + 0.4 * Math.sin(x * 16 - spd * 2 + k));
        const lineY = baseY - elev;
        if (y >= lineY - cell.ch * 0.75 && y < lineY + 0.048) {
          if (y < lineY + cell.ch * 0.85) {
            cell.solid = k % 3 === 0 ? 1 : 0;
            cell.v = 0.96;
            cell.c = elev > 0.07 ? 0 : (k % 4) + 1;
            cell.g = 16;
          } else {
            // Occlude ridges behind this foreground ridge!
            cell.v = 0; cell.solid = 0; cell.g = 0;
          }
          return;
        }
      }
    },

    equalizer(x, y, t, A, cfg, cell) {
      const spd = t * (cfg.speed || 1.1);
      const bars = cfg.bars || 36;
      const margin = A * 0.08;
      if (x < margin || x > A - margin) return;
      const u = (x - margin) / (A - margin * 2);
      const b = Math.floor(u * bars);
      const frac = u * bars - b;
      if (frac > 0.74) return;

      const energy = 1 + 0.45 * cell.energy;
      const h = clamp01((0.15 + 0.48 * valueNoise(b * 0.45, spd * 1.4) + 0.22 * Math.sin(b * 0.35 - spd * 3.2)) * energy) * 0.52;
      const floor = 0.68;
      if (y < floor && y > floor - h) {
        const seg = mod((floor - y) * 38, 1);
        if (seg < 0.76) {
          const ratio = (floor - y) / 0.52;
          cell.solid = 1;
          cell.c = ratio > 0.75 ? 4 : ratio > 0.5 ? 3 : ratio > 0.25 ? 2 : 1;
        }
        return;
      }
      // Peak-hold cap
      const peak = floor - h - 0.025 - 0.02 * Math.abs(Math.sin(spd + b));
      if (Math.abs(y - peak) < cell.ch * 0.6) { cell.solid = 1; cell.c = 0; return; }
      // Floor reflection
      if (y > floor + 0.01 && y < floor + h * 0.42) {
        cell.v = (1 - (y - floor) / (h * 0.42)) * 0.45;
        cell.c = 1;
        cell.g = 13;
      }
    },

    constructivist(x, y, t, A, cfg, cell) {
      const spd = t * (cfg.speed || 0.4);
      if (cfg.swiss) {
        if (mod(x, 0.22) < cell.cw * 0.7 || mod(y, 0.22) < cell.ch * 0.7) {
          cell.v = 0.38; cell.c = 3; cell.g = mod(x, 0.22) < cell.cw * 0.7 ? 12 : 13; return;
        }
        const cx = A * 0.62, cy = 0.48, r = Math.hypot(x - cx, y - cy);
        const sweep = mod(Math.atan2(y - cy, x - cx) - spd, Math.PI * 2);
        if (r > 0.16 && r < 0.28 && sweep < 2.2) { cell.solid = 1; cell.c = 1; return; }
        if (Math.abs(r - 0.32) < 0.008) { cell.solid = 1; cell.c = 0; }
        return;
      }
      // Bauhaus kinetic geometric composition
      const c1 = Math.hypot(x - A * (0.34 + 0.04 * Math.sin(spd)), y - 0.46);
      if (c1 < 0.21 && c1 > 0.13) { cell.solid = 1; cell.c = 0; return; }
      const rx = (x - A * 0.66) * Math.cos(0.45) + (y - 0.52) * Math.sin(0.45);
      const ry = -(x - A * 0.66) * Math.sin(0.45) + (y - 0.52) * Math.cos(0.45);
      if (Math.abs(rx) < 0.24 && Math.abs(ry) < 0.045) { cell.solid = 1; cell.c = 1; return; }
      if (Math.hypot(x - A * 0.66, y - (0.34 + 0.04 * Math.cos(spd * 1.2))) < 0.085) { cell.solid = 1; cell.c = 2; return; }
      if (Math.abs(x + y * 0.7 - A * 0.75) < 0.008) { cell.solid = 1; cell.c = 3; }
    },

    topography(x, y, t, A, cfg, cell) {
      const spd = t * (cfg.speed || 0.35);
      let field;
      if (cfg.phase) {
        // Hamiltonian pendulum phase space: E = 0.5*v^2 - cos(theta)
        const theta = (x - A * 0.5) * 6.5;
        const vel = (y - 0.5) * 5.2;
        field = (0.5 * vel * vel - Math.cos(theta + spd * 0.7)) * 2.2;
      } else if (cfg.fluid) {
        const d1 = Math.hypot(x - A * 0.38, y - 0.5), d2 = Math.hypot(x - A * 0.62, y - 0.5);
        field = fbm(x * 3.5 + Math.sin(d1 * 10 - spd), y * 3.5 + Math.cos(d2 * 10 - spd)) * (cfg.levels || 9);
      } else {
        field = fbm(x * 2.6 + spd * 0.12, y * 2.6 - spd * 0.08) * (cfg.levels || 10);
      }
      const frac = Math.abs(field - Math.round(field));
      const major = Math.round(field) % 3 === 0;
      if (frac < (major ? 0.085 : 0.048)) {
        cell.solid = major && frac < 0.04 ? 1 : 0;
        cell.v = major ? 0.95 : 0.62;
        cell.c = Math.abs(Math.round(field)) % 5;
        cell.g = 16;
      }
    },

    telemetry(x, y, t, A, cfg, cell, i, j) {
      const spd = t * (cfg.speed || 1.1);
      if (cfg.maglev) {
        // Sleek elevated viaduct + high-speed light streaks
        if (Math.abs(y - 0.62) < 0.016) { cell.solid = 1; cell.c = 5; return; }
        if (y > 0.63 && mod(x, 0.28) < 0.028) { cell.solid = 1; cell.c = 5; return; }
        for (let tr = 0; tr < 3; tr++) {
          const ty = 0.575 - tr * 0.022;
          const head = mod(spd * (1.1 + tr * 0.35) + tr * 0.7, A + 0.8) - 0.4;
          const d = head - x;
          if (d > 0 && d < 0.48 && Math.abs(y - ty) < cell.ch * 0.7) {
            cell.solid = d < 0.06 ? 1 : 0;
            cell.v = 1 - d / 0.48;
            cell.c = d < 0.06 ? 0 : tr + 1;
            cell.g = 13;
            return;
          }
        }
        return;
      }

      const chCount = cfg.channels || 12;
      const lane = Math.floor(y * (chCount + 4)) - 2;
      if (lane >= 0 && lane < chCount) {
        const ly = (lane + 2.5) / (chCount + 4);
        if (Math.abs(y - ly) < cell.ch * 0.55) {
          const dir = cfg.pianola ? 1 : (lane % 2 ? 1 : -1);
          const slot = Math.floor((x + spd * 0.22 * dir) * 26);
          const h = hash2(slot, lane * 13 + 7);
          if (h > 0.48) {
            cell.solid = h > 0.78 ? 1 : 0;
            cell.v = 0.9;
            cell.c = lane % 4;
            cell.g = h > 0.65 ? 13 : 20;
          }
        }
      }
      if (i % 10 === 0 && j % 3 === 0) { cell.v = 0.2; cell.c = 4; cell.g = 12; }
    },

    epicycles(x, y, t, A, cfg, cell) {
      const spd = t * (cfg.speed || 0.55);
      const cx = A * 0.54, cy = 0.5;
      const dx = x - cx, dy = y - cy, r = Math.hypot(dx, dy);

      if (cfg.mode === 'smith') {
        if (Math.abs(r - 0.38) < 0.007 || Math.abs(dy) < 0.004 && r < 0.38) { cell.solid = 1; cell.c = 1; return; }
        for (const cr of [0.10, 0.19, 0.28]) {
          if (Math.abs(Math.hypot(x - (cx + 0.38 - cr), dy) - cr) < 0.006 && r < 0.38) { cell.v = 0.75; cell.c = 2; return; }
        }
        const lx = cx + 0.24 * Math.cos(spd * 1.3) * Math.sin(spd * 0.5), ly = cy + 0.24 * Math.sin(spd * 1.3);
        if (Math.hypot(x - lx, y - ly) < 0.018) { cell.solid = 1; cell.c = 3; }
        return;
      }

      if (cfg.mode === 'collider') {
        for (const ring of [0.12, 0.25, 0.38]) {
          if (Math.abs(r - ring) < 0.005) { cell.v = 0.45; cell.c = 5; cell.g = 1; }
        }
        for (let k = 0; k < 14; k++) {
          const curv = (hash2(k, 1) - 0.5) * 2.8;
          const a0 = hash2(k, 2) * 6.28 + spd * 0.25;
          const prog = mod(spd * 0.8 + hash2(k, 3), 1);
          if (r < prog * 0.42) {
            const targetA = a0 + curv * r;
            const diff = Math.abs(Math.atan2(Math.sin(Math.atan2(dy, dx) - targetA), Math.cos(Math.atan2(dy, dx) - targetA)));
            if (diff * r < 0.007) {
              cell.solid = Math.abs(r - prog * 0.42) < 0.02 ? 1 : 0;
              cell.v = 0.92;
              cell.c = (k % 4) + 1;
              return;
            }
          }
        }
        return;
      }

      // Fourier Epicycles / Horology Tourbillon
      let ex = cx, ey = cy;
      const radii = [0.16, 0.085, 0.048, 0.026];
      const freqs = [1, -3, 5, -7];
      for (let k = 0; k < radii.length; k++) {
        const R = radii[k];
        if (Math.abs(Math.hypot(x - ex, y - ey) - R) < 0.005) { cell.v = 0.55; cell.c = k + 1; return; }
        const nx = ex + R * Math.cos(spd * freqs[k]), ny = ey + R * Math.sin(spd * freqs[k]);
        if (distToSegment(x, y, ex, ey, nx, ny) < 0.006) { cell.solid = 1; cell.c = 0; return; }
        ex = nx; ey = ny;
      }
      // Traced harmonic curve history
      for (let s = 0; s < 90; s++) {
        const ts = spd - s * 0.035;
        let tx = cx, ty = cy;
        for (let k = 0; k < radii.length; k++) {
          tx += radii[k] * Math.cos(ts * freqs[k]);
          ty += radii[k] * Math.sin(ts * freqs[k]);
        }
        if (Math.hypot(x - tx, y - ty) < 0.011) {
          cell.solid = s < 10 ? 1 : 0;
          cell.v = 1 - s / 90;
          cell.c = s < 12 ? 0 : 2;
          return;
        }
      }
    },

    corridor3d(x, y, t, A, cfg, cell, i, j) {
      const spd = t * (cfg.speed || 0.65);
      const cx = A * 0.52, cy = 0.5;
      const dx = x - cx, dy = y - cy, r = Math.hypot(dx, dy);

      if (cfg.mode === 'racks') {
        const adx = Math.abs(dx), ady = Math.abs(dy);
        if (adx > ady * 0.85 && r > 0.06) {
          const z = 0.28 / adx;
          const rackCol = Math.floor(z * 4 + spd * 0.8);
          const u = mod(z * 4 + spd * 0.8, 1);
          if (u < 0.12) { cell.v = 0.45; cell.c = 5; cell.g = 12; return; }
          const slot = Math.floor((dy / adx + 1.2) * 10);
          if (hash2(rackCol, slot + (dx > 0 ? 50 : 0)) > 0.68) {
            cell.solid = hash2(rackCol, slot + Math.floor(spd * 4)) > 0.7 ? 1 : 0;
            cell.v = 0.9;
            cell.c = (rackCol + slot) % 3 + 1;
          }
        }
        return;
      }

      // O'Neill Orbital Cylinder / Tokamak Magnetic Torus interior
      if (r < 0.045) { cell.solid = 1; cell.c = 0; return; }
      const ang = Math.atan2(dy, dx);
      const depth = 0.32 / (r + 0.02);
      const twist = cfg.mode === 'tokamak' ? 3.2 : 0.4;
      const helix = Math.sin(ang * (cfg.mode === 'tokamak' ? 5 : 6) + depth * twist - spd * 1.8);
      const ring = Math.sin(depth * 4.5 - spd * 2.2);
      if (helix > 0.58 || ring > 0.84) {
        cell.solid = (helix > 0.88 && r > 0.12) ? 1 : 0;
        cell.v = Math.min(1, (1 - 0.15 / (r + 0.15)) * 1.1);
        cell.c = ring > 0.84 ? 0 : helix > 0.8 ? 1 : 2;
        cell.g = angleGlyph(-dy, dx);
      } else if (hash2(i, j) > 0.985) {
        cell.v = 0.35; cell.c = 3; cell.g = 1;
      }
    },

    chandelier(x, y, t, A, cfg, cell) {
      const spd = t * (cfg.speed || 0.5);
      const cx = A * 0.54;
      if (cfg.tether) {
        for (const off of [-0.035, 0.035]) {
          if (Math.abs(x - (cx + off)) < 0.006) { cell.solid = 1; cell.c = 2; return; }
        }
        const podY = 1 - mod(spd * 0.25, 1.1);
        if (Math.abs(x - cx) < 0.055 && Math.abs(y - podY) < 0.038) {
          cell.solid = 1; cell.c = Math.abs(y - podY) < 0.01 ? 3 : 0; return;
        }
        return;
      }

      if (cfg.hourglass) {
        const neck = 0.5, dy = Math.abs(y - neck);
        if (dy < 0.36) {
          const w = 0.018 + Math.pow(dy / 0.36, 1.35) * 0.20;
          if (Math.abs(Math.abs(x - cx) - w) < 0.009 || Math.abs(dy - 0.355) < 0.012 && Math.abs(x - cx) <= w + 0.02) {
            cell.solid = 1; cell.c = 0; return;
          }
          // Falling stardust stream + lower dune
          if (y > neck && Math.abs(x - cx) < 0.008) { cell.v = 0.95; cell.c = 1; cell.g = 12; return; }
          if (y > 0.74 && Math.abs(x - cx) < w - 0.015 && y > 0.85 - (0.09 - Math.abs(x - cx) * 0.45)) {
            cell.solid = 1; cell.c = 2; return;
          }
        }
        return;
      }

      // Quantum Dilution Refrigerator Chandelier (tiered gold plates + coax loops)
      const stages = cfg.stages || 5;
      for (let s = 0; s < stages; s++) {
        const py = 0.14 + s * 0.15;
        const pw = 0.24 - s * 0.036;
        if (Math.abs(y - py) < 0.014 && Math.abs(x - cx) < pw) {
          cell.solid = 1; cell.c = s === 0 ? 0 : 1; return;
        }
        if (s < stages - 1 && y > py && y < py + 0.15) {
          for (let r = -2; r <= 2; r++) {
            const rx = cx + r * (pw * 0.38) + 0.012 * Math.sin((y - py) * 24 + spd * 2 + r);
            if (Math.abs(x - rx) < 0.005) { cell.v = 0.85; cell.c = r === 0 ? 4 : 2; cell.g = 12; return; }
          }
        }
      }
    },

    circuitdie(x, y, t, A, cfg, cell) {
      const spd = t * (cfg.speed || 0.85);
      if (cfg.gliders) {
        const gx = Math.floor(x * 36 - spd * 4), gy = Math.floor(y * 36 - spd * 4);
        const bx = mod(gx, 9), by = mod(gy, 9);
        const glider = (bx === 2 && by <= 2) || (bx === 1 && by === 2) || (bx === 0 && by === 1);
        if (glider && hash2(Math.floor(gx / 9), Math.floor(gy / 9)) > 0.32) {
          cell.solid = 1; cell.c = (Math.floor(gx / 9) + Math.floor(gy / 9)) % 3 + 1;
        }
        return;
      }
      // Photolithography Silicon Wafer Die
      const bx = Math.floor(x * 8), by = Math.floor(y * 8);
      const fx = x * 8 - bx, fy = y * 8 - by;
      const id = hash2(bx, by);
      if (fx < 0.09 || fy < 0.09) {
        const pulse = Math.sin(spd * 3 - (bx + by) * 0.8) > 0.75;
        cell.solid = pulse ? 1 : 0;
        cell.v = pulse ? 1 : 0.55;
        cell.c = pulse ? 0 : 2;
        cell.g = fx < 0.09 ? 12 : 13;
        return;
      }
      if (id > 0.55 && fx > 0.2 && fx < 0.8 && fy > 0.2 && fy < 0.8) {
        if (mod(fx * 16, 1) < 0.45 && mod(fy * 16, 1) < 0.45) {
          cell.v = 0.68; cell.c = id > 0.8 ? 1 : 3;
        }
      }
    },

    quasicrystal(x, y, t, A, cfg, cell) {
      const spd = t * (cfg.speed || 0.38);
      const dx = x - A * 0.52, dy = y - 0.5;
      if (cfg.poincare) {
        const r = Math.hypot(dx, dy) / 0.42;
        if (r >= 1) return;
        if (r > 0.96) { cell.solid = 1; cell.c = 0; return; }
        // Hyperbolic metric scale 1 / (1 - r^2)
        const hyp = r / (1 - r * r + 0.06);
        const ang = Math.atan2(dy, dx);
        const w = Math.sin(hyp * 6 - spd) * Math.cos(ang * 7 + spd * 0.5);
        if (Math.abs(w) > 0.48) {
          cell.solid = Math.abs(w) > 0.82 ? 1 : 0;
          cell.v = Math.abs(w);
          cell.c = w > 0 ? 1 : 3;
        }
        return;
      }

      // True k-fold rotational wave interference Quasicrystal (Penrose 5-fold / 7-fold)
      const kSym = cfg.symmetry || 5;
      const freq = cfg.freq || 32;
      let sum = 0;
      for (let k = 0; k < kSym; k++) {
        const a = (k * Math.PI) / kSym + spd * 0.08;
        sum += Math.cos((dx * Math.cos(a) + dy * Math.sin(a)) * freq + spd);
      }
      const norm = (sum / kSym + 1) * 0.5;
      if (norm > 0.56) {
        cell.solid = norm > 0.78 ? 1 : 0;
        cell.v = (norm - 0.56) / 0.44;
        cell.c = Math.min(4, Math.floor((norm - 0.56) * 11));
      }
    },

    chladni(x, y, t, A, cfg, cell) {
      const spd = t * (cfg.speed || 0.35);
      const ux = (x - A * 0.5) * 1.5, uy = (y - 0.5) * 1.5;
      if (Math.abs(ux) > 0.68 || Math.abs(uy) > 0.68) return;
      const mix = 0.5 + 0.5 * Math.sin(spd * 0.7);
      const m1 = Math.cos(3 * Math.PI * ux) * Math.cos(5 * Math.PI * uy) - Math.cos(5 * Math.PI * ux) * Math.cos(3 * Math.PI * uy);
      const m2 = Math.cos(2 * Math.PI * ux) * Math.cos(7 * Math.PI * uy) - Math.cos(7 * Math.PI * ux) * Math.cos(2 * Math.PI * uy);
      const val = Math.abs(m1 * mix + m2 * (1 - mix));
      if (val < 0.18) {
        const q = 1 - val / 0.18;
        cell.solid = q > 0.72 ? 1 : 0;
        cell.v = q;
        cell.c = q > 0.75 ? 0 : q > 0.45 ? 1 : 2;
      }
    },

    truchet(x, y, t, A, cfg, cell) {
      const spd = t * (cfg.speed || 0.32);
      const sc = cfg.scale || 11;
      const gx = x * sc + spd * 0.35, gy = y * sc;
      const ix = Math.floor(gx), iy = Math.floor(gy);
      const fx = gx - ix, fy = gy - iy;
      const flip = hash2(ix, iy + Math.floor(spd * 0.25)) > 0.5;
      const d1 = Math.abs(Math.hypot(fx, flip ? fy : 1 - fy) - 0.5);
      const d2 = Math.abs(Math.hypot(1 - fx, flip ? 1 - fy : fy) - 0.5);
      const d = Math.min(d1, d2);
      if (d < 0.14) {
        cell.solid = d < 0.065 ? 1 : 0;
        cell.v = 1 - d / 0.14;
        cell.c = (ix + iy) % 4 + 1;
      }
    },

    fractalset(x, y, t, A, cfg, cell) {
      const spd = t * (cfg.speed || 0.35);
      const cx = (x - A * 0.58) * 2.1 - 0.45, cy = (y - 0.5) * 2.1;
      let zx = 0, zy = 0, iter = 0;
      const jx = 0.03 * Math.cos(spd), jy = 0.03 * Math.sin(spd);
      for (; iter < 18; iter++) {
        const nx = zx * zx - zy * zy + cx + jx;
        zy = 2 * zx * zy + cy + jy;
        zx = nx;
        if (zx * zx + zy * zy > 16) break;
      }
      if (iter > 2 && iter < 18) {
        cell.v = iter / 18;
        cell.c = iter % 5;
        if (iter > 14) cell.solid = 1;
      }
    },

    phyllotaxis(x, y, t, A, cfg, cell) {
      const spd = t * (cfg.speed || 0.32);
      const cx = A * 0.54, cy = 0.5;
      const seeds = cfg.seeds || 130;
      const golden = 2.39996323;
      for (let n = 1; n <= seeds; n++) {
        const r = 0.032 * Math.sqrt(n) * (1 + 0.04 * Math.sin(spd * 1.5 - n * 0.08));
        const a = n * golden + spd * 0.18;
        const sx = cx + r * Math.cos(a), sy = cy + r * Math.sin(a);
        const rad = 0.008 + (n / seeds) * 0.009;
        if (Math.hypot(x - sx, y - sy) < rad) {
          cell.solid = 1;
          cell.c = n % 5;
          return;
        }
      }
    },

    eclipse(x, y, t, A, cfg, cell, i, j) {
      const spd = t * (cfg.speed || 0.4);
      const cx = A * 0.54, cy = 0.48, R = 0.185;
      const dx = x - cx, dy = y - cy, r = Math.hypot(dx, dy);
      if (r < R) { cell.solid = 1; cell.c = 5; return; }
      // Diamond ring flare point on rim
      const flareA = -0.65 + 0.18 * Math.sin(spd * 0.6);
      const fx = cx + R * Math.cos(flareA), fy = cy + R * Math.sin(flareA);
      const fd = Math.hypot(x - fx, y - fy);
      if (fd < 0.095) {
        const fv = Math.pow(1 - fd / 0.095, 1.7);
        cell.solid = fd < 0.032 ? 1 : 0;
        cell.v = fv;
        cell.c = fd < 0.045 ? 0 : 1;
        return;
      }
      // Magnetic corona streamers
      const ang = Math.atan2(dy, dx);
      const corona = Math.exp(-(r - R) * 6.5) * (0.55 + 0.45 * Math.pow(Math.cos(ang * 2 + 0.3), 2)) * (0.65 + 0.35 * valueNoise(ang * 12, spd));
      if (corona > 0.08) {
        cell.v = Math.min(1, corona * 1.3);
        cell.c = corona > 0.65 ? 0 : corona > 0.35 ? 2 : 4;
        return;
      }
      if (hash2(i, j) > 0.988) { cell.v = 0.4; cell.c = 0; cell.g = 1; }
    },

    kintsugi(x, y, t, A, cfg, cell) {
      const spd = t * (cfg.speed || 0.25);
      const warpX = x + 0.06 * fbm(x * 3, y * 3);
      const warpY = y + 0.06 * fbm(x * 3 + 9, y * 3 + 4);
      const edge = voronoiDist(warpX, warpY, 0.28);
      if (edge < 0.009) {
        const shimmer = 0.5 + 0.5 * Math.sin(spd * 3 + (x + y) * 14);
        cell.solid = 1;
        cell.c = shimmer > 0.72 ? 2 : 1;
      } else if (edge < 0.018) {
        cell.v = 0.55;
        cell.c = 0;
      }
    },

    editorialgrid(x, y, t, A, cfg, cell, i, j) {
      const spd = t * (cfg.speed || 0.4);
      const spotX = A * (0.5 + 0.24 * Math.cos(spd * 0.6));
      const spotY = 0.5 + 0.22 * Math.sin(spd * 0.45);
      const dSpot = Math.hypot(x - spotX, y - spotY);

      if (cfg.signature && j % 6 === 0 && i % 2 === 0) {
        const wave = Math.exp(-dSpot * 3.2);
        if (wave > 0.14) {
          cell.v = wave * 0.95;
          cell.c = wave > 0.55 ? 1 : 2;
          return;
        }
      }

      if (mod(x, 0.12) < cell.cw * 0.65 && mod(y, 0.12) < cell.ch * 0.65) {
        const boost = Math.exp(-dSpot * 3.0);
        cell.v = 0.22 + boost * 0.78;
        cell.c = boost > 0.45 ? 1 : 3;
        cell.g = boost > 0.55 ? 21 : 1;
        return;
      }
      if (Math.abs(dSpot - 0.22) < 0.005) {
        cell.v = 0.65; cell.c = 1;
      }
    }
  };

  // ==================== REAL-TIME 3x3 SOBEL MEDIA-TO-ASCII CONVERTER ====================
  function sampleMediaBuffer(mediaFrame, cols, rows, contrast = 1.15) {
    const { width: mw, height: mh, data } = mediaFrame;
    const outLum = new Float32Array(cols * rows);
    const outEdge = new Int8Array(cols * rows).fill(-1);
    const outCol = new Uint8Array(cols * rows);

    const lumAt = (px, py) => {
      const cx = Math.min(mw - 1, Math.max(0, px | 0));
      const cy = Math.min(mh - 1, Math.max(0, py | 0));
      const idx = (cy * mw + cx) * 4;
      return (0.2126 * data[idx] + 0.7152 * data[idx + 1] + 0.0722 * data[idx + 2]) / 255;
    };

    for (let j = 0, p = 0; j < rows; j++) {
      const py = Math.floor(((j + 0.5) / rows) * mh);
      for (let i = 0; i < cols; i++, p++) {
        const px = Math.floor(((i + 0.5) / cols) * mw);
        let lum = lumAt(px, py);
        lum = clamp01((lum - 0.5) * contrast + 0.5);
        outLum[p] = lum;

        const tl = lumAt(px - 1, py - 1), tc = lumAt(px, py - 1), tr = lumAt(px + 1, py - 1);
        const ml = lumAt(px - 1, py), mr = lumAt(px + 1, py);
        const bl = lumAt(px - 1, py + 1), bc = lumAt(px, py + 1), br = lumAt(px + 1, py + 1);
        const gx = -tl + tr - 2 * ml + 2 * mr - bl + br;
        const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
        if (Math.hypot(gx, gy) > 0.36) {
          const deg = mod((Math.atan2(gy, gx) * 180) / Math.PI, 180);
          outEdge[p] = (deg < 22.5 || deg >= 157.5) ? 12 : deg < 67.5 ? 14 : deg < 112.5 ? 13 : 15;
        }

        const idx = (Math.min(mh - 1, py) * mw + Math.min(mw - 1, px)) * 4;
        const r = data[idx], g = data[idx + 1], b = data[idx + 2];
        outCol[p] = lum > 0.82 ? 0 : r >= g && r >= b ? 1 : g >= r && g >= b ? 2 : b >= r ? 3 : 4;
      }
    }
    return { outLum, outEdge, outCol };
  }

  // ==================== SPRITE ATLAS & DIRTY-CELL RENDERER ====================
  const ctxStates = new WeakMap();
  const atlasCache = new Map();

  function getSpriteAtlas(doc, theme, glyphStr, aw, ah) {
    const key = `${theme.id}|${glyphStr}|${aw}|${ah}`;
    if (atlasCache.has(key)) {
      const hit = atlasCache.get(key);
      atlasCache.delete(key);
      atlasCache.set(key, hit);
      return hit;
    }
    if (atlasCache.size >= MAX_ATLASES) {
      atlasCache.delete(atlasCache.keys().next().value);
    }
    const canvas = doc.createElement('canvas');
    canvas.width = glyphStr.length * aw;
    canvas.height = (theme.pal.length + 1) * ah;
    const g = canvas.getContext('2d');
    g.font = `600 ${Math.max(4, Math.round(ah * 0.76))}px "Cascadia Mono", "JetBrains Mono", "SF Mono", Consolas, Menlo, monospace`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';

    const rows = [...theme.pal, theme.light ? '#1e293b' : '#060912'];
    for (let r = 0; r < rows.length; r++) {
      g.fillStyle = rows[r];
      for (let c = 1; c < glyphStr.length; c++) {
        g.fillText(glyphStr[c], c * aw + aw * 0.5, r * ah + ah * 0.53);
      }
    }
    atlasCache.set(key, canvas);
    return canvas;
  }

  function renderBackdrop(doc, width, height, theme, dpr, cw, ch) {
    const c = doc.createElement('canvas');
    c.width = Math.max(1, Math.ceil(width * dpr));
    c.height = Math.max(1, Math.ceil(height * dpr));
    const g = c.getContext('2d');
    g.scale(dpr, dpr);

    const lin = g.createLinearGradient(0, 0, 0, height);
    lin.addColorStop(0, theme.top);
    lin.addColorStop(1, theme.bottom);
    g.fillStyle = lin;
    g.fillRect(0, 0, width, height);

    const rad = g.createRadialGradient(width * 0.54, height * 0.48, 0, width * 0.54, height * 0.48, Math.max(width, height) * 0.58);
    rad.addColorStop(0, theme.glow + (theme.light ? '38' : '2c'));
    rad.addColorStop(1, theme.glow + '00');
    g.fillStyle = rad;
    g.fillRect(0, 0, width, height);

    if (ch >= 8) {
      g.strokeStyle = theme.light ? '#000000' : theme.glow;
      g.lineWidth = 1 / dpr;
      g.globalAlpha = theme.light ? 0.022 : 0.028;
      for (let x = 0; x < width; x += cw) {
        g.beginPath(); g.moveTo(x, 0); g.lineTo(x, height); g.stroke();
      }
      for (let y = 0; y < height; y += ch) {
        g.beginPath(); g.moveTo(0, y); g.lineTo(width, y); g.stroke();
      }
    }
    return c;
  }

  const cellScratch = { v: 0, c: 0, solid: 0, g: -1, cw: 0, ch: 0, energy: 0 };

  function render(ctx, width, height, themeObj, seconds, opts = {}) {
    if (!(width > 0 && height > 0) || !ctx) return;
    const doc = opts.document || (typeof document !== 'undefined' ? document : null);
    if (!doc) return;

    const theme = themeObj || THEMES[0];
    const strength = opts.strength ?? 1;
    const glyphStr = resolveGlyphString(opts.glyphs || 'ascii', opts.customText);
    const dpr = ctx.getTransform?.().a || 1;
    const baseCell = height > 220 ? (DENSITIES[opts.density] || 15) : Math.max(3.5, height / 24);
    const ah = Math.max(3, Math.round(baseCell * dpr));
    const aw = Math.max(2, Math.round(baseCell * 0.65 * dpr));
    const cw = aw / dpr, ch = ah / dpr;
    const cols = Math.ceil(width / cw), rows = Math.ceil(height / ch), total = cols * rows;
    const A = width / height;
    const gap = aw >= 6 ? 1 : 0;

    let st = ctxStates.get(ctx);
    if (!st) { st = {}; ctxStates.set(ctx, st); }

    const layoutKey = `${width}|${height}|${theme.id}|${dpr}|${glyphStr}|${baseCell}`;
    if (st.layoutKey !== layoutKey) {
      st.layoutKey = layoutKey;
      st.frameKey = '';
      st.bg = renderBackdrop(doc, width, height, theme, dpr, cw, ch);
      st.K = new Int32Array(total).fill(-1);
      st.V = new Float32Array(total);
      st.C = new Uint8Array(total);
      st.S = new Uint8Array(total);
      st.G = new Int8Array(total);
      st.layer = st.layer || doc.createElement('canvas');
      st.layer.width = cols * aw;
      st.layer.height = rows * ah;
      st.lg = st.layer.getContext('2d');
      st.atlas = getSpriteAtlas(doc, theme, glyphStr, aw, ah);
    }

    const energy = opts.energy || 0;
    const shockwave = opts.shockwave || 0;
    const ptr = opts.pointer;
    const mediaFrame = opts.mediaFrame || null;
    const calmList = Array.isArray(opts.calmRects) ? opts.calmRects : (opts.calm ? [opts.calm] : []);
    const topH = (opts.topBarHeight ?? (height > 220 ? 38 : 0)) / height;
    const calmSig = calmList.map(r => `${r.l},${r.r}`).join(';');
    const ptrSig = ptr?.active ? `${Math.round(ptr.x)},${Math.round(ptr.y)}` : '';
    const mediaSig = mediaFrame ? `m:${mediaFrame.version || seconds}` : '';

    const frameKey = `${seconds}|${topH}|${calmSig}|${energy}|${shockwave}|${ptrSig}|${mediaSig}`;
    if (st.frameKey !== frameKey) {
      st.frameKey = frameKey;
      const V = st.V, C = st.C, S = st.S, G = st.G, K = st.K;
      const genFn = GENERATORS[theme.gen] || GENERATORS.polytope4d;
      const cfg = theme.cfg || {};

      cellScratch.cw = cw / height;
      cellScratch.ch = ch / height;
      cellScratch.energy = energy;

      const primaryCalm = calmList[0];
      const swX = primaryCalm && primaryCalm.r > primaryCalm.l ? ((primaryCalm.l + primaryCalm.r) * 0.5) / height : A * 0.5;
      const swY = 0.90;
      const swRad = (1 - shockwave * shockwave) * Math.hypot(Math.max(swX, A - swX), swY) * 1.06;

      let sampledMedia = null;
      if (mediaFrame && mediaFrame.data && mediaFrame.width > 0 && mediaFrame.height > 0) {
        sampledMedia = sampleMediaBuffer(mediaFrame, cols, rows, opts.mediaContrast || 1.2);
      }

      const pxNorm = ptr?.active ? ptr.x / height : -99;
      const pyNorm = ptr?.active ? ptr.y / height : -99;

      for (let j = 0, p = 0; j < rows; j++) {
        const y = ((j + 0.5) * ch) / height;
        for (let i = 0; i < cols; i++, p++) {
          const x = ((i + 0.5) * cw) / height;
          if (sampledMedia) {
            const lum = sampledMedia.outLum[p];
            const inv = theme.light ? 1 - lum : lum;
            cellScratch.v = inv;
            cellScratch.c = sampledMedia.outCol[p] % theme.pal.length;
            cellScratch.solid = inv > 0.88 && sampledMedia.outEdge[p] < 0 ? 1 : 0;
            cellScratch.g = sampledMedia.outEdge[p];
          } else {
            cellScratch.v = 0;
            cellScratch.c = 0;
            cellScratch.solid = 0;
            cellScratch.g = -1;
            genFn(x, y, seconds, A, cfg, cellScratch, i, j);
          }

          if (ptr?.active) {
            const pd = Math.hypot(x - pxNorm, y - pyNorm);
            if (pd < 0.16) {
              const ripple = (1 - pd / 0.16) * (0.45 + 0.4 * Math.sin(pd * 55 - seconds * 9));
              if (ripple > cellScratch.v && !cellScratch.solid) {
                cellScratch.v = Math.min(1, cellScratch.v + ripple);
                cellScratch.c = 0;
              }
            }
          }

          if (shockwave > 0 && !cellScratch.solid) {
            const sd = Math.hypot(x - swX, y - swY);
            const ring = Math.max(1 - Math.abs(sd - swRad) / 0.065, 0.55 * (1 - Math.abs(sd - swRad * 0.72) / 0.065));
            if (ring > 0) {
              const rv = ring * (0.45 + 0.75 * shockwave);
              if (rv > cellScratch.v) {
                cellScratch.v = Math.min(1, rv);
                cellScratch.c = 0;
                cellScratch.g = -1;
              }
            }
          }

          V[p] = cellScratch.v;
          C[p] = cellScratch.c % theme.pal.length;
          S[p] = cellScratch.solid ? 1 : 0;
          G[p] = cellScratch.g;
        }
      }

      const glowBoost = 1 + 0.35 * energy;
      const classify = idx => (S[idx] ? C[idx] : V[idx] * glowBoost > 0.32 ? 32 + C[idx] : -1);
      const lg = st.lg, atlas = st.atlas, inkRow = theme.pal.length;
      const phase = Math.floor(seconds * 2.2);

      for (let j = 0, p = 0; j < rows; j++) {
        const y = ((j + 0.5) * ch) / height;
        const ey = topH > 0 ? smoothstep(0, 0.035, y - topH) : 1;
        for (let i = 0; i < cols; i++, p++) {
          const xPx = (i + 0.5) * cw;
          let ex = 1;
          for (let cIdx = 0; cIdx < calmList.length; cIdx++) {
            const box = calmList[cIdx];
            if (box && box.r > box.l) {
              const distOut = Math.max(box.l - xPx, xPx - box.r) / height;
              ex = Math.min(ex, smoothstep(-0.01, 0.09, distOut));
            }
          }

          const inSketch = ex < 1 && hash2(i * 7 + 3, j * 11 + 5) >= ex;
          let solid = S[p], col = C[p], glyphIdx = 0, alphaIdx = 3, dimIdx = 3;

          if (inSketch) {
            solid = 0;
            const me = classify(p);
            if (me >= 0) {
              const up = j > 0 && classify(p - cols) !== me;
              const dn = j < rows - 1 && classify(p + cols) !== me;
              const lf = i > 0 && classify(p - 1) !== me;
              const rt = i < cols - 1 && classify(p + 1) !== me;
              col = me & 31;
              const sides = (up ? 1 : 0) + (dn ? 1 : 0) + (lf ? 1 : 0) + (rt ? 1 : 0);
              if (sides > 2) { glyphIdx = 1; dimIdx = 1; }
              else if (sides > 0) {
                glyphIdx = (up && lf) || (dn && rt) ? 14 : (up && rt) || (dn && lf) ? 15 : (up || dn) ? 13 : 12;
                dimIdx = 1;
              } else if (me < 32 && (i + 2 * j) % 4 === 0) {
                glyphIdx = 1; alphaIdx = 1; dimIdx = 0;
              }
            }
            if (ey < 1 && hash2(i, j * 3) > ey) glyphIdx = 0;
          } else {
            if (solid && hash2(i * 3 + 1, j * 5 + 2) > ey * 1.8) {
              solid = 0; V[p] = 0.5; G[p] = 2;
            }
            if (solid) {
              glyphIdx = G[p] >= 0 ? G[p] : SOLID_RAMP[Math.floor(hash2(i + phase, j) * SOLID_RAMP.length)];
            } else {
              const v = V[p] * glowBoost * ey;
              glyphIdx = v < 0.06 ? 0 : G[p] >= 0 ? (v > 0.12 ? G[p] : 0) : Math.min(11, 1 + Math.floor(v * 11));
              alphaIdx = v > 0.72 ? 3 : v > 0.46 ? 2 : v > 0.24 ? 1 : 0;
            }
          }

          if (ey <= 0) { glyphIdx = 0; solid = 0; }
          const tileShade = solid && ((p * 2654435761) >>> 0) % 3 === 0 ? 1 : 0;
          const packed = glyphIdx ? (glyphIdx | (col << 5) | (solid << 9) | (alphaIdx << 10) | (tileShade << 12) | (dimIdx << 13)) : 0;
          if (packed === K[p]) continue;
          K[p] = packed;

          const X = i * aw, Y = j * ah;
          lg.clearRect(X, Y, aw, ah);
          if (!glyphIdx) continue;

          if (solid) {
            lg.globalAlpha = tileShade ? 0.80 : 0.95;
            lg.fillStyle = theme.pal[col];
            lg.fillRect(X + gap, Y + gap, aw - gap, ah - gap);
            lg.globalAlpha = theme.light ? 0.30 : 0.45;
            lg.drawImage(atlas, glyphIdx * aw, inkRow * ah, aw, ah, X, Y, aw, ah);
          } else {
            lg.globalAlpha = ALPHA_STEPS[alphaIdx] * MASK_DIM[dimIdx];
            lg.drawImage(atlas, glyphIdx * aw, col * ah, aw, ah, X, Y, aw, ah);
          }
        }
      }
    }

    ctx.save();
    ctx.globalAlpha = 1;
    ctx.drawImage(st.bg, 0, 0, width, height);
    ctx.globalAlpha = strength;
    ctx.drawImage(st.layer, 0, 0, cols * cw, rows * ch);

    if (opts.scanlines && height > 200) {
      ctx.globalAlpha = theme.light ? 0.05 : 0.12;
      ctx.fillStyle = '#000000';
      for (let sy = 0; sy < height; sy += 3) ctx.fillRect(0, sy, width, 1);
    }
    ctx.restore();
  }

  return { render, sampleMediaBuffer, resolveGlyphString };
}

/**
 * Aether Studio â€” Bilingual Localization Dictionary (English & Bahasa Indonesia)
 * Copyright 2026 nomskii | SPDX-License-Identifier: Apache-2.0
 */
const I18N = {
  en: {
    studioBtn: 'Aether',
    tabThemes: 'Themes',
    tabMixer: 'Mixer',
    tabMedia: 'Media',
    tabAuto: 'Automate',
    searchPlaceholder: 'Search 65 scenes or categories...',
    shuffle: 'Shuffle',
    pause: 'Pause',
    resume: 'Play',
    stockOff: 'Off',
    favorites: 'â˜… Saved',
    light: 'Light',
    dark: 'Dark',
    originalLook: 'Stock Antigravity',
    noMatch: 'No scenes match your filter.',
    intensity: 'Intensity',
    speed: 'Motion Speed',
    glassBlur: 'Glass Blur',
    chromeAlpha: 'Glass Tint',
    accentColor: 'Custom Accent',
    resetAccent: 'Reset',
    glyphSet: 'Glyph Set',
    customText: 'Custom Matrix Text',
    gridDensity: 'Grid Density',
    fpsMode: 'Frame Rate',
    recolorApp: 'Theme App Chrome',
    agentReact: 'React to Agents',
    cursorPhysics: 'Cursor Ripple Physics',
    crtScanlines: 'CRT Scanlines',
    showQuota: 'Show Quota & HUD',
    exportPreset: 'Copy Preset JSON',
    importPreset: 'Paste Preset JSON',
    presetCopied: 'Preset copied to clipboard!',
    presetApplied: 'Preset imported successfully!',
    presetInvalid: 'Invalid preset JSON.',
    mediaTitle: 'Live Image / Video to ASCII',
    mediaHint: 'Drop an image (PNG/JPG/WebP) or video (MP4/WebM) here, or click to browse. Processed 100% locally in memory.',
    mediaContrast: 'Edge & Contrast',
    mediaClear: 'Clear Custom Media',
    mediaActive: 'Custom media active',
    autoCycle: 'Playlist Auto-Rotate',
    dayNight: 'Auto Day / Night Schedule',
    dayNightDesc: 'Uses light scenes 06:30â€“18:00 and dark scenes overnight.',
    focusTitle: 'Focus Pomodoro Timer',
    focus25: 'Start 25m Sprint',
    focus50: 'Start 50m Deep',
    focusStop: 'Stop Focus',
    language: 'Interface Language',
    quotaHeader: 'Model Quota & Telemetry',
    quotaOffline: 'Quota offline',
    burnSafe: 'Safe until reset',
    burnWarn: 'Depletes before reset',
    saveError: 'Could not persist preferences. Retrying on next change.'
  },
  id: {
    studioBtn: 'Aether',
    tabThemes: 'Tema',
    tabMixer: 'Mixer',
    tabMedia: 'Media',
    tabAuto: 'Otomasi',
    searchPlaceholder: 'Cari 65 skena atau kategori...',
    shuffle: 'Acak',
    pause: 'Jeda',
    resume: 'Putar',
    stockOff: 'Matikan',
    favorites: 'â˜… Favorit',
    light: 'Terang',
    dark: 'Gelap',
    originalLook: 'Tampilan Bawaan',
    noMatch: 'Tidak ada skena yang cocok.',
    intensity: 'Intensitas',
    speed: 'Kecepatan Gerak',
    glassBlur: 'Blur Kaca',
    chromeAlpha: 'Opasitas Kaca',
    accentColor: 'Warna Aksen',
    resetAccent: 'Reset',
    glyphSet: 'Gaya Karakter',
    customText: 'Teks Matriks Kustom',
    gridDensity: 'Kerapatan Grid',
    fpsMode: 'Batas FPS',
    recolorApp: 'Warnai Antarmuka App',
    agentReact: 'Reaktif terhadap Agent',
    cursorPhysics: 'Efek Riak Kursor',
    crtScanlines: 'Garis CRT Retro',
    showQuota: 'Tampilkan HUD Kuota',
    exportPreset: 'Salin JSON Preset',
    importPreset: 'Tempel JSON Preset',
    presetCopied: 'Preset berhasil disalin!',
    presetApplied: 'Preset berhasil diterapkan!',
    presetInvalid: 'Format JSON preset tidak valid.',
    mediaTitle: 'Konversi Gambar / Video ke ASCII',
    mediaHint: 'Jatuhkan gambar (PNG/JPG/WebP) atau video (MP4/WebM) ke sini, atau klik untuk memilih. Diproses 100% lokal.',
    mediaContrast: 'Ketajaman & Kontras',
    mediaClear: 'Hapus Media Kustom',
    mediaActive: 'Media kustom aktif',
    autoCycle: 'Rotasi Otomatis Playlist',
    dayNight: 'Jadwal Siang / Malam Otomatis',
    dayNightDesc: 'Tema terang pukul 06:30â€“18:00 dan tema gelap di malam hari.',
    focusTitle: 'Timer Fokus Pomodoro',
    focus25: 'Mulai 25m Fokus',
    focus50: 'Mulai 50m Intensif',
    focusStop: 'Hentikan Timer',
    language: 'Bahasa Antarmuka',
    quotaHeader: 'Kuota Model & Telemetri',
    quotaOffline: 'Kuota luring',
    burnSafe: 'Aman hingga reset',
    burnWarn: 'Habis sebelum reset',
    saveError: 'Gagal menyimpan preferensi. Coba lagi.'
  }
};

/**
 * Aether Studio â€” Smart Quota Telemetry, Burn-Rate Predictor & Focus Timer
 * Copyright 2026 nomskii | SPDX-License-Identifier: Apache-2.0
 */
function parseQuotaSummary(groups) {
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
function parseFallbackQuotaGroups(configs) {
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
function computeBurnRate(history, currentLeft, resetMs, nowMs = Date.now()) {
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
function buildSparklinePoints(history, width = 64, height = 16) {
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
function createFocusTimer({ onTick, onComplete }) {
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
})();
