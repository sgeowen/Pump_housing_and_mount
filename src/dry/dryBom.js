import * as THREE from 'three';
import { DRY_M, DRY_BOM_KEY, DRY_BEACON_DUR } from './dryConstants.js';
import { dryState, dryBomState, dryCtx } from './dryState.js';
import { flyDryCamera } from './dryCamera.js';

export function getDryBomItems() {
  const isInt = dryState.brickMode === 'internal';
  const { pcb3, pcb1, pcb2a, pcb2b, psuBay, airBay, podX, podBotY, podZ, glands } = DRY_M;
  return [
    { id: 'eldon-dry', cat: 'Enclosure', name: 'ELDON MAS0504021R1021 Dry Cabinet (Purchased)', spec: '500×400×210 mm IP66 RAL1021 + 350×470×2 mm Galv Plate', qty: 1, unit: 'pcs', focus: () => ({ t: [0, 250, 80], c: [240, 290, 740] }) },
    { id: 'esp-pod', cat: 'Controller', name: 'DN50 PVC Pipe Pod + End Caps + Clamps', spec: 'Ø60×185 mm UV PVC + Threaded Screw Cap (Wi-Fi Clear to Home Assistant)', qty: 1, unit: 'set', focus: () => ({ t: [podX, podBotY + 95, podZ], c: [-460, 415, 290] }) },
    { id: 'esp32', cat: 'Controller', name: 'ESP32-WROOM-32 DevKit + I2C Cable', spec: 'Local fine timers, sensor reads & max-runtime safety interlocks; reports to Home Assistant', qty: 1, unit: 'pcs', focus: () => ({ t: [podX, podBotY + 115, podZ], c: [-410, 415, 210] }) },
    { id: 'pcb3', cat: 'PCB', name: 'PCB 3: Hand-Soldered Sensor Input & I2C Hub', spec: '156×115 mm (GND_ISO) • Through-hole 2× MCP23017 DIP-28 + RC debounce', qty: 1, unit: 'pcs', focus: () => ({ t: [pcb3.cx, pcb3.cy, 35], c: [pcb3.cx - 40, pcb3.cy + 15, 240] }) },
    { id: 'pcb1', cat: 'PCB', name: 'PCB 1: Hand-Soldered Power & Isolation Board', spec: '156×115 mm • Vertical GND_ISO/GND_PWR barrier + 4× ATO fuses (AC switched via HA Tapo P110)', qty: 1, unit: 'pcs', focus: () => ({ t: [pcb1.cx, pcb1.cy, 35], c: [pcb1.cx + 45, pcb1.cy + 15, 240] }) },
    { id: 'pcb2', cat: 'PCB', name: 'PCB 2A & 2B: Hand-Soldered Relay & Opto Driver Boards', spec: '2× 160×125 mm • Through-hole PC817 optocouplers + relays / MOSFETs + LEDs', qty: 2, unit: 'pcs', focus: () => ({ t: [0, pcb2a.cy, 35], c: [0, pcb2a.cy + 15, 340] }) },
    { id: 'pc847', cat: 'Isolation', name: 'PC817 Through-Hole Optocouplers (DIP-4 / Quad Bank)', spec: 'Hand-soldered DIP optocouplers straddling isolation slots (field-repairable with basic iron)', qty: 28, unit: 'ch', focus: () => ({ t: [pcb2a.cx, pcb2a.cy + 20, 35], c: [pcb2a.cx + 20, pcb2a.cy + 25, 195] }) },
    { id: 'mcp23017', cat: 'Logic IC', name: 'MCP23017-E/SP 16-Bit I2C I/O Expanders', spec: 'DIP-28 in IC sockets (2× on PCB 3 inputs, 1× each on PCB 2A/2B)', qty: 4, unit: 'pcs', focus: () => ({ t: [pcb3.cx, pcb3.cy + 14, 35], c: [pcb3.cx, pcb3.cy + 20, 200] }) },
    { id: 'iso-dcdc', cat: 'Power', name: 'Isolated 15V → 5V DC-DC Module (6W)', spec: 'URB2405YMD-6WR3 / SKA05 • Powers ESP32 + PCB 3 + PC817 Opto LEDs', qty: 1, unit: 'pcs', focus: () => ({ t: [pcb1.cx - 38, pcb1.cy + 4, 38], c: [pcb1.cx - 20, pcb1.cy + 15, 185] }) },
    { id: 'boost-24v', cat: 'Power', name: '15V → 24V (150W) Heatsinked Boost Converter', spec: '10A input rating • Drives 20× peristaltic pumps & NC auto-return ball valves', qty: 1, unit: 'pcs', focus: () => ({ t: [pcb1.cx + 26, pcb1.cy + 14, 48], c: [pcb1.cx + 55, pcb1.cy + 20, 210] }) },
    { id: 'surface-psu', cat: 'Power', name: '15V 6A (90W) DC PSU (AC Orchestrated via Tapo P110)', spec: isInt ? '15V DC 6A (90W) • Mounted internally; Home Assistant switches 240V AC via Tapo P110' : '15V DC 6A (90W) • Fed via HA-orchestrated Tapo P110; safe ELV DC enters bottom-left gland', qty: 1, unit: 'pcs', focus: () => ({ t: [psuBay.cx, psuBay.cy, 38], c: [psuBay.cx - 30, psuBay.cy + 25, 250] }) },
    { id: 'din-terms', cat: 'Wiring', name: isInt ? 'Bracket & Straps for Internal 15V PSU' : 'TS35 DIN Rail + 12× Feed-Through Terminals', spec: isInt ? '130×70×30 mm PSU clamp bracket' : 'Color-coded 15V IN / 24V BUS / Valves / Earth', qty: 1, unit: 'set', focus: () => ({ t: [psuBay.cx, psuBay.cy, 38], c: [psuBay.cx - 30, psuBay.cy + 25, 250] }) },
    { id: 'mosfets', cat: 'Power', name: 'Through-Hole Relays / Logic N-MOSFETs + Flyback Diodes', spec: 'Hand-soldered low-side pump & valve drivers behind PC817 galvanic isolation', qty: 20, unit: 'sets', focus: () => ({ t: [pcb2a.cx - 10, pcb2a.cy - 10, 38], c: [pcb2a.cx, pcb2a.cy - 10, 195] }) },
    { id: 'relays', cat: 'Power', name: 'Through-Hole Control Relays (PVC, 800L Tank, Mains Air-Gap & Air)', spec: 'Drives fail-closed NC valves (15 mm hydro dump, 800 L tank, upstream mains air-gap) + air pump', qty: 4, unit: 'pcs', focus: () => ({ t: [pcb2a.cx + 58, pcb2a.cy - 16, 40], c: [pcb2a.cx + 75, pcb2a.cy - 10, 195] }) },
    { id: 'air-pump', cat: 'Pneumatics', name: 'Compact Diaphragm Air Pump + 4× Rubber Feet', spec: 'Vibration-isolated on galv shelf; agitates single-batch mixing column', qty: 1, unit: 'set', focus: () => ({ t: [airBay.cx, airBay.cy, 58], c: [airBay.cx + 35, airBay.cy + 30, 260] }) },
    { id: 'breather', cat: 'Pneumatics', name: 'M20 Stainless Filtered Breather Intake Gland', spec: 'Allows clean air intake into IP66 cabinet without vacuum', qty: 1, unit: 'pcs', focus: () => ({ t: [glands.airBreather.x, 0, glands.airBreather.z], c: [220, -45, 220] }) },
    { id: 'anti-siphon', cat: 'Pneumatics', name: 'Inline Check Valve + Bulkhead Barb + Silicone Airline', spec: 'Rises to Y=545 mm above PVC column top to block siphoning', qty: 1, unit: 'set', focus: () => ({ t: [236, 205, glands.airOutBarb.z], c: [380, 260, 260] }) },
    { id: 'wire-ducts', cat: 'Wiring', name: 'Slotted PVC Wiring Ducts (336×25×30 mm)', spec: 'Upper (Y=330) & Lower (Y=157) separating logic & power', qty: 2, unit: 'pcs', focus: () => ({ t: [0, 330, 32], c: [0, 345, 310] }) },
    { id: 'glands', cat: 'Enclosure', name: 'IP66 Cable Glands (2× M25, 3× M16, 2× M12)', spec: 'Consolidated bottom/side entries + 1× M12 on PVC pod', qty: 7, unit: 'pcs', focus: () => ({ t: [0, 0, 90], c: [0, -65, 265] }) },
    { id: 'standoffs', cat: 'Hardware', name: 'M3×12 mm Brass Hex Standoffs + Screws', spec: '4 per PCB across PCB 1, 2A, 2B, 3', qty: 16, unit: 'sets', focus: () => ({ t: [pcb3.cx + 70, pcb3.cy - 50, 24], c: [pcb3.cx + 120, pcb3.cy - 40, 140] }) },
    { id: 'umb-pump', cat: 'Cables', name: '22-Core Braided Pump Umbilical (Dry → Wet)', spec: 'Consolidated 2× +24V common banks + 20× low-side returns', qty: 0.5, unit: 'm', focus: () => ({ t: [glands.wetPumpUmb.x, -75, glands.wetPumpUmb.z], c: [110, -75, 260] }) },
    { id: 'umb-sens', cat: 'Cables', name: '23-Core Shielded Sensor Umbilical (Wet → Dry)', spec: 'Consolidated VCC/COM + 10× EPT flow + 10× M10 floats', qty: 0.5, unit: 'm', focus: () => ({ t: [glands.wetSensUmb.x, -75, glands.wetSensUmb.z], c: [-130, -75, 260] }) }
  ];
}

