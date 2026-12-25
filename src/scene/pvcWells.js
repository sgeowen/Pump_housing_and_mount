import * as THREE from 'three';
import { M, UNIT_COLORS, getPlateRearZ } from '../config/constants.js';
import { state, sim, ctx } from '../state/appState.js';
import {
  disposeGroup,
  createHexGeometry,
  createHollowDn25PipeGeo,
  createReducer25to15Geo,
  createUShapedPvcPlateGeometry,
  makeBrassKnurledNut,
  makeStainlessWingNut
} from '../three/geometry.js';
import { makeGreenClipAndBracket } from './enclosure.js';
import { makeNestedDownpipeDeck, getTieRodPositions } from './pumpShelf.js';

export function getPvcWellsLayout() {
  const zRear = getPlateRearZ();
  const rowDefs = [
    { row: 0, xs: [-96, -32, 32, 96], z: zRear + 27.0 },  // Z = 64 mm
    { row: 1, xs: [-88, -24, 40, 104], z: zRear + 75.0 }, // Z = 112 mm
    { row: 2, xs: [-40, 40], z: zRear + 123.0 }           // Z = 160 mm
  ];
  const wells = [];
  let u = 0;
  rowDefs.forEach((rd) => {
    rd.xs.forEach((x, c) => {
      wells.push({ unitIdx: u, row: rd.row, col: c, rowCount: rd.xs.length, x, z: rd.z, allLeftSlotIdx: u });
      u++;
    });
  });
  // Preserve row-by-row rear-to-front slot ordering (matches row-matched pumps!)
  wells.forEach((w, idx) => { w.allLeftSlotIdx = idx; });
  return { wells, widthX: M.plateW };
}

export function getWellBarbInfo(well) {
  const teeY = state.rail2Y - 74.0; // 220 mm default
  const angle = THREE.MathUtils.degToRad(32); // Clocked 32 deg so Left aims into rear alley & Right aims into front alley!
  const dirLeft = new THREE.Vector3(-Math.cos(angle), 0, -Math.sin(angle)).normalize();
  const dirRight = new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle)).normalize();
  const center = new THREE.Vector3(well.x, teeY, well.z);
  return {
    center, teeY, angle,
    leftDir: dirLeft,
    rightDir: dirRight,
    leftBase: center.clone().addScaledVector(dirLeft, 11.0),
    leftTip: center.clone().addScaledVector(dirLeft, 24.5),
    rightBase: center.clone().addScaledVector(dirRight, 11.0),
    rightTip: center.clone().addScaledVector(dirRight, 24.5)
  };
}

