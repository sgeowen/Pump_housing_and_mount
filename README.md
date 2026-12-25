# Pump Housing & Mount — 10-Unit 3D CAD

Interactive **mobile-first 3D CAD viewer** and **Ferracut-ready laser-cut DXF pack** for the **ELDON MAS0504021R1021 (RAL 1021 Safety Yellow, 500 × 400 × 210 mm)** 10-unit peristaltic pump & DN25 PVC column rig.

- **[Launch Core CAD Viewer (`core-cad.html`) — Recommended](https://sgeowen.github.io/Pump_housing_and_mount/core-cad.html)**
- **[Ferracut Laser-Cut DXFs (`cad/ferracut/`)](cad/ferracut/)** — 1:1 mm, single `CUT` layer, closed R12 polylines, no bends
- **[Launch Full Legacy CAD Pro (`pump-housing-cad.html`)](https://sgeowen.github.io/Pump_housing_and_mount/pump-housing-cad.html)** — includes 1D hydraulic simulator & 2D SVG drawings studio
- **Units:** Strict metric (`1 Three.js unit = 1 mm`)

---

## Core Design (`core-cad.html`)

- **Independent Flat Laser-Cut Plates (No Bends, No Pump/PVC DIN Rails):**
  - **Lower Pump Deck (`×1`):** `320 × 150 × 3 mm` flat plate mounted on 3× direct backplate L-brackets (`20×` Kamoer NKP-DA-S10B pumps, `M3×16` bolts & Nylocs). No tie-rod holes.
  - **Upper PVC Double-Collar Stack (`×2`):** Two identical `320 × 150 × 3 mm` flat plates joined **only to each other** by 4× short M6 threaded tie-rods (`16×` washers & Nyloc nuts) to keep all 10× DN25 PVC wells rigid.
  - **Top Rail 3 Only:** Single `TS35×7.5` DIN rail kept for wiring terminal lever clips (90 conductors).
- **Mobile-First UX:** Thumb-zone bottom dock (`Controls`, `Parts`, `Views`, `DXF`, `BOM`), slide-up sheets, one-tap **`Yellow Box`** & **`Backplate`** quick-hide toggles, **25 individual component Hide/X-Ray toggles**, and **0–100% exploded view** slider.
- **3D Tubing Routing & Clash Checker:** 4 architectures (`Up L / Down R`, `Rear Chase`, `5L / 5R Risers`, `Thru-Plate`), `3×5 Silicone` / `4×2.5 PU`, unit isolation (`U1–U10`), and live clearance/clash HUD.
- **Ferracut-Ready DXF Pack ([`cad/ferracut/`](cad/ferracut/)):**
  - `pump_plate_320x150.dxf` (`qty 1` — 60 holes)
  - `pvc_column_plate_320x150.dxf` (`qty 2` — 24 holes, includes 4× Ø6.5 M6 tie-rod holes)
  - `gland_bulkhead_294x86.dxf` (`qty 1`, optional)
  - `float_u_plate_45x25.dxf` (`qty 10`, optional — fixed CW U-slot arc)
  - Regenerate anytime with `node scripts/export-ferracut-dxf.mjs`.

---

## Opening & Developing Locally

- **Quick open (no server needed):** Double-click `pump-housing-cad.html` directly in any modern browser.
- **Rebuilding after editing `src/` or `styles/cad.css`:**
  ```bash
  node scripts/build.mjs
  # or: npm run build
  ```
  (Uses built-in Node.js modules only — no `npm install` required.)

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
├── pump-housing-cad.html          # Self-contained built 3D CAD viewer (GitHub Pages + file:// ready)
├── scripts/build.mjs              # Zero-dependency Node.js bundler (src/ + styles/ -> pump-housing-cad.html)
├── package.json                   # Convenience "build" script (zero dependencies)
├── styles/cad.css                 # Responsive Vanilla CSS industrial CAD design system
├── src/
│   ├── template.html              # Source HTML shell used by scripts/build.mjs
│   ├── main.js                    # Entrypoint, Three.js setup, animation loop, window.__CAD_PRO__
│   ├── config/constants.js        # Locked metric dimensions (M), unit palette, fluid properties
│   ├── state/appState.js          # Reactive UI state, sim state, routingData & shared scene ctx
│   ├── three/                     # Procedural PBR textures, materials, geometries, camera & lazy PostFX
│   ├── scene/                     # Modular 3D assemblies (enclosure, pumps, wells, hardware, piping, wiring, dims)
│   ├── analysis/clashCheck.js     # Spatial-hash tube clearance & clash checker
│   ├── simulation/hydraulics.js   # 1D Darcy-Weisbach hydraulic solver & live flow UI
│   ├── drawings/drawingsStudio.js # Parametric 2D SVG / DXF / 1:1 PDF / CSV studio
│   ├── bom/bomTracker.js          # Live BOM tracker & CSV export
│   └── ui/controls.js             # DOM event bindings, sliders & keyboard navigation
├── docs/
│   ├── ARCHITECTURE.md            # Module architecture & coordinate conventions
│   ├── WALL_MOUNT_SPEC.md         # Spec for upcoming 41×41 mm Unistrut brick wall mount & hanging barrels
│   └── ROADMAP.md                 # Phased delivery roadmap
└── .github/                       # Pull request & issue templates
```

---

## Upcoming Milestone: Brick Wall Mount & Hanging Barrels

See [docs/WALL_MOUNT_SPEC.md](docs/WALL_MOUNT_SPEC.md) and [docs/ROADMAP.md](docs/ROADMAP.md) for the planned **PR #2** adding the masonry brick wall, **41×41 mm Unistrut slotted channel** mounting frame, overhead/cantilever strut boom, chains, and suspended barrels.
