# Engineering Specification: Brick Wall Mount, 41×41 mm Slotted Channel & Hanging Barrels (PR #2)

> **Status:** Draft Specification — awaiting final barrel count, barrel dimensions, and arrangement details before PR #2 implementation.

## 1. Objective

Extend the 10-unit ELDON MAS0504021R1021 3D CAD Pro viewer with the full physical mounting environment:

1. **Masonry brick wall backdrop** (toggleable solid / wireframe / hidden) behind the enclosure.
2. **41×41 mm slotted steel channel (Unistrut P1000T profile)** mounted to the brick wall to support:
   - The **ELDON MAS0504021R1021 cabinet** via its 4× rear corner mounting lugs.
   - An **overhead / cantilever 41×41 mm strut boom** engineered to suspend barrels from chains.
3. **Chain-suspended barrels** hanging cleanly below and/or beside the cabinet, aligned with the bottom gland bulkhead (`Y = 0`) for external supply/return tubing.
4. **Synced BOM & Drawings** covering strut cut lengths, masonry anchors, channel nuts, gusset brackets, eyebolts, chains, shackles, and wall-anchor drill coordinates.

---

## 2. Coordinate Datum & Clearances

All dimensions inherit the cabinet's strict metric origin (`1 unit = 1 mm`):

| Feature | X (mm) | Y (mm) | Z (mm) | Notes |
| :--- | :--- | :--- | :--- | :--- |
| ELDON cabinet rear wall | `-200 .. +200` | `0 .. 500` | `0 .. 1.5` | Existing datum |
| 4× Rear mounting lugs | `±182` | `24`, `476` | `-4.5 .. -0.5` | `20 × 20 × 4 mm` steel lugs |
| **41×41 mm Unistrut rails (horizontal)** | `TBD (≥ ±350)` | `24`, `476` (centers) | `-45.5 .. -4.5` | Flush against rear of lugs (`41 mm` deep) |
| **Brick wall front face** | `±1000+` | `-900 .. +1100` | `-45.5` (extending to `-155.5`) | Standard brick courses (`215 × 65 mm` + `10 mm` mortar) |
| **Overhead / cantilever strut boom** | `TBD` | `TBD` | `-45.5 .. +TBD` | Gusseted 90° strut brackets / gallows arm |
| **Hanging chains & barrels** | `TBD` | `TBD` | `TBD` | Clear of cabinet door swing (`0°..135°` on left hinge `X = -200, Z = 210`) |

> [!IMPORTANT]
> **Door Swing & Service Clearance Check**
> The ELDON cabinet door hinges on the **left edge** (`X = -200 mm, Z = 210 mm`) and opens up to `135°` toward `-X / +Z`. Any cantilever arms, chains, or barrels mounted on the left side or overhead must stay outside the `400 mm` door sweep envelope — or the clash analyzer will flag clearance warnings.

---

## 3. Structural Hardware Breakdown (Planned)

### A. 41×41 mm Slotted Channel (`P1000T` Profile)
- **Cross-section:** `41 mm` wide × `41 mm` deep × `2.5 mm` wall thickness, `22 mm` open front slot with `7 mm` inward-returned lips, and `14 × 28 mm` oblong rear mounting slots on `50 mm` centers.
- **Finish:** Hot-dip galvanized steel (reusing PBR zinc/galv material style).
- **Fasteners:**
  - `M10` masonry sleeve anchors / chemical resin studs into brick mortar/brick centers (avoiding brick edges).
  - `M10` zebra/spring channel nuts (`Zebedees`) + `M10 × 25 mm` hex bolts + square plate washers for cabinet lugs and brackets.
  - Plastic end caps (`41×41 mm` black LDPE) on all exposed strut ends.

### B. Overhead / Cantilever Barrel Support Frame
- Vertical `41×41 mm` wall uprights bolted to brick wall + horizontal cabinet cross-rails + cantilevered `41×41 mm` boom arms with **4-hole 90° gusseted brackets** or **45° diagonal strut braces** for load rating.
- Forged **M10 / M12 shoulder eyebolts** (or Unistrut beam hanger clevises) secured with channel nuts + lock washers along the boom.

### C. Chains & Hanging Barrels
- Galvanized or 316 stainless short-link chain (modeled with instanced torus/oval chain links for 60 FPS) + bow shackles / quick-links.
- Barrel suspension harness / drum chime clamps or twin cradle straps supporting each barrel level and plumb.

---

## 4. Open Parameters Needed Before PR #2 Implementation

Please confirm these values when ready to start PR #2:

- [ ] **Barrel count:** How many barrels in total? (e.g., 1, 2, 4, or 10 reservoirs?)
- [ ] **Barrel size / type:** Capacity & dimensions (`Ø diameter × height` in mm, e.g., 20 L / 25 L carboy, 60 L blue open-head drum, 200 L steel/HDPE drum, etc.) and approximate full weight (kg) for strut brace sizing.
- [ ] **Position relative to cabinet:** Hanging **directly below** the cabinet, **beside** the cabinet (left/right), or **both**?
- [ ] **Height above floor:** Approximate cabinet bottom elevation (`Y = 0` relative to floor) and desired barrel bottom clearance above floor.
- [ ] **Chain attachment style:** Single top bail/eyebolt, twin side-lug chains, or cradle sling underneath each barrel?
- [ ] **External tubing:** Should PR #2 also route the 10 IN / 10 OUT silicone tubes from the bottom gland bulkhead (`Y = 0`) into the barrel lids, or leave external tubing for PR #3?

---

## 5. Planned Scene & UI Additions (PR #2)

- **New 3D Module:** `src/scene/wallMount.js` rendering into the pre-reserved `ctx.groups.wallMount`.
- **Scene Extensions:** Adjust camera far plane, `OrbitControls.maxDistance`, shadow frustum, and dynamic ground plane height when wall mount mode is visible.
- **UI Controls:** Collapsible **Wall Mount & Hanging Barrels** section in the right sidebar (brick wall visibility, strut rail length, cantilever projection, barrel count/chain drop sliders) + dedicated camera presets (`Full Wall Elevation`, `Unistrut & Anchors`, `Hanging Barrels`).
- **BOM & Drawings:** Append Unistrut cut lengths, anchor/bracket/chain quantities to `src/bom/bomTracker.js`, and optionally add **Sheet 5: Brick Wall Mount & Anchor Layout** in `src/drawings/drawingsStudio.js`.