export function renderDryBom() {
  const listEl = document.getElementById('bom-list');
  if (!listEl) return;
  const items = getDryBomItems();
  const done = items.filter((it) => !!dryBomState.checked[it.id]).length;
  const pct = Math.round((done / items.length) * 100);

  document.getElementById('bom-pill-count').textContent = `${done}/${items.length}`;
  document.getElementById('bom-progress-text').textContent = `${done} / ${items.length} (${pct}%)`;
  document.getElementById('bom-progress-bar').style.width = `${pct}%`;

  const q = dryBomState.search.trim().toLowerCase();
  const filtered = items.filter((it) => !q || it.name.toLowerCase().includes(q) || it.spec.toLowerCase().includes(q) || it.cat.toLowerCase().includes(q));
  listEl.innerHTML = '';

  filtered.forEach((it) => {
    const checked = !!dryBomState.checked[it.id];
    const row = document.createElement('div');
    row.className = checked ? 'bom-row is-done' : 'bom-row';

    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = checked;
    cb.className = 'bom-row-cb';
    cb.addEventListener('click', (e) => e.stopPropagation());
    cb.addEventListener('change', () => {
      dryBomState.checked[it.id] = cb.checked;
      try { localStorage.setItem(DRY_BOM_KEY, JSON.stringify(dryBomState.checked)); } catch (_) {}
      renderDryBom();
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

    row.appendChild(cb);
    row.appendChild(body);
    row.addEventListener('click', () => {
      const f = it.focus();
      flyDryCamera(new THREE.Vector3(...f.c), new THREE.Vector3(...f.t));
      dryCtx.groups.beacon.position.set(...f.t);
      dryCtx.groups.beacon.visible = true;
      dryCtx.beaconTimer = DRY_BEACON_DUR;
    });
    listEl.appendChild(row);
  });
}
