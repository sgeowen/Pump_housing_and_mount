import * as THREE from 'three';
import { M, BOM_KEY, BEACON_DUR } from '../config/constants.js';
import { state, routingData, bomState, ctx } from '../state/appState.js';
import { flyCamera } from '../three/camera.js';

export function getBomItems() {
  const isLR = state.routeArch === 'left_right';
  const totalTubeM = ((routingData.totalInternalMm + routingData.totalExternalMm) * 1.15 / 1000).toFixed(1);
  return [
    { id: 'eldon', cat: 'Enclosure', name: 'ELDON MAS0504021R1021 (RAL 1021 Yellow)', spec: '500×400×210 mm IP66 + 350×470×2 mm Galv Plate', qty: 1, unit: 'pcs', focus: () => ({ t: [0, 250, 90], c: [265, 295, 625] }) },
    { id: 'din-rails', cat: 'Structure', name: 'TS35×7.5 Slotted Steel DIN Rails (380 mm)', spec: `Rail 1 (${state.rail1Y}), Rail 2 (${state.rail2Y}), Rail 3 (${state.rail3Y} mm)`, qty: 3, unit: 'pcs', focus: () => ({ t: [0, state.rail2Y, 25], c: [210, state.rail2Y + 25, 390] }) },
    { id: 'green-clips', cat: 'Structure', name: 'Green 43×10×20 mm DIN Clips + 6× M5 Heels', spec: isLR ? '8/10 pack used (3 R1 + 3 R2 + 2 R3, 2 spares)' : '10/10 pack used', qty: isLR ? 8 : 10, unit: 'pcs', focus: () => ({ t: [126, state.rail1Y, 27], c: [255, state.rail1Y + 20, 145] }) },
    { id: 'brackets', cat: 'Structure', name: 'Slotted 304 Stainless L-Brackets (80×19×80×3 mm)', spec: '6× structural brackets (R1 Pumps + R2 PVC)', qty: isLR ? 6 : 8, unit: 'pcs', focus: () => ({ t: [-126, state.rail1Y, 55], c: [-255, state.rail1Y + 25, 185] }) },
    { id: 'downpipe', cat: 'Structure', name: 'Laser-Cut Flat Mount Plates (Ferracut, No Bends)', spec: '2× 320×150×3 mm (5005H34 Al or Mild Steel) — Pump + PVC Column plates', qty: 2, unit: 'pcs', focus: () => ({ t: [0, state.rail1Y + 12, 110], c: [210, state.rail1Y + 60, 310] }) },
    { id: 'm6-tie-rods', cat: 'Hardware', name: 'M6 Threaded Tie-Rods + Washers + Nyloc Nuts', spec: '4× vertical rods at X=±148, Z=12/138 joining both flat plates (16× nuts/washers)', qty: 4, unit: 'sets', focus: () => ({ t: [148, (state.rail1Y + state.rail2Y) / 2, 175], c: [265, (state.rail1Y + state.rail2Y) / 2 + 20, 290] }) },
    { id: 'pumps', cat: 'Fluid', name: 'Kamoer NKP-DA-S10B Peristaltic Pumps (24V DC)', spec: 'Row-matched 4×5 grid (320×150 mm flat plate), 85 mL/min — Norprene/Viton squeeze tube on U9–U10 pH', qty: 20, unit: 'pcs', focus: () => ({ t: [0, state.rail1Y - 12, 100], c: [170, state.rail1Y - 25, 310] }) },
    { id: 'm3-nylocs', cat: 'Hardware', name: 'M3×16 mm Stainless Bolts + Washers + Nylocs', spec: '2 per pump (5.5 mm AF blue Nyloc lock nuts) on 3 mm flat plate', qty: 40, unit: 'sets', focus: () => ({ t: [-30, state.rail1Y + 18, 80], c: [95, state.rail1Y + 55, 210] }) },
    { id: 'dn25-pipes', cat: 'Sensing', name: 'DN25 Pressure PVC Pipe (Ø33.5 OD × 105 mm)', spec: 'Hollow wells solvent-welded through Rail 2 deck', qty: 10, unit: 'pcs', focus: () => ({ t: [0, state.rail2Y + 30, 100], c: [185, state.rail2Y + 60, 290] }) },
    { id: 'reducers-15', cat: 'Sensing', name: '25×15 mm Pressure PVC Reducing Couplings', spec: 'Glues directly to DN25 pipe & 15 mm iron adaptor', qty: 10, unit: 'pcs', focus: () => ({ t: [0, state.rail2Y - 40, 100], c: [145, state.rail2Y - 42, 235] }) },
    { id: 'iron-adapt', cat: 'Sensing', name: '15 mm Spigot × Female BSP PVC Iron Adaptors', spec: 'Mates with 25×15 reducer & 4-G1/2-4 barb tee + PTFE', qty: 10, unit: 'pcs', focus: () => ({ t: [0, state.rail2Y - 58, 100], c: [145, state.rail2Y - 60, 230] }) },
    { id: 'dual-barbs', cat: 'Fluid', name: '4-G1/2-4 PP/PVDF Horizontal Dual-Barb Tees (PTFE Sealed)', spec: '49 mm wide, clocked 32° into rear/front Z-alleys (PP/PVDF — zero brass or POM on pH)', qty: 10, unit: 'pcs', focus: () => ({ t: [0, state.rail2Y - 74, 110], c: [105, state.rail2Y - 82, 230] }) },
    { id: 'm10-floats', cat: 'Sensing', name: 'M10 Vertical Float Switches + U-PVC Offcut Plates', spec: '45×25×4.5 mm U-slotted PVC + Ø10.5 mm M10 nuts', qty: 10, unit: 'sets', focus: () => ({ t: [0, state.rail2Y + 92, 100], c: [125, state.rail2Y + 125, 225] }) },
    { id: 'm6-cal', cat: 'Hardware', name: 'M6×125 mm 304 Rod + Brass Knurled + Wing Nuts', spec: 'Tool-free 1.0 mm/turn float calibration stack (dry non-wetted exterior)', qty: 10, unit: 'sets', focus: () => ({ t: [21, state.rail2Y + 92, 100], c: [135, state.rail2Y + 120, 215] }) },
    { id: 'flow-sensors', cat: 'Fluid', name: 'EPT SZ Inline Barbed Water Flow Sensors (PP/PVDF on pH)', spec: 'Staggered 126/170 mm on 12.6 mm pitch (PP/PVDF/PSU bodies on U9–U10 pH)', qty: 10, unit: 'pcs', focus: () => ({ t: [-M.hoseGuideX, 150, 100], c: [-325, 170, 225] }) },
    { id: 'silicone-clips', cat: 'Fluid', name: '5-Slot Soft Silicone Cable Clips (Wall-Mounted)', spec: '8× total (12.6 mm wide pitch across Z=48..161 mm)', qty: 8, unit: 'pcs', focus: () => ({ t: [-M.hoseGuideX, 92, 100], c: [-310, 125, 225] }) },
    { id: 'elbows-90', cat: 'Fluid', name: '4 mm Stepped 90° Barbed Elbow Fittings (Virgin PP/PVDF)', spec: `Live count for ${state.routeArch} corridors (virgin PP/PVDF — zero brass or POM on pH)`, qty: routingData.fittings.elbows90, unit: 'pcs', focus: () => ({ t: [-M.hoseGuideX, 200, 100], c: [-295, 225, 215] }) },
    { id: 'joiners-str', cat: 'Fluid', name: '4 mm Straight Double-Barb Inline Joiners (Virgin PP/PVDF)', spec: 'Serviceable break-points on Left UP & Right DOWN risers (zero POM/brass on pH)', qty: Math.max(20, routingData.fittings.joinersStraight), unit: 'pcs', focus: () => ({ t: [M.hoseGuideX, 146, 100], c: [315, 160, 215] }) },
    { id: 'springs', cat: 'Fluid', name: 'Stainless Anti-Kink Spring Guards + Pinch Clamps', spec: '20× external non-wetted barb bend-guards + retaining clamps', qty: 20, unit: 'sets', focus: () => ({ t: [0, state.rail2Y - 74, 110], c: [105, state.rail2Y - 82, 225] }) },
    { id: 'tubing', cat: 'Fluid', name: state.tubingType === 'silicone' ? '3×5 mm Silicone (U1–U8) + Norprene/Viton (U9–U10 pH)' : '4×2.5 mm PU (U1–U8) + Norprene/Viton (U9–U10 pH)', spec: 'Exact computed cut length + 15% waste allowance; strong acid/KOH strictly Norprene/Santoprene/Viton', qty: totalTubeM, unit: 'm', focus: () => ({ t: [0, 56, 110], c: [220, 85, 310] }) },
    { id: 'gland', cat: 'Fluid', name: 'Bottom Gland PVC Bulkhead + 20× PP/PVDF Hex Barbs & Viton/EPDM O-Rings', spec: '294×86×4.5 mm (10 Left IN / 10 Right OUT / Dry Center; zero brass or POM)', qty: 1, unit: 'set', focus: () => ({ t: [0, 12, 106], c: [195, 65, 275] }) },
    { id: 'rail3-clips', cat: 'Electrical', name: 'Rail 3 Isolated Lever Terminal Clips (90 Conductors)', spec: '50 Rear Sensors + 40 Front Pumps', qty: 90, unit: 'pcs', focus: () => ({ t: [0, state.rail3Y, 55], c: [180, state.rail3Y + 15, 270] }) },
    { id: 'wire-loom', cat: 'Electrical', name: '3-Sub-Loom Rear Wire Harness + 7× Grommets', spec: 'Behind galv plate: 24V Motors (L), Flow (C), Floats (R)', qty: 1, unit: 'set', focus: () => ({ t: [0, 260, 10], c: [-240, 290, -210] }) },
    { id: 'pet-sleeve', cat: 'Electrical', name: '12 mm Braided PET Sleeving (Umbilical Exit)', spec: '3× dry exiting controller bundles through gland', qty: 3, unit: 'm', focus: () => ({ t: [0, -10, 74], c: [155, 20, 210] }) },
    { id: 'ratchet', cat: 'Tools', name: '90° 1/4" Mini Bit Ratchet + 5.5 mm Hex Socket', spec: '26 mm working head height — stored on right wall', qty: 1, unit: 'set', focus: () => ({ t: [M.toolWallX, M.toolWallY, M.toolWallZ], c: [45, M.toolWallY + 25, M.toolWallZ + 120] }) },
    { id: 'terry-clips', cat: 'Tools', name: 'Spring-Steel Terry Tool Clips (Wall Storage)', spec: 'Holds 90° mini ratchet flush to inside right wall', qty: 2, unit: 'pcs', focus: () => ({ t: [M.toolWallX, M.toolWallY, M.toolWallZ], c: [45, M.toolWallY + 25, M.toolWallZ + 120] }) },
    { id: 'm4-hw', cat: 'Hardware', name: 'M4×16 mm Stainless Bolts + Washers + Nylocs', spec: 'Brackets to green clips + downpipe lap bolts', qty: 24, unit: 'sets', focus: () => ({ t: [0, state.rail1Y, 37], c: [160, state.rail1Y + 20, 180] }) }
  ];
}

