# Vision Statement & Project Goals — Pump Housing & Mount

> **Status:** Locked Charter (agreed via `/grill-me` objectives review)  
> **Primary Application:** Automated 10-channel outdoor hydroponic nutrient & pH dosing/mixing plant discharging into a `1,000 L` hydroponic reservoir, sharing an underground concrete floor conduit with a `10,000 L` rainwater → `800 L` tactical tank transfer line.

---

## Vision Statement (40 Words)

> To build a weatherproof, automated ten channel dosing and mixing plant discharging into the concrete floor conduit, using accessible modular hardware unified by an interactive millimetre digital twin where every component, assembly, and design decision is transparent, serviceable, and reproducible.

---

## Locked Constraints vs. Open Design Space

### Fixed Site & Already-Purchased Hardware
| Item | Locked Specification |
| :--- | :--- |
| **Brick Pier Footprint** | `1,090 mm` wide masonry pier (`X = −560 .. +530 mm`) |
| **Concrete Floor Conduit** | Shared Ø90 mm stub (`X = −560 mm`) carrying **two separate poly lines**:<br>1. **25 mm metric poly** (`10,000 L` rainwater tank → ball valve → `800 L` tactical tank)<br>2. **15 mm metric poly** (mixing system gravity discharge → `1,000 L` hydroponic reservoir) |
| **Bulk Rainwater Tank** | `10,000 L` slimline tank adjacent right (`X = +530 .. +3,950 mm`, top height **`Y = 2,150 mm`**) |
| **Potable Mains Stub** | Above-tank wall tap/stub (`X = +1,325 mm, Y = 2,440 mm`, `+290 mm` above tank top) |
| **Enclosures (Purchased)** | `2×` yellow **ELDON MAS0504021R1021** IP66 steel cabinets (`400 W × 500 H × 210 D mm`, RAL 1021) |
| **Strut Channel (Purchased)** | **`2.70 m`** total of `41 × 41 mm` SS316 slotted strut channel *(not `3.00 m`)* |
| **Chemical Bench** | **IKEA GRILLSKÄR** outdoor steel cabinet below the pier |
| **Dosing Pumps** | **Peristaltic pumps** (`10` channels; acid-resistant elastomers required on pH channels) |
| **AC Power Control** | **Tapo P110** smart plug orchestrated by Home Assistant |

### Open Modular Design Space
- **Internal mounting plates & brackets:** Standard off-the-shelf modular hardware (DIN rails, strut, PVC fittings) with minimal custom 3D-printed or laser-cut parts *only* where they measurably speed up 5-minute field servicing.
- **Control PCBs:** Custom **hand-soldered through-hole PCBs** (relays, `PC817` optocouplers, screw terminals, ATO fuses) optimised for easy home assembly and rapid repair.
- **Budget Philosophy:** No arbitrary hard cap — spend whatever is justified to achieve **zero-mess reliability, strong-acid chemical durability, and 5-minute field serviceability**.

### Conflict Resolution Priority
When two goals compete, resolve in this strict order:
1. **Fail-closed safety & potable mains isolation** (zero town-water backflow, zero runaway dosing/flooding)
2. **Zero-mess reliability & 5-minute field serviceability**
3. **Chemical durability & outdoor weather resilience**
4. **Off-the-shelf modularity & hand-repairability**
5. **Compactness & cost**

---

## Project Goals (16 Locked Goals)

