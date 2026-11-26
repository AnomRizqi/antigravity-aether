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

export function createAetherEngine({ THEMES, GLYPH_SETS, DENSITIES }) {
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
