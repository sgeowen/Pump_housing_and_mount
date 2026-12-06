import * as THREE from 'three';
import { M, getPlateRearZ } from '../config/constants.js';
import { state, ctx } from '../state/appState.js';
import {
  disposeGroup,
  addEdges,
  setShadowFlags,
  createHexGeometry,
  getSharedBarbGeos
} from '../three/geometry.js';
import { makeGreenClipAndBracket } from './enclosure.js';

export function makeNestedDownpipeDeck(widthX, yBottom, zRear) {
  const grp = new THREE.Group();
  const h = M.downpipeH, t = 2.0;

  const mat = ctx.mats.pvcDownpipe.clone();
  mat.clippingPlanes = ctx.clipPlanes;
  if (state.deckXray) {
    mat.transparent = true; mat.opacity = 0.28; mat.depthWrite = false;
  }

  const rTop = new THREE.Mesh(new THREE.BoxGeometry(widthX, t, M.downpipeRearZ), mat);
  rTop.position.set(0, yBottom + h - t / 2, zRear + M.downpipeRearZ / 2);
  const rBot = new THREE.Mesh(new THREE.BoxGeometry(widthX, t, M.downpipeRearZ), mat);
  rBot.position.set(0, yBottom + t / 2, zRear + M.downpipeRearZ / 2);
  const rBack = new THREE.Mesh(new THREE.BoxGeometry(widthX, h, t), mat);
  rBack.position.set(0, yBottom + h / 2, zRear + t / 2);
  const rMid = new THREE.Mesh(new THREE.BoxGeometry(widthX, h - 2 * t, t), mat);
  rMid.position.set(0, yBottom + h / 2, zRear + M.downpipeRearZ - t / 2);
  grp.add(rTop, rBot, rBack, rMid);

  const zFrontStart = zRear + M.downpipeRearZ - M.downpipeOverlap;
  const zFrontEnd = zRear + M.downpipeTotalZ;
  const fTop = new THREE.Mesh(new THREE.BoxGeometry(widthX, t, M.downpipeFrontCutZ), mat);
  fTop.position.set(0, yBottom + h + t * 0.55, zFrontStart + M.downpipeFrontCutZ / 2);
  const fBot = new THREE.Mesh(new THREE.BoxGeometry(widthX, t, M.downpipeFrontCutZ), mat);
  fBot.position.set(0, yBottom - t * 0.55, zFrontStart + M.downpipeFrontCutZ / 2);
  const fFace = new THREE.Mesh(new THREE.BoxGeometry(widthX, h + 2.2 * t, t), mat);
  fFace.position.set(0, yBottom + h / 2, zFrontEnd - t / 2);
  addEdges(fFace, 0x64748b, 0.35);
  grp.add(fTop, fBot, fFace);

  const seam = new THREE.Mesh(new THREE.BoxGeometry(widthX, 1.2, 2.5), ctx.mats.pvcBlueWeld);
  seam.position.set(0, yBottom + h + t * 1.15, zFrontStart + 1.0);
  grp.add(seam);

  const boltGeo = new THREE.CylinderGeometry(2.2, 2.2, 2.5, 10);
  [-widthX * 0.38, -widthX * 0.13, widthX * 0.13, widthX * 0.38].forEach((bx) => {
    const b = new THREE.Mesh(boltGeo, ctx.mats.chrome);
    b.position.set(bx, yBottom + h + t * 1.5, zFrontStart + M.downpipeOverlap / 2);
    grp.add(b);
  });

  setShadowFlags(grp, !state.deckXray, true);
  return grp;
}

// =========================================================================
// 3. Rail 1 — 20-Pump Downpipe Deck + Row-Matched Unit Mapping
// =========================================================================

export function getPumpWorldPos(col, row) {
  const zRear = getPlateRearZ();
  const x = (col - (M.pumpCols - 1) / 2) * M.pumpPitchX;
  const z = zRear + 22.0 + row * M.pumpPitchZ;
  return { x, z };
}

