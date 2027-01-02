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
    subtitle: 'Twin-ELDON wet/dry outdoor wall station, 2.70 m SS316 strut pier, bunded GRILLSKÄR bench, DN150 column w/ elevated AS/NZS 3500.1 air-gap mains break & Ø90 floor conduit',
    domain: 'System',
    category: 'Plant Architecture',
    renderFile: 'l4_01.webp',
    renderSource: 'Studio AI Master',
    dxfKey: null,
    qty: '1 complete plant',
    dims: '1,340 W × 3,340 H × 680 D mm (incl. Air-Gap Riser)',
    material: 'RAL 1021 Steel · 316SS · H3/H4 Pine · DWV PVC · HDPE · Norprene/PVDF',
    datum: 'Pier X = -560..+530 mm · Conduit Ø90 @ X = -560 · Tank H = 2,150 mm',
    unitCostAud: 'No hard cap (Reliability & 5-min service first)',
    useCase: 'To build a weatherproof, automated ten channel dosing and mixing plant discharging into the concrete floor conduit, using accessible modular hardware unified by an interactive millimetre digital twin where every component, assembly, and design decision is transparent, serviceable, and reproducible. Doses hydroponic mineral salts plus strong pH acid/KOH adjusters into an aerated DN150 batch column, draining purely by gravity via a 15 mm metric poly line into the 1,000 L hydroponic reservoir alongside a 25 mm rainwater line feeding an 800 L tactical tank—while protecting potable town water with a High-Hazard AS/NZS 3500.1 elevated ≥ 60 mm physical air-gap tundish above the 2,150 mm rainwater tank.',
    specs: [
      ['Dosing Channels', '10 channels (U1–U8 A/B mineral/trace; U9–U10 strong pH acid/KOH)'],
      ['Floor Conduit (Ø90 @ -560)', '15 mm gravity poly → 1,000 L hydro reservoir · 25 mm poly → 800 L tactical tank'],
      ['Potable Mains Protection', 'AS/NZS 3500.1 High-Hazard: Iso + Dual Check + PRV + 24V NC Valve → ≥ 60 mm open SS air-gap tundish (Y > 2,150 mm) → 25 mm gravity poly'],
      ['Chemical Wetted Spec', 'Norprene/Santoprene/Viton + PP/PVDF/HDPE/PVC on pH lines (zero brass/POM)'],
      ['Structural Budget', 'Purchased 2.70 m SS316 41×41 mm strut (2× 1,350 mm @ Y=1,030..2,380) + 4 pine rails'],
      ['Control Split', 'Home Assistant + Tapo P110 AC cutoff · ESP32 DN50 pod local fine timers & safety watchdogs'],
      ['Hand-Soldered PCBs', 'Through-hole PC817 optocouplers + 4 relays + TO-220 MOSFETs + ATO fuses (zero shared GND)'],
      ['Storage & Swaps', 'IKEA GRILLSKÄR (125 L) w/ twin 28 L HDPE bund trays & < 2-min drip-free QDs']
    ],
    dfmNotes: [
      'Conflict Priority: (1) Fail-closed safety & potable mains isolation → (2) Zero-mess reliability & 5-minute field serviceability → (3) Strong-acid chemical durability → (4) Off-the-shelf modularity & hand-repairability → (5) Compactness & cost.',
      'Potable mains upstream 24V NC auto-return valve sits strictly UPSTREAM of the open ≥ 60 mm air-gap tundish (elevated above both the 2,150 mm 10,000 L tank top and mixing column top cap), guaranteeing continuous downhill gravity fill with zero backflow path and zero annual RPZD fees.',
      '2.70 m purchased SS316 strut (2× 1,350 mm) spans Y = 1,030..2,380 mm with 6 mid-brick M10 anchors per vertical and zero cabinet relocation.'
    ],
    alternatives: [
      {
        name: 'Split Twin-ELDON Wet/Dry Station + Elevated Air-Gap Break + Bunded GRILLSKÄR (Baseline)',
        selected: true,
        costDelta: 'Baseline (Reliability-first)',
        scores: { cost: 8, reliability: 10, serviceability: 10, compactness: 9, durability: 9 },
        pros: ['Zero potable backflow path (AS/NZS 3500.1 physical air gap, zero annual RPZD fees)', 'Strict wet/dry isolation + Home Assistant / Tapo P110 hard AC cutoff + ESP32 local watchdogs', 'Cleanly shares the Ø90 floor conduit (15 mm gravity hydro + 25 mm 800 L tactical) on a 1,090 mm pier'],
        cons: ['Requires inter-cabinet 22-core pump + 23-core sensor umbilicals', 'Elevated air-gap tundish sits above mixing column top (~3.2 m wall height)'],
        verdict: 'Locked baseline — satisfies all 16 goals with maximum fail-closed safety and 5-minute serviceability.'
      },
      {
        name: 'Continuous Pressurized 4 mm Mains Feed w/ Testable RPZD Backflow Valve',
        selected: false,
        costDelta: '+$480 AUD + $180/yr test fee',
        scores: { cost: 4, reliability: 8, serviceability: 6, compactness: 9, durability: 8 },
        pros: ['Compact inline wall fitting without rising above the 2,150 mm tank height'],
        cons: ['AS/NZS 3500.1 High-Hazard chemical connection requires mandatory licensed annual RPZD testing & registration forever', 'Mechanical check seats can weep under mineral scale'],
        verdict: 'Rejected — physical ≥ 60 mm elevated open air-gap tundish gives superior permanent protection with zero recurring inspection fees.'
      },
      {
        name: 'Single Monolithic 1000×600×300 mm Floor-Standing Control Cabinet',
        selected: false,
        costDelta: '+$420 AUD',
        scores: { cost: 6, reliability: 6, serviceability: 7, compactness: 5, durability: 8 },
        pros: ['Single enclosure simplifies internal wiring without external umbilicals'],
        cons: ['Single acid/pH tubing burst mists 24V/15V power boards', 'Blocks the 125 L GRILLSKÄR storage zone on the narrow 1,090 mm pier'],
        verdict: 'Rejected — violates strict wet/dry fault separation and already-purchased twin ELDON hardware.'
      },
      {
        name: 'Commercial Turnkey PLC + Industrial Venturi/Dosatron Skid',
        selected: false,
        costDelta: '+$6,800 AUD',
        scores: { cost: 2, reliability: 10, serviceability: 7, compactness: 6, durability: 10 },
        pros: ['Off-the-shelf industrial hardware with high continuous flow capacity'],
        cons: ['Proprietary sealed internals hurt hand-repairability; Venturi injectors drift with rainwater gravity head variations'],
        verdict: 'Rejected — volumetric DN25 metering wells + modular off-the-shelf hardware deliver tighter batch accuracy and easier DIY servicing.'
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
    subtitle: 'Flagship core-cad.html rig: 20× Kamoer 24V pumps (acid-safe Norprene/PP on pH), 10× double-collar DN25 PVC wells, EPT flow sensors & Rail 3 terminals',
    domain: 'Wet Cabinet',
    category: 'Enclosure',
    renderFile: 'l3_01.webp',
    renderSource: 'Studio AI Master',
    dxfKey: null,
    qty: '1 station (28 core sub-parts)',
    dims: '400 W × 500 H × 210 D mm',
    material: 'RAL 1021 Steel · 5005-H34 Al · 304 SS · DN25 PVC · Silicone / Norprene · PP/PVDF',
    datum: 'Wall Y = 1,120..1,620 mm (Local Y = 0..500 mm)',
    unitCostAud: '~$640 AUD (incl. acid-safe pH kit)',
    useCase: 'Houses the entire wet hydraulic metering engine inside the purchased lower IP66 steel shell. Each of the 10 hydroponic channels uses an IN pump (filling its DN25 PVC measuring well until the M10 float trips, verified by an inline EPT flow sensor) and an OUT pump (evacuating that metered charge to the external mixing column). Strong pH acid (phosphoric/nitric/sulfuric) and KOH channels (U9–U10) strictly upgrade to Norprene/Santoprene/Viton elastomers and PP/PVDF/HDPE/PVC wetted parts—zero exposed brass or acid-vulnerable POM/acetal.',
    specs: [
      ['Enclosure', 'Purchased ELDON MAS0504021R1021 IP66 (500×400×210 mm, RAL 1021)'],
      ['Deck Architecture', 'Modular off-the-shelf brackets + optional flat laser-cut/3D-printed decks for 5-min swaps'],
      ['Actuation', '20× Kamoer NKP-DA-S10B 24V peristaltic pumps (Norprene/Viton tubes on U9–U10 pH)'],
      ['Strong pH Wetted Spec', 'U9–U10: Norprene/Santoprene/Viton tubing + PP/PVDF/PVC barbs & tees (zero brass/POM)'],
      ['Volumetric Verification', '10× hollow DN25 PVC wells + PP/PVDF M10 reed floats + M6 1.0 mm/turn cal rods'],
      ['Flow Telemetry', '10× staggered EPT SZ barbed flow sensors (PP/PVDF bodies on pH, 14+ mm gap)'],
      ['Tubing Architecture', 'Up L / Down R staggered wall corridors, 0 clashes, +21.5 mm door clearance'],
      ['Electrical Interface', 'Top Rail 3 TS35 DIN + 90× WAGO lever clips + 3-sub-loom dry rear chase']
    ],
    dfmNotes: [
      'Lower Pump Plate (Y=112 mm) and Upper PVC Collar Stack (Y=262/314 mm) are mechanically decoupled so pump replacement takes < 5 minutes without disturbing calibrated wells.',
      'Never fit brass push-fittings or POM/acetal barbs on strong pH acid channels (U9–U10): mineral acids hydrolyse acetal and corrode brass—use strictly PP, PVDF, HDPE, or PVC wetted bodies.',
      'All 20 fluid lines enter/exit cleanly through the bottom 294×86 mm gland bulkhead plate, separating Left IN, Right OUT, and Center Dry umbilicals.'
    ],
    alternatives: [
      {
        name: 'Modular Off-the-Shelf Hardware + Optional Flat Service Decks Inside ELDON IP66 (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$640 AUD)',
        scores: { cost: 9, reliability: 10, serviceability: 10, compactness: 9, durability: 9 },
        pros: ['5-minute field servicing: snap-tab pump heads, WAGO levers, independently removable pump deck', 'Full strong-acid/KOH elastomer & PP/PVDF compatibility on U9–U10 pH channels', 'Custom laser-cut or 3D-printed parts used ONLY where they speed alignment & servicing'],
        cons: ['Requires 7× stainless L-brackets bolted directly to galvanized backplate', 'Tight 51 mm inter-deck wrench space requires onboard 90° mini ratchet for rear M3 nuts'],
        verdict: 'Fastest to service, stiffest mechanically, and chemically safe across both mineral salts and strong pH adjusters.'
      },
      {
        name: 'Legacy Folded PVC Downpipe Shelves on 3× TS35 DIN Rails',
        selected: false,
        costDelta: '-$65 AUD',
        scores: { cost: 9, reliability: 6, serviceability: 6, compactness: 7, durability: 6 },
        pros: ['Uses cheap hardware-store 100×50 mm PVC downpipe sections', 'Slides vertically along DIN rail slots'],
        cons: ['Hand-drilling 84 precision holes in thin PVC introduces cracking & misalignment', 'DIN-clip cantilever flexes when pushing tight hoses onto barbs'],
        verdict: 'Superseded — flat modular decks solve flex, tolerance stackup, and drilling labor.'
      },
      {
        name: '3D-Printed PETG / Glass-Filled PA12 Modular Internal Brackets & Clips',
        selected: false,
        costDelta: '-$20 AUD',
        scores: { cost: 8, reliability: 7, serviceability: 9, compactness: 8, durability: 6 },
        pros: ['Great for custom sensor mounts, tube combs, and clip-in strain reliefs that speed 5-min servicing', 'Zero external vendor lead time'],
        cons: ['320 mm primary deck span exceeds 250 mm printer beds; unreinforced PETG creeps in 50°C summer sun'],
        verdict: 'Ideal complement for secondary clips & brackets; keep primary load decks metal.'
      },
      {
        name: 'Clear Polycarbonate Wall Box (Fibox ARCA / Spelsberg)',
        selected: false,
        costDelta: '+$145 AUD',
        scores: { cost: 6, reliability: 8, serviceability: 8, compactness: 8, durability: 7 },
        pros: ['See water meniscuses and flow-sensor LEDs without opening the door', 'Zero rust potential'],
        cons: ['Admits sunlight accelerating algae growth inside wells and tubes; replaces already-purchased ELDON cabinet'],
        verdict: 'Rejected — purchased opaque yellow ELDON steel blocks UV sunlight and suppresses algae.'
      }
    ]
  },
  {
    id: 'L3-02',
    tier: 3,
    parentId: 'L4-01',
    childrenIds: ['L2-05', 'L2-06'],
    title: 'Dry Electricals, Control & Pneumatics Station (Upper ELDON + Pod)',
    subtitle: 'Hand-soldered through-hole PC817 + relay PCBs, Home Assistant + Tapo P110 AC cutoff, ESP32 local-timer DN50 pod, 15V PSU & air pump',
    domain: 'Dry Cabinet',
    category: 'Power & Control',
    renderFile: 'l3_02.webp',
    renderSource: 'Studio AI Master',
    dxfKey: null,
    qty: '1 station (22 BOM items)',
    dims: '465 W × 500 H × 210 D mm (incl. Pod)',
    material: 'RAL 1021 Steel · FR-4 THT PCB · PC817 · DN50 UV PVC · SS304',
    datum: 'Wall Y = 1,770..2,270 mm · Pod X = -265 mm',
    unitCostAud: '~$440 AUD (incl. Tapo P110 + IP55 box)',
    useCase: 'Central brain, isolated power hub, and aeration engine with clean orchestration boundaries: Home Assistant manages dosing schedules, recipes, remote UI, and a Tapo P110 smart plug (hard fail-closed 240 V AC power cutoff before the 15 V PSU), while the ESP32 inside the external RF-transparent DN50 PVC pod owns fine millisecond/second local timers, local float/flow/column sensors, max-runtime safety watchdogs, and telemetry back to HA. All 4 custom PCBs use hand-soldered through-hole components (PC817 optocouplers, relays, screw terminals, ATO fuses) across an unbroken galvanic moat.',
    specs: [
      ['Orchestration Split', 'Home Assistant (schedules/recipes/UI + Tapo P110 AC cutoff) ↔ ESP32 (local fine timers & safety interlocks)'],
      ['Primary Power Entry', 'Tapo P110 (IP55 box) → Surface Dock Gen 1 PSU (Model 1749, 15V 6A / 90W ELV)'],
      ['Secondary Rails', '24V DC (150W boost, 90% eff.) · 12V DC (XL4015 buck) · Iso 5V (6W)'],
      ['Controller MCU', 'ESP32-WROOM-32 inside external Ø60×185 mm DN50 PVC RF Pod'],
      ['Hand-Soldered Isolation', '24× DIP-4 PC817 through-hole optos + milled PCB moat + isolated 5V DC-DC'],
      ['Load Switching', '20× TO-220 MOSFETs + 4× relays (15 mm hydro dump, 800 L tactical, upstream mains air-gap NC valve, air pump)'],
      ['Pneumatics', 'Vibration-isolated diaphragm air pump + M20 breather + high check loop'],
      ['Cable Separation', '2× 336×25×30 mm slotted PVC ducts + 7× IP66 bottom/side glands']
    ],
    dfmNotes: [
      'Hand-solderable through-hole design (DIP-4 PC817, DIP-28 MCP23017 sockets, TO-220 MOSFETs, 5.08 mm screw terminals, ATO fuse blades) means any failed channel is diagnosed and repaired in minutes with a standard soldering iron.',
      'Tapo P110 provides an independent Home Assistant fail-closed 240 V AC master cutoff: if ESP32 watchdogs ever report stuck relays or unexpected current draw, HA cuts AC power cleanly so NC valves spring shut and pumps stop.',
      'External DN50 PVC pod sits at X = -265 mm, preserving +125 mm clearance outside the 135° door arc while giving unattenuated Wi-Fi.'
    ],
    alternatives: [
      {
        name: 'Steel IP66 Dry Box + External DN50 ESP32 Pod + Hand-Soldered PC817 PCBs + Tapo P110 (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$440 AUD)',
        scores: { cost: 9, reliability: 10, serviceability: 10, compactness: 8, durability: 9 },
        pros: ['Clean HA ↔ ESP32 split gives rock-solid local safety timers even if Wi-Fi drops', 'Tapo P110 adds true hard-kill AC safety + live watt telemetry before the 15 V brick', '100% hand-solderable through-hole PC817/relay PCBs repairable in 5 minutes at home'],
        cons: ['Requires custom through-hole board assembly and 4-board layout discipline', 'Internal air pump requires an M20 breather gland to prevent box vacuum'],
        verdict: 'Locked architecture — balances fail-closed safety, easy home repairability, and zero RF attenuation.'
      },
      {
        name: 'RF-Transparent GRP Fiberglass Enclosure (Internal ESP32, No Pod)',
        selected: false,
        costDelta: '+$110 AUD',
        scores: { cost: 7, reliability: 9, serviceability: 8, compactness: 9, durability: 9 },
        pros: ['Eliminates external DN50 pod and left-wall I2C gland penetration', 'Non-conductive shell'],
        cons: ['Replaces already-purchased RAL 1021 yellow ELDON cabinet', 'Galvanized steel backplate still partially reflects Wi-Fi'],
        verdict: 'Rejected — we already own both yellow ELDON enclosures.'
      },
      {
        name: 'Industrial COTS DIN-Rail PLC + 24V/5V MeanWell HDR + Finder Relay Rack',
        selected: false,
        costDelta: '+$580 AUD',
        scores: { cost: 4, reliability: 10, serviceability: 9, compactness: 6, durability: 10 },
        pros: ['Zero soldering; certified industrial surge/EMC ratings out of the box'],
        cons: ['24 DIN relays + 2 PSUs + PLC crowd 400×500 mm box', 'Lacks tight native Home Assistant / ESPHome local-timer integration'],
        verdict: 'Overkill for Home Assistant + ESP32 dosing automation.'
      },
      {
        name: 'Single Integrated 4-Layer SMT Motherboard (JLCPCB PCBA)',
        selected: false,
        costDelta: '+$90 AUD',
        scores: { cost: 7, reliability: 9, serviceability: 4, compactness: 10, durability: 8 },
        pros: ['Ultra-clean wire-free interior; factory-soldered SMT compactness'],
        cons: ['Fails Goal 14: fine-pitch SMD parts cannot be easily diagnosed or hand-repaired with a basic soldering iron', 'Single blown driver forces swapping the entire mainboard'],
        verdict: 'Rejected — through-hole PC817/relay modularity wins on hand-repairability and rapid fault isolation.'
      }
    ]
  },
  {
    id: 'L3-03',
    tier: 3,
    parentId: 'L4-01',
    childrenIds: ['L2-07', 'L2-08'],
    title: 'External Wall Pier, Bunded GRILLSKÄR, Mixing Column & Air-Gap Break',
    subtitle: 'Purchased 2.70 m SS316 Unistrut pier, bunded GRILLSKÄR bench, DN150 column w/ elevated ≥ 60 mm AS/NZS 3500.1 air-gap tundish & Ø90 floor conduit',
    domain: 'External Mount',
    category: 'Wall Structure',
    renderFile: 'l3_03.webp',
    renderSource: 'Studio AI Master',
    dxfKey: null,
    qty: '1 external station',
    dims: '1,090 W × 3,340 H × 680 D mm',
    material: '316 SS P1000T (2.70 m) · H3/H4 Pine · Galv Steel · HDPE · DN150 DWV PVC · Metric Poly',
    datum: 'Brick Face Z = -45.5 mm · Conduit Ø90 @ X = -560 · Tank H = 2,150 mm',
    unitCostAud: '~$590 AUD (incl. air-gap tundish & bund trays)',
    useCase: 'Anchors the dosing plant rigidly to the 1,090 mm brick pier using the exact purchased 2.70 m SS316 strut (2× 1,350 mm), shelters 125 L of concentrates inside the IKEA GRILLSKÄR with twin HDPE spill bund trays and < 2-min drip-free QDs, and pairs the DN150 mixing column with BOTH a High-Hazard AS/NZS 3500.1 elevated ≥ 60 mm open stainless air-gap mains break (rising above the 2,150 mm 10,000 L tank top → 25 mm downhill gravity poly feed) AND a shared Ø90 concrete floor conduit carrying 15 mm gravity discharge to the 1,000 L hydroponic reservoir alongside the 25 mm rainwater line to the 800 L tactical tank.',
    specs: [
      ['Pier Envelope', '1,090 mm clear brick pier (X = -560 floor conduit/window to +530 tank)'],
      ['Purchased Strut Budget', '2.70 m exact SS316 41×41 mm strut (2× 1,350 mm @ ±320, Y=1,030..2,380)'],
      ['Floor Conduit (Ø90 @ -560)', 'Left: 15 mm gravity poly → 1,000 L hydro · Right: 25 mm poly → 800 L tactical tank'],
      ['Potable Mains Air-Gap', 'Upstream Iso + Dual Check + PRV + 24V NC Valve → ≥ 60 mm open SS tundish (Y > 2,150 mm) → 25 mm gravity poly'],
      ['Floor Storage Cabinet', 'IKEA GRILLSKÄR 860×610×920 mm + twin 28 L HDPE bund trays + SS tube collar'],
      ['Vessel Inventory', '5× 20 L HDPE buckets (side-shoulder 90° QDs) + 5× 5 L drums (PP/PVDF on pH)'],
      ['Mixing Column', 'DN150 DWV PVC + UV black sleeve w/ sight slit + 25×15 bottom gravity outlet'],
      ['Column Axial Support', 'Welded SS316 thrust bracket carrying ~35 kg wet load + 55 mm rear pipe chase']
    ],
    dfmNotes: [
      'Purchased 2.70 m strut (2× 1,350 mm) spans Y = 1,030..2,380 mm (+79 mm below Rail 1, +99 mm above Rail 4), keeping all 6 mid-brick M10 anchors per vertical with zero cabinet shift.',
      'Potable mains riser clears BOTH the 2,150 mm 10,000 L tank rim AND the mixing column top cap (tundish rim = max(2,360, colTopY + 135)), so the downstream 25 mm poly line flows strictly downhill by gravity.',
      'Mixing column discharges via a 25×15 mm reducer into the 15 mm metric poly gravity riser inside the Ø90 concrete floor conduit, paired cleanly beside the 25 mm rainwater line to the 800 L tactical tank.'
    ],
    alternatives: [
      {
        name: '2.70 m SS316 Strut + Bunded GRILLSKÄR + DN150 Column + Elevated 25 mm Air-Gap Break (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$590 AUD)',
        scores: { cost: 9, reliability: 10, serviceability: 10, compactness: 9, durability: 9 },
        pros: ['Uses exact already-purchased 2.70 m 316SS strut with zero waste', 'AS/NZS 3500.1 High-Hazard physical air gap eliminates annual RPZD testing forever', 'Twin HDPE bund trays + upturned SS worktop collar deliver zero-mess < 2-min swaps'],
        cons: ['H3/H4 pine rails need occasional exterior sealing over 10+ years', 'Overhead 25 mm air-gap tundish sits above mixing column height'],
        verdict: 'Locked site solution — zero backflow risk, zero mess, exact fit to pier and floor conduit.'
      },
      {
        name: '100% Welded 316 Stainless Frame + Bunded Polypropylene Chemical Cabinet',
        selected: false,
        costDelta: '+$950 AUD',
        scores: { cost: 3, reliability: 10, serviceability: 9, compactness: 8, durability: 10 },
        pros: ['Zero timber rot and integrated 50 L secondary spill sump'],
        cons: ['Polypropylene bunded cabinets rarely fit the 860 mm pier slot; replaces already-purchased GRILLSKÄR'],
        verdict: 'Unnecessary once twin 28 L HDPE bund trays line the GRILLSKÄR shelves.'
      },
      {
        name: 'Overhead 41×41 mm Cantilever Boom w/ Chain-Suspended Hanging Barrels (Legacy)',
        selected: false,
        costDelta: '+$260 AUD',
        scores: { cost: 6, reliability: 6, serviceability: 4, compactness: 7, durability: 8 },
        pros: ['Keeps concrete floor open underneath'],
        cons: ['125 kg suspended mass creates severe pull-out leverage on clay brick; hazardous acid refilling overhead'],
        verdict: 'Rejected — floor-supported GRILLSKÄR with bund trays is vastly safer and faster to swap.'
      },
      {
        name: 'Freestanding Galvanized Pallet Racking Stand (Zero Brick Drilling)',
        selected: false,
        costDelta: '-$40 AUD',
        scores: { cost: 8, reliability: 7, serviceability: 8, compactness: 5, durability: 7 },
        pros: ['Zero permanent holes drilled into brickwork'],
        cons: ['Deep frame legs intrude into narrow walkway beside rainwater tank and crowd the Ø90 floor conduit'],
        verdict: 'Only for rental properties prohibiting brick anchors.'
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
    title: 'Wet-Zone Fluid Routing, Acid-Safe Bulkhead, Flow Sensing & Wiring',
    subtitle: '294×86 mm PP/PVDF gland bulkhead, Up-L/Down-R wall clips, silicone (U1–U8) + Norprene/Viton (U9–U10 pH), 10× EPT sensors & Rail 3 WAGO bank',
    domain: 'Wet Cabinet',
    category: 'Plumbing & Sensing',
    renderFile: 'l2_04.webp',
    renderSource: 'Studio AI Master',
    dxfKey: 'gland',
    qty: '1 complete harness & fluid loom',
    dims: '380 W × 460 H × 180 D mm envelope',
    material: 'Silicone (U1–U8) · Norprene/Viton (U9–U10 pH) · PP/PVDF · TS35 Steel · WAGO',
    datum: 'Bulkhead Y = 4 · Risers X = ±180 · Rail 3 Y = 446 mm',
    unitCostAud: '~$210 AUD (incl. acid-safe pH kit)',
    useCase: 'Solves the hardest packaging challenge of a 20-pump / 10-well cabinet: routing 20 independent fluid hoses (platinum silicone on U1–U8 mineral salts, plus chemical-grade Norprene/Santoprene/Viton + PP/PVDF fittings on U9–U10 strong pH acid & KOH—zero brass or POM) and 90 electrical conductors inside a 400×500×210 mm box with ZERO tube clashes, 14+ mm air clearance between every inline flow sensor, dry rear-chase separation for wires, and one-hand lever disconnect at Rail 3.',
    specs: [
      ['Fluid Routing Arch', 'Up L (IN) / Down R (OUT) along side walls X = ±180 mm (0 clashes)'],
      ['Tubing Spec', '~8.3 m 3×5 Silicone (U1–U8) + ~2.1 m Norprene/Santoprene/Viton (U9–U10 pH)'],
      ['Wetted Fittings', 'Virgin PP / PVDF barbs, elbows & joiners (zero brass/mild steel/POM on pH)'],
      ['Flow Telemetry', '10× EPT SZ sensors (PP/PVDF body on pH) staggered Y = 126 / 164 mm'],
      ['Bulkhead Penetration', '20× PP/PVDF hex double-barbs (Viton/EPDM seals) + 3× dry cable grommets'],
      ['Wiring Termination', 'Rail 3 TS35 DIN (Y=446) · 50 rear sensor poles + 40 front pump poles']
    ],
    dfmNotes: [
      'Maintain strict 12.6 mm hose clip Z-pitch across Z = 48..161 mm; alternating EPT sensor heights (126 / 164 mm) creates a 25.2 mm diagonal pitch (14+ mm air gap).',
      'Fit external non-wetted stainless anti-kink coil spring guards over all 20 dual-barb tee exit arcs and strictly use PP/PVDF + Norprene/Viton on strong pH acid/KOH channels U9–U10.'
    ],
    alternatives: [
      {
        name: 'Up-L / Down-R Wall-Clipped Hybrid Corridors (Silicone + Norprene/PP on pH) + Rear Wire Chase (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$210 AUD)',
        scores: { cost: 9, reliability: 10, serviceability: 10, compactness: 9, durability: 10 },
        pros: ['Zero tube-to-tube clashes verified by 10 mm spatial-hash clash checker', 'Survives concentrated phosphoric/nitric/sulfuric acid and KOH with zero POM cracking or brass corrosion', 'Keeps 90 electrical wires completely dry behind the galvanized backplate'],
        cons: ['Slightly longer tube length (~1.2 m more) than direct Thru-Plate drops', 'Uses ~40 barbed 90° PP/PVDF elbows across the staggered risers'],
        verdict: 'Cleanest visual order, zero clashes, and full acid/alkali chemical durability.'
      },
      {
        name: 'Direct Thru-Plate Vertical Runs (4th Mode in core-cad.html)',
        selected: false,
        costDelta: '-$28 AUD',
        scores: { cost: 9, reliability: 6, serviceability: 4, compactness: 8, durability: 7 },
        pros: ['Shortest possible tubing paths and lowest Darcy-Weisbach pressure drop'],
        cons: ['Hoses drape straight across pump motor terminals and block rear deck visibility', 'No clean mounting corridor for the 10 EPT flow sensors'],
        verdict: 'Only suitable for simplified rigs without inline flow sensors.'
      },
      {
        name: 'CNC-Machined Diffusion-Bonded PTFE / PVDF Fluid Manifold Block',
        selected: false,
        costDelta: '+$680 AUD',
        scores: { cost: 3, reliability: 10, serviceability: 6, compactness: 10, durability: 10 },
        pros: ['Eliminates almost all loose internal tubing and barb fittings'],
        cons: ['High 5-axis CNC machining cost and impossible to reroute in the field'],
        verdict: 'Overkill for an accessible modular build.'
      },
      {
        name: 'Rear-Chase Tubing Routing Behind Backplate',
        selected: false,
        costDelta: '+$10 AUD',
        scores: { cost: 8, reliability: 5, serviceability: 3, compactness: 9, durability: 6 },
        pros: ['Hidden-hose front showcase look'],
        cons: ['Mixes pressurized fluid hoses directly into the dry electrical rear wire chase'],
        verdict: 'Rejected — violates wet/dry separation discipline.'
      }
    ]
  },
  {
    id: 'L2-05',
    tier: 2,
    parentId: 'L3-02',
    childrenIds: ['L1-11', 'L1-12'],
    title: 'Hand-Soldered Through-Hole Power, Logic & Driver PCB Suite',
    subtitle: '4-board custom THT FR-4 stack (PCB 1 Power, PCB 3 I2C Sensor Hub, PCB 2A/2B PC817 Opto Drivers + 4 Relays) + 10-dogbone relay controller',
    domain: 'Dry Cabinet',
    category: 'Power & Control',
    renderFile: 'l2_05.webp',
    renderSource: 'Studio AI Master',
    dxfKey: null,
    qty: '4+1 modular through-hole PCBs',
    dims: '336 W × 290 H × 45 D mm total zone',
    material: '1.6 mm FR-4 · DIP-4 PC817 · DIP-28 MCP23017 · TO-220 MOSFET · Relays · ATO Fuses',
    datum: 'Dry Backplate Z = 29 mm (12 mm M3 brass standoffs)',
    unitCostAud: '~$175 AUD',
    useCase: 'Designed specifically for hand-soldered through-hole assembly and rapid 5-minute bench repair with a basic soldering iron. Translates 3.3V/5V I2C commands from the external ESP32 pod into isolated 24V/12V switching for 20 peristaltic pumps plus 4 relays (15 mm hydro dump NC ball valve, 800 L tactical tank NC ball valve, upstream potable mains air-gap NC control valve, and diaphragm air pump), while conditioning 23 field sensors back to clean RC-debounced inputs across an unbroken galvanic moat.',
    specs: [
      ['PCB 1 (Power/Iso)', '156×115 mm · 15V→24V 150W boost + Iso 5V 6W + 4× ATO blade fuses'],
      ['PCB 3 (Sensor Hub)', '156×115 mm · GND_ISO · 2× socketed DIP-28 MCP23017 + RC debounce'],
      ['PCB 2A / 2B (Drivers)', '2× 160×125 mm · 24× hand-soldered DIP-4 PC817 optos · 20× TO-220 MOSFETs · 4× relays'],
      ['4 Dedicated Relays', '15 mm Hydro Dump NC · 800 L Tactical NC · Upstream Mains Air-Gap NC · Air Pump'],
      ['Isolation Moat', 'Zero copper or wire crossings between GND_ISO and GND_PWR'],
      ['Flyback Protection', 'Through-hole 1N4007 / 1N5822 diodes directly across every inductive load']
    ],
    dfmNotes: [
      'Using individual DIP-4 PC817 optocouplers (and DIP-28 sockets for MCP23017) lets you replace a single damaged channel in 2 minutes with zero hot-air SMD rework.',
      'Measure HK4100F relay coil resistance before soldering — series 5 mm dropper LEDs require ~720 Ω (0.2W sensitive H-coil, ~16.7 mA), NOT 400 Ω coils.'
    ],
    alternatives: [
      {
        name: 'Modular 4-Board Hand-Soldered Through-Hole Suite (PC817 + Relays + Screw Terminals + ATO) (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$175 AUD)',
        scores: { cost: 9, reliability: 10, serviceability: 10, compactness: 8, durability: 9 },
        pros: ['100% hand-solderable & repairable at home with a standard soldering iron (Goal 14)', 'Per-channel DIP-4 PC817 isolation + individual status LEDs make live fault tracing effortless', 'Fault isolation: swap one board without touching power or sensor hubs'],
        cons: ['Slightly larger footprint than ultra-dense SMD PCBA'],
        verdict: 'Locked baseline — maximum transparency, hand-repairability, and zero-brownout electrical ruggedness.'
      },
      {
        name: 'Off-the-Shelf 16-Ch Opto-Relay Modules (Generic Blue Boards)',
        selected: false,
        costDelta: '-$70 AUD',
        scores: { cost: 10, reliability: 5, serviceability: 7, compactness: 6, durability: 5 },
        pros: ['Ready-built for ~$15 per 16-channel board'],
        cons: ['Many cheap relay boards compromise galvanic isolation by sharing poorly routed ground pours', 'Mechanical relays wear faster than TO-220 MOSFETs on frequent dosing cycles'],
        verdict: 'Acceptable only for bench prototyping; custom through-hole PC817 moat wins permanently.'
      },
      {
        name: 'All-Surface-Mount (SMD) Factory-Assembled Single Motherboard',
        selected: false,
        costDelta: '+$110 AUD',
        scores: { cost: 6, reliability: 9, serviceability: 4, compactness: 10, durability: 9 },
        pros: ['Ultra-compact single board with factory pick-and-place assembly'],
        cons: ['Violates Goal 14: difficult to diagnose or repair with a standard iron; one blown trace takes down all 20 channels'],
        verdict: 'Rejected in favour of modular hand-soldered through-hole PCBs.'
      }
    ]
  },
  {
    id: 'L2-06',
    tier: 2,
    parentId: 'L3-02',
    childrenIds: ['L1-13', 'L1-14'],
    title: 'External ESP32 Local-Timer Pod, Tapo P110 → 15V PSU & Air Bay',
    subtitle: 'External Ø60×185 mm DN50 PVC ESP32 pod, Home Assistant + Tapo P110 hard AC cutoff feeding 15V 6A PSU & vibration-isolated air pump w/ anti-siphon loop',
    domain: 'Dry Cabinet',
    category: 'Power & Control',
    renderFile: 'l2_06.webp',
    renderSource: 'Studio AI Master',
    dxfKey: null,
    qty: '1 support triad + Tapo P110',
    dims: 'Pod Ø60×185 · Tapo IP55 Box · PSU 130×70×30 · Air Bay 150×108 mm',
    material: 'UV DN50 PVC · IP55 PC Box · PC/ABS · SS304 · EPDM · Silicone Airline',
    datum: 'Pod X = -265 · PSU Bay (-90, 80) · Air Bay (+88, 78)',
    unitCostAud: '~$140 AUD (incl. Tapo P110 + IP55 box)',
    useCase: 'Delivers three critical operational safeguards in one modular triad: (1) houses the ESP32 outside the steel Faraday box in a rainproof screw-cap DN50 PVC pod where it owns fine local dosing timers, sensor reading, and local max-runtime safety watchdogs even if Wi-Fi drops; (2) puts an already-purchased Tapo P110 smart plug (orchestrated by Home Assistant inside an IP55 box) strictly UPSTREAM of the 15 V Surface brick for hard fail-closed 240 V AC cutoff + live wattage monitoring while keeping only safe 15 V ELV entering the dry cabinet; (3) mounts the mixing-column air pump dry on EPDM feet with a filtered M20 breather and 545 mm high anti-siphon loop.',
    specs: [
      ['Home Assistant + Tapo P110', 'Orchestrates schedules, recipes, UI & hard 240V AC master power cutoff + power metering'],
      ['ESP32 DN50 RF Pod', 'Ø60×185 mm UV PVC @ X=-265 · owns fine local timers, local sensors & safety cutoffs'],
      ['Control Bus Link', 'Short 5-wire shielded I2C + 5V_ISO through left-wall M12 gland'],
      ['Primary ELV PSU', 'Surface Dock Gen 1 Model 1749 (15V DC @ 6A / 90W) + 5A–6A inline ATO fuse'],
      ['Air Pump Load', 'Compact 12V/24V diaphragm aerator (~6 W) on 4× EPDM feet + M20 breather'],
      ['Anti-Siphon Safety', 'Inline check valve + silicone loop rising above DN150 mixing column top']
    ],
    dfmNotes: [
      'Home Assistant switches the Tapo P110 ON before a scheduled dosing window and can immediately hard-kill 240 V AC if power draw or ESP32 watchdogs detect an anomaly—forcing all NC valves closed and pumps off.',
      'Never omit the M20 filtered breather gland: running an air pump inside a sealed IP66 enclosure pulls a vacuum and starves aeration flow.'
    ],
    alternatives: [
      {
        name: 'External DN50 ESP32 Pod + Tapo P110 → 15V ELV Brick + Internal Breathered Air Pump (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$140 AUD)',
        scores: { cost: 10, reliability: 10, serviceability: 10, compactness: 8, durability: 9 },
        pros: ['Clean HA ↔ ESP32 split + hardware Tapo P110 AC kill-switch with live energy monitoring', 'Zero 240V AC mains inside outdoor ELDON cabinets (100% ELV outdoors)', 'Unscrew DN50 cap to USB-flash ESP32 in 10 seconds without opening dry cabinet'],
        cons: ['90W PSU budget requires staggering motor startups (max ~10 pumps simultaneously)', 'External PVC pod adds 85 mm to left cabinet silhouette'],
        verdict: 'Locked baseline — satisfies Goal 8 fail-safety and Goal 13 HA/Tapo/ESP32 split cleanly.'
      },
      {
        name: 'Internal ESP32-WROOM-32UE w/ External SMA Antenna + 240V AC MeanWell Inside Cabinet',
        selected: false,
        costDelta: '+$85 AUD',
        scores: { cost: 7, reliability: 9, serviceability: 7, compactness: 10, durability: 9 },
        pros: ['Sleeker silhouette with zero side PVC pod; native 24V eliminates boost stage'],
        cons: ['Brings lethal 240V AC mains into the outdoor cabinet (requires licensed AU electrician under AS/NZS 3000)', 'Fragile U.FL coax pigtails'],
        verdict: 'Keeping 240V AC upstream at the Tapo P110 / indoor GPO and bringing only 15V ELV outdoors is vastly safer.'
      },
      {
        name: 'Wired PoE Ethernet Controller (Olimex ESP32-POE-ISO) + External Air Pump Box',
        selected: false,
        costDelta: '+$95 AUD',
        scores: { cost: 6, reliability: 10, serviceability: 8, compactness: 8, durability: 9 },
        pros: ['Immune to Wi-Fi dropouts; IEEE 802.3af galvanic isolation'],
        cons: ['Requires trenching outdoor UV Cat6 cable from router and adds a third enclosure'],
        verdict: 'Great upgrade only if Ethernet conduit already terminates at the brick pier.'
      }
    ]
  },
  {
    id: 'L2-07',
    tier: 2,
    parentId: 'L3-03',
    childrenIds: ['L1-15', 'L1-16'],
    title: 'Masonry Brick Pier, 2.70 m SS316 Unistrut & Pine Cross-Rail Frame',
    subtitle: 'Purchased 2.70 m SS316 P1000T strut (2× 1,350 mm at ±320 mm, Y=1,030..2,380) supporting four 1,040 mm H3/H4 pine rails & rain hood',
    domain: 'External Mount',
    category: 'Wall Structure',
    renderFile: 'l2_07.webp',
    renderSource: 'Studio AI Master',
    dxfKey: null,
    qty: '1 structural frame (2.70 m strut)',
    dims: '1,040 W × 1,350 H × 86 D mm',
    material: '316 SS 41×41×2.5 mm P1000T (2.70 m) · H3/H4 CCA-Free Pine · SS316 M10',
    datum: 'Brick Z = -45.5 · Strut Y = 1,030..2,380 · Timber Front Z = +40.5 mm',
    unitCostAud: '~$155 AUD (strut already purchased)',
    useCase: 'Creates a laser-plumb, ventilated structural plane across uneven mortar-jointed clay brickwork, distributing the ~45 kg load of both ELDON cabinets and the mixing column across 12 mid-brick M10 anchors (6 per vertical) while strictly matching the exact ALREADY-PURCHASED 2.70 m of marine 316 stainless Unistrut (cut cleanly in half into 2× 1,350 mm verticals spanning Y = 1,030..2,380 mm with zero cabinet relocation!).',
    specs: [
      ['Purchased Strut Channels', '2× 1,350 mm SS316 41×41 mm P1000T (2,700 mm exact, zero scrap)'],
      ['Vertical Span & Margins', 'Y = 1,030..2,380 mm (+79 mm below Rail 1, +99 mm above Rail 4)'],
      ['Horizontal Pitch', '±320 mm centers (640 mm span, 219.5 mm clear of window/conduit edge)'],
      ['Cross-Rails', '4× 1,040×70×45 mm H3/H4 pine @ Y = 1144, 1596, 1794, 2246 mm'],
      ['Wall Standoff', '86 mm total projection (41 mm strut + 45 mm pine) for rear ventilation'],
      ['Masonry Anchors', '12× M10×75 mm 316SS anchors (6 per vertical, all mid-brick with ≥ 55 mm rail clearance)']
    ],
    dfmNotes: [
      'Cutting the purchased 2.70 m length strictly in half (2× 1,350 mm) spanning Y = 1,030..2,380 mm requires ZERO relocation of either ELDON cabinet or any of the 4 horizontal timber rails.',
      'All 6 masonry anchor positions per vertical land cleanly in solid terracotta brick centers while clearing the four M10 rail zebra nuts by ≥ 55 mm.'
    ],
    alternatives: [
      {
        name: '2× 1,350 mm Purchased SS316 Vertical Strut (2.70 m) + 4× H3/H4 Pine Cross-Rails (Baseline)',
        selected: true,
        costDelta: 'Baseline (2.70 m Strut Owned)',
        scores: { cost: 10, reliability: 10, serviceability: 9, compactness: 9, durability: 9 },
        pros: ['Uses 100% of the exact already-purchased 2.70 m 316SS strut with zero waste and zero cabinet move', 'Retains full 6 mid-brick M10 anchor grip per vertical', 'Timber cross-rails allow effortless stainless mounting of extra clips, hoods, and pipe clamps'],
        cons: ['Exposed timber end-grain should be sealed with exterior oil/sealer'],
        verdict: 'Locked baseline — fits the exact purchased 2.70 m strut with full structural margin.'
      },
      {
        name: '100% SS316 Unistrut Grid (2× Verticals + 4× Horizontals = ~7.0 m Strut)',
        selected: false,
        costDelta: '+$240 AUD',
        scores: { cost: 4, reliability: 10, serviceability: 10, compactness: 9, durability: 10 },
        pros: ['Zero organic timber; 30+ year all-stainless life'],
        cons: ['Requires buying 4.3 m of additional 316SS strut + 8× expensive 4-hole stainless strut joiners'],
        verdict: 'Optional future upgrade; H3/H4 pine rails already provide a clean thermal break off hot brickwork.'
      },
      {
        name: '40×40 mm Anodized Extruded Aluminium T-Slot Frame (80/20 Profile)',
        selected: false,
        costDelta: '+$140 AUD',
        scores: { cost: 6, reliability: 8, serviceability: 9, compactness: 9, durability: 8 },
        pros: ['Clean anodized finish; lightweight'],
        cons: ['Alkaline wet mortar corrodes bare aluminium without EPDM isolation pads; replaces owned 316SS strut'],
        verdict: 'Rejected — 316SS strut already purchased and superior on alkaline brick.'
      },
      {
        name: 'Direct Brick-Bolting of Enclosures Without Sub-Frame',
        selected: false,
        costDelta: '-$125 AUD',
        scores: { cost: 10, reliability: 6, serviceability: 4, compactness: 10, durability: 6 },
        pros: ['Flush profile against brick wall'],
        cons: ['Requires 16+ precision brick holes — mortar hits misalign lugs permanently and removes the rear 25 mm pipe chase'],
        verdict: 'Rejected — poor flexibility and high brick-edge cracking risk.'
      }
    ]
  },
  {
    id: 'L2-08',
    tier: 2,
    parentId: 'L3-03',
    childrenIds: ['L1-17', 'L1-18'],
    title: 'Bunded GRILLSKÄR Bench, DN150 Mixing Column, Air-Gap Break & Ø90 Conduit',
    subtitle: 'IKEA GRILLSKÄR w/ twin 28 L HDPE bund trays & < 2-min QDs, DN150 column w/ elevated ≥ 60 mm AS/NZS 3500.1 air-gap tundish & 15 mm / 25 mm floor conduit',
    domain: 'External Mount',
    category: 'Storage & Mixing',
    renderFile: 'l2_08.webp',
    renderSource: 'Studio AI Master',
    dxfKey: null,
    qty: '1 storage, mixing & mains-break bay',
    dims: '1,140 W × 3,340 H × 665 D mm combined',
    material: 'Powder-Coated Steel · 304SS · HDPE Bunds · DN150 DWV PVC · Metric Poly (15/25 mm)',
    datum: 'Bench X = -360..+500 · Column X = -476 · Conduit Ø90 @ X = -560 · Tank H = 2,150 mm',
    unitCostAud: '~$435 AUD (incl. air-gap assembly & bund trays)',
    useCase: 'Integrates bulk concentrate storage, batch homogenization, High-Hazard potable mains protection, and gravity floor-conduit discharge into one cohesive outdoor station. Inside the IKEA GRILLSKÄR, 125 L of stock vessels sit inside twin 62 mm HDPE secondary spill bund trays (28 L gross ea.) with < 2-minute drip-free QDs (PP/PVDF on pH vessels) rising cleanly through an upturned stainless worktop tube collar. Beside it, the DN150 mixing column receives rainwater (primary) or potable mains backup via an elevated ≥ 60 mm open stainless physical air-gap tundish rising above the 2,150 mm 10,000 L tank top → 25 mm downhill gravity poly, then drains each finished batch purely by gravity via a 25×15 mm reducer down the 15 mm metric poly line inside the shared Ø90 concrete floor conduit to the 1,000 L hydroponic reservoir (right beside the 25 mm rainwater line feeding the 800 L tactical tank).',
    specs: [
      ['Bunded GRILLSKÄR', '860×610×920 mm + twin 62 mm HDPE bund trays (28 L ea.) + upturned SS worktop collar'],
      ['Vessel & QD Mix', '5× 20 L side-shoulder 90° QD buckets + 5× 5 L drums (PP/PVDF & Norprene on pH)'],
      ['AS/NZS 3500.1 Air-Gap', 'Upstream Iso + Dual Check + PRV + 24V NC Valve → ≥ 60 mm open SS Ø86 mm tundish (Y > 2,150 mm) → 25 mm gravity poly'],
      ['Mixing Column Body', 'DN150 DWV PVC + matte black UV sleeve w/ sight slit + 3× capacitive pucks + 35 kg thrust bracket'],
      ['Floor Conduit Left', '15 mm metric poly gravity discharge (25×15 reducer below NC valve) → 1,000 L hydro reservoir'],
      ['Floor Conduit Right', '25 mm metric poly (10,000 L rainwater tank → NC ball valve) → 800 L tactical tank']
    ],
    dfmNotes: [
      'Air-gap tundish rim elevation (`Math.max(2360, colTopY + 135)`) stays strictly above BOTH the 2,150 mm 10,000 L tank top AND the mixing column top cap, so the downstream 25 mm poly line flows strictly downhill by gravity with zero pressurized backflow path.',
      'Placing the 24V NC auto-return mains control valve strictly UPSTREAM of the air gap guarantees that power loss or HA/Tapo cutoff shuts off town water before the spout — never pressuring the tundish.'
    ],
    alternatives: [
      {
        name: 'Bunded GRILLSKÄR + DN150 Column + Elevated ≥ 60 mm Physical Air-Gap Tundish + 15/25 mm Conduit (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$435 AUD)',
        scores: { cost: 9, reliability: 10, serviceability: 10, compactness: 9, durability: 9 },
        pros: ['AS/NZS 3500.1 High-Hazard physical air gap eliminates annual RPZD testing fees forever', 'Pure gravity 15 mm batch discharge & flush into 1,000 L reservoir with zero discharge pump', 'Twin 28 L HDPE bund trays + side-shoulder dry-break QDs enable zero-mess < 2-min swaps'],
        cons: ['Overhead air-gap tundish adds vertical pipework above the mixing column'],
        verdict: 'Locked baseline — cleanest, safest hydraulic separation and chemical housekeeping possible on this pier.'
      },
      {
        name: 'Testable RPZD Backflow Preventer Directly on Pressurized Mains Feed',
        selected: false,
        costDelta: '+$480 AUD + $180/yr test fee',
        scores: { cost: 4, reliability: 8, serviceability: 6, compactness: 9, durability: 8 },
        pros: ['Stays compact at wall tap elevation (Y = 2,440 mm) without overhead tundish funnel'],
        cons: ['AS/NZS 3500.1 mandates annual licensed plumber testing & council registration for High-Hazard chemical systems', 'Mechanical relief valves can foul and weep continuously'],
        verdict: 'Rejected — elevated open air-gap tundish gives absolute physical backflow immunity with zero annual fees.'
      },
      {
        name: 'Rotomolded Conical-Bottom 60 L PE Mixing Tank w/ Mechanical Impeller',
        selected: false,
        costDelta: '+$340 AUD',
        scores: { cost: 5, reliability: 9, serviceability: 7, compactness: 4, durability: 10 },
        pros: ['Conical apex drainage; mixes thick slurries rapidly'],
        cons: ['450–500 mm diameter physically collides with the window jamb & Ø90 floor conduit on the 1,090 mm pier'],
        verdict: 'Physically incompatible with the tight pier footprint.'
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
    title: '10× DN25 PVC Wells, Reducers & 32° Clocked PP/PVDF Dual-Barb Tees',
    subtitle: 'Hollow PN18 Ø33.5 mm metering columns solvent-welded into 25×15 reducers, G1/2" BSP adaptors & 32° PP/PVDF tees (zero brass/POM on pH)',
    domain: 'Wet Cabinet',
    category: 'PVC Stack',
    renderFile: 'l1_06.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '10 fluid well columns',
    dims: 'Each: Ø33.5 × 162 H mm · Tee span 49 mm @ 32°',
    material: 'PN18 White/Grey Pressure PVC · PTFE Tape · Virgin PP / PVDF (Zero Brass/POM)',
    datum: 'Staggered 4-4-2 · Tee Y = 210 mm · Pipe Y = 256..361 mm',
    unitCostAud: '~$46 AUD',
    useCase: 'Provides 10 chemically inert, open-to-atmosphere volumetric batch cylinders with a single bottom-entry PP/PVDF dual-barb tee per well—so the IN pump fills from the bottom (zero splashing or air bubbles!) and the OUT pump evacuates cleanly from the lowest point. Using strictly PVC + PTFE + PP/PVDF guarantees long-term immunity against both hydroponic mineral salts and concentrated pH Down acids / KOH.',
    specs: [
      ['Pipe Spec', 'DN25 PN18 Pressure PVC (Ø33.5 OD / Ø27.0 ID × 105 mm)'],
      ['Atmospheric Vent', 'Ø3.5 mm drilled breather port 12 mm below top rim prevents airlock'],
      ['Bottom Transition', '25×15 mm solvent reducer → 15 mm spigot × G1/2" female BSP hex adaptor'],
      ['Acid-Safe Tees', '4-G1/2-4 virgin PP/PVDF dual-barb tee clocked 32° (zero brass/POM)']
    ],
    dfmNotes: ['Clocking every dual-barb tee precisely to 32° with PTFE tape clears neighboring tees in the 4-4-2 stagger and aligns barbs straight toward the left/right hose corridors.'],
    alternatives: [
      {
        name: 'DN25 Pressure PVC + 25×15 Reducer + G1/2" Adaptor + 32° PP/PVDF Tee (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$46 AUD for 10)',
        scores: { cost: 10, reliability: 10, serviceability: 9, compactness: 8, durability: 10 },
        pros: ['100% accessible off-the-shelf plumbing fittings immune to strong acids and KOH', 'Bottom fill eliminates reagent foaming; bottom drain leaves <0.5 mL dead volume'],
        cons: ['3-piece bottom stack consumes ~55 mm of vertical height'],
        verdict: 'Locked baseline — cheap, acid-proof, and serviceable with zero custom machining.'
      },
      {
        name: 'Custom Machined PVDF Bottom Bung w/ Dual Press-Fit 4 mm Barbs',
        selected: false,
        costDelta: '+$210 AUD',
        scores: { cost: 3, reliability: 9, serviceability: 8, compactness: 10, durability: 10 },
        pros: ['Reclaims 35 mm of vertical space between pump motors and wells'],
        cons: ['Requires lathe machining 10 custom bungs + Viton O-ring grooves'],
        verdict: 'Unnecessary — off-the-shelf PVC + PP/PVDF tees already leave 51 mm inter-deck clearance.'
      }
    ]
  },
  {
    id: 'L1-07',
    tier: 1,
    parentId: 'L2-03',
    childrenIds: ['L0-14', 'L0-15', 'L0-16'],
    title: '10× Vertical M10 Float Switch & Tool-Free M6 Calibration Assemblies',
    subtitle: 'Polypropylene reed floats suspended on U-slotted plates riding M6×125 mm stainless rods with brass knurled thumb nuts (external/dry)',
    domain: 'Wet Cabinet',
    category: 'PVC Stack',
    renderFile: 'l1_07.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: 'uplate',
    qty: '10 calibration stacks',
    dims: 'Each: 45 W × 25 D × 135 H mm',
    material: 'Polypropylene (Wetted) · 4.5 mm PVC/Al U-Plate · External 304SS M6 & Brass',
    datum: 'Rod Offset +21 mm X · Cal Range -15..+25 mm (1.0 mm/turn)',
    unitCostAud: '~$35 AUD',
    useCase: 'Turns each cheap $2 PP M10 reed float switch into a micrometer-adjustable volumetric set-point sensor: loosen the top stainless wing nut, spin the lower external brass knurled thumb nut (1 full revolution = 1.00 mm = 0.57 mL dose delta), and lock the wing nut—completely tool-free. Only chemically inert PP touches the liquid inside the well; metal calibration hardware sits dry outside.',
    specs: [
      ['Adjustment Pitch', 'M6×1.0 mm ISO metric thread → 0.573 mL per revolution in DN25'],
      ['U-Plate Drop-In Slot', 'Fixed-CW R5.25 mm open U-slot lets floats detach without cutting wires'],
      ['Travel Range', '40 mm vertical calibration stroke (~23 mL tunable dose window)'],
      ['Electrical Output', 'Passive SPST magnetic reed contact (wired to PCB 3 RC-debounced inputs)']
    ],
    dfmNotes: ['Ensure the U-plate DXF uses the fixed negative-bulge CW arc (`float_u_plate_45x25.dxf`) verified in commit 5d5b3ed if laser-cutting.'],
    alternatives: [
      {
        name: 'M10 PP Reed Float + U-Slotted Plate + External M6 Knurled / Wing-Nut Stack (Baseline)',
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
        costDelta: '+$145 AUD',
        scores: { cost: 5, reliability: 6, serviceability: 7, compactness: 9, durability: 5 },
        pros: ['Software-adjustable dose volumes to 1 mm remotely from Home Assistant', 'Zero wetted sensor parts inside chemical well'],
        cons: ['Clear water surface refracts 940 nm IR laser unevenly; condensation fogs optical lens inside wet box'],
        verdict: 'Unreliable on clear/condensing nutrient liquids; mechanical buoyant floats never care about liquid clarity.'
      }
    ]
  },
  {
    id: 'L1-08',
    tier: 1,
    parentId: 'L2-04',
    childrenIds: ['L0-17', 'L0-18'],
    title: 'Bottom Gland Bulkhead Plate & 20× PP/PVDF Penetration Array',
    subtitle: '294×86×4.5 mm bulkhead plate sealing 10 Left-IN + 10 Right-OUT PP/PVDF hex barbed pass-throughs (zero POM/brass), splash dam & 3 dry grommets',
    domain: 'Wet Cabinet',
    category: 'Plumbing & Sensing',
    renderFile: 'l1_08.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: 'gland',
    qty: '1 plate + 20 PP/PVDF barbs + 3 grommets',
    dims: '294 W × 86 D × 24 H mm',
    material: '4.5 mm Rigid PVC/Al · Virgin PP/PVDF Hex Barbs · Viton/EPDM O-Rings',
    datum: 'Cabinet Floor Y = 4.0 mm · Z = 63..149 mm (Center Z = 106)',
    unitCostAud: '~$56 AUD',
    useCase: 'Consolidates all 23 enclosure floor penetrations into a single removable gasketed bulkhead plate bolted over the ELDON bottom cutout—providing mechanical strain relief for external bucket lines while enforcing acid/alkali-proof PP/PVDF barbs and Viton/EPDM seals across strong pH channels.',
    specs: [
      ['Fluid Port Matrix', 'Left IN: X = -132..-44 mm (5×2) · Right OUT: X = +44..+132 mm (5×2)'],
      ['Wetted Material', 'Virgin PP / PVDF double-barbs + Viton/EPDM O-rings (zero POM/brass on pH)'],
      ['Dry Umbilical Zone', 'Center 3× Ø13 mm grommets at X = -14, 0, +14 mm, Z = 74 mm'],
      ['Splash Separation', 'Raised 52×16×4 mm wet/dry divider dam shielding dry center grommets']
    ],
    dfmNotes: ['Seal the perimeter between the 294×86 mm bulkhead plate and the ELDON bottom steel cutout with a closed-cell EPDM strip gasket and M4 stainless screws.'],
    alternatives: [
      {
        name: 'Removable 294×86 mm Bulkhead Plate + 20× PP/PVDF Barbs & 3× Grommets (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$56 AUD)',
        scores: { cost: 9, reliability: 10, serviceability: 9, compactness: 9, durability: 10 },
        pros: ['Zero drilling of 23 individual holes in hard cabinet steel — uses ELDON factory gland opening', 'Complete mechanical strain isolation & acid-proof PP/PVDF penetrations'],
        cons: ['20 double-barbed joints add minor hydraulic head loss vs continuous pass-through tubing'],
        verdict: 'Essential for clean cabinet detachability, acid safety, and factory-grade IP66 strain relief.'
      },
      {
        name: 'Icotek / Roxtec Split-Frame Multi-Tube Entry Gland (Continuous Uncut Hoses)',
        selected: false,
        costDelta: '+$115 AUD',
        scores: { cost: 5, reliability: 9, serviceability: 7, compactness: 9, durability: 10 },
        pros: ['Zero extra barb connections (fewer leak points)', 'Rated IP66 with genuine split-grommet clamping'],
        cons: ['Removing cabinet requires pulling all 20 hoses out of buckets'],
        verdict: 'Bulkhead barbs win for 5-minute cabinet disconnect.'
      }
    ]
  },
  {
    id: 'L1-09',
    tier: 1,
    parentId: 'L2-04',
    childrenIds: ['L0-19', 'L0-20', 'L0-21'],
    title: 'Staggered Wall Clips, 10× EPT Flow Sensors & Hybrid Acid-Safe Tubing',
    subtitle: 'Left-UP / Right-DOWN wall 5-slot hose combs, 10 staggered EPT flow sensors & hybrid silicone (U1–U8) + Norprene/Viton (U9–U10 pH) tubing',
    domain: 'Wet Cabinet',
    category: 'Plumbing & Sensing',
    renderFile: 'l1_09.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '8 clips + 10 sensors + ~10.4 m hybrid tubing',
    dims: 'Left/Right Side Corridors X = ±180 mm · Z = 48..161 mm',
    material: 'Soft Silicone · PP/PVDF Sensors · Silicone (U1–U8) · Norprene/Viton (U9–U10 pH)',
    datum: 'Clips Y = 90/180 · Sensors Y = 126/164 (12.6 mm Z-pitch)',
    unitCostAud: '~$110 AUD',
    useCase: 'Guides all 20 fluid lines neatly along both inner cabinet sidewalls without crossing in front of the pumps or PVC wells, while instrumenting every IN line with an EPT flow sensor and matching elastomers/polymers to real hydroponic chemistry (platinum silicone on U1–U8 mineral salts; Norprene/Santoprene/Viton + PP/PVDF on U9–U10 concentrated pH acid & KOH).',
    specs: [
      ['Hose Corridor Pitch', '12.6 mm Z-pitch across Z = 48..161 mm (14+ mm inter-sensor gap)'],
      ['U1–U8 Mineral Lines', '3×5 mm platinum-cured translucent silicone (~8.3 m)'],
      ['U9–U10 Strong pH Lines', '3×5 mm Norprene / Santoprene / Viton + PP/PVDF fittings & sensor bodies (zero brass/POM)'],
      ['Fittings & Guards', 'Virgin PP/PVDF 90° elbows, inline break joiners & 20× external SS anti-kink springs']
    ],
    dfmNotes: ['Color-coded collars on the 10 EPT sensors and dark/amber Norprene tubing on U9–U10 prevent accidental tubing mix-ups during future swaps.'],
    alternatives: [
      {
        name: 'Wall Silicone Combs + Staggered EPT Sensors + Hybrid Silicone/Norprene & PP/PVDF (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$110 AUD)',
        scores: { cost: 9, reliability: 10, serviceability: 10, compactness: 9, durability: 10 },
        pros: ['Soft silicone clips snap hoses in/out with one finger — zero zip-tie cutting', 'Complete strong-acid and KOH chemical resistance on U9–U10'],
        cons: ['Opaque Norprene on U9–U10 relies on EPT flow sensor LEDs rather than tube transparency'],
        verdict: 'Locked baseline — best maintainability, zero-clash density, and full acid durability.'
      },
      {
        name: 'Semi-Rigid 4×2.5 mm Polyurethane (PU) Tubing + Push-to-Connect Pneumatic Fittings',
        selected: false,
        costDelta: '+$55 AUD',
        scores: { cost: 7, reliability: 6, serviceability: 10, compactness: 9, durability: 5 },
        pros: ['1-second push-to-connect tube release; sharper architectural bends'],
        cons: ['PU degrades rapidly in concentrated mineral acids and nickel-brass PTC fittings fail Goal 6'],
        verdict: 'Suitable only for neutral mineral lines with all-PP/PVDF push-fittings, never on pH acid.'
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
    title: 'Hand-Soldered Power Conditioning & Galvanic Isolation Stage (PCB 1)',
    subtitle: '15V→24V 150W heatsinked boost converter, 6W isolated 15V→5V DC-DC, 4× ATO blade fuses & vertical GND_ISO/GND_PWR barrier',
    domain: 'Dry Cabinet',
    category: 'Power & Control',
    renderFile: 'l1_11.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '1 THT PCB + power terminals',
    dims: '156 W × 115 H × 36 D mm',
    material: 'FR-4 · Anodized Al Heatsink · Encapsulated DC-DC · Through-Hole ATO Fuses',
    datum: 'Dry Cabinet Upper-Right (cx = +90, cy = 412, Z = 29 mm)',
    unitCostAud: '~$55 AUD',
    useCase: 'Transforms the safe single 15V DC input bus (downstream of the Tapo P110 AC cutoff) into three independently fused, bulk-decoupled through-hole power domains (+24V pump rail, +12V valve/relay rail, and galvanically isolated +5V logic rail) so brushed-motor transients never propagate into the ESP32.',
    specs: [
      ['24V Boost Stage', 'Jaycar XC4609 / 150W heatsinked boost (15V → 24.0V, 2.5A continuous)'],
      ['Isolated 5V Stage', 'URB2405YMD-6WR3 6W isolated DC-DC (1,500 VDC barrier)'],
      ['Bulk Decoupling', 'Through-hole 1,000–2,200 µF low-ESR caps across 24V & 12V outputs'],
      ['Circuit Protection', '4× color-coded through-hole ATO blade fuses (15V main, 24V, 12V, 5V)']
    ],
    dfmNotes: ['Always dial boost/buck trimpots to exact 24.0V / 12.0V BEFORE connecting any pump or relay loads.'],
    alternatives: [
      {
        name: 'Hand-Soldered PCB 1 w/ XC4609 Boost + URB2405 Iso 5V + 4× ATO Fuses (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$55 AUD)',
        scores: { cost: 9, reliability: 9, serviceability: 10, compactness: 9, durability: 9 },
        pros: ['Runs entire multi-voltage rig off one safe 15V ELV brick behind Tapo P110', 'Standard automotive ATO blade fuses + through-hole screw terminals repairable in minutes'],
        cons: ['90% boost conversion dissipates ~4–6 W heat during heavy multi-pump runs'],
        verdict: 'Locked baseline — clean, repairable multi-rail ELV power consolidation.'
      },
      {
        name: 'Native 24V 10A PSU + Dual Buck Converters (24V→12V & Isolated 24V→5V)',
        selected: false,
        costDelta: '+$45 AUD',
        scores: { cost: 7, reliability: 10, serviceability: 9, compactness: 8, durability: 9 },
        pros: ['Eliminates boost switching losses and gives higher peak inrush headroom'],
        cons: ['Replaces already-owned Surface 1749 15V brick'],
        verdict: 'Clean topology if purchasing a fresh primary PSU later.'
      }
    ]
  },
  {
    id: 'L1-12',
    tier: 1,
    parentId: 'L2-05',
    childrenIds: ['L0-27', 'L0-28'],
    title: 'Sensor Hub & Hand-Soldered PC817 Output Drivers (PCB 3 + 2A/2B + 10-DB)',
    subtitle: 'Socketed 2× MCP23017 RC-debounced sensor hub paired with 24× DIP-4 PC817 opto MOSFET drivers & 4× relays (Hydro, 800 L, Mains Air-Gap, Air)',
    domain: 'Dry Cabinet',
    category: 'Power & Control',
    renderFile: 'l1_12.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '3+1 THT PCBs (24 PC817 optos)',
    dims: 'PCB 3: 156×115 · PCB 2A/2B: 160×125 · 10-DB: 76×109 mm',
    material: 'FR-4 · 4× DIP-28 MCP23017 · 24× DIP-4 PC817 · 20× TO-220 MOSFET · 4–8× Relays',
    datum: 'Dry Backplate Z = 29 mm · Upper-Left & Mid Bays',
    unitCostAud: '~$116 AUD',
    useCase: 'Designed for hand-soldered through-hole repairability (Goal 14): reads all 20 wet-cabinet sensors plus 3 mixing-column capacitive sensors on clean GND_ISO, while switching 20 low-side 24V pumps and 4 isolated relays (15 mm hydro dump NC ball valve, 800 L tactical tank NC ball valve, upstream potable mains air-gap NC control valve, and air pump) on GND_PWR across an unbroken PC817 galvanic moat.',
    specs: [
      ['Input Capacity', '2× socketed DIP-28 MCP23017 on PCB 3 (32 RC-debounced inputs)'],
      ['Output Drivers', 'PCB 2A (10× IN + Hydro/800L valves) + PCB 2B (10× OUT + Air/Mains Air-Gap valves)'],
      ['Hand-Soldered Isolation', '24× individual DIP-4 PC817 optocouplers straddling unbroken copper moat'],
      ['Relay Coil Drop', '15V − 2V LED − 1V Vce(sat) = 12.0V exact across 720 Ω HK4100F coil']
    ],
    dfmNotes: ['Keep underside Harnesses 1 (Logic) and 2/3 (Power) strictly on their respective sides of the galvanic moat; socket all DIP-28 ICs for 15-second swaps.'],
    alternatives: [
      {
        name: 'Hand-Soldered Through-Hole MCP23017 + 24× DIP-4 PC817 + TO-220 MOSFETs & Relays (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$116 AUD)',
        scores: { cost: 9, reliability: 10, serviceability: 10, compactness: 8, durability: 9 },
        pros: ['100% hand-solderable through-hole components repairable with a basic iron (Goal 14)', 'Per-channel DIP-4 PC817 + LED observability makes live fault tracing instant'],
        cons: ['Higher hand-solder joint count than factory SMT boards'],
        verdict: 'Locked baseline — bulletproof galvanic hygiene and effortless home repairability.'
      },
      {
        name: 'RS-485 Modbus Industrial 16-DI / 24-DO DIN I/O Modules (Waveshare)',
        selected: false,
        costDelta: '+$140 AUD',
        scores: { cost: 6, reliability: 10, serviceability: 9, compactness: 7, durability: 10 },
        pros: ['Zero soldering; factory surge protection built in'],
        cons: ['Larger footprint inside 500×400 box; loses fine PWM control and DIY board transparency'],
        verdict: 'Time-saving alternative only if avoiding soldering altogether.'
      }
    ]
  },
  {
    id: 'L1-13',
    tier: 1,
    parentId: 'L2-06',
    childrenIds: ['L0-29'],
    title: 'External DN50 PVC ESP32 Local-Timer Pod & Shielded I2C Link',
    subtitle: 'Weatherproof UV DN50 screw-cap PVC tube mounting the ESP32 outside the steel cabinet, owning fine local timers, sensors & safety cutoffs',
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
    useCase: 'Solves steel-cabinet RF shielding while owning the deterministic local half of the HA ↔ ESP32 control split: executes fine local pump/valve timers, reads local float/flow/column sensors, enforces local max-runtime / max-dose cutoffs even if Wi-Fi drops, and reports status telemetry back to Home Assistant.',
    specs: [
      ['Orchestration Role', 'ESP32 owns fine local timers, local sensors & max-runtime watchdogs; HA owns schedules/recipes/UI'],
      ['Door Clearance', '+125 mm clear behind full 135° left-hinged door sweep'],
      ['RF Loss', '<0.2 dB through 3.5 mm dry PVC wall vs >30 dB inside steel box'],
      ['Interconnect', 'Short 5-wire shielded cable (5V_ISO, GND_ISO, SDA, SCL, INT) via M12']
    ],
    dfmNotes: ['Keep the I2C cable between ESP32 Pod and PCB 3 under 250 mm and use 2.2 kΩ–4.7 kΩ pull-ups so bus capacitance stays low and noise-immune.'],
    alternatives: [
      {
        name: 'External DN50 PVC Screw-Cap RF Pod + Local-Safety ESP32 (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$28 AUD)',
        scores: { cost: 10, reliability: 10, serviceability: 10, compactness: 8, durability: 9 },
        pros: ['Uses standard ESP32-WROOM-32 DevKit with onboard PCB antenna and 10-second twist-cap USB access', 'Autonomous local watchdogs prevent runaway dosing even if Wi-Fi or HA goes offline'],
        cons: ['Adds small cylindrical pod silhouette to left side of dry cabinet'],
        verdict: 'Locked baseline — rock-solid RF and deterministic local safety.'
      },
      {
        name: 'Internal ESP32-S3 + External IP67 Bulkhead SMA Whip Antenna',
        selected: false,
        costDelta: '+$25 AUD',
        scores: { cost: 8, reliability: 8, serviceability: 7, compactness: 10, durability: 8 },
        pros: ['Flush cabinet side silhouette; I2C stays 100% inside steel box'],
        cons: ['Fragile U.FL pigtail and slower USB reflashing access'],
        verdict: 'Choose only if flush external walls are mandatory.'
      }
    ]
  },
  {
    id: 'L1-14',
    tier: 1,
    parentId: 'L2-06',
    childrenIds: ['L0-30', 'L0-31'],
    title: 'Tapo P110 → 15V PSU Bay, Slotted Wire Ducts & Diaphragm Air System',
    subtitle: 'Home Assistant Tapo P110 AC cutoff feeding 90W 15V Surface PSU cradle, dual 336 mm wire ducts, vibration-isolated air pump & anti-siphon loop',
    domain: 'Dry Cabinet',
    category: 'Power & Control',
    renderFile: 'l1_14.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: 'Tapo P110 + PSU bay + pneumatic bay',
    dims: 'Lower Dry Bay: 350 W × 120 H × 110 D mm + Upstream IP55 Tapo Box',
    material: 'Tapo P110 · PC/ABS · 304SS · PVC Duct · EPDM Feet · Silicone Airline',
    datum: 'Tapo Upstream AC → PSU Bay (-90, 80) · Air Bay (+88, 78)',
    unitCostAud: '~$112 AUD (Tapo P110 owned)',
    useCase: 'Consolidates Home Assistant master 240 V AC power switching (Tapo P110 hard fail-closed cutoff + wattage telemetry ahead of the 15 V ELV brick), clean logic/power wire segregation, and aerated mixing-column air supply with a dual-redundant check valve + elevated gooseneck siphon-break loop.',
    specs: [
      ['HA Master AC Switch', 'Tapo P110 smart plug (IP55 box) — hard fail-closed 240V AC cutoff + W telemetry'],
      ['Primary ELV Power', 'Surface Dock 1749 (15V 6A 90W) + 5A–6A inline ATO fuse'],
      ['Wire Segregation', '2× 336×25×30 mm slotted PVC ducts separating logic (top) from power (low)'],
      ['Aeration & Anti-Siphon', '6 W diaphragm pump on EPDM feet + M20 breather + check valve + high loop']
    ],
    dfmNotes: ['Never trust an inline check valve alone — always route the silicone airline above the maximum column overflow elevation so physics blocks back-siphoning into electronics.'],
    alternatives: [
      {
        name: 'Tapo P110 → Surface 15V PSU Cradle + Breathered Air Pump w/ High Loop (Baseline)',
        selected: true,
        costDelta: 'Baseline (Tapo Owned)',
        scores: { cost: 9, reliability: 10, serviceability: 10, compactness: 9, durability: 9 },
        pros: ['Independent HA 240V AC kill-switch guarantees fail-closed valve/pump shutdown', 'Dual-layer air siphon defense (check valve + physical elevation loop)'],
        cons: ['Air pump requires soft EPDM isolation feet to eliminate steel cabinet hum'],
        verdict: 'Locked baseline — safe ELV outdoor entry with hard AC master shutdown.'
      },
      {
        name: 'Magnetic-Drive Recirculation Pump Directly on Mixing Column (No Air Pump)',
        selected: false,
        costDelta: '+$65 AUD',
        scores: { cost: 6, reliability: 8, serviceability: 7, compactness: 7, durability: 8 },
        pros: ['Zero foaming in surfactant-rich organic additives; silent operation'],
        cons: ['Adds two extra wetted DN20 column penetrations and external loop that can leak'],
        verdict: 'Air sparging is simpler and completely leak-free.'
      }
    ]
  },
  {
    id: 'L1-15',
    tier: 1,
    parentId: 'L2-07',
    childrenIds: ['L0-32'],
    title: 'Purchased 2.70 m SS316 41×41 mm Vertical Unistrut Channels & Anchors',
    subtitle: 'Exact already-purchased 2.70 m stainless channel cut into 2× 1,350 mm verticals anchored to brick at ±320 mm (Y = 1,030..2,380 mm)',
    domain: 'External Mount',
    category: 'Wall Structure',
    renderFile: 'l1_15.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '2× 1,350 mm (2.70 m exact) + 12 M10 anchors',
    dims: '681 W (span) × 1,350 H × 41 D mm',
    material: '316 Marine Stainless Steel P1000T (2.5 mm wall) + Black LDPE Caps',
    datum: 'X = ±320 mm · Y = 1,030..2,380 mm · Z = -45.5..-4.5 mm',
    unitCostAud: 'Already purchased (2.70 m)',
    useCase: 'Transfers vertical shear and cantilever bending loads from both yellow ELDON cabinets and the mixing column safely into solid mid-brick masonry courses using 100% of the exact already-purchased 2.70 m length of 316 stainless strut (2× 1,350 mm) with zero scrap and zero cabinet relocation.',
    specs: [
      ['Channel Profile', '41 × 41 × 2.5 mm P1000T slotted C-channel (22 mm slot, 7 mm lips)'],
      ['Purchased Budget', '2 × 1,350 mm = 2,700 mm (2.70 m exact, zero waste)'],
      ['Vertical Margins', 'Y = 1,030..2,380 mm (+79 mm below Rail 1, +99 mm above Rail 4)'],
      ['Masonry Anchors', '12× M10 316SS mid-brick anchors (6 per vertical, ≥ 55 mm rail-nut clearance)']
    ],
    dfmNotes: ['Drill all 12 M10 masonry holes strictly into solid brick faces (86 mm AU brick course pitch), never into mortar joints.'],
    alternatives: [
      {
        name: 'Already-Purchased 2.70 m 316 Marine Stainless 41×41 mm Channel (2× 1,350 mm) (Baseline)',
        selected: true,
        costDelta: 'Baseline (Owned)',
        scores: { cost: 10, reliability: 10, serviceability: 10, compactness: 9, durability: 10 },
        pros: ['Zero extra strut cost; exact 2.70 m fit with all 6 mid-brick M10 anchors per vertical', 'Lifetime zero-rust performance near acid handling & outdoor rain'],
        cons: ['Harder to saw cleanly than mild steel (use dedicated stainless cut-off disc)'],
        verdict: 'Locked baseline — maximizes owned marine stainless strut with zero compromises.'
      },
      {
        name: 'Buy Extra 3.00 m Bar to Stretch Verticals to 1,500 mm',
        selected: false,
        costDelta: '+$115 AUD',
        scores: { cost: 5, reliability: 10, serviceability: 10, compactness: 9, durability: 10 },
        pros: ['Adds +75 mm extra tail above and below outer rails'],
        cons: ['Completely unnecessary — 1,350 mm already spans all 4 timber rails with +79/+99 mm margins and 6 mid-brick anchors per rail!'],
        verdict: 'Rejected — verified 2.70 m geometry gives full structural margin.'
      }
    ]
  },
  {
    id: 'L1-16',
    tier: 1,
    parentId: 'L2-07',
    childrenIds: ['L0-33'],
    title: 'H3/H4 Treated Pine Cross-Rails & Sloped Rain Hood',
    subtitle: 'Four 1,040×70×45 mm CCA-free dressed pine horizontal rails bolted across the 2.70 m vertical struts + sloped stainless top rain deflector',
    domain: 'External Mount',
    category: 'Wall Structure',
    renderFile: 'l1_16.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '4 rails + 1 rain hood',
    dims: '1,040 W × 1,172 H (span) × 45 D mm',
    material: 'H3/H4 CCA-Free Treated Pine · 316SS M10 Bolts & Square Washers',
    datum: 'Y = 1144, 1596, 1794, 2246 mm · Z = -4.5..+40.5 mm',
    unitCostAud: '~$40 AUD',
    useCase: 'Spans the full 1,040 mm width across the two 1,350 mm vertical stainless channels to support all 4 lug rows of both ELDON cabinets PLUS the left-side DN150 mixing column pipe clamps, leaving 100% of the purchased 2.70 m strut dedicated to the vertical spine.',
    specs: [
      ['Rail Dimensions', '4× 1,040 × 70 × 45 mm dressed H3/H4 CCA-free exterior pine'],
      ['Lug Alignment', 'Centerlines match wet (1144/1596) & dry (1794/2246 mm) cabinet lugs'],
      ['Pier Margins', '40 mm clear of window/conduit edge (-560) & 10 mm clear of tank (+530)'],
      ['Top Deflector', 'Sloped stainless rain hood sheds roof runoff clear of dry box gasket']
    ],
    dfmNotes: ['Apply two coats of UV exterior oil or timber sealer to all 8 freshly cut end-grain faces before bolting onto the stainless struts.'],
    alternatives: [
      {
        name: '4× H3/H4 CCA-Free Pine Cross-Rails + Sloped Rain Hood (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$40 AUD)',
        scores: { cost: 10, reliability: 9, serviceability: 9, compactness: 9, durability: 8 },
        pros: ['Zero metalworking needed to mount extra clamps/brackets', 'Thermally isolates steel cabinets from hot afternoon sun-baked brickwork'],
        cons: ['Eventually weathers over 10–15 years compared to stainless steel'],
        verdict: 'Smart hybrid pairing with the purchased 2.70 m SS316 vertical struts.'
      },
      {
        name: 'Recycled Solid HDPE / Composite Plastic Lumber Battens (70×45 mm)',
        selected: false,
        costDelta: '+$75 AUD',
        scores: { cost: 7, reliability: 8, serviceability: 9, compactness: 9, durability: 10 },
        pros: ['100% rot-proof, termite-proof, and acid-proof; cuts/screws like timber'],
        cons: ['Lower flexural modulus (needs heavier 90×45 mm section to avoid 40°C summer creep)'],
        verdict: 'Good upgrade if upsized to 90×45 mm.'
      }
    ]
  },
  {
    id: 'L1-17',
    tier: 1,
    parentId: 'L2-08',
    childrenIds: ['L0-34', 'L0-35'],
    title: 'Bunded IKEA GRILLSKÄR Cabinet, Drip-Free QDs & 10× HDPE Vessels (125 L)',
    subtitle: '860×610×920 mm steel bench with twin 62 mm HDPE spill bund trays (28 L ea.), upturned SS worktop tube collar & < 2-min drip-free QDs (PP/PVDF on pH)',
    domain: 'External Mount',
    category: 'Storage & Mixing',
    renderFile: 'l1_17.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '1 bench + 2 bund trays + 10 vessels (125 L)',
    dims: '860 W × 610 D × 920 H mm',
    material: 'Powder-Coated Steel · 304SS Top & Collar · 2× HDPE Bund Trays · HDPE Vessels · PP/PVDF QDs',
    datum: 'X = -360..+500 mm · Y = 0..920 mm · Z = +9.5..+619.5 mm (55 mm rear chase)',
    unitCostAud: '~$275 AUD (incl. bund trays & acid-safe QDs)',
    useCase: 'Delivers zero-mess, < 2-minute concentrate swaps (Goal 7) across 125 L of hydroponic stock inside the UV-shielded IKEA GRILLSKÄR bench. Twin 62 mm rimmed HDPE secondary bund trays (28 L gross capacity each) shield both powder-coated steel shelves from strong acid/alkali drips, while all 10 intake lines rise kink-free through a rear EPDM-grommeted mid-shelf slot and an upturned stainless worktop tubing collar straight to the lower ELDON bulkhead.',
    specs: [
      ['Cabinet Model', 'IKEA GRILLSKÄR Outdoor Unit (AU 894.004.05) + 55 mm rear pipe chase'],
      ['Secondary Spill Bunding', '2× 62 mm rimmed HDPE bund trays (28 L gross ea., >140% single 20 L bucket)'],
      ['Drip-Free Tubing Chase', 'Rear EPDM mid-shelf slot + upturned 304SS worktop collar preventing bench drips'],
      ['Vessels & Acid-Safe QDs', '5× 20 L side-shoulder 90° QD buckets + 5× 5 L drums (PP/PVDF QDs & Norprene dips on pH)']
    ],
    dfmNotes: ['Side-shoulder 90° dry-break QDs on the 20 L buckets add 0 mm above the 385 mm lid height so buckets clear the mid-shelf and slide straight out in < 2 minutes with zero drips.'],
    alternatives: [
      {
        name: 'IKEA GRILLSKÄR + Twin 28 L HDPE Bund Trays + Upturned SS Collar + PP/PVDF Dry-Break QDs (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$275 AUD)',
        scores: { cost: 9, reliability: 10, serviceability: 10, compactness: 9, durability: 9 },
        pros: ['Zero-mess < 2-minute swaps with valved dry-break QDs (Goal 7)', '28 L HDPE bund trays contain an entire 20 L rupture and protect steel shelves from strong pH acid', 'Upturned stainless worktop collar keeps bench washdown water out of the cabinet interior'],
        cons: ['Requires cutting one clean worktop collar slot + fitting EPDM rear mid-shelf grommet'],
        verdict: 'Locked baseline — turns the owned GRILLSKÄR into a clean, acid-safe, bunded chemical station.'
      },
      {
        name: '10× Uniform 10 L Narrow Cube Jerrycans on Heavy-Duty Pull-Out Drawer Slide',
        selected: false,
        costDelta: '+$95 AUD',
        scores: { cost: 7, reliability: 9, serviceability: 10, compactness: 8, durability: 8 },
        pros: ['All 10 vessels pull out together on a single locking slide'],
        cons: ['Halves macronutrient capacity from 20 L to 10 L; steel drawer slides corrode unless costly 316SS'],
        verdict: 'Asymmetric 20 L + 5 L inside removable HDPE bund trays fits real dosing consumption far better.'
      }
    ]
  },
  {
    id: 'L1-18',
    tier: 1,
    parentId: 'L2-08',
    childrenIds: ['L0-36'],
    title: 'DN150 Mixing Column, AS/NZS 3500.1 Air-Gap Break & Ø90 Floor Conduit',
    subtitle: 'Wall-mounted DN150 batch column with elevated ≥ 60 mm SS air-gap tundish (>2,150 mm tank), 25×15 → 15 mm gravity hydro dump & 25 mm 800 L conduit riser',
    domain: 'External Mount',
    category: 'Storage & Mixing',
    renderFile: 'l1_18.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '1 mixing column + air-gap break + Ø90 dual risers',
    dims: 'Ø150 OD × 1,950 H mm · Air-Gap Tundish Y ≥ 2,360..3,205 mm',
    material: 'DN150 DWV PVC · 316SS Tundish & Thrust Bracket · 25 mm & 15 mm Metric Poly',
    datum: 'Column X = -476 · Floor Conduit Ø90 @ X = -560 · Tank Top Y = 2,150 mm',
    unitCostAud: '~$210 AUD (incl. air-gap tundish, dual check, PRV & upstream NC valve)',
    useCase: 'Unifies aerated batch mixing, High-Hazard potable mains backflow protection (Goal 5), and pure-gravity concrete floor conduit discharge (Goals 1–2). Primary supply draws from the 10,000 L rainwater tank; potable mains backup/rinse passes upstream Iso + Dual Check + PRV + 24V NC Auto-Return Valve, rises above BOTH the 2,150 mm tank top and mixing column top cap, discharges across a visible ≥ 60 mm physical air gap into an open stainless tundish, and gravity-feeds 25 mm metric poly into the column. Each finished batch drains purely by gravity via a 25×15 reducer down the 15 mm metric poly riser inside the Ø90 floor conduit into the 1,000 L hydroponic reservoir (next to the 25 mm rainwater line feeding the 800 L tactical tank).',
    specs: [
      ['AS/NZS 3500.1 Air Gap', 'Upstream Iso + Dual Check + PRV + 24V NC Valve → ≥ 60 mm open SS Ø86 mm tundish above 2,150 mm tank'],
      ['Downstream Mains Feed', 'Continuous downhill 25 mm metric poly gravity line straight into mixing column top cap'],
      ['Mixing Column Body', 'DN150 DWV PVC (~15.5 L/m, 200 mm foam zone) + UV black sleeve + 3× XKC-Y25 pucks + 35 kg thrust bracket'],
      ['Floor Conduit (Ø90 @ -560)', 'Left: 15 mm gravity poly (25×15 reducer) → 1,000 L hydro · Right: 25 mm poly → 800 L tactical tank']
    ],
    dfmNotes: ['Zero annual RPZD testing required: a visible ≥ 60 mm (≥ 2 × 25 mm) physical air gap above both the 2,150 mm tank rim and column spill rim provides permanent AS/NZS 3500.1 High-Hazard compliance.'],
    alternatives: [
      {
        name: 'DN150 Gravity Column + Elevated ≥ 60 mm SS Air-Gap Tundish (25 mm Poly) + 15 mm Hydro Dump (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$210 AUD)',
        scores: { cost: 9, reliability: 10, serviceability: 10, compactness: 9, durability: 10 },
        pros: ['Absolute physical backflow protection with zero annual RPZD certification fees (Goal 5)', 'Pure gravity 15 mm batch dump + gravity flush to 1,000 L hydro reservoir with zero discharge pump (Goal 2)', 'Shares Ø90 concrete floor conduit cleanly with 25 mm rainwater → 800 L tactical tank line (Goal 1)'],
        cons: ['Overhead air-gap tundish adds vertical pipework above the mixing column'],
        verdict: 'Locked baseline — satisfies Goals 1, 2, 4, and 5 with passive physics.'
      },
      {
        name: 'DN225 Large-Bore Mixing Column (2.25× Batch Volume) w/ Same Air-Gap Break',
        selected: false,
        costDelta: '+$55 AUD',
        scores: { cost: 8, reliability: 9, serviceability: 8, compactness: 7, durability: 9 },
        pros: ['More than doubles single-batch volume (~35 L) in the same height', 'Already parametrically supported in external-mount-cad.html'],
        cons: ['Wet weight climbs to ~55+ kg requiring beefier wall anchors; socket cap edges close to X=-560 edge'],
        verdict: 'Ready parametric option if larger single batches are ever needed.'
      }
    ]
  }
];
