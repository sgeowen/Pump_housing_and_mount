# Architecture Guide

## Coordinate System & Metric Datum

All 3D geometry and 2D engineering drawings use **strict millimeters** (`1 Three.js unit = 1 mm`):

| Axis | Direction | Cabinet Extent | Notes |
| :--- | :--- | :--- | :--- |
| **X** | Left (`-`) to Right (`+`) | `-200 mm` to `+200 mm` | Centered on cabinet midline (`X = 0`). |
| **Y** | Bottom (`0`) to Top (`+`) | `0 mm` to `500 mm` | Cabinet floor rests at `Y = 0`; bottom gland barbs protrude below `Y = 0`. |
| **Z** | Rear (`0`) to Front (`+`) | `0 mm` to `210 mm` | Cabinet rear exterior wall is `Z = 0`; mounting lugs sit at `Z = -2.5 mm`; door face is `Z ≈ 212 mm`. |

### Datum Reserved for Brick Wall & 41×41 mm Unistrut Mount (PR #2)

- Cabinet rear mounting lugs occupy `Z = -4.5 mm` to `-0.5 mm` (centered at `Z = -2.5 mm`).
- **41×41 mm Unistrut slotted channel** mounts flush behind the lugs from `Z = -45.5 mm` to `Z = -4.5 mm`.
- **Brick wall face** sits at `Z = -45.5 mm` (extending rearward into `-Z`).

---

## Module Architecture & Build Pipeline

Source code is organized as strictly acyclic native ES modules under `src/` paired with a zero-dependency Vanilla CSS stylesheet (`styles/cad.css`). Running `node scripts/build.mjs` (or `npm run build`) topologically bundles all modules and inlines CSS into **`pump-housing-cad.html`**, so the deliverable works identically on GitHub Pages (`https://sgeowen.github.io/Pump_housing_and_mount/pump-housing-cad.html`) and when double-clicked locally via `file://`.

| Module | Responsibility |
| :--- | :--- |
| `src/template.html` | Source HTML shell bundled by `scripts/build.mjs` into `pump-housing-cad.html`. |
| `scripts/build.mjs` | Zero-dependency Node.js bundler inlining `styles/cad.css` and topologically sorted `src/**/*.js`. |
| `src/config/constants.js` | Immutable metric dimensions (`M`), `UNIT_COLORS`, `FLUIDS`, `BOM_KEY`, `BEACON_DUR`, `getPlateRearZ()`. |
| `src/state/appState.js` | Shared mutable `state`, `sim`, `routingData`, `camLerp`, `bomState`, and runtime Three.js container `ctx`. |
| `src/three/textures.js` | Procedural PBR `CanvasTexture` generators (zinc spangle, powder coat, brushed metal, threads, knurling, labels). |
| `src/three/materials.js` | Shared PBR material registry (`createMaterials`), section clipping assignment, and PBR/CAD/Clay shading modes. |
| `src/three/geometry.js` | Group disposal, CAD edge overlays, custom Lathe/Extrude geometries, nuts, and stepped barb fittings. |
| `src/three/camera.js` | Responsive default framing (`getDefaultCameraPose`), smooth lerping (`flyCamera`), presets & beacon. |
| `src/three/postfx.js` | Lazy opt-in GPU post-processing (`EffectComposer`, `GTAOPass`, `UnrealBloomPass`) preventing startup stalls. |
| `src/scene/enclosure.js` | ELDON RAL 1021 cabinet, hinged door, galvanized backplate, TS35 DIN rails, and green clip/L-bracket pairs. |
| `src/scene/pumpShelf.js` | Nested PVC downpipe deck builder, 4×5 Kamoer pump grid coordinates, row-matched unit mapping, and Rail 1 shelf. |
| `src/scene/pvcWells.js` | 10× DN25 hollow PVC wells, reducers, dual-barb tees, dynamic water columns, floats, and M6 calibration stacks. |
| `src/scene/hardware.js` | Rail 3 90× instanced lever clips, bottom gland bulkhead, wall silicone clips, and EPT flow sensors. |
| `src/scene/piping.js` | All 4 barb piping routing engines, sleeved arcs, instanced spring guards, and `routingData` population. |
| `src/scene/wiringAndTools.js` | 3-sub-loom rear wire harness, braided umbilical exits, wall-mounted 90° mini ratchet, and fit-check ghost. |
| `src/scene/dimensions.js` | 3D sprite dimension callouts and category filtering. |
| `src/scene/rebuild.js` | `rebuildAll()` orchestrator synchronizing 3D assemblies, HUD clearance metrics, BOM, and open 2D drawings. |
| `src/analysis/clashCheck.js` | 10 mm spatial-hash 3D tube clearance and clash detector. |
| `src/simulation/hydraulics.js` | 1D Darcy–Weisbach + barb K-loss solver, pressure/velocity tube heatmap, live well fill/drain physics & drawer UI. |
| `src/drawings/drawingsStudio.js` | 4 parametric SVG sheets, DXF exporter, Cut-List CSV generator, and 1:1 print sheet renderer. |
| `src/bom/bomTracker.js` | Live 26-item BOM calculation, `localStorage` checkbox state, search filter, click-to-focus, and CSV export. |
| `src/ui/controls.js` | DOM event listeners, responsive mobile sidebar collapse, sliders, and keyboard navigation. |
| `src/main.js` | Scene/renderer bootstrap, `requestAnimationFrame` loop, and `window.__CAD_PRO__` inspection API. |

---

## Adding a New 3D Assembly (e.g., `src/scene/wallMount.js`)

1. Add geometric constants to `M` in `src/config/constants.js` and toggle/parametric defaults to `state` in `src/state/appState.js`.
2. Create `src/scene/wallMount.js` targeting `ctx.groups.wallMount` (already reserved in `ctx.groups` and added to the scene in `src/main.js`).
3. Call `buildWallMount()` inside `rebuildAll()` in `src/scene/rebuild.js`.
4. Add camera presets in `src/three/camera.js`, UI toggles/sliders in `src/template.html` + `src/ui/controls.js`, BOM rows in `src/bom/bomTracker.js`, and optional Sheet 5 drawings in `src/drawings/drawingsStudio.js`.
5. Run `node scripts/build.mjs` to regenerate `pump-housing-cad.html`.