### A. Hydraulic Discharge, Water Supply & Process Core
1. **Share the Ø90 mm concrete floor conduit cleanly across both downstream targets** — Route the ball-valve-controlled **25 mm metric poly line** from the `10,000 L` rainwater tank to the **`800 L` tactical tank**, alongside the **15 mm metric poly discharge line** from the mixing system to the **`1,000 L` hydroponic reservoir**.
2. **Guarantee pure-gravity batch discharge and line flushing into the `1,000 L` reservoir** — Position the mixing column outlet higher than the `1,000 L` reservoir inlet so every single-batch dose drains cleanly by gravity down the `15 mm` poly line, assisted by a gravity water flush to clear residual concentrate.
3. **Deliver accurate, cross-contamination-free 10-channel peristaltic dosing** — Dose 10 independent hydroponic liquids via peristaltic pumps through dedicated DN25 metering wells (`±2–5%` batch accuracy) with closed-loop verification from vertical reed float switches, inline flow sensors, and column level sensors.
4. **Mix complete single batches homogeneously without precipitation** — Pre-dilute with water inflow and agitate with diaphragm air injection inside the UV-shielded mixing column before dumping each finished batch once into the `15 mm` discharge line.
5. **Enforce High-Hazard potable mains protection with a physical elevated air-gap break** — Use the `10,000 L` rainwater tank as primary supply, and protect the potable mains backup/rinse connection with upstream isolation + dual check + PRV + upstream control valve discharging across a **true physical Air Gap (open tundish/funnel with ≥ 50 mm visible vertical air gap)** into the open top of a **`25 mm` poly riser elevated above the `2,150 mm` height of the `10,000 L` tank**, gravity-feeding the mixing column / dilution & flush header directly (AS/NZS 3500.1 High-Hazard compliance with zero annual RPZD certification).

### B. Chemical Durability, Zero-Mess Storage & Fail-Safety
6. **Survive both hydroponic mineral salts and strong pH adjusters** — Engineer all wetted paths on concentrated pH acid (phosphoric/nitric/sulfuric) and alkali (KOH) channels using acid/alkali-resistant elastomers (Norprene/Santoprene/Viton) and PP/PVDF/HDPE/PVC fittings—**zero exposed brass, mild steel, or acid-vulnerable acetal (POM)** in aggressive fluid paths.
7. **Deliver zero-mess, `< 2-minute` concentrate swaps inside the IKEA GRILLSKÄR** — Store all 10 stock containers inside the UV-shielded GRILLSKÄR cabinet using drip-free quick-disconnects (lid or side-shoulder), secondary spill tray/bunding, and a protected, kink-free tubing chase rising cleanly into the lower yellow cabinet.
8. **Guarantee fail-closed hardware and software safety against crop loss or flooding** — Combine **Normally Closed (NC) auto-return ball valves**, **ESP32 local max-runtime / max-dose cutoffs**, peristaltic roller occlusion (zero siphon), an elevated anti-siphon air loop, and **Tapo P110 hard AC power cutoff** orchestrated by Home Assistant so neither the `10,000 L` tank nor strong acid can runaway-dose on power or Wi-Fi loss.

### C. Physical Site Fit, Enclosure Separation & Modular Hardware
9. **Fit the fixed outdoor brick pier and already-purchased core hardware exactly** — Mount cleanly onto the `1,090 mm` brick pier using the **2× purchased yellow ELDON cabinets** (`MAS0504021R1021`), the **`2.70 m` purchased SS316 strut channel**, and the IKEA GRILLSKÄR below, engineered for harsh outdoor Australian UV, rain, and coastal/chemical weather.
10. **Enforce strict Wet/Dry physical and electrical separation** — Keep all liquids, pumps, metering wells, and tubing inside the lower yellow ELDON cabinet while isolating power supplies, control PCBs, relays, and pneumatics inside the upper yellow ELDON cabinet with zero wet penetrations into the dry zone.
11. **Prioritise zero-mess reliability and 5-minute field serviceability above all else** — When trade-offs arise, favour clean access, rapid tool-minimal swaps (snap-tab pump heads, WAGO levers, quick-disconnects, independently removable internal decks), and durable components over arbitrary budget cuts.
12. **Use accessible modular off-the-shelf hardware with minimal custom parts** — Build around standard modular hardware (DIN rails, strut, PVC fittings) and introduce custom 3D-printed or laser-cut parts *only* where they directly improve alignment and 5-minute serviceability.

### D. Control Architecture & Hand-Solderable Electronics
13. **Split orchestration cleanly between Home Assistant, Tapo P110, and ESP32** — Home Assistant orchestrates schedules, recipes, remote UI, and **Tapo P110** 240 V AC power switching; the **ESP32** (housed outside the steel cabinet in an RF-transparent weatherproof pod) owns fine local timers, local sensors, safety interlocks, and status reporting back to Home Assistant.
14. **Design custom control PCBs specifically for hand-soldered through-hole repairability** — Fabricate isolated control boards using accessible, hand-solderable through-hole components (`PC817` optocouplers, relays, screw terminals, ATO fuses) so any channel can be diagnosed and repaired with a standard soldering iron.

