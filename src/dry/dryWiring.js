import * as THREE from 'three';
import { DRY_M } from './dryConstants.js';
import { dryState, dryCtx } from './dryState.js';
import { disposeGroup, buildFilletedPath } from '../three/geometry.js';

export function buildDryIsoOverlay() {
  disposeGroup(dryCtx.groups.isoOverlay);
  dryCtx.groups.isoOverlay.visible = dryState.showIsoOverlay;
  if (!dryState.showIsoOverlay) return;

  const grp = dryCtx.groups.isoOverlay;
  const mats = dryCtx.mats;
  const zOverlay = DRY_M.galvFrontZ + 1.2;
  const { pcb3, pcb1, pcb2a, pcb2b, psuBay, airBay, podX, podZ, podBotY, podH } = DRY_M;

  const addZone = (cx, cy, w, h, z, mat) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(cx, cy, z);
    grp.add(m);
  };

  // GND_ISO Clean Logic Domains (Cyan)
  addZone(pcb3.cx, pcb3.cy, pcb3.w + 8, pcb3.h + 8, zOverlay, mats.isoCyanZone);
  addZone(pcb1.cx - 56, pcb1.cy, 44, pcb1.h + 8, zOverlay, mats.isoCyanZone); // Left strip of PCB 1
  addZone(pcb2a.cx, pcb2a.cy + 41, pcb2a.w + 8, 42, zOverlay, mats.isoCyanZone); // Upper strip of PCB 2A
  addZone(pcb2b.cx, pcb2b.cy + 41, pcb2b.w + 8, 42, zOverlay, mats.isoCyanZone); // Upper strip of PCB 2B
  addZone(podX, podBotY + podH / 2, 72, podH + 16, podZ + 32, mats.isoCyanZone);

  // GND_PWR High-Current Power Domains (Amber/Orange)
  addZone(pcb1.cx + 22, pcb1.cy, 114, pcb1.h + 8, zOverlay, mats.pwrAmberZone); // Right side of PCB 1
  addZone(pcb2a.cx, pcb2a.cy - 22, pcb2a.w + 8, 82, zOverlay, mats.pwrAmberZone); // Lower MOSFET/relay half of PCB 2A
  addZone(pcb2b.cx, pcb2b.cy - 22, pcb2b.w + 8, 82, zOverlay, mats.pwrAmberZone); // Lower MOSFET/relay half of PCB 2B
  addZone(psuBay.cx, psuBay.cy, psuBay.w + 6, psuBay.h + 6, zOverlay, mats.pwrAmberZone);
  addZone(airBay.cx, airBay.cy, airBay.w + 6, airBay.h + 6, zOverlay, mats.pwrAmberZone);

  // Glowing Isolation Barrier Lines across PC847 & Isolated DC-DC
  const lineMat = new THREE.LineDashedMaterial({
    color: 0xf8fafc,
    dashSize: 6,
    gapSize: 4,
    transparent: true,
    opacity: 0.92
  });
  const addBarrierLine = (pA, pB) => {
    const geo = new THREE.BufferGeometry().setFromPoints([pA, pB]);
    const ln = new THREE.Line(geo, lineMat);
    ln.computeLineDistances();
    grp.add(ln);
  };
  const zBar = DRY_M.pcbRearZ + DRY_M.pcbT + 5.5;
  addBarrierLine(new THREE.Vector3(pcb1.cx - 38, pcb1.cy - pcb1.h / 2 - 4, zBar), new THREE.Vector3(pcb1.cx - 38, pcb1.cy + pcb1.h / 2 + 4, zBar));
  addBarrierLine(new THREE.Vector3(pcb2a.cx - pcb2a.w / 2 - 4, pcb2a.cy + 20, zBar), new THREE.Vector3(pcb2a.cx + pcb2a.w / 2 + 4, pcb2a.cy + 20, zBar));
  addBarrierLine(new THREE.Vector3(pcb2b.cx - pcb2b.w / 2 - 4, pcb2b.cy + 20, zBar), new THREE.Vector3(pcb2b.cx + pcb2b.w / 2 + 4, pcb2b.cy + 20, zBar));
}

