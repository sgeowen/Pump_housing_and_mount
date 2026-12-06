# Pump Housing & Mount — 10-Unit 3D CAD Pro

Interactive browser-based 3D CAD viewer, 1D hydraulic simulator, spatial clash analyzer, 2D parametric engineering drawings studio (SVG / DXF / 1:1 PDF / Cut-List CSV), and live BOM tracker for the **ELDON MAS0504021R1021 (RAL 1021 Safety Yellow)** 10-unit peristaltic pump manifold — and its upcoming **41×41 mm Unistrut brick wall mount & chain-suspended barrel assembly**.

- **Live 3D Viewer (GitHub Pages):** https://sgeowen.github.io/Pump_housing_and_mount/
- **Units:** Strict metric (`1 Three.js unit = 1 mm`)
- **Zero-build deployment:** Pure native ES modules + CSS served directly from `main` on GitHub Pages.

---

## Key Features

- **3D Mechanical CAD Assembly:** ELDON MAS0504021R1021 (`500 × 400 × 210 mm`, IP66 RAL 1021), galvanized backplate (`350 × 470 × 2 mm`), 3× TS35 DIN rails, nested rectangular PVC downpipe decks, 20× Kamoer NKP-DA-S10B peristaltic pumps, 10× DN25 pressure PVC float wells with tool-free M6 calibration stacks, 90× Rail 3 lever clips, bottom gland bulkhead, rear 3-sub-loom wire harness, and wall-mounted 90° mini ratchet.
- **4 Parametric Barb Piping Architectures:** `Up Left / Down Right`, `Rear Chase`, `Thru-Deck`, and `5L / 5R Side Risers`, switchable between `3×5 mm Silicone` and `4×2.5 mm PU` tubing with real-time spatial-hash clash & clearance checking.
- **1D Hydraulic Flow Simulator:** Darcy–Weisbach + barb K-loss solver with animated DN25 water levels, float switch trips, flow-sensor LEDs, fault injection, and pressure/velocity heatmaps.
- **Parametric 2D Engineering Drawings Studio:** Live-synced SVG, DXF, Cut-List CSV, and 1:1 printable PDF templates across 4 sheets (General Assembly, 1:1 Backplate Drill, 1:1 Decks & Gland, Barb Cut-List & Schematic).
- **Interactive BOM Tracker:** Live 26-line Bill of Materials with local checklist persistence, search, CSV export, and click-to-focus 3D camera beacon.

---

## Local Development & Preview

Because the viewer uses native ES modules (`<script type="module" src="./src/main.js">`), serve the repository over HTTP rather than opening `index.html` directly via `file://`:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser. No `npm install` or build step is required.

### Keyboard Controls

| Input | Action |
| :--- | :--- |
| **Left-drag / Scroll** | Orbit / Zoom camera |
| **W / A / S / D** | Pan camera (`Shift` for 3× boost) |
| **Q / E** | Zoom out / Zoom in |
| **D** | Toggle 2D Engineering Drawings Studio |
| **F** | Toggle 1D Hydraulic Flow Simulator |
| **Esc** | Close modal |

---

## Project Structure

```text
├── index.html                   # App shell (HUD, sidebar, drawers, modals, Three.js importmap)
├── styles/cad.css               # Custom CAD UI, slider, scrollbar, SVG & 1:1 print styles
├── src/
│   ├── main.js                  # Entrypoint, Three.js setup, post-processing, animation loop
│   ├── config/constants.js      # Locked metric dimensions (M), unit palette, fluid properties
│   ├── state/appState.js        # Reactive UI state, sim state, routingData & shared scene ctx
│   ├── three/                   # Procedural PBR textures, materials, geometries & camera helpers
│   ├── scene/                   # Modular 3D assemblies (enclosure, pumps, wells, hardware, piping, wiring, dims)
│   ├── analysis/clashCheck.js   # Spatial-hash tube clearance & clash checker
│   ├── simulation/hydraulics.js # 1D Darcy-Weisbach hydraulic solver & live flow UI
│   ├── drawings/drawingsStudio.js # Parametric 2D SVG / DXF / 1:1 PDF / CSV studio
│   ├── bom/bomTracker.js        # Live BOM tracker & CSV export
│   └── ui/controls.js           # DOM event bindings, sliders & keyboard navigation
├── docs/
│   ├── ARCHITECTURE.md          # Module architecture & coordinate conventions
│   ├── WALL_MOUNT_SPEC.md       # Spec for upcoming 41×41 mm Unistrut brick wall mount & hanging barrels
│   └── ROADMAP.md               # Phased delivery roadmap
└── .github/                     # Pull request & issue templates
```

---

## Upcoming Milestone: Brick Wall Mount & Hanging Barrels

See [docs/WALL_MOUNT_SPEC.md](docs/WALL_MOUNT_SPEC.md) and [docs/ROADMAP.md](docs/ROADMAP.md) for the planned **PR #2** adding the masonry brick wall, **41×41 mm Unistrut slotted channel** mounting frame, overhead/cantilever strut boom, chains, and suspended barrels.