export function getPumpUnitMapping() {
  const list = [];
  if (state.routeArch === 'left_right') {
    // Row-matched left/right partition: Rear Wells -> Rear Pumps, Mid -> Mid, Front -> Front
    // Eliminates basement Z-crossings and cuts ~1.4 m of tangled tubing!
    const inSlots = [], outSlots = [];
    for (let r = 0; r < M.pumpRows; r++) {
      for (let c = 0; c < M.pumpCols; c++) {
        const isLeftHalf = (c < 2) || (c === 2 && r < 2);
        if (isLeftHalf) inSlots.push({ c, r });
        else outSlots.push({ c, r });
      }
    }
    inSlots.sort((a, b) => (a.r - b.r) || (a.c - b.c));
    outSlots.sort((a, b) => (a.r - b.r) || (a.c - b.c));

    for (let u = 0; u < M.units; u++) {
      const pIn = getPumpWorldPos(inSlots[u].c, inSlots[u].r);
      const pOut = getPumpWorldPos(outSlots[u].c, outSlots[u].r);
      list.push({ unitIdx: u, role: 'IN',  col: inSlots[u].c,  row: inSlots[u].r,  x: pIn.x,  z: pIn.z });
      list.push({ unitIdx: u, role: 'OUT', col: outSlots[u].c, row: outSlots[u].r, x: pOut.x, z: pOut.z });
    }
  } else if (state.routeArch === 'side_risers' || state.routeArch === 'rear_chase') {
    // Left 5 pairs (u=0..4) stay on Left half; Right 5 pairs (u=5..9) stay on Right half
    const pairs = [
      { c: 0, rIn: 0, rOut: 1 }, { c: 0, rIn: 2, rOut: 3 },
      { c: 1, rIn: 0, rOut: 1 }, { c: 1, rIn: 2, rOut: 3 },
      { c: 2, rIn: 0, rOut: 1 },
      { c: 2, rIn: 2, rOut: 3 },
      { c: 3, rIn: 0, rOut: 1 }, { c: 3, rIn: 2, rOut: 3 },
      { c: 4, rIn: 0, rOut: 1 }, { c: 4, rIn: 2, rOut: 3 }
    ];
    for (let u = 0; u < M.units; u++) {
      const pr = pairs[u];
      const pIn = getPumpWorldPos(pr.c, pr.rIn);
      const pOut = getPumpWorldPos(pr.c, pr.rOut);
      list.push({ unitIdx: u, role: 'IN',  col: pr.c, row: pr.rIn,  x: pIn.x,  z: pIn.z });
      list.push({ unitIdx: u, role: 'OUT', col: pr.c, row: pr.rOut, x: pOut.x, z: pOut.z });
    }
  } else {
    // Adjacent IN/OUT pairs sorted row-first so unit order matches wells cleanly
    const pairs = [];
    for (let pairRow = 0; pairRow < 2; pairRow++) {
      for (let c = 0; c < M.pumpCols; c++) {
        pairs.push({ c, rIn: pairRow * 2, rOut: pairRow * 2 + 1 });
      }
    }
    for (let u = 0; u < M.units; u++) {
      const pr = pairs[u];
      const pIn = getPumpWorldPos(pr.c, pr.rIn);
      const pOut = getPumpWorldPos(pr.c, pr.rOut);
      list.push({ unitIdx: u, role: 'IN',  col: pr.c, row: pr.rIn,  x: pIn.x,  z: pIn.z });
      list.push({ unitIdx: u, role: 'OUT', col: pr.c, row: pr.rOut, x: pOut.x, z: pOut.z });
    }
  }
  return list;
}

