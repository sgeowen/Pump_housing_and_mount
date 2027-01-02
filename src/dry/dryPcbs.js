import * as THREE from 'three';
import { DRY_M } from './dryConstants.js';
import { dryCtx } from './dryState.js';
import { createDrySilkscreenPlane } from './dryMaterials.js';
import { disposeGroup, addEdges, setShadowFlags } from '../three/geometry.js';

function makeDryPcbBase(cx, cy, w, h, boardMat, title, subtitle, accentHex) {
  const grp = new THREE.Group();
  const zBack = DRY_M.galvFrontZ;
  const zPcbCenter = DRY_M.pcbRearZ + DRY_M.pcbT / 2;
  const zTop = DRY_M.pcbRearZ + DRY_M.pcbT;

  // Board substrate
  const board = new THREE.Mesh(new THREE.BoxGeometry(w, h, DRY_M.pcbT), boardMat);
  board.position.set(cx, cy, zPcbCenter);
  addEdges(board, 0x0f172a, 0.5);
  grp.add(board);

  // 4x M3 Brass Hex Standoffs + Stainless Screws
  const standoffGeo = new THREE.CylinderGeometry(3.2, 3.2, DRY_M.standoffZ, 6);
  standoffGeo.rotateX(Math.PI / 2);
  const screwGeo = new THREE.CylinderGeometry(2.8, 2.8, 2.2, 12);
  screwGeo.rotateX(Math.PI / 2);

  const offX = w / 2 - 7.5;
  const offY = h / 2 - 7.5;
  [-offX, offX].forEach((dx) => {
    [-offY, offY].forEach((dy) => {
      const st = new THREE.Mesh(standoffGeo, dryCtx.mats.brass);
      st.position.set(cx + dx, cy + dy, zBack + DRY_M.standoffZ / 2);
      const sc = new THREE.Mesh(screwGeo, dryCtx.mats.chrome);
      sc.position.set(cx + dx, cy + dy, zTop + 1.1);
      grp.add(st, sc);
    });
  });

  // Top silkscreen nameplate
  const lbl = createDrySilkscreenPlane(title, subtitle, Math.min(w - 22, 136), 19, accentHex);
  lbl.position.set(cx, cy + h / 2 - 12.5, zTop + 0.35);
  grp.add(lbl);

  return { grp, zTop };
}

function makeDipIc(x, y, zTop, w, h, d, pinCountPerSide, bodyMat, mats, alongX = true) {
  const grp = new THREE.Group();
  grp.position.set(x, y, zTop);

  // Socket + IC Body
  const sock = new THREE.Mesh(new THREE.BoxGeometry(w + 1.2, h + 1.2, 2.2), mats.icBlack);
  sock.position.z = 1.1;
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), bodyMat);
  body.position.z = 2.2 + d / 2;
  addEdges(body, 0x334155, 0.4);
  grp.add(sock, body);

  // Pin-1 orientation dot
  const dot = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.4, 10), mats.silkWhite);
  dot.rotation.x = Math.PI / 2;
  dot.position.set(-w / 2 + 2.4, h / 2 - 2.0, 2.2 + d + 0.2);
  grp.add(dot);

  // Metal DIP Pins along both long edges
  const pinGeo = new THREE.BoxGeometry(0.9, 1.4, 2.8);
  const span = (alongX ? w : h) - 3.6;
  const step = span / Math.max(1, pinCountPerSide - 1);
  for (let i = 0; i < pinCountPerSide; i++) {
    const pos = -span / 2 + i * step;
    [-1, 1].forEach((side) => {
      const p = new THREE.Mesh(pinGeo, mats.chrome);
      if (alongX) {
        p.position.set(pos, side * (h / 2 + 0.6), 1.4);
      } else {
        p.rotation.z = Math.PI / 2;
        p.position.set(side * (w / 2 + 0.6), pos, 1.4);
      }
      grp.add(p);
    });
  }
  return grp;
}