### E. Digital Twin, Decision Auditability & Reproducibility
15. **Maintain a static `1:1 mm` design-to-build digital twin as the single source of truth** — Use the interactive browser CAD viewers and BOM to verify every physical clearance, clash, tubing path, and gravity elevation drop before cutting material or connecting the live `1,000 L` reservoir.
16. **Keep every component, nested assembly, and alternative transparently documented** — Maintain the 5-tier interactive Atlas (`L0`–`L4`), studio visuals, and zero-dependency GitHub Pages build so every design decision, material choice, and alternative trade-off remains clear, auditable, and reproducible.

---

## Reconciliation Log (All 6 Updates Completed)

All six engineering updates between the legacy CAD/Atlas files and this locked charter have been implemented across the 3D CAD viewers (`external-mount-cad.html`, `dry-cabinet-cad.html`, `core-cad.html`), the 5-tier Interactive Atlas (`atlas.html`), the portal (`index.html`), and all affected photorealistic studio visuals (`assets/renders/*.webp`):

1. **[Completed] Strut budget (`2.70 m` purchased):** Updated `src/ext/extConstants.js` (`vertLen` from `2 × 1,500 mm = 3.00 m` → `2 × 1,350 mm = 2.70 m` at `±320 mm`, `Y = 1,030..2,380 mm`), verified cabinet & timber rail vertical spacing (`+79 mm` below Rail 1, `+99 mm` above Rail 4, zero cabinet shift) and gravity clearance to the mixing column.
2. **[Completed] Concrete floor conduit dual-line spec:** Updated `src/ext/extTubing.js`, `src/ext/extFullWall.js`, `src/atlas/`, and studio renders so the mixing-column discharge is **15 mm metric poly** → **`1,000 L` hydroponic reservoir**, alongside the **25 mm metric poly** line (`10,000 L` tank → **`800 L` tactical tank**) inside the shared Ø90 mm floor conduit (`X = −560 mm`).
3. **[Completed] High-Hazard mains air-gap break (`Y > 2,150 mm`):** Replaced the continuous pressurized `4 mm` mains line in `src/ext/extTubing.js`, `src/extMain.js`, `src/atlas/`, and renders with an **upstream isolation + dual check + PRV + upstream 24 V NC auto-return control valve** discharging across a **≥ 60 mm (`≥ 2 × 25 mm`) visible physical air gap into a brushed stainless open tundish/funnel** above both the `2,150 mm` `10,000 L` tank top and column top cap, feeding a continuous downhill **`25 mm` metric poly gravity line** directly into the mixing column top cap (AS/NZS 3500.1 High-Hazard compliance, zero annual RPZD fees).
4. **[Completed] Acid/alkali wetted materials on pH channels:** Updated `core-cad.html`, `src/atlas/`, BOMs, and renders to specify **Norprene/Santoprene/Viton** peristaltic/transfer tubing and virgin **PP/PVDF/HDPE/PVC** fittings (zero exposed brass, mild steel, or acid-vulnerable POM/acetal) on strong-acid and KOH channels (`U9–U10`).
5. **[Completed] Hand-soldered `PC817` PCB & HA/ESP32/Tapo P110 architecture:** Updated Dry Cabinet 3D geometry (`src/dry/dryPcbs.js`, `src/dry/dryBom.js`, `src/dryTemplate.html`), Atlas nodes, and renders to show **24× hand-soldered through-hole DIP-4 `PC817`** optocouplers, **4 relays** (15 mm hydro dump NC, 800 L tactical NC, upstream mains air-gap NC, air pump), **Home Assistant + Tapo P110** (IP55 box) hard 240 V AC cutoff upstream of the 15 V Surface PSU, and **ESP32** local fine-timer/interlock ownership inside the external DN50 PVC pod.
6. **[Completed] IKEA GRILLSKÄR tubing chase & spill bunding:** Upgraded `src/ext/extFullWall.js`, `src/atlas/`, and studio renders with **twin 62 mm yellow HDPE secondary spill bund trays (`28 L` gross ea.)**, `< 2-minute` valved drip-free quick-disconnects (side-shoulder 90° on 20 L buckets; PP/PVDF on pH vessels), rear EPDM mid-shelf slot, and an upturned brushed stainless worktop tube collar.
