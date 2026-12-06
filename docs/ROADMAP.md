# Project Roadmap

## Phase 1 — Repository Organization, ES Modules & Self-Contained Build (Done)
- [x] Refactor monolithic 4,514-line HTML into 21 strictly acyclic ES modules (`src/`) + responsive Vanilla CSS (`styles/cad.css`).
- [x] Add zero-dependency bundler (`scripts/build.mjs`) producing self-contained `pump-housing-cad.html` (works on GitHub Pages & `file://`).
- [x] Fix mobile/tablet UI collisions, GPU PostFX startup stalls, and default full-cabinet camera framing.
- [x] Add `README.md`, `.gitignore`, `docs/ARCHITECTURE.md`, `docs/WALL_MOUNT_SPEC.md`, and `.github/` PR & issue templates.
- [x] Reserve `ctx.groups.wallMount` extension point for Phase 2.

## Phase 2 — Brick Wall Mount, 41×41 mm Slotted Channel & Hanging Barrels (Next PR)
- [ ] Finalize barrel count, dimensions, hanging layout, and load clearances in [WALL_MOUNT_SPEC.md](WALL_MOUNT_SPEC.md).
- [ ] Build `src/scene/wallMount.js`:
  - [ ] Toggleable brick wall with realistic brick/mortar coursing and M10 masonry anchors.
  - [ ] True-profile `41×41 mm` slotted Unistrut (`P1000T`) horizontal cabinet rails, uprights, gusseted brackets, channel nuts, and end caps.
  - [ ] Overhead / cantilever `41×41 mm` boom, forged eyebolts, instanced chain links, shackles, and suspended barrels.
- [ ] Add sidebar controls, camera presets (`Full Wall`, `Unistrut Detail`, `Hanging Barrels`), and 3D wall-mount dimensions.
- [ ] Add wall-mount & rigging hardware lines to the interactive BOM (`src/bom/bomTracker.js`).

## Phase 3 — External Tubing Integration & Fabrication Drawings (Future PR)
- [ ] Route external supply/return silicone hoses from bottom gland bulkhead barbs into hanging barrel bulkheads/lids.
- [ ] Include static elevation head from hanging barrel liquid height in the 1D Darcy–Weisbach hydraulic solver.
- [ ] Add **Sheet 5: Brick Wall Mount & Anchor Drill Template** to the 2D SVG/DXF/1:1 PDF Drawings Studio.