export function buildDryWiring(pcbPorts, airPorts, espPorts) {
  disposeGroup(dryCtx.groups.wiring);
  disposeGroup(dryCtx.groups.pulses);
  dryCtx.pulseTracks.length = 0;

  const grp = dryCtx.groups.wiring;
  const pulseGrp = dryCtx.groups.pulses;
  const mats = dryCtx.mats;
  const { glands, ductUpper, ductLower } = DRY_M;

  const ductZ = DRY_M.galvFrontZ + 15.0; // Center inside 30mm deep slotted wire duct
  const spineZ = DRY_M.galvFrontZ + 8.0;

  const addWire = (pts, radius, mat, cornerR = 8.0, pulseRole = null) => {
    const curve = buildFilletedPath(pts, cornerR);
    if (!curve || curve.curves.length === 0) return null;
    const len = curve.getLength();
    if (!isFinite(len) || len < 1.0) return null;
    const segs = Math.max(10, Math.min(44, Math.round(len / 8.0)));
    grp.add(new THREE.Mesh(new THREE.TubeGeometry(curve, segs, radius, 8, false), mat));

    if (pulseRole) {
      const beadColor = pulseRole === 'i2c' ? 0x38bdf8 : (pulseRole === 'air' ? 0x34d399 : (pulseRole === 'valve' ? 0xf59e0b : 0xef4444));
      const beadGeo = new THREE.SphereGeometry(Math.max(2.4, radius * 1.35), 10, 8);
      const beadMat = new THREE.MeshBasicMaterial({ color: beadColor });
      beadMat.clippingPlanes = dryCtx.clipPlanes;
      const count = Math.max(2, Math.min(5, Math.round(len / 95)));
      const beads = [];
      for (let i = 0; i < count; i++) {
        const mesh = new THREE.Mesh(beadGeo, beadMat);
        pulseGrp.add(mesh);
        beads.push({ mesh, u: i / count });
      }
      dryCtx.pulseTracks.push({ curve, beads, lenMm: len, role: pulseRole });
    }
    return curve;
  };

  // =========================================================================
  // 1. Internal Wiring (GND_ISO Logic + GND_PWR Power + Consolidated Bundles)
  // =========================================================================
  if (dryState.showWiring) {
    // A. I2C Bus from ESP32 Pod Left Gland -> PCB 3 -> Upper Duct -> PCB 2A & PCB 2B
    addWire([
      new THREE.Vector3(glands.espI2c.x + 4, glands.espI2c.y, glands.espI2c.z),
      new THREE.Vector3(pcbPorts.pcb3I2cIn.x - 16, pcbPorts.pcb3I2cIn.y, 44),
      pcbPorts.pcb3I2cIn
    ], 2.2, mats.wireCyan, 6.0, 'i2c');

    // Isolated 5V_ISO bridge: PCB 1 left strip -> PCB 3 right edge
    addWire([
      pcbPorts.pcb1Iso5Out,
      new THREE.Vector3(6, 406, 40),
      new THREE.Vector3(pcbPorts.pcb3PvcSensTerm.x + 12, 412, 40)
    ], 1.8, mats.wireCyan, 5.0, 'i2c');

    // I2C Daisy-Chain: PCB 3 -> Upper Duct -> PCB 2A & PCB 2B logic headers
    addWire([
      pcbPorts.pcb3I2cOut,
      new THREE.Vector3(pcbPorts.pcb3I2cOut.x, ductUpper.cy, ductZ),
      new THREE.Vector3(pcbPorts.pcb2aI2c.x, ductUpper.cy, ductZ),
      pcbPorts.pcb2aI2c
    ], 1.8, mats.wireCyan, 6.0, 'i2c');

    addWire([
      new THREE.Vector3(pcbPorts.pcb3I2cOut.x, ductUpper.cy, ductZ),
      new THREE.Vector3(pcbPorts.pcb2bI2c.x, ductUpper.cy, ductZ),
      pcbPorts.pcb2bI2c
    ], 1.8, mats.wireCyan, 6.0, 'i2c');

    // B. Primary 15V Power Feed: Bottom-Left PSU Bay -> Lower Duct -> Center Spine -> PCB 1
    addWire([
      airPorts.psu15vTerm,
      new THREE.Vector3(airPorts.psu15vTerm.x, ductLower.cy, ductZ),
      new THREE.Vector3(6, ductLower.cy, ductZ),
      new THREE.Vector3(6, ductUpper.cy, spineZ),
      new THREE.Vector3(pcbPorts.pcb1InTerm.x, ductUpper.cy, ductZ),
      pcbPorts.pcb1InTerm
    ], 2.6, mats.wireRed, 8.0);

    // C. Boosted +24V & +15V Gate Bus: PCB 1 -> Upper Duct -> Center Spine -> Lower Duct -> PCB 2A & PCB 2B
    addWire([
      pcbPorts.pcb1OutTerm,
      new THREE.Vector3(pcbPorts.pcb1OutTerm.x, ductUpper.cy + 4, ductZ),
      new THREE.Vector3(3, ductUpper.cy + 4, ductZ),
      new THREE.Vector3(3, ductLower.cy + 4, spineZ),
      new THREE.Vector3(pcbPorts.pcb2aPwrIn.x, ductLower.cy + 4, ductZ),
      pcbPorts.pcb2aPwrIn
    ], 2.4, mats.wireOrange, 8.0);

    addWire([
      new THREE.Vector3(3, ductLower.cy + 4, spineZ),
      new THREE.Vector3(pcbPorts.pcb2bPwrIn.x, ductLower.cy + 4, ductZ),
      pcbPorts.pcb2bPwrIn
    ], 2.4, mats.wireOrange, 8.0);

    // D. Consolidated 23-Core Wet Sensor Umbilical: Bottom M25 Sensor Gland -> Center Spine -> Upper Duct -> PCB 3
    addWire([
      new THREE.Vector3(glands.wetSensUmb.x, 8, glands.wetSensUmb.z),
      new THREE.Vector3(glands.wetSensUmb.x, 22, 62),
      new THREE.Vector3(-6, 30, spineZ),
      new THREE.Vector3(-6, ductUpper.cy - 4, spineZ),
      new THREE.Vector3(pcbPorts.pcb3FlowTerm.x, ductUpper.cy - 4, ductZ),
      pcbPorts.pcb3FlowTerm
    ], 3.8, mats.shieldedGrey, 10.0);

    addWire([
      new THREE.Vector3(-6, ductUpper.cy - 4, spineZ),
      new THREE.Vector3(pcbPorts.pcb3FloatTerm.x, ductUpper.cy - 4, ductZ),
      pcbPorts.pcb3FloatTerm
    ], 3.2, mats.wireWhite, 8.0);

    // E. Consolidated PVC Column Sensors: Right-Wall Gland (X=+200, Y=405) -> Upper Duct -> PCB 3
    addWire([
      new THREE.Vector3(glands.pvcSensors.x - 4, glands.pvcSensors.y, glands.pvcSensors.z),
      new THREE.Vector3(176, glands.pvcSensors.y, 44),
      new THREE.Vector3(176, ductUpper.cy - 6, ductZ),
      new THREE.Vector3(pcbPorts.pcb3PvcSensTerm.x + 12, ductUpper.cy - 6, ductZ),
      pcbPorts.pcb3PvcSensTerm
    ], 2.4, mats.wireYellow, 8.0, 'i2c');

    // F. Consolidated 22-Core Wet Pump Umbilical: PCB 2A & 2B -> Lower Duct -> Bottom M25 Pump Gland
    addWire([
      pcbPorts.pcb2aPumpOut,
      new THREE.Vector3(pcbPorts.pcb2aPumpOut.x, ductLower.cy - 4, ductZ),
      new THREE.Vector3(5, ductLower.cy - 4, ductZ),
      new THREE.Vector3(glands.wetPumpUmb.x, 22, 62),
      new THREE.Vector3(glands.wetPumpUmb.x, 8, glands.wetPumpUmb.z)
    ], 3.6, mats.wireBlack, 10.0, 'inPump');

    addWire([
      pcbPorts.pcb2bPumpOut,
      new THREE.Vector3(pcbPorts.pcb2bPumpOut.x, ductLower.cy - 4, ductZ),
      new THREE.Vector3(5, ductLower.cy - 4, ductZ)
    ], 3.4, mats.wireBlack, 10.0, 'outPump');

    // G. Motorised Ball Valve Cables from PCB 2A Relay Terminals -> Lower Duct -> PVC Valve & 10,000L Tank Glands
    addWire([
      pcbPorts.pcb2aValveOut,
      new THREE.Vector3(pcbPorts.pcb2aValveOut.x, ductLower.cy + 5, ductZ),
      new THREE.Vector3(176, ductLower.cy + 5, ductZ),
      new THREE.Vector3(176, glands.pvcValve.y, 48),
      new THREE.Vector3(glands.pvcValve.x - 4, glands.pvcValve.y, glands.pvcValve.z)
    ], 2.1, mats.wireBlue, 8.0, 'pvcValve');

    addWire([
      pcbPorts.pcb2aValveOut,
      new THREE.Vector3(pcbPorts.pcb2aValveOut.x, ductLower.cy - 6, ductZ),
      new THREE.Vector3(10, ductLower.cy - 6, ductZ),
      new THREE.Vector3(10, 26, 68),
      new THREE.Vector3(glands.tank10kValve.x, 24, glands.tank10kValve.z),
      new THREE.Vector3(glands.tank10kValve.x, 8, glands.tank10kValve.z)
    ], 2.1, mats.wireBlue, 8.0, 'tankValve');

    // H. Air Pump Power: PCB 2B Air Driver -> Lower Duct -> Air Pump Motor
    addWire([
      pcbPorts.pcb2bAirOut,
      new THREE.Vector3(pcbPorts.pcb2bAirOut.x, ductLower.cy, ductZ),
      new THREE.Vector3(airPorts.airPumpMotorTerm.x, ductLower.cy, ductZ),
      airPorts.airPumpMotorTerm
    ], 2.0, mats.wireGreen, 7.0, 'air');
  }

  // Pulse track along external ESP32 I2C cable (always synced if espPorts present)
  if (espPorts && espPorts.espI2cCurve && dryState.showExtCables) {
    const len = espPorts.espI2cCurve.getLength();
    const beadMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    beadMat.clippingPlanes = dryCtx.clipPlanes;
    const beads = [];
    for (let i = 0; i < 3; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(2.8, 10, 8), beadMat);
      pulseGrp.add(m);
      beads.push({ mesh: m, u: i / 3 });
    }
    dryCtx.pulseTracks.push({ curve: espPorts.espI2cCurve, beads, lenMm: len, role: 'i2c' });
  }

  // Pulse track along external air anti-siphon loop
  if (airPorts && airPorts.airLoopCurve) {
    const len = airPorts.airLoopCurve.getLength();
    const beadMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });
    beadMat.clippingPlanes = dryCtx.clipPlanes;
    const beads = [];
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(2.6, 10, 8), beadMat);
      pulseGrp.add(m);
      beads.push({ mesh: m, u: i / 4 });
    }
    dryCtx.pulseTracks.push({ curve: airPorts.airLoopCurve, beads, lenMm: len, role: 'air' });
  }

  // =========================================================================
  // 2. External Exiting Cable Stubs (showing all cabinet outputs & inputs)
  // =========================================================================
  if (dryState.showExtCables) {
    // 15V DC Surface Brick Input Lead (Bottom-Left)
    addWire([
      new THREE.Vector3(glands.psuIn.x, -4, glands.psuIn.z),
      new THREE.Vector3(glands.psuIn.x, -110, glands.psuIn.z)
    ], 3.4, mats.ldpeBlack, 6.0);

    // 23-Core Wet Sensor Umbilical (Bottom-Center-Left -> 150 mm gap to Wet Cabinet)
    addWire([
      new THREE.Vector3(glands.wetSensUmb.x, -4, glands.wetSensUmb.z),
      new THREE.Vector3(glands.wetSensUmb.x, -80, glands.wetSensUmb.z + 6),
      new THREE.Vector3(glands.wetSensUmb.x, -150, glands.wetSensUmb.z)
    ], 6.4, mats.shieldedGrey, 10.0);

    // 22-Core Wet Pump Braided Umbilical (Bottom-Center -> 150 mm gap to Wet Cabinet)
    addWire([
      new THREE.Vector3(glands.wetPumpUmb.x, -4, glands.wetPumpUmb.z),
      new THREE.Vector3(glands.wetPumpUmb.x, -80, glands.wetPumpUmb.z + 8),
      new THREE.Vector3(glands.wetPumpUmb.x, -150, glands.wetPumpUmb.z)
    ], 7.0, mats.braidedSleeve, 10.0);

    // 10,000L Tank Motorised Ball Valve Cable (Bottom-Right)
    addWire([
      new THREE.Vector3(glands.tank10kValve.x, -4, glands.tank10kValve.z),
      new THREE.Vector3(glands.tank10kValve.x, -75, glands.tank10kValve.z),
      new THREE.Vector3(glands.tank10kValve.x + 28, -125, glands.tank10kValve.z)
    ], 3.2, mats.wireBlue, 10.0);

    // PVC Column Sensors Cable (Right Wall -> PVC Column Top)
    addWire([
      new THREE.Vector3(glands.pvcSensors.x + 4, glands.pvcSensors.y, glands.pvcSensors.z),
      new THREE.Vector3(258, glands.pvcSensors.y, glands.pvcSensors.z),
      new THREE.Vector3(276, glands.pvcSensors.y + 36, glands.pvcSensors.z)
    ], 3.2, mats.shieldedGrey, 10.0);

    // PVC Column Motorised Ball Valve Cable (Right Wall -> PVC Column Valve)
    addWire([
      new THREE.Vector3(glands.pvcValve.x + 4, glands.pvcValve.y, glands.pvcValve.z),
      new THREE.Vector3(252, glands.pvcValve.y, glands.pvcValve.z),
      new THREE.Vector3(276, glands.pvcValve.y - 68, glands.pvcValve.z)
    ], 3.2, mats.wireBlue, 10.0);
  }
}