function makeTerminalBlock(x, y, zTop, len, isHorizontal, mat, mats, screwCount = 4) {
  const grp = new THREE.Group();
  grp.position.set(x, y, zTop);
  const w = isHorizontal ? len : 9.5;
  const h = isHorizontal ? 9.5 : len;
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, 11.5), mat);
  body.position.z = 5.75;
  addEdges(body, 0x052e16, 0.45);
  grp.add(body);

  const screwGeo = new THREE.CylinderGeometry(1.7, 1.7, 0.8, 10);
  screwGeo.rotateX(Math.PI / 2);
  const span = len - 5.0;
  for (let i = 0; i < screwCount; i++) {
    const off = screwCount === 1 ? 0 : -span / 2 + (i / (screwCount - 1)) * span;
    const sc = new THREE.Mesh(screwGeo, mats.chrome);
    sc.position.set(isHorizontal ? off : 0, isHorizontal ? 0 : off, 11.7);
    grp.add(sc);
  }
  return grp;
}

function makeStatusLed(x, y, zTop, initColorHex) {
  const mat = new THREE.MeshStandardMaterial({
    color: initColorHex,
    emissive: initColorHex,
    emissiveIntensity: 0.9,
    roughness: 0.25
  });
  mat.clippingPlanes = dryCtx.clipPlanes;
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1.9, 10, 8), mat);
  mesh.position.set(x, y, zTop + 2.2);
  return { mesh, mat };
}

