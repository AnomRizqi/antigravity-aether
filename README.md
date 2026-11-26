<div align="left">

# `AETHER // WORKBENCH`

**Procedural 3D/4D Glyph Rasterizer, Glassmorphism Compositor & Telemetry Suite for Antigravity**  
Authored by **[nomskii](https://github.com/AnomRizqi)** · `SPDX-License-Identifier: Apache-2.0` · Zero External Dependencies · Node.js ≥ 18

[Interactive Web Simulator](https://anomrizqi.github.io/antigravity-aether/) · [Watch 60s Showcase Reel](media/showcase-reel.mp4) · [Issue Tracker](https://github.com/AnomRizqi/antigravity-aether/issues) · [Apache-2.0 License](LICENSE)

</div>

---

![Aether Workbench Environment](media/hero-workbench.png)

## 01 · Overview

**Aether Workbench** transforms the Google Antigravity desktop environment into an interactive, GPU-paced mathematical canvas and frosted-glass studio without introducing a single external `npm` package or outbound network call.

Rather than looping pre-rendered video files or static wallpapers, Aether evaluates **19 real-time mathematical and projective 3D algorithms**—spanning 4D hypercube rotations, Z-buffered torus knots, cymatic Chladni eigenmodes, and Penrose 5-fold quasicrystals—onto a dirty-cell bit-packed sprite atlas at up to **60 FPS**.

---

## 02 · Core Engineering Pillars

### ◆ Projective 3D/4D & Mathematical Rasterization (`65` Scenes)
Ships with **43 Night** and **22 Day** scenes organized across six technical disciplines:
- **`3D Holo` (12)** — Perspective 4D tesseracts, specular Z-buffered `(p,q)` torus knots, rotating double-helix macromolecules, triply periodic gyroid surfaces, and Newtonian dispersion prisms.
- **`Signal & Audio` (11)** — Occluded CP-1919 radio pulsar elevation ridges, 36-band logarithmic spectrum analyzers, RF Smith impedance charts, and Bauhaus/Swiss kinetic grids.
- **`Megastructures` (11)** — O'Neill orbital cylinder interiors, helical tokamak fusion chambers, multi-stage dilution cryostats, and wafer-scale photolithography dies.
- **`Math Lab` (11)** — Aperiodic Penrose quasicrystals, acoustic Chladni resonance plates, Fourier epicycle chains, Poincaré hyperbolic disks, and Fibonacci phyllotaxis spirals.
- **`Surreal` (10)** — Diamond-ring solar totality coronas, Kintsugi molten-gold porcelain seams, brutalist volumetric light slits, and liquid mercury pools.
- **`Editorial` (10)** — `Nomskii Obsidian Pro`, horology tourbillon escapements, Prussian cyanotype plates, and archival sepia bathymetries.

### ◆ Real-Time Sobel Media-to-Glyph Pipeline
Drop any local image (`PNG`, `JPG`, `WebP`) or video (`MP4`, `WebM`) into the Workbench **Media** pane. An in-memory `3×3` Sobel gradient operator extracts luminance and edge tangents, mapping sharp contours directly onto directional strokes (`|`, `-`, `/`, `\`) alongside 8 built-in glyph ramps (`ASCII`, `Braille`, `Blocks`, `Katakana`, `Binary`, `Hex`, `Math`, `Minimal`) or arbitrary custom strings (default: `"NOMSKII"`).

### ◆ Multi-Pane Readability Mask & Glass Compositor
Dynamically tracks both the primary **Chat Canvas** and Antigravity 2.0's right-side **Auxiliary Pane** (*Subagents, Artifacts, Terminals*), dissolving dense foreground tiles into subtle edge-sketches behind live text. Real-time sliders control CSS `backdrop-filter` blur (`0–36px`), chrome tint opacity, custom hex accents, CRT scanlines, cursor ripple physics, and shareable JSON presets.

### ◆ Quota Burn-Rate Predictor & Pomodoro Bar
Queries Antigravity's loopback Connect RPC (`https://127.0.0.1`) to calculate session consumption velocity (`%/hr`), renders an inline **SVG trajectory sparkline**, warns when current burn rates will exhaust limits prior to reset, and integrates a `25m / 50m` Focus Pomodoro timer in the window titlebar.

---

## 03 · Visual Specimens (`2560×1440` Retina Captures)

### `holo` · Tesseract 4D & Bio-Helix Strand
<p>
  <img src="media/holo-hypercube.png" width="49%" alt="Tesseract 4D" />
  <img src="media/molecular-helix.png" width="49%" alt="Bio-Helix Strand" />
</p>

### `surreal` & `signal` · Diamond Ring Totality & Pulsar CP-1919
<p>
  <img src="media/corona-totality.png" width="49%" alt="Diamond Ring Totality" />
  <img src="media/pulsar-waveforms.png" width="49%" alt="Pulsar CP-1919 Ridges" />
</p>

### `mathlab` & `daylight` · Penrose Quasicrystal & Kintsugi Gold Veins
<p>
  <img src="media/aperiodic-penrose.png" width="49%" alt="Penrose Quasicrystal" />
  <img src="media/molten-kintsugi.png" width="49%" alt="Kintsugi Gold Veins" />
</p>

---

## 04 · Deployment & CLI Reference

Ensure Antigravity is completely closed (including its system tray icon) and **Node.js ≥ 18** is available.

### Remote Bootstrap

**PowerShell (Windows):**
```powershell
irm https://raw.githubusercontent.com/AnomRizqi/antigravity-aether/main/setup/bootstrap.ps1 | iex
```

**Bash (macOS & Linux):**
```bash
curl -fsSL https://raw.githubusercontent.com/AnomRizqi/antigravity-aether/main/setup/bootstrap.sh | bash
```

### Local Repository Operations (`bin/aether-cli.cjs`)

| Command | Description |
| :--- | :--- |
| `node bin/aether-cli.cjs inspect` | Run 8-stage system, preload hook, Electron Fuse (v1/v2), and archive audit. |
| `node bin/aether-cli.cjs check` | Perform dry-run ASAR rebuild and multi-block SHA-256 verification in memory. |
| `node bin/aether-cli.cjs deploy` | Inject Workbench bundles with atomic swap and `.aether-workbench.bak` backup. |
| `node bin/aether-cli.cjs revert` | Verify SHA-256 receipts and restore stock `app.asar` byte-for-byte. |
| `node bin/aether-cli.cjs catalog` | Print all 65 scenes grouped by discipline in the terminal. |

### In-App Controls & Composer Triggers
- **`Ctrl+Alt+A`** (`⌥⌘A` on macOS) — Open or close the Aether Workbench drawer.
- **`/aether`** — Open the drawer directly from the chat composer.
- **`/aether <query>`** — Activate a scene immediately (e.g., `/aether tesseract`, `/aether pulsar`, `/aether kintsugi`).
- **`/aether focus`** — Start a 25-minute Focus Pomodoro sprint.
- **`/aether random`** / **`/aether off`** — Shuffle scenes or revert to stock UI chrome instantaneously.

---

## 05 · Repository Topology

```text
antigravity-aether/
├── bin/
│   └── aether-cli.cjs               # Atomic ASAR deployer, SHA-256 verifier & binary inspector
├── core/
│   ├── catalog/scenes-manifest.js   # 65 scene definitions, color tokens & glyph ramps
│   ├── rasterizer/glyph-pipeline.js # 19 3D/math generators, Sobel media sampler & sprite blitter
│   ├── workbench/studio-shell.js    # Shadow DOM 4-tab Workbench UI & glassmorphism compositor
│   ├── workbench/telemetry-bar.js   # Loopback quota burn-rate predictor & Pomodoro engine
│   ├── workbench/locale-dict.js     # Bilingual EN / ID localization dictionary
│   └── host-ipc/storage-daemon.js   # Origin-locked Electron main-process storage daemon
├── setup/
│   ├── bootstrap.ps1                # Windows PowerShell bootstrapper
│   └── bootstrap.sh                 # macOS / Linux POSIX bootstrapper
├── tools/
│   └── compile-bundles.mjs          # Zero-dependency module bundler -> build/
├── media/                           # 60s H.264 showcase reel & 2560x1440 Retina PNG specimens
├── spec/
│   └── aether-workbench.spec.cjs    # End-to-end automated specification suite
├── LICENSE                          # Apache License, Version 2.0
└── NOTICE                           # Attribution notice (Copyright 2026 nomskii)
```

---

## 06 · License

Copyright © 2026 **[nomskii](https://github.com/AnomRizqi)**.  
Distributed under the terms of the **[Apache License, Version 2.0](LICENSE)** (see [NOTICE](NOTICE)).
