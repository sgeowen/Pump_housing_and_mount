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
    title: 'Inline EPT SZ Optical/Hall Barbed Water Flow Sensors (×10)',
    subtitle: 'Compact barbed micro-flow pulse sensors staggered along the left UP wall riser with clear inspection domes, green PCBs & live flow LEDs',
    domain: 'Wet Cabinet',
    category: 'Plumbing & Sensing',
    renderFile: 'l0_20.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'flowSensors',
    dxfKey: null,
    qty: '10 pcs (1 per IN channel)',
    dims: 'Ø10.4 Body · 16.5 H (31 mm incl. barbs) · 3-pin JST',
    material: 'POM/ABS Body · Clear Acrylic Dome · Green PCB · Emerald LED',
    datum: 'Left Wall X = -180 mm · Staggered Y = 126 / 164 mm · Z = 48..161',
    unitCostAud: '~$45 AUD (set of 10)',
    useCase: 'Provides real-time independent flow confirmation on every IN dosing line—instantly flagging an empty source bucket, airlocked intake, ruptured peristaltic squeeze tube, or failed pump motor within 2 seconds of motor energization instead of waiting for a long well-fill timeout.',
    specs: [
      ['Detection Method', 'Optical/Hall micro-impeller pulse train (~20–90 Hz @ 85 mL/min)'],
      ['Supply & Signal', '5V_ISO DC · 3-wire JST pigtail (Red +5V, Yellow Pulse, Black GND_ISO)'],
      ['Staggered Pitch', 'Alternating Y = 126 & 164 mm on 12.6 mm Z-pitch → 14+ mm air gap'],
      ['Visual Telemetry', 'Built-in green LED pulses on every impeller rotation through clear dome'],
      ['Identification', 'Color-coded unit collar ring matches U1–U10 palette']
    ],
    dfmNotes: [
      'Mount strictly vertically with flow direction arrow pointing UP along the left riser so entrained air bubbles purge upward cleanly rather than stalling the micro-impeller.',
      'Route the 3-wire pigtails rearward along X = -195 mm into the dedicated center flow-sensor grommet (-148, 148) away from 24V pump power.'
    ],
    alternatives: [
      {
        name: 'Inline EPT SZ Optical/Hall Barbed Micro-Flow Sensors (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$45 AUD for 10)',
        scores: { cost: 9, reliability: 8, serviceability: 9, compactness: 10, durability: 8 },
        pros: ['Tiny footprint fits 10 units cleanly on the left cabinet wall with 14+ mm clearance', 'Live pulsing green LEDs give instant visual confirmation with zero multimeter'],
        cons: ['Miniature internal rotor can stall if unfiltered precipitate crystals enter line (use bucket intake mesh screens)'],
        verdict: 'Best price-to-telemetry ratio for micro-flow fault detection (85 mL/min range).'
      },
      {
        name: 'Non-Invasive Clip-On Optical Bubble / Liquid-Presence Tube Sensors (×10)',
        selected: false,
        costDelta: '+$95 AUD (+211%)',
        scores: { cost: 5, reliability: 9, serviceability: 10, compactness: 8, durability: 10 },
        pros: ['Zero wetted parts, zero barb joints, zero clogging from salt crystals!'],
        cons: ['Detects liquid presence (wet vs dry) rather than actual moving flow velocity; costs ~$14 each'],
        verdict: 'Top upgrade for high-solids/slurry reagents that would foul a tiny impeller.'
      },
      {
        name: 'Pump Motor Current-Sense Telemetry (INA219/ACS712 — Zero Flow Hardware)',
        selected: false,
        costDelta: '-$35 AUD (-78%)',
        scores: { cost: 10, reliability: 5, serviceability: 9, compactness: 10, durability: 9 },
        pros: ['Zero wetted sensors, zero extra wires into wet cabinet'],
        cons: ['Peristaltic motor current barely changes between pumping water vs pumping air (roller friction dominates ~85% of torque!)'],
        verdict: 'Cannot reliably distinguish an empty bucket from a normal dose; real inline fluid sensing is required.'
      }
    ]
  },
  {
    id: 'L0-21',
    tier: 0,
    parentId: 'L1-09',
    childrenIds: [],
    title: '3×5 mm Silicone Tubing Loops, 4 mm Barbed Fittings & Anti-Kink Springs',
    subtitle: '~10.4 m translucent soft silicone 3×5 mm fluid loops with stepped 90° elbows, inline break joiners & 20× stainless bend-guard springs',
    domain: 'Wet Cabinet',
    category: 'Plumbing & Sensing',
    renderFile: 'l0_21.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    coreCadId: 'tubing',
    dxfKey: null,
    qty: '~10.4 m + ~40 elbows + 20 joiners + 20 springs',
    dims: '3.0 mm ID × 5.0 mm OD (1.0 mm wall) · Alt: 4×2.5 mm PU',
    material: 'Platinum-Cured Silicone · White Acetal/PP · 304SS Spring Steel',
    datum: 'All 20 internal loops (Up L / Down R arch, 0 clashes)',
    unitCostAud: '~$27 AUD (complete tube + fittings pack)',
    useCase: 'Forms all 20 continuous fluid pathways linking bulkhead barbs → EPT flow sensors → IN pumps → well tees → OUT pumps → exit bulkhead barbs. Soft 3×5 mm silicone stretches tightly over 4 mm barbs for self-sealing grip, while stainless anti-kink spring guards reinforce every tight bend radius near the dual-barb tees.',
    specs: [
      ['Primary Tubing', '3.0 mm ID × 5.0 mm OD platinum-cured translucent silicone'],
      ['Computed Cut Length', '~9.0 m net + 15% waste allowance ≈ 10.4 m (live in BOM)'],
      ['Minimum Bend Guard', '20× 304SS helical anti-kink spring coils + pinch clamps at tees'],
      ['Service Break-Points', '20× 4 mm straight double-barb inline joiners on L/R risers'],
      ['Pressure Drop', 'Negligible (<2.5 kPa @ 85 mL/min per 1D Darcy-Weisbach solver)']
    ],
    dfmNotes: [
      'Slip stainless anti-kink coil springs onto the tubing BEFORE pushing cuffs onto the 32° well tees — impossible to retrofit after seating!',
      'Install straight inline break joiners at uniform Y = 146 mm on the right DOWN risers so the pump deck or PVC stack detaches independently.'
    ],
    alternatives: [
      {
        name: '3×5 mm Platinum Silicone + Acetal 4 mm Barbs + SS Anti-Kink Springs (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$27 AUD)',
        scores: { cost: 10, reliability: 9, serviceability: 9, compactness: 9, durability: 8 },
        pros: ['Ultra-flexible routing with minimal side torque on plastic pump & sensor barbs', 'Translucent wall lets you visually spot trapped air bubbles immediately'],
        cons: ['Can kink around tight corners without the stainless spring guards; slightly permeable to O2/CO2 over weeks'],
        verdict: 'Best gentle, self-sealing, forgiving tubing for Kamoer barbed pumps.'
      },
      {
        name: '4 mm OD × 2.5 mm ID Semi-Rigid Polyurethane (PU) Pneumatic Tubing',
        selected: false,
        costDelta: '+$8 AUD (+30%)',
        scores: { cost: 9, reliability: 8, serviceability: 9, compactness: 10, durability: 7 },
        pros: ['20% slimmer OD (4 mm vs 5 mm) increases tube-to-tube air clearance automatically', 'Naturally kink-resistant without coil springs; already toggleable in core-cad.html'],
        cons: ['Very hard to stretch over 4 mm stepped barbs without warming ends; transmits stiffer spring force onto pump stubs'],
        verdict: 'Great alternative if paired with all-plastic push-to-connect fittings.'
      },
      {
        name: 'FEP / PTFE Fluoropolymer Tubing (4×2 mm) w/ Flanged Compression Nuts',
        selected: false,
        costDelta: '+$145 AUD (+537%)',
        scores: { cost: 4, reliability: 10, serviceability: 7, compactness: 9, durability: 10 },
        pros: ['100% chemically impervious to concentrated sulfuric/nitric/HCl acids, bleach, and solvents forever', 'Zero gas permeability or discoloration'],
        cons: ['Too stiff for tight 30 mm internal cabinet sweeps; does NOT grip standard push-on barbs (needs expensive PEEK/PVDF ferrules)'],
        verdict: 'Necessary only for concentrated aggressive laboratory solvents or strong oxidizers.'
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
    title: 'PCB 2A/2B Isolated Output Drivers & 10-Dogbone 8-Ch Relay Controller',
    subtitle: 'PC847 quad optocouplers straddling an unbroken galvanic moat driving 20× TO-220 MOSFETs & 8× HK4100F 720Ω relays via TD62083AP',
    domain: 'Dry Cabinet',
    category: 'Power & Control',
    renderFile: 'l0_27.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '2 driver PCBs (2A/2B) + 10-DB relay module',
    dims: 'PCB 2A/2B: 160×125 · 10-DB Perfboard: 76.2×109.2 mm (30×43 holes)',
    material: 'FR-4 · 7× PC847 · TD62083AP · 20× MOSFET · 8× HK4100F · 5.08 mm Terms',
    datum: 'Dry Mid Bay: cx = ±88, cy = 242, Z = 29 mm',
    unitCostAud: '~$78 AUD',
    useCase: 'Switches all 20 high-inductance 24V peristaltic pumps, 2 motorized ball valves, and 1 diaphragm air pump across a true zero-copper-crossing optical isolation moat. The 10-dogbone relay revision condenses the 8-channel dual-rail (24V/12V) relay board 33% narrower (15→10 dogbones) while using series 5 mm LEDs (~2V drop) + TD62083AP Vce(sat) (~1V) to regulate the 15V bus cleanly to 12.0V across each 720 Ω HK4100F coil.',
    specs: [
      ['Galvanic Moat', 'Unbroken copper break Col 8 | Col 9 (zero shared LOGIC/PWR GND)'],
      ['Optocouplers', 'PC847 DIP-16 quad optos (~6–9 mA drive, saturates even at 50% CTR)'],
      ['Relay Driver & Coils', 'TD62083AP DIP-18 (int. 2.7 kΩ + clamp) → 8× HK4100F-DC12V-SHG (720 Ω)'],
      ['Pump MOSFET Stage', '20× TO-220 logic-level N-MOSFETs + 1N5819 / 1N4007 external flybacks'],
      ['Compactness Win', '10-dogbone (30×43 holes) saves 33% board width vs 15-dogbone rev'],
      ['Load Terminals', '5.08 mm screw terminals reinforced w/ 20–22 AWG wire for 2.5–3A']
    ],
    dfmNotes: [
      'Pre-solder check #1: Measure every HK4100F coil — MUST be ~720 Ω (0.2W sensitive H-coil, ~16.7 mA); never wire a 20 mA series LED with a 400 Ω (30 mA) batch!',
      'Mount external 1N4007/1N5822 flyback diodes directly across every inductive pump/solenoid.'
    ],
    alternatives: [
      {
        name: 'PC847 Opto-Isolated TO-220 MOSFETs + 10-Dogbone HK4100F Relay Board (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$78 AUD)',
        scores: { cost: 9, reliability: 9, serviceability: 9, compactness: 9, durability: 9 },
        pros: ['True physical air/copper isolation moat eliminates ESP32 inductive crashes', 'MOSFETs give silent zero-wear pump switching; relays handle AC/reversing ball valves'],
        cons: ['Requires verifying 720 Ω relay batch and soldering 3 underside JST-XH harnesses'],
        verdict: 'Bulletproof engineering tailored precisely to mixed 24V pump + 12V valve loads.'
      },
      {
        name: 'All-Relay 24-Channel Mechanical Switching (No MOSFETs)',
        selected: false,
        costDelta: '+$25 AUD (+32%)',
        scores: { cost: 8, reliability: 7, serviceability: 8, compactness: 6, durability: 6 },
        pros: ['Uniform switching topology for every channel; allows easy polarity reversal'],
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
    subtitle: '156×115 mm GND_ISO logic board expanding ESP32 I2C into 32 hardware-debounced digital inputs for all floats, flow sensors & column pucks',
    domain: 'Dry Cabinet',
    category: 'Power & Control',
    renderFile: 'l0_28.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '1 custom PCB (2× MCP23017)',
    dims: '156 W × 115 H × 24 D mm · M3×12 brass standoffs',
    material: '1.6 mm FR-4 · 2× MCP23017-E/SP (DIP-28 Sockets) · RC Arrays · 5.08 mm Terms',
    datum: 'Dry Backplate Upper-Left: cx = -90, cy = 412, Z = 29 mm',
    unitCostAud: '~$32 AUD',
    useCase: 'Lives strictly on the clean `GND_ISO` side right beside the external ESP32 PVC pod’s M12 I2C entry gland—reading all 10 M10 reed floats, 10 EPT flow sensors, and 3 DN150 mixing-column capacitive sensors via hardware RC low-pass debounce filters and interrupt-on-change (INTA/INTB) lines so the ESP32 never misses a float trip or flow edge.',
    specs: [
      ['Expanders', '2× Microchip MCP23017-E/SP (DIP-28 in turned-pin sockets, 32 I/O)'],
      ['Bus Interface', '400 kHz I2C (SDA, SCL, INTA/INTB, 5V_ISO/3.3V, GND_ISO)'],
      ['Hardware Filtering', 'Per-channel 10 kΩ / 100 nF RC debounce filters rejecting EMI chatter'],
      ['Address Strapping', 'Hardware A0–A2 solder/jumper pins (0x20, 0x21; PCB 2A/2B use 0x22, 0x23)'],
      ['Protection', 'Series 1 kΩ + Schottky ESD clamping on every long wet-box sensor wire']
    ],
    dfmNotes: [
      'Always use DIP-28 sockets for MCP23017 ICs — if an external lightning transient or accidental short fries a GPIO bank, swap the $3 chip in 15 seconds.'
    ],
    alternatives: [
      {
        name: 'PCB 3 Dual MCP23017-E/SP I2C Hub w/ Hardware RC Debounce (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$32 AUD)',
        scores: { cost: 10, reliability: 9, serviceability: 10, compactness: 9, durability: 9 },
        pros: ['Native ESPHome / Arduino / Home Assistant first-class MCP23017 driver support', 'Interrupt-on-change flags let ESP32 stay responsive without tight polling'],
        cons: ['I2C bus requires keeping ESP32 pod wire short (<300 mm) and shielded'],
        verdict: 'Cleanest, most maintainable high-pin-count I/O architecture for ESP32.'
      },
      {
        name: 'Dedicated Local RP2040 / STM32 Sensor Coprocessor Over Isolated RS-485',
        selected: false,
        costDelta: '+$28 AUD (+88%)',
        scores: { cost: 8, reliability: 10, serviceability: 6, compactness: 9, durability: 9 },
        pros: ['Counts high-frequency EPT flow pulses locally in hardware PIO with zero I2C overhead', 'Immune to long-cable I2C lockups'],
        cons: ['Requires maintaining a second firmware codebase & custom Modbus/UART protocol'],
        verdict: 'Valuable upgrade ONLY if running all 10 flow sensors simultaneously at high pulse rates.'
      }
    ]
  },
  {
    id: 'L0-29',
    tier: 0,
    parentId: 'L1-13',
    childrenIds: [],
    title: 'External DN50 PVC ESP32-WROOM-32 Wi-Fi Pod',
    subtitle: 'Ø60×185 mm UV-stabilized white DN50 PVC screw-cap enclosure housing the ESP32-WROOM-32 outside the steel Faraday box',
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
    useCase: 'Solves the steel ELDON Faraday-cage RF blackout problem cleanly and cheaply: places the ESP32-WROOM-32 microcontroller inside a vertical rainproof DN50 PVC cleanout pipe clamped just outside the left dry-box wall, preserving full Wi-Fi RSSI (-55 dBm vs unusable -92 dBm inside steel) while offering twist-cap access to the USB port.',
    specs: [
      ['Pipe Body', 'DN50 UV-stabilized PVC (Ø60 OD / Ø53 ID × 185 mm) + threaded cap'],
      ['MCU', 'ESP32-WROOM-32 DevKit (Wi-Fi / BLE / ESPHome / MQTT)'],
      ['Door Sweep Margin', '+125 mm clear behind fully opened 135° left-hinged door'],
      ['Link Cable', 'Short 5-wire shielded I2C + 5V_ISO via M12 IP66 gland at Y=412 mm'],
      ['Condensation Drain', 'Tiny Ø2 mm downward weep hole at bottom cap prevents moisture trap']
    ],
    dfmNotes: [
      'Orient the ESP32’s onboard PCB trace antenna pointing UP into the upper air space beneath the plastic screw cap, furthest from the stainless pipe clamps.'
    ],
    alternatives: [
      {
        name: 'External DN50 PVC Screw-Cap RF Pod w/ Standard ESP32 DevKit (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$28 AUD)',
        scores: { cost: 10, reliability: 9, serviceability: 10, compactness: 8, durability: 9 },
        pros: ['Zero RF coax loss, zero U.FL connector fragility, 10-second twist-cap USB access', 'Costs ~$12 in Bunnings PVC fittings'],
        cons: ['Protrudes 85 mm off left wall of upper dry box'],
        verdict: 'Genius practical Australian outdoor IoT enclosure.'
      },
      {
        name: 'Internal ESP32-WROOM-32UE + IP67 Bulkhead SMA External Antenna',
        selected: false,
        costDelta: '+$24 AUD (+86%)',
        scores: { cost: 8, reliability: 8, serviceability: 7, compactness: 10, durability: 8 },
        pros: ['Keeps all electronics inside the yellow cabinet with only a slim black rubber duck antenna outside'],
        cons: ['Tiny IPEX/U.FL coax pigtail snaps easily during servicing; slower USB reflashing'],
        verdict: 'Choose if a completely flush cabinet side profile is essential.'
      }
    ]
  },
  {
    id: 'L0-30',
    tier: 0,
    parentId: 'L1-14',
    childrenIds: [],
    title: 'Microsoft Surface Dock Gen 1 PSU (Model 1749, 15V 6A 90W) & Wire Ducts',
    subtitle: 'High-efficiency ELV 15V DC 6A (90W) laptop-grade power brick in stainless clamping cradle + 2× 336×25×30 mm slotted PVC wiring ducts',
    domain: 'Dry Cabinet',
    category: 'Power & Control',
    renderFile: 'l0_30.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '1 PSU + 1 cradle + 2× wire ducts',
    dims: 'PSU: 130×70×30 mm · Ducts: 2× 336×25×30 mm',
    material: 'UL94-V0 PC/ABS Brick · 304SS Cradle · Rigid Grey PVC Slotted Ducts',
    datum: 'Dry Lower-Left Bay: (-90, 80) · Ducts Y = 157 & 330 mm',
    unitCostAud: '~$47 AUD',
    useCase: 'Provides a rock-solid, low-ripple, double-insulated 90W 15V DC Extra-Low-Voltage (ELV) feed—meaning zero hazardous 240V AC mains wiring enters the outdoor damp-adjacent enclosure—paired with two horizontal 336 mm slotted PVC wire ducts that separate logic signals (upper duct) cleanly from high-current pump buses (lower duct).',
    specs: [
      ['PSU Rating', '15.0V DC @ 6.0A continuous (90W, Microsoft Model 1749)'],
      ['Entry Protection', '5A–6A inline ATO blade fuse immediately after 7.4×5.0 mm input'],
      ['Power Budget', 'Logic 3.5W + Air 6W + 1 Valve 4.5W + up to 10 Pumps @ 5.5W = ~69W (<90W)'],
      ['Mounting Flexibility', 'Dual mode: internal SS cradle OR kept indoors feeding pure 15V DC outdoors'],
      ['Wiring Ducts', 'Upper (Y=330) separates PCB 1/3 logic; Lower (Y=157) routes 24V outputs']
    ],
    dfmNotes: [
      'Always verify barrel polarity with a multimeter before wiring the 5A–6A inline fuse; stagger pump starts 250–500 ms so 6A overcurrent protection never latches.'
    ],
    alternatives: [
      {
        name: 'Surface Dock 1749 (15V 6A 90W) ELV Brick + 2× Slotted PVC Ducts (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$47 AUD)',
        scores: { cost: 10, reliability: 9, serviceability: 9, compactness: 9, durability: 9 },
        pros: ['Double-insulated medical/laptop EMC quality for $25–$35 secondhand', 'Keeps outdoor cabinet 100% ELV (≤24V DC, zero mains shock hazard)'],
        cons: ['90W ceiling requires sequencing pumps rather than firing all 20 at once'],
        verdict: 'Unbeatable safety, efficiency, and value for outdoor DIY automation.'
      },
      {
        name: 'IP67 MeanWell HLG-120H-24A Waterproof Brick (24V 5A 120W)',
        selected: false,
        costDelta: '+$65 AUD (+138%)',
        scores: { cost: 6, reliability: 10, serviceability: 9, compactness: 8, durability: 10 },
        pros: ['7-year industrial outdoor warranty, native 24V eliminates boost converter completely'],
        cons: ['Higher cost and requires waterproof 240V AC input plug/conduit'],
        verdict: 'Best commercial-grade outdoor PSU if building without an existing Surface brick.'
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
    title: 'SS316 41×41 mm Slotted Unistrut Channel (P1000T, 2× 1.50 m = 3.00 m)',
    subtitle: 'Marine 316 stainless C-channel with 22 mm front slot, 7 mm inward lips, oblong rear slots, M10 masonry anchors & zebra channel nuts',
    domain: 'External Mount',
    category: 'Wall Structure',
    renderFile: 'l0_32.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '2× 1,500 mm (3.00 m exact) + 6 anchors',
    dims: '41.0 W × 41.0 D × 2.5 T mm · 1,500 mm length each',
    material: '316 Marine Stainless Steel · M10 SS316 Zebra Nuts · Black LDPE Caps',
    datum: 'Verticals @ X = ±320 mm · Y = 1,040..2,540 · Z = -45.5..-4.5 mm',
    unitCostAud: '~$115 AUD',
    useCase: 'Forms the heavy-duty corrosion-proof vertical structural spine anchored into the Australian terracotta brick pier. Cutting a single standard 3.00 m stock bar cleanly in half yields two 1,500 mm verticals spanning both stacked ELDON cabinets with zero leftover scrap.',
    specs: [
      ['Profile', 'P1000T 41×41×2.5 mm slotted channel (22 mm slot, 7 mm returned lips)'],
      ['Rear Mounting Slots', '14 × 28 mm oblong slots on 50 mm centers (matches 86 mm brick courses)'],
      ['Wall Anchors', '6× M10×75 mm 316SS sleeve/chemical anchors into solid brick faces'],
      ['Window Clearance', '219.5 mm inset from window jamb (X=-560) eliminates brick edge cracking'],
      ['End Safety', '4× snap-in black LDPE 41×41 mm safety end caps']
    ],
    dfmNotes: [
      'Always blow dust out of brick drill holes with a pump before setting M10 chemical/sleeve anchors; stay at least 150 mm away from brick pier corners.'
    ],
    alternatives: [
      {
        name: '316 Marine Stainless Steel 41×41 mm P1000T Channel (3.00 m Exact) (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$115 AUD)',
        scores: { cost: 8, reliability: 10, serviceability: 10, compactness: 9, durability: 10 },
        pros: ['Zero rust stains on terracotta brick forever; exact 3.00 m zero-waste cut budget', 'Zebra spring nuts allow sliding rail heights anytime'],
        cons: ['Harder to saw cleanly than mild steel (use dedicated stainless cut-off disc)'],
        verdict: 'Lifetime architectural backbone worth every cent.'
      },
      {
        name: 'Shallow 41×21 mm P3300T Stainless Slotted Channel',
        selected: false,
        costDelta: '-$28 AUD (-24%)',
        scores: { cost: 9, reliability: 9, serviceability: 9, compactness: 10, durability: 10 },
        pros: ['Tucks cabinets 20 mm closer to brick wall while cutting cost 24%'],
        cons: ['Uses shallow springless channel nuts; leaves less depth behind timber rails for conduit clamps'],
        verdict: 'Valid slimmer alternative since brick wall anchors carry the vertical span every ~500 mm.'
      }
    ]
  },
  {
    id: 'L0-33',
    tier: 0,
    parentId: 'L1-16',
    childrenIds: [],
    title: 'H3/H4 CCA-Free Treated Pine Cross-Rails (×4, 1,040×70×45 mm)',
    subtitle: 'Four dressed exterior timber battens spanning the brick pier across the vertical stainless struts to mount both cabinets & mixing column',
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
    useCase: 'Bridges horizontally from X = -520 mm to +520 mm across the twin stainless verticals so all 8 ELDON corner mounting lugs AND the left-side DN150 mixing column clamps bolt into solid 45 mm thick cross-members without buying 4+ extra meters of costly 316SS Unistrut.',
    specs: [
      ['Dimensions', '4× 1,040 × 70 × 45 mm dressed exterior H3/H4 pine'],
      ['Treatment Spec', 'CCA-free (LOSP / MicroPro / ACQ) safe beside stainless & garden soil'],
      ['Elevation Datum', 'Exact lug heights: Wet (1144/1596) + Dry (1794/2246 mm)'],
      ['Pier Clearances', '40 mm clear of low window jamb (-560) · 10 mm clear of tank (+530)']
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
        pros: ['Saves >$200 vs all-stainless strut; accepts stainless coach screws anywhere along span', 'Acts as thermal break keeping afternoon sun-heated brick heat off cabinets'],
        cons: ['Needs exterior sealer/oil refresh every few years on exposed faces'],
        verdict: 'Smartest hybrid structural material choice.'
      },
      {
        name: '4× 50×50×2.5 mm Powder-Coated / Galvanized Steel RHS Bars',
        selected: false,
        costDelta: '+$55 AUD (+138%)',
        scores: { cost: 7, reliability: 10, serviceability: 7, compactness: 9, durability: 9 },
        pros: ['Zero rot, zero warping, crisp industrial dark-charcoal finish matching GRILLSKÄR'],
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
    title: 'IKEA GRILLSKÄR Outdoor Steel Chemical Cabinet (860×610×920 mm)',
    subtitle: 'Matte charcoal powder-coated galvanized steel outdoor bench cabinet (AU 894.004.05) with brushed stainless top & 55 mm rear pipe chase',
    domain: 'External Mount',
    category: 'Storage & Mixing',
    renderFile: 'l0_34.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '1 cabinet unit',
    dims: '860 W × 610 D × 920 H mm',
    material: 'Powder-Coated Galvanized Steel · 304 Brushed Stainless Worktop',
    datum: 'X = -360..+500 mm · Y = 0..920 mm · Z = +9.5..+619.5 mm (55 mm rear chase)',
    unitCostAud: '~$165 AUD (IKEA AU)',
    useCase: 'Shelters 125 L of chemical stock from UV sun and rain directly beneath the wet pump housing while providing an ergonomic 920 mm tall brushed stainless worktop right below the bottom gland bulkhead (200 mm gap) for refilling, mixing, and testing reagents.',
    specs: [
      ['IKEA SKU', 'GRILLSKÄR Outdoor Kitchen Unit (AU combo 894.004.05)'],
      ['Pier Fit', 'X = -360..+500 mm → 30 mm clear of tank (+530), 200 mm clear of window (-560)'],
      ['Rear Service Chase', '55 mm clear gap behind back wall for 25 mm metric rainwater line'],
      ['Top Clearance', '200 mm open gap from 920 mm worktop up to wet cabinet floor (Y=1,120)'],
      ['Adjustable Feet', '4× leveling feet compensate for sloped outdoor concrete paving']
    ],
    dfmNotes: [
      'Line both internal steel shelves with cheap rimmed polypropylene boot trays (~$8 Bunnings) to provide instant secondary spill bunding and protect the powder coat from acid drips.'
    ],
    alternatives: [
      {
        name: 'IKEA GRILLSKÄR 860×610×920 mm Outdoor Steel Bench (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$165 AUD)',
        scores: { cost: 9, reliability: 9, serviceability: 10, compactness: 9, durability: 8 },
        pros: ['Tailor-made width fits the 1,090 mm pier beside the rainwater tank like a glove', 'Brushed stainless top + magnetic double doors look clean and architectural'],
        cons: ['Galvanized steel base is not acid-proof without plastic liner trays'],
        verdict: 'Unbeatable outdoor utility aesthetics and exact dimensional fit.'
      },
      {
        name: 'Keter Unity / XL Resin UV-Polymer Outdoor Prep Cabinet',
        selected: false,
        costDelta: '+$85 AUD (+52%)',
        scores: { cost: 7, reliability: 8, serviceability: 9, compactness: 7, durability: 9 },
        pros: ['100% rust-proof polypropylene body impervious to spilled pH-Down acid'],
        cons: ['Wider (~1,240 mm) than the 1,090 mm pier — collides with either rainwater tank or window'],
        verdict: 'Corrosion-proof, but won’t fit the locked pier geometry.'
      }
    ]
  },
  {
    id: 'L0-35',
    tier: 0,
    parentId: 'L1-17',
    childrenIds: [],
    title: '10× HDPE Dosing Vessels (5× 20 L Side-QD Buckets + 5× 5 L Drums)',
    subtitle: '125 L total translucent HDPE chemical inventory featuring zero-height 90° side-shoulder dry-break QDs on 20 L buckets & flush vacuum breathers',
    domain: 'External Mount',
    category: 'Storage & Mixing',
    renderFile: 'l0_35.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '5× 20 L buckets + 5× 5 L drums (125 L)',
    dims: '20 L: Ø300/270×385 mm · 5 L: Ø150×305 mm',
    material: 'Food/Chemical-Grade Translucent HDPE · Acetal 90° QDs · Silicone Dip Tubes',
    datum: 'Inside GRILLSKÄR lower & upper shelves (Y = 110..880 mm)',
    unitCostAud: '~$50 AUD (vessels + breathers)',
    useCase: 'Matches real reagent consumption rates (5 high-volume 20 L buckets for base macronutrients + 5 compact 5 L drums for trace additives/acids) inside the exact GRILLSKÄR shelf heights. Mounting 90° dry-break quick-disconnects into the SIDE SHOULDER of each 20 L bucket adds 0 mm above the 385 mm lid so buckets slide out effortlessly beneath the upper shelf without kinking hoses.',
    specs: [
      ['20 L Buckets (B1–B5)', 'Ø300 top / Ø270 bot × 385 mm H tapered HDPE w/ wire bail handle'],
      ['Side-Shoulder 90° QDs', 'Zero overhead height penalty; internal weighted rigid dip tube to floor'],
      ['Vacuum Breather', 'Flush 2.2 mm lid breather check-disc prevents vacuum collapse while pumping'],
      ['5 L Drums (C6–C10)', 'Ø150 × 305 mm H HDPE jerrycans w/ vented top barb screw caps'],
      ['Visual Readout', 'Translucent milk-white walls + bold unit color tags show fill level at a glance']
    ],
    dfmNotes: [
      'Always weight the bottom end of each internal silicone suction dip tube with a stainless 316 nut or ceramic sinker + fine mesh screen so the tube never curls upward above the liquid!'
    ],
    alternatives: [
      {
        name: '5× 20 L Side-Shoulder 90° QD Buckets + 5× 5 L Drums (125 L) (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$50 AUD)',
        scores: { cost: 10, reliability: 9, serviceability: 10, compactness: 9, durability: 9 },
        pros: ['Zero-height side-shoulder 90° QDs unlock effortless straight-out bucket swaps inside tight shelf height', 'Asymmetric 20 L / 5 L split maximizes refill interval across all 10 nutrients'],
        cons: ['Round buckets leave slightly more corner air space than square cube jerrycans'],
        verdict: 'Cleverly engineered around exact GRILLSKÄR interior shelf height.'
      },
      {
        name: '10× Narrow 10 L Rectangular Stackable HDPE Jerrycans (Top Cap Dip Tubes)',
        selected: false,
        costDelta: '+$25 AUD (+50%)',
        scores: { cost: 8, reliability: 9, serviceability: 8, compactness: 10, durability: 9 },
        pros: ['Rectangular packing wastes zero shelf space; screw caps seal tighter for transport'],
        cons: ['Top-mounted hose fittings clash with upper shelf during slide-out unless lowering capacity to 5–8 L'],
        verdict: 'Side-shoulder 90° QDs on tapered 20 L pails win on vertical clearance and bulk capacity.'
      }
    ]
  },
  {
    id: 'L0-36',
    tier: 0,
    parentId: 'L1-18',
    childrenIds: [],
    title: 'Tall DN150 DWV Mixing Column, UV Sleeve, Thrust Bracket & Capacitive Sensors',
    subtitle: 'Wall-mounted Ø150 mm PVC batch chamber with black UV algae shield, front sight slit, 35 kg SS316 axial thrust bracket & 3× non-contact pucks',
    domain: 'External Mount',
    category: 'Storage & Mixing',
    renderFile: 'l0_36.webp',
    renderSource: 'Cycles Ray-Traced CAD',
    dxfKey: null,
    qty: '1 mixing column + 3 sensors + thrust bracket',
    dims: 'Ø150 OD × 1,050+ H mm · 22 mm rail standoff',
    material: 'DN150 DWV PVC · Matte UV Wrap · 316SS Thrust Bracket & Clamps · XKC-Y25',
    datum: 'Left Pier X = -476 mm · Y = 1,120..2,220 mm · Z = +137.5 mm',
    unitCostAud: '~$80 AUD',
    useCase: 'Acts as the central aerated homogenization reactor where freshwater from the 10,000 L tank meets all 10 metered chemical charges. A heavy welded 316SS axial thrust bracket under the bottom reducer carries the full ~35 kg wet load safely into the brick wall, while bare-PVC windows cut cleanly through the black UV algae sleeve let 3 external non-contact capacitive sensors bond flush to the pipe wall with zero wetted penetrations.',
    specs: [
      ['Pipe Body', 'DN150 DWV PVC (~15.5 L/m internal capacity, 200 mm top foam zone)'],
      ['UV / Algae Shield', 'Opaque matte-black sleeve w/ front vertical sight slit & 3 sensor cutouts'],
      ['Non-Contact Sensors', '3× XKC-Y25 capacitive pucks (LOW, MID, HIGH) bonded flush to bare PVC'],
      ['Axial Load Support', 'Heavy SS316 gusseted thrust ring bracket carrying 30–35 kg wet weight'],
      ['Dump Discharge', 'Bottom concentric reducer + motorized 12V/24V stainless/PVC ball valve']
    ],
    dfmNotes: [
      'Ensure capacitive sensor cutouts in the black UV sleeve are ≥ Ø45 mm so the Ø32 mm sensor puck + EPDM bezel sit dead-flat against bare PVC with zero sleeve step.',
      'Auto-clamping algorithm in `extPvcColumn.js` guarantees top rail clamp never floats above a shortened column and adds a 3rd brick wall clamp if column rises >220 mm above top timber rail.'
    ],
    alternatives: [
      {
        name: 'Wall-Mounted DN150 DWV PVC Column + SS Thrust Bracket + 3× Capacitive Pucks (Baseline)',
        selected: true,
        costDelta: 'Baseline (~$80 AUD)',
        scores: { cost: 10, reliability: 9, serviceability: 9, compactness: 10, durability: 9 },
        pros: ['Fits narrow 150 mm left pier strip with zero walkway intrusion', 'Zero wetted sensor holes — capacitive pucks sense right through 4 mm PVC wall'],
        cons: ['~15 L working batch volume requires multiple cycles for very large 100 L+ irrigation zones'],
        verdict: 'Maximum mixing efficiency and instrumentation reliability in minimum wall space.'
      },
      {
        name: 'Submersible Hydrostatic 4–20 mA Pressure Transducer (Continuous Level)',
        selected: false,
        costDelta: '+$65 AUD (+81%)',
        scores: { cost: 7, reliability: 9, serviceability: 8, compactness: 10, durability: 8 },
        pros: ['Continuous 1 mm real-time liter readout across entire column height (replaces 3 discrete pucks)'],
        cons: ['Wetted stainless diaphragm sits in aggressive mixed fertilizers; requires analog ADC + 4–20 mA shunt resistor'],
        verdict: 'Nice upgrade if continuous batch-volume logging is desired; 3 external capacitive pucks are simpler and never touch liquid.'
      }
    ]
  }
];
