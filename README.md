# Pump Housing & Mount — Complete 5-Tier Engineering Atlas & 3D CAD Suite

> **Vision:** To build a weatherproof, automated ten channel dosing and mixing plant discharging into the concrete floor conduit, using accessible modular hardware unified by an interactive millimetre digital twin where every component, assembly, and design decision is transparent, serviceable, and reproducible.

Interactive **5-tier engineering atlas**, **photorealistic studio render catalog (66 assets)**, **mobile-first 3D CAD viewers**, and **optional laser-cut DXF pack** for the twin **ELDON MAS0504021R1021 (RAL 1021 Safety Yellow, 500 × 400 × 210 mm)** 10-channel hydroponic nutrient & strong-pH dosing plant, companion **Dry Control Cabinet**, and **External Brick Pier Mount + IKEA GRILLSKÄR Bench + DN150 Mixing Column with AS/NZS 3500.1 Elevated Air-Gap Potable Mains Break**.

## Quick Launch

- **[Project Vision & 16 Locked Goals (`docs/VISION_AND_GOALS.md`)](docs/VISION_AND_GOALS.md)** — Locked 40-word vision, site & hardware constraints, AS/NZS 3500.1 elevated `≥ 60 mm` air-gap potable mains break, and reconciled CAD charter
- **[Engineering Suite Portal (`index.html`)](https://sgeowen.github.io/Pump_housing_and_mount/)** — Unified landing hub with studio previews and quick launches
- **[5-Tier Engineering Atlas (`atlas.html`) — Recommended](https://sgeowen.github.io/Pump_housing_and_mount/atlas.html)** — All **66 nodes** across **L0 → L4** with high-res photorealistic studio renders, live interactive 3D isolation modellers, specs, use cases, and **171 engineering alternatives**
- **[Core Wet Cabinet CAD (`core-cad.html`)](https://sgeowen.github.io/Pump_housing_and_mount/core-cad.html)** — Upgraded mobile-first 3D CAD viewer with `RoomEnvironment` PBR lighting, Light/Dark studio toggle, 20 Kamoer peristaltic pumps (**Norprene/Santoprene/Viton + PP/PVDF** on strong pH channels U9–U10), **28 individual component toggles**, click-to-inspect raycasting, and direct deep links into `atlas.html`
- **[Dry Control Cabinet CAD (`dry-cabinet-cad.html`)](https://sgeowen.github.io/Pump_housing_and_mount/dry-cabinet-cad.html)** — Upper dry ELDON enclosure, 4 hand-soldered through-hole **`PC817` optocoupler + relay** FR-4 PCBs, **Home Assistant + Tapo P110** AC switching feeding Surface 15 V PSU, diaphragm air pump, and external DN50 **ESP32** local-timer/safety pod
- **[External Wall Mount & Plant CAD (`external-mount-cad.html`)](https://sgeowen.github.io/Pump_housing_and_mount/external-mount-cad.html)** — Purchased **`2.70 m`** (`2 × 1,350 mm`) SS316 41×41 mm Unistrut frame, 4× H3/H4 pine rails, IKEA GRILLSKÄR bench with twin HDPE bund trays & drip-free QDs, DN150 mixing column with **elevated `≥ 60 mm` AS/NZS 3500.1 stainless air-gap tundish break (`25 mm` gravity poly above `2,150 mm` tank)**, and shared **Ø90 concrete floor conduit** (`15 mm` gravity discharge → `1,000 L` hydro reservoir + `25 mm` rainwater → `800 L` tactical tank)
- **[Optional Laser-Cut DXFs (`cad/ferracut/`)](cad/ferracut/)** — 1:1 mm, single `CUT` layer, closed R12 polylines, zero bends (optional custom serviceability upgrades alongside off-the-shelf modular hardware)
- **[Full Legacy CAD Pro (`pump-housing-cad.html`)](https://sgeowen.github.io/Pump_housing_and_mount/pump-housing-cad.html)** — Includes 1D hydraulic simulator & 2D SVG drawings studio
- **Units:** Strict metric (`1 Three.js unit = 1 mm`)

---

## 5-Tier Engineering Atlas (`atlas.html`)

Every single component and nested assembly is documented in isolation with its own **photorealistic studio render** (`assets/renders/*.webp`), **live interactive Three.js PBR isolation modeller** (Orbit, Explode 0–100%, X-Ray, CAD Wireframe Edges, 3D mm Dimension Callouts, Rotor/Float Animation, Light/Dark Studio toggle), exact specifications, operational use case, and **structured engineering alternatives** (pros, cons, cost/complexity delta, and verdict):

| Tier | Hierarchy Level | Nodes | Scope |
| :--- | :--- | :---: | :--- |
| **L0** | Individual Components in Isolation | **36** | Every discrete mechanical, fluidic, electrical, PCB, pneumatic, and structural part (`L0-01` – `L0-36`) |
| **L1** | Groups of Components | **18** | Functional mechanical/electrical/fluidic clusters (`L1-01` – `L1-18`) |
| **L2** | Groups of Groups | **8** | Major subsystem assemblies across Wet Cabinet, Dry Cabinet, and Wall/Bench Plant (`L2-01` – `L2-08`) |
| **L3** | Groups of Groups of Groups | **3** | Complete System Cabinets & External Plant Domains (`L3-01` Wet, `L3-02` Dry, `L3-03` External Mount) |
| **L4** | Groups of Groups of Groups of Groups | **1** | Complete Automated 10-Unit Dosing & Mixing Plant (`L4-01`) |

### Atlas Views
- **Inspector (Split Studio):** Photorealistic studio render + live interactive 3D isolation modeller side-by-side (or full Photo / full 3D), full-screen Lightbox, hierarchy breadcrumb & parent/child drill-down cards, specs table, engineering rationale, and alternatives comparison cards.
- **5-Tier Visual Map:** Interactive tier-by-tier visual catalog of all 66 nodes with live search, subsystem filter, and instant drill-down.
- **Global Alternatives Matrix:** Filterable master table comparing every selected design choice against all **171 considered alternatives** across L0–L4.

---

## Core Design Highlights (`core-cad.html`)

- **Independent Flat Laser-Cut Plates (No Bends, No Pump/PVC DIN Rails):**
  - **Lower Pump Deck (`×1`):** `320 × 150 × 3 mm` flat plate with **60 extruded laser-cut holes** (`20× Ø30 mm` + `40× Ø3.5 mm`), mounted on 3× direct backplate L-brackets (`20×` Kamoer NKP-DA-S10B pumps, `M3×16` bolts & Nylocs). No tie-rod holes.
  - **Upper PVC Double-Collar Stack (`×2`):** Two identical `320 × 150 × 3 mm` flat plates (`24` holes each) joined **only to each other** by 4× short M6 threaded tie-rods (`16×` washers & Nyloc nuts) to keep all 10× DN25 PVC wells dead plumb.
  - **Top Rail 3 Only:** Single `TS35×7.5` DIN rail (`380 mm`) kept for wiring terminal lever clips (90 conductors), fed by the rear 3-sub-loom PET braided harness.
- **Upgraded Studio Viewer UX:** `RoomEnvironment` PBR IBL, Light/Dark Studio toggle, 3D click-to-inspect raycasting card with direct links into `atlas.html`, **28 individual component Hide/X-Ray toggles** (including rear braided harness, 20× helical anti-kink spring guards, and wall-mounted 1/4" mini bit ratchet), and **0–100% exploded view** slider.
- **3D Tubing Routing & Clash Checker:** 4 architectures (`Up L / Down R`, `Rear Chase`, `5L / 5R Risers`, `Thru-Plate`), `3×5 Silicone` / `4×2.5 PU`, unit isolation (`U1–U10`), and live clearance/clash HUD.
- **Ferracut-Ready DXF Pack ([`cad/ferracut/`](cad/ferracut/)):**
  - `pump_plate_320x150.dxf` (`qty 1` — 60 holes)
  - `pvc_column_plate_320x150.dxf` (`qty 2` — 24 holes, includes 4× Ø6.5 M6 tie-rod holes)
  - `gland_bulkhead_294x86.dxf` (`qty 1` — 23 holes)
  - `float_u_plate_45x25.dxf` (`qty 10` — fixed CW U-slot arc)
  - Regenerate anytime with `node scripts/export-ferracut-dxf.mjs`.

---

## Building & Developing Locally

Zero `npm install` required — all build and DXF scripts use built-in Node.js modules only:

```bash
# Rebuild atlas.html, pump-housing-cad.html, dry-cabinet-cad.html & external-mount-cad.html
node scripts/build.mjs

# Regenerate all 4 Ferracut R12 DXF files in cad/ferracut/
node scripts/export-ferracut-dxf.mjs

# Serve locally to browse index.html, atlas.html, and core-cad.html
python3 -m http.server 8000
```

---

## Project Structure

```text
├── index.html                     # Unified Engineering Suite landing hub
├── atlas.html                     # Built 5-Tier Engineering Atlas (66 nodes, 3D isolation + studio renders)
├── core-cad.html                  # Mobile-first Wet Cabinet 3D CAD viewer (28 parts, PBR, raycast inspect)
├── dry-cabinet-cad.html           # Built Dry Control Cabinet 3D CAD viewer
├── external-mount-cad.html        # Built External Brick Wall Mount & 125 L Plant 3D CAD viewer
├── pump-housing-cad.html          # Full Legacy CAD Pro viewer (hydraulics + 2D drawings)
├── assets/renders/                # 66 high-resolution photorealistic WebP studio renders (l0_01..l4_01)
├── cad/ferracut/                  # 4 Ferracut-ready R12 laser-cut DXFs (1:1 mm, single CUT layer)
├── relay-controller/              # 10-Dogbone 8-ch isolated relay controller spec, KiCad PCB & 3D viewer
├── scripts/
│   ├── build.mjs                  # Zero-dependency Node.js bundler for all HTML viewers + atlas.html
│   └── export-ferracut-dxf.mjs    # Parametric Ferracut R12 DXF exporter
├── styles/
│   ├── atlas.css                  # Swiss industrial Light-First + Dark CAD Studio design system
│   └── cad.css                    # CAD Pro stylesheet
├── src/
│   ├── atlas/                     # 5-Tier Atlas data (L0–L4), 66 3D isolation builders, PBR viewer & UI
│   ├── atlasTemplate.html         # HTML shell for scripts/build.mjs -> atlas.html
│   ├── config/constants.js        # Locked metric dimensions (M), unit palette, fluid properties
│   ├── dry/                       # Dry control cabinet CAD modules
│   ├── ext/                       # External wall mount, GRILLSKÄR & DN150 column CAD modules
│   ├── scene/                     # Modular Wet Cabinet 3D assemblies
│   └── three/                     # Procedural PBR textures, materials, geometries & PostFX
└── docs/                          # Architecture, wall-mount spec & roadmap documentation
```