export function buildPumpShelf() {
  disposeGroup(ctx.groups.pumpShelf);
  ctx.pumpRotors.length = 0;

  const zRear = getPlateRearZ();
  const deckBotY = state.rail1Y - 12.0;
  const deckTopY = deckBotY + M.downpipeH;

  [-126, 0, 126].forEach((bx) => {
    ctx.groups.pumpShelf.add(makeGreenClipAndBracket(bx, state.rail1Y, deckBotY + 5.0, true));
  });

  ctx.groups.pumpShelf.add(makeNestedDownpipeDeck(M.pumpDeckW, deckBotY, zRear));

  const flS = new THREE.Shape();
  flS.moveTo(-27.2, -3.6); flS.lineTo(-10.5, -16.0); flS.lineTo(10.5, -16.0); flS.lineTo(27.2, -3.6);
  flS.lineTo(27.2, 3.6); flS.lineTo(10.5, 16.0); flS.lineTo(-10.5, 16.0); flS.lineTo(-27.2, 3.6);
  flS.closePath();
  const flangeGeo = new THREE.ExtrudeGeometry(flS, { depth: 3.0, bevelEnabled: true, bevelThickness: 0.25, bevelSize: 0.2, bevelSegments: 1 });
  flangeGeo.rotateX(-Math.PI / 2);

  const mapping = getPumpUnitMapping();
  const boltGeo = new THREE.CylinderGeometry(1.5, 1.5, 65.0, 10);
  const nylocGeo = createHexGeometry(5.5, 3.2, 1.5);
  const motorGeo = new THREE.CylinderGeometry(M.motorDia / 2, M.motorDia / 2, M.motorH, 24);
  const labelGeo = new THREE.CylinderGeometry(M.motorDia / 2 + 0.16, M.motorDia / 2 + 0.16, 22.0, 24, 1, true);
  const headGeo = new THREE.CylinderGeometry(16.0, 16.0, 21.0, 26);
  const gBarb = getSharedBarbGeos();

  const activeHeadMat = ctx.mats.kamoerBlue.clone();
  activeHeadMat.clippingPlanes = ctx.clipPlanes;
  if (state.headXray) {
    activeHeadMat.transparent = true; activeHeadMat.opacity = 0.28; activeHeadMat.depthWrite = false;
  }

  mapping.forEach((p) => {
    const dimmed = state.isolateUnit >= 0 && state.isolateUnit !== p.unitIdx;
    const unitGrp = new THREE.Group();
    unitGrp.position.set(p.x, deckBotY, p.z);

    const motor = new THREE.Mesh(motorGeo, ctx.mats.motorSilver);
    motor.position.y = M.motorH / 2 + 1.0;
    const lbl = new THREE.Mesh(labelGeo, ctx.mats.motorLabel);
    lbl.position.y = M.motorH / 2 + 1.0;
    unitGrp.add(motor, lbl);

    // Red & Black Insulated Spade Boots
    const bRed = new THREE.Mesh(new THREE.BoxGeometry(2.8, 7.5, 4.2), ctx.mats.wireRed);
    bRed.position.set(-5.5, M.downpipeH + 4.5, 0);
    const bBlk = new THREE.Mesh(new THREE.BoxGeometry(2.8, 7.5, 4.2), ctx.mats.wireBlack);
    bBlk.position.set(5.5, M.downpipeH + 4.5, 0);
    unitGrp.add(bRed, bBlk);

    // Octagonal Black Flange
    const flange = new THREE.Mesh(flangeGeo, ctx.mats.flangeBlack);
    flange.position.y = -4.0;
    unitGrp.add(flange);

    // Blue Peristaltic Head + Snap Tabs
    const hMat = dimmed ? ctx.mats.dimmedTube : activeHeadMat;
    const head = new THREE.Mesh(headGeo, hMat);
    head.position.y = -14.5;
    unitGrp.add(head);
    [-16.4, 16.4].forEach((tx) => {
      const tab = new THREE.Mesh(new THREE.BoxGeometry(2.4, 14.0, 7.0), hMat);
      tab.position.set(tx, -14.5, 0);
      unitGrp.add(tab);
    });

    // Two downward barbed/sleeved port stubs (±5.5 mm X)
    [-5.5, 5.5].forEach((sx) => {
      const barb = new THREE.Mesh(gBarb.stem, dimmed ? ctx.mats.dimmedTube : ctx.mats.barbAcetal);
      barb.rotation.x = Math.PI;
      barb.position.set(sx, -23.0, 0);
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(2.75, 2.75, 6.2, 12), dimmed ? ctx.mats.dimmedTube : ctx.mats.siliconeClear);
      cuff.position.set(sx, -26.5, 0);
      unitGrp.add(barb, cuff);
    });

    // Spinning 3-Roller Planetary Rotor + Internal Peristaltic Loop
    const rotor = new THREE.Group();
    rotor.position.y = -15.5;
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 10.0, 14), ctx.mats.stainless);
    rotor.add(hub);
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2;
      const rol = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.4, 8.5, 12), ctx.mats.whiteBarb);
      rol.position.set(Math.cos(a) * 6.8, 0, Math.sin(a) * 6.8);
      rotor.add(rol);
    }
    unitGrp.add(rotor);
    ctx.pumpRotors.push({ mesh: rotor, unitIdx: p.unitIdx, role: p.role });

    // Through-bolts + Washers + Nylocs (threaded bump texture!)
    [-24.25, 24.25].forEach((bx) => {
      const bolt = new THREE.Mesh(boltGeo, ctx.mats.threadedSteel);
      bolt.position.set(bx, 27.0, 0);
      const wash = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 3.8, 0.8, 12), ctx.mats.stainless);
      wash.position.set(bx, M.downpipeH + 1.8, 0);
      const nut = new THREE.Mesh(nylocGeo, ctx.mats.chrome);
      nut.position.set(bx, M.downpipeH + 2.2, 0);
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 1.3, 12), ctx.mats.nylocBlue);
      ring.position.set(bx, M.downpipeH + 5.8, 0);
      unitGrp.add(bolt, wash, nut, ring);
    });

    setShadowFlags(unitGrp, !dimmed, true);
    ctx.groups.pumpShelf.add(unitGrp);
  });

}
