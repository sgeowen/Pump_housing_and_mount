import * as THREE from 'three';
import { M, UNIT_COLORS } from '../config/constants.js';
import { state, routingData, ctx } from '../state/appState.js';
import {
  disposeGroup,
  addBarbedElbow90,
  addBarbedJoinerStraight,
  buildFilletedPath
} from '../three/geometry.js';
import { getPumpUnitMapping } from './pumpShelf.js';
import { getPvcWellsLayout, getWellBarbInfo } from './pvcWells.js';
import { getGlandPortPos, makeEptFlowSensor } from './hardware.js';
import { runClashAnalysis } from '../analysis/clashCheck.js';
import { solveHydraulics, applyTubeHeatmap } from '../simulation/hydraulics.js';

export function addSleevedBarbCuffAndArc(parent, barbBase, barbTip, barbDir, targetPt, targetDir, tubeR, tubeMat, dimmed, springCollect) {
  const upY = new THREE.Vector3(0, 1, 0);
  const sleeveLen = barbBase.distanceTo(barbTip);

  const cuff = new THREE.Mesh(
    new THREE.CylinderGeometry(tubeR + 0.5, tubeR + 0.68, sleeveLen, 12),
    dimmed ? ctx.mats.dimmedTube : (state.tubingType === 'silicone' ? ctx.mats.siliconeClear : tubeMat)
  );
  cuff.position.copy(barbBase).lerp(barbTip, 0.5);
  cuff.quaternion.setFromUnitVectors(upY, barbDir);
  parent.add(cuff);

  const dist = barbTip.distanceTo(targetPt);
  const lead = Math.min(16.0, dist * 0.38);
  const c1 = barbTip.clone().addScaledVector(barbDir, lead);
  const c2 = targetPt.clone().addScaledVector(targetDir, -lead);
  const arcCurve = new THREE.CubicBezierCurve3(barbTip, c1, c2, targetPt);
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(arcCurve, 22, tubeR, 10, false), tubeMat);
  mesh.castShadow = !dimmed;
  parent.add(mesh);

  if (state.showSprings && !dimmed && springCollect) {
    const zAxis = new THREE.Vector3(0, 0, 1);
    for (let i = 0; i < 6; i++) {
      const f = 0.14 + (i / 5) * 0.80;
      springCollect.push({ pos: barbBase.clone().lerp(barbTip, f), quat: new THREE.Quaternion().setFromUnitVectors(zAxis, barbDir) });
    }
    for (let i = 1; i <= 9; i++) {
      const u = i / 10;
      springCollect.push({ pos: arcCurve.getPointAt(u), quat: new THREE.Quaternion().setFromUnitVectors(zAxis, arcCurve.getTangentAt(u).normalize()) });
    }
  }
  return { curve: arcCurve, mesh };
}

