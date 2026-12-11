import * as THREE from 'three';
import { DRY_M } from './dryConstants.js';
import { dryState, dryCtx } from './dryState.js';
import { createDrySilkscreenPlane } from './dryMaterials.js';
import { disposeGroup, addEdges, buildFilletedPath, setShadowFlags } from '../three/geometry.js';

export function buildPowerBayAndAirPump() {
  disposeGroup(dryCtx.groups.powerAndAir);
  const mats = dryCtx.mats;
  const grp = dryCtx.groups.powerAndAir;
  const zBack = DRY_M.galvFrontZ;
  const { psuBay, airBay, glands } = DRY_M;

  let psu15vTerm = new THREE.Vector3(psuBay.cx - 40, psuBay.cy + 14, zBack + 28);

  // =========================================================================
  // 1. Bottom-Left Bay: External DIN Terminals OR Internal Surface Brick
  // =========================================================================
  if (dryState.brickMode === 'internal') {
    // Stainless retaining cradle on backplate
    const cradle = new THREE.Mesh(new THREE.BoxGeometry(DRY_M.brickW + 10, DRY_M.brickH + 10, 4), mats.stainless);
    cradle.position.set(psuBay.cx, psuBay.cy, zBack + 2);
    addEdges(cradle, 0x334155, 0.4);
    grp.add(cradle);

    // Microsoft Surface Dock Gen 1 Power Brick (Model 1749: 130 x 70 x 30 mm)
    const brick = new THREE.Mesh(new THREE.BoxGeometry(DRY_M.brickW, DRY_M.brickH, DRY_M.brickD), mats.brickBody);
    brick.position.set(psuBay.cx, psuBay.cy, zBack + 4 + DRY_M.brickD / 2);
    addEdges(brick, 0x0f172a, 0.55);
    grp.add(brick);

    // Retaining straps across brick
    [-38, 38].forEach((sx) => {
      const strap = new THREE.Mesh(new THREE.BoxGeometry(10, DRY_M.brickH + 12, DRY_M.brickD + 4), mats.ldpeBlack);
      strap.position.set(psuBay.cx + sx, psuBay.cy, zBack + 4 + DRY_M.brickD / 2);
      grp.add(strap);
    });

    const bLbl = createDrySilkscreenPlane('SURFACE DOCK PSU (1749)', '15V DC • 6A • 90W (INTERNAL)', 94, 24, '#38bdf8');
    bLbl.position.set(psuBay.cx, psuBay.cy, zBack + 4 + DRY_M.brickD + 0.5);
    grp.add(bLbl);

    // Strain relief + figure-8 AC input & 15V DC exit cord
    const acCurve = buildFilletedPath([
      new THREE.Vector3(psuBay.cx - 56, psuBay.cy - 20, zBack + 18),
      new THREE.Vector3(glands.psuIn.x, 22, glands.psuIn.z),
      new THREE.Vector3(glands.psuIn.x, -4, glands.psuIn.z)
    ], 12);
    grp.add(new THREE.Mesh(new THREE.TubeGeometry(acCurve, 20, 3.6, 10, false), mats.ldpeBlack));

    psu15vTerm = new THREE.Vector3(psuBay.cx + 58, psuBay.cy + 14, zBack + 18);
  } else {
    // Clean TS35 DIN Rail + 12x Feed-Through Terminal Blocks (15V Brick stays external!)
    const railW = 148;
    const rail = new THREE.Mesh(new THREE.BoxGeometry(railW, 35, 7.5), mats.dinSteel);
    rail.position.set(psuBay.cx, psuBay.cy, zBack + 3.75);
    addEdges(rail, 0x334155, 0.45);
    grp.add(rail);

    const blockCols = [
      mats.wireRed, mats.wireRed, mats.wireBlack, mats.wireBlack,
      mats.wireOrange, mats.wireOrange, mats.wireBlue, mats.wireBlue,
      mats.termGreen, mats.termGreen, mats.wireGreen, mats.wireGreen
    ];
    const blkGeo = new THREE.BoxGeometry(8.2, 42, 34);
    for (let i = 0; i < blockCols.length; i++) {
      const bx = psuBay.cx - 50 + i * 9.0;
      const blk = new THREE.Mesh(blkGeo, blockCols[i]);
      blk.position.set(bx, psuBay.cy, zBack + 24);
      addEdges(blk, 0x0f172a, 0.45);
      grp.add(blk);
    }

    // End clamps
    [-64, 64].forEach((ex) => {
      const ec = new THREE.Mesh(new THREE.BoxGeometry(8, 38, 28), mats.ldpeBlack);
      ec.position.set(psuBay.cx + ex, psuBay.cy, zBack + 20);
      grp.add(ec);
    });

    const dLbl = createDrySilkscreenPlane('15V IN & POWER BUS', 'EXTERNAL SURFACE BRICK (SAFE DC IN)', 124, 22, '#34d399');
    dLbl.position.set(psuBay.cx, psuBay.cy + 36, zBack + 6);
    grp.add(dLbl);

    psu15vTerm = new THREE.Vector3(psuBay.cx - 42, psuBay.cy + 20, zBack + 32);
  }

  // =========================================================================
  // 2. Bottom-Right Bay: Vibration-Mounted Internal Diaphragm Air Pump
  // =========================================================================
  // Galvanized L-Shelf supporting pump cleanly off backplate
  const shelf = new THREE.Mesh(new THREE.BoxGeometry(118, 4, 78), mats.stainless);
  shelf.position.set(airBay.cx, airBay.cy - 28, zBack + 39);
  addEdges(shelf, 0x334155, 0.45);
  const backLeg = new THREE.Mesh(new THREE.BoxGeometry(118, 42, 4), mats.stainless);
  backLeg.position.set(airBay.cx, airBay.cy - 9, zBack + 2);
  grp.add(shelf, backLeg);

  // 4x Black Rubber Anti-Vibration Isolation Feet
  const footGeo = new THREE.CylinderGeometry(5.5, 6.5, 9.0, 14);
  [-36, 36].forEach((fx) => {
    [-22, 22].forEach((fz) => {
      const foot = new THREE.Mesh(footGeo, mats.rubberBlack);
      foot.position.set(airBay.cx + fx, airBay.cy - 21.5, zBack + 42 + fz);
      grp.add(foot);
    });
  });

  // Pump Cradle & Acoustic Rubber Collar
  const pumpY = airBay.cy + 2;
  const pumpZ = zBack + 42;
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(21, 21, 18, 20), mats.rubberBlack);
  collar.rotation.z = Math.PI / 2;
  collar.position.set(airBay.cx - 12, pumpY, pumpZ);
  grp.add(collar);

  // Brushed DC Motor Body (Ø36 x 56 mm)
  const motor = new THREE.Mesh(new THREE.CylinderGeometry(18, 18, 56, 24), mats.stainless);
  motor.rotation.z = Math.PI / 2;
  motor.position.set(airBay.cx - 14, pumpY, pumpZ);
  addEdges(motor, 0x334155, 0.4);
  grp.add(motor);

  // Diaphragm Pump Head (42 x 44 x 42 mm) on Right
  const head = new THREE.Mesh(new THREE.BoxGeometry(40, 44, 42), mats.ldpeBlack);
  head.position.set(airBay.cx + 32, pumpY + 2, pumpZ);
  addEdges(head, 0x475569, 0.45);
  grp.add(head);

  // Brass Suction Barb (bottom) & Discharge Barb (right/top)
  const inBarb = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 3.6, 14, 12), mats.brass);
  inBarb.position.set(airBay.cx + 34, pumpY - 25, pumpZ);
  const outBarb = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 3.6, 14, 12), mats.brass);
  outBarb.rotation.z = -Math.PI / 2;
  outBarb.position.set(airBay.cx + 57, pumpY + 12, pumpZ);
  grp.add(inBarb, outBarb);

  const airLbl = createDrySilkscreenPlane('AIR PUMP (VIBRATION ISO)', 'BREATHER IN -> ANTI-SIPHON OUT', 112, 20, '#38bdf8');
  airLbl.position.set(airBay.cx + 6, airBay.cy + 40, zBack + 36);
  grp.add(airLbl);

  // Internal Silicone Intake Line (Bottom Breather Gland -> Pump Suction)
  const intakeCurve = buildFilletedPath([
    new THREE.Vector3(glands.airBreather.x, 8, glands.airBreather.z),
    new THREE.Vector3(glands.airBreather.x, 34, glands.airBreather.z),
    new THREE.Vector3(airBay.cx + 34, pumpY - 30, pumpZ)
  ], 10);
  grp.add(new THREE.Mesh(new THREE.TubeGeometry(intakeCurve, 20, 3.4, 10, false), mats.siliconeClear));

  // Internal Silicone Discharge Line (Pump Discharge -> Right Wall Bulkhead Barb)
  const dischCurve = buildFilletedPath([
    new THREE.Vector3(airBay.cx + 60, pumpY + 12, pumpZ),
    new THREE.Vector3(182, glands.airOutBarb.y, pumpZ),
    new THREE.Vector3(glands.airOutBarb.x - 4, glands.airOutBarb.y, glands.airOutBarb.z)
  ], 10);
  grp.add(new THREE.Mesh(new THREE.TubeGeometry(dischCurve, 20, 3.4, 10, false), mats.siliconeClear));

  // External Anti-Siphon Loop + Inline Check Valve (> PVC Column Top at Y = 545 mm)
  let airLoopCurve = null;
  if (dryState.showAirLoop) {
    const chkY = 205;
    const chkX = 236;
    const loopPts = [
      new THREE.Vector3(glands.airOutBarb.x + 6, glands.airOutBarb.y, glands.airOutBarb.z),
      new THREE.Vector3(chkX, glands.airOutBarb.y, glands.airOutBarb.z),
      new THREE.Vector3(chkX, chkY, glands.airOutBarb.z),
      new THREE.Vector3(chkX, 545, glands.airOutBarb.z),
      new THREE.Vector3(276, 545, glands.airOutBarb.z),
      new THREE.Vector3(276, 360, glands.airOutBarb.z)
    ];
    airLoopCurve = buildFilletedPath(loopPts, 16);
    grp.add(new THREE.Mesh(new THREE.TubeGeometry(airLoopCurve, 44, 3.4, 10, false), mats.siliconeClear));

    // Inline One-Way Check Valve body (red/black) on external vertical riser
    const cvBody = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 6.5, 22, 16), mats.checkValveRed);
    cvBody.position.set(chkX, chkY, glands.airOutBarb.z);
    const cvRing = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 7.2, 6, 16), mats.ldpeBlack);
    cvRing.position.set(chkX, chkY - 6, glands.airOutBarb.z);
    grp.add(cvBody, cvRing);
  }

  setShadowFlags(grp, true, true);

  return {
    psu15vTerm,
    airPumpMotorTerm: new THREE.Vector3(airBay.cx - 32, pumpY + 14, pumpZ),
    airLoopCurve
  };
}