export function buildPvcStack() {
  disposeGroup(ctx.groups.pvcStack);
  ctx.calGroups.length = 0;
  ctx.knurledNuts.length = 0;
  ctx.wellWaterMeshes.length = 0;
  ctx.floatBodies.length = 0;

  const { wells, widthX } = getPvcWellsLayout();
  const zRear = getPlateRearZ();
  const deckBotY = state.rail2Y - 22.0;

  [-122, 0, 122].forEach((bx) => {
    ctx.groups.pvcStack.add(makeGreenClipAndBracket(bx, state.rail2Y, deckBotY + 5.0, true));
  });
  ctx.groups.pvcStack.add(makeNestedDownpipeDeck(widthX, deckBotY, zRear));

  // 4x Vertical M6 Threaded Tie-Rods + Washers + Nyloc Nuts joining Pump Plate (R1) & PVC Column Plate (R2)
  const pumpPlateBotY = state.rail1Y - 12.0;
  const rodBottomY = pumpPlateBotY - 12.0;
  const rodTopY = deckBotY + M.plateT + 14.0;
  const rodLen = rodTopY - rodBottomY;
  const tieRodGeo = new THREE.CylinderGeometry(3.0, 3.0, rodLen, 12);
  const m6WashGeo = new THREE.CylinderGeometry(6.0, 6.0, 1.2, 16);
  const m6NylocGeo = createHexGeometry(10.0, 6.0, 3.0);
  const m6RingGeo = new THREE.CylinderGeometry(3.4, 3.4, 1.6, 12);

  getTieRodPositions().forEach((tr) => {
    const trGrp = new THREE.Group();
    trGrp.position.set(tr.x, 0, tr.z);
    const rodMesh = new THREE.Mesh(tieRodGeo, ctx.mats.threadedSteel);
    rodMesh.position.y = rodBottomY + rodLen / 2;
    rodMesh.castShadow = true;
    trGrp.add(rodMesh);

    // Clamp both faces of Pump Plate & PVC Column Plate with M6 washers + Nyloc nuts
    [pumpPlateBotY, deckBotY].forEach((py) => {
      const wBot = new THREE.Mesh(m6WashGeo, ctx.mats.stainless); wBot.position.y = py - 0.6;
      const nBot = new THREE.Mesh(m6NylocGeo, ctx.mats.chrome);   nBot.position.y = py - 4.2;
      const rBot = new THREE.Mesh(m6RingGeo, ctx.mats.nylocBlue); rBot.position.y = py - 7.8;
      const wTop = new THREE.Mesh(m6WashGeo, ctx.mats.stainless); wTop.position.y = py + M.plateT + 0.6;
      const nTop = new THREE.Mesh(m6NylocGeo, ctx.mats.chrome);   nTop.position.y = py + M.plateT + 4.2;
      const rTop = new THREE.Mesh(m6RingGeo, ctx.mats.nylocBlue); rTop.position.y = py + M.plateT + 7.8;
      trGrp.add(wBot, nBot, rBot, wTop, nTop, rTop);
    });
    ctx.groups.pvcStack.add(trGrp);
  });

  const hollowPipeGeo = createHollowDn25PipeGeo(M.pvcH);
  const reducerGeo = createReducer25to15Geo();
  const ironHexGeo = createHexGeometry(27.0, 9.0, 9.5);
  const uPlateGeo = createUShapedPvcPlateGeometry();
  const m6NutGeo = createHexGeometry(10.0, 5.0, 3.0);
  const m10NutGeo = createHexGeometry(17.0, 5.0, 5.2);
  const teeHexGeo = createHexGeometry(21.0, 5.5, 0);

  const pipeMat = ctx.mats.pvcPipeWhite.clone();
  pipeMat.clippingPlanes = ctx.clipPlanes;
  if (state.pvcXray) {
    pipeMat.transparent = true; pipeMat.opacity = 0.24; pipeMat.depthWrite = false;
  }

  // Unit-height water cylinder (scaled dynamically in Y by HydraulicEngine!)
  const waterCylGeo = new THREE.CylinderGeometry(M.pvcID / 2 - 0.6, M.pvcID / 2 - 0.6, 1.0, 24);
  waterCylGeo.translate(0, 0.5, 0);
  const meniscusGeo = new THREE.TorusGeometry(M.pvcID / 2 - 1.2, 0.7, 8, 24);
  meniscusGeo.rotateX(Math.PI / 2);

  wells.forEach((w) => {
    const dimmed = state.isolateUnit >= 0 && state.isolateUnit !== w.unitIdx;
    const colGrp = new THREE.Group();
    colGrp.position.set(w.x, 0, w.z);

    const pipeY0 = deckBotY - 6.0;
    const pipe = new THREE.Mesh(hollowPipeGeo, dimmed ? ctx.mats.dimmedTube : pipeMat);
    pipe.position.y = pipeY0;
    pipe.castShadow = !state.pvcXray && !dimmed;
    pipe.receiveShadow = true;
    colGrp.add(pipe);

    // Dynamic Water Column + Meniscus Ring inside Hollow DN25 Well
    const waterCol = new THREE.Mesh(waterCylGeo, ctx.mats.waterLiquid);
    waterCol.position.y = pipeY0 + 2.0;
    waterCol.scale.y = Math.max(0.5, sim.units[w.unitIdx].levelMm);
    const meniscus = new THREE.Mesh(meniscusGeo, ctx.mats.waterMeniscus);
    meniscus.position.y = pipeY0 + 2.0 + Math.max(0.5, sim.units[w.unitIdx].levelMm);
    if (dimmed) { waterCol.visible = false; meniscus.visible = false; }
    colGrp.add(waterCol, meniscus);
    ctx.wellWaterMeshes[w.unitIdx] = { waterCol, meniscus, baseY: pipeY0 + 2.0 };

    // Solvent-Weld Rings + Side Breather Hole
    const weldRingGeo = new THREE.TorusGeometry(M.pvcOD / 2 + 0.4, 0.9, 8, 24);
    weldRingGeo.rotateX(Math.PI / 2);
    const wTop = new THREE.Mesh(weldRingGeo, ctx.mats.pvcBlueWeld); wTop.position.y = deckBotY + M.downpipeH + 2.2;
    const wBot = new THREE.Mesh(weldRingGeo, ctx.mats.pvcBlueWeld); wBot.position.y = deckBotY - 1.5;
    colGrp.add(wTop, wBot);

    const breather = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.75, 4.0, 12), ctx.mats.gasketBlack);
    breather.rotation.x = Math.PI / 2;
    breather.position.set(0, pipeY0 + M.pvcH - 12.0, M.pvcOD / 2 - 1.2);
    colGrp.add(breather);

    // 25x15 Reducer + 15mm Female BSP Iron Adaptor + PTFE Tape
    const reducer = new THREE.Mesh(reducerGeo, ctx.mats.pvcPressure);
    reducer.position.y = deckBotY - 8.5;
    reducer.castShadow = true; reducer.receiveShadow = true;
    colGrp.add(reducer);

    const ironHex = new THREE.Mesh(ironHexGeo, ctx.mats.pvcPressure); ironHex.position.y = deckBotY - 43.0;
    const ironNeck = new THREE.Mesh(new THREE.CylinderGeometry(12.2, 12.2, 4.0, 20), ctx.mats.pvcPressure); ironNeck.position.y = deckBotY - 33.5;
    const ptfe = new THREE.Mesh(new THREE.CylinderGeometry(10.6, 10.6, 2.4, 20), ctx.mats.ptfeTape); ptfe.position.y = deckBotY - 44.0;
    colGrp.add(ironHex, ironNeck, ptfe);

    // 4-G1/2-4 Horizontal Dual-Barb Tee (clocked 32 deg into rear/front alleys!)
    const bInfo = getWellBarbInfo(w);
    const teeGrp = new THREE.Group();
    teeGrp.position.set(0, bInfo.teeY, 0);
    teeGrp.rotation.y = -bInfo.angle;

    const teeHex = new THREE.Mesh(teeHexGeo, ctx.mats.whiteBarb); teeHex.position.y = 2.8;
    const teeStem = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.2, 6.0, 16), ctx.mats.whiteBarb); teeStem.position.y = 2.2;
    const teeHub = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 3.8, 22.0, 16), ctx.mats.whiteBarb); teeHub.rotation.z = Math.PI / 2;
    teeGrp.add(teeHex, teeStem, teeHub);

    [-1, 1].forEach((dir) => {
      for (let k = 0; k < 3; k++) {
        const ridge = new THREE.Mesh(new THREE.ConeGeometry(2.75, 3.6, 12), ctx.mats.whiteBarb);
        ridge.rotation.z = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
        ridge.position.x = dir * (14.5 + k * 3.6);
        teeGrp.add(ridge);
      }
    });
    colGrp.add(teeGrp);

    // M6 x 125 mm Threaded 304 Rod + Fender Washers + Lock Nuts
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 3.0, 125.0, 14), ctx.mats.threadedSteel);
    rod.position.set(21.0, deckBotY + 56.0, 0);
    colGrp.add(rod);

    const fenderW = new THREE.CylinderGeometry(8.5, 8.5, 1.2, 16);
    const fwBot = new THREE.Mesh(fenderW, ctx.mats.stainless); fwBot.position.set(21.0, deckBotY - 1.5, 0);
    const fwTop = new THREE.Mesh(fenderW, ctx.mats.stainless); fwTop.position.set(21.0, deckBotY + M.plateT + 0.6, 0);
    const botLock = new THREE.Mesh(m6NutGeo, ctx.mats.chrome); botLock.position.set(21.0, deckBotY - 7.0, 0);
    const topLock = new THREE.Mesh(m6NutGeo, ctx.mats.chrome); topLock.position.set(21.0, deckBotY + M.plateT + 1.2, 0);
    colGrp.add(fwBot, fwTop, botLock, topLock);

    // Moving Float Calibration Stack
    const calGrp = new THREE.Group();
    calGrp.position.y = pipeY0 + M.pvcH + 6.0 + state.floatCal;

    const knurl = makeBrassKnurledNut();
    knurl.position.set(21.0, -9.0, 0);
    calGrp.add(knurl);
    ctx.knurledNuts.push(knurl);

    const uPlate = new THREE.Mesh(uPlateGeo, ctx.mats.pvcPlateU);
    calGrp.add(uPlate);

    const washer = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 6.5, 1.5, 16), ctx.mats.stainless); washer.position.set(21.0, 5.2, 0);
    const wingNut = makeStainlessWingNut(); wingNut.position.set(21.0, 6.0, 0);
    calGrp.add(washer, wingNut);

    const fStem = new THREE.Mesh(new THREE.CylinderGeometry(4.8, 4.8, 22.0, 16), ctx.mats.pvcPlateU); fStem.position.y = 4.0;
    const fNutTop = new THREE.Mesh(m10NutGeo, ctx.mats.pvcPlateU); fNutTop.position.y = 4.5;
    const fNutBot = new THREE.Mesh(m10NutGeo, ctx.mats.pvcPlateU); fNutBot.position.y = -5.0;
    const fGuide = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 56.0, 12), ctx.mats.pvcPlateU); fGuide.position.y = -32.0;

    const fMat = new THREE.MeshPhysicalMaterial({ color: UNIT_COLORS[w.unitIdx % UNIT_COLORS.length], roughness: 0.25, clearcoat: 0.35 });
    fMat.clippingPlanes = ctx.clipPlanes;
    const fBody = new THREE.Mesh(
      new THREE.LatheGeometry([
        new THREE.Vector2(2.8, -11), new THREE.Vector2(9.2, -11),
        new THREE.Vector2(10.6, -9), new THREE.Vector2(10.6, 9),
        new THREE.Vector2(9.2, 11), new THREE.Vector2(2.8, 11)
      ], 24),
      fMat
    );
    fBody.position.y = -46.0; // Base rest position; lifts dynamically with water level!
    calGrp.add(fStem, fNutTop, fNutBot, fGuide, fBody);
    ctx.floatBodies[w.unitIdx] = { mesh: fBody, baseLocalY: -46.0, tripLiftMm: 10.0, mat: fMat };

    colGrp.add(calGrp);
    ctx.calGroups.push(calGrp);
    ctx.groups.pvcStack.add(colGrp);
  });
}