export function buildDryPcbs() {
  disposeGroup(dryCtx.groups.pcbs);
  dryCtx.channelLeds = {
    inPumps: [],
    outPumps: [],
    pvcValve: null,
    tankValve: null,
    airPump: null,
    espLed: dryCtx.channelLeds.espLed,
    pvcSensLed: null
  };

  const mats = dryCtx.mats;
  const { pcb3, pcb1, pcb2a, pcb2b } = DRY_M;

  // =========================================================================
  // 1. PCB 3: Sensor Input & I2C Hub (GND_ISO) — Top-Left
  // =========================================================================
  const p3 = makeDryPcbBase(pcb3.cx, pcb3.cy, pcb3.w, pcb3.h, mats.pcbGreen, 'PCB 3 • SENSOR & I2C HUB', '2× MCP23017 • 32 ON/OFF IN (GND_ISO)', '#38bdf8');
  dryCtx.groups.pcbs.add(p3.grp);

  // 2x MCP23017 DIP-28 I2C Expanders (0x20, 0x21)
  p3.grp.add(makeDipIc(pcb3.cx - 28, pcb3.cy + 14, p3.zTop, 36, 10, 4.5, 14, mats.icBlack, mats, true));
  p3.grp.add(makeDipIc(pcb3.cx + 28, pcb3.cy + 14, p3.zTop, 36, 10, 4.5, 14, mats.icBlack, mats, true));

  // Instanced 32-channel pull-up resistors & debounce capacitors
  const resGeo = new THREE.BoxGeometry(3.4, 1.5, 1.4);
  const capGeo = new THREE.BoxGeometry(2.4, 1.4, 1.4);
  const resInst = new THREE.InstancedMesh(resGeo, mats.wireYellow, 32);
  const capInst = new THREE.InstancedMesh(capGeo, mats.wireOrange, 32);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 32; i++) {
    const row = Math.floor(i / 16);
    const col = i % 16;
    const rx = pcb3.cx - 58 + col * 7.8;
    const ry = pcb3.cy - 8 - row * 9.0;
    dummy.position.set(rx, ry, p3.zTop + 0.7);
    dummy.updateMatrix();
    resInst.setMatrixAt(i, dummy.matrix);
    dummy.position.set(rx, ry - 3.2, p3.zTop + 0.7);
    dummy.updateMatrix();
    capInst.setMatrixAt(i, dummy.matrix);
  }
  p3.grp.add(resInst, capInst);

  // Left-edge I2C + 5V_ISO Input Header from ESP32 PVC Pod
  const pcb3I2cIn = new THREE.Vector3(pcb3.cx - pcb3.w / 2 + 8, pcb3.cy + 4, p3.zTop + 6);
  p3.grp.add(makeTerminalBlock(pcb3I2cIn.x, pcb3I2cIn.y, p3.zTop, 26, false, mats.termBlue, mats, 5));

  // Bottom Pluggable Terminal Blocks: 10x EPT FLOW, 10x M10 FLOAT, I2C Daisy Out
  const pcb3I2cOut = new THREE.Vector3(pcb3.cx - 58, pcb3.cy - pcb3.h / 2 + 9, p3.zTop + 6);
  const pcb3FlowTerm = new THREE.Vector3(pcb3.cx - 12, pcb3.cy - pcb3.h / 2 + 9, p3.zTop + 6);
  const pcb3FloatTerm = new THREE.Vector3(pcb3.cx + 42, pcb3.cy - pcb3.h / 2 + 9, p3.zTop + 6);
  p3.grp.add(makeTerminalBlock(pcb3I2cOut.x, pcb3I2cOut.y, p3.zTop, 24, true, mats.termBlue, mats, 4));
  p3.grp.add(makeTerminalBlock(pcb3FlowTerm.x, pcb3FlowTerm.y, p3.zTop, 48, true, mats.termGreen, mats, 12));
  p3.grp.add(makeTerminalBlock(pcb3FloatTerm.x, pcb3FloatTerm.y, p3.zTop, 46, true, mats.termGreen, mats, 11));

  // Right-edge Terminal: PVC Column Sensors + Valve Limit Feedback
  const pcb3PvcSensTerm = new THREE.Vector3(pcb3.cx + pcb3.w / 2 - 8, pcb3.cy - 8, p3.zTop + 6);
  p3.grp.add(makeTerminalBlock(pcb3PvcSensTerm.x, pcb3PvcSensTerm.y, p3.zTop, 32, false, mats.termGreen, mats, 6));
  const sensLed = makeStatusLed(pcb3.cx + pcb3.w / 2 - 20, pcb3.cy - 8, p3.zTop, 0x06b6d4);
  p3.grp.add(sensLed.mesh);
  dryCtx.channelLeds.pvcSensLed = sensLed;

  // =========================================================================
  // 2. PCB 1: Power & Galvanic Isolation (15V->24V + Iso 5V) — Top-Right
  // =========================================================================
  const p1 = makeDryPcbBase(pcb1.cx, pcb1.cy, pcb1.w, pcb1.h, mats.pcbTeal, 'PCB 1 • POWER & ISOLATION', '15V→24V 150W BOOST + ISO 5V DC-DC', '#f59e0b');
  dryCtx.groups.pcbs.add(p1.grp);

  // Vertical White Galvanic Isolation Barrier Line (separates GND_ISO left vs GND_PWR right)
  const isoBar1 = new THREE.Mesh(new THREE.BoxGeometry(3.2, pcb1.h - 28, 0.5), mats.silkWhite);
  isoBar1.position.set(pcb1.cx - 38, pcb1.cy - 10, p1.zTop + 0.25);
  p1.grp.add(isoBar1);

  // Isolated 15V -> 5V DC-DC Potted Module (URB2405YMD-6WR3 style straddling barrier!)
  const isoDc = new THREE.Mesh(new THREE.BoxGeometry(25, 25, 12), mats.isoOrange);
  isoDc.position.set(pcb1.cx - 38, pcb1.cy + 4, p1.zTop + 6);
  addEdges(isoDc, 0x7c2d12, 0.5);
  p1.grp.add(isoDc);

  // Left-side 5V_ISO Output Terminal
  const pcb1Iso5Out = new THREE.Vector3(pcb1.cx - pcb1.w / 2 + 10, pcb1.cy - 8, p1.zTop + 6);
  p1.grp.add(makeTerminalBlock(pcb1Iso5Out.x, pcb1Iso5Out.y, p1.zTop, 20, false, mats.termBlue, mats, 3));

  // Heatsinked 15V -> 24V (150W) Boost Converter Assembly
  const boostX = pcb1.cx + 26;
  const boostY = pcb1.cy + 14;
  const hsBase = new THREE.Mesh(new THREE.BoxGeometry(72, 46, 5), mats.heatsinkAl);
  hsBase.position.set(boostX, boostY, p1.zTop + 2.5);
  p1.grp.add(hsBase);
  for (let f = 0; f < 9; f++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(72, 2.2, 18), mats.heatsinkAl);
    fin.position.set(boostX, boostY - 20 + f * 5.0, p1.zTop + 14);
    p1.grp.add(fin);
  }
  // Copper-wound toroid inductor + input/output filter capacitors
  const toroid = new THREE.Mesh(new THREE.TorusGeometry(9.5, 4.2, 12, 24), mats.copperCoil);
  toroid.position.set(boostX - 18, boostY - 2, p1.zTop + 26);
  p1.grp.add(toroid);
  [boostX + 14, boostX + 27].forEach((cxCap) => {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 5.5, 18, 16), mats.capBlack);
    cap.rotation.x = Math.PI / 2;
    cap.position.set(cxCap, boostY + 4, p1.zTop + 24);
    p1.grp.add(cap);
  });

  // 4x ATO Automotive Blade Fuses (Main 7.5A, IN 3A, OUT 3A, Valves/Air 3A)
  const fuseSpecs = [
    { x: pcb1.cx - 8,  mat: mats.fuseAmber },
    { x: pcb1.cx + 12, mat: mats.fuseViolet },
    { x: pcb1.cx + 32, mat: mats.fuseViolet },
    { x: pcb1.cx + 52, mat: mats.fuseRed }
  ];
  fuseSpecs.forEach((fs) => {
    const holder = new THREE.Mesh(new THREE.BoxGeometry(14, 18, 10), mats.icBlack);
    holder.position.set(fs.x, pcb1.cy - 24, p1.zTop + 5);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(10, 14, 6), fs.mat);
    blade.position.set(fs.x, pcb1.cy - 24, p1.zTop + 11);
    p1.grp.add(holder, blade);
  });

  // Bottom Terminals on PCB 1: 15V_IN + +24V_BUS / +15V_GATE OUT
  const pcb1InTerm = new THREE.Vector3(pcb1.cx - 12, pcb1.cy - pcb1.h / 2 + 9, p1.zTop + 6);
  const pcb1OutTerm = new THREE.Vector3(pcb1.cx + 42, pcb1.cy - pcb1.h / 2 + 9, p1.zTop + 6);
  p1.grp.add(makeTerminalBlock(pcb1InTerm.x, pcb1InTerm.y, p1.zTop, 28, true, mats.termGreen, mats, 4));
  p1.grp.add(makeTerminalBlock(pcb1OutTerm.x, pcb1OutTerm.y, p1.zTop, 42, true, mats.termGreen, mats, 6));

  // =========================================================================
  // 3. PCB 2A: Isolated Output Driver A (10x IN Pumps + 2x Ball Valves)
  // =========================================================================
  const p2a = makeDryPcbBase(pcb2a.cx, pcb2a.cy, pcb2a.w, pcb2a.h, mats.pcbEmerald, 'PCB 2A • DRIVER A (IN + VALVES)', '12× PC817 THT OPTO • 10 MOSFET + 2 RLY', '#34d399');
  dryCtx.groups.pcbs.add(p2a.grp);

  // Horizontal Galvanic Isolation Barrier Line across Y = 262 mm
  const barY = pcb2a.cy + 20;
  const isoBar2a = new THREE.Mesh(new THREE.BoxGeometry(pcb2a.w - 10, 3.6, 0.5), mats.silkWhite);
  isoBar2a.position.set(pcb2a.cx, barY, p2a.zTop + 0.25);
  p2a.grp.add(isoBar2a);

  // Above barrier (GND_ISO): 1x MCP23017 + I2C Header
  p2a.grp.add(makeDipIc(pcb2a.cx + 10, pcb2a.cy + 36, p2a.zTop, 36, 10, 4.5, 14, mats.icBlack, mats, true));
  const pcb2aI2c = new THREE.Vector3(pcb2a.cx - 58, pcb2a.cy + 36, p2a.zTop + 6);
  p2a.grp.add(makeTerminalBlock(pcb2aI2c.x, pcb2aI2c.y, p2a.zTop, 22, true, mats.termBlue, mats, 4));

  // Straddling barrier (Y = barY): 12x hand-soldered PC817 DIP-4 Optocouplers (ivory body!)
  for (let k = 0; k < 12; k++) {
    const ox = pcb2a.cx - 62 + k * 11.2;
    p2a.grp.add(makeDipIc(ox, barY, p2a.zTop, 5.2, 6.8, 3.8, 2, mats.optoIvory, mats, true));
  }

  // Below barrier (GND_PWR): 10x TO-220 MOSFETs + Flyback Diodes + Live LEDs
  const mosGeo = new THREE.BoxGeometry(9.5, 4.5, 10.5);
  const tabGeo = new THREE.BoxGeometry(9.5, 1.3, 14.5);
  const diodeGeo = new THREE.CylinderGeometry(1.4, 1.4, 4.8, 10);
  diodeGeo.rotateZ(Math.PI / 2);

  for (let i = 0; i < 10; i++) {
    const mx = pcb2a.cx - 66 + i * 11.2;
    const my = pcb2a.cy - 10;
    const mos = new THREE.Mesh(mosGeo, mats.icBlack);
    mos.position.set(mx, my, p2a.zTop + 5.25);
    const tab = new THREE.Mesh(tabGeo, mats.stainless);
    tab.position.set(mx, my + 2.5, p2a.zTop + 7.25);
    const dio = new THREE.Mesh(diodeGeo, mats.icBlack);
    dio.position.set(mx, my - 11, p2a.zTop + 1.5);
    p2a.grp.add(mos, tab, dio);

    const led = makeStatusLed(mx, my - 18, p2a.zTop, 0x10b981);
    p2a.grp.add(led.mesh);
    dryCtx.channelLeds.inPumps.push(led);
  }

  // 2x Blue Miniature Relays for 15 mm Hydro Dump & 800 L Tactical Tank Ball Valves
  const relayGeo = new THREE.BoxGeometry(15, 19, 15);
  const vlvPvcRly = new THREE.Mesh(relayGeo, mats.relayBlue);
  vlvPvcRly.position.set(pcb2a.cx + 58, pcb2a.cy - 4, p2a.zTop + 7.5);
  addEdges(vlvPvcRly, 0x0c4a6e, 0.45);
  const vlvTankRly = new THREE.Mesh(relayGeo, mats.relayBlue);
  vlvTankRly.position.set(pcb2a.cx + 58, pcb2a.cy - 28, p2a.zTop + 7.5);
  addEdges(vlvTankRly, 0x0c4a6e, 0.45);
  p2a.grp.add(vlvPvcRly, vlvTankRly);

  const pvcVlvLed = makeStatusLed(pcb2a.cx + 46, pcb2a.cy - 4, p2a.zTop, 0x38bdf8);
  const tankVlvLed = makeStatusLed(pcb2a.cx + 46, pcb2a.cy - 28, p2a.zTop, 0x38bdf8);
  p2a.grp.add(pvcVlvLed.mesh, tankVlvLed.mesh);
  dryCtx.channelLeds.pvcValve = pvcVlvLed;
  dryCtx.channelLeds.tankValve = tankVlvLed;

  // Bottom Terminals on PCB 2A: +24V/15V Feed, 10x IN Pumps, 2x Ball Valves
  const pcb2aPwrIn = new THREE.Vector3(pcb2a.cx - 64, pcb2a.cy - pcb2a.h / 2 + 9, p2a.zTop + 6);
  const pcb2aPumpOut = new THREE.Vector3(pcb2a.cx - 10, pcb2a.cy - pcb2a.h / 2 + 9, p2a.zTop + 6);
  const pcb2aValveOut = new THREE.Vector3(pcb2a.cx + 54, pcb2a.cy - pcb2a.h / 2 + 9, p2a.zTop + 6);
  p2a.grp.add(makeTerminalBlock(pcb2aPwrIn.x, pcb2aPwrIn.y, p2a.zTop, 22, true, mats.termBlue, mats, 3));
  p2a.grp.add(makeTerminalBlock(pcb2aPumpOut.x, pcb2aPumpOut.y, p2a.zTop, 68, true, mats.termGreen, mats, 12));
  p2a.grp.add(makeTerminalBlock(pcb2aValveOut.x, pcb2aValveOut.y, p2a.zTop, 36, true, mats.termGreen, mats, 6));

  // =========================================================================
  // 4. PCB 2B: Isolated Output Driver B (10x OUT Pumps + Air Pump + Mains Air-Gap Valve)
  // =========================================================================
  const p2b = makeDryPcbBase(pcb2b.cx, pcb2b.cy, pcb2b.w, pcb2b.h, mats.pcbEmerald, 'PCB 2B • DRIVER B (OUT + AIR/MAINS)', '12× PC817 THT OPTO • 10 MOSFET + 2 RLY', '#34d399');
  dryCtx.groups.pcbs.add(p2b.grp);

  const isoBar2b = new THREE.Mesh(new THREE.BoxGeometry(pcb2b.w - 10, 3.6, 0.5), mats.silkWhite);
  isoBar2b.position.set(pcb2b.cx, barY, p2b.zTop + 0.25);
  p2b.grp.add(isoBar2b);

  // Above barrier (GND_ISO): 1x MCP23017 + I2C Header
  p2b.grp.add(makeDipIc(pcb2b.cx + 10, pcb2b.cy + 36, p2b.zTop, 36, 10, 4.5, 14, mats.icBlack, mats, true));
  const pcb2bI2c = new THREE.Vector3(pcb2b.cx - 58, pcb2b.cy + 36, p2b.zTop + 6);
  p2b.grp.add(makeTerminalBlock(pcb2bI2c.x, pcb2bI2c.y, p2b.zTop, 22, true, mats.termBlue, mats, 4));

  // Straddling barrier: 12x hand-soldered PC817 DIP-4 Optocouplers
  for (let k = 0; k < 12; k++) {
    const ox = pcb2b.cx - 62 + k * 11.2;
    p2b.grp.add(makeDipIc(ox, barY, p2b.zTop, 5.2, 6.8, 3.8, 2, mats.optoIvory, mats, true));
  }

  // Below barrier (GND_PWR): 10x TO-220 MOSFETs + Flyback Diodes + Live LEDs
  for (let i = 0; i < 10; i++) {
    const mx = pcb2b.cx - 66 + i * 11.2;
    const my = pcb2b.cy - 10;
    const mos = new THREE.Mesh(mosGeo, mats.icBlack);
    mos.position.set(mx, my, p2b.zTop + 5.25);
    const tab = new THREE.Mesh(tabGeo, mats.stainless);
    tab.position.set(mx, my + 2.5, p2b.zTop + 7.25);
    const dio = new THREE.Mesh(diodeGeo, mats.icBlack);
    dio.position.set(mx, my - 11, p2b.zTop + 1.5);
    p2b.grp.add(mos, tab, dio);

    const led = makeStatusLed(mx, my - 18, p2b.zTop, 0xf59e0b);
    p2b.grp.add(led.mesh);
    dryCtx.channelLeds.outPumps.push(led);
  }

  // 2x Blue Miniature Relays: Air Pump + Upstream Mains Air-Gap NC Valve
  const airRly = new THREE.Mesh(relayGeo, mats.relayBlue);
  airRly.position.set(pcb2b.cx + 58, pcb2b.cy - 4, p2b.zTop + 7.5);
  addEdges(airRly, 0x0c4a6e, 0.45);
  const mainsVlvRly = new THREE.Mesh(relayGeo, mats.relayBlue);
  mainsVlvRly.position.set(pcb2b.cx + 58, pcb2b.cy - 28, p2b.zTop + 7.5);
  addEdges(mainsVlvRly, 0x0c4a6e, 0.45);
  p2b.grp.add(airRly, mainsVlvRly);
  const airLed = makeStatusLed(pcb2b.cx + 46, pcb2b.cy - 4, p2b.zTop, 0x10b981);
  const mainsLed = makeStatusLed(pcb2b.cx + 46, pcb2b.cy - 28, p2b.zTop, 0x38bdf8);
  p2b.grp.add(airLed.mesh, mainsLed.mesh);
  dryCtx.channelLeds.airPump = airLed;

  // Bottom Terminals on PCB 2B
  const pcb2bPwrIn = new THREE.Vector3(pcb2b.cx - 64, pcb2b.cy - pcb2b.h / 2 + 9, p2b.zTop + 6);
  const pcb2bPumpOut = new THREE.Vector3(pcb2b.cx - 10, pcb2b.cy - pcb2b.h / 2 + 9, p2b.zTop + 6);
  const pcb2bAirOut = new THREE.Vector3(pcb2b.cx + 54, pcb2b.cy - pcb2b.h / 2 + 9, p2b.zTop + 6);
  p2b.grp.add(makeTerminalBlock(pcb2bPwrIn.x, pcb2bPwrIn.y, p2b.zTop, 22, true, mats.termBlue, mats, 3));
  p2b.grp.add(makeTerminalBlock(pcb2bPumpOut.x, pcb2bPumpOut.y, p2b.zTop, 68, true, mats.termGreen, mats, 12));
  p2b.grp.add(makeTerminalBlock(pcb2bAirOut.x, pcb2bAirOut.y, p2b.zTop, 36, true, mats.termGreen, mats, 6));

  setShadowFlags(dryCtx.groups.pcbs, true, true);

  return {
    pcb3I2cIn,
    pcb3I2cOut,
    pcb3FlowTerm,
    pcb3FloatTerm,
    pcb3PvcSensTerm,
    pcb1Iso5Out,
    pcb1InTerm,
    pcb1OutTerm,
    pcb2aI2c,
    pcb2aPwrIn,
    pcb2aPumpOut,
    pcb2aValveOut,
    pcb2bI2c,
    pcb2bPwrIn,
    pcb2bPumpOut,
    pcb2bAirOut
  };
}
