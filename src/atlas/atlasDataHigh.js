/**
 * High-Level Systems Engineering Hierarchy (Tiers L4, L3, L2, L1 — 30 Group Nodes)
 * Strict 5-Tier Taxonomy:
 *   L4 (1)  = Groups of Groups of Groups of Groups (Complete Automated Dosing Plant)
 *   L3 (3)  = Groups of Groups of Groups (Station Systems)
 *   L2 (8)  = Groups of Groups (Functional Sub-Assemblies / Decks)
 *   L1 (18) = Groups of Components (Component Clusters / Sub-Modules)
 *   L0 (36) = Individual Components in Isolation (in atlasDataComponents.js)
 */

export const HIGH_TIER_NODES = [
  // =========================================================================
  // TIER 4 (L4) — COMPLETE INTEGRATED PLANT (GROUPS OF GROUPS OF GROUPS OF GROUPS)
  // =========================================================================
  {
    id: 'L4-01',
    tier: 4,
    parentId: null,
    childrenIds: ['L3-01', 'L3-02', 'L3-03'],
    title: 'Complete Automated 10-Channel Dosing & Mixing Plant',
    subtitle: 'Split twin-ELDON wet/dry outdoor wall station, 3.00 m SS316 strut pier, GRILLSKÄR 125 L chemical bench & DN150 mixing column',
    domain: 'System',
    category: 'Plant Architecture',
    renderFile: 'l4_01.webp',
    renderSource: 'Studio AI Master',
    dxfKey: null,
    qty: '1 complete plant',
    dims: '1,340 W × 2,480 H × 680 D mm',
    material: 'RAL 1021 Steel · 316SS · H3/H4 Pine · DWV PVC · HDPE',
    datum: 'Pier X = -560..+530 mm · Floor Y = 0..2,480 mm',
    unitCostAud: '~$1,480 AUD (DIY BOM)',
    useCase: 'Delivers repeatable, closed-loop 10-channel reagent dosing into a central aerated batch-mixing column on an exposed Australian brick pier. Physically enforces a hard vertical wet/dry separation: hazardous/corrosive liquids and 20 peristaltic pumps reside in the lower IP66 box above a 125 L GRILLSKÄR reagent bench, while all 24V/15V power conversion, galvanic optocoupler isolation, and relay logic live high and dry in the upper IP66 box with an external RF-transparent DN50 PVC Wi-Fi controller pod.',
    specs: [
      ['Dosing Channels', '10 independent channels (U1–U10, 20× Kamoer 24V pumps)'],
      ['Bulk Storage Capacity', '125 L total (5× 20 L tapered HDPE buckets + 5× 5 L drums)'],
      ['Enclosure Architecture', '2× ELDON MAS0504021R1021 IP66 (500×400×210 mm) stacked'],
      ['Power Budget', 'Single 15V DC 6A (90W) Surface Dock PSU → 24V boost + Iso 5V'],
      ['Structural Budget', 'Exact 3.00 m SS316 41×41 mm P1000T strut (2× 1.5 m) + 4 pine rails'],
      ['Control Isolation', 'Full galvanic moat (PC847 optos + isolated 5V DC-DC, zero shared GND)'],
      ['Verification Method', 'Dual closed-loop: 10× DN25 M10 float wells + 10× inline EPT flow sensors'],
      ['Batch Mixing Stage', 'Wall-mounted DN150 DWV column w/ air sparging & 3× capacitive sensors']
    ],
    dfmNotes: [
      'Lower wet box sits at Y = 1,120 mm — giving 200 mm worktop clearance above the 920 mm GRILLSKÄR stainless bench for tube sweeps and drip inspection.',
      'Upper dry box sits at Y = 1,770 mm (150 mm vertical umbilical gap) so any wet-box leak falls strictly downward by gravity away from electronics.',
      'Left-hinged ELDON doors (400 mm sweep at 135°) clear both the DN50 ESP32 pod (+125 mm margin) and the DN150 mixing column.'
    ],
    alternatives: [
      {
        name: 'Split Twin-ELDON Wet/Dry Wall Station + GRILLSKÄR Bench (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$1,480 AUD)',
        scores: { cost: 8, reliability: 9, serviceability: 9, compactness: 9, durability: 9 },
        pros: ['Zero cross-contamination between corrosive dosing leaks and control PCBs', 'Eye-level servicing for pumps, floats, and terminal blocks', 'Fits narrow 1,090 mm brick pier between window jamb and rainwater tank'],
        cons: ['Requires inter-cabinet 22-core pump + 23-core sensor umbilicals', 'Two separate IP66 enclosures increase total wall height to ~2.4 m'],
        verdict: 'Optimal balance of IP66 outdoor survivability, electrical safety, repairability, and pier footprint.'
      },
      {
        name: 'Single Monolithic 1000×600×300 mm Floor-Standing Control Cabinet',
        selected: false,
        costDelta: '+$420 AUD (+28%)',
        scores: { cost: 6, reliability: 6, serviceability: 7, compactness: 5, durability: 8 },
        pros: ['Single enclosure simplifies internal wiring without external umbilicals', 'One lockable door secures both electronics and hydraulics'],
        cons: ['Single tubing burst inside cabinet mists 24V/15V power boards', 'Blocks the 125 L floor storage zone or doubles floor footprint'],
        verdict: 'Rejected — unacceptable wet/dry fault coupling in a 20-pump chemical dosing system.'
      },
      {
        name: 'Commercial Turnkey PLC + Industrial Venturi/Dosatron Skid',
        selected: false,
        costDelta: '+$6,800 AUD (+460%)',
        scores: { cost: 2, reliability: 10, serviceability: 8, compactness: 6, durability: 10 },
        pros: ['Off-the-shelf UL/CE certified industrial reliability and high flow capacity', 'Water-powered Venturi injectors require no pump electricals'],
        cons: ['Extreme capital cost ($8k–$12k for 10 channels)', 'Venturi dosing accuracy drifts sharply with water pressure and reagent viscosity'],
        verdict: 'Overkill for low-volume batch precision (10–60 mL doses); reserved only for commercial agricultural greenhouses.'
      },
      {
        name: 'Open-Shelf 10-Channel Consumer Aquarium Wi-Fi Dosing Array',
        selected: false,
        costDelta: '-$550 AUD (-37%)',
        scores: { cost: 9, reliability: 4, serviceability: 7, compactness: 8, durability: 3 },
        pros: ['App-ready out of the box with zero PCB soldering or CAD fabrication', 'Very low initial build hours'],
        cons: ['IP20 plastic housings fail rapidly outdoors in UV/rain/humidity', 'Time-only open-loop dosing drifts ±15% as silicone tubes flatten; no physical metering wells'],
        verdict: 'Rejected — unsuitable for outdoor weather exposure or verifiable precision batching.'
      }
    ]
  },

  // =========================================================================
  // TIER 3 (L3) — STATION SYSTEMS (GROUPS OF GROUPS OF GROUPS — 3 NODES)
  // =========================================================================
  {
    id: 'L3-01',
    tier: 3,
    parentId: 'L4-01',
    childrenIds: ['L2-01', 'L2-02', 'L2-03', 'L2-04'],
    title: 'Wet Hydraulic Pump & Metering Cabinet (Lower ELDON)',
    subtitle: 'Flagship core-cad.html rig: 20× Kamoer 24V pumps on independent flat plate, 10× double-collar DN25 PVC wells, EPT flow sensors & Rail 3 terminals',
    domain: 'Wet Cabinet',
    category: 'Enclosure',
    renderFile: 'l3_01.webp',
    renderSource: 'Studio AI Master',
    dxfKey: null,
    qty: '1 station (28 core sub-parts)',
    dims: '400 W × 500 H × 210 D mm',
    material: 'RAL 1021 Steel · 5005-H34 Al · 304 SS · DN25 PVC · Silicone',
    datum: 'Wall Y = 1,120..1,620 mm (Local Y = 0..500 mm)',
    unitCostAud: '~$610 AUD',
    useCase: 'Houses the entire wet hydraulic metering engine inside a single washdown-safe IP66 steel shell. Each of the 10 dosing channels uses a dedicated IN pump (filling its calibrated DN25 PVC measuring well until the M10 float trips, verified by an inline EPT flow sensor) and a dedicated OUT pump (evacuating that exact metered charge to the external mixing column), eliminating siphon drift and tubing-wear calibration error.',
    specs: [
      ['Enclosure', 'ELDON MAS0504021R1021 IP66 (500×400×210 mm, RAL 1021)'],
      ['Deck Architecture', 'Independent flat Ferracut plates (1× Pump + 2× PVC Collar, zero bends)'],
      ['Actuation', '20× Kamoer NKP-DA-S10B 24V DC peristaltic pumps (85 mL/min each)'],
      ['Volumetric Verification', '10× hollow DN25 PVC wells + M10 reed floats + M6 1.0 mm/turn cal rods'],
      ['Flow Telemetry', '10× staggered EPT SZ barbed optical/Hall flow sensors (14+ mm gap)'],
      ['Tubing Architecture', 'Up L / Down R staggered wall corridors, 0 clashes, +21.5 mm door clearance'],
      ['Electrical Interface', 'Top Rail 3 TS35 DIN + 90× WAGO lever clips + 3-sub-loom rear chase'],
      ['DFM Pack', '4 Ferracut-ready R12 DXFs (CUT layer, 1:1 mm, closed polylines)']
    ],
    dfmNotes: [
      'Lower Pump Plate (Y=112 mm) and Upper PVC Collar Stack (Y=262/314 mm) are mechanically decoupled so pump replacement never disturbs calibrated wells.',
      '51 mm vertical clearance between pump motor tops and well dual-barb tees allows tool access with the onboard 90° mini bit ratchet.',
      'All 20 fluid lines enter/exit cleanly through the bottom 294×86 mm gland bulkhead plate, separating Left IN, Right OUT, and Center Dry umbilicals.'
    ],
    alternatives: [
      {
        name: 'Independent Flat Ferracut Plates Inside ELDON IP66 (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$610 AUD)',
        scores: { cost: 9, reliability: 9, serviceability: 9, compactness: 9, durability: 9 },
        pros: ['Zero sheet-metal bending fees at Ferracut — pure 2D flat laser cuts', 'Pump deck drops out independently of the rigid twin-collar PVC cage', 'Eliminates two unused DIN rails and 6 green rail clips vs legacy design'],
        cons: ['Requires 7× stainless L-brackets bolted directly to galvanized backplate', 'Tight 51 mm inter-deck wrench space requires 90° mini ratchet for rear M3 nuts'],
        verdict: 'Fastest to fabricate, stiffest mechanically, and cleanest service architecture.'
      },
      {
        name: 'Legacy Folded PVC Downpipe Shelves on 3× TS35 DIN Rails',
        selected: false,
        costDelta: '-$65 AUD (-11%)',
        scores: { cost: 9, reliability: 6, serviceability: 6, compactness: 7, durability: 6 },
        pros: ['Uses cheap hardware-store 100×50 mm PVC downpipe sections', 'Slides vertically along DIN rail slots'],
        cons: ['Hand-drilling 84 precision holes in thin PVC introduces cracking & misalignment', 'DIN-clip cantilever flexes when pushing tight silicone hoses onto barbs'],
        verdict: 'Superseded by commit 14a7da6 — laser-cut metal plates solve flex, tolerance stackup, and drilling labor.'
      },
      {
        name: '3D-Printed PETG / Glass-Filled PA12 Modular Internal Racks',
        selected: false,
        costDelta: '-$20 AUD (-3%)',
        scores: { cost: 8, reliability: 6, serviceability: 8, compactness: 8, durability: 5 },
        pros: ['Enables integrated clip-in cable channels and rounded pockets', 'No external laser-cut vendor wait time'],
        cons: ['320 mm span exceeds standard 250 mm printer beds (needs spliced joints)', 'PETG creeps under sustained summer enclosure heat (45–55°C in Australian sun)'],
        verdict: 'Avoid for primary structural decks; acceptable only for low-load clips or sensor brackets.'
      },
      {
        name: 'Clear Polycarbonate Wall Box (Fibox ARCA / Spelsberg)',
        selected: false,
        costDelta: '+$145 AUD (+24%)',
        scores: { cost: 6, reliability: 8, serviceability: 8, compactness: 8, durability: 7 },
        pros: ['See water meniscuses and flow-sensor LEDs without opening the door', 'Zero rust potential even if acid reagent spills inside'],
        cons: ['UV exposure causes yellowing/crazing outdoors unless shaded', 'Internal sunlight accelerates algae growth inside white PVC wells and silicone tubes'],
        verdict: 'Opaque yellow powder-coated steel intentionally blocks UV light to suppress algae in nutrient lines.'
      }
    ]
  },
  {
    id: 'L3-02',
    tier: 3,
    parentId: 'L4-01',
    childrenIds: ['L2-05', 'L2-06'],
    title: 'Dry Electricals, Control & Pneumatics Station (Upper ELDON + Pod)',
    subtitle: 'Galvanically isolated 4-PCB power/driver stack, 10-dogbone 8-ch relay controller, 15V→24V/5V regulation, diaphragm air pump & external DN50 ESP32 Wi-Fi pod',
    domain: 'Dry Cabinet',
    category: 'Power & Control',
    renderFile: 'l3_02.webp',
    renderSource: 'Studio AI Master',
    dxfKey: null,
    qty: '1 station (22 BOM items)',
    dims: '465 W × 500 H × 210 D mm (incl. Pod)',
    material: 'RAL 1021 Steel · FR-4 PCB · DN50 UV PVC · Brass · SS304',
    datum: 'Wall Y = 1,770..2,270 mm · Pod X = -265 mm',
    unitCostAud: '~$420 AUD',
    useCase: 'Central brain, isolated power plant, and aeration engine. Separates sensitive 3.3V/5V digital logic (ESP32 + 4× MCP23017 I2C expanders) across a strict physical copper moat from noisy 15V/24V inductive loads (20 brushed peristaltic motors, 2 motorized ball valves, 1 diaphragm air pump) via PC847 optocouplers and an isolated 6W DC-DC converter—completely eliminating ground-loop brownouts and inductive resets.',
    specs: [
      ['Primary Power Entry', 'Microsoft Surface Dock Gen 1 PSU (Model 1749, 15V DC @ 6A / 90W)'],
      ['Secondary Rails', '24V DC (150W boost, 90% eff.) · 12V DC (XL4015 buck) · Iso 5V (6W)'],
      ['Controller MCU', 'ESP32-WROOM-32 inside external Ø60×185 mm DN50 PVC RF Pod'],
      ['I/O Expansion', '4× MCP23017-E/SP (64 GPIO total) over shielded 5-wire I2C link'],
      ['Galvanic Isolation', '7× PC847 quad optos + milled PCB moat + isolated 5V DC-DC'],
      ['Load Switching', '20× TO-220 MOSFETs + 1N5819 flybacks + 8-ch HK4100F relay module'],
      ['Pneumatics', 'Vibration-isolated diaphragm air pump + M20 breather + high check loop'],
      ['Cable Separation', '2× 336×25×30 mm slotted PVC ducts + 7× IP66 bottom/side glands']
    ],
    dfmNotes: [
      'Never cascade 24V→12V; star-wire the fused 15V bus in parallel to the 24V boost, 12V buck, isolated 5V DC-DC, and relay coil bus.',
      'Stagger motor startups by 250–500 ms (or run 1 pump at a time) so 3×–6× brushed DC inrush never trips the 6A Surface PSU latch-off.',
      'External DN50 PVC pod sits at X = -265 mm, preserving +125 mm clearance outside the 135° door arc while giving unattenuated Wi-Fi.'
    ],
    alternatives: [
      {
        name: 'Steel IP66 Dry Box + External DN50 PVC RF Pod + Custom Isolated PCBs (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$420 AUD)',
        scores: { cost: 9, reliability: 9, serviceability: 9, compactness: 8, durability: 9 },
        pros: ['Identical twin-ELDON aesthetic & bracket spacing as wet cabinet', 'Zero Faraday Wi-Fi attenuation thanks to external PVC pod', 'True galvanic isolation prevents pump EMI from hanging ESP32'],
        cons: ['Requires custom perfboard/PCB assembly and 4-board layout discipline', 'Internal air pump requires an M20 breather gland to prevent box vacuum'],
        verdict: 'Cleanest modular isolation architecture with rock-solid RF connectivity and easy board swaps.'
      },
      {
        name: 'RF-Transparent GRP Fiberglass Enclosure (Internal ESP32, No Pod)',
        selected: false,
        costDelta: '+$110 AUD (+26%)',
        scores: { cost: 7, reliability: 9, serviceability: 8, compactness: 9, durability: 9 },
        pros: ['Eliminates external DN50 pod and left-wall I2C gland penetration', 'Completely non-conductive shell improves electrical safety'],
        cons: ['Mismatches the RAL 1021 steel wet enclosure visually and dimensionally', 'Steel galvanized backplate behind ESP32 still reflects/attenuates Wi-Fi slightly'],
        verdict: 'Strong alternative if visual matching with the lower yellow ELDON box is not required.'
      },
      {
        name: 'Industrial COTS DIN-Rail PLC + 24V/5V MeanWell HDR + Finder Relay Rack',
        selected: false,
        costDelta: '+$580 AUD (+138%)',
        scores: { cost: 4, reliability: 10, serviceability: 10, compactness: 6, durability: 10 },
        pros: ['Zero soldering; instant snap-in DIN rail replacement', 'Certified industrial surge/EMC ratings out of the box'],
        cons: ['24 DIN relays + 2 PSUs + PLC barely fit inside 400×500 mm without double-stacking', 'Lacks tight native Home Assistant / MQTT / ESPHome flexibility of ESP32'],
        verdict: 'Best for commercial clients demanding UL-listed panels; unnecessary overhead for custom IoT automation.'
      },
      {
        name: 'Single Integrated 4-Layer SMT Motherboard (JLCPCB PCBA)',
        selected: false,
        costDelta: '+$90 AUD (+21% for 5-pack min)',
        scores: { cost: 7, reliability: 9, serviceability: 5, compactness: 10, durability: 8 },
        pros: ['Ultra-clean wire-free interior; factory-soldered SMT precision', 'Compact footprint leaves huge spare space inside enclosure'],
        cons: ['Single blown MOSFET trace or boost fault forces replacing the entire mainboard', 'Slow multi-week revision turnarounds during hardware bring-up'],
        verdict: 'Great v2 consolidation once the 4-board modular architecture has proven 12+ months of field uptime.'
      }
    ]
  },
  {
    id: 'L3-03',
    tier: 3,
    parentId: 'L4-01',
    childrenIds: ['L2-07', 'L2-08'],
    title: 'External Wall Pier, Chemical Bench & DWV Mixing Column',
    subtitle: '3.00 m SS316 Unistrut + H3/H4 pine frame on brick pier, IKEA GRILLSKÄR 125 L vessel cabinet & wall-mounted DN150 aerated mixing column',
    domain: 'External Mount',
    category: 'Wall Structure',
    renderFile: 'l3_03.webp',
    renderSource: 'Studio AI Master',
    dxfKey: null,
    qty: '1 external station',
    dims: '1,090 W × 2,480 H × 680 D mm',
    material: '316 SS P1000T · H3/H4 Pine · Galv Steel · HDPE · DN150 DWV PVC',
    datum: 'Brick Face Z = -45.5 mm · Floor Y = 0 mm',
    unitCostAud: '~$450 AUD',
    useCase: 'Anchors the entire dosing plant rigidly to an outdoor Australian masonry brick pier without exceeding a strict 3.00 m marine 316 stainless steel strut budget, while safely sheltering 125 L of chemical stock in a lockable outdoor worktop cabinet and providing a vertical aerated batch-mixing column with zero-clash clearances to both the low window jamb (X = -560 mm) and adjacent 10,000 L rainwater tank (X = +530 mm).',
    specs: [
      ['Pier Envelope', '1,090 mm clear brick pier (X = -560 window jamb to +530 tank)'],
      ['Strut Budget', 'Exact 3,000 mm SS316 41×41 mm P1000T (2× 1,500 mm @ ±320 mm)'],
      ['Cross-Rails', '4× H3/H4 CCA-free treated pine (1,040×70×45 mm) spanning pier'],
      ['Floor Storage Cabinet', 'IKEA GRILLSKÄR 860×610×920 mm (AU 894.004.05) + 55 mm rear chase'],
      ['Vessel Inventory', '5× 20 L HDPE buckets (side-shoulder 90° QDs) + 5× 5 L drums = 125 L'],
      ['Mixing Column', 'DN150 DWV PVC + UV black sleeve w/ sight slit + 3× capacitive sensors'],
      ['Column Axial Support', 'Welded SS316 thrust bracket carrying ~35 kg wet column load'],
      ['Weather Protection', 'Sloped stainless rain hood + 55 mm rear chase for 25 mm tank line']
    ],
    dfmNotes: [
      'Vertical struts sit at ±320 mm (219.5 mm inset from window jamb) to avoid cracking edge bricks during M10 masonry anchor tightening.',
      '20 L buckets use zero-height side-shoulder 90° dry-break QDs so they slide straight out beneath the 920 mm GRILLSKÄR worktop without lifting.',
      'Mixing column centerline Z auto-maintains 22 mm air clearance in front of timber cross-rails (+40.5 mm).'
    ],
    alternatives: [
      {
        name: 'SS316 Strut + H3/H4 Pine Rails + GRILLSKÄR Bench + Wall Mixing Column (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$450 AUD)',
        scores: { cost: 9, reliability: 9, serviceability: 9, compactness: 9, durability: 8 },
        pros: ['Hits exact single 3.0 m length of expensive 316SS strut with zero scrap', 'GRILLSKÄR stainless top doubles as a chemical refilling workbench', 'Side-mounted mixing column leaves full access to buckets and cabinets'],
        cons: ['H3/H4 pine rails require occasional sealing/inspection over 10+ year horizon', 'GRILLSKÄR mild-steel powder coat requires rinsing if strong acid spills'],
        verdict: 'Cleverest cost-engineered structural system tailored to the exact 1,090 mm brick pier.'
      },
      {
        name: '100% Welded 316 Stainless Frame + Bunded Polypropylene Chemical Cabinet',
        selected: false,
        costDelta: '+$950 AUD (+210%)',
        scores: { cost: 3, reliability: 10, serviceability: 9, compactness: 8, durability: 10 },
        pros: ['Zero timber rot and integrated 50 L secondary spill containment sump', 'Impervious to concentrated acids, salt spray, and UV forever'],
        cons: ['Polypropylene bunded cabinets rarely match 860 mm pier width cleanly', 'Triple the structural hardware cost'],
        verdict: 'Ideal upgrade for corrosive coastal installations or commercial workplace chemical-bund compliance.'
      },
      {
        name: 'Overhead 41×41 mm Cantilever Boom w/ Chain-Suspended Hanging Barrels (WALL_MOUNT_SPEC)',
        selected: false,
        costDelta: '+$260 AUD (+58%)',
        scores: { cost: 6, reliability: 6, serviceability: 5, compactness: 7, durability: 8 },
        pros: ['Keeps concrete ground completely clear underneath for hosing down', 'Gravity-assisted suction feed if barrels hang above pumps'],
        cons: ['125 kg suspended mass creates severe pull-out leverage on single-skin clay brick', 'Swinging heavy 20 L drums on chains is awkward and hazardous to refill'],
        verdict: 'Superseded by the floor-supported GRILLSKÄR bench — eliminates wall pullout risk and makes refilling effortless.'
      },
      {
        name: 'Freestanding Galvanized Pallet Racking Stand (Zero Brick Drilling)',
        selected: false,
        costDelta: '-$40 AUD (-9%)',
        scores: { cost: 8, reliability: 7, serviceability: 8, compactness: 5, durability: 7 },
        pros: ['Renter-friendly: zero permanent holes drilled into house brickwork', 'Fast bolt-together assembly'],
        cons: ['Deep frame legs intrude into narrow walkway beside rainwater tank', 'Requires heavy rear ballasting to resist wind and door-opening torque'],
        verdict: 'Only recommended if structural brick anchoring is legally prohibited (e.g., rental property).'
      }
    ]
  },

  // =========================================================================
  // TIER 2 (L2) — FUNCTIONAL SUB-ASSEMBLIES (GROUPS OF GROUPS — 8 NODES)
  // =========================================================================
  {
    id: 'L2-01',
    tier: 2,
    parentId: 'L3-01',
    childrenIds: ['L1-01', 'L1-02'],
    title: 'IP66 Enclosure Shell, Door & Backplate Assembly',
    subtitle: 'ELDON MAS0504021R1021 RAL 1021 weatherproof body, 135° gasketed cam-lock door & 350×470×2 mm zinc-spangle steel backplate',
    domain: 'Wet Cabinet',
    category: 'Enclosure',
    renderFile: 'l2_01.webp',
    renderSource: 'Studio AI Master',
    dxfKey: null,
    qty: '1 assembly',
    dims: '400 W × 500 H × 210 D mm',
    material: '1.5 mm Mild Steel (RAL 1021) + 2.0 mm Hot-Dip Galv Plate',
    datum: 'X = -200..+200 · Y = 0..500 · Z = 0..210 mm',
    unitCostAud: '~$185 AUD',
    useCase: 'Provides the mechanical structural chassis, IP66 jet-water & dust seal, UV-blocking opaque shield (preventing algae in nutrient tubes), and removable galvanized backplane on which every internal pump plate, PVC collar bracket, and DIN rail is pre-assembled on a bench before dropping into the wall-mounted shell.',
    specs: [
      ['Model', 'nVent HOFFMAN / ELDON MAS0504021R1021 (Safety Yellow)'],
      ['Ingress & Impact', 'IP66 / NEMA 4 / IK10 (1.5 mm body, 2.0 mm door & backplate)'],
      ['Backplate Datum', '350 × 470 × 2.0 mm; front face Z = 17.0 mm (15 mm rear wire chase)'],
      ['Door Hinge & Sweep', 'Left-hinged concealed chrome pins, 135° max opening arc'],
      ['Locking Hardware', '2× chrome quarter-turn double-bit 3 mm cam locks (Y = 140, 360)'],
      ['Door Clearance', '+21.5 mm spare depth ahead of 150 mm internal plates (Z = 187 vs 208.5)']
    ],
    dfmNotes: [
      'Pre-drill all L-bracket M5 mounting holes and 7 rear wire-chase grommets on the removable galvanized backplate on a drill press before installation.',
      'Keep the 15 mm space behind the galvanized backplate (Z = 1.5..15 mm) strictly dry for the 3-sub-loom wiring harness.'
    ],
    alternatives: [
      {
        name: 'ELDON MAS0504021R1021 Mild Steel Powder-Coated (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$185 AUD)',
        scores: { cost: 8, reliability: 9, serviceability: 9, compactness: 9, durability: 8 },
        pros: ['High-visibility RAL 1021 yellow finish with thick IP66 PU foam gasket', 'Removable 2 mm galvanized backplate on welded M8 studs', 'Rigid IK10 walls support 15+ kg of pumps and filled PVC wells without bowing'],
        cons: ['Cutouts in bottom floor must be primed/painted to prevent mild-steel rust', 'Opaque metal blocks RF signals (handled by external PVC pod on dry box)'],
        verdict: 'Best strength-to-cost industrial IP66 enclosure with exact 210 mm depth for 150 mm plates.'
      },
      {
        name: 'nVent ELDON ASR0504021 316L Stainless Steel Enclosure',
        selected: false,
        costDelta: '+$460 AUD (+248%)',
        scores: { cost: 3, reliability: 10, serviceability: 9, compactness: 9, durability: 10 },
        pros: ['Zero corrosion even with spilled pH-down acid or coastal salt spray', 'No touch-up painting required on bottom gland cutouts'],
        cons: ['More than 3× the purchase cost of mild steel MAS', 'Harder to drill/punch clean bottom bulkhead openings without hydraulic punch'],
        verdict: 'Upgrade path only if located within 1 km of ocean surf or dosing concentrated hydrochloric/nitric acids.'
      },
      {
        name: 'Fibox / Spelsberg GRP Fiberglass Polyester IP66 Box',
        selected: false,
        costDelta: '+$95 AUD (+51%)',
        scores: { cost: 6, reliability: 9, serviceability: 8, compactness: 8, durability: 9 },
        pros: ['Naturally chemical-proof, rust-proof, and RF-transparent', 'Easy to cut bottom bulkhead opening with jigsaw'],
        cons: ['Fiberglass dust hazard during cutting; weaker screw pull-out on sidewalls for hose clips', 'Thicker molded walls slightly shrink usable interior width'],
        verdict: 'Strong corrosion-resistant contender if you are willing to glue mounting pads for side silicone clips.'
      },
      {
        name: 'Budget ABS Plastic Waterproof Junction Box (500×400×200 mm)',
        selected: false,
        costDelta: '-$90 AUD (-49%)',
        scores: { cost: 9, reliability: 5, serviceability: 6, compactness: 8, durability: 4 },
        pros: ['Half the cost and ultra-lightweight to mount', 'Easy to drill with basic wood/plastic hole saws'],
        cons: ['ABS chalks and turns brittle in 2–3 Australian summers of UV exposure', 'Walls flex under 20 pumps + 10 water-filled wells, breaking door gasket compression'],
        verdict: 'Rejected — false economy for a permanent outdoor multi-pump manifold.'
      }
    ]
  },
  {
    id: 'L2-02',
    tier: 2,
    parentId: 'L3-01',
    childrenIds: ['L1-03', 'L1-04'],
    title: 'Independent Lower 20-Pump Peristaltic Deck',
    subtitle: 'Single flat 320×150×3 mm Ferracut plate on 3× stainless L-brackets carrying a 4×5 matrix of 20× Kamoer NKP-DA-S10B pumps',
    domain: 'Wet Cabinet',
    category: 'Pump Deck',
    renderFile: 'l2_02.webp',
    renderSource: 'Studio AI Master',
    dxfKey: 'pump',
    qty: '1 independent deck (20 pumps)',
    dims: '320 W × 150 D × 98 H mm (assembled)',
    material: '5005-H34 Al Plate · 304 SS Brackets & M3 HW · 20× Kamoer 24V',
    datum: 'Plate Y = 112 mm · Motors Y = 115..159 · Heads Y = 85..112 mm',
    unitCostAud: '~$275 AUD',
    useCase: 'Packs 20 independently addressable positive-displacement dosing pumps (10 IN + 10 OUT, row-matched to the 10 wells above) into a compact 320×150 mm footprint. Mounts strictly independently of the upper PVC stack on three direct backplate L-brackets—so a technician can unbolt and drop out the entire pump deck for servicing or tube cartridge replacement without disturbing a single calibrated PVC well or float switch.',
    specs: [
      ['Plate Geometry', '320 × 150 × 3.0 mm flat laser-cut (60 holes: 20× Ø30 + 40× Ø3.5)'],
      ['Grid Pitch', '5 columns × 4 rows · X pitch = 58.0 mm · Z pitch = 34.0 mm'],
      ['Pump Mapping (Up L/Down R)', 'Left 10 slots = IN pumps (U1–U10) · Right 10 slots = OUT pumps'],
      ['Flow Rate', '85 mL/min nominal per head (24V DC, ~205 mA / 5 W active)'],
      ['Vertical Clearance', '51 mm air gap from motor tops (Y=159) to well dual-barb tees (Y=210)'],
      ['Fasteners', '40× M3×16 mm 304SS bolts + washers + 5.5 mm AF blue Nylocs']
    ],
    dfmNotes: [
      'Zero tie-rod holes on the lower pump plate! Decoupling it from the upper PVC stack eliminates transmitted vibration and speeds maintenance.',
      'Orient blue peristaltic heads downward (Y=85..112 mm) so any rare silicone tube rupture drips strictly straight down onto the cabinet floor, never onto motor windings.'
    ],
    alternatives: [
      {
        name: 'Independent Flat 4×5 Horizontal Pump Deck, Motors Up / Heads Down (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$275 AUD)',
        scores: { cost: 9, reliability: 9, serviceability: 9, compactness: 10, durability: 9 },
        pros: ['Gravity-safe drip geometry: wet heads hang below dry 24V motor cans', 'Row-matched Left-IN / Right-OUT partition cuts ~1.4 m of tangled hose', 'Flat 2D Ferracut DXF has zero bending charges'],
        cons: ['Rear row M3 Nylocs sit close to backplate (solved with onboard 90° mini ratchet)', '20 separate pumps double motor count vs 10 bi-directional pumps'],
        verdict: 'Unbeatable drip safety, mechanical rigidity, and zero cross-contamination between fill and dispense.'
      },
      {
        name: '10× Reversible Bi-Directional Pumps + 10× 3-Way Solenoid Diverters',
        selected: false,
        costDelta: '+$85 AUD (+31%)',
        scores: { cost: 6, reliability: 6, serviceability: 6, compactness: 7, durability: 6 },
        pros: ['Cuts peristaltic pump count from 20 to 10', 'Simplifies pump plate drilling'],
        cons: ['Chemical-compatible 3-way miniature pinch/PTFE solenoids cost more than a $11 Kamoer pump', 'Requires H-bridge reversal drivers (doubles relay/driver complexity) & adds wetted dead volume'],
        verdict: 'Rejected — a second Kamoer pump is cheaper, simpler, and acts as its own positive-shutoff pinch valve.'
      },
      {
        name: 'Vertical Front-Facing Bulkhead Pump Panel (Hinged Swing Frame)',
        selected: false,
        costDelta: '+$75 AUD (+27%)',
        scores: { cost: 7, reliability: 8, serviceability: 10, compactness: 5, durability: 8 },
        pros: ['All 20 blue pump heads face directly out the open door for 5-second snap-off cartridge swaps', 'Zero blind rear fasteners'],
        cons: ['4×5 front array needs ~290×220 mm of frontal wall area, colliding vertically with the 10 DN25 PVC wells', 'Would force upgrading to a much taller 700×500 mm cabinet'],
        verdict: 'Best ergonomic option ONLY if upgrading to a larger enclosure; horizontal deck wins inside 500×400 mm.'
      },
      {
        name: 'Tie-Rod Coupled Deck Suspended Directly Below Upper PVC Stack',
        selected: false,
        costDelta: '-$18 AUD (-7%)',
        scores: { cost: 9, reliability: 7, serviceability: 4, compactness: 9, durability: 8 },
        pros: ['Saves 3 backplate L-brackets by sharing 4 full-length M6 tie-rods'],
        cons: ['Cannot remove pump deck without unthreading 4 long rods supporting 10 solvent-welded PVC wells', 'Transfers brushed-motor vibration straight into reed float switches above'],
        verdict: 'Explicitly retired in latest core-cad.html revision in favor of independent flat decks.'
      }
    ]
  },
  {
    id: 'L2-03',
    tier: 2,
    parentId: 'L3-01',
    childrenIds: ['L1-05', 'L1-06', 'L1-07'],
    title: 'Upper 10-Well DN25 PVC Double-Collar Metering Stack',
    subtitle: 'Two identical 320×150×3 mm collar plates tied by 4× M6 rods guiding 10× DN25 PVC wells, 32° dual-barb tees & tool-free M10 float calibrators',
    domain: 'Wet Cabinet',
    category: 'PVC Stack',
    renderFile: 'l2_03.webp',
    renderSource: 'Studio AI Master',
    dxfKey: 'pvc',
    qty: '1 double-collar stack (10 wells)',
    dims: '320 W × 150 D × 245 H mm (tees to floats)',
    material: '2× 5005-H34 Al Plates · 304 SS M6 · DN25 PVC · Brass · PP',
    datum: 'Low Plate Y = 262 mm · High Plate Y = 314 mm (49 mm air gap)',
    unitCostAud: '~$145 AUD',
    useCase: 'Acts as a 10-channel physical volumetric graduated-cylinder bank with hardware-verified shutoff. Instead of trusting open-loop pump run-time (which drifts as peristaltic tubes wear or supply viscosity shifts), each IN pump fills its rigid DN25 well until the exact buoyant M10 float trips at the mechanically dialed height (`1.0 mm/turn` ≈ `0.57 mL/turn` inside Ø27 mm ID), locking in repeatable precision dosing.',
    specs: [
      ['Collar Spacing', '49 mm vertical air gap (Y = 262 & 314 mm) eliminating pipe racking'],
      ['Tie-Rod Cage', '4× M6×85 mm 304SS rods @ X=±148, Z=12/138 + 16× washers/Nylocs'],
      ['Well Layout', 'Staggered 4-4-2 grid (Z = 64, 112, 160 mm) for clear hand access'],
      ['Volumetric Resolution', 'Ø27.0 mm ID → 0.573 mL per mm height (~60 mL max per 105 mm well)'],
      ['Calibration Stack', 'M6×125 mm rod + brass knurled nut + SS wing nut + U-slotted PVC plate'],
      ['Bottom Manifold', '25×15 PVC reducer → 15 mm BSP iron adaptor → 32° dual-barb tee']
    ],
    dfmNotes: [
      'Order Qty 2 of the exact same `pvc_column_plate_320x150.dxf` file from Ferracut — doubles symmetry and lowers laser setup cost.',
      'DFM Alert: Ø34 mm well bore and Ø6.5 mm cal-rod bore sit at 21.0 mm pitch (0.75 mm web); widen to 24.5 mm (4.25 mm web) if laser vendor flags kerf burn-through.',
      'Double-collar triangulation makes all 10 wells rock-solid when pushing snug 3×5 silicone tubes onto the 32° barbed tees underneath.'
    ],
    alternatives: [
      {
        name: 'Double-Collar Guided DN25 PVC Wells + Mechanical M10 Float Calibrators (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$145 AUD)',
        scores: { cost: 9, reliability: 10, serviceability: 9, compactness: 8, durability: 9 },
        pros: ['Zero calibration drift from peristaltic tube fatigue or backpressure changes', 'Tool-free 0.57 mL/turn brass thumb-nut volumetric adjustment', 'Two collar plates lock every pipe plumb against side loads'],
        cons: ['Fixed ~60 mL max single-shot batch (larger doses require multi-cycle fills)', 'Opaque white PVC hides liquid meniscus unless looking down from above'],
        verdict: 'Gold-standard mechanical truth for repeatable multi-chemical dosing.'
      },
      {
        name: 'Single Shared Load-Cell Gravimetric Weighing Cup (HX711 + 500 g Load Cell)',
        selected: false,
        costDelta: '-$45 AUD (-31%)',
        scores: { cost: 9, reliability: 7, serviceability: 7, compactness: 10, durability: 6 },
        pros: ['Replaces 10 wells + 10 floats with a single 0.1 g precision digital weighing vessel', 'Arbitrary software-defined dose volumes without touching hardware'],
        cons: ['Sequential-only dosing & requires rinse cycle between incompatible chemicals (e.g., Ca vs SO4 precipitation)', 'Load cell drifts with temperature and outdoor wind vibration'],
        verdict: 'Incompatible with reagents that precipitate on contact (hydroponic Part A + Part B); separate wells are mandatory.'
      },
      {
        name: 'Time-Calibrated Open-Loop Peristaltic Dosing (No Wells at All)',
        selected: false,
        costDelta: '-$145 AUD (-100%)',
        scores: { cost: 10, reliability: 5, serviceability: 8, compactness: 10, durability: 7 },
        pros: ['Eliminates entire upper deck, 10 floats, 10 tees, and halves pump count', 'Maximum interior space inside cabinet'],
        cons: ['Silicone squeeze tubes flatten over months causing 10–25% unflagged under-dosing', 'Empty source bucket or airlock looks identical to a successful dose without flow/well confirmation'],
        verdict: 'Rejected — defeats the core precision and fail-safe auditability of this engineering build.'
      },
      {
        name: 'Clear Schedule-40 PVC Wells + External Non-Contact Capacitive Sensors',
        selected: false,
        costDelta: '+$110 AUD (+76%)',
        scores: { cost: 6, reliability: 8, serviceability: 8, compactness: 7, durability: 8 },
        pros: ['Zero wetted moving parts inside wells (great for sticky/crystallizing salts)', 'Direct visual meniscus inspection from front door'],
        cons: ['External capacitive pucks (Ø28 mm) struggle to pack cleanly in the tight 4-4-2 staggered well matrix', 'Clear PVC costs 3× standard white pressure PVC and needs opaque door to prevent algae'],
        verdict: 'Attractive upgrade if sticky salt crystallization ever fouls a mechanical M10 float stem.'
      }
    ]
  },
  {
    id: 'L2-04',
    tier: 2,
    parentId: 'L3-01',
    childrenIds: ['L1-08', 'L1-09', 'L1-10'],
    title: 'Wet-Zone Fluid Routing, Bulkhead, Flow Sensing & Wiring Termination',
    subtitle: '294×86 mm gland bulkhead, Up-L/Down-R wall silicone clips, 10× staggered EPT flow sensors, Rail 3 90-pole WAGO terminal bank & rear wire loom',
    domain: 'Wet Cabinet',
    category: 'Plumbing & Sensing',
    renderFile: 'l2_04.webp',
    renderSource: 'Studio AI Master',
    dxfKey: 'gland',
    qty: '1 complete harness & fluid loom',
    dims: '380 W × 460 H × 180 D mm envelope',
    material: 'Silicone 3×5 · Acetal · TS35 Steel · PC/Copper WAGO · PET Braid',
    datum: 'Bulkhead Y = 4 · Risers X = ±180 · Rail 3 Y = 446 mm',
    unitCostAud: '~$180 AUD',
    useCase: 'Solves the hardest packaging challenge of a 20-pump / 10-well cabinet: routing 20 independent fluid hoses and 90 electrical conductors inside a 400×500×210 mm box with ZERO tube clashes, ZERO pinched bends, 14+ mm air clearance between every inline flow sensor, dry rear-chase separation for wires, and one-hand lever disconnect at Rail 3.',
    specs: [
      ['Fluid Routing Arch', 'Up L (IN) / Down R (OUT) along side walls X = ±180 mm (0 clashes)'],
      ['Tubing Consumption', '~10.4 m total internal 3×5 mm silicone (+15% allowance)'],
      ['Flow Telemetry', '10× EPT SZ sensors staggered Y = 126 / 164 mm on 12.6 mm Z-pitch'],
      ['Bulkhead Penetration', '20× hex double-barbs (10 L IN / 10 R OUT) + 3× dry cable grommets'],
      ['Wiring Termination', 'Rail 3 TS35 DIN (Y=446) · 50 rear sensor poles + 40 front pump poles'],
      ['Service Tooling', 'Wall-clipped 90° 1/4" mini bit ratchet (26 mm head) + 5.5 mm socket']
    ],
    dfmNotes: [
      'Maintain strict 12.6 mm hose clip Z-pitch across Z = 48..161 mm; alternating EPT sensor heights (126 / 164 mm) creates a 25.2 mm diagonal pitch (14+ mm air gap).',
      'Fit stainless anti-kink coil spring guards over all 20 dual-barb tee exit arcs where 3×5 mm silicone turns tight radii.'
    ],
    alternatives: [
      {
        name: 'Up-L / Down-R Wall-Clipped Silicone Corridors + Rear Dry Wire Chase (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$180 AUD)',
        scores: { cost: 9, reliability: 9, serviceability: 9, compactness: 9, durability: 9 },
        pros: ['Zero tube-to-tube clashes verified by 10 mm spatial-hash clash checker', 'All 10 EPT flow-sensor LEDs line up visibly along the left interior wall', 'Keeps 90 electrical wires completely dry behind the galvanized backplate'],
        cons: ['Slightly longer tube length (~1.2 m more) than direct Thru-Plate drops', 'Uses ~40 barbed 90° elbows across the staggered risers'],
        verdict: 'Cleanest visual order, zero clashes, and highest diagnostic clarity during live dosing.'
      },
      {
        name: 'Direct Thru-Plate Vertical Runs (4th Mode in core-cad.html)',
        selected: false,
        costDelta: '-$28 AUD (-16%)',
        scores: { cost: 9, reliability: 6, serviceability: 4, compactness: 8, durability: 7 },
        pros: ['Shortest possible tubing paths and lowest Darcy-Weisbach pressure drop', 'Halves the number of 90° elbow fittings'],
        cons: ['Hoses drape straight across pump motor terminals and block rear deck visibility', 'No clean mounting corridor for the 10 EPT flow sensors'],
        verdict: 'Only suitable for simplified rigs without inline flow sensors.'
      },
      {
        name: 'CNC-Machined Diffusion-Bonded Acrylic / Delrin Fluid Manifold Block',
        selected: false,
        costDelta: '+$480 AUD (+267%)',
        scores: { cost: 3, reliability: 10, serviceability: 6, compactness: 10, durability: 9 },
        pros: ['Eliminates almost all loose internal tubing and barb fittings', 'Laboratory-grade zero-leak aesthetic'],
        cons: ['High 5-axis CNC machining cost and impossible to reroute if pump layout changes', 'Cross-drilled blind plugs can trap reagent biofilm'],
        verdict: 'Reserved for mass-produced medical/analytical instruments, not iterating prototypes.'
      },
      {
        name: 'Rear-Chase Tubing Routing Behind Backplate',
        selected: false,
        costDelta: '+$10 AUD (+6%)',
        scores: { cost: 8, reliability: 5, serviceability: 3, compactness: 9, durability: 6 },
        pros: ['Ultra-clean hidden-hose front showcase look'],
        cons: ['Mixes pressurized fluid hoses directly into the dry electrical rear wire chase', 'Hidden pinhole leak can soak wiring unnoticed for weeks'],
        verdict: 'Rejected — violates wet/dry separation discipline.'
      }
    ]
  },
  {
    id: 'L2-05',
    tier: 2,
    parentId: 'L3-02',
    childrenIds: ['L1-11', 'L1-12'],
    title: 'Galvanically Isolated Power, Logic & Driver PCB Suite',
    subtitle: '4-board custom FR-4 stack (PCB 1 Power, PCB 3 I2C Sensor Hub, PCB 2A/2B Isolated Drivers) + 10-dogbone 8-ch isolated relay controller',
    domain: 'Dry Cabinet',
    category: 'Power & Control',
    renderFile: 'l2_05.webp',
    renderSource: 'Studio AI Master',
    dxfKey: null,
    qty: '4+1 modular PCBs',
    dims: '336 W × 290 H × 45 D mm total zone',
    material: '1.6 mm FR-4 · PC847 · MCP23017 · TD62083AP · HK4100F · Brass Standoffs',
    datum: 'Dry Backplate Z = 29 mm (12 mm M3 brass standoffs)',
    unitCostAud: '~$165 AUD',
    useCase: 'Translates low-voltage 3.3V I2C commands from the ESP32 into high-current 24V/12V switching for 20 peristaltic pumps, 2 motorized ball valves, and 1 air pump while conditioning 20 noisy field-sensor signals (floats + flow pulses) back to clean debounced digital inputs—all across an unbroken galvanic isolation barrier.',
    specs: [
      ['PCB 1 (Power/Iso)', '156×115 mm · 15V→24V 150W boost + Iso 5V 6W + 4× ATO fuses'],
      ['PCB 3 (Sensor Hub)', '156×115 mm · GND_ISO · 2× MCP23017-E/SP + RC hardware debounce'],
      ['PCB 2A / 2B (Drivers)', '2× 160×125 mm · 7× PC847 optos · 20× TO-220 MOSFETs · 3× relays'],
      ['10-Dogbone Relay Rev', '30×43 holes (76×109 mm) · 8× HK4100F 720Ω coils + TD62083AP sink'],
      ['Isolation Moat', 'Zero copper or wire crossings between GND_ISO and GND_PWR'],
      ['Flyback Protection', '1N4007 / 1N5822 diodes directly across every inductive load']
    ],
    dfmNotes: [
      'Measure HK4100F relay coil resistance before soldering — series 5 mm dropper LEDs require ~720 Ω (0.2W sensitive H-coil, ~16.7 mA), NOT 400 Ω coils.',
      'Orient underside JST-2 and JST-3 flat walls outward under TD62083AP to retain 5.9 mm mating gap.'
    ],
    alternatives: [
      {
        name: 'Modular 4-Board Isolated Suite + 10-Dogbone Relay Controller (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$165 AUD)',
        scores: { cost: 9, reliability: 9, serviceability: 9, compactness: 8, durability: 9 },
        pros: ['Fault isolation: swap a single driver board without disturbing power or sensor hubs', 'Through-hole DIP sockets (MCP23017, PC847, TD62083AP) repairable in 30 seconds', 'Every channel has a dedicated visual status LED on both logic and power sides'],
        cons: ['More inter-board jumper harnesses than a single integrated motherboard', 'Hand-wiring 10-dogbone perfboard takes careful pre-solder verification'],
        verdict: 'Maximum transparency, debuggability, and zero-brownout electrical ruggedness.'
      },
      {
        name: 'Off-the-Shelf 16-Ch Opto-Relay Modules (SainSmart / AliExpress Blue Boards)',
        selected: false,
        costDelta: '-$70 AUD (-42%)',
        scores: { cost: 10, reliability: 5, serviceability: 7, compactness: 6, durability: 5 },
        pros: ['Ready-built for ~$15 per 16-channel board', 'Fast weekend prototype bring-up'],
        cons: ['Many cheap relay boards fake galvanic isolation by tying JD-VCC and GND poorly', 'Mechanical relays wear out much faster than TO-220 MOSFETs for frequent PWM/pulse dosing'],
        verdict: 'Acceptable only for temporary bench testing; custom MOSFET + verified PC847 moat wins long-term.'
      },
      {
        name: 'All-Solid-State SSR + Smart High-Side Switch (Infineon PROFET) Architecture',
        selected: false,
        costDelta: '+$130 AUD (+79%)',
        scores: { cost: 5, reliability: 10, serviceability: 6, compactness: 9, durability: 10 },
        pros: ['Zero mechanical relay contacts to weld or arc', 'Built-in per-channel overcurrent telemetry detects stalled or unplugged pumps automatically'],
        cons: ['SMT-only packages require custom reflowed PCBs', 'Higher BOM complexity and firmware overhead'],
        verdict: 'Best high-reliability v3 evolution once smart per-pump stall detection is desired.'
      }
    ]
  },
  {
    id: 'L2-06',
    tier: 2,
    parentId: 'L3-02',
    childrenIds: ['L1-13', 'L1-14'],
    title: 'External ESP32 RF Pod, 15V PSU & Diaphragm Air Injection Bay',
    subtitle: 'External Ø60×185 mm DN50 PVC Wi-Fi controller pod, 15V 6A Surface Dock PSU cradle & vibration-isolated aeration pump with anti-siphon loop',
    domain: 'Dry Cabinet',
    category: 'Power & Control',
    renderFile: 'l2_06.webp',
    renderSource: 'Studio AI Master',
    dxfKey: null,
    qty: '1 support triad',
    dims: 'Pod Ø60×185 · PSU 130×70×30 · Air Bay 150×108 mm',
    material: 'UV DN50 PVC · PC/ABS · SS304 · EPDM · Silicone Airline',
    datum: 'Pod X = -265 · PSU Bay (-90, 80) · Air Bay (+88, 78)',
    unitCostAud: '~$115 AUD',
    useCase: 'Solves three notorious outdoor control-panel headaches in one clean stroke: (1) puts the ESP32 outside the steel Faraday cage in a weatherproof screw-cap PVC tube for strong Wi-Fi; (2) leverages an ultra-reliable, zero-ripple 90W Surface Dock 15V brick as a safe extra-low-voltage (ELV) entry so zero 240V AC mains ever enters the outdoor cabinet; (3) mounts the mixing-column air pump dry inside on rubber feet with a filtered breather and a 545 mm high anti-siphon loop.',
    specs: [
      ['ESP32 RF Pod', 'DN50 UV PVC Ø60×185 mm @ X=-265, Y=295..480 (screw cap access)'],
      ['Control Bus Link', 'Short 5-wire shielded I2C + 5V_ISO through left-wall M12 gland'],
      ['Primary PSU', 'Surface Dock Gen 1 Model 1749 (15V DC @ 6A / 90W) + 5A–6A fuse'],
      ['Air Pump Load', 'Compact 12V/24V diaphragm aerator (~6 W) on 4× rubber feet'],
      ['Cabinet Breathing', 'M20 stainless sintered-filter breather gland prevents IP66 vacuum'],
      ['Anti-Siphon Safety', 'Inline check valve + silicone loop rising to Y = 545 mm above column']
    ],
    dfmNotes: [
      'Always mount the Surface PSU externally indoors if 240V AC conduit is unavailable outdoors — only safe 15V DC enters the bottom-left IP66 gland.',
      'Never omit the M20 filtered breather gland: running an air pump inside a sealed IP66 enclosure pulls a vacuum and starves aeration flow.'
    ],
    alternatives: [
      {
        name: 'External DN50 PVC Pod + Surface 15V ELV Brick + Internal Breathered Air Pump (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$115 AUD)',
        scores: { cost: 10, reliability: 9, serviceability: 9, compactness: 8, durability: 9 },
        pros: ['Zero 240V AC mains inside outdoor wet-adjacent cabinets (massive safety win)', 'Unscrew cap to USB-flash ESP32 in 10 seconds without opening main dry box', 'Repurposed Surface 1749 PSU is cheap ($25–$40 used) and medical-grade quiet'],
        cons: ['90W PSU budget requires staggering motor startups (max ~10 pumps simultaneously)', 'External PVC pod adds 85 mm to left cabinet silhouette'],
        verdict: 'Brilliant ELV safety + RF performance + acoustic vibration isolation.'
      },
      {
        name: 'Internal ESP32-WROOM-32UE w/ External SMA Fiberglass Antenna + MeanWell 24V Mains PSU',
        selected: false,
        costDelta: '+$85 AUD (+74%)',
        scores: { cost: 7, reliability: 9, serviceability: 7, compactness: 10, durability: 9 },
        pros: ['Sleeker silhouette with zero side PVC pod', 'Native 24V 150W MeanWell eliminates the 15V→24V boost converter completely'],
        cons: ['Brings lethal 240V AC mains into the outdoor cabinet (requires licensed electrician in Australia!)', 'Tiny U.FL/IPEX antenna connectors are fragile during cabinet servicing'],
        verdict: 'In Australia (AS/NZS 3000), keeping 240V AC strictly indoors and bringing only 15V/24V ELV outdoors is a huge legal and safety advantage.'
      },
      {
        name: 'Wired PoE Ethernet Controller (Olimex ESP32-POE-ISO) + External Air Pump Box',
        selected: false,
        costDelta: '+$95 AUD (+83%)',
        scores: { cost: 6, reliability: 10, serviceability: 8, compactness: 8, durability: 9 },
        pros: ['Immune to Wi-Fi dropouts; built-in IEEE 802.3af galvanic isolation', 'Zero air-pump heat or vibration inside electronics box'],
        cons: ['Requires trenching or conduit-running outdoor UV Cat6 cable from router', 'Adds a third weatherproof box for the air pump'],
        verdict: 'Top reliability choice if wired Ethernet already reaches the brick pier.'
      }
    ]
  },
  {
    id: 'L2-07',
    tier: 2,
    parentId: 'L3-03',
    childrenIds: ['L1-15', 'L1-16'],
    title: 'Masonry Brick Pier, 3.00 m SS316 Unistrut & Pine Cross-Rail Frame',
    subtitle: 'Two 1.5 m SS316 P1000T vertical channels at ±320 mm supporting four 1,040 mm H3/H4 pine rails, sloped rain hood & stand-offs',
    domain: 'External Mount',
    category: 'Wall Structure',
    renderFile: 'l2_07.webp',
    renderSource: 'Studio AI Master',
    dxfKey: null,
    qty: '1 structural frame',
    dims: '1,040 W × 1,500 H × 86 D mm',
    material: '316 SS 41×41×2.5 mm P1000T · H3/H4 CCA-Free Pine · SS316 M10',
    datum: 'Brick Z = -45.5 · Strut Front Z = -4.5 · Timber Front Z = +40.5 mm',
    unitCostAud: '~$155 AUD',
    useCase: 'Creates a laser-plumb, ventilated structural plane across uneven mortar-jointed clay brickwork, distributing the combined ~45 kg load of both ELDON enclosures and the tall mixing column across six deep brick anchors while strictly honoring a single 3.00 m length of marine 316 stainless Unistrut (cut cleanly in half into 2× 1.50 m verticals).',
    specs: [
      ['Vertical Channels', '2× 1,500 mm SS316 41×41 mm P1000T (3,000 mm exact, zero waste)'],
      ['Horizontal Pitch', '±320 mm centers (640 mm span, 219.5 mm clear of window jamb)'],
      ['Cross-Rails', '4× 1,040×70×45 mm H3/H4 pine @ Y = 1144, 1596, 1794, 2246 mm'],
      ['Wall Standoff', '86 mm total projection (41 mm strut + 45 mm pine) for rear ventilation'],
      ['Masonry Anchors', '6× M10×75 mm 316SS sleeve/chemical anchors centered in solid bricks'],
      ['Fasteners', 'M10 316SS zebra spring channel nuts, hex bolts & 40×40 square washers']
    ],
    dfmNotes: [
      'Align horizontal rail elevations directly with the 4× ELDON rear corner lugs (+24 / +476 mm on both wet and dry boxes) so lugs bolt straight into solid 45 mm timber.',
      'Use CCA-free (copper azole / LOSP) H3/H4 pine to avoid galvanic corrosion or chemical runoff onto stainless hardware.'
    ],
    alternatives: [
      {
        name: '2× 1.5 m SS316 Vertical Strut + 4× H3/H4 Pine Cross-Rails (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$155 AUD)',
        scores: { cost: 9, reliability: 9, serviceability: 9, compactness: 9, durability: 8 },
        pros: ['Maximizes one single 3.0 m stock length of 316SS Unistrut with zero offcuts', 'Allows infinite sliding height adjustment along vertical channel slots', 'Soft timber rails make mounting extra clips, rain hoods, and pipe clamps effortless'],
        cons: ['Exposed timber end-grain should be sealed with exterior decking oil/paint', '86 mm wall projection moves cabinets slightly further out than direct bolting'],
        verdict: 'Smartest hybrid structural frame — industrial precision where masonry meets steel, practical affordability across the span.'
      },
      {
        name: '100% SS316 Unistrut Grid (2× Verticals + 4× Horizontals = 7.2 m Strut)',
        selected: false,
        costDelta: '+$215 AUD (+139%)',
        scores: { cost: 4, reliability: 10, serviceability: 10, compactness: 9, durability: 10 },
        pros: ['Zero organic timber; 30+ year outdoor structural life', 'Infinite horizontal sliding adjustment for both boxes and mixing column'],
        cons: ['Requires purchasing three 3.0 m lengths of 316SS strut (~$340 AUD + brackets)', 'Requires 8× expensive 316SS 4-hole gusseted flat T/L strut joiners'],
        verdict: 'Best upgrade if budget allows an all-metal zero-maintenance installation.'
      },
      {
        name: '40×40 mm Anodized Extruded Aluminium T-Slot Frame (80/20 Profile)',
        selected: false,
        costDelta: '+$140 AUD (+90%)',
        scores: { cost: 6, reliability: 8, serviceability: 9, compactness: 9, durability: 8 },
        pros: ['Clean modern anodized finish; ultra-lightweight and easy to cut with miter saw', 'Precision T-nut positioning on all 4 faces'],
        cons: ['Alkaline wet mortar/cement contact corrodes bare aluminum (needs EPDM isolation pads)', 'Lower bending stiffness per dollar than P1000T steel strut'],
        verdict: 'Good indoor laboratory alternative; 316SS strut dominates on outdoor alkaline brickwork.'
      },
      {
        name: 'Direct Brick-Bolting of Enclosures Without Sub-Frame',
        selected: false,
        costDelta: '-$125 AUD (-81%)',
        scores: { cost: 10, reliability: 6, serviceability: 4, compactness: 10, durability: 6 },
        pros: ['Lowest cost and tightest flush profile against brick wall'],
        cons: ['Requires 16+ precision brick holes — hitting a mortar joint misaligns cabinet lugs permanently', 'Eliminates the ventilated air gap and blocks the rear 25 mm tank line chase'],
        verdict: 'Rejected — poor long-term flexibility and high risk of cracking bricks near the pier edges.'
      }
    ]
  },
  {
    id: 'L2-08',
    tier: 2,
    parentId: 'L3-03',
    childrenIds: ['L1-17', 'L1-18'],
    title: 'GRILLSKÄR Chemical Storage Bench, 125 L Vessels & Tall Mixing Column',
    subtitle: '860×610×920 mm IKEA outdoor steel bench housing 5× 20 L + 5× 5 L HDPE vessels alongside the wall-mounted DN150 aerated batch column',
    domain: 'External Mount',
    category: 'Storage & Mixing',
    renderFile: 'l2_08.webp',
    renderSource: 'Studio AI Master',
    dxfKey: null,
    qty: '1 storage + mixing bay',
    dims: '1,140 W × 2,180 H × 665 D mm combined',
    material: 'Powder-Coated Galv Steel · 304SS Top · HDPE · DN150 DWV PVC',
    datum: 'Bench X = -360..+500 · Column X = -476 mm · Y = 0..2,180 mm',
    unitCostAud: '~$295 AUD',
    useCase: 'Consolidates 125 L of bulk liquid chemicals inside a shaded, UV-protected, lockable floor bench directly beneath the wet pump housing—minimizing suction head lift—while feeding metered reagent charges into an adjacent vertical DN150 DWV column that aerates, blends, level-verifies, and dumps finished mixed batches into the irrigation/supply line.',
    specs: [
      ['Cabinet', 'IKEA GRILLSKÄR 860×610×920 mm (AU 894.004.05) + 55 mm rear chase'],
      ['Vessel Mix', '5× 20 L tapered HDPE buckets (Ø300×385) + 5× 5 L drums (Ø150×305)'],
      ['Quick-Disconnects', 'Zero-height side-shoulder 90° dry-break QDs on 20 L buckets'],
      ['Mixing Column Body', 'DN150 DWV PVC + matte black UV/algae sleeve w/ front sight slit'],
      ['Column Level Sensing', '3× external non-contact capacitive pucks (LOW / MID / HIGH + 200 mm foam)'],
      ['Axial Load Support', 'Heavy SS316 bottom thrust bracket carrying 30–35 kg full batch weight']
    ],
    dfmNotes: [
      'Cut rectangular bare-PVC mounting windows into the black UV sleeve around each capacitive sensor so pucks bond flush against the pipe wall with zero air gap.',
      'Keep 30 mm clearance between the GRILLSKÄR right edge (X=+500) and the adjacent 10,000 L tank (X=+530) plus 55 mm rear chase for the 25 mm metric supply pipe.'
    ],
    alternatives: [
      {
        name: 'IKEA GRILLSKÄR Steel Bench + 5×20L/5×5L Vessels + Wall DN150 Column (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$295 AUD)',
        scores: { cost: 9, reliability: 9, serviceability: 10, compactness: 9, durability: 8 },
        pros: ['Off-the-shelf stainless worktop provides an ideal splash-proof dosing prep bench', 'Side-shoulder 90° QDs let 20 L buckets slide straight out without overhead clearance clash', 'Tall vertical DN150 column needs tiny horizontal width (150 mm) on narrow brick pier'],
        cons: ['Steel bottom shelf benefits from a cheap plastic drip tray for acid spill containment', 'Column air-stone mixing requires 200 mm foam headspace at top'],
        verdict: 'Unmatched ergonomics and space density for an outdoor residential/semi-commercial pier.'
      },
      {
        name: 'Rotomolded Conical-Bottom 60 L PE Mixing Tank w/ Mechanical Impeller',
        selected: false,
        costDelta: '+$340 AUD (+115%)',
        scores: { cost: 5, reliability: 9, serviceability: 7, compactness: 4, durability: 10 },
        pros: ['Zero dead-zone drainage out conical apex; mixes viscous slurries rapidly', 'Built-in molded liter graduations'],
        cons: ['450–500 mm tank diameter will NOT fit on the narrow left margin of the 1,090 mm pier', 'Requires an extra 24V geared agitator motor and shaft seal'],
        verdict: 'Superior mixing mechanics, but physically incompatible with the tight pier envelope.'
      },
      {
        name: 'Inline Static Mixer Manifold (Zero Batch Column)',
        selected: false,
        costDelta: '-$90 AUD (-31%)',
        scores: { cost: 9, reliability: 6, serviceability: 8, compactness: 10, durability: 9 },
        pros: ['Eliminates the tall DN150 column, air pump, and 3 capacitive level sensors'],
        cons: ['Requires simultaneous flow-proportional dosing against variable mainline pressure', 'Cannot pre-verify batch EC/pH homogeneity before releasing to plants/process'],
        verdict: 'Rejected — batch mixing in a dedicated column enables verified ratio blending and safe dump control.'
      }
    ]
  },

  // =========================================================================
  // TIER 1 (L1) — COMPONENT GROUPS (GROUPS OF COMPONENTS — 18 NODES)
  // =========================================================================
  {
    id: 'L1-01',
    tier: 1,
    parentId: 'L2-01',
    childrenIds: ['L0-01', 'L0-02'],
    title: 'ELDON Enclosure Shell & IP66 Sealing System',
    subtitle: 'RAL 1021 welded steel body, rain-gutter lip, rear wall lugs, chrome pin hinges, PU gasket & twin cam locks',
    domain: 'Wet Cabinet',
    category: 'Enclosure',
    renderFile: 'l1_01.webp',
    renderSource: 'Studio AI Master',
    dxfKey: null,
    qty: '1 shell + door pair',
    dims: '400 W × 500 H × 210 D mm',
    material: '1.5 mm Powder-Coated Mild Steel · EPDM/PU Foam · Chrome Zamak',
    datum: 'X = -200..+200 · Y = 0..500 · Z = -4.5..+214 mm',
    unitCostAud: '~$155 AUD (shell+door share)',
    useCase: 'Forms the primary environmental boundary protecting all 20 pumps, 10 metering wells, and 90 electrical terminations against wind-driven rain, washdown jets, dust, insects, and UV sunlight.',
    specs: [
      ['Protection Rating', 'IP66 / NEMA 4 / IK10 continuous welded seam body'],
      ['Rain Deflection', 'Folded 4-sided front rain-gutter channel above PU gasket'],
      ['Door Compression', 'Twin quarter-turn double-bit cam locks compress gasket uniformly'],
      ['Mounting Lugs', '4× 20×20×4 mm steel lugs at X=±182, Y=24/476, Z=-2.5 mm']
    ],
    dfmNotes: ['Always install stainless washer shims if wall timber rails vary >1 mm in flatness so the door frame never racks out of square.'],
    alternatives: [
      {
        name: 'ELDON MAS Welded Steel Shell + Twin Cam-Lock Solid Door (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$155 AUD)',
        scores: { cost: 8, reliability: 9, serviceability: 9, compactness: 9, durability: 9 },
        pros: ['True IP66 continuous foamed-in-place PU gasket', 'Blocks 100% of sunlight to prevent algae in internal silicone lines'],
        cons: ['Must open door to inspect flow-sensor LEDs and water columns'],
        verdict: 'Industrial gold standard for compact wet/utility enclosures.'
      },
      {
        name: 'ELDON Glazed Window Door Retrofit (MAS-VD)',
        selected: false,
        costDelta: '+$85 AUD (+55%)',
        scores: { cost: 6, reliability: 8, serviceability: 9, compactness: 9, durability: 7 },
        pros: ['Instant glance verification of all 10 water columns & glowing green flow LEDs'],
        cons: ['Admits ambient daylight causing biofilm/algae inside translucent silicone tubing'],
        verdict: 'Only use in shaded indoor rooms; solid yellow door wins outdoors.'
      },
      {
        name: 'Padlockable Swing-Handle Stainless 3-Point Latch Kit',
        selected: false,
        costDelta: '+$55 AUD (+35%)',
        scores: { cost: 7, reliability: 9, serviceability: 8, compactness: 8, durability: 10 },
        pros: ['Accepts physical padlock for child/public safety around hazardous chemicals'],
        cons: ['Protrudes 32 mm past front door face'],
        verdict: 'Recommended easy bolt-on upgrade if installed in a shared or family-accessible yard.'
      }
    ]
  },
  {
    id: 'L1-02',
    tier: 1,
    parentId: 'L2-01',
    childrenIds: ['L0-03'],
    title: 'Galvanized Backplate & Structural Stud Grid',
    subtitle: 'Removable 350×470×2.0 mm hot-dip zinc-spangle steel chassis plate on 4× welded M8 standoffs',
    domain: 'Wet Cabinet',
    category: 'Enclosure',
    renderFile: 'l1_02.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '1 backplate + 4× M8 stud sets',
    dims: '350 W × 470 H × 2.0 T mm (15 mm rear gap)',
    material: '2.0 mm Hot-Dip Galvanized Steel + M8 Chrome Hex Nuts',
    datum: 'X = -175..+175 · Y = 15..485 · Z = 15.0..17.0 mm',
    unitCostAud: '~$30 AUD (included w/ ELDON)',
    useCase: 'Transfers all cantilevered loads from the lower pump plate, upper PVC double-collar stack, and Rail 3 DIN terminal strip cleanly into the enclosure’s 4 corner M8 studs while creating a dedicated 15 mm dry wiring chase behind the plate.',
    specs: [
      ['Dimensions', '350 × 470 × 2.0 mm rigid galvanized steel'],
      ['Rear Wire Chase', '15.0 mm clear cavity (Z = 1.5..15.0 mm) behind plate'],
      ['Stud Coordinates', '4× M8 welded studs at X = ±158 mm, Y = 32 / 468 mm'],
      ['Grommet Ports', '7× drilled rubber grommet pass-throughs for 3-sub-loom harness']
    ],
    dfmNotes: ['Deburr all 7 wire-chase holes and fit snug rubber grommets before pulling 24V motor wires to prevent insulation chafe on 2 mm steel edges.'],
    alternatives: [
      {
        name: 'Factory 2.0 mm Galvanized Steel Backplate (Baseline)',
        selected: true,
        costDelta: 'Baseline (Included)',
        scores: { cost: 10, reliability: 9, serviceability: 9, compactness: 9, durability: 9 },
        pros: ['Zero extra cost; included pre-fitted inside ELDON box', 'High stiffness supports M5 tapped holes directly without nuts if needed'],
        cons: ['Heavy (~2.6 kg) and requires metal drill bits for bracket holes'],
        verdict: 'No reason to replace — rigid, conductive for EMC grounding, and free with enclosure.'
      },
      {
        name: '10 mm High-Density Polyethylene (HDPE) / Phenolic Dielectric Backplate',
        selected: false,
        costDelta: '+$45 AUD',
        scores: { cost: 7, reliability: 8, serviceability: 8, compactness: 8, durability: 10 },
        pros: ['100% rust-proof against acid mist and completely non-conductive', 'Fast drilling and tapping with standard woodworking tools'],
        cons: ['Eats 8 mm of precious rear Z-depth (halving the 15 mm dry wire chase or shrinking door clearance)', 'Higher thermal expansion & flex under cantilevered pump deck load'],
        verdict: 'Useful only in severe acid-fume environments where galvanized zinc would corrode.'
      }
    ]
  },
  {
    id: 'L1-03',
    tier: 1,
    parentId: 'L2-02',
    childrenIds: ['L0-04', 'L0-05'],
    title: 'Lower Laser-Cut Pump Plate & Backplate L-Bracket Mounts',
    subtitle: 'Independent flat 320×150×3 mm laser-cut deck supported directly on 3× brushed 304SS gusseted L-brackets',
    domain: 'Wet Cabinet',
    category: 'Pump Deck',
    renderFile: 'l1_03.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: 'pump',
    qty: '1 plate + 3 brackets',
    dims: '320 W × 150 D × 56 H mm',
    material: '3.0 mm 5005-H34 Aluminium + 3.0 mm 304 Stainless Steel',
    datum: 'Y = 112 mm · Z = 37..187 mm · Brackets X = -126, 0, +126 mm',
    unitCostAud: '~$52 AUD',
    useCase: 'Carries all 20 Kamoer peristaltic pumps (~3.2 kg static + push-on hose insertion forces) flat and rigid with zero bending fabrication cost and zero vertical tie-rods blocking lateral access.',
    specs: [
      ['Plate DXF', 'pump_plate_320x150.dxf — 60 laser holes, zero bends'],
      ['Bracket Positions', '3× L-brackets at X = -126, 0, +126 mm (eliminates mid-span sag)'],
      ['Rear Standoff', '20 mm clearance behind plate (Z = 17..37 mm) for wire exit'],
      ['Door Clearance', 'Plate front at Z = 187 mm → +21.5 mm spare depth inside door']
    ],
    dfmNotes: ['Center L-bracket at X = 0 mm halves bending deflection across the 320 mm span during firm hose insertion onto pump barbs.'],
    alternatives: [
      {
        name: 'Flat 3 mm Laser Plate + 3× Direct Backplate Stainless L-Brackets (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$52 AUD)',
        scores: { cost: 9, reliability: 9, serviceability: 9, compactness: 9, durability: 9 },
        pros: ['Zero sheet-metal brake setup charge at Ferracut', 'Eliminates lower DIN rail and plastic green rail clips completely'],
        cons: ['Fixed vertical elevation once drilled into backplate (unless using slotted bracket legs)'],
        verdict: 'Cleanest, stiffest, lowest-cost Ferracut-ready structural mount.'
      },
      {
        name: 'One-Piece Laser-Cut & Press-Brake Bent 90° Return-Flange Shelf',
        selected: false,
        costDelta: '+$38 AUD (+73%)',
        scores: { cost: 7, reliability: 10, serviceability: 8, compactness: 10, durability: 10 },
        pros: ['Zero separate L-brackets or bracket bolts — bolts straight to backplate', 'Monolithic corner stiffness'],
        cons: ['Requires 3D STEP/bend-deduction quoting at laser shop; loses the 20 mm rear wire standoff unless Z-bent twice'],
        verdict: 'Nice production upgrade if ordering 10+ cabinets; flat plate + COTS brackets wins for 1–2 unit builds.'
      }
    ]
  },
  {
    id: 'L1-04',
    tier: 1,
    parentId: 'L2-02',
    childrenIds: ['L0-06', 'L0-07', 'L0-08'],
    title: '20-Unit Kamoer Peristaltic Pump Array & M3 Fastener Matrix',
    subtitle: '20× Kamoer NKP-DA-S10B 24V DC brushed motors, cobalt-blue 3-roller planetary heads & 40× M3×16 blue Nyloc sets',
    domain: 'Wet Cabinet',
    category: 'Pump Deck',
    renderFile: 'l1_04.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '20 pumps + 40 M3 bolt sets',
    dims: 'Each: Ø32 × 90 H mm · Array: 288 × 140 mm',
    material: '24V Brushed Steel Can · PA66 · Cobalt PC/ABS · Silicone · 304SS',
    datum: '4×5 Grid · Pitch 58 mm (X) × 34 mm (Z)',
    unitCostAud: '~$223 AUD',
    useCase: 'Provides 10 completely isolated fill-and-evacuate dosing pairs where fluid touches ONLY the internal silicone squeeze tube, ensuring zero metal contamination, self-priming suction up to 2 m vertical lift, and automatic anti-siphon pinch closure whenever power is off.',
    specs: [
      ['Model', 'Kamoer NKP-DA-S10B (24V DC, 3-roller, S10 3×5 mm silicone tube)'],
      ['Electrical Load', '~205 mA @ 24V DC (~5.0 W) continuous per active pump'],
      ['Nominal Flow', '~85 mL/min (fills 50 mL DN25 well in ~35 seconds)'],
      ['Retention Hardware', '40× M3×16 mm 304SS bolts + flat washers + 5.5 mm AF blue Nylocs']
    ],
    dfmNotes: ['Always install external 1N4007/1N5822 flyback diodes directly across motor terminals or driver outputs to suppress 24V brushed-commutator spikes.'],
    alternatives: [
      {
        name: '20× Kamoer NKP-DA-S10B 24V Brushed DC Peristaltic Pumps (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$223 AUD for 20)',
        scores: { cost: 9, reliability: 8, serviceability: 9, compactness: 10, durability: 8 },
        pros: ['Proven ~$11/unit cost-efficiency with tool-free snap-off blue pump heads', '24V DC halves wire current vs 12V, minimizing voltage drop through 22-core umbilical'],
        cons: ['Brushed DC motors rated ~800–1,200 hrs (still 5+ years at intermittent dosing duty)', '3-roller head produces mild flow pulsation (irrelevant when filling metering wells)'],
        verdict: 'Best-in-class compact peristaltic dosing pump for multi-channel DIY/industrial rigs.'
      },
      {
        name: '20× Kamoer KFS/KLP Stepper-Driven Peristaltic Pumps',
        selected: false,
        costDelta: '+$680 AUD (+305%)',
        scores: { cost: 3, reliability: 10, serviceability: 8, compactness: 5, durability: 10 },
        pros: ['Precision micro-stepping eliminates metering wells for many applications', 'Brushless stepper life exceeds 10,000+ hours'],
        cons: ['NEMA-17 bodies (42×42 mm) CANNOT fit 20 units on a 320×150 mm plate', 'Requires 20 stepper driver ICs (TMC2209) + massive PCB overhaul'],
        verdict: 'Physically too large for an ELDON 500×400 box; brushed S10B + float wells achieve equal precision at 1/4 cost.'
      }
    ]
  },
  {
    id: 'L1-05',
    tier: 1,
    parentId: 'L2-03',
    childrenIds: ['L0-09', 'L0-10'],
    title: 'Twin-Collar Flat Plate & M6 Tie-Rod Rigid Cage',
    subtitle: 'Two identical 320×150×3 mm laser-cut collar plates joined solely to each other by 4× short M6×85 mm stainless tie-rods',
    domain: 'Wet Cabinet',
    category: 'PVC Stack',
    renderFile: 'l1_05.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: 'pvc',
    qty: '2 plates + 4 M6 tie-rods + 4 brackets',
    dims: '320 W × 150 D × 85 H mm',
    material: '3.0 mm 5005-H34 Al · 304SS M6 All-Thread & Blue Nylocs',
    datum: 'Plates Y = 262 & 314 mm · Rods X = ±148, Z = 49 / 175 mm',
    unitCostAud: '~$68 AUD',
    useCase: 'Creates a torsion-proof 55 mm deep box-section collar cage around all 10 vertical DN25 PVC wells and 10 M6 calibration rods, locking every well dead-plumb vertically without relying on fragile solvent-weld fillets alone.',
    specs: [
      ['Plate Quantity', '2× identical `pvc_column_plate_320x150.dxf` (24 holes each)'],
      ['Collar Air Gap', '49.0 mm between plate faces (adjustable 30–80 mm in CAD)'],
      ['Tie-Rod Cut Length', '85 mm (4× M6 304SS rods clamped with 16× washers & Nylocs)'],
      ['Backplate Anchoring', '4× direct stainless L-brackets (2× lower plate, 2× upper plate)']
    ],
    dfmNotes: ['Double-nutting top and bottom of EACH plate with M6 Nylocs turns the 4 corner tie-rods into a true portal-frame space truss.'],
    alternatives: [
      {
        name: 'Twin 3 mm Flat Collar Plates + 4× Short M6 Tie-Rods (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$68 AUD)',
        scores: { cost: 9, reliability: 10, serviceability: 9, compactness: 9, durability: 10 },
        pros: ['Two contact points 52 mm apart give huge moment resistance against lateral pipe force', 'Duplicate DXF part file cuts laser nesting waste'],
        cons: ['Requires 16 M6 washers + 16 Nylocs to assemble squarely'],
        verdict: 'Structurally bulletproof and keeps both PVC wells and M6 cal rods perfectly concentric.'
      },
      {
        name: 'Single 12 mm Thick CNC-Routed HDPE / Acetal Block Plate',
        selected: false,
        costDelta: '+$42 AUD (+62%)',
        scores: { cost: 7, reliability: 8, serviceability: 9, compactness: 10, durability: 9 },
        pros: ['Zero tie-rods and zero inter-plate assembly labor'],
        cons: ['Only 12 mm bearing length along PVC pipe vs 55 mm twin-collar guidance (4.5× less moment lever arm)', 'Cannot solvent-weld PVC directly to HDPE'],
        verdict: 'Twin 3 mm metal plates beat a thick plastic slab in stiffness, lever arm, and cost.'
      }
    ]
  },
  {
    id: 'L1-06',
    tier: 1,
    parentId: 'L2-03',
    childrenIds: ['L0-11', 'L0-12', 'L0-13'],
    title: '10× DN25 PVC Wells, Reducers & 32° Clocked Dual-Barb Tees',
    subtitle: 'Hollow PN18 Ø33.5 mm metering columns solvent-welded into 25×15 reducers, G1/2" BSP iron adaptors & 32° horizontal barb tees',
    domain: 'Wet Cabinet',
    category: 'PVC Stack',
    renderFile: 'l1_06.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '10 fluid well columns',
    dims: 'Each: Ø33.5 × 162 H mm · Tee span 49 mm @ 32°',
    material: 'PN18 White/Grey Pressure PVC · PTFE Tape · White Acetal/PP',
    datum: 'Staggered 4-4-2 · Tee Y = 210 mm · Pipe Y = 256..361 mm',
    unitCostAud: '~$42 AUD',
    useCase: 'Provides 10 chemically inert, open-to-atmosphere volumetric batch cylinders with a single bottom-entry dual-barb tee per well—so the IN pump fills from the bottom (zero splashing or air bubbles!) and the OUT pump evacuates cleanly from the exact lowest point (zero residual puddle!).',
    specs: [
      ['Pipe Spec', 'DN25 PN18 Pressure PVC (Ø33.5 OD / Ø27.0 ID × 105 mm)'],
      ['Atmospheric Vent', 'Ø3.5 mm drilled breather port 12 mm below top rim prevents airlock'],
      ['Bottom Transition', '25×15 mm solvent reducer → 15 mm spigot × G1/2" female BSP hex adaptor'],
      ['Barb Clocking', '4-G1/2-4 dual-barb tee clocked 32° into front/rear Z-alleys']
    ],
    dfmNotes: ['Clocking every dual-barb tee precisely to 32° with PTFE tape clears neighboring tees in the 4-4-2 stagger and aligns barbs straight toward the left/right hose corridors.'],
    alternatives: [
      {
        name: 'DN25 Pressure PVC + 25×15 Reducer + G1/2" Adaptor + 32° Dual-Barb Tee (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$42 AUD for 10)',
        scores: { cost: 10, reliability: 9, serviceability: 9, compactness: 8, durability: 9 },
        pros: ['100% Australian hardware-store Bunnings/irrigation COTS plumbing fittings', 'Bottom fill eliminates reagent foaming; bottom drain leaves <0.5 mL dead volume'],
        cons: ['3-piece bottom stack (reducer + adaptor + tee) consumes ~55 mm of vertical Z-height'],
        verdict: 'Unbeatably cheap, chemical-resistant, and serviceable with zero custom machining.'
      },
      {
        name: 'Custom Machined Delrin Bottom Bung w/ Dual Press-Fit 4 mm Barbs',
        selected: false,
        costDelta: '+$180 AUD (+428%)',
        scores: { cost: 3, reliability: 9, serviceability: 8, compactness: 10, durability: 9 },
        pros: ['Reclaims 35 mm of vertical space between pump motors and wells', 'Eliminates PTFE thread sealing variability'],
        cons: ['Requires lathe machining 10 custom bungs + O-ring grooves'],
        verdict: 'Clever space-saver only if you own a lathe; COTS PVC fittings already leave a healthy 51 mm inter-deck gap.'
      }
    ]
  },
  {
    id: 'L1-07',
    tier: 1,
    parentId: 'L2-03',
    childrenIds: ['L0-14', 'L0-15', 'L0-16'],
    title: '10× Vertical M10 Float Switch & Tool-Free M6 Calibration Assemblies',
    subtitle: 'Polypropylene reed floats suspended on Ferracut U-slotted plates riding M6×125 mm stainless rods with brass knurled thumb nuts',
    domain: 'Wet Cabinet',
    category: 'PVC Stack',
    renderFile: 'l1_07.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: 'uplate',
    qty: '10 calibration stacks',
    dims: 'Each: 45 W × 25 D × 135 H mm',
    material: 'Polypropylene · 4.5 mm PVC/Al U-Plate · 304SS M6 · Machined Brass',
    datum: 'Rod Offset +21 mm X · Cal Range -15..+25 mm (1.0 mm/turn)',
    unitCostAud: '~$35 AUD',
    useCase: 'Turns each cheap $2 M10 reed float switch into a micrometer-adjustable volumetric set-point sensor: loosen the top stainless wing nut, spin the lower brass knurled thumb nut (1 full revolution = 1.00 mm = 0.57 mL dose delta), and lock the wing nut—completely tool-free.',
    specs: [
      ['Adjustment Pitch', 'M6×1.0 mm ISO metric thread → 0.573 mL per revolution in DN25'],
      ['U-Plate Drop-In Slot', 'Fixed-CW R5.25 mm open U-slot lets floats detach without cutting wires'],
      ['Travel Range', '40 mm vertical calibration stroke (~23 mL tunable dose window)'],
      ['Electrical Output', 'Passive SPST magnetic reed contact (wired to PCB 3 RC-debounced inputs)']
    ],
    dfmNotes: ['Ensure the U-plate DXF uses the fixed negative-bulge CW arc (`float_u_plate_45x25.dxf`) verified in commit 5d5b3ed for clean Ferracut import.'],
    alternatives: [
      {
        name: 'M10 Reed Float + U-Slotted Plate + M6 Brass Knurled / Wing-Nut Stack (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$35 AUD for 10)',
        scores: { cost: 10, reliability: 9, serviceability: 10, compactness: 9, durability: 9 },
        pros: ['Tool-free 0.57 mL volumetric calibration in seconds', 'Open U-slot lets you lift out a float switch for cleaning without touching Rail 3 wiring'],
        cons: ['Manual adjustment requires opening the cabinet door when changing recipe ratios'],
        verdict: 'Ingenious mechanical UX — tactile, drift-free, and absurdly inexpensive.'
      },
      {
        name: 'Top-Mounted VL53L1X Time-of-Flight Laser Distance Sensors (10× via I2C Mux)',
        selected: false,
        costDelta: '+$145 AUD (+414%)',
        scores: { cost: 5, reliability: 6, serviceability: 7, compactness: 9, durability: 5 },
        pros: ['Software-adjustable dose volumes to 1 mm remotely from Home Assistant', 'Zero wetted sensor parts inside chemical well'],
        cons: ['Clear water surface refracts 940 nm IR laser unevenly; condensation fogs optical lens inside wet box', 'Needs 2× TCA9548A I2C multiplexers and calibration per liquid opacity'],
        verdict: 'Unreliable on clear/condensing nutrient liquids; mechanical buoyant floats never care about liquid clarity.'
      }
    ]
  },
  {
    id: 'L1-08',
    tier: 1,
    parentId: 'L2-04',
    childrenIds: ['L0-17', 'L0-18'],
    title: 'Bottom Gland Bulkhead Plate & 20× Penetration Array',
    subtitle: '294×86×4.5 mm bulkhead plate sealing 10 Left-IN + 10 Right-OUT hex barbed pass-throughs, splash dam & 3 dry cable grommets',
    domain: 'Wet Cabinet',
    category: 'Plumbing & Sensing',
    renderFile: 'l1_08.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: 'gland',
    qty: '1 plate + 20 barbs + 3 grommets',
    dims: '294 W × 86 D × 24 H mm',
    material: '4.5 mm Rigid PVC/Al · Acetal Hex Barbs · EPDM O-Rings',
    datum: 'Cabinet Floor Y = 4.0 mm · Z = 63..149 mm (Center Z = 106)',
    unitCostAud: '~$48 AUD',
    useCase: 'Consolidates all 23 enclosure floor penetrations into a single removable gasketed bulkhead plate bolted over the ELDON bottom cutout—providing mechanical strain relief for external bucket lines so yanking a bucket hose never pulls on an internal pump barb.',
    specs: [
      ['Fluid Port Matrix', 'Left IN: X = -132..-44 mm (5×2) · Right OUT: X = +44..+132 mm (5×2)'],
      ['Dry Umbilical Zone', 'Center 3× Ø13 mm grommets at X = -14, 0, +14 mm, Z = 74 mm'],
      ['Splash Separation', 'Raised 52×16×4 mm wet/dry divider dam shielding dry center grommets'],
      ['Port Pitch', '22.0 mm X-pitch × 28.0 mm Z-pitch (clears 11 mm AF hex nut wrench)']
    ],
    dfmNotes: ['Seal the perimeter between the 294×86 mm bulkhead plate and the ELDON bottom steel cutout with a closed-cell EPDM strip gasket and M4 stainless screws.'],
    alternatives: [
      {
        name: 'Removable 294×86 mm Bulkhead Plate + 20× Hex Barbs & 3× Grommets (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$48 AUD)',
        scores: { cost: 9, reliability: 9, serviceability: 9, compactness: 9, durability: 9 },
        pros: ['Zero drilling of 23 individual holes in hard cabinet steel — uses ELDON factory gland opening', 'Complete mechanical strain isolation between exterior and interior hoses'],
        cons: ['20 double-barbed joints add minor hydraulic head loss vs continuous pass-through tubing'],
        verdict: 'Essential for clean cabinet detachability and factory-grade IP66 strain relief.'
      },
      {
        name: 'Icotek / Roxtec Split-Frame Multi-Tube Entry Gland (Continuous Uncut Hoses)',
        selected: false,
        costDelta: '+$115 AUD (+240%)',
        scores: { cost: 5, reliability: 9, serviceability: 7, compactness: 9, durability: 10 },
        pros: ['Zero extra barb connections (fewer leak points)', 'Rated IP66 with genuine split-grommet clamping'],
        cons: ['Expensive industrial frame + custom 5 mm grommet inserts', 'Removing cabinet requires pulling all 20 hoses out of buckets'],
        verdict: 'Great for zero-joint chemical lines; bulkhead barbs win for quick cabinet swap-outs.'
      }
    ]
  },
  {
    id: 'L1-09',
    tier: 1,
    parentId: 'L2-04',
    childrenIds: ['L0-19', 'L0-20', 'L0-21'],
    title: 'Staggered Wall Silicone Guides, 10× EPT Flow Sensors & Tubing Loops',
    subtitle: 'Left-UP / Right-DOWN wall-mounted 5-slot hose combs, 10 staggered inline EPT flow sensors & anti-kink spring-guarded 3×5 silicone loops',
    domain: 'Wet Cabinet',
    category: 'Plumbing & Sensing',
    renderFile: 'l1_09.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '8 clips + 10 sensors + ~10.4 m tubing',
    dims: 'Left/Right Side Corridors X = ±180 mm · Z = 48..161 mm',
    material: 'Soft Silicone · Acrylic/ABS Sensors · 3×5 Silicone · Acetal · 304SS',
    datum: 'Clips Y = 90/180 · Sensors Y = 126/164 (12.6 mm Z-pitch)',
    unitCostAud: '~$86 AUD',
    useCase: 'Guides all 20 fluid lines neatly along both inner cabinet sidewalls without crossing in front of the pumps or PVC wells, while instrumenting every single IN fill line with an optical/Hall EPT flow sensor to catch empty buckets, split pump tubes, or dry-running immediately.',
    specs: [
      ['Hose Corridor Pitch', '12.6 mm Z-pitch across Z = 48..161 mm (25.2 mm staggered sensor pitch)'],
      ['Inter-Sensor Gap', '14+ mm clear air gap between adjacent EPT flow sensor housings'],
      ['Tubing Spec', '3 mm ID × 5 mm OD food/chemical-grade soft silicone (~10.4 m total)'],
      ['Fittings & Guards', '4 mm stepped 90° elbows, inline break joiners & 20× SS anti-kink springs']
    ],
    dfmNotes: ['Color-coded collars on the 10 EPT sensors match the 10-channel unit palette (U1–U10) for instant visual fault tracing.'],
    alternatives: [
      {
        name: 'Wall 5-Slot Silicone Combs + Staggered EPT Sensors + 3×5 Silicone (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$86 AUD)',
        scores: { cost: 9, reliability: 9, serviceability: 9, compactness: 9, durability: 8 },
        pros: ['Soft silicone clips snap hoses in/out with one finger — zero zip-tie cutting', 'Staggered dual-row sensor placement fits 10 sensors cleanly in 113 mm Z-depth'],
        cons: ['Soft silicone tubing is slightly gas-permeable and less resistant to concentrated oxidizers than PTFE'],
        verdict: 'Best maintainability and zero-clash routing density inside 400 mm cabinet width.'
      },
      {
        name: 'Semi-Rigid 4×2.5 mm Polyurethane (PU) Tubing + Push-to-Connect Pneumatic Fittings',
        selected: false,
        costDelta: '+$55 AUD (+64%)',
        scores: { cost: 7, reliability: 8, serviceability: 10, compactness: 9, durability: 7 },
        pros: ['1-second push-to-connect tube release; sharper architectural bends without spring guards', 'Built-in toggle option already modeled in core-cad.html!'],
        cons: ['Nickel-plated brass pneumatic fittings corrode in acidic fertilizers (must buy expensive all-plastic/316SS PTC)', 'Stiffer PU transfers more strain to plastic pump barb stubs'],
        verdict: 'Use only with all-acetal/PP push-fit fittings and non-aggressive neutral solutions.'
      }
    ]
  },
  {
    id: 'L1-10',
    tier: 1,
    parentId: 'L2-04',
    childrenIds: ['L0-22', 'L0-23', 'L0-24', 'L0-25'],
    title: 'Rail 3 Wiring Termination, Rear 3-Sub-Loom Harness & Service Tooling',
    subtitle: 'Single top TS35 DIN rail with 90× WAGO lever clips, 3-trunk dry rear wire loom, PET umbilical sleeves & wall-clipped 90° mini bit ratchet',
    domain: 'Wet Cabinet',
    category: 'Electrical & Wiring',
    renderFile: 'l1_10.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '1 rail + 90 clips + 1 loom + 1 tool',
    dims: '380 W × 60 H × 65 D mm (Rail 3 zone)',
    material: 'Zinc TS35 Steel · PC/Copper WAGO · Silicone/PVC Wire · PET · Cr-V Steel',
    datum: 'Rail 3 Y = 446 mm · Rear Loom Z = 9.5 mm · Tool (189, 305, 176)',
    unitCostAud: '~$46 AUD',
    useCase: 'Terminates all 90 internal wet-cabinet conductors (40 motor wires + 30 flow-sensor wires + 20 float wires) high at the dry ceiling of the cabinet using tool-free lever clips, routes three segregated trunks down the dry 15 mm cavity behind the galvanized backplate, and clips the exact 5.5 mm low-profile ratchet needed for M3 Nyloc pump servicing right on the sidewall.',
    specs: [
      ['Rail 3 Elevation', 'Y = 446 mm — highest, driest zone in wet cabinet (132 mm above upper PVC plate)'],
      ['Terminal Allocation', 'Rear bank: 50 sensor poles (30 flow + 20 float) · Front bank: 40 pump poles'],
      ['Rear Trunk Segregation', 'Left (-46): 24V Motors · Center (0): Flow Sensors · Right (+46): Floats'],
      ['Onboard Service Tool', '26 mm head-height 90° 1/4" bit ratchet + 5.5 mm socket in 2× Terry clips']
    ],
    dfmNotes: ['Physical X-spacing of the 3 rear trunks (-46 / 0 / +46 mm) prevents 24V brushed-motor switching noise from inductively coupling into sensitive float/flow leads.'],
    alternatives: [
      {
        name: 'Top TS35 Rail + 90× WAGO Lever Clips + Rear Dry 3-Sub-Loom (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$46 AUD)',
        scores: { cost: 9, reliability: 9, serviceability: 10, compactness: 9, durability: 9 },
        pros: ['Flip a single orange lever to swap any pump or sensor in 10 seconds without a screwdriver', 'High ceiling elevation guarantees zero splash exposure even if a tube bursts below'],
        cons: ['90 individual lever clips occupy nearly the full 368 mm interior width across 2 staggered tiers'],
        verdict: 'Dream serviceability for a high-channel-count dosing enclosure.'
      },
      {
        name: 'DIN-Rail Multi-Level Spring Terminal Blocks (Phoenix PT 2.5-3L / WAGO 2002)',
        selected: false,
        costDelta: '+$95 AUD (+206%)',
        scores: { cost: 5, reliability: 10, serviceability: 8, compactness: 10, durability: 10 },
        pros: ['3-tier industrial blocks shrink 90 poles into just ~160 mm of rail width', 'Built-in commoning bridge bars eliminate manual power bus daisy-chaining'],
        cons: ['Triple the cost and requires ferrules + small flat-blade driver to release spring cage'],
        verdict: 'Ideal industrial panel upgrade if consolidating common +24V / GND rails cleanly.'
      }
    ]
  },
  {
    id: 'L1-11',
    tier: 1,
    parentId: 'L2-05',
    childrenIds: ['L0-26'],
    title: 'Power Conditioning & Galvanic Isolation Stage (PCB 1)',
    subtitle: '15V→24V 150W heatsinked boost converter, 6W isolated 15V→5V DC-DC, 4× ATO blade fuses & vertical GND_ISO/GND_PWR barrier',
    domain: 'Dry Cabinet',
    category: 'Power & Control',
    renderFile: 'l1_11.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '1 PCB + DIN power terminals',
    dims: '156 W × 115 H × 36 D mm',
    material: 'FR-4 · Anodized Al Heatsink · Encapsulated DC-DC · ATO Fuses',
    datum: 'Dry Cabinet Upper-Right (cx = +90, cy = 412, Z = 29 mm)',
    unitCostAud: '~$55 AUD',
    useCase: 'Transforms the safe single 15V DC input bus into three independently fused, bulk-decoupled power domains (+24V pump rail, +12V valve/relay rail, and galvanically isolated +5V logic rail) so brushed-motor transients never propagate into the ESP32.',
    specs: [
      ['24V Boost Stage', 'Jaycar XC4609 / 150W heatsinked boost (15V → 24.0V, 2.5A continuous)'],
      ['Isolated 5V Stage', 'URB2405YMD-6WR3 6W isolated DC-DC (1,500 VDC barrier)'],
      ['Bulk Decoupling', '1,000–2,200 µF (35–50V low-ESR) across 24V & 12V outputs'],
      ['Circuit Protection', '4× color-coded automotive ATO blade fuses (15V main, 24V, 12V, 5V)']
    ],
    dfmNotes: ['Always dial boost/buck trimpots to exact 24.0V / 12.0V BEFORE connecting any pump or relay loads.'],
    alternatives: [
      {
        name: 'Custom PCB 1 w/ XC4609 Boost + URB2405 Isolated 5V + 4× ATO Fuses (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$55 AUD)',
        scores: { cost: 9, reliability: 9, serviceability: 9, compactness: 9, durability: 9 },
        pros: ['Runs entire multi-voltage rig off one cheap 15V ELV laptop/Surface brick', 'Standard automotive ATO blade fuses available at every service station'],
        cons: ['90% boost conversion dissipates ~4–6 W heat during heavy multi-pump runs'],
        verdict: 'Best multi-rail power consolidation off a single safe 15V feed.'
      },
      {
        name: 'Native 24V 10A PSU + Dual Buck Converters (24V→12V & Isolated 24V→5V)',
        selected: false,
        costDelta: '+$45 AUD (+82%)',
        scores: { cost: 7, reliability: 10, serviceability: 9, compactness: 8, durability: 9 },
        pros: ['Eliminates boost switching losses and inductor ripple on the main 24V pump rail', 'Higher peak inrush headroom for simultaneous pump runs'],
        cons: ['Replaces already-owned Surface 1749 PSU'],
        verdict: 'Cleaner electrical topology if buying a brand-new primary PSU rather than reusing a 15V Surface dock brick.'
      }
    ]
  },
  {
    id: 'L1-12',
    tier: 1,
    parentId: 'L2-05',
    childrenIds: ['L0-27', 'L0-28'],
    title: 'Sensor Hub & Isolated Output Driver Boards (PCB 3 + PCB 2A/2B + 10-DB Relay)',
    subtitle: '2× MCP23017 RC-debounced sensor hub paired with opto-isolated MOSFET pump drivers and compact 10-dogbone 8-ch relay controller',
    domain: 'Dry Cabinet',
    category: 'Power & Control',
    renderFile: 'l1_12.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '3+1 PCBs (28 opto channels)',
    dims: 'PCB 3: 156×115 · PCB 2A/2B: 160×125 · 10-DB: 76×109 mm',
    material: 'FR-4 · 4× MCP23017 · 7× PC847 · 20× MOSFET · 8× HK4100F',
    datum: 'Dry Backplate Z = 29 mm · Upper-Left & Mid Bays',
    unitCostAud: '~$110 AUD',
    useCase: 'Reads all 20 wet-cabinet sensors (10 floats + 10 flow sensors) plus 3 mixing-column capacitive sensors on the clean GND_ISO side, while driving 20 low-side 24V pumps and up to 8 isolated 12V/24V relay outputs (valves, air pump, spares) on the GND_PWR side.',
    specs: [
      ['Input Capacity', '2× MCP23017 on PCB 3 (32 RC-debounced inputs @ 3.3V/5V logic)'],
      ['Output Drivers', 'PCB 2A (10× IN + 2× valves) + PCB 2B (10× OUT + air pump)'],
      ['10-Dogbone Density', 'Condensed 33% narrower (15→10 dogbones) retaining unbroken moat'],
      ['Relay Coil Drop', '15V − 2V LED − 1V Vce(sat) = 12.0V exact across 720 Ω HK4100F coil']
    ],
    dfmNotes: ['Keep underside Harnesses 1 (Logic) and 2/3 (Power) strictly on their respective sides of the Col 8 | Col 9 isolation moat.'],
    alternatives: [
      {
        name: 'MCP23017 I2C + PC847 Opto Moat + TO-220 MOSFETs & 10-DB Relay Board (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$110 AUD)',
        scores: { cost: 9, reliability: 9, serviceability: 9, compactness: 8, durability: 9 },
        pros: ['100% socketed DIP ICs make lightning/fault recovery trivial', 'Series 5 mm coil LED ingeniously doubles as both 3V dropper and live fault indicator'],
        cons: ['Higher solder-joint count than COTS DIN relay modules'],
        verdict: 'Bulletproof galvanic hygiene and deep per-channel observability.'
      },
      {
        name: 'RS-485 Modbus Industrial 16-DI / 24-DO DIN I/O Modules (Waveshare)',
        selected: false,
        costDelta: '+$140 AUD (+127%)',
        scores: { cost: 6, reliability: 10, serviceability: 9, compactness: 7, durability: 10 },
        pros: ['Zero soldering; factory TVS surge protection and optical isolation built in', 'Works over 100+ m twisted-pair RS-485 cable'],
        cons: ['Larger footprint inside 500×400 box; loses fine-grained PWM speed control of Kamoer pumps'],
        verdict: 'Top time-saving alternative if you prefer software configuration over soldering PCBs.'
      }
    ]
  },
  {
    id: 'L1-13',
    tier: 1,
    parentId: 'L2-06',
    childrenIds: ['L0-29'],
    title: 'External DN50 PVC ESP32 Wi-Fi Pod & Shielded I2C Link',
    subtitle: 'Weatherproof UV DN50 screw-cap PVC tube mounting the ESP32-WROOM-32 outside the steel Faraday enclosure',
    domain: 'Dry Cabinet',
    category: 'Power & Control',
    renderFile: 'l1_13.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '1 external pod assembly',
    dims: 'Ø60 OD × 185 H mm (ID 53 mm)',
    material: 'UV-Stabilized DN50 PVC · 304SS Clamps · M12 Gland · ESP32',
    datum: 'Dry Cabinet Left Exterior X = -265, Y = 295..480, Z = 55 mm',
    unitCostAud: '~$28 AUD',
    useCase: 'Solves steel-cabinet RF shielding for under $15 in plumbing pipe: puts the ESP32 PCB antenna cleanly in free air with zero metal blockage while keeping it rainproof and instantly unscrewable for USB diagnostics.',
    specs: [
      ['Door Clearance', '+125 mm clear behind full 135° left-hinged door sweep'],
      ['RF Loss', '<0.2 dB through 3.5 mm dry PVC wall vs >30 dB inside steel box'],
      ['Interconnect', 'Short 5-wire shielded cable (5V_ISO, GND_ISO, SDA, SCL, INT) via M12'],
      ['Thermal Margin', 'ESP32 (~0.8 W) stays cool inside vertical chimney-vented PVC body']
    ],
    dfmNotes: ['Keep the I2C cable between ESP32 Pod and PCB 3 under 250 mm and use 2.2 kΩ–4.7 kΩ pull-ups so bus capacitance stays low and noise-immune.'],
    alternatives: [
      {
        name: 'External DN50 PVC Screw-Cap RF Pod + Short Shielded I2C (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$28 AUD)',
        scores: { cost: 10, reliability: 9, serviceability: 10, compactness: 8, durability: 9 },
        pros: ['Uses standard ultra-cheap ESP32-WROOM-32 DevKit with onboard PCB antenna', 'Instant tool-free twist-cap access to USB-C port and boot/reset buttons'],
        cons: ['Adds small cylindrical pod silhouette to left side of dry cabinet'],
        verdict: 'Cleverest low-cost industrial hack for rock-solid outdoor Wi-Fi.'
      },
      {
        name: 'Internal ESP32-S3 + External IP67 Bulkhead SMA Whip Antenna',
        selected: false,
        costDelta: '+$25 AUD (+89%)',
        scores: { cost: 8, reliability: 8, serviceability: 7, compactness: 10, durability: 8 },
        pros: ['Clean external appearance with only a sleek black antenna whip on top', 'Keeps I2C traces 100% internal inside the shielded steel box'],
        cons: ['Requires ESP32 module with U.FL socket (and 0 Ω resistor rework on many devkits)', 'Opening main cabinet required for wired USB reflashing'],
        verdict: 'Preferred if external cabinet silhouette must remain completely flush.'
      }
    ]
  },
  {
    id: 'L1-14',
    tier: 1,
    parentId: 'L2-06',
    childrenIds: ['L0-30', 'L0-31'],
    title: 'Surface 15V PSU Bay, Slotted Wire Ducts & Diaphragm Air System',
    subtitle: '90W 15V Surface Dock PSU cradle, dual 336 mm slotted PVC wire ducts, vibration-isolated air pump & anti-siphon check loop',
    domain: 'Dry Cabinet',
    category: 'Power & Control',
    renderFile: 'l1_14.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '1 PSU bay + 1 pneumatic bay',
    dims: 'Lower Dry Bay: 350 W × 120 H × 110 D mm',
    material: 'PC/ABS · 304SS · PVC Duct · EPDM Feet · Silicone Airline',
    datum: 'PSU Bay (-90, 80) · Air Bay (+88, 78) · Ducts Y = 157 / 330',
    unitCostAud: '~$87 AUD',
    useCase: 'Consolidates primary power input, clean logic/power wire segregation, and aerated mixing-column air supply in the bottom zone of the dry cabinet while blocking water back-siphonage through a dual-redundant check valve + 545 mm high gooseneck loop.',
    specs: [
      ['Primary Power', 'Surface Dock 1749 (15V 6A 90W) + 5A–6A inline fuse'],
      ['Wire Segregation', '2× 336×25×30 mm slotted PVC ducts separating logic (top) from power (low)'],
      ['Aeration Supply', '6 W diaphragm pump on 4× rubber isolation feet + M20 filtered breather'],
      ['Backflow Prevention', 'Inline check valve + silicone loop rising above DN150 column rim']
    ],
    dfmNotes: ['Never trust an inline check valve alone — always route the silicone airline above the maximum column overflow elevation (Y = 545 mm local) so physics prevents siphoning even if the valve flaps foul.'],
    alternatives: [
      {
        name: 'Surface 15V PSU Cradle + Internal Rubber-Foot Air Pump w/ Breather & High Loop (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$87 AUD)',
        scores: { cost: 9, reliability: 9, serviceability: 9, compactness: 9, durability: 9 },
        pros: ['Dual-layer siphon defense (check valve + physical siphon-break elevation)', 'Internal mounting shields air pump from outdoor rain and UV'],
        cons: ['Air pump vibration must be decoupled with soft EPDM feet to keep enclosure quiet'],
        verdict: 'Clean, weatherproof, and safe against hydraulic backflow.'
      },
      {
        name: 'Magnetic-Drive Recirculation Pump Directly on Mixing Column (No Air Pump)',
        selected: false,
        costDelta: '+$65 AUD (+75%)',
        scores: { cost: 6, reliability: 8, serviceability: 7, compactness: 7, durability: 8 },
        pros: ['Zero foaming in surfactant-rich nutrients; silent operation', 'Frees lower-right dry cabinet bay for spare DIN rail / battery UPS'],
        cons: ['Adds two extra wetted DN20 column penetrations and external pump loop that can leak'],
        verdict: 'Switch to recirculation only if dosing foaming organic surfactants; air sparging is far simpler and zero-leak.'
      }
    ]
  },
  {
    id: 'L1-15',
    tier: 1,
    parentId: 'L2-07',
    childrenIds: ['L0-32'],
    title: 'SS316 41×41 mm Vertical Unistrut Channels & Masonry Anchor Grid',
    subtitle: 'Exact 3.00 m stainless budget cut into 2× 1,500 mm vertical P1000T channels anchored to terracotta brick at ±320 mm',
    domain: 'External Mount',
    category: 'Wall Structure',
    renderFile: 'l1_15.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '2× 1.5 m channels + 6 anchors',
    dims: '681 W (span) × 1,500 H × 41 D mm',
    material: '316 Marine Stainless Steel P1000T (2.5 mm wall) + Black LDPE Caps',
    datum: 'X = ±320 mm · Y = 1,040..2,540 mm · Z = -45.5..-4.5 mm',
    unitCostAud: '~$115 AUD',
    useCase: 'Transfers vertical shear and cantilever bending loads from the entire wall-mounted dosing plant safely into solid mid-brick masonry courses without edge breakout near the window opening.',
    specs: [
      ['Channel Profile', '41 × 41 × 2.5 mm P1000T slotted C-channel (22 mm slot, 7 mm lips)'],
      ['Material Budget', '2 × 1,500 mm = 3,000 mm exact single stock bar (zero scrap)'],
      ['Edge Clearance', '219.5 mm clear from low window jamb (X = -560 mm) prevents spalling'],
      ['Hardware', 'M10 316SS masonry anchors + zebra spring nuts + black LDPE end caps']
    ],
    dfmNotes: ['Drill masonry anchor holes strictly into solid brick faces (86 mm Australian brick course pitch), never into soft lime/cement mortar beds.'],
    alternatives: [
      {
        name: '316 Marine Stainless 41×41 mm P1000T Slotted Channel (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$115 AUD for 3 m)',
        scores: { cost: 8, reliability: 10, serviceability: 10, compactness: 9, durability: 10 },
        pros: ['Lifetime zero-rust performance outdoors near chemical handling', 'Infinite vertical adjustability for cross-rails via zebra spring nuts'],
        cons: ['Costs ~2.5× hot-dip galvanized strut'],
        verdict: 'Worth every dollar — rust streaks down terracotta brickwork are permanent and ugly.'
      },
      {
        name: 'Hot-Dip Galvanized Steel P1000T Unistrut',
        selected: false,
        costDelta: '-$65 AUD (-57%)',
        scores: { cost: 10, reliability: 9, serviceability: 10, compactness: 9, durability: 7 },
        pros: ['Identical structural strength at less than half the price'],
        cons: ['Cut ends must be cold-galv sprayed; zinc corrodes rapidly if exposed to fertilizer/acid splashes'],
        verdict: 'Acceptable budget option for dry inland walls far from coastal air.'
      }
    ]
  },
  {
    id: 'L1-16',
    tier: 1,
    parentId: 'L2-07',
    childrenIds: ['L0-33'],
    title: 'H3/H4 Treated Pine Cross-Rails & Sloped Rain Hood',
    subtitle: 'Four 1,040×70×45 mm CCA-free dressed pine horizontal rails bolted across vertical struts + sloped stainless top rain deflector',
    domain: 'External Mount',
    category: 'Wall Structure',
    renderFile: 'l1_16.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '4 rails + 1 rain hood',
    dims: '1,040 W × 1,240 H (span) × 45 D mm',
    material: 'H3/H4 CCA-Free Treated Pine · 316SS M10 Bolts & Square Washers',
    datum: 'Y = 1144, 1596, 1794, 2246 mm · Z = -4.5..+40.5 mm',
    unitCostAud: '~$40 AUD',
    useCase: 'Spans the full 1,040 mm width across the two vertical stainless channels to support all 4 lug rows of both ELDON cabinets PLUS the left-side DN150 mixing column pipe clamps, saving over $200 in extra stainless strut.',
    specs: [
      ['Rail Dimensions', '4× 1,040 × 70 × 45 mm dressed H3/H4 CCA-free exterior pine'],
      ['Lug Alignment', 'Centerlines match wet (1144/1596) & dry (1794/2246) cabinet lugs'],
      ['Pier Margins', '40 mm clear of window jamb (-560) & 10 mm clear of tank (+530)'],
      ['Top Deflector', 'Sloped stainless rain hood sheds roof runoff clear of dry box gasket']
    ],
    dfmNotes: ['Apply two coats of UV exterior oil or timber sealer to all 8 freshly cut end-grain faces before bolting onto the stainless struts.'],
    alternatives: [
      {
        name: '4× H3/H4 CCA-Free Pine Cross-Rails + Sloped Rain Hood (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$40 AUD)',
        scores: { cost: 10, reliability: 9, serviceability: 9, compactness: 9, durability: 8 },
        pros: ['Dirt-cheap ($10/rail) and zero metalworking needed to mount extra clamps/brackets', 'Thermally isolates steel cabinets from hot afternoon sun-baked brickwork'],
        cons: ['Eventually weathers over 10–15 years compared to stainless steel'],
        verdict: 'Outstanding value engineering keeping total stainless strut under exactly 3.00 m.'
      },
      {
        name: 'Recycled Solid HDPE / Composite Plastic Lumber Battens (70×45 mm)',
        selected: false,
        costDelta: '+$75 AUD (+188%)',
        scores: { cost: 7, reliability: 8, serviceability: 9, compactness: 9, durability: 10 },
        pros: ['100% rot-proof, termite-proof, and chemical-proof; cuts/screws like timber'],
        cons: ['Lower flexural modulus (can creep slowly under heavy cantilevered loads in 40°C sun)'],
        verdict: 'Use only with shorter span or heavier 90×45 mm section to prevent summer thermal sag.'
      }
    ]
  },
  {
    id: 'L1-17',
    tier: 1,
    parentId: 'L2-08',
    childrenIds: ['L0-34', 'L0-35'],
    title: 'IKEA GRILLSKÄR Steel Cabinet & 10× HDPE Dosing Vessels (125 L)',
    subtitle: '860×610×920 mm outdoor steel bench sheltering 5× 20 L side-shoulder QD buckets + 5× 5 L drums with 55 mm rear pipe chase',
    domain: 'External Mount',
    category: 'Storage & Mixing',
    renderFile: 'l1_17.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '1 bench + 10 vessels (125 L)',
    dims: '860 W × 610 D × 920 H mm',
    material: 'Powder-Coated Galv Steel · 304SS Top · Translucent Natural HDPE',
    datum: 'X = -360..+500 mm · Y = 0..920 mm · Z = +9.5..+619.5 mm',
    unitCostAud: '~$215 AUD',
    useCase: 'Stores a full season of 10 distinct chemical stock solutions (5 high-volume 20 L macronutrients + 5 low-volume 5 L micronutrients/pH adjusters) safely out of direct UV sunlight right below the pump cabinet.',
    specs: [
      ['Cabinet Model', 'IKEA GRILLSKÄR Outdoor Kitchen Unit (AU 894.004.05)'],
      ['High-Vol Vessels', '5× 20 L tapered HDPE buckets (Ø300 top / Ø270 bot × 385 mm)'],
      ['Low-Vol Vessels', '5× 5 L HDPE containers (Ø150 × 305 mm) with vented screw caps'],
      ['Rear Service Chase', '55 mm clear gap behind cabinet for 25 mm metric tank line & clips']
    ],
    dfmNotes: ['Fitting 90° dry-break quick-disconnects into the SIDE SHOULDER of each 20 L bucket adds 0 mm above the 385 mm lid height so buckets clear the GRILLSKÄR mid-shelf effortlessly.'],
    alternatives: [
      {
        name: 'IKEA GRILLSKÄR Bench + 5×20L Side-QD Buckets & 5×5L Drums (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$215 AUD)',
        scores: { cost: 9, reliability: 9, serviceability: 10, compactness: 9, durability: 8 },
        pros: ['Tailored 125 L capacity matches real macronutrient vs micronutrient consumption ratios', 'Zero-spill slide-out bucket swaps with 90° side-shoulder dry-break QDs'],
        cons: ['Not a certified hazardous-goods secondary bund (add removable HDPE drip liner trays)'],
        verdict: 'Best real-world usability and aesthetics for an outdoor residential/hobby chemical station.'
      },
      {
        name: '10× Uniform 10 L Narrow Cube Jerrycans on Heavy-Duty Pull-Out Drawer Slide',
        selected: false,
        costDelta: '+$95 AUD (+44%)',
        scores: { cost: 7, reliability: 9, serviceability: 10, compactness: 8, durability: 9 },
        pros: ['Every vessel pulls out simultaneously on a 150 kg locking drawer slide', 'Uniform footprint simplifies spare-container stocking'],
        cons: ['Reduces macronutrient capacity from 20 L to 10 L (doubles refill frequency)', 'Heavy steel drawer slides rust quickly in damp outdoor cabinets unless 316SS'],
        verdict: 'Great indoor option; 20 L + 5 L asymmetric mix fits actual dosing ratios far better.'
      }
    ]
  },
  {
    id: 'L1-18',
    tier: 1,
    parentId: 'L2-08',
    childrenIds: ['L0-36'],
    title: 'Tall DN150 DWV Mixing Column, Thrust Bracket & Capacitive Sensors',
    subtitle: 'Wall-mounted Ø150 mm PVC aeration batch chamber with UV algae sleeve, sight slit, 35 kg SS thrust bracket & 3× non-contact level sensors',
    domain: 'External Mount',
    category: 'Storage & Mixing',
    renderFile: 'l1_18.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '1 mixing column assembly',
    dims: 'Ø150 OD × 1,050+ H mm (dynamic)',
    material: 'DN150 DWV PVC · Matte UV Sleeve · 316SS Clamps/Thrust · Capacitive',
    datum: 'Left Pier X = -476 mm · Y = 1,120..2,220 mm · +22 mm rail gap',
    unitCostAud: '~$80 AUD',
    useCase: 'Receives freshwater plus all 10 metered chemical charges from the wet cabinet, thoroughly homogenizes the batch via bottom air-stone sparging (powered by the dry cabinet’s diaphragm pump), verifies fill/empty states via 3 non-contact external capacitive sensors, and releases the finished blend via a motorized ball valve.',
    specs: [
      ['Pipe Spec', 'DN150 DWV PVC (~15.5 L/m internal capacity, 200 mm top foam headspace)'],
      ['Structural Thrust', 'Bottom SS316 gusseted thrust ring bracket carries 30–35 kg wet weight'],
      ['Algae Defense', 'Opaque matte-black UV wrap with narrow front vertical sight slit'],
      ['Level Instrumentation', '3× external XKC-Y25 non-contact capacitive pucks (LOW / MID / HIGH)']
    ],
    dfmNotes: ['Never rely on friction pipe clamps alone to carry 35 kg of vertical water weight — the welded bottom axial thrust bracket under the first reducer shoulder carries 100% of gravity load.'],
    alternatives: [
      {
        name: 'Wall-Mounted DN150 DWV PVC Column + Axial Thrust Bracket + 3× Capacitive Pucks (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$80 AUD)',
        scores: { cost: 10, reliability: 9, serviceability: 9, compactness: 10, durability: 9 },
        pros: ['Zero floor footprint — hugs the unused left margin of the brick pier cleanly', 'Non-contact capacitive sensors have zero wetted seals to leak or foul', 'Tall skinny aspect ratio gives vigorous air-lift turnover from a tiny 6 W air pump'],
        cons: ['Limited to ~12–22 L batch volume depending on column height and Ø150 vs Ø225 OD'],
        verdict: 'Brilliant vertical space engineering — cheap, self-draining, and completely non-invasive to sense.'
      },
      {
        name: 'DN225 Large-Bore Mixing Column (2.25× Batch Volume)',
        selected: false,
        costDelta: '+$55 AUD (+69%)',
        scores: { cost: 8, reliability: 9, serviceability: 8, compactness: 7, durability: 9 },
        pros: ['More than doubles single-batch volume (~35 L) in the same height', 'Already parametrically supported in external-mount-cad.html!'],
        cons: ['Wet weight climbs to ~55+ kg requiring beefier wall anchors; socket cap edges close to X=-560 window jamb'],
        verdict: 'Ready drop-in upgrade if larger batch volumes are required — verify brick anchor pullout capacity first.'
      }
    ]
  }
];