export function renderBom() {
  const listEl = document.getElementById('bom-list');
  if (!listEl) return;
  const items = getBomItems();
  const done = items.filter((it) => !!bomState.checked[it.id]).length;
  const pct = Math.round((done / items.length) * 100);
  document.getElementById('bom-pill-count').textContent = `${done}/${items.length}`;
  document.getElementById('bom-progress-text').textContent = `${done} / ${items.length} (${pct}%)`;
  document.getElementById('bom-progress-bar').style.width = `${pct}%`;

  const q = bomState.search.trim().toLowerCase();
  const filtered = items.filter((it) => !q || it.name.toLowerCase().includes(q) || it.spec.toLowerCase().includes(q) || it.cat.toLowerCase().includes(q));
  listEl.innerHTML = '';

  filtered.forEach((it) => {
    const checked = !!bomState.checked[it.id];
    const row = document.createElement('div');
    row.className = checked ? 'bom-row is-done' : 'bom-row';

    const cb = document.createElement('input');
    cb.type = 'checkbox'; cb.checked = checked;
    cb.className = 'bom-row-cb';
    cb.addEventListener('click', (e) => e.stopPropagation());
    cb.addEventListener('change', () => {
      bomState.checked[it.id] = cb.checked;
      try { localStorage.setItem(BOM_KEY, JSON.stringify(bomState.checked)); } catch (_) {}
      renderBom();
    });

    const body = document.createElement('div');
    body.className = 'bom-row-body';
    body.innerHTML = `
      <div class="bom-row-top">
        <span class="bom-row-name">${it.name}</span>
        <span class="bom-qty-badge">${it.qty} ${it.unit}</span>
      </div>
      <div class="bom-row-spec">${it.spec}</div>
    `;

    row.appendChild(cb); row.appendChild(body);
    row.addEventListener('click', () => {
      const f = it.focus();
      flyCamera(new THREE.Vector3(...f.c), new THREE.Vector3(...f.t));
      ctx.groups.beacon.position.set(...f.t);
      ctx.groups.beacon.visible = true;
      ctx.beaconTimer = BEACON_DUR;
    });
    listEl.appendChild(row);
  });
}
