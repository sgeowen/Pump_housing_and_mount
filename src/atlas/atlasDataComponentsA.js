/**
 * Individual Component Isolation Dossiers — Part A (L0-01 through L0-18)
 * Covers Wet Cabinet Enclosure, Pump Deck, PVC Well Stack & Float Calibration hardware.
 */

export const L0_COMPONENTS_A = [
  {
    id: 'L0-01',
    tier: 0,
    parentId: 'L1-01',
    childrenIds: [],
    title: 'ELDON MAS0504021R1021 Enclosure Shell (RAL 1021)',
    subtitle: '500×400×210 mm folded 1.5 mm mild steel IP66 body with rain-gutter front lip, 4× corner wall lugs & chrome hinge pins',
    domain: 'Wet Cabinet',
    category: 'Enclosure',
    renderFile: 'l0_01.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'encShell',
    dxfKey: null,
    qty: '1 pcs (Wet) + 1 pcs (Dry)',
    dims: '400 W × 500 H × 210 D mm · 1.5 mm wall',
    material: '1.5 mm Powder-Coated Mild Steel (RAL 1021 Safety Yellow)',
    datum: 'X = -200..+200 · Y = 0..500 · Z = 0..210 mm',
    unitCostAud: '~$185 AUD (complete box)',
    useCase: 'Structural IP66 environmental shell enclosing the wet pumping & metering rig. Its folded front rain-gutter channel diverts falling rainwater outward before reaching the door gasket, while opaque RAL 1021 steel completely blocks ambient UV sunlight so algae never colonizes nutrient lines.',
    specs: [
      ['Part Number', 'nVent HOFFMAN / ELDON MAS0504021R1021'],
      ['Exterior Envelope', '400 W × 500 H × 210 D mm (1.5 mm sheet steel)'],
      ['Ingress / Impact', 'IP66 · NEMA 4 · IK10'],
      ['Rear Wall Lugs', '4× 20×20×4 mm steel lugs at X=±182, Y=24/476, Z=-2.5 mm'],
      ['Hinge Pins', '2× Ø8.4×26 mm chrome left hinge pins at Y=95 & Y=405 mm'],
      ['Bottom Gland Opening', 'Factory removable gland cutout centered at Z=106 mm']
    ],
    dfmNotes: [
      'Deburr and touch up any drilled cable/hose openings with zinc-rich etch primer + yellow enamel so mild-steel raw edges never rust.',
      'Left hinge pins sit at X = -202.5 mm, Z = 210 mm — verify zero obstructions inside the 400 mm left door sweep.'
    ],
    alternatives: [
      {
        name: 'ELDON MAS0504021R1021 Mild Steel Powder-Coated (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$185 AUD)',
        scores: { cost: 8, reliability: 9, serviceability: 9, compactness: 9, durability: 8 },
        pros: ['High-rigidity welded steel resists flexing under 15+ kg internal pump/PVC load', 'High-visibility RAL 1021 safety yellow & IP66 rain gutter'],
        cons: ['Requires primer touch-up if modifying steel floor', 'Blocks internal Wi-Fi RF signals (solved on Dry Box with DN50 pod)'],
        verdict: 'Unmatched structural rigidity and IP66 gasket reliability per dollar.'
      },
      {
        name: 'nVent ELDON ASR0504021 316L Stainless Steel Shell',
        selected: false,
        costDelta: '+$460 AUD (+248%)',
        scores: { cost: 3, reliability: 10, serviceability: 9, compactness: 9, durability: 10 },
        pros: ['Impervious to salt spray and accidental acid splashes without rusting', 'Brushed architectural finish'],
        cons: ['3.5× higher purchase price; hard work-hardening steel to drill'],
        verdict: 'Switch only for beachfront/marine sites or fuming hydrochloric acid dosing.'
      },
      {
        name: 'Fibox ARCA 504021 Polycarbonate IP66 Enclosure',
        selected: false,
        costDelta: '+$75 AUD (+41%)',
        scores: { cost: 7, reliability: 8, serviceability: 8, compactness: 8, durability: 8 },
        pros: ['Zero corrosion, lighter weight, and RF-transparent for internal ESP32', 'Easy hole-saw cutting'],
        cons: ['Sidewalls flex more when attaching 5-slot silicone hose clips', 'Lower IK impact rating at extreme cold/UV aging'],
        verdict: 'Strong non-metallic alternative if coastal corrosion outweighs metal rigidity.'
      }
    ]
  },
  {
    id: 'L0-02',
    tier: 0,
    parentId: 'L1-01',
    childrenIds: [],
    title: 'Hinged IP66 Door, PU Foam Gasket & Twin Cam Locks',
    subtitle: '500×400×2.4 mm left-hinged door with internal stiffening lips, continuous foamed-in-place PU seal & 2× chrome double-bit locks',
    domain: 'Wet Cabinet',
    category: 'Enclosure',
    renderFile: 'l0_02.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'encDoor',
    dxfKey: null,
    qty: '1 pcs (included w/ ELDON)',
    dims: '400 W × 500 H × 18 D mm (incl. flanges)',
    material: '2.0 mm RAL 1021 Steel · Continuous PU Foam · Chrome Zamak',
    datum: 'Hinge Axis X = -200, Z = 210 mm · Open Arc 0°..135°',
    unitCostAud: 'Included w/ L0-01',
    useCase: 'Seals the cabinet interior to IP66 when latched via two quarter-turn cam locks spaced at Y=140 and Y=360 mm, while swinging open 135° clear of the work plane so the operator has unobstructed straight-in access to all 20 pumps, 10 wells, and 90 WAGO clips.',
    specs: [
      ['Opening Angle', '0° closed to 135° max swing (left hinge at X=-200, Z=210)'],
      ['Gasket Profile', 'Continuous seamless polyurethane (PU) poured-in-place foam'],
      ['Locking Hardware', '2× chrome 3 mm double-bit quarter-turn cam locks @ Y=140, 360'],
      ['Stiffening Flanges', 'Folded 14 mm inner perimeter returns + vertical perforated rails'],
      ['Interior Z Margin', '+21.5 mm spare clearance ahead of 150 mm internal flat plates']
    ],
    dfmNotes: [
      'Bond the factory green/yellow door earth strap from the door stud to the shell body stud when used on the Dry Electricals box.',
      'Keep external left-side obstructions (PVC pod, mixing column) outside the 400 mm door swing radius.'
    ],
    alternatives: [
      {
        name: 'Factory Solid RAL 1021 Door + Twin 3 mm Double-Bit Cam Locks (Baseline)',
        selected: true,
        costDelta: 'Baseline (Included)',
        scores: { cost: 10, reliability: 9, serviceability: 9, compactness: 9, durability: 9 },
        pros: ['100% UV-opaque blocking algae growth in clear silicone lines', 'Twin cam locks prevent top/bottom gasket corner lift'],
        cons: ['Requires key or flat-blade screwdriver to open; cannot see LEDs when closed'],
        verdict: 'Optimal outdoor light-blocking and IP66 compression.'
      },
      {
        name: 'ELDON Glazed Safety-Glass Viewing Door (MAS-VD)',
        selected: false,
        costDelta: '+$85 AUD',
        scores: { cost: 6, reliability: 8, serviceability: 10, compactness: 9, durability: 7 },
        pros: ['Visual confirmation of water levels, rotor spin, and flow LEDs while sealed'],
        cons: ['Sunlight enters cabinet and promotes nutrient algae fouling', 'Glass window lowers IK10 impact protection'],
        verdict: 'Use only indoors out of direct sunlight.'
      },
      {
        name: 'Wing-Knob / Padlockable Quarter-Turn Latch Inserts (×2)',
        selected: false,
        costDelta: '+$28 AUD',
        scores: { cost: 9, reliability: 9, serviceability: 10, compactness: 8, durability: 9 },
        pros: ['Tool-free twist opening during frequent float recalibrations', 'Padlock eye adds chemical safety security'],
        cons: ['Protrudes ~25 mm from door face'],
        verdict: 'Easy 5-minute drop-in swap if you open the cabinet weekly.'
      }
    ]
  },
  {
    id: 'L0-03',
    tier: 0,
    parentId: 'L1-02',
    childrenIds: [],
    title: 'Galvanized Steel Backplate & M8 Mounting Studs',
    subtitle: 'Removable 350×470×2.0 mm hot-dip zinc-spangle mounting sub-panel standing 15 mm proud of the rear cabinet wall on 4× M8 studs',
    domain: 'Wet Cabinet',
    category: 'Enclosure',
    renderFile: 'l0_03.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'backplate',
    dxfKey: null,
    qty: '1 plate + 4× M8 stud/nut sets',
    dims: '350 W × 470 H × 2.0 T mm',
    material: '2.0 mm Hot-Dip Galvanized Steel (Zinc Spangle) · M8 Chrome Nuts',
    datum: 'Front Face Z = 17.0 mm · Rear Face Z = 15.0 mm (15 mm wire chase)',
    unitCostAud: 'Included w/ L0-01',
    useCase: 'Acts as the removable internal mechanical chassis: every L-bracket (3× pump deck + 4× PVC collar cage), Rail 3 TS35 DIN rail, and all 7 wire-chase rubber grommets mount onto this plate on a workbench before lifting the entire pre-wired assembly onto the 4× welded M8 enclosure studs.',
    specs: [
      ['Dimensions', '350 × 470 × 2.0 mm galvanized sheet steel'],
      ['Rear Chase Cavity', '15.0 mm clear channel behind plate (Z = 1.5..15.0 mm)'],
      ['Corner Studs', '4× M8 studs @ X = ±158 mm, Y = 32 & 468 mm (13 mm AF hex nuts)'],
      ['Grommet Ports', '7× drilled pass-throughs for motors, flow sensors, floats & Rail 3'],
      ['Load Path', 'Supports 7× stainless L-brackets + TS35 rail without back-wall penetration']
    ],
    dfmNotes: [
      'Never drill through the outer rear yellow cabinet wall for internal brackets — mounting strictly to the removable galvanized backplate preserves IP66 integrity.',
      'Use M5 stainless pan-head screws + Nyloc nuts (not self-tappers) for all 7 cantilevered L-brackets.'
    ],
    alternatives: [
      {
        name: 'Factory 2.0 mm Hot-Dip Galvanized Steel Backplate (Baseline)',
        selected: true,
        costDelta: 'Baseline (Included)',
        scores: { cost: 10, reliability: 9, serviceability: 9, compactness: 9, durability: 9 },
        pros: ['Zero extra cost; immense stiffness against cantilevered 150 mm decks', 'Provides continuous ground-plane EMC shielding'],
        cons: ['Requires metal twist drills/step-bits for holes; ~2.6 kg mass'],
        verdict: 'Zero reason to replace in standard dosing builds.'
      },
      {
        name: '3.0 mm 5005-H34 Laser-Cut Pre-Drilled Aluminium Backplate',
        selected: false,
        costDelta: '+$65 AUD',
        scores: { cost: 6, reliability: 9, serviceability: 10, compactness: 9, durability: 9 },
        pros: ['All 14 L-bracket holes, DIN rail holes, and 7 wire grommets laser-cut to ±0.1 mm accuracy', '60% lighter weight and rust-free'],
        cons: ['Costs extra when the factory steel plate is already free'],
        verdict: 'Fantastic luxury time-saver if building multiple duplicate units via Ferracut.'
      },
      {
        name: 'Perforated Slotted Telequick DIN Grid Mounting Plate',
        selected: false,
        costDelta: '+$55 AUD',
        scores: { cost: 7, reliability: 8, serviceability: 9, compactness: 9, durability: 8 },
        pros: ['Zero drilling — snap cage-nuts anywhere on a 12.5 mm grid'],
        cons: ['Lower torsional rigidity for heavy cantilevered shelves; loses continuous rear splash baffle'],
        verdict: 'Good for rapid prototyping, weaker wet/dry rear separation than solid backplate.'
      }
    ]
  },
  {
    id: 'L0-04',
    tier: 0,
    parentId: 'L1-03',
    childrenIds: [],
    title: 'Lower Pump Mounting Plate (Ferracut 320×150×3 mm)',
    subtitle: 'Independent flat laser-cut deck with 60 precision holes (20× Ø30 mm motor bores + 40× Ø3.5 mm M3 flange holes), zero bends, zero tie-rod holes',
    domain: 'Wet Cabinet',
    category: 'Pump Deck',
    renderFile: 'l0_04.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'pumpPlate',
    dxfKey: 'pump',
    qty: '1 pcs (Ferracut DXF)',
    dims: '320 W × 150 D × 3.0 T mm · 60 holes',
    material: '3.0 mm 5005-H34 Aluminium (alt: 304 SS or Mild Steel)',
    datum: 'Y = 112.0..115.0 mm · X = -160..+160 · Z = 37..187 mm',
    unitCostAud: '~$32 AUD (Ferracut)',
    useCase: 'Precision structural carrier holding all 20 Kamoer peristaltic pumps in an exact 4×5 matrix (58 mm X × 34 mm Z pitch). Intentionally kept 100% flat (no sheet-metal bends) and completely free of tie-rod holes so it bolts independently to 3 rear L-brackets and drops out cleanly for maintenance.',
    specs: [
      ['DXF File', 'cad/ferracut/pump_plate_320x150.dxf (AutoCAD R12, CUT layer)'],
      ['Hole Count', '60 total: 20× Ø30.0 mm motor pass-through + 40× Ø3.5 mm M3 bolts'],
      ['Pitch Matrix', '5 cols × 4 rows · Pitch X = 58.0 mm · Pitch Z = 34.0 mm'],
      ['Flange Bolt Spacing', '±24.25 mm (48.5 mm center-to-center) flanking each Ø30 bore'],
      ['Tie-Rod Holes', 'NONE (strictly decoupled from upper PVC double-collar stack)'],
      ['Edge Margin', '22.0 mm rear margin · +21.5 mm clear to closed cabinet door']
    ],
    dfmNotes: [
      'Specify 3.0 mm 5005-H34 aluminium for low cost, zero rust, and crisp burr-free laser kerfs; 2.5–3.0 mm 304SS if dosing aggressive alkalis.',
      'Check DXF import units = 1:1 mm (`$INSUNITS = 4`), single `CUT` layer, closed POLYLINE outer boundary.'
    ],
    alternatives: [
      {
        name: '3.0 mm Flat Laser-Cut 5005-H34 Aluminium Plate (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$32 AUD)',
        scores: { cost: 9, reliability: 9, serviceability: 9, compactness: 10, durability: 9 },
        pros: ['±0.1 mm CNC laser accuracy across all 60 holes — zero hand-drilling errors', 'Zero bend setup fees; lightweight (~240 g net after 60 cutouts)'],
        cons: ['Needs 3 separate L-brackets to mount to backplate'],
        verdict: 'Cleanest, fastest, most cost-effective Ferracut fabrication choice.'
      },
      {
        name: '3.0 mm 304 Stainless Steel Laser-Cut Plate',
        selected: false,
        costDelta: '+$24 AUD (+75%)',
        scores: { cost: 7, reliability: 10, serviceability: 9, compactness: 10, durability: 10 },
        pros: ['3× higher Young’s modulus (zero flex even without center bracket)', 'Resists alkaline cleaners that can etch bare aluminium'],
        cons: ['Nearly 3× heavier and ~75% higher laser-cut cost'],
        verdict: 'Recommended upgrade if dosing high-pH potassium hydroxide / sodium hydroxide solutions.'
      },
      {
        name: '6.0 mm Laser-Cut Cast Acrylic / Delrin (POM) Plate',
        selected: false,
        costDelta: '+$12 AUD (+38%)',
        scores: { cost: 8, reliability: 6, serviceability: 8, compactness: 9, durability: 6 },
        pros: ['100% electrically insulating and acid-proof', 'Fast local hobby laser cutting'],
        cons: ['Acrylic stress-cracks around over-tightened M3 flange bolts and creeps under warm 24V motor heat', '6 mm thickness reduces M3×16 bolt thread engagement'],
        verdict: 'Avoid acrylic under vibrating 24V motors; Delrin/POM works if thicker bolts (M3×20) are used.'
      },
      {
        name: 'Hand-Drilled 100×50 mm PVC Downpipe Box Deck (Legacy v1)',
        selected: false,
        costDelta: '-$22 AUD (-69%)',
        scores: { cost: 10, reliability: 5, serviceability: 5, compactness: 6, durability: 6 },
        pros: ['Bunnings off-the-shelf material (~$10)'],
        cons: ['Drilling 20× Ø30 mm + 40× Ø3.5 mm holes manually takes hours and risks cracking thin PVC wall', '50 mm box height steals precious vertical clearance between pumps and well tees'],
        verdict: 'Retired — 3 mm flat metal plate frees 47 mm of vertical height and eliminates hours of drilling.'
      }
    ]
  },
  {
    id: 'L0-05',
    tier: 0,
    parentId: 'L1-03',
    childrenIds: [],
    title: 'Direct Backplate Slotted 304SS L-Brackets (×7 total)',
    subtitle: 'Heavy-duty 3.0 mm 304 stainless steel gusseted angle brackets supporting the pump deck (×3) and twin PVC collar plates (×4)',
    domain: 'Wet Cabinet',
    category: 'Pump Deck',
    renderFile: 'l0_05.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'pumpBrackets',
    dxfKey: null,
    qty: '7 pcs (3× Pump + 4× PVC)',
    dims: '56–80 H × 22 W × 76–80 D × 3.0 T mm',
    material: '3.0 mm Brushed 304 Stainless Steel + M5/M4 SS Fasteners',
    datum: 'Pump X = -126, 0, +126 · PVC X = ±126 mm · Z = 17..95 mm',
    unitCostAud: '~$20 AUD (set of 7)',
    useCase: 'Transfers cantilevered shelf bending moments directly into the 2.0 mm galvanized backplate without relying on flex-prone plastic TS35 DIN rail clips, while maintaining the exact 20 mm rear wiring clearance standoff behind the flat plates.',
    specs: [
      ['Material & Gauge', '3.0 mm 304 stainless steel with stiffening side gusset'],
      ['Pump Deck Allocation', '3× brackets @ X = -126, 0, +126 mm (Y = 112 mm)'],
      ['PVC Stack Allocation', '4× brackets @ X = ±126 mm on Low (Y=262) & High (Y=314) plates'],
      ['Standoff Block', '20 mm rear spacer maintaining Z = 37.0 mm plate datum'],
      ['Fasteners', 'M5 backplate bolts + M4 plate clamp bolts w/ Nylocs']
    ],
    dfmNotes: [
      'Slotted vertical legs allow ±6 mm fine leveling before final torque.',
      'Install M4 truss/button-head bolts underneath the pump plate where brackets sit between pump columns so bolt heads clear pump flanges.'
    ],
    alternatives: [
      {
        name: 'Direct Backplate 3.0 mm 304SS Gusseted L-Brackets (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$20 AUD for 7)',
        scores: { cost: 9, reliability: 10, serviceability: 9, compactness: 9, durability: 10 },
        pros: ['Zero cantilever bounce — 5× stiffer than plastic DIN clips', 'Eliminates two full TS35 DIN rails and 6 green rail clips from BOM'],
        cons: ['Requires drilling 14 holes in the galvanized backplate'],
        verdict: 'Major mechanical upgrade over legacy DIN-rail-hung shelves.'
      },
      {
        name: 'Legacy TS35 DIN Rail + Green Plastic Clip + Slotted L-Bracket Combo',
        selected: false,
        costDelta: '+$28 AUD (+140%)',
        scores: { cost: 6, reliability: 6, serviceability: 8, compactness: 7, durability: 6 },
        pros: ['Allows sliding brackets horizontally along DIN rails without redrilling'],
        cons: ['Plastic clips flex 3–5 mm at the front edge of a 150 mm deep plate under push loads', 'Adds unnecessary DIN rail hardware stackup depth'],
        verdict: 'Retired for structural shelves; TS35 rail kept strictly for lightweight Rail 3 wiring terminals.'
      },
      {
        name: 'Machined Aluminium Billet 20×20 mm Angle Extrusion Bar (Full 320 mm Width)',
        selected: false,
        costDelta: '+$14 AUD (+70%)',
        scores: { cost: 8, reliability: 9, serviceability: 8, compactness: 9, durability: 9 },
        pros: ['Continuous support lip along entire 320 mm rear plate edge'],
        cons: ['Blocks rear wire pass-through gap directly behind the plate unless notched'],
        verdict: 'Discrete L-brackets intentionally leave wide open gaps for pump motor wire exit.'
      }
    ]
  },
  {
    id: 'L0-06',
    tier: 0,
    parentId: 'L1-04',
    childrenIds: [],
    title: 'Kamoer NKP-DA-S10B 24V Brushed DC Motor & Octagonal Flange',
    subtitle: 'Ø29×44 mm 24V DC permanent-magnet brushed gear/direct motor with insulated red/black spade boots & PA66 octagonal flange',
    domain: 'Wet Cabinet',
    category: 'Pump Deck',
    renderFile: 'l0_06.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'pumpMotors',
    dxfKey: null,
    qty: '20 pcs (10 IN + 10 OUT)',
    dims: 'Motor Ø29.0 × 44.0 H · Flange 54.4 × 32.0 × 3.0 mm',
    material: 'Zinc-Plated Steel Can · PA66 Octagonal Flange · Brass Spades',
    datum: 'Protrudes UP above Pump Plate: Y = 115..159 mm',
    unitCostAud: '~$11 AUD / complete pump',
    useCase: 'Drives each planetary peristaltic head at steady 24V DC torque (~85 mL/min flow) while drawing only ~205 mA (~5 W)—allowing thin 22 AWG hookup wiring through the dry umbilical with minimal I²R voltage drop. Mounted upward into the dry air pocket above the plate so any pump-head leak falls away from the windings.',
    specs: [
      ['Supply Voltage', '24V DC nominal (operates 18–24V; PWM speed-trimmable via MOSFET)'],
      ['Running Current', '~205 mA continuous (~5.0 W) · ~0.8–1.2 A brief startup inrush'],
      ['Motor Can', 'Ø29.0 mm × 44.0 mm height (passes cleanly through Ø30.0 mm plate hole)'],
      ['Flange Pitch', '48.5 mm (±24.25 mm) M3 through-holes on octagonal PA66 collar'],
      ['Terminals', 'Dual 4.8 mm male brass spades w/ red (+) & black (-) insulated boots'],
      ['Rated Brush Life', '~800–1,200 operating hours (5+ years at typical 5 min/day dosing)']
    ],
    dfmNotes: [
      'Always stagger pump startups by 250–500 ms (or sequence 1–4 pumps max) so combined inrush stays safely beneath the 6A Surface 15V PSU limit.',
      'Wire a 1N4007 or 1N5822 flyback diode across every motor channel to clamp inductive kickback.'
    ],
    alternatives: [
      {
        name: '24V DC Brushed Kamoer NKP-DA-S10B Motor (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$11 AUD ea)',
        scores: { cost: 10, reliability: 8, serviceability: 9, compactness: 10, durability: 8 },
        pros: ['Tiny Ø29 mm diameter lets 20 pumps pack tightly on 58×34 mm grid', '24V halves current vs 12V, reducing umbilical wire gauge & MOSFET heat'],
        cons: ['Carbon brushes wear over >1,000 continuous hours', 'Requires external flyback diode and staggered inrush control'],
        verdict: 'Sweet spot of compact size, price, and electrical efficiency for 20-channel rigs.'
      },
      {
        name: '12V DC Variant (Kamoer NKP-DC-S10B)',
        selected: false,
        costDelta: '$0 AUD (same price)',
        scores: { cost: 10, reliability: 8, serviceability: 9, compactness: 10, durability: 8 },
        pros: ['Eliminates the 15V→24V boost converter (runs via XL4015 buck)'],
        cons: ['Doubles running current to ~420 mA/pump (4× I²R cable heating in 22-core umbilical)'],
        verdict: '24V is superior electrically when bundling 20 pump returns through one narrow cable gland.'
      },
      {
        name: 'Brushless BLDC Peristaltic Motor (Kamoer NKP-BLDC)',
        selected: false,
        costDelta: '+$420 AUD (+190% for 20)',
        scores: { cost: 4, reliability: 10, serviceability: 9, compactness: 9, durability: 10 },
        pros: ['5,000–10,000 hr brushless lifespan; minimal EMI commutator noise'],
        cons: ['3× unit cost ($32+ each) and extra PWM speed-control wire per pump'],
        verdict: 'Upgrade path only for 24/7 continuous industrial dosing, unnecessary for intermittent daily batches.'
      }
    ]
  },
  {
    id: 'L0-07',
    tier: 0,
    parentId: 'L1-04',
    childrenIds: [],
    title: 'Kamoer Blue 3-Roller Peristaltic Pump Head (Silicone U1–U8 / Norprene U9–U10)',
    subtitle: 'Ø32×21 mm snap-tab cobalt PC/ABS head housing a 3-roller rotor, S10 silicone (U1–U8) or Norprene/Viton acid cartridge (U9–U10 pH) & PP/PVDF barbs',
    domain: 'Wet Cabinet',
    category: 'Pump Deck',
    renderFile: 'l0_07.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'pumpHeads',
    dxfKey: null,
    qty: '20 pcs (16 Silicone + 4 Norprene/Viton pH)',
    dims: 'Ø32.0 × 21.0 H mm (31 mm incl. barbs)',
    material: 'Cobalt PC/ABS · Silicone (U1–U8) · Norprene/Santoprene/Viton & PP/PVDF (U9–U10 pH)',
    datum: 'Hangs DOWN below Pump Plate: Y = 85..112 mm (Ports ±5.5 mm X)',
    unitCostAud: '~$5.50 AUD / spare head (Norprene +$3)',
    useCase: 'Creates positive-displacement peristaltic pumping where chemical fluid contacts strictly the internal squeeze tube—never bearings, gears, or shafts—while roller occlusion prevents back-siphoning when power drops. Channels U1–U8 run platinum-cured silicone for mineral A/B salts, while strong pH Down (phosphoric/nitric/sulfuric acid) and pH Up (KOH) channels U9–U10 strictly run Norprene/Santoprene/Viton cartridges with PP/PVDF barbs (zero POM/acetal or brass). Two side snap tabs let an operator swap any head in 5 seconds.',
    specs: [
      ['Roller Architecture', '3-roller planetary occlusion assembly on Ø3.2 mm shaft'],
      ['U1–U8 Tube Cartridge', 'S10 Platinum Silicone (3×5 mm) — mineral salts & trace nutrients'],
      ['U9–U10 pH Cartridge', 'Norprene / Santoprene / PharMed BPT / Viton + PP/PVDF barbs (zero POM/brass)'],
      ['Flow Capacity', '~75–85 mL/min @ 24V DC (self-priming >2 m suction lift)'],
      ['Fail-Closed Shutoff', 'Occluded roller pinches tube closed when stopped (zero siphon)']
    ],
    dfmNotes: [
      'Stock 4 spare blue heads/cartridges (2 silicone + 2 Norprene/Viton) — preventative swaps take < 5 minutes via the snap tabs.',
      'Never run standard silicone or POM/acetal barbed collars on concentrated phosphoric/nitric/sulfuric acid or KOH channels (U9–U10): swap both the squeeze loop and barb stubs to Norprene/Viton + PP/PVDF.'
    ],
    alternatives: [
      {
        name: 'Hybrid Kamoer S10B Heads: Silicone (U1–U8) + Norprene/Viton & PP/PVDF (U9–U10 pH) (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$4.50–$8.50 spare)',
        scores: { cost: 9, reliability: 10, serviceability: 10, compactness: 10, durability: 10 },
        pros: ['Tool-free 5-second snap-off cartridge maintenance', 'Survives concentrated pH acid & KOH long-term without swelling or cracking POM barbs', 'Peristaltic occlusion gives intrinsic zero-siphon fail-safety'],
        cons: ['Opaque beige/black Norprene tube on U9–U10 hides air bubbles inside the head itself (verified by EPT flow sensor)'],
        verdict: 'Locked baseline — satisfies Goal 6 strong-pH chemical durability and Goal 11 5-minute servicing.'
      },
      {
        name: 'All-20 Channels Upgraded to PharMed BPT / Norprene Cartridges',
        selected: false,
        costDelta: '+$52 AUD (remaining 16 heads)',
        scores: { cost: 8, reliability: 10, serviceability: 10, compactness: 10, durability: 10 },
        pros: ['10× longer peristaltic flex life (>2,000 hrs) across every single channel and uniform spare stock', 'Drops straight into existing Kamoer blue heads with zero CAD changes'],
        cons: ['Slightly lower flow (~10%) due to stiffer wall'],
        verdict: 'Strongly recommended fleet upgrade since budget is secondary to zero-mess reliability.'
      },
      {
        name: '6-Roller Micro-Pulsation Precision Head',
        selected: false,
        costDelta: '+$95 AUD (for 20)',
        scores: { cost: 6, reliability: 8, serviceability: 9, compactness: 10, durability: 7 },
        pros: ['Ultra-smooth laminar discharge with minimal pulsation'],
        cons: ['Cuts flow rate by ~35% and doubles roller compression cycles (halving tube life)'],
        verdict: 'Unnecessary here because dosing accuracy comes from the DN25 volumetric float wells.'
      }
    ]
  },
  {
    id: 'L0-08',
    tier: 0,
    parentId: 'L1-04',
    childrenIds: [],
    title: 'M3×16 mm 304SS Bolts, Flat Washers & Blue Nyloc Nuts',
    subtitle: '40 fastener sets clamping all 20 octagonal pump flanges vibration-proof onto the 3.0 mm flat laser-cut pump plate',
    domain: 'Wet Cabinet',
    category: 'Pump Deck',
    renderFile: 'l0_08.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'pumpHardware',
    dxfKey: null,
    qty: '40 sets (2 per pump)',
    dims: 'M3 × 16 mm · Washer Ø7.6×0.8 · Nut 5.5 mm AF DIN 985',
    material: '304 Stainless Steel (A2-70) + Blue Nylon-66 Prevailing-Torque Ring',
    datum: 'Pump Plate Top Face Y = 115..120 mm · ±24.25 mm from each pump',
    unitCostAud: '~$12 AUD (pack of 50)',
    useCase: 'Locks every Kamoer pump flange permanently tight against continuous 24V brushed-motor vibration without threadlocker mess. Switching from the legacy 50 mm PVC downpipe deck to the 3.0 mm flat laser-cut plate shortened these bolts from M3×60 mm down to crisp, stiff M3×16 mm sets.',
    specs: [
      ['Bolt Spec', 'M3 × 16 mm 304SS pan/socket cap screw (inserted upward from flange)'],
      ['Lock Nut Spec', 'DIN 985 M3 Nyloc (5.5 mm across-flats hex, blue nylon collar)'],
      ['Washer', 'DIN 125 M3 flat washer (Ø7.6 OD × 0.8 mm) distributes load on Al plate'],
      ['Service Wrench', 'Matched directly to wall-mounted 90° mini bit ratchet (5.5 mm socket)'],
      ['Clearance Above Nut', '40+ mm open space up to rear-row well tees']
    ],
    dfmNotes: [
      'Snug Nylocs just until the PA66 pump flange seats flush (do not over-torque >0.6 N·m or plastic flange ears can crack).',
      'Always use a dab of Tef-Gel or anti-seize if mating 304SS screws into 304SS nuts at high speed to prevent stainless galling.'
    ],
    alternatives: [
      {
        name: 'M3×16 mm 304SS Bolts + Washers + Blue DIN 985 Nylocs (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$12 AUD)',
        scores: { cost: 10, reliability: 9, serviceability: 8, compactness: 9, durability: 10 },
        pros: ['Vibration-proof prevailing torque — never backs off over years of motor buzz', 'Standard 5.5 mm hex fits onboard mini ratchet cleanly'],
        cons: ['Requires holding screw head below plate while turning nut above (two-handed)'],
        verdict: 'Dirt-cheap, zero-slip, and completely corrosion-proof.'
      },
      {
        name: 'PEM Self-Clinching M3 Studs Pressed into Aluminium Plate',
        selected: false,
        costDelta: '+$48 AUD (+400%)',
        scores: { cost: 5, reliability: 10, serviceability: 10, compactness: 10, durability: 9 },
        pros: ['True one-handed pump swaps from underneath without touching the top of the plate!'],
        cons: ['Requires arbor press or Ferracut PEM insertion fee ($1.20/stud × 40)'],
        verdict: 'Awesome production ergonomic upgrade if ordering hardware insertion from Ferracut.'
      },
      {
        name: 'M3 Knurled Captive Thumb Nuts w/ Nylon Washer',
        selected: false,
        costDelta: '+$22 AUD (+183%)',
        scores: { cost: 8, reliability: 7, serviceability: 10, compactness: 8, durability: 9 },
        pros: ['100% tool-free pump motor replacement'],
        cons: ['Larger Ø10 mm nut diameter tightens clearance near Ø29 mm motor cans; can vibrate loose without lock washer'],
        verdict: 'Nylocs + onboard 90° mini ratchet stay tighter and more compact.'
      }
    ]
  },
  {
    id: 'L0-09',
    tier: 0,
    parentId: 'L1-05',
    childrenIds: [],
    title: 'PVC Double-Collar Plates (×2 Identical — Ferracut 320×150×3 mm)',
    subtitle: 'Pair of identical flat laser-cut plates spaced 49 mm apart vertically guiding all 10 DN25 PVC wells, 10 M6 cal rods & 4 corner M6 tie-rods',
    domain: 'Wet Cabinet',
    category: 'PVC Stack',
    renderFile: 'l0_09.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'pvcLowPlate',
    dxfKey: 'pvc',
    qty: '2 identical pcs (order qty 2)',
    dims: '320 W × 150 D × 3.0 T mm · 24 holes each',
    material: '3.0 mm 5005-H34 Aluminium (alt: 304 SS)',
    datum: 'Low Y = 262.0 mm · High Y = 314.0 mm · Z = 37..187 mm',
    unitCostAud: '~$54 AUD (pair of 2)',
    useCase: 'Holds all 10 hollow DN25 PVC wells and their parallel M6 calibration rods strictly concentric and plumb via dual vertically separated planes—converting lateral push/pull forces during tubing maintenance into pure shear inside the 3 mm plates instead of snapping solvent-weld joints.',
    specs: [
      ['DXF File', 'cad/ferracut/pvc_column_plate_320x150.dxf (order Qty 2)'],
      ['Hole Inventory (each)', '24 holes: 10× Ø34.0 mm PVC + 10× Ø6.5 mm cal-rod + 4× Ø6.5 mm tie-rod'],
      ['Staggered 4-4-2 Grid', 'Row 0 (Z=64): ±96,±32 · Row 1 (Z=112): -88,-24,40,104 · Row 2 (Z=160): ±40'],
      ['Cal Rod Offset', '+21.0 mm X right of each well centerline (0.75 mm web)'],
      ['Tie-Rod Corners', 'X = ±148.0 mm · local Z = 12.0 & 138.0 mm (Ø6.5 mm)'],
      ['Collar Spacing', '49.0 mm air gap (adjustable 30–80 mm on M6 tie-rods)']
    ],
    dfmNotes: [
      'CRITICAL DFM NOTE: Ø34.0 mm PVC bore (R=17.0) + Ø6.5 mm M6 bore (R=3.25) at 21.0 mm pitch leaves a thin 0.75 mm metal web. If Ferracut flags web < material thickness, either bridge-cut into a keyhole slot or widen cal-rod offset to 24.5 mm (4.25 mm web) + update U-plate hole.',
      'Identical top & bottom plates cut tooling cost and guarantee perfect axial alignment.'
    ],
    alternatives: [
      {
        name: '2× Identical 3.0 mm Laser-Cut 5005-H34 Aluminium Collar Plates (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$54 AUD pair)',
        scores: { cost: 9, reliability: 10, serviceability: 9, compactness: 9, durability: 9 },
        pros: ['Zero bends, single DXF file (Qty 2), rock-solid dual-plane pipe alignment', 'Also captures each M6 calibration rod at two elevations so float stems never tilt'],
        cons: ['0.75 mm web between Ø34 and Ø6.5 holes requires laser-shop confirmation or keyhole merge'],
        verdict: 'Cleanest high-rigidity solution for holding 10 vertical cylinders accurately.'
      },
      {
        name: 'DFM-Widened 24.5 mm Cal-Rod Pitch Revision (4.25 mm Metal Web)',
        selected: false,
        costDelta: '$0 AUD (DXF parameter tweak)',
        scores: { cost: 10, reliability: 10, serviceability: 9, compactness: 9, durability: 10 },
        pros: ['Eliminates laser kerf burn-through completely (web > 1.4× plate thickness)', 'Higher tear-out strength around M6 cal-rod locknuts'],
        cons: ['Requires lengthening U-plate (`float_u_plate_45x25.dxf`) by +3.5 mm to 48.5 mm'],
        verdict: 'Best immediate DFM tweak if Ferracut auto-quoter warns on the 0.75 mm web.'
      },
      {
        name: '3D-Printed Split-Clamp PETG Collar Combs (×2)',
        selected: false,
        costDelta: '-$34 AUD (-63%)',
        scores: { cost: 10, reliability: 6, serviceability: 8, compactness: 8, durability: 5 },
        pros: ['Can clamp tightly around Ø33.5 PVC pipes with integrated pinch screws (no glue needed)'],
        cons: ['Exceeds 250 mm hobby print bed (needs dovetail splice); creeps in hot summer enclosures'],
        verdict: 'Good quick mockup for fit-checking before sending DXFs to Ferracut.'
      }
    ]
  },
  {
    id: 'L0-10',
    tier: 0,
    parentId: 'L1-05',
    childrenIds: [],
    title: 'Short M6 Threaded Tie-Rods, Washers & Blue Nylocs (×4 sets)',
    subtitle: 'Four 85 mm 304SS M6 corner tie-rods with 16× washers & blue Nyloc nuts joining strictly the upper twin PVC collar plates',
    domain: 'Wet Cabinet',
    category: 'PVC Stack',
    renderFile: 'l0_10.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'pvcTieRods',
    dxfKey: null,
    qty: '4 rods + 16 nut/washer sets',
    dims: 'M6 × 85 mm · Pitch 296 × 126 mm · 10 mm AF hex',
    material: '304 Stainless Steel All-Thread · DIN 985 Blue Nylocs & Washers',
    datum: 'X = ±148.0 mm · Z = 49.0 & 175.0 mm · Y = 248..333 mm',
    unitCostAud: '~$14 AUD',
    useCase: 'Rigidly couples the lower (Y=262) and upper (Y=314) PVC collar plates into a unified self-squaring box-truss cage—while stopping short above the pump deck so the pump plate below stays 100% independent and removable.',
    specs: [
      ['Cut Length', '85 mm (spans Y=248..333 mm with 14 mm nut engagement top & bottom)'],
      ['Corner Coordinates', '(±148, Z=49) & (±148, Z=175) inside 320×150 plate footprint'],
      ['Clamping Stack', '4× M6 washers + 4× blue Nylocs per rod (clamps both faces of both plates)'],
      ['Collar Spacing Adjust', 'Continuously tunable from 30 mm to 65 mm by spinning inner Nylocs']
    ],
    dfmNotes: [
      'Chamfer cut ends of M6 stainless all-thread on a bench grinder/file before threading Nylocs to avoid cross-threading or galling.',
      'Tighten the four corner rods on a flat workbench with a 49 mm spacer block between plates before installing the PVC pipes.'
    ],
    alternatives: [
      {
        name: '4× Short M6×85 mm 304SS Threaded Rods + 16× Nylocs (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$14 AUD)',
        scores: { cost: 10, reliability: 10, serviceability: 9, compactness: 9, durability: 10 },
        pros: ['Infinitely adjustable inter-plate gap from 30 to 65 mm', 'Double-nutting each plate locks the cage square without welding'],
        cons: ['Spinning 16 Nylocs along threaded rod takes ~5 minutes during initial build'],
        verdict: 'Cheapest, stiffest, and most field-adjustable collar-cage spacer system.'
      },
      {
        name: '4× Machined M6×50 mm Stainless Female-Female Hex Standoffs + 8× M6 Bolts',
        selected: false,
        costDelta: '+$18 AUD (+129%)',
        scores: { cost: 7, reliability: 10, serviceability: 10, compactness: 10, durability: 10 },
        pros: ['Instant 30-second assembly with guaranteed exact 50.00 mm parallel spacing', 'Clean smooth hex pillar look with zero exposed all-thread'],
        cons: ['Locks collar spacing permanently to exact standoff length'],
        verdict: 'Slickest aesthetic upgrade once your preferred 49–50 mm collar gap is finalized!'
      }
    ]
  },
  {
    id: 'L0-11',
    tier: 0,
    parentId: 'L1-06',
    childrenIds: [],
    title: 'Hollow DN25 Pressure PVC Metering Wells (×10)',
    subtitle: 'Ø33.5 OD × Ø27.0 ID × 105 mm PN18 white pressure PVC vertical volumetric cylinders with blue solvent-weld rings & Ø3.5 mm breather port',
    domain: 'Wet Cabinet',
    category: 'PVC Stack',
    renderFile: 'l0_11.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'pvcPipes',
    dxfKey: null,
    qty: '10 pcs (~1.1 m stock)',
    dims: 'Ø33.5 OD × Ø27.0 ID × 105.0 H mm (~60 mL vol)',
    material: 'AS/NZS 1477 PN18 White Pressure PVC-U',
    datum: 'Y = 256..361 mm · Staggered 4-4-2 across twin collar plates',
    unitCostAud: '~$8 AUD (1× 1.5 m Bunnings pipe)',
    useCase: 'Serves as an ultra-durable, chemically inert 60 mL measuring burette for each dosing channel (`0.573 mL/mm` bore constant). The Ø3.5 mm top atmospheric breather vent guarantees zero back-pressure airlock while filling and instant gravity break while draining.',
    specs: [
      ['Cross-Section Area', '572.6 mm² (Ø27.0 mm ID → 0.573 mL per mm water column height)'],
      ['Working Charge', '10–55 mL calibrated batch per cycle (up to 60 mL brim)'],
      ['Wall Thickness', '3.25 mm thick PN18 pressure wall (rigid & crack-resistant)'],
      ['Vent Port', 'Ø3.5 mm side atmospheric breather drilled 12 mm below top rim'],
      ['Plate Seal', 'Clear/blue PVC cement or neutral silicone bead at Ø34 mm collar bore']
    ],
    dfmNotes: [
      'Cut all 10 lengths square on a miter saw / pipe cutter to 105.0 ± 0.5 mm so top float clearance is uniform across U1–U10.',
      'Lightly chamfer inner top rim so M10 float bobs drop smoothly into the bore.'
    ],
    alternatives: [
      {
        name: 'White PN18 DN25 Pressure PVC Pipe (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$8 AUD total)',
        scores: { cost: 10, reliability: 10, serviceability: 9, compactness: 9, durability: 10 },
        pros: ['Costs under $1 per well; resists almost all hydroponic/pool acids, salts, and bases', 'Solvent-welds natively into standard 25×15 mm pressure reducers'],
        cons: ['Opaque wall hides meniscus from straight-on front view (must peek from above or trust float LED)'],
        verdict: 'Unbeatable chemical inertness and COTS plumbing compatibility.'
      },
      {
        name: 'Clear Schedule-40 Rigid PVC Sight Pipe (DN25 / 1" Nominal)',
        selected: false,
        costDelta: '+$48 AUD (+600%)',
        scores: { cost: 6, reliability: 9, serviceability: 10, compactness: 9, durability: 9 },
        pros: ['Crystal-clear direct visual verification of all 10 liquid meniscuses and float bobs from front door!', 'Still solvent-welds directly into grey pressure PVC reducers'],
        cons: ['Costs ~$45–$55 per meter in Australia; slightly bluish tint over years with strong oxidizers'],
        verdict: 'Best high-UX visual upgrade! Because the solid yellow ELDON door blocks sunlight, algae is not an issue.'
      },
      {
        name: 'Borosilicate 3.3 Glass Graduated Cylinders w/ Silicone Stoppers',
        selected: false,
        costDelta: '+$120 AUD (+1500%)',
        scores: { cost: 4, reliability: 8, serviceability: 8, compactness: 8, durability: 6 },
        pros: ['Laboratory-grade printed mL scale & 100% solvent/acid proof'],
        cons: ['Fragile during hose push-on servicing; cannot solvent-weld to PVC reducers'],
        verdict: 'Overkill and fracture risk inside a mechanical pump box.'
      }
    ]
  },
  {
    id: 'L0-12',
    tier: 0,
    parentId: 'L1-06',
    childrenIds: [],
    title: '25×15 mm Pressure PVC Reducers & 15 mm Female BSP Iron Adaptors',
    subtitle: 'Solvent-welded stepped bottom funnel transitioning each Ø33.5 mm DN25 well cleanly to a PTFE-sealed G1/2" female BSP thread',
    domain: 'Wet Cabinet',
    category: 'PVC Stack',
    renderFile: 'l0_12.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'pvcFittings',
    dxfKey: null,
    qty: '10 reducers + 10 adaptors',
    dims: 'Ø40.4 OD × 48 H mm stacked · 26.5 mm AF hex',
    material: 'PN18 Grey Pressure PVC-U · White PTFE Thread Seal Tape',
    datum: 'Y = 216..256 mm directly beneath each DN25 well',
    unitCostAud: '~$22 AUD (for 10 sets)',
    useCase: 'Funnels the wide Ø27 mm measuring column down to a centered G1/2" female threaded port with minimal dead volume so the OUT pump evacuates virtually 100% of every metered reagent charge cleanly while letting you unscrew any bottom dual-barb tee for servicing.',
    specs: [
      ['Top Socket', '25 mm pressure PVC solvent socket (mates Ø33.5 mm DN25 well)'],
      ['Bottom Thread', 'G1/2" (15 mm) parallel female BSP hex iron adaptor (26.5 mm AF)'],
      ['Sealing', 'Priming fluid + Type N blue solvent cement (top) + 4 wraps PTFE tape (bottom)'],
      ['Vertical Stack', '40 mm height from well bottom (Y=256) to tee seal face (Y=216)']
    ],
    dfmNotes: [
      'Hold 26.5 mm hex flats with an adjustable wrench while threading the dual-barb tee to exact 32° clocking—never twist against the PVC pipe wall.',
      'Use 3–4 tight wraps of white PTFE tape (or thicker yellow/pink gas PTFE) so the tee seals snug at the exact 32° angle without bottoming out.'
    ],
    alternatives: [
      {
        name: '25×15 mm Pressure PVC Reducer + 15 mm Female BSP Iron Adaptor (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$22 AUD for 10)',
        scores: { cost: 10, reliability: 9, serviceability: 9, compactness: 8, durability: 9 },
        pros: ['Available at every hardware store for ~$2.20/well', 'Conical internal taper funnels liquid cleanly down to tee with near-zero puddle'],
        cons: ['Adds ~40 mm vertical stack height underneath the lower PVC collar plate'],
        verdict: 'Zero-machining, leak-free, conical self-draining transition.'
      },
      {
        name: 'DN25 Solvent End-Cap Drilled & Tapped Directly to G1/4" or M10',
        selected: false,
        costDelta: '-$8 AUD (-36%)',
        scores: { cost: 10, reliability: 7, serviceability: 8, compactness: 10, durability: 8 },
        pros: ['Reclaims 28 mm of vertical clearance above pump motors'],
        cons: ['Flat end-cap floor traps a 1–2 mL puddle of reagent around edges; thin 4 mm PVC cap gives only 2–3 threads of bite'],
        verdict: 'Poor thread engagement and flat dead-volume floor compared to conical 25×15 reducer.'
      }
    ]
  },
  {
    id: 'L0-13',
    tier: 0,
    parentId: 'L1-06',
    childrenIds: [],
    title: '4-G1/2-4 PP/PVDF Horizontal Dual-Barb Tees (Clocked 32°, ×10)',
    subtitle: '49 mm span chemical-grade Polypropylene / PVDF G1/2" male BSP × dual 4 mm 3-ridge barbed tees clocked 32° (zero brass or POM on pH)',
    domain: 'Wet Cabinet',
    category: 'PVC Stack',
    renderFile: 'l0_13.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'pvcFittings',
    dxfKey: null,
    qty: '10 pcs (PP / PVDF on U9–U10 pH)',
    dims: '49.0 W × 21.0 Hex × 22.0 H mm · 4 mm 3-ridge barbs',
    material: 'Polypropylene (PP) / PVDF (Zero Brass, Zero POM/Acetal on pH) · PTFE Seal',
    datum: 'Y = 210.0 mm (51 mm above pump motors) · Yaw = -32°',
    unitCostAud: '~$16 AUD (for 10 PP/PVDF)',
    useCase: 'Connects both the IN pump discharge line (left barb) and OUT pump suction line (right barb) directly into the base of each DN25 metering well through a single compact fitting. Clocking every tee precisely to 32° steers the left barb into the rear Z-alley and the right barb into the front Z-alley. Specifying strictly Polypropylene (PP) or PVDF (never brass or POM/acetal, which hydrolyses in strong mineral acids) guarantees multi-year resistance across both hydroponic mineral salts and concentrated phosphoric/nitric/sulfuric pH Down & KOH pH Up.',
    specs: [
      ['Thread Port', 'G1/2" male BSP (21 mm AF hex shoulder, sealed with PTFE tape)'],
      ['Wetted Material', 'PP (U1–U8) · Virgin PP or PVDF strictly on strong pH acid/KOH (U9–U10)'],
      ['Prohibited Materials', 'Zero brass, mild steel, or POM/acetal in wetted acid/KOH flow paths'],
      ['Clocking Angle', '32° yaw (Left tip aims rear-left, Right tip aims front-right)'],
      ['Pump Motor Gap', '51.0 mm vertical clearance down to Kamoer motor tops (Y=159)']
    ],
    dfmNotes: [
      'Always slip an external stainless anti-kink spring guard + pinch clamp onto both tubing cuffs at the tee barbs (external non-wetted steel stays dry while internal PP/PVDF carries the acid).'
    ],
    alternatives: [
      {
        name: '4-G1/2-4 Virgin PP / PVDF Horizontal Dual-Barb Tee Clocked 32° (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$16 AUD for 10)',
        scores: { cost: 10, reliability: 10, serviceability: 9, compactness: 9, durability: 10 },
        pros: ['Impervious to strong phosphoric/nitric/sulfuric acids and concentrated KOH', '32° clocking naturally separates IN/OUT corridors with zero crossing'],
        cons: ['Requires tuning PTFE tape thickness to hit exact 32° when tightened'],
        verdict: 'Locked baseline — chemically bulletproof and zero-clash.'
      },
      {
        name: 'Standard Acetal (POM) or Nickel-Plated Brass Pneumatic Branch Tee',
        selected: false,
        costDelta: '+$40 AUD',
        scores: { cost: 6, reliability: 4, serviceability: 9, compactness: 9, durability: 3 },
        pros: ['360° swivel push-to-connect body speeds initial alignment'],
        cons: ['Fails Goal 6: mineral acids attack POM/acetal causing brittle stress-cracking and corrode brass/stainless grab-rings into toxic copper/zinc leachate'],
        verdict: 'Rejected — strictly prohibited on strong pH acid/KOH dosing channels.'
      }
    ]
  },
  {
    id: 'L0-14',
    tier: 0,
    parentId: 'L1-07',
    childrenIds: [],
    title: 'M10 Vertical Magnetic Reed Float Switches (×10)',
    subtitle: 'Polypropylene vertical liquid-level reed switches with M10 threaded mounting stem, Ø22 mm buoyant magnet bob & reversible NO/NC logic',
    domain: 'Wet Cabinet',
    category: 'PVC Stack',
    renderFile: 'l0_14.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'pvcFloats',
    dxfKey: null,
    qty: '10 pcs',
    dims: 'M10 Stem · Ø22 mm Bob · 56 mm Drop · 10 mm Trip',
    material: 'Polypropylene (PP) · Hermetic Glass Reed Switch · Magnet',
    datum: 'Centered in each DN25 well · Y = 315..390 mm (adjustable)',
    unitCostAud: '~$18 AUD (pack of 10)',
    useCase: 'Provides drift-free binary physical confirmation that a DN25 metering well has reached its exact target chemical volume. Completely passive dry-contact magnetic reed switch needs zero submerged power rails and interfaces cleanly to PCB 3’s RC-debounced MCP23017 inputs.',
    specs: [
      ['Body Material', 'Chemical-resistant molded polypropylene (PP) float & stem'],
      ['Radial Fit in DN25', 'Ø22 mm bob inside Ø27.0 mm PVC ID → 2.5 mm uniform annular gap'],
      ['Contact Rating', 'SPST dry reed contact (max 0.5A; carries <1 mA 3.3V logic here!)'],
      ['Logic Polarity', 'Reversible NO/NC by flipping the float bob upside-down on its clip'],
      ['Electrical Wiring', '2× 24 AWG PVC leads routed straight up to Rail 3 rear WAGO bank']
    ],
    dfmNotes: [
      'Wire as Normally-Closed (opening when FULL) or monitor fail-safe timeout so a broken float wire halts pumping immediately instead of overflowing the well!',
      'At <1 mA 3.3V logic current, gold-plated reed contacts last >10,000,000 cycles.'
    ],
    alternatives: [
      {
        name: 'M10 Polypropylene Vertical Magnetic Reed Float Switch (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$18 AUD for 10)',
        scores: { cost: 10, reliability: 9, serviceability: 10, compactness: 10, durability: 9 },
        pros: ['Ultra-cheap ($1.80 ea), impervious to clear/foamy/dark liquid optics', 'Drops straight through Ø27 mm bore and reverses NO/NC in 2 seconds'],
        cons: ['Moving bob can stick if heavy crystalline salt crusts build up on dry stem (rinse periodically)'],
        verdict: 'Simplest, cheapest, and most reliable point-level sensor in liquid automation.'
      },
      {
        name: '316 Stainless Steel M10 Vertical Float Switch',
        selected: false,
        costDelta: '+$68 AUD (+378%)',
        scores: { cost: 5, reliability: 9, serviceability: 10, compactness: 10, durability: 9 },
        pros: ['Handles high temperatures (>100°C) and organic solvents that soften PP'],
        cons: ['Corrodes in hydrochloric/phosphoric pH-Down acids (where cheap PP excels!)'],
        verdict: 'PP actually outperforms 316SS in acidic nutrient concentrates at 1/5th the price.'
      },
      {
        name: 'Optical Infrared Prism Point Level Sensor (SST / EPT FS-IR02)',
        selected: false,
        costDelta: '+$110 AUD (+611%)',
        scores: { cost: 5, reliability: 8, serviceability: 8, compactness: 10, durability: 9 },
        pros: ['Zero moving parts — immune to mechanical float sticking', 'Compact PSU/polysulfone dome'],
        cons: ['Requires 3-wire active 5V power (adds 10 conductors to Rail 3) and can false-trip on clinging air bubbles or thick soap droplets'],
        verdict: 'Best zero-moving-part backup for sticky/crystallizing concentrated salt channels.'
      }
    ]
  },
  {
    id: 'L0-15',
    tier: 0,
    parentId: 'L1-07',
    childrenIds: [],
    title: 'U-Slotted Float Mounting Plates (×10 — Ferracut 45×25×4.5 mm)',
    subtitle: 'Laser-cut 45×25 mm cantilever tabs with fixed-CW R5.25 mm open U-slot (for drop-in M10 float removal) & Ø6.5 mm M6 rod hole',
    domain: 'Wet Cabinet',
    category: 'PVC Stack',
    renderFile: 'l0_15.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'pvcFloats',
    dxfKey: 'uplate',
    qty: '10 pcs (Ferracut DXF)',
    dims: '45.0 L × 25.0 W × 4.5 T mm',
    material: '4.5 mm Rigid PVC Offcut / 3.0 mm 5005 Al / Acetal',
    datum: 'Well Top +6 mm + Float Cal Offset (-15..+25 mm)',
    unitCostAud: '~$10 AUD (for 10 laser/offcut)',
    useCase: 'Bridges the 21.0 mm center-to-center distance from each M6 calibration rod over the center of its DN25 metering well. Crucially, the open R5.25 mm U-slot at the tip lets you loosen the M10 float nut and slide the float switch sideways right out of the slot WITHOUT ever cutting or unplugging its sensor wires!',
    specs: [
      ['DXF File', 'cad/ferracut/float_u_plate_45x25.dxf (fixed CW -bulge arc)'],
      ['Hole-to-Slot Pitch', '21.0 mm exact match to PVC Collar Plate M6 cal-rod offset'],
      ['U-Slot Geometry', '6.4 mm entry throat opening into R5.25 mm (Ø10.5 mm) M10 seat'],
      ['M6 Rod Bore', 'Ø6.5 mm clearance hole at X = +21.0 mm (X=33.5 from left tip)'],
      ['Arc Fix Verified', 'Commit 5d5b3ed fixed CW DXF bulge sign so Ferracut imports cleanly']
    ],
    dfmNotes: [
      'Can be cut in 3.0 mm aluminium alongside the pump/PVC plates at Ferracut OR fabricated zero-cost from 4.5 mm flat PVC downpipe offcuts.',
      'Ensure M10 upper/lower nuts clamp solidly across the 15.7 mm shoulder behind the 6.4 mm entry throat.'
    ],
    alternatives: [
      {
        name: '45×25 mm Open U-Slotted Plate (Ferracut DXF / PVC Offcut) (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$10 AUD for 10)',
        scores: { cost: 10, reliability: 9, serviceability: 10, compactness: 10, durability: 9 },
        pros: ['Drop-in U-slot enables wire-intact float switch removal in 5 seconds', 'Simple flat 2D laser profile'],
        cons: ['Requires snug M10 nut tightening so float cannot slide laterally out the slot'],
        verdict: 'Thoughtful service-first mechanical detail.'
      },
      {
        name: 'Closed-Hole 45×25 mm Drilled Bar (No Open U-Slot)',
        selected: false,
        costDelta: '$0 AUD',
        scores: { cost: 10, reliability: 10, serviceability: 5, compactness: 10, durability: 10 },
        pros: ['Physically impossible for M10 stem to slip laterally even if nut loosens'],
        cons: ['Must unclip both float leads from Rail 3 WAGO terminals and thread wires out just to clean or swap a float'],
        verdict: 'Worse maintenance workflow; U-slot with locked M10 nuts never slips.'
      },
      {
        name: '3D-Printed Snap-Over DN25 Pipe Cap w/ Integrated M10 Boss',
        selected: false,
        costDelta: '-$6 AUD (-60%)',
        scores: { cost: 10, reliability: 7, serviceability: 7, compactness: 10, durability: 6 },
        pros: ['Eliminates the 10× M6 calibration rods and brass knurled nuts completely'],
        cons: ['Locks float switch to ONE fixed volume permanently — zero fine calibration adjustability!'],
        verdict: 'Loses the entire precision calibration mechanism of the dosing rig.'
      }
    ]
  },
  {
    id: 'L0-16',
    tier: 0,
    parentId: 'L1-07',
    childrenIds: [],
    title: 'M6×125 mm Calibration Rods, Brass Knurled & Wing Nuts (×10 sets)',
    subtitle: 'Tool-free 1.0 mm/turn (0.57 mL/turn) micrometer height adjusters riding parallel to every DN25 metering well',
    domain: 'Wet Cabinet',
    category: 'PVC Stack',
    renderFile: 'l0_16.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'pvcCalRods',
    dxfKey: null,
    qty: '10 sets (rod + brass nut + wing nut)',
    dims: 'M6 × 125 mm · Brass Knurl Ø16×9 mm · SS Wing Nut',
    material: '304 Stainless M6 Rod & Wing Nut · C36000 Machined Knurled Brass',
    datum: 'Well X + 21.0 mm · Passes through both PVC collar plates',
    unitCostAud: '~$17 AUD (for 10 sets)',
    useCase: 'Gives every single chemical channel an ultra-tactile, tool-free linear micrometer: spin the lower diamond-knurled brass thumb nut to raise or lower the float trip point by exactly 1.00 mm per full turn (`0.573 mL/turn`), then finger-tighten the upper stainless wing nut to lock calibration against vibration.',
    specs: [
      ['Thread Pitch', 'ISO Metric M6 × 1.00 mm (1 turn = 1.0 mm = 0.573 mL in DN25)'],
      ['Rod Length', '125 mm 304SS all-thread (guided vertically by BOTH PVC collar plates)'],
      ['Lower Adjuster', 'Ø16 mm diamond-knurled C36000 brass thumb nut (zero galling on SS!)'],
      ['Upper Lock', 'DIN 315 M6 304SS wing nut + Ø13 mm flat washer'],
      ['Adjustment Stroke', '40 mm (-15 to +25 mm nominal = ~23 mL tunable batch range)']
    ],
    dfmNotes: [
      'Pairing a BRASS knurled thumb nut on a 304 STAINLESS threaded rod is intentional metallurgy — dissimilar alloys completely prevent stainless-on-stainless thread galling during frequent hand adjustments!'
    ],
    alternatives: [
      {
        name: 'M6×125 mm 304SS Rod + Brass Knurled Thumb Nut + SS Wing Nut (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$17 AUD for 10)',
        scores: { cost: 10, reliability: 10, serviceability: 10, compactness: 9, durability: 10 },
        pros: ['Zero galling metallurgy (brass on 304SS) feels silky smooth by fingers', 'Exact 1.0 mm/turn metric pitch makes volumetric calibration trivial mental math'],
        cons: ['Exposed top thread tips sit ~15 mm above wing nut (add black silicone thread caps for sleekness)'],
        verdict: 'Pure mechanical delight — reliable, accurate, and zero tools needed.'
      },
      {
        name: 'Smooth Ø6 mm Stainless Guide Shaft + Knurled Thumbscrew Shaft Collar',
        selected: false,
        costDelta: '+$24 AUD (+141%)',
        scores: { cost: 7, reliability: 8, serviceability: 9, compactness: 9, durability: 10 },
        pros: ['Faster coarse vertical sliding across 40 mm range without spinning 40 turns'],
        cons: ['Loses repeatable 1.0 mm/turn screw indexing — harder to nudge dose by exactly +0.5 mL'],
        verdict: 'Threaded M6 pitch gives far finer repeatable dosing adjustments.'
      }
    ]
  },
  {
    id: 'L0-17',
    tier: 0,
    parentId: 'L1-08',
    childrenIds: [],
    title: 'Bottom Gland Bulkhead Plate & Wet/Dry Splash Dam (294×86 mm)',
    subtitle: 'Removable Ferracut bulkhead panel with 20× Ø8.5 mm fluid barb bores (10L IN / 10R OUT), 3× Ø13 mm dry cable ports & splash wall',
    domain: 'Wet Cabinet',
    category: 'Plumbing & Sensing',
    renderFile: 'l0_17.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'glandPlate',
    dxfKey: 'gland',
    qty: '1 pcs (Ferracut DXF)',
    dims: '294 W × 86 D × 4.5 T mm · 23 holes',
    material: '4.5 mm Rigid PVC / 3.0 mm 5005 Al + EPDM Perimeter Gasket',
    datum: 'Cabinet Floor Y = 4.0 mm · Center Z = 106.0 mm',
    unitCostAud: '~$18 AUD',
    useCase: 'Replaces the blank ELDON factory bottom gland plate with a cleanly partitioned 23-port fluid & cable manifold: Left 10 ports (IN from buckets), Right 10 ports (OUT to mixing column), and a raised splash-dammed Center Bay for the 3 dry braided electrical umbilicals.',
    specs: [
      ['DXF File', 'cad/ferracut/gland_bulkhead_294x86.dxf (23 laser holes)'],
      ['Left IN Array', '10× Ø8.5 mm (2×5 grid, X = -132..-44 @ 22 mm, Z = 90 & 118 mm)'],
      ['Right OUT Array', '10× Ø8.5 mm (2×5 grid, X = +44..+132 @ 22 mm, Z = 90 & 118 mm)'],
      ['Center Dry Ports', '3× Ø13.0 mm grommet holes @ X = -14, 0, +14 mm, Z = 74 mm'],
      ['Wet/Dry Divider', '52 × 16 × 4 mm raised PVC dam blocking floor drips from dry center']
    ],
    dfmNotes: [
      'Use 22 mm X × 28 mm Z spacing so an 11 mm deep-well socket spins every bulkhead barb nut freely without hitting neighbors.'
    ],
    alternatives: [
      {
        name: 'Ferracut 294×86 mm Multi-Port Gland Bulkhead Plate w/ Splash Dam (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$18 AUD)',
        scores: { cost: 10, reliability: 9, serviceability: 9, compactness: 10, durability: 9 },
        pros: ['Bolts straight onto ELDON’s existing bottom gland opening — zero cabinet floor cutting', 'Dedicated raised dam isolates dry center umbilicals from wet ports'],
        cons: ['Requires removing all 20 external hoses if pulling the entire gland plate out'],
        verdict: 'Factory-grade enclosure integration with zero steel metalworking.'
      },
      {
        name: 'Individual M16 / M20 Cable Glands Drilled Directly into Steel Floor',
        selected: false,
        costDelta: '+$25 AUD (+139%)',
        scores: { cost: 7, reliability: 7, serviceability: 5, compactness: 6, durability: 7 },
        pros: ['Off-the-shelf electrical wholesaler glands'],
        cons: ['20 individual glands will NOT physically fit in 294×86 mm; drilling 23 holes in painted steel invites rust'],
        verdict: 'Physically impossible at 20-channel density; dedicated bulkhead plate is mandatory.'
      }
    ]
  },
  {
    id: 'L0-18',
    tier: 0,
    parentId: 'L1-08',
    childrenIds: [],
    title: 'PP/PVDF Hex-Nut Barbed Bulkhead Fittings, Viton/EPDM O-Rings & Grommets',
    subtitle: '20× double-ended 4 mm stepped PP/PVDF bulkhead barbs (zero POM/brass on pH) + Viton/EPDM O-rings + 3× Ø13 mm dry umbilical grommets',
    domain: 'Wet Cabinet',
    category: 'Plumbing & Sensing',
    renderFile: 'l0_18.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'glandBarbs',
    dxfKey: null,
    qty: '20 fluid barbs (PP/PVDF) + 3 dry grommets',
    dims: '11 mm AF Hex · M8 Thread · Dual 4 mm 3-Ridge Barbs',
    material: 'Polypropylene (PP) / PVDF (Zero Brass/POM) · Viton/EPDM O-Rings',
    datum: 'Bulkhead Plate Y = 4.0 mm (Barbs protrude Y = -10..+15 mm)',
    unitCostAud: '~$38 AUD (set of 20 PP/PVDF + 3)',
    useCase: 'Provides watertight, mechanically anchored pass-through terminations at the floor of the wet cabinet so exterior chemical bucket hoses connect/disconnect cleanly below the box without transferring mechanical pull or bending strain to internal pumps or EPT sensors. All 20 fluid barbs use virgin Polypropylene (PP) or PVDF with Viton/EPDM O-rings—zero brass and zero acid-vulnerable POM/acetal—ensuring concentrated pH Down acid and KOH never crack or corrode a floor penetration.',
    specs: [
      ['Fluid Barbs', '20× M8 threaded double-barb pass-throughs (PP / PVDF on U9–U10 pH)'],
      ['Seal Interface', 'Viton (FKM) / EPDM compression O-ring seated under 11 mm AF hex flange'],
      ['Prohibited Materials', 'Zero brass, mild steel, or POM/acetal in aggressive pH paths'],
      ['Dry Grommets', '3× Ø13 mm bore / Ø17 mm OD rubber grommets for 12 mm PET sleeves']
    ],
    dfmNotes: [
      'Specify virgin PP or PVDF bulkhead barbs across all 20 ports (uniform spare stock) and fit Viton O-rings on U9–U10 acid channels for permanent chemical immunity.'
    ],
    alternatives: [
      {
        name: '20× PP/PVDF Double-Barb M8 Bulkhead Fittings + Viton/EPDM O-Rings (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$38 AUD)',
        scores: { cost: 10, reliability: 10, serviceability: 9, compactness: 10, durability: 10 },
        pros: ['Ultra-compact 11 mm AF hex packs 20 ports cleanly on 22 mm pitch', '100% immune to strong phosphoric/nitric/sulfuric acids and KOH'],
        cons: ['Detaching external lines requires pulling hose off barbed tail (5-min job; daily swaps happen at bucket QDs)'],
        verdict: 'Locked baseline — compact, chemically immune, and zero-leak.'
      },
      {
        name: 'CPC (Colder Products) PP/PVDF Valved Dry-Break Panel-Mount QDs (×20)',
        selected: false,
        costDelta: '+$490 AUD',
        scores: { cost: 3, reliability: 10, serviceability: 10, compactness: 6, durability: 10 },
        pros: ['1-click zero-drip dry-break disconnection of entire wet cabinet in 30 seconds!'],
        cons: ['Larger ~20 mm OD bezels crowd the 22 mm bulkhead pitch (require wider plate)'],
        verdict: 'We deploy PP/PVDF dry-break QDs directly at the GRILLSKÄR vessels where swaps happen frequently.'
      }
    ]
  }
];
