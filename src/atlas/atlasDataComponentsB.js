/**
 * Individual Component Isolation Dossiers — Part B (L0-19 through L0-36)
 * Covers Wet Cabinet Plumbing/Sensing/Electrical, Dry Cabinet PCBs/ESP/Air, and External Wall/Bench/Column.
 */

export const L0_COMPONENTS_B = [
  {
    id: 'L0-19',
    tier: 0,
    parentId: 'L1-09',
    childrenIds: [],
    title: 'Wall-Mounted 5-Slot Soft Silicone Hose Clips (×8 strips)',
    subtitle: 'Elastomeric charcoal 5-slot hose organizer combs mounted along left & right cabinet walls on 12.6 mm Z-pitch',
    domain: 'Wet Cabinet',
    category: 'Plumbing & Sensing',
    renderFile: 'l0_19.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'wallClips',
    dxfKey: null,
    qty: '8 strips (40 slots total)',
    dims: 'Each: 68 L × 18 W × 13 H mm · 12.6 mm slot pitch',
    material: 'Shore 55A Soft Molded Silicone + VHB / M3 Wall Backing',
    datum: 'Left X = -198.5 (Y=90,180) · Right X = +198.5 (Y=108,180)',
    unitCostAud: '~$14 AUD (pack of 8)',
    useCase: 'Holds all 20 vertical silicone risers strictly parallel along both cabinet sidewalls at an expanded 12.6 mm Z-pitch (upgraded from legacy 5.6 mm), creating a 25.2 mm staggered diagonal pitch so all 10 inline EPT flow sensors sit cleanly separated with 14+ mm air gaps and zero hose pinching.',
    specs: [
      ['Slot Spacing', '12.6 mm Z-pitch across Z = 48.0..161.4 mm (10 lines per wall)'],
      ['Grip Profile', 'Flexible elastomeric comb fingers grip Ø5.0 mm silicone OD without crushing'],
      ['Wall Footprint', '18 mm inward projection from X = ±198.5 mm (Tube center X = ±180 mm)'],
      ['Mounting', '3M VHB 5952 acrylic foam tape + optional stainless wall retainer tab']
    ],
    dfmNotes: [
      'Degrease RAL 1021 powder-coated inner sidewalls thoroughly with 99% isopropyl alcohol before sticking VHB-backed silicone clips so humidity never loosens adhesive.'
    ],
    alternatives: [
      {
        name: 'Soft 5-Slot Molded Silicone Cable/Hose Clips (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$14 AUD for 8)',
        scores: { cost: 10, reliability: 8, serviceability: 10, compactness: 9, durability: 8 },
        pros: ['1-finger snap-in / pull-out hose retention — zero tools or cut zip ties', 'Soft silicone cushions 3×5 mm hose walls against collapse and damps pump hum'],
        cons: ['Factory adhesive pads can creep in warm damp cabinets if wall isn’t solvent-prepped'],
        verdict: 'Fastest maintenance UX and zero hose crushing.'
      },
      {
        name: '3D-Printed TPU / PETG Screw-Mounted 10-Slot Comb Rails (×4)',
        selected: false,
        costDelta: '-$6 AUD (-43%)',
        scores: { cost: 10, reliability: 9, serviceability: 9, compactness: 9, durability: 8 },
        pros: ['Exact 12.60 mm parametric pitch printed as a single continuous 10-slot comb', 'Bolts mechanically or clips onto backplate ears (zero adhesive creep)'],
        cons: ['Rigid PETG teeth can pinch silicone if printed 0.3 mm undersize — print in 95A TPU'],
        verdict: 'Excellent zero-adhesive upgrade if you own a 3D printer with TPU filament.'
      },
      {
        name: 'Stainless 316 Rubber-Lined P-Clips on Vertical Slotted Strut Strip',
        selected: false,
        costDelta: '+$42 AUD (+300%)',
        scores: { cost: 5, reliability: 10, serviceability: 4, compactness: 7, durability: 10 },
        pros: ['Permanent mechanical retention impervious to heat, chemicals, or moisture'],
        cons: ['Must unbolt fasteners just to free a single tube; bulky hardware crowds 12.6 mm pitch'],
        verdict: 'Too slow to service for 20 dosing hoses.'
      }
    ]
  },
  {
    id: 'L0-20',
    tier: 0,
    parentId: 'L1-09',
    childrenIds: [],
    title: 'Inline EPT SZ Optical/Hall Barbed Water Flow Sensors (×10, PP/PVDF on pH)',
    subtitle: 'Compact barbed micro-flow pulse sensors staggered along the left UP wall riser with clear domes, LEDs & PP/PVDF wetted bodies on strong pH lines',
    domain: 'Wet Cabinet',
    category: 'Plumbing & Sensing',
    renderFile: 'l0_20.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'flowSensors',
    dxfKey: null,
    qty: '10 pcs (PP/PVDF bodies on U9–U10 pH)',
    dims: 'Ø10.4 Body · 16.5 H (31 mm incl. barbs) · 3-pin JST',
    material: 'PP / PVDF Wetted Body (Zero POM/Brass on pH) · Clear Dome · Green PCB',
    datum: 'Left Wall X = -180 mm · Staggered Y = 126 / 164 mm · Z = 48..161',
    unitCostAud: '~$52 AUD (set of 10)',
    useCase: 'Provides real-time independent flow confirmation on every IN dosing line—instantly flagging an empty source bucket, airlocked intake, ruptured squeeze tube, or failed pump motor within 2 seconds. Strong pH acid/KOH channels (U9–U10) strictly specify PP/PVDF/PSU wetted bodies (avoiding standard POM/acetal housings which hydrolyse in strong mineral acids).',
    specs: [
      ['Detection Method', 'Optical/Hall micro-impeller pulse train (~20–90 Hz @ 85 mL/min)'],
      ['Wetted Body Spec', 'PP/PVDF/PSU chemical-grade housings on U9–U10 strong pH acid/KOH (zero POM/brass)'],
      ['Supply & Signal', '5V_ISO DC · 3-wire JST pigtail (Red +5V, Yellow Pulse, Black GND_ISO)'],
      ['Staggered Pitch', 'Alternating Y = 126 & 164 mm on 12.6 mm Z-pitch → 14+ mm air gap'],
      ['Visual Telemetry', 'Built-in green LED pulses on every impeller rotation through clear dome']
    ],
    dfmNotes: [
      'Mount strictly vertically with flow direction arrow pointing UP along the left riser so entrained air bubbles purge upward cleanly rather than stalling the micro-impeller.',
      'Order PP/PVDF-body flow sensor variants (or clip-on optical bubble sensors) for U9–U10 concentrated acid/KOH lines.'
    ],
    alternatives: [
      {
        name: 'Inline EPT SZ Optical/Hall Barbed Sensors (PP/PVDF on pH) (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$52 AUD for 10)',
        scores: { cost: 9, reliability: 9, serviceability: 9, compactness: 10, durability: 9 },
        pros: ['Tiny footprint fits 10 units cleanly on the left cabinet wall with 14+ mm clearance', 'Live pulsing green LEDs give instant visual confirmation with zero multimeter'],
        cons: ['Miniature internal rotor needs intake mesh screens on crystalline salt buckets'],
        verdict: 'Best price-to-telemetry ratio for micro-flow fault detection (85 mL/min range).'
      },
      {
        name: 'Non-Invasive Clip-On Optical Bubble / Liquid-Presence Tube Sensors (×2 on U9–U10 or ×10)',
        selected: false,
        costDelta: '+$28 AUD (pH pair) / +$95 AUD (all 10)',
        scores: { cost: 6, reliability: 9, serviceability: 10, compactness: 8, durability: 10 },
        pros: ['Zero wetted parts, zero barb joints, zero chemical attack even in 85% phosphoric acid!'],
        cons: ['Detects liquid presence (wet vs dry) rather than moving pulse rate'],
        verdict: 'Prime drop-in alternative specifically for U9–U10 concentrated pH channels.'
      },
      {
        name: 'Pump Motor Current-Sense Telemetry (Zero Flow Hardware)',
        selected: false,
        costDelta: '-$35 AUD',
        scores: { cost: 10, reliability: 5, serviceability: 9, compactness: 10, durability: 9 },
        pros: ['Zero wetted sensors, zero extra wires into wet cabinet'],
        cons: ['Peristaltic motor current barely changes between pumping liquid vs air'],
        verdict: 'Rejected — real inline fluid confirmation is required.'
      }
    ]
  },
  {
    id: 'L0-21',
    tier: 0,
    parentId: 'L1-09',
    childrenIds: [],
    title: 'Hybrid Tubing Loops (3×5 Silicone U1–U8 + Norprene/Viton U9–U10 pH) & PP Barbs',
    subtitle: '~8.3 m silicone (U1–U8) + ~2.1 m Norprene/Santoprene/Viton acid tubing (U9–U10 pH) with virgin PP/PVDF elbows & 20× SS anti-kink springs',
    domain: 'Wet Cabinet',
    category: 'Plumbing & Sensing',
    renderFile: 'l0_21.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'tubing',
    dxfKey: null,
    qty: '~10.4 m hybrid tubing + PP/PVDF fittings + 20 springs',
    dims: '3.0 mm ID × 5.0 mm OD (1.0 mm wall)',
    material: 'Platinum Silicone (U1–U8) · Norprene/Santoprene/Viton (U9–U10 pH) · PP/PVDF · External 304SS Springs',
    datum: 'All 20 internal loops (Up L / Down R arch, 0 clashes)',
    unitCostAud: '~$44 AUD (incl. acid-safe Norprene/Viton & PP kit)',
    useCase: 'Forms all 20 continuous fluid pathways linking bulkhead barbs → EPT flow sensors → IN pumps → well tees → OUT pumps → exit bulkhead barbs. Channels U1–U8 use translucent 3×5 mm platinum silicone for standard hydroponic A/B mineral salts, while strong pH Down (phosphoric/nitric/sulfuric acid) and pH Up (KOH) channels U9–U10 strictly run acid/alkali-resistant Norprene / Santoprene / Viton tubing with virgin PP/PVDF elbows and joiners (zero brass, mild steel, or POM/acetal). External non-wetted 304SS helical spring guards reinforce tight bend radii.',
    specs: [
      ['U1–U8 Mineral Tubing', '3.0 mm ID × 5.0 mm OD platinum-cured translucent silicone (~8.3 m)'],
      ['U9–U10 Strong pH Tubing', '3.0×5.0 mm Norprene / Santoprene / Viton elastomer (~2.1 m + spares)'],
      ['Wetted Barbs & Elbows', 'Virgin PP / PVDF 4 mm stepped elbows & break joiners (zero POM/brass)'],
      ['External Bend Guard', '20× external non-wetted 304SS helical anti-kink springs at tees'],
      ['Pressure Drop', 'Negligible (<2.5 kPa @ 85 mL/min per 1D Darcy-Weisbach solver)']
    ],
    dfmNotes: [
      'Slip external stainless anti-kink coil springs onto the tubing BEFORE pushing cuffs onto the 32° PP/PVDF well tees.',
      'Color-tag U9 (pH Down Acid) and U10 (pH Up KOH) clearly so translucent silicone is NEVER accidentally fitted onto an aggressive pH channel during maintenance.'
    ],
    alternatives: [
      {
        name: 'Hybrid Silicone (U1–U8) + Norprene/Santoprene/Viton (U9–U10 pH) + All-PP/PVDF Barbs (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$44 AUD)',
        scores: { cost: 9, reliability: 10, serviceability: 10, compactness: 9, durability: 10 },
        pros: ['Full strong-acid & KOH chemical survival on U9–U10 with zero POM/brass failure points (Goal 6)', 'Translucent silicone on U1–U8 keeps visual bubble tracing effortless on mineral salts'],
        cons: ['Opaque amber/black Norprene on U9–U10 hides bubbles inside the hose itself (EPT sensor confirms flow)'],
        verdict: 'Locked baseline — zero-mess reliability and complete chemical compatibility.'
      },
      {
        name: 'All-10 Channels Upgraded to Norprene / Santoprene Elastomer + PP/PVDF',
        selected: false,
        costDelta: '+$38 AUD',
        scores: { cost: 8, reliability: 10, serviceability: 10, compactness: 9, durability: 10 },
        pros: ['Zero chance of mixing up tubing types during a future swap; zero gas permeability across all 10 channels'],
        cons: ['Opaque walls across all 10 lines'],
        verdict: 'Strong reliability upgrade if uniform single-SKU spare tubing is preferred.'
      },
      {
        name: 'FEP / PTFE Fluoropolymer Tubing (4×2 mm) w/ Flanged PVDF Compression Nuts',
        selected: false,
        costDelta: '+$145 AUD',
        scores: { cost: 4, reliability: 10, serviceability: 7, compactness: 9, durability: 10 },
        pros: ['100% chemically impervious to fuming mineral acids and solvents forever'],
        cons: ['Too stiff for tight 30 mm internal cabinet sweeps; does NOT grip push-on barbs (needs PVDF compression ferrules)'],
        verdict: 'Reserve for lab solvents; Norprene/Viton grips 4 mm PP/PVDF barbs cleanly without rigid ferrules.'
      }
    ]
  },
  {
    id: 'L0-22',
    tier: 0,
    parentId: 'L1-10',
    childrenIds: [],
    title: 'Rail 3 TS35×7.5 mm Slotted Steel DIN Rail (380 mm)',
    subtitle: 'Single surviving top-hat steel DIN rail mounted at the dry ceiling of the wet cabinet strictly for wiring terminal banks',
    domain: 'Wet Cabinet',
    category: 'Electrical & Wiring',
    renderFile: 'l0_22.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'rail3Din',
    dxfKey: null,
    qty: '1 pcs (380 mm cut)',
    dims: '380.0 L × 35.0 H × 7.5 D × 1.0 T mm',
    material: '1.0 mm RoHS Zinc-Plated Cold-Rolled Steel (EN 60715)',
    datum: 'Y = 446.0 mm · Z = 17.0..24.5 mm on Galvanized Backplate',
    unitCostAud: '~$6 AUD',
    useCase: 'Carries the dual-tier 90-conductor WAGO terminal carrier at the highest, driest elevation of the wet cabinet (Y=446 mm). After eliminating Rails 1 & 2 in favor of stiffer direct backplate L-brackets for the mechanical decks, Rail 3 remains as the clean, standard snap-on electrical spine.',
    specs: [
      ['Standard Profile', 'EN 60715 TS35×7.5 mm slotted top-hat DIN rail'],
      ['Slot Pattern', '14 × 5.2 mm oblong slots on 25 mm centers'],
      ['Mounting Span', '380 mm (fits cleanly inside 350 mm backplate + 15 mm side overhangs)'],
      ['Elevation Range', 'Parametric Y = 415..470 mm (446 mm default clears float wires below)']
    ],
    dfmNotes: [
      'Fasten at minimum 3 points along the 380 mm rail with M5 pan-head screws and spring washers into the galvanized backplate.'
    ],
    alternatives: [
      {
        name: 'Zinc-Plated Steel TS35×7.5 mm Slotted DIN Rail (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$6 AUD)',
        scores: { cost: 10, reliability: 10, serviceability: 10, compactness: 10, durability: 9 },
        pros: ['Universal industrial standard; snaps WAGO carriers, end clamps, or DIN blocks effortlessly', 'Eliminates lower Rails 1 & 2, simplifying BOM from 3 rails down to 1'],
        cons: ['Zinc coating can tarnish over years if exposed directly to acid vapors'],
        verdict: 'Dirt-cheap universal electrical mounting backbone.'
      },
      {
        name: 'Anodized Aluminium TS35×7.5 mm DIN Rail',
        selected: false,
        costDelta: '+$4 AUD (+67%)',
        scores: { cost: 9, reliability: 9, serviceability: 10, compactness: 10, durability: 10 },
        pros: ['Better corrosion resistance in humid wet cabinets; cuts cleanly with a hacksaw'],
        cons: ['Slightly softer lip edges if repeatedly snapping heavy steel clips'],
        verdict: 'Easy $4 upgrade if sourcing aluminium rail locally.'
      }
    ]
  },
  {
    id: 'L0-23',
    tier: 0,
    parentId: 'L1-10',
    childrenIds: [],
    title: 'WAGO-Style Isolated Lever Terminal Clips (×90 Conductors)',
    subtitle: 'Two staggered banks (50 rear sensor poles + 40 front pump poles) of transparent tool-free orange-lever spring-cage splices',
    domain: 'Wet Cabinet',
    category: 'Electrical & Wiring',
    renderFile: 'l0_23.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'rail3Clips',
    dxfKey: null,
    qty: '90 poles (50 rear + 40 front)',
    dims: 'Bank Width ≤364 mm · 2-Tier Staggered Carrier on Rail 3',
    material: 'Transparent Polycarbonate · Tin-Plated Copper · PA66 Orange Levers',
    datum: 'Rail 3 Y = 446 mm · Rear Z = 39 · Front Z = 59 mm',
    unitCostAud: '~$26 AUD',
    useCase: 'Creates a crisp, finger-operable field patchbay between every internal wet-cabinet device (20 pumps = 40 wires, 10 EPT flow sensors = 30 wires, 10 floats = 20 wires) and the rear dry umbilical harness—so replacing any faulty motor, flow sensor, or float takes 10 seconds with zero soldering, crimping, or screwdrivers.',
    specs: [
      ['Rear Sensor Bank', '50 poles (30× EPT flow sensor + 20× M10 float switch leads)'],
      ['Front Pump Bank', '40 poles (20× Kamoer 24V pump positive & negative leads)'],
      ['Conductor Range', '0.14–4.0 mm² (24–12 AWG solid, stranded, or fine-stranded)'],
      ['Contact Tech', 'Vibration-proof CAGE CLAMP spring tension (never loosens like screws)'],
      ['Test Access', 'Built-in probe test slot on every clip for live multimeter checks']
    ],
    dfmNotes: [
      'Use genuine WAGO 221-2411 inline lever nuts or DIN-carrier snap-in blocks (avoid unbranded knockoff levers with weak spring steel).',
      'Label banks U1–U10 clearly with heat-shrink/thermal strip above each 9-wire unit cluster.'
    ],
    alternatives: [
      {
        name: 'WAGO 221 Inline / Carrier Lever Terminal Clips (90 Poles) (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$26 AUD)',
        scores: { cost: 9, reliability: 10, serviceability: 10, compactness: 8, durability: 9 },
        pros: ['100% tool-free, gas-tight spring connection that handles mixed thin 26 AWG sensor + 20 AWG motor wire', 'Transparent body lets you visually confirm stripped copper depth'],
        cons: ['90 individual poles take up most of the 364 mm Rail 3 width across 2 tiers'],
        verdict: 'Unmatched servicing speed and vibration immunity.'
      },
      {
        name: 'Pluggable 5.08 mm / 3.81 mm Phoenix-Style Detachable Terminal Headers',
        selected: false,
        costDelta: '+$16 AUD (+62%)',
        scores: { cost: 8, reliability: 9, serviceability: 10, compactness: 10, durability: 9 },
        pros: ['Unplug an entire 10-pump bank in ONE pull rather than flipping 20 individual levers', 'Higher density (3.81 mm pitch fits 90 poles in one row)'],
        cons: ['Requires tiny screwdriver + bootlace ferrules for stranded wire; screw clamps can vibrate loose over years'],
        verdict: 'Best choice if you routinely pull out the entire wet backplate as a quick-swap cassette.'
      },
      {
        name: 'DIN-Rail WAGO TopJob S 2002 / Phoenix PT 2.5 Push-In Multi-Level Blocks',
        selected: false,
        costDelta: '+$95 AUD (+365%)',
        scores: { cost: 4, reliability: 10, serviceability: 8, compactness: 10, durability: 10 },
        pros: ['IEC industrial panel certification, built-in common jumper bars (+24V / GND_ISO)'],
        cons: ['Costs ~$120+ for 90 poles + jumpers + end plates'],
        verdict: 'Commercial panel-builder standard; WAGO 221 lever clips achieve equal reliability at 1/4 cost.'
      }
    ]
  },
  {
    id: 'L0-24',
    tier: 0,
    parentId: 'L1-10',
    childrenIds: [],
    title: 'Rear 3-Sub-Loom Wire Harness, 7× Grommets & Braided PET Sleeves',
    subtitle: 'Segregated 3-trunk dry rear chase harness (24V Motors / Flow / Floats) exiting through 3× 12 mm braided PET sleeves',
    domain: 'Wet Cabinet',
    category: 'Electrical & Wiring',
    renderFile: 'l0_24.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'wireHarness',
    dxfKey: null,
    qty: '1 harness + 7 grommets + 3 m PET sleeve',
    dims: 'Rear Chase Z = 9.5 mm · 3× Ø12 mm PET Exits @ X = -14, 0, +14',
    material: 'Silicone/PVC Hookup Wire · EPDM Grommets · Braided PET · Velcro Saddles',
    datum: 'Behind Galvanized Plate Z = 1.5..15.0 mm · Trunks X = -46, 0, +46',
    unitCostAud: '~$18 AUD',
    useCase: 'Keeps all 90 electrical conductors physically shielded behind the 2.0 mm galvanized backplate so zero wires drape through the wet pump/tubing zone, while segregating noisy 24V motor currents (Left trunk) spatially away from low-level flow pulses (Center trunk) and reed float leads (Right trunk).',
    specs: [
      ['Left Trunk (X=-46)', '24V DC Pump Power (2× common +24V + 20× low-side returns)'],
      ['Center Trunk (X=0)', '10× EPT Flow Sensor signals (shielded 5V_ISO, Pulse, GND_ISO)'],
      ['Right Trunk (X=+46)', '10× M10 Float Switch dry-contact pairs (white/grey twisted)'],
      ['Backplate Grommets', '7× Ø13 mm rubber grommets (2× pumps, 1× flow, 2× floats, 2× Rail 3)'],
      ['Umbilical Exit', '3× 12 mm black braided PET abrasion sleeves through center bulkhead']
    ],
    dfmNotes: [
      'Consolidate the 20 pump +24V wires into 2 common bank buses (10 IN + 10 OUT) at Rail 3 so the Dry→Wet pump umbilical drops from 40 cores down to just 22 cores!',
      'Similarly consolidate sensor VCC/COM rails at Rail 3 so the Wet→Dry sensor umbilical needs only 23 cores.'
    ],
    alternatives: [
      {
        name: 'Rear Backplate 3-Sub-Loom Harness + 7 Grommets + Braided PET Sleeves (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$18 AUD)',
        scores: { cost: 10, reliability: 9, serviceability: 8, compactness: 10, durability: 9 },
        pros: ['100% hidden clean-room front appearance; shielded from front-side fluid drips', 'Spatial EMI separation between 24V brushed motors and 3.3V/5V sensor lines'],
        cons: ['Tracing an individual trunk wire requires unbolting the backplate (mitigated by Rail 3 test points)'],
        verdict: 'Professional aerospace-inspired harness hygiene at DIY cost.'
      },
      {
        name: 'Single 48-Pin Industrial Heavy-Duty Multipole Connector (Harting Han / Aviation Plug)',
        selected: false,
        costDelta: '+$110 AUD (+611%)',
        scores: { cost: 4, reliability: 10, serviceability: 10, compactness: 9, durability: 10 },
        pros: ['Unlatch ONE IP65 lever hood to electrically disconnect the entire wet cabinet in 2 seconds!'],
        cons: ['Expensive crimp tooling + ~$115 mated Harting hood/insert; puts 24V motors and 5V sensors inside one connector shell'],
        verdict: 'Awesome upgrade if the wet box is ever detached seasonally; otherwise overkill.'
      }
    ]
  },
  {
    id: 'L0-25',
    tier: 0,
    parentId: 'L1-10',
    childrenIds: [],
    title: 'Wall-Mounted 90° 1/4" Mini Bit Ratchet (5.5 mm) & Terry Tool Clips',
    subtitle: 'Ultra-low-profile 26 mm head-height 90° bit ratchet with 5.5 mm AF hex socket clipped inside the right cabinet wall for M3 Nyloc pump swaps',
    domain: 'Wet Cabinet',
    category: 'Electrical & Wiring',
    renderFile: 'l0_25.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'wallTool',
    dxfKey: null,
    qty: '1 ratchet + 5.5 mm socket + 2 Terry clips',
    dims: '96 L × 26 mm Working Head Height · 5.5 mm AF Socket',
    material: 'Chrome-Vanadium Steel Ratchet · Blue Anodized Thumb Dial · Spring Steel Clips',
    datum: 'Right Inner Wall X = +189, Y = 305, Z = 176 mm',
    unitCostAud: '~$16 AUD',
    useCase: 'Solves the single tightest ergonomic service clearance in the entire wet box: reaching behind row-0 Kamoer motors (only 51 mm headroom beneath the well tees) to spin 5.5 mm AF M3 Nyloc pump flange nuts without ever removing the upper PVC well stack. Stored permanently on two spring-steel Terry clips inside the right cabinet wall so it is NEVER lost.',
    specs: [
      ['Working Head Height', '26.0 mm total (clears 51 mm pump-to-tee gap with 25 mm spare!)'],
      ['Socket Size', '5.5 mm AF hex (exact ISO match for M3 DIN 985 Nyloc lock nuts)'],
      ['Ratchet Mechanism', '72-tooth (5° swing arc) reversible thumb-dial micro ratchet'],
      ['Storage Clips', '2× spring-steel Terry clips holding handle flush at X=+189, Z=176 mm']
    ],
    dfmNotes: [
      'Even though the pump deck drops out via 3 L-brackets, keeping this 26 mm micro-ratchet clipped inside the door lets you swap a single faulty rear pump in-situ in 90 seconds.'
    ],
    alternatives: [
      {
        name: 'Onboard 90° 1/4" Mini Bit Ratchet + 5.5 mm Socket in Terry Clips (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$16 AUD)',
        scores: { cost: 10, reliability: 10, serviceability: 10, compactness: 10, durability: 10 },
        pros: ['Always right there inside the cabinet door — zero hunting in the garage toolbox', '5° fine-tooth arc turns rear M3 Nylocs smoothly inside narrow 51 mm vertical clearance'],
        cons: ['Still a manual fastener turn (unless upgrading plate to PEM studs)'],
        verdict: 'Chef’s-kiss practical engineering detail that pays off on day one of maintenance.'
      },
      {
        name: '5.5 mm Offset Ratcheting Ring Spanner',
        selected: false,
        costDelta: '-$4 AUD (-25%)',
        scores: { cost: 10, reliability: 9, serviceability: 8, compactness: 10, durability: 10 },
        pros: ['Even lower vertical height (~9 mm vs 26 mm)'],
        cons: ['Harder to seat onto an M3 nut recessed tightly between four Ø29 mm vertical motor cans than a slim cylindrical socket'],
        verdict: 'Mini bit ratchet + slim 5.5 mm socket reaches cleanly down between tight motor cans.'
      }
    ]
  },

  // --- DRY CABINET & RELAY CONTROLLER COMPONENTS (L0-26..L0-31) ---
  {
    id: 'L0-26',
    tier: 0,
    parentId: 'L1-11',
    childrenIds: [],
    title: 'PCB 1: Power & Galvanic Isolation Board (24V Boost + Iso 5V + ATO Fuses)',
    subtitle: '156×115 mm FR-4 power distribution board with 15V→24V 150W heatsinked boost, 6W isolated 5V DC-DC, 4× ATO fuses & vertical isolation slot',
    domain: 'Dry Cabinet',
    category: 'Power & Control',
    renderFile: 'l0_26.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '1 custom PCB + converters',
    dims: '156 W × 115 H × 36 D mm · 4× M3×12 brass standoffs',
    material: '1.6 mm FR-4 · Black Anodized Al Heatsink · Encapsulated DC-DC · ATO',
    datum: 'Dry Backplate Upper-Right: cx = +90, cy = 412, Z = 29 mm',
    unitCostAud: '~$55 AUD',
    useCase: 'Central power conditioning hub transforming the single 15V 6A Surface brick into regulated +24.0V pump power (Jaycar XC4609 150W boost), regulated +12.0V valve/relay power (XL4015 buck), and fully isolated +5.0V digital logic power (URB2405YMD-6WR3) across a physical milled copper air-gap.',
    specs: [
      ['24V Rail', 'Jaycar XC4609 150W boost (15V → 24.0V, 2.5A continuous, 90% eff.)'],
      ['Iso 5V Rail', 'URB2405YMD-6WR3 6W isolated DC-DC (1,500 VDC barrier, powers ESP32 + PCB 3)'],
      ['Bulk Caps', '1,000–2,200 µF (35–50V on 24V rail; 25V+ on 12V rail) absorbing inrush'],
      ['Fuse Protection', '4× ATO automotive blade fuses (Main 15V, 24V Boost, 12V Buck, 5V Iso)'],
      ['Galvanic Slot', 'Physical vertical milled barrier between GND_ISO (left) and GND_PWR (right)']
    ],
    dfmNotes: [
      'Star-wire 15V input in parallel to 24V boost, 12V buck, and 15V relay bus — NEVER cascade 24V down into 12V.',
      'Mount heatsink fins vertically along Y so natural convection rises cleanly inside the dry box.'
    ],
    alternatives: [
      {
        name: 'Custom PCB 1 (XC4609 Boost + URB2405 Iso 5V + 4× ATO Fuses) (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$55 AUD)',
        scores: { cost: 9, reliability: 9, serviceability: 9, compactness: 9, durability: 9 },
        pros: ['Clean single-board power hub running off one safe 15V ELV brick', 'Standard automotive ATO blade fuses with instant blown-element visibility'],
        cons: ['Requires dialing boost trimpot before connecting loads'],
        verdict: 'Clean, compact, safe multi-rail power architecture.'
      },
      {
        name: 'Dual MeanWell HDR-60-24 + HDR-15-5 Industrial DIN-Rail PSUs',
        selected: false,
        costDelta: '+$75 AUD (+136%)',
        scores: { cost: 6, reliability: 10, serviceability: 10, compactness: 7, durability: 10 },
        pros: ['Certified industrial efficiency, short-circuit hiccup protection, zero custom PCB soldering'],
        cons: ['Requires bringing 240V AC mains directly into the outdoor dry box (licensed sparky needed in AU)'],
        verdict: 'Only choose if 240V AC is already legally wired into the cabinet.'
      }
    ]
  },
  {
    id: 'L0-27',
    tier: 0,
    parentId: 'L1-12',
    childrenIds: [],
    title: 'PCB 2A/2B Hand-Soldered PC817 Drivers & 10-Dogbone Relay Controller',
    subtitle: '24× hand-soldered DIP-4 PC817 optocouplers straddling an unbroken galvanic moat driving 20× TO-220 MOSFETs & 4× relays (Hydro, 800 L, Mains Air-Gap, Air)',
    domain: 'Dry Cabinet',
    category: 'Power & Control',
    renderFile: 'l0_27.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '2 THT driver PCBs (2A/2B) + 10-DB relay module',
    dims: 'PCB 2A/2B: 160×125 · 10-DB Perfboard: 76.2×109.2 mm (30×43 holes)',
    material: 'FR-4 · 24× DIP-4 PC817 · 20× TO-220 MOSFET · 4–8× HK4100F Relays · 5.08 mm Terms',
    datum: 'Dry Mid Bay: cx = ±88, cy = 242, Z = 29 mm',
    unitCostAud: '~$84 AUD',
    useCase: 'Designed explicitly for hand-soldered through-hole assembly and 5-minute soldering-iron repair. Switches all 20 brushed 24V peristaltic pumps plus 4 relays (15 mm hydro dump NC valve, 800 L tactical tank NC valve, upstream potable mains air-gap NC valve, and diaphragm air pump) across a true zero-copper-crossing optical isolation moat using individual DIP-4 PC817 optocouplers, TO-220 MOSFETs, 1N4007/1N5822 flybacks, and 5.08 mm screw terminals.',
    specs: [
      ['Galvanic Moat', 'Unbroken copper break between GND_ISO and GND_PWR (zero shared GND)'],
      ['Optocouplers', '24× hand-soldered DIP-4 PC817 through-hole optos (~6–9 mA drive)'],
      ['4 Dedicated Relays', '15 mm Hydro Dump NC · 800 L Tactical NC · Upstream Mains Air-Gap NC · Air Pump'],
      ['Pump MOSFET Stage', '20× TO-220 logic-level N-MOSFETs + through-hole 1N5819 / 1N4007 flybacks'],
      ['10-Dogbone Relay Rev', '30×43 holes (76×109 mm) · TD62083AP DIP-18 + 720 Ω HK4100F coils'],
      ['Load Terminals', '5.08 mm through-hole screw terminals reinforced for 2.5–3 A loads']
    ],
    dfmNotes: [
      'Individual DIP-4 PC817 optocouplers cost cents and desolder/replace effortlessly with a basic hand iron if a field fault ever stresses one channel.',
      'Pre-solder check: Measure every HK4100F coil — MUST be ~720 Ω (0.2W sensitive H-coil, ~16.7 mA) when using series 5 mm dropper LEDs.'
    ],
    alternatives: [
      {
        name: 'Hand-Soldered DIP-4 PC817 Optos + TO-220 MOSFETs + 4–8× HK4100F Relays (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$84 AUD)',
        scores: { cost: 9, reliability: 10, serviceability: 10, compactness: 9, durability: 9 },
        pros: ['100% hand-solderable & repairable at home with zero SMD hot-air gear (Goal 14)', 'True physical air/copper moat eliminates ESP32 inductive crashes', 'MOSFETs give silent zero-wear pump switching; relays drive fail-closed NC valves & air pump'],
        cons: ['Slightly more solder joints than factory-assembled SMT modules'],
        verdict: 'Locked baseline — bulletproof isolation and effortless DIY repairability.'
      },
      {
        name: 'All-Relay 24-Channel Mechanical Switching (No MOSFETs)',
        selected: false,
        costDelta: '+$25 AUD',
        scores: { cost: 8, reliability: 7, serviceability: 8, compactness: 6, durability: 6 },
        pros: ['Uniform switching topology for every channel'],
        cons: ['24 mechanical relays click noisily, draw ~400 mA extra coil current, wear contacts under inductive arcing, and lose PWM speed trimming'],
        verdict: 'MOSFETs beat mechanical relays hands-down for unidirectional 24V DC pumps.'
      }
    ]
  },
  {
    id: 'L0-28',
    tier: 0,
    parentId: 'L1-12',
    childrenIds: [],
    title: 'PCB 3: Sensor Input & I2C Expander Hub (2× MCP23017 + RC Debounce)',
    subtitle: '156×115 mm hand-soldered GND_ISO logic board expanding ESP32 I2C into 32 RC-debounced digital inputs for floats, flow sensors & column pucks',
    domain: 'Dry Cabinet',
    category: 'Power & Control',
    renderFile: 'l0_28.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '1 custom THT PCB (2× MCP23017)',
    dims: '156 W × 115 H × 24 D mm · M3×12 brass standoffs',
    material: '1.6 mm FR-4 · 2× MCP23017-E/SP (DIP-28 Sockets) · THT RC Arrays · 5.08 mm Terms',
    datum: 'Dry Backplate Upper-Left: cx = -90, cy = 412, Z = 29 mm',
    unitCostAud: '~$32 AUD',
    useCase: 'Lives strictly on the clean `GND_ISO` side right beside the external ESP32 PVC pod’s M12 I2C entry gland—reading all 10 M10 reed floats, 10 EPT flow sensors, and 3 DN150 mixing-column capacitive sensors via hand-soldered through-hole RC low-pass debounce filters and interrupt-on-change (INTA/INTB) lines so the ESP32 local safety loop never misses a float trip or flow pulse.',
    specs: [
      ['Expanders', '2× Microchip MCP23017-E/SP (DIP-28 in turned-pin sockets, 32 I/O)'],
      ['Bus Interface', '400 kHz I2C (SDA, SCL, INTA/INTB, 5V_ISO/3.3V, GND_ISO)'],
      ['Hardware Filtering', 'Through-hole 10 kΩ / 100 nF RC debounce filters rejecting EMI chatter'],
      ['Address Strapping', 'Hardware A0–A2 jumper pins (0x20, 0x21; PCB 2A/2B use 0x22, 0x23)'],
      ['Protection', 'Series 1 kΩ + Schottky ESD clamping on every wet-box sensor wire']
    ],
    dfmNotes: [
      'Always use DIP-28 sockets for MCP23017 ICs — if a lightning surge or wiring short fries a GPIO bank, swap the $3 chip in 15 seconds.'
    ],
    alternatives: [
      {
        name: 'PCB 3 Socketed Dual MCP23017-E/SP I2C Hub w/ Through-Hole RC Debounce (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$32 AUD)',
        scores: { cost: 10, reliability: 9, serviceability: 10, compactness: 9, durability: 9 },
        pros: ['Native ESPHome / Arduino / Home Assistant first-class MCP23017 support', '100% through-hole DIP repairable in seconds'],
        cons: ['I2C bus requires keeping ESP32 pod wire short (<300 mm) and shielded'],
        verdict: 'Cleanest, most maintainable high-pin-count I/O architecture for ESP32.'
      },
      {
        name: 'Dedicated Local RP2040 / STM32 Sensor Coprocessor Over Isolated RS-485',
        selected: false,
        costDelta: '+$28 AUD',
        scores: { cost: 8, reliability: 10, serviceability: 6, compactness: 9, durability: 9 },
        pros: ['Counts high-frequency EPT flow pulses locally in hardware PIO with zero I2C overhead'],
        cons: ['Requires maintaining a second firmware codebase & custom UART protocol'],
        verdict: 'Only needed if running all 10 flow sensors simultaneously at high pulse rates.'
      }
    ]
  },
  {
    id: 'L0-29',
    tier: 0,
    parentId: 'L1-13',
    childrenIds: [],
    title: 'External DN50 PVC ESP32-WROOM-32 Local-Timer & Safety Pod',
    subtitle: 'Ø60×185 mm UV-stabilized DN50 PVC screw-cap pod housing the ESP32 owning fine local timers, local sensors & max-runtime safety cutoffs',
    domain: 'Dry Cabinet',
    category: 'Power & Control',
    renderFile: 'l0_29.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '1 pod + ESP32 + M12 gland',
    dims: 'Ø60.0 OD (Ø53.0 ID) × 185.0 H mm',
    material: 'UV-Stabilized DN50 PVC · Screw Cleanout Cap · M12 Gland · ESP32 DevKit',
    datum: 'Left of Dry Box: X = -265, Y = 295..480, Z = 55 mm (+125 mm door clear)',
    unitCostAud: '~$28 AUD',
    useCase: 'Solves the steel ELDON Faraday-cage RF blackout problem AND anchors the local half of the HA ↔ ESP32 orchestration split: Home Assistant owns schedules, recipes, remote UI, and Tapo P110 AC power switching, while this ESP32 owns deterministic fine local timers, real-time float/flow/column sensor polling, local max-runtime / max-dose safety interlocks (surviving Wi-Fi dropouts safely), and status reporting back to HA.',
    specs: [
      ['Firmware Role', 'Fine local timers, local float/flow/column reads, max-runtime watchdogs & HA telemetry'],
      ['Pipe Body', 'DN50 UV-stabilized PVC (Ø60 OD / Ø53 ID × 185 mm) + threaded cap'],
      ['Door Sweep Margin', '+125 mm clear behind fully opened 135° left-hinged door'],
      ['Link Cable', 'Short 5-wire shielded I2C + 5V_ISO via M12 IP66 gland at Y=412 mm'],
      ['Condensation Drain', 'Tiny Ø2 mm downward weep hole at bottom cap prevents moisture trap']
    ],
    dfmNotes: [
      'Orient the ESP32 onboard PCB trace antenna pointing UP into the upper air space beneath the plastic screw cap, furthest from the stainless pipe clamps.'
    ],
    alternatives: [
      {
        name: 'External DN50 PVC Screw-Cap RF Pod w/ Local-Watchdog ESP32 (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$28 AUD)',
        scores: { cost: 10, reliability: 10, serviceability: 10, compactness: 8, durability: 9 },
        pros: ['Zero RF coax loss, 10-second twist-cap USB access, deterministic local safety cutoffs even if Wi-Fi drops', 'Costs ~$12 in off-the-shelf PVC fittings'],
        cons: ['Protrudes 85 mm off left wall of upper dry box'],
        verdict: 'Locked baseline — robust local safety ownership with unattenuated Home Assistant Wi-Fi.'
      },
      {
        name: 'Internal ESP32-WROOM-32UE + IP67 Bulkhead SMA External Antenna',
        selected: false,
        costDelta: '+$24 AUD',
        scores: { cost: 8, reliability: 8, serviceability: 7, compactness: 10, durability: 8 },
        pros: ['Keeps all electronics inside the yellow cabinet with only a slim black whip outside'],
        cons: ['Tiny IPEX/U.FL coax pigtail snaps easily during servicing; slower USB reflashing'],
        verdict: 'Choose only if a completely flush cabinet side profile is essential.'
      }
    ]
  },
  {
    id: 'L0-30',
    tier: 0,
    parentId: 'L1-14',
    childrenIds: [],
    title: 'Tapo P110 Smart Plug (HA Cutoff) → Surface 15V 6A PSU & Wire Ducts',
    subtitle: 'Home Assistant-switched Tapo P110 (IP55 box) providing hard 240V AC fail-closed cutoff + wattage telemetry ahead of 15V 6A Surface PSU & 2× wire ducts',
    domain: 'Dry Cabinet',
    category: 'Power & Control',
    renderFile: 'l0_30.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '1 Tapo P110 (owned) + IP55 box + 1 PSU + 2× ducts',
    dims: 'PSU: 130×70×30 mm · Tapo P110 in IP55 Box · Ducts: 2× 336×25×30 mm',
    material: 'Tapo P110 · IP55 PC Box · UL94-V0 Brick · 304SS Cradle · Rigid PVC Ducts',
    datum: 'Tapo Upstream AC → Dry Lower-Left Bay: (-90, 80) · Ducts Y = 157 & 330 mm',
    unitCostAud: '~$72 AUD (Tapo P110 owned)',
    useCase: 'Pairs the already-purchased Tapo P110 smart plug (orchestrated by Home Assistant inside an IP55 weatherproof housing) strictly UPSTREAM of the double-insulated 90W 15V DC Surface Dock PSU—providing an independent hardware fail-closed 240V AC kill switch and live power-consumption watchdog while ensuring ONLY safe 15V Extra-Low-Voltage (ELV) enters the outdoor ELDON cabinet.',
    specs: [
      ['HA AC Cutoff', 'Tapo P110 smart plug (IP55 box) — hard 240V AC master kill + live W/A telemetry'],
      ['ELV PSU Rating', '15.0V DC @ 6.0A continuous (90W, Microsoft Model 1749) + 5A–6A ATO fuse'],
      ['Power Budget', 'Logic 3.5W + Air 6W + 1 Valve 4.5W + up to 10 Pumps @ 5.5W = ~69W (<90W)'],
      ['Fail-Closed Behavior', 'HA cuts Tapo P110 on fault/schedule end → NC valves auto-return closed & pumps halt'],
      ['Wiring Ducts', 'Upper (Y=330) separates PCB 1/3 logic; Lower (Y=157) routes 24V outputs']
    ],
    dfmNotes: [
      'Configure Tapo P110 power-on state to OFF after utility grid outage so a midnight power blink never leaves valves/pumps energized unattended.',
      'Verify 15V barrel polarity with a multimeter before wiring the 5A–6A inline ATO fuse; stagger pump starts 250–500 ms.'
    ],
    alternatives: [
      {
        name: 'Home Assistant + Tapo P110 (IP55 Box) → Surface 15V 6A ELV Brick + 2× Wire Ducts (Baseline)',
        selected: true,
        costDelta: 'Baseline (Tapo Owned)',
        scores: { cost: 10, reliability: 10, serviceability: 10, compactness: 9, durability: 9 },
        pros: ['Independent hardware 240V AC kill-switch + real-time watt anomaly detection via HA (Goal 8 & 13)', 'Keeps outdoor ELDON cabinets 100% ELV (≤24V DC, zero mains shock hazard)'],
        cons: ['90W PSU ceiling requires sequencing pumps rather than firing all 20 at once'],
        verdict: 'Locked baseline — dual-layer safety combining HA master AC cutoff with safe ELV outdoor wiring.'
      },
      {
        name: 'IP67 MeanWell HLG-120H-24A Waterproof Brick (24V 5A 120W) Behind Tapo P110',
        selected: false,
        costDelta: '+$65 AUD',
        scores: { cost: 6, reliability: 10, serviceability: 9, compactness: 8, durability: 10 },
        pros: ['7-year industrial outdoor warranty, native 24V eliminates boost converter completely'],
        cons: ['Higher cost and requires waterproof 240V AC input plug/conduit'],
        verdict: 'Strong future upgrade if replacing the Surface 15V brick later.'
      }
    ]
  },
  {
    id: 'L0-31',
    tier: 0,
    parentId: 'L1-14',
    childrenIds: [],
    title: 'Vibration-Isolated Diaphragm Air Pump, M20 Breather & Anti-Siphon Loop',
    subtitle: 'Compact 6W diaphragm aerator on 4× EPDM rubber feet with M20 stainless filtered intake breather & Y=545 mm check-valve loop',
    domain: 'Dry Cabinet',
    category: 'Power & Control',
    renderFile: 'l0_31.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '1 air pump + 1 breather + 1 check-valve set',
    dims: 'Air Bay: 150×108 mm · Loop Peak Y = 545 mm',
    material: 'PA66/Metal Pump · EPDM Feet · 316SS Sintered M20 Breather · Silicone',
    datum: 'Dry Lower-Right Bay: (+88, 78) · Breather Bottom X=+145 mm',
    unitCostAud: '~$40 AUD',
    useCase: 'Pumps clean filtered air down to the bottom air-stone sparge lance of the external DN150 mixing column to rapidly homogenize dosed chemicals in 15–30 seconds without any moving submerged impeller. The M20 sintered breather lets clean air into the IP66 box so the pump never pulls a vacuum, while the dual-redundant check valve + elevated gooseneck blocks water back-siphoning into the electronics.',
    specs: [
      ['Power Draw', '~6.0 W @ 12V/24V DC switched via isolated relay on PCB 2B'],
      ['Vibration Isolation', '4× soft EPDM rubber grommet feet prevent steel enclosure drumming'],
      ['Intake Breather', 'M20 316SS sintered bronze/steel dust-proof breather gland at Y=0'],
      ['Backflow Defense', 'Inline duckbill/spring check valve + silicone loop rising to Y=545 mm']
    ],
    dfmNotes: [
      'Route the silicone airline UP above the top cap of the DN150 mixing column before descending to the air stone — physical gravity break guarantees dry electronics even if the check valve ever weeps.'
    ],
    alternatives: [
      {
        name: 'Internal Diaphragm Air Pump + M20 Breather + High Anti-Siphon Loop (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$40 AUD)',
        scores: { cost: 10, reliability: 9, serviceability: 9, compactness: 9, durability: 9 },
        pros: ['Zero submerged moving parts or shaft seals inside chemical mixing column', 'Weatherproof protection inside dry box with 6W tiny power footprint'],
        cons: ['Audible ~45 dB low hum while sparging (only runs 30 sec per batch)'],
        verdict: 'Zero-leak, whisper-simple chemical blending.'
      },
      {
        name: 'Venturi Air-Aspirator Eductor Driven by Water Fill Velocity',
        selected: false,
        costDelta: '-$22 AUD (-55%)',
        scores: { cost: 10, reliability: 7, serviceability: 9, compactness: 10, durability: 10 },
        pros: ['Zero electricity, zero noise, zero moving parts — mixes purely from fill water velocity'],
        cons: ['Cannot agitate after freshwater fill stops; requires high incoming mainline pressure (>250 kPa)'],
        verdict: 'Insufficient mixing when feeding from a low-head gravity 10,000 L rainwater tank.'
      }
    ]
  },

  // --- EXTERNAL WALL-MOUNT & CHEMICAL STATION COMPONENTS (L0-32..L0-36) ---
  {
    id: 'L0-32',
    tier: 0,
    parentId: 'L1-15',
    childrenIds: [],
    title: 'Purchased SS316 41×41 mm Slotted Unistrut (2× 1.35 m = 2.70 m)',
    subtitle: 'Marine 316 stainless C-channel cut strictly in half from already-purchased 2.70 m stock (Y = 1,030..2,380 mm), 12× mid-brick M10 anchors & zebra nuts',
    domain: 'External Mount',
    category: 'Wall Structure',
    renderFile: 'l0_32.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '2× 1,350 mm (2.70 m owned) + 12 M10 anchors',
    dims: '41.0 W × 41.0 D × 2.5 T mm · 1,350 mm length each',
    material: '316 Marine Stainless Steel · M10 SS316 Zebra Nuts · Black LDPE Caps',
    datum: 'Verticals @ X = ±320 mm · Y = 1,030..2,380 · Z = -45.5..-4.5 mm',
    unitCostAud: 'Already purchased (2.70 m)',
    useCase: 'Forms the corrosion-proof vertical structural spine anchored into the terracotta brick pier. Cutting the already-purchased 2.70 m stock bar cleanly in half yields two 1,350 mm verticals spanning Y = 1,030..2,380 mm (+79 mm below Rail 1, +99 mm above Rail 4) with zero leftover scrap, zero cabinet relocation, and 6 solid mid-brick M10 anchors per vertical.',
    specs: [
      ['Profile', 'P1000T 41×41×2.5 mm slotted channel (22 mm slot, 7 mm returned lips)'],
      ['Purchased Cut Budget', '2 × 1,350 mm = 2,700 mm exact (zero waste, zero cabinet shift)'],
      ['Wall Anchors', '12× M10×75 mm 316SS anchors (6 per vertical, ≥ 55 mm rail-nut clearance)'],
      ['Window Clearance', '219.5 mm inset from window/conduit edge (X=-560) eliminates brick spalling'],
      ['End Safety', '4× snap-in black LDPE 41×41 mm safety end caps']
    ],
    dfmNotes: [
      'Always blow dust out of brick drill holes before setting M10 chemical/sleeve anchors; land all 12 anchors cleanly in solid brick faces (never mortar).'
    ],
    alternatives: [
      {
        name: 'Already-Purchased 2.70 m 316SS 41×41 mm P1000T Channel (2× 1,350 mm) (Baseline)',
        selected: true,
        costDelta: 'Baseline (Owned)',
        scores: { cost: 10, reliability: 10, serviceability: 10, compactness: 9, durability: 10 },
        pros: ['Zero extra strut expenditure; exact 2.70 m zero-waste fit with full 6-anchor grip per vertical', 'Zebra spring nuts allow sliding rail heights anytime'],
        cons: ['Harder to saw cleanly than mild steel (use dedicated stainless cut-off disc)'],
        verdict: 'Locked baseline — lifetime architectural backbone using owned hardware.'
      },
      {
        name: 'Shallow 41×21 mm P3300T Stainless Slotted Channel',
        selected: false,
        costDelta: '-$28 AUD (if buying new)',
        scores: { cost: 9, reliability: 9, serviceability: 9, compactness: 10, durability: 10 },
        pros: ['Tucks cabinets 20 mm closer to brick wall'],
        cons: ['Replaces already-purchased 41×41 mm strut and leaves less rear conduit clearance'],
        verdict: 'Rejected — 41×41 mm 2.70 m strut is already on hand.'
      }
    ]
  },
  {
    id: 'L0-33',
    tier: 0,
    parentId: 'L1-16',
    childrenIds: [],
    title: 'H3/H4 CCA-Free Treated Pine Cross-Rails (×4, 1,040×70×45 mm)',
    subtitle: 'Four dressed exterior timber battens spanning the brick pier across the 2.70 m stainless struts to mount both cabinets & mixing column',
    domain: 'External Mount',
    category: 'Wall Structure',
    renderFile: 'l0_33.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '4 rails (4.16 m total timber)',
    dims: '1,040 L × 70 H × 45 D mm each',
    material: 'H3/H4 CCA-Free Dressed Pine · 316SS M10 Bolts & 40 mm Square Washers',
    datum: 'Y = 1144, 1596, 1794, 2246 mm · Z = -4.5..+40.5 mm',
    unitCostAud: '~$40 AUD (incl. bolts/washers)',
    useCase: 'Bridges horizontally from X = -520 mm to +520 mm across the twin 1,350 mm stainless verticals so all 8 ELDON corner mounting lugs AND the left-side DN150 mixing column clamps bolt into solid 45 mm thick cross-members without buying 4+ extra metres of costly 316SS Unistrut.',
    specs: [
      ['Dimensions', '4× 1,040 × 70 × 45 mm dressed exterior H3/H4 pine'],
      ['Treatment Spec', 'CCA-free (LOSP / MicroPro / ACQ) safe beside stainless & garden soil'],
      ['Elevation Datum', 'Exact lug heights: Wet (1144/1596) + Dry (1794/2246 mm)'],
      ['Pier Clearances', '40 mm clear of window/conduit edge (-560) · 10 mm clear of tank (+530)']
    ],
    dfmNotes: [
      'Counterbore or use flat-head coach bolts on the front face wherever an ELDON cabinet lug or mixing column clamp lands near the ±320 mm strut bolt.'
    ],
    alternatives: [
      {
        name: '4× H3/H4 CCA-Free Treated Pine Cross-Rails (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$40 AUD)',
        scores: { cost: 10, reliability: 9, serviceability: 9, compactness: 9, durability: 8 },
        pros: ['Accepts stainless coach screws anywhere along span; keeps 100% of owned 2.70 m strut vertical', 'Acts as thermal break keeping afternoon sun-baked brick heat off cabinets'],
        cons: ['Needs exterior sealer/oil refresh every few years on exposed faces'],
        verdict: 'Smartest hybrid structural material choice.'
      },
      {
        name: '4× 50×50×2.5 mm Powder-Coated / Galvanized Steel RHS Bars',
        selected: false,
        costDelta: '+$55 AUD',
        scores: { cost: 7, reliability: 10, serviceability: 7, compactness: 9, durability: 9 },
        pros: ['Zero rot, zero warping, crisp dark-charcoal finish matching GRILLSKÄR'],
        cons: ['Requires metal drilling/rivnuts for every lug and pipe clamp; cut ends must be sealed against rust'],
        verdict: 'Sleek visual upgrade if willing to drill 20+ steel holes.'
      }
    ]
  },
  {
    id: 'L0-34',
    tier: 0,
    parentId: 'L1-17',
    childrenIds: [],
    title: 'IKEA GRILLSKÄR Bench w/ Twin 28 L HDPE Bund Trays & SS Tube Collar',
    subtitle: '860×610×920 mm outdoor steel cabinet upgraded with twin 62 mm HDPE secondary spill trays, upturned SS worktop collar & EPDM shelf chase',
    domain: 'External Mount',
    category: 'Storage & Mixing',
    renderFile: 'l0_34.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '1 cabinet + 2 HDPE bund trays + 1 SS worktop collar',
    dims: '860 W × 610 D × 920 H mm · Bund Trays 62 mm H (28 L ea.)',
    material: 'Powder-Coated Steel · 304SS Top & Collar · Chemical-Grade HDPE Bunds · EPDM',
    datum: 'X = -360..+500 mm · Y = 0..920 mm · Z = +9.5..+619.5 mm (55 mm rear chase)',
    unitCostAud: '~$225 AUD (incl. bund trays & SS collar)',
    useCase: 'Shelters 125 L of hydroponic concentrates from UV sun and rain directly beneath the wet pump cabinet while enforcing Goal 7 zero-mess housekeeping: twin 62 mm high chemical-grade HDPE bund trays (28 L gross capacity each) line both internal steel shelves to contain an entire 20 L spill and shield the powder coat from strong pH acid/KOH, while an upturned brushed stainless worktop collar + rear EPDM mid-shelf grommet route all 10 intake tubes kink-free into the lower ELDON bulkhead.',
    specs: [
      ['IKEA SKU', 'GRILLSKÄR Outdoor Kitchen Unit (AU 894.004.05, already chosen)'],
      ['Secondary Spill Bunding', '2× 62 mm rimmed HDPE bund trays (28 L gross each — >140% single 20 L vessel)'],
      ['Kink-Free Tubing Chase', 'Rear EPDM-edged mid-shelf slot + upturned 304SS worktop collar blocking bench runoff'],
      ['Rear Pipe Chase', '55 mm clear gap behind back wall for 25 mm metric rainwater line'],
      ['Top Clearance', '200 mm open gap from 920 mm worktop up to wet cabinet floor (Y=1,120)']
    ],
    dfmNotes: [
      'Caulk the upturned 304SS worktop tubing collar perimeter with neutral-cure silicone so hosing down the stainless prep surface never drips water onto the shelves below.'
    ],
    alternatives: [
      {
        name: 'IKEA GRILLSKÄR + Twin 28 L HDPE Bund Trays + Upturned SS Collar (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$225 AUD)',
        scores: { cost: 9, reliability: 10, serviceability: 10, compactness: 9, durability: 9 },
        pros: ['Fits the 1,090 mm pier beside the rainwater tank cleanly', '28 L HDPE bund trays + upturned SS collar deliver true zero-mess strong-acid containment'],
        cons: ['Requires adding custom upturned collar cutout on rear worktop edge'],
        verdict: 'Locked baseline — combines owned GRILLSKÄR fit with real secondary spill bunding.'
      },
      {
        name: 'Keter Unity / XL Resin UV-Polymer Outdoor Prep Cabinet',
        selected: false,
        costDelta: '+$85 AUD',
        scores: { cost: 7, reliability: 8, serviceability: 9, compactness: 7, durability: 9 },
        pros: ['100% rust-proof polypropylene body'],
        cons: ['Wider (~1,240 mm) than the 1,090 mm pier — collides with rainwater tank or window/conduit'],
        verdict: 'Rejected — physically exceeds locked 1,090 mm pier width.'
      }
    ]
  },
  {
    id: 'L0-35',
    tier: 0,
    parentId: 'L1-17',
    childrenIds: [],
    title: '10× HDPE Dosing Vessels w/ < 2-Min Drip-Free QDs (PP/PVDF on pH)',
    subtitle: '125 L translucent HDPE stock (5× 20 L side-shoulder 90° QD buckets + 5× 5 L drums) with acid-safe PP/PVDF QDs & Norprene dip tubes on pH',
    domain: 'External Mount',
    category: 'Storage & Mixing',
    renderFile: 'l0_35.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '5× 20 L buckets + 5× 5 L drums (125 L)',
    dims: '20 L: Ø300/270×385 mm · 5 L: Ø150×305 mm',
    material: 'HDPE Vessels · Valved PP/PVDF Dry-Break QDs (Zero Brass/POM on pH) · Silicone/Norprene Dip Tubes',
    datum: 'Inside GRILLSKÄR twin HDPE bund trays (Y = 110..880 mm)',
    unitCostAud: '~$110 AUD (vessels + valved dry-break QDs)',
    useCase: 'Delivers zero-mess, < 2-minute concentrate swaps (Goal 7) across 5 high-volume 20 L mineral nutrient buckets and 5 compact 5 L additive/pH drums. Side-shoulder 90° valved dry-break quick-disconnects add 0 mm above the 385 mm bucket lid so full pails slide straight out over the bund lip without dripping. Strong pH acid (phosphoric/nitric/sulfuric) and KOH vessels strictly use PP/PVDF valved QDs, Viton seals, and Norprene/Viton dip tubes with ceramic/PVDF sinkers (zero brass or POM).',
    specs: [
      ['20 L Buckets (B1–B5)', 'Ø300 top / Ø270 bot × 385 mm H tapered HDPE w/ wire bail handle'],
      ['< 2-Min Dry-Break QDs', 'Valved 90° side-shoulder QDs (self-sealing on unclip — zero drips!)'],
      ['Strong pH Vessels (U9–U10)', 'HDPE drums + virgin PP/PVDF valved QDs + Viton O-rings + Norprene dip tube + ceramic weight'],
      ['Vacuum Breather', 'Flush 2.2 mm lid breather check-disc prevents vacuum collapse while pumping'],
      ['Visual Readout', 'Translucent milk-white walls + bold channel color tags show level at a glance']
    ],
    dfmNotes: [
      'Never use brass nuts as dip-tube weights inside strong pH acid vessels (U9–U10) — use chemically inert ceramic, glass, or PTFE/PVDF sinkers + PP mesh screens.'
    ],
    alternatives: [
      {
        name: '5× 20 L Side-Shoulder Valved QD Buckets + 5× 5 L Drums (PP/PVDF on pH) (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$110 AUD)',
        scores: { cost: 9, reliability: 10, serviceability: 10, compactness: 9, durability: 10 },
        pros: ['Zero-height side-shoulder valved dry-break QDs unlock drip-free < 2-min swaps', 'Virgin PP/PVDF QDs + ceramic sinkers survive concentrated pH acid & KOH indefinitely'],
        cons: ['Round buckets leave slightly more corner space than square jerrycans'],
        verdict: 'Locked baseline — satisfies Goal 6 acid safety and Goal 7 zero-mess < 2-min swaps.'
      },
      {
        name: '10× Narrow 10 L Rectangular Stackable HDPE Jerrycans (Top Cap Dip Tubes)',
        selected: false,
        costDelta: '+$25 AUD',
        scores: { cost: 8, reliability: 9, serviceability: 8, compactness: 10, durability: 9 },
        pros: ['Rectangular packing wastes zero shelf space'],
        cons: ['Top-mounted hose fittings clash with upper shelf during slide-out unless lowering capacity'],
        verdict: 'Side-shoulder 90° QDs on 20 L buckets win on clearance and capacity.'
      }
    ]
  },
  {
    id: 'L0-36',
    tier: 0,
    parentId: 'L1-18',
    childrenIds: [],
    title: 'DN150 Mixing Column, Elevated ≥ 60 mm Air-Gap Break & Ø90 Floor Conduit',
    subtitle: 'Wall-mounted Ø150 mm PVC batch chamber fed via elevated AS/NZS 3500.1 stainless air-gap tundish (25 mm poly > 2,150 mm tank), draining by gravity via 15 mm poly into Ø90 floor conduit',
    domain: 'External Mount',
    category: 'Storage & Mixing',
    renderFile: 'l0_36.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '1 mixing column + air-gap break + 25×15 gravity outlet + Ø90 dual risers',
    dims: 'Ø150 OD × 1,950 H mm · Air-Gap Tundish Ø86 mm @ Y ≥ 2,360..3,205 mm',
    material: 'DN150 DWV PVC · 316SS Tundish & Thrust Bracket · XKC-Y25 · 25 mm & 15 mm Metric Poly',
    datum: 'Column X = -476 · Floor Conduit Ø90 @ X = -560 · Tank Top Y = 2,150 mm',
    unitCostAud: '~$210 AUD (complete column + mains air-gap assembly)',
    useCase: 'Central aerated homogenization reactor combining High-Hazard potable mains protection (Goal 5) with pure-gravity floor-conduit discharge (Goals 1–2). Rainwater from the 10,000 L tank is primary supply; potable mains backup/rinse routes through upstream Iso + Dual Check + PRV + 24V NC Auto-Return Valve, climbs strictly above BOTH the 2,150 mm 10,000 L tank top and mixing column top cap, discharges across a visible ≥ 60 mm (≥ 2×25 mm) open physical air gap into a wall-mounted stainless Ø86 mm tundish, and flows continuously downhill via 25 mm metric poly into the column top cap. After air-stone agitation, the bottom NC ball valve opens to drain the entire batch + flush purely by gravity through a 25×15 mm reducer down the 15 mm metric poly riser inside the Ø90 concrete floor conduit to the 1,000 L hydroponic reservoir (right beside the 25 mm rainwater line feeding the 800 L tactical tank).',
    specs: [
      ['AS/NZS 3500.1 Air-Gap', 'Upstream Iso + Dual Check + PRV + 24V NC Valve → downward spout → ≥ 60 mm visible air gap → Ø86 mm open SS tundish'],
      ['Tundish Elevation', 'airGapRimY = max(2,360, colTopY + 135) — always above 2,150 mm tank & column top cap'],
      ['Downstream Mains Line', 'Continuous downhill 25 mm metric poly gravity feed directly into mixing column top cap'],
      ['Column Body & Sensing', 'DN150 DWV PVC (~15.5 L/m) + UV sleeve w/ sight slit + 3× XKC-Y25 pucks + 35 kg SS thrust bracket'],
      ['Gravity Floor Discharge', 'Bottom 24V NC ball valve → 25×15 reducer → 15 mm metric poly in Ø90 conduit → 1,000 L hydro reservoir'],
      ['Shared Conduit Partner', '25 mm metric poly rainwater line (NC valve controlled) → 800 L tactical tank']
    ],
    dfmNotes: [
      'Visible ≥ 60 mm open air gap strictly exceeds the AS/NZS 3500.1 minimum (2× pipe ID ≥ 50 mm for 25 mm poly), providing permanent High-Hazard backflow compliance with ZERO annual licensed RPZD certification cost.',
      'Auto-clamping algorithm in `extPvcColumn.js` guarantees top rail clamp never floats above a shortened column and adds a 3rd brick clamp when column rises >220 mm above top timber rail.'
    ],
    alternatives: [
      {
        name: 'DN150 Column + Elevated ≥ 60 mm SS Air-Gap Tundish (25 mm Poly) + 15 mm Gravity Conduit Dump (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$210 AUD)',
        scores: { cost: 9, reliability: 10, serviceability: 10, compactness: 9, durability: 10 },
        pros: ['Permanent AS/NZS 3500.1 High-Hazard potable mains protection with zero annual RPZD fees', 'Pure gravity 15 mm discharge & flush to 1,000 L hydro reservoir with zero extra discharge pump', 'Non-contact XKC-Y25 capacitive sensors never touch liquid'],
        cons: ['Overhead air-gap tundish rises above column top (~3.2 m wall height)'],
        verdict: 'Locked baseline — satisfies Goals 1, 2, 4, and 5 via fail-safe gravity physics.'
      },
      {
        name: 'Continuous Pressurized 4 mm / 25 mm Mains Connection w/ Testable RPZD Valve',
        selected: false,
        costDelta: '+$480 AUD + $180/yr test fee',
        scores: { cost: 4, reliability: 8, serviceability: 6, compactness: 9, durability: 8 },
        pros: ['Compact wall-mounted inline assembly without overhead tundish funnel'],
        cons: ['AS/NZS 3500.1 High-Hazard chemical dosing mandates annual licensed plumber RPZD testing & water-authority registration forever'],
        verdict: 'Rejected — physical elevated air-gap tundish is safer, cheaper over life, and maintenance-free.'
      },
      {
        name: 'Submersible Hydrostatic 4–20 mA Pressure Transducer (Continuous Level)',
        selected: false,
        costDelta: '+$65 AUD',
        scores: { cost: 7, reliability: 9, serviceability: 8, compactness: 10, durability: 8 },
        pros: ['Continuous 1 mm real-time liter readout across entire column height'],
        cons: ['Wetted stainless diaphragm sits in mixed acidic nutrient concentrate; adds ADC circuitry'],
        verdict: '3 external non-contact capacitive pucks are simpler and never contact liquid.'
      }
    ]
  }
];