export function buildPiping() {
  disposeGroup(ctx.groups.piping);
  disposeGroup(ctx.groups.pulses);
  ctx.flowTracks.length = 0;
  ctx.flowSensorLeds.length = 0;

  const { wells } = getPvcWellsLayout();
  const pumpMap = getPumpUnitMapping();
  const deckBotY = state.rail1Y - 12.0;
  const tubeR = state.tubingType === 'silicone' ? 2.5 : 2.0; // 3x5mm Silicone (default) vs 4mm PU
  const tubeID = state.tubingType === 'silicone' ? 3.0 : 2.5;
  const springTransforms = [];

  Object.assign(routingData, {
    units: [],
    totalInternalMm: 0,
    totalExternalMm: 0,
    tubeOD: tubeR * 2,
    tubeID,
    fittings: { elbows90: 0, joinersStraight: 0, barbTees: M.units, bulkheadBarbs: M.units * 2, springGuards: M.units * 2 },
    clashes: [],
    minClearanceMm: 99,
    allCurvesForClash: []
  });

  const addRun = (curve, mat, colorHex, dimmed, unitIdx, role, isInternal = true, segLabel = '') => {
    if (!curve || (curve.curves && curve.curves.length === 0)) return null;
    const len = curve.getLength();
    if (!isFinite(len) || len < 1.0) return null;
    if (isInternal) routingData.totalInternalMm += len;
    else routingData.totalExternalMm += len;

    const segs = Math.max(14, Math.min(72, Math.round(len / 5.0)));
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, segs, tubeR, 10, false), mat);
    mesh.castShadow = !dimmed;
    mesh.receiveShadow = true;
    mesh.userData = { unitIdx, role, isTube: true, baseColor: colorHex };
    ctx.groups.piping.add(mesh);

    routingData.allCurvesForClash.push({ curve, unitIdx, role, isInternal, r: tubeR, label: segLabel });

    const beads = [];
    if (state.showPulses && !dimmed) {
      const beadMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: colorHex, emissiveIntensity: 1.05 });
      beadMat.clippingPlanes = ctx.clipPlanes;
      const beadGeo = new THREE.SphereGeometry(tubeR + 0.55, 8, 8);
      const count = Math.max(2, Math.min(5, Math.round(len / 95)));
      for (let k = 0; k < count; k++) {
        const b = new THREE.Mesh(beadGeo, beadMat);
        ctx.groups.pulses.add(b);
        beads.push({ mesh: b, offset: k / count, u: k / count });
      }
    }
    ctx.flowTracks.push({ curve, beads, unitIdx, role, lenMm: len, mesh, baseColor: colorHex, dimmed });
    return { len, mesh };
  };

  const addExternalTail = (x, z, colorHex, dimmed) => {
    const tailCurve = new THREE.LineCurve3(new THREE.Vector3(x, 2.0, z), new THREE.Vector3(x, -44.0, z));
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 6, 2.45, 10, false), dimmed ? ctx.mats.dimmedTube : ctx.mats.ldpeBlack);
    mesh.castShadow = !dimmed;
    ctx.groups.piping.add(mesh);
    if (!dimmed) {
      const bandMat = new THREE.MeshStandardMaterial({ color: colorHex, emissive: colorHex, emissiveIntensity: 0.35 });
      bandMat.clippingPlanes = ctx.clipPlanes;
      const band = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 3.0, 5.0, 12), bandMat);
      band.position.set(x, -16.0, z);
      ctx.groups.piping.add(band);
    }
  };

  for (let u = 0; u < M.units; u++) {
    const w = wells[u];
    const pIn = pumpMap.find((p) => p.unitIdx === u && p.role === 'IN');
    const pOut = pumpMap.find((p) => p.unitIdx === u && p.role === 'OUT');
    if (!pIn || !pOut) continue;

    const colorHex = UNIT_COLORS[u % UNIT_COLORS.length];
    const dimmed = state.isolateUnit >= 0 && state.isolateUnit !== u;
    const mat = dimmed
      ? ctx.mats.dimmedTube
      : new THREE.MeshPhysicalMaterial({ color: colorHex, roughness: 0.24, metalness: 0.04, clearcoat: 0.48 });
    if (!dimmed) mat.clippingPlanes = ctx.clipPlanes;

    const unitMeta = {
      unitIdx: u,
      wellRow: w.row,
      wellCol: w.col,
      inLenMm: 0,
      outLenMm: 0,
      extInLenMm: 0,
      extOutLenMm: 0,
      inElbows: 0,
      outElbows: 0,
      joiners: 0,
      inElevMm: (state.rail2Y - 74.0) - (deckBotY - 28.0),
      outElevMm: (deckBotY - 28.0) - (state.rail2Y - 74.0),
      segments: []
    };

    const bInfo = getWellBarbInfo(w);
    const pPortY = deckBotY - 28.0; // 82 mm default

    // ---------------------------------------------------------------------
    // A. STRICT 5-LAYER MANHATTAN EXTERNAL GLAND-TO-PUMP BUS (Y = 13.5..37.5 mm)
    // Layer 1 (13.5): Gland Z-travel ONLY (gIn.x <= -44, gOut.x >= +44 -> 88mm apart)
    // Layer 2 (19.5): EXT-IN X-travel ONLY along 10 unique Z-alleys clear of pump rows
    // Layer 3 (25.5): EXT-OUT X-travel ONLY along 10 unique Z-alleys clear of pump rows
    // Layer 4 (31.5): EXT-IN final Z-jog in empty column gap beside pump risers
    // Layer 5 (37.5): EXT-OUT final Z-jog in empty column gap beside pump risers
    // ---------------------------------------------------------------------
    const gIn = getGlandPortPos(u, 'IN');
    const gOut = getGlandPortPos(u, 'OUT');
    addExternalTail(gIn.x, gIn.z, colorHex, dimmed);
    addExternalTail(gOut.x, gOut.z, colorHex, dimmed);

    const extZTable = [35.0, 42.5, 50.0, 71.5, 79.0, 136.0, 143.5, 151.0, 169.5, 177.0];
    const extZ = extZTable[u];
    // Strict non-crossing layer order:
    // L1 (13.5): Gland Z-only | L2 (19.5): EXT-IN X-only | L3 (25.5): EXT-IN final Z-jog
    // L4 (31.5): EXT-OUT X-only (above all EXT-IN horizontal runs!) | L5 (37.5): EXT-OUT final Z-jog
    const yL1 = 13.5, yL2 = 19.5, yL3 = 25.5, yL4 = 31.5, yL5 = 37.5;

    // Column-clear approach X (direction-aware outer/inner lane ordering + gland column clearance)
    let xAppIn, xAppOut;
    if (state.routeArch === 'left_right') {
      xAppIn  = pIn.x + 14.5 + (pIn.row % 2) * 7.0;
      xAppOut = pOut.x - 14.5 - (pOut.row % 2) * 7.0;
    } else {
      const inPair = Math.floor(pIn.row / 2);
      const outPair = Math.floor(pOut.row / 2);
      const inOuter  = (u < 5) ? inPair  : (1 - inPair);
      const outOuter = (u < 5) ? outPair : (1 - outPair);
      const col3Clear = (pIn.col === 3) ? 18.5 : 14.5; // keeps col 3 strictly clear of gOut.x=44
      xAppIn = (pIn.col >= 3)
        ? (pIn.x - col3Clear - inOuter * 7.0)
        : (pIn.x + 14.5 + inOuter * 7.0);
      xAppOut = (pOut.col === 0)
        ? (pOut.x + 14.5 + outOuter * 7.0)
        : (pOut.x - 14.5 - outOuter * 7.0);
    }

    const extInPts = [
      new THREE.Vector3(gIn.x, 11.0, gIn.z),
      new THREE.Vector3(gIn.x, yL1, gIn.z),
      new THREE.Vector3(gIn.x, yL1, extZ),
      new THREE.Vector3(gIn.x, yL2, extZ),
      new THREE.Vector3(xAppIn, yL2, extZ),
      new THREE.Vector3(xAppIn, yL3, extZ),
      new THREE.Vector3(xAppIn, yL3, pIn.z),
      new THREE.Vector3(pIn.x + 5.5, yL3, pIn.z),
      new THREE.Vector3(pIn.x + 5.5, pPortY, pIn.z)
    ];
    const rExtIn = addRun(buildFilletedPath(extInPts, 2.5), mat, colorHex, dimmed, u, 'EXT_IN', false, `U${u+1}-EXT-IN`);
    if (rExtIn) unitMeta.extInLenMm = rExtIn.len;

    const extOutPts = [
      new THREE.Vector3(pOut.x - 5.5, pPortY, pOut.z),
      new THREE.Vector3(pOut.x - 5.5, yL5, pOut.z),
      new THREE.Vector3(xAppOut, yL5, pOut.z),
      new THREE.Vector3(xAppOut, yL5, extZ),
      new THREE.Vector3(xAppOut, yL4, extZ),
      new THREE.Vector3(gOut.x, yL4, extZ),
      new THREE.Vector3(gOut.x, yL1, extZ),
      new THREE.Vector3(gOut.x, yL1, gOut.z),
      new THREE.Vector3(gOut.x, 11.0, gOut.z)
    ];
    const rExtOut = addRun(buildFilletedPath(extOutPts, 2.5), mat, colorHex, dimmed, u, 'EXT_OUT', false, `U${u+1}-EXT-OUT`);
    if (rExtOut) unitMeta.extOutLenMm = rExtOut.len;

    // ---------------------------------------------------------------------
    // B. INTERNAL PUMP <-> DN25 WELL ROUTING (4 COLLISION-FREE ARCHITECTURES)
    // ---------------------------------------------------------------------
    if (state.routeArch === 'left_right') {
      const slotIdx = w.allLeftSlotIdx;
      const slotZ = M.hoseGuideZStart + slotIdx * M.hoseGuidePitchZ; // 48.0..161.4 mm (12.6 mm pitch!)
      const leftX = -M.hoseGuideX;
      const rightX = M.hoseGuideX;

      // --- LEFT UP (FILL) ---
      const inY = (pIn.col === 0) ? 45.0 : (pIn.col === 1 ? 56.0 : 67.0);
      const inZAlley = (pIn.col === 0) ? pIn.z : (pIn.col === 1 ? pIn.z - 11.0 : pIn.z + 11.0);
      const inSideLaneX = (pIn.col === 0) ? -152.0 : (pIn.col === 1 ? -161.0 : -170.0);

      const topInZAlley = (w.row === 0) ? 44.0 : (w.row === 1 ? 94.0 : 142.0);
      const topInY = (state.rail2Y - 82.0) - w.col * 8.0;

      const pInBase = new THREE.Vector3(pIn.x - 5.5, pPortY, pIn.z);
      const pInDrop = new THREE.Vector3(pIn.x - 5.5, inY, pIn.z);
      const pInAlley = new THREE.Vector3(pIn.x - 5.5, inY, inZAlley);
      const pInSideA = new THREE.Vector3(inSideLaneX, inY, inZAlley);
      const pInSideB = new THREE.Vector3(inSideLaneX, inY, slotZ);
      const leftBotElbow = new THREE.Vector3(leftX, inY, slotZ);
      const leftTopElbow = new THREE.Vector3(leftX, topInY, slotZ);
      const topSideA = new THREE.Vector3(-162.0, topInY, slotZ);
      const topSideB = new THREE.Vector3(-162.0, topInY, topInZAlley);
      const wellInApproach = new THREE.Vector3(w.x - 24.0, topInY, topInZAlley);

      addBarbedElbow90(ctx.groups.piping, pInDrop, new THREE.Vector3(0, 1, 0),
        pIn.col === 0 ? new THREE.Vector3(-1, 0, 0) : new THREE.Vector3(0, 0, Math.sign(inZAlley - pIn.z)), mat, dimmed);
      addBarbedElbow90(ctx.groups.piping, leftBotElbow, new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), mat, dimmed);
      addBarbedElbow90(ctx.groups.piping, leftTopElbow, new THREE.Vector3(0, -1, 0), new THREE.Vector3(1, 0, 0), mat, dimmed);
      addBarbedJoinerStraight(ctx.groups.piping, new THREE.Vector3(leftX, 98.0, slotZ), new THREE.Vector3(0, 1, 0), mat, dimmed);
      unitMeta.inElbows += 3; unitMeta.joiners += 1;
      routingData.fittings.elbows90 += 3; routingData.fittings.joinersStraight += 1;

      const inPathPts = (pIn.col === 0)
        ? [pInBase, pInDrop, pInSideA, pInSideB, leftBotElbow, leftTopElbow, topSideA, topSideB, wellInApproach]
        : [pInBase, pInDrop, pInAlley, pInSideA, pInSideB, leftBotElbow, leftTopElbow, topSideA, topSideB, wellInApproach];
      const rIn = addRun(buildFilletedPath(inPathPts, 5.5), mat, colorHex, dimmed, u, 'IN', true, `U${u+1}-IN-MAIN`);
      if (rIn) { unitMeta.inLenMm += rIn.len; unitMeta.segments.push({ name: 'IN Main', mm: rIn.len }); }

      const fsY = (slotIdx % 2 === 0) ? 126.0 : 170.0;
      const fs = makeEptFlowSensor(u, colorHex);
      fs.position.set(leftX, fsY, slotZ);
      if (dimmed) fs.scale.setScalar(0.82);
      ctx.groups.piping.add(fs);

      const arcIn = addSleevedBarbCuffAndArc(
        ctx.groups.piping, bInfo.leftBase, bInfo.leftTip, bInfo.leftDir,
        wellInApproach, new THREE.Vector3(-1, 0, 0), tubeR, mat, dimmed, springTransforms
      );
      const arcInLen = arcIn.curve.getLength();
      routingData.totalInternalMm += arcInLen;
      unitMeta.inLenMm += arcInLen;
      unitMeta.segments.push({ name: 'IN Barb Arc', mm: arcInLen });
      routingData.allCurvesForClash.push({ curve: arcIn.curve, unitIdx: u, role: 'IN', isInternal: true, r: tubeR, label: `U${u+1}-IN-ARC` });

      // --- RIGHT DOWN (DRAIN) ---
      const outY = (pOut.col === 4) ? 45.0 : (pOut.col === 3 ? 56.0 : (pOut.row === 2 ? 64.0 : 72.0));
      const outZAlley = (pOut.col === 4) ? pOut.z : (pOut.col === 3 ? pOut.z - 11.0 : pOut.z + 11.0);
      const outSideLaneX = (pOut.col === 4) ? 152.0 : (pOut.col === 3 ? 161.0 : 170.0);

      const topOutZAlley = (w.row === 0) ? 84.0 : (w.row === 1 ? 132.0 : 178.0);
      const topOutY = (state.rail2Y - 82.0) - (w.rowCount - 1 - w.col) * 8.0;

      const wellOutApproach = new THREE.Vector3(w.x + 24.0, topOutY, topOutZAlley);
      const topOutSideB = new THREE.Vector3(162.0, topOutY, topOutZAlley);
      const topOutSideA = new THREE.Vector3(162.0, topOutY, slotZ);
      const rightTopElbow = new THREE.Vector3(rightX, topOutY, slotZ);
      const rightBotElbow = new THREE.Vector3(rightX, outY, slotZ);
      const pOutSideB = new THREE.Vector3(outSideLaneX, outY, slotZ);
      const pOutSideA = new THREE.Vector3(outSideLaneX, outY, outZAlley);
      const pOutAlley = new THREE.Vector3(pOut.x + 5.5, outY, outZAlley);
      const pOutDrop = new THREE.Vector3(pOut.x + 5.5, outY, pOut.z);
      const pOutBase = new THREE.Vector3(pOut.x + 5.5, pPortY, pOut.z);

      const arcOut = addSleevedBarbCuffAndArc(
        ctx.groups.piping, bInfo.rightBase, bInfo.rightTip, bInfo.rightDir,
        wellOutApproach, new THREE.Vector3(1, 0, 0), tubeR, mat, dimmed, springTransforms
      );
      const arcOutLen = arcOut.curve.getLength();
      routingData.totalInternalMm += arcOutLen;
      unitMeta.outLenMm += arcOutLen;
      unitMeta.segments.push({ name: 'OUT Barb Arc', mm: arcOutLen });
      routingData.allCurvesForClash.push({ curve: arcOut.curve, unitIdx: u, role: 'OUT', isInternal: true, r: tubeR, label: `U${u+1}-OUT-ARC` });

      addBarbedElbow90(ctx.groups.piping, rightTopElbow, new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, -1, 0), mat, dimmed);
      addBarbedElbow90(ctx.groups.piping, rightBotElbow, new THREE.Vector3(0, 1, 0), new THREE.Vector3(-1, 0, 0), mat, dimmed);
      addBarbedElbow90(ctx.groups.piping, pOutDrop,
        pOut.col === 4 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 0, Math.sign(outZAlley - pOut.z)),
        new THREE.Vector3(0, 1, 0), mat, dimmed);
      addBarbedJoinerStraight(ctx.groups.piping, new THREE.Vector3(rightX, 146.0, slotZ), new THREE.Vector3(0, 1, 0), mat, dimmed);
      unitMeta.outElbows += 3; unitMeta.joiners += 1;
      routingData.fittings.elbows90 += 3; routingData.fittings.joinersStraight += 1;

      const outPathPts = (pOut.col === 4)
        ? [wellOutApproach, topOutSideB, topOutSideA, rightTopElbow, rightBotElbow, pOutSideB, pOutSideA, pOutDrop, pOutBase]
        : [wellOutApproach, topOutSideB, topOutSideA, rightTopElbow, rightBotElbow, pOutSideB, pOutSideA, pOutAlley, pOutDrop, pOutBase];
      const rOut = addRun(buildFilletedPath(outPathPts, 5.5), mat, colorHex, dimmed, u, 'OUT', true, `U${u+1}-OUT-MAIN`);
      if (rOut) { unitMeta.outLenMm += rOut.len; unitMeta.segments.push({ name: 'OUT Main', mm: rOut.len }); }

    } else if (state.routeArch === 'rear_chase') {
      // Left-5 (u=0..4) -> Left Chase; Right-5 (u=5..9) -> Right Chase
      // Strictly disjoint halves, 6.8mm Y-step per unit, non-crossing IN/OUT chase corridors
      const isLeft = u < 5;
      const idx = isLeft ? u : (u - 5);
      const chaseXIn  = isLeft ? (-114 + idx * 20.0) : (26 + idx * 20.0);
      const chaseXOut = chaseXIn + 9.0;
      const chaseZIn  = M.galvFrontZ + 4.5;  // 21.5 mm
      const chaseZOut = M.galvFrontZ + 12.5; // 29.5 mm
      const baseY = 44.0 + idx * 6.8;        // 44.0..71.2 mm (unique per half!)
      const topYIn  = (state.rail2Y - 82.0) - idx * 6.5;
      const topYOut = topYIn - 3.5;

      const corrInX  = pIn.x - 19.0;
      const corrOutX = (u === 1) ? -84.0 : ((u === 5) ? 38.0 : (pOut.x + 19.0));
      const zTurnIn  = 39.0;
      const zTurnOut = 29.5; // direct into rear chase Z so OUT stays strictly behind IN's Z=39 turn!

      const pInBase = new THREE.Vector3(pIn.x - 5.5, pPortY, pIn.z);
      const pInDrop = new THREE.Vector3(pIn.x - 5.5, baseY, pIn.z);
      const pInCorrA = new THREE.Vector3(corrInX, baseY, pIn.z);
      const pInCorrB = new THREE.Vector3(corrInX, baseY, zTurnIn);
      const pInChaseA = new THREE.Vector3(chaseXIn, baseY, zTurnIn);
      const pInRiseBot = new THREE.Vector3(chaseXIn, baseY, chaseZIn);
      const pInRiseTop = new THREE.Vector3(chaseXIn, topYIn, chaseZIn);
      const pInTopExit = new THREE.Vector3(chaseXIn, topYIn, w.z - 16.0);

      addBarbedElbow90(ctx.groups.piping, pInDrop, new THREE.Vector3(0, 1, 0), new THREE.Vector3(-1, 0, 0), mat, dimmed);
      addBarbedElbow90(ctx.groups.piping, pInRiseBot, new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0), mat, dimmed);
      addBarbedElbow90(ctx.groups.piping, pInRiseTop, new THREE.Vector3(0, -1, 0), new THREE.Vector3(0, 0, 1), mat, dimmed);
      unitMeta.inElbows += 3; routingData.fittings.elbows90 += 3;

      const rIn = addRun(buildFilletedPath([pInBase, pInDrop, pInCorrA, pInCorrB, pInChaseA, pInRiseBot, pInRiseTop, pInTopExit], 3.0), mat, colorHex, dimmed, u, 'IN', true, `U${u+1}-RC-IN`);
      if (rIn) unitMeta.inLenMm += rIn.len;
      const arcIn = addSleevedBarbCuffAndArc(ctx.groups.piping, bInfo.leftBase, bInfo.leftTip, bInfo.leftDir, pInTopExit, new THREE.Vector3(0, 0, -1), tubeR, mat, dimmed, springTransforms);
      unitMeta.inLenMm += arcIn.curve.getLength(); routingData.totalInternalMm += arcIn.curve.getLength();

      // Offset OUT basement height slightly above IN when corrOutX passes zTurnIn=39 (idx===1 or idx===6)
      const baseYOut = (idx === 1 || idx === 3) ? (baseY + 0.0) : baseY;
      const pOutTopEntry = new THREE.Vector3(chaseXOut, topYOut, w.z + 16.0);
      const pOutRiseTop  = new THREE.Vector3(chaseXOut, topYOut, chaseZOut);
      const pOutRiseBot  = new THREE.Vector3(chaseXOut, baseYOut, chaseZOut);
      const pOutCorrB    = new THREE.Vector3(corrOutX, baseYOut, zTurnOut);
      const pOutCorrA    = new THREE.Vector3(corrOutX, baseYOut, pOut.z);
      const pOutDrop     = new THREE.Vector3(pOut.x + 5.5, baseYOut, pOut.z);
      const pOutBase     = new THREE.Vector3(pOut.x + 5.5, pPortY, pOut.z);

      const arcOut = addSleevedBarbCuffAndArc(ctx.groups.piping, bInfo.rightBase, bInfo.rightTip, bInfo.rightDir, pOutTopEntry, new THREE.Vector3(0, 0, -1), tubeR, mat, dimmed, springTransforms);
      unitMeta.outLenMm += arcOut.curve.getLength(); routingData.totalInternalMm += arcOut.curve.getLength();

      addBarbedElbow90(ctx.groups.piping, pOutRiseTop, new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, -1, 0), mat, dimmed);
      addBarbedElbow90(ctx.groups.piping, pOutRiseBot, new THREE.Vector3(0, 1, 0), new THREE.Vector3(1, 0, 0), mat, dimmed);
      addBarbedElbow90(ctx.groups.piping, pOutDrop, new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), mat, dimmed);
      unitMeta.outElbows += 3; routingData.fittings.elbows90 += 3;

      const rOut = addRun(buildFilletedPath([pOutTopEntry, pOutRiseTop, pOutRiseBot, pOutCorrB, pOutCorrA, pOutDrop, pOutBase], 3.0), mat, colorHex, dimmed, u, 'OUT', true, `U${u+1}-RC-OUT`);
      if (rOut) unitMeta.outLenMm += rOut.len;

      const fs = makeEptFlowSensor(u, colorHex);
      fs.position.set(-126 + u * 28, 32, 184);
      ctx.groups.piping.add(fs);

    } else if (state.routeArch === 'thru_deck') {
      const holeInX = pIn.x - 16.0, holeInZ = pIn.z - 12.0;
      const holeOutX = pOut.x + 16.0, holeOutZ = pOut.z + 12.0;
      const underInY = pPortY - 12.0 - (u % 2) * 7.0;
      const underOutY = pPortY - 15.5 - (u % 2) * 7.0;
      const overY = deckBotY + M.downpipeH + 22.0 + (u % 4) * 6.5;

      const gromGeo = new THREE.TorusGeometry(4.2, 1.2, 8, 16);
      gromGeo.rotateX(Math.PI / 2);
      [[holeInX, holeInZ], [holeOutX, holeOutZ]].forEach(([gx, gz]) => {
        const gTop = new THREE.Mesh(gromGeo, ctx.mats.gasketBlack); gTop.position.set(gx, deckBotY + M.downpipeH + 1.5, gz);
        const gBot = new THREE.Mesh(gromGeo, ctx.mats.gasketBlack); gBot.position.set(gx, deckBotY - 1.5, gz);
        ctx.groups.piping.add(gTop, gBot);
      });

      const ptTopIn = new THREE.Vector3(holeInX, overY, holeInZ);
      const ptTopOut = new THREE.Vector3(holeOutX, overY, holeOutZ);

      addBarbedElbow90(ctx.groups.piping, new THREE.Vector3(pIn.x - 5.5, underInY, pIn.z), new THREE.Vector3(0, 1, 0), new THREE.Vector3(-1, 0, 0), mat, dimmed);
      addBarbedElbow90(ctx.groups.piping, new THREE.Vector3(holeInX, underInY, holeInZ), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), mat, dimmed);
      addBarbedElbow90(ctx.groups.piping, new THREE.Vector3(holeOutX, underOutY, holeOutZ), new THREE.Vector3(0, 1, 0), new THREE.Vector3(-1, 0, 0), mat, dimmed);
      addBarbedElbow90(ctx.groups.piping, new THREE.Vector3(pOut.x + 5.5, underOutY, pOut.z), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), mat, dimmed);
      unitMeta.inElbows += 2; unitMeta.outElbows += 2; routingData.fittings.elbows90 += 4;

      const rIn = addRun(buildFilletedPath([
        new THREE.Vector3(pIn.x - 5.5, pPortY, pIn.z),
        new THREE.Vector3(pIn.x - 5.5, underInY, pIn.z),
        new THREE.Vector3(holeInX, underInY, holeInZ),
        ptTopIn
      ], 4.5), mat, colorHex, dimmed, u, 'IN', true, `U${u+1}-TD-IN`);
      if (rIn) unitMeta.inLenMm += rIn.len;
      const arcIn = addSleevedBarbCuffAndArc(ctx.groups.piping, bInfo.leftBase, bInfo.leftTip, bInfo.leftDir, ptTopIn, new THREE.Vector3(0, -1, 0), tubeR, mat, dimmed, springTransforms);
      unitMeta.inLenMm += arcIn.curve.getLength(); routingData.totalInternalMm += arcIn.curve.getLength();

      const arcOut = addSleevedBarbCuffAndArc(ctx.groups.piping, bInfo.rightBase, bInfo.rightTip, bInfo.rightDir, ptTopOut, new THREE.Vector3(0, -1, 0), tubeR, mat, dimmed, springTransforms);
      unitMeta.outLenMm += arcOut.curve.getLength(); routingData.totalInternalMm += arcOut.curve.getLength();
      const rOut = addRun(buildFilletedPath([
        ptTopOut,
        new THREE.Vector3(holeOutX, underOutY, holeOutZ),
        new THREE.Vector3(pOut.x + 5.5, underOutY, pOut.z),
        new THREE.Vector3(pOut.x + 5.5, pPortY, pOut.z)
      ], 4.5), mat, colorHex, dimmed, u, 'OUT', true, `U${u+1}-TD-OUT`);
      if (rOut) unitMeta.outLenMm += rOut.len;

      const fs = makeEptFlowSensor(u, colorHex);
      fs.position.set(holeInX, overY - 12.0, holeInZ);
      ctx.groups.piping.add(fs);

    } else {
      // 5L / 5R Side Risers: Left 5 pairs stay strictly Left, Right 5 stay strictly Right
      const isLeft = u < 5;
      const sgn = isLeft ? -1 : 1;
      const sideX = sgn * 168.0;
      const localIdx = isLeft ? u : (u - 5);
      const slotZ1 = 48.0 + localIdx * 24.0;
      const slotZ2 = slotZ1 + 10.0;
      const baseYIn  = 43.0 + localIdx * 6.5;              // 43.0..69.0 mm
      const baseYOut = (localIdx === 4 || u === 8) ? 75.5 : baseYIn; // Clear of IN side Z-turn!
      const topYIn  = (state.rail2Y - 82.0) - localIdx * 6.5;
      const topYOut = topYIn - 3.5;

      const inAlleyZ  = pIn.z - 11.0;
      const outAlleyZ = pOut.z + 11.0;
      const sideTurnInX  = sgn * 150.0;
      const sideTurnOutX = sgn * 158.0;

      const pInBot = new THREE.Vector3(sideX, baseYIn, slotZ1);
      const pInTop = new THREE.Vector3(sideX, topYIn, slotZ1);
      const pOutTop = new THREE.Vector3(sideX, topYOut, slotZ2);
      const pOutBot = new THREE.Vector3(sideX, baseYOut, slotZ2);

      addBarbedElbow90(ctx.groups.piping, pInBot, new THREE.Vector3(-sgn, 0, 0), new THREE.Vector3(0, 1, 0), mat, dimmed);
      addBarbedElbow90(ctx.groups.piping, pInTop, new THREE.Vector3(0, -1, 0), new THREE.Vector3(-sgn, 0, 0), mat, dimmed);
      addBarbedElbow90(ctx.groups.piping, pOutTop, new THREE.Vector3(-sgn, 0, 0), new THREE.Vector3(0, -1, 0), mat, dimmed);
      addBarbedElbow90(ctx.groups.piping, pOutBot, new THREE.Vector3(0, 1, 0), new THREE.Vector3(-sgn, 0, 0), mat, dimmed);
      unitMeta.inElbows += 2; unitMeta.outElbows += 2; routingData.fittings.elbows90 += 4;

      const rIn = addRun(buildFilletedPath([
        new THREE.Vector3(pIn.x - 5.5, pPortY, pIn.z),
        new THREE.Vector3(pIn.x - 5.5, baseYIn, pIn.z),
        new THREE.Vector3(pIn.x - 5.5, baseYIn, inAlleyZ),
        new THREE.Vector3(sideTurnInX, baseYIn, inAlleyZ),
        new THREE.Vector3(sideTurnInX, baseYIn, slotZ1),
        pInBot, pInTop
      ], 3.2), mat, colorHex, dimmed, u, 'IN', true, `U${u+1}-SR-IN`);
      if (rIn) unitMeta.inLenMm += rIn.len;
      const arcIn = addSleevedBarbCuffAndArc(ctx.groups.piping, bInfo.leftBase, bInfo.leftTip, bInfo.leftDir, pInTop, new THREE.Vector3(0, -1, 0), tubeR, mat, dimmed, springTransforms);
      unitMeta.inLenMm += arcIn.curve.getLength(); routingData.totalInternalMm += arcIn.curve.getLength();

      const arcOut = addSleevedBarbCuffAndArc(ctx.groups.piping, bInfo.rightBase, bInfo.rightTip, bInfo.rightDir, pOutTop, new THREE.Vector3(0, -1, 0), tubeR, mat, dimmed, springTransforms);
      unitMeta.outLenMm += arcOut.curve.getLength(); routingData.totalInternalMm += arcOut.curve.getLength();
      const rOut = addRun(buildFilletedPath([
        pOutTop, pOutBot,
        new THREE.Vector3(sideTurnOutX, baseYOut, slotZ2),
        new THREE.Vector3(sideTurnOutX, baseYOut, outAlleyZ),
        new THREE.Vector3(pOut.x + 5.5, baseYOut, outAlleyZ),
        new THREE.Vector3(pOut.x + 5.5, baseYOut, pOut.z),
        new THREE.Vector3(pOut.x + 5.5, pPortY, pOut.z)
      ], 3.2), mat, colorHex, dimmed, u, 'OUT', true, `U${u+1}-SR-OUT`);
      if (rOut) unitMeta.outLenMm += rOut.len;

      const fs = makeEptFlowSensor(u, colorHex);
      fs.position.set(sideX, 130.0 + (localIdx % 2) * 32.0, slotZ1);
      ctx.groups.piping.add(fs);
    }

    routingData.units.push(unitMeta);
  }

  // Instanced stainless spring bend-guard coils for buttery 60 FPS
  if (springTransforms.length > 0) {
    const ringGeo = new THREE.TorusGeometry(tubeR + 0.9, 0.42, 6, 14);
    const inst = new THREE.InstancedMesh(ringGeo, ctx.mats.springSteel, springTransforms.length);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < springTransforms.length; i++) {
      dummy.position.copy(springTransforms[i].pos);
      dummy.quaternion.copy(springTransforms[i].quat);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    }
    ctx.groups.piping.add(inst);
  }

  document.getElementById('hud-tube-len').textContent = `${(routingData.totalInternalMm / 1000).toFixed(2)} m`;
  document.getElementById('hud-tube-type').textContent = state.tubingType === 'silicone' ? '3×5 Sil + Barbs' : '4×2.5 PU + Barbs';

  runClashAnalysis();
  solveHydraulics();
  applyTubeHeatmap();
}
