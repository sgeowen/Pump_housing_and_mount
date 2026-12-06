import * as THREE from 'three';
import { M, getPlateRearZ } from '../config/constants.js';
import { state, ctx } from '../state/appState.js';
import { disposeGroup, addEdges, getSharedBarbGeos } from '../three/geometry.js';
import { makeGreenClipAndBracket } from './enclosure.js';

export function buildRail3Clips() {
  disposeGroup(ctx.groups.rail3Clips);
  const zRear = getPlateRearZ();

  [-145, 145].forEach((cx) => {
    const clip = new THREE.Mesh(new THREE.BoxGeometry(M.greenClipW, M.greenClipH, M.greenClipStandoff), ctx.mats.greenClip);
    clip.position.set(cx, state.rail3Y, M.galvFrontZ + M.greenClipStandoff / 2);
    clip.castShadow = true;
    ctx.groups.rail3Clips.add(clip);
  });

  const addBank = (count, yOff, zOff) => {
    const w = Math.min(368, count * 7.2 + 12);
    const plate = new THREE.Mesh(new THREE.BoxGeometry(w, 42, 4.0), ctx.mats.pvcPlateU);
    plate.position.set(0, state.rail3Y + yOff, zRear + zOff);
    plate.castShadow = true; plate.receiveShadow = true;
    ctx.groups.rail3Clips.add(plate);

    const step = (w - 16) / Math.max(1, count - 1);
    const bodyInst = new THREE.InstancedMesh(new THREE.BoxGeometry(5.6, 28, 8.0), ctx.mats.wagoBody, count);
    const levInst  = new THREE.InstancedMesh(new THREE.BoxGeometry(4.4, 9.0, 2.0), ctx.mats.wagoOrange, count * 2);
    const dummy = new THREE.Object3D();

    for (let i = 0; i < count; i++) {
      const x = -(w - 16) / 2 + i * step;
      dummy.position.set(x, state.rail3Y + yOff, zRear + zOff + 6.0);
      dummy.updateMatrix();
      bodyInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, state.rail3Y + yOff + 7.5, zRear + zOff + 10.5);
      dummy.updateMatrix();
      levInst.setMatrixAt(i * 2, dummy.matrix);

      dummy.position.set(x, state.rail3Y + yOff - 7.5, zRear + zOff + 10.5);
      dummy.updateMatrix();
      levInst.setMatrixAt(i * 2 + 1, dummy.matrix);
    }
    ctx.groups.rail3Clips.add(bodyInst, levInst);
  };

  addBank(50, 6.0, 2.0);
  addBank(40, -12.0, 24.0);
}

// =========================================================================
// 6. Bottom Gland Bulkhead (Hex-Nut Barbed Bulkheads) & Expanded Wall Clips
// =========================================================================

export function getGlandPortPos(u, role) {
  const col = u % 5, row = Math.floor(u / 5);
  const x = (role === 'IN') ? (-132 + col * 22) : (44 + col * 22);
  const z = M.glandCenterZ - 16 + row * 28; // Z = 90 (u=0..4), 118 (u=5..9)
  return { x, z };
}

export function buildGlandBulkhead() {
  disposeGroup(ctx.groups.glandBulkhead);
  const plate = new THREE.Mesh(new THREE.BoxGeometry(M.glandW, 4.5, M.glandD), ctx.mats.pvcPlateU);
  plate.position.set(0, 4.0, M.glandCenterZ);
  plate.castShadow = true; plate.receiveShadow = true;
  addEdges(plate, 0x64748b, 0.45);
  ctx.groups.glandBulkhead.add(plate);

  const div = new THREE.Mesh(new THREE.BoxGeometry(52, 16, 4.0), ctx.mats.pvcPressure);
  div.position.set(0, 12.0, M.glandCenterZ - 26);
  ctx.groups.glandBulkhead.add(div);

  const gBarb = getSharedBarbGeos();
  const addBulkheadBarb = (x, z) => {
    const grp = new THREE.Group();
    grp.position.set(x, 4.0, z);
    const nutTop = new THREE.Mesh(gBarb.bulkheadHex, ctx.mats.whiteBarb); nutTop.position.y = 2.4;
    const oRing = new THREE.Mesh(gBarb.oRing, ctx.mats.gasketBlack); oRing.position.y = 2.25;
    const topStem = new THREE.Mesh(gBarb.stem, ctx.mats.whiteBarb); topStem.position.y = 5.5;
    const botStem = new THREE.Mesh(gBarb.stem, ctx.mats.whiteBarb); botStem.rotation.x = Math.PI; botStem.position.y = -2.2;
    grp.add(nutTop, oRing, topStem, botStem);
    ctx.groups.glandBulkhead.add(grp);
  };

  for (let i = 0; i < M.units; i++) {
    const pIn = getGlandPortPos(i, 'IN');
    const pOut = getGlandPortPos(i, 'OUT');
    addBulkheadBarb(pIn.x, pIn.z);
    addBulkheadBarb(pOut.x, pOut.z);
  }
}

export function makeWallSiliconeClipStrip(sideSign, yWorld, zStart, slotCount = 10, pitchZ = M.hoseGuidePitchZ) {
  const grp = new THREE.Group();
  const wallInnerX = sideSign * (M.encW / 2 - M.wallT);
  const tubeX = sideSign * M.hoseGuideX;
  const clipDepthX = Math.abs(wallInnerX - tubeX) + 4.0;
  const half = Math.ceil(slotCount / 2);

  for (let b = 0; b < 2; b++) {
    const idxA = b * half;
    const idxB = Math.min(slotCount - 1, idxA + half - 1);
    if (idxA > idxB) continue;
    const lenZ = (idxB - idxA) * pitchZ + 8.0;
    const centerZ = zStart + ((idxA + idxB) / 2) * pitchZ;

    const base = new THREE.Mesh(new THREE.BoxGeometry(4.5, 13.0, lenZ), ctx.mats.siliconeClip);
    base.position.set(wallInnerX - sideSign * 2.25, yWorld, centerZ);
    base.castShadow = true; base.receiveShadow = true;
    addEdges(base, 0x475569, 0.35);
    grp.add(base);

    const toothDepthX = clipDepthX - 4.0;
    const toothX = wallInnerX - sideSign * (4.0 + toothDepthX / 2);
    const toothGeo = new THREE.BoxGeometry(toothDepthX, 11.5, 2.2);
    for (let i = idxA; i <= idxB + 1; i++) {
      const tz = zStart + (i - 0.5) * pitchZ;
      const tooth = new THREE.Mesh(toothGeo, ctx.mats.siliconeClip);
      tooth.position.set(toothX, yWorld, tz);
      grp.add(tooth);
    }
  }
  return grp;
}

export function makeEptFlowSensor(unitIdx, colorHex) {
  const grp = new THREE.Group();
  const gBarb = getSharedBarbGeos();

  const body = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.2, 16.0, 16), ctx.mats.flangeBlack);
  const dome = new THREE.Mesh(new THREE.BoxGeometry(9.5, 16.0, 7.2), ctx.mats.flowAcrylic);
  dome.position.set(4.5, 0, 2.2);
  const pcb = new THREE.Mesh(new THREE.BoxGeometry(6.5, 12.0, 1.2), ctx.mats.pcbGreen);
  pcb.position.set(4.5, 0, 1.8);
  const jst = new THREE.Mesh(new THREE.BoxGeometry(4.5, 6.5, 4.0), ctx.mats.whiteBarb);
  jst.position.set(-7.2, 0, 0);

  // Barbed inlet/outlet nipples + stretched tube cuffs
  const topBarb = new THREE.Mesh(gBarb.stem, ctx.mats.barbDark); topBarb.position.y = 7.5;
  const botBarb = new THREE.Mesh(gBarb.stem, ctx.mats.barbDark); botBarb.rotation.x = Math.PI; botBarb.position.y = -7.5;
  const topCuff = new THREE.Mesh(gBarb.cuff, ctx.mats.siliconeClear); topCuff.position.y = 13.5;
  const botCuff = new THREE.Mesh(gBarb.cuff, ctx.mats.siliconeClear); botCuff.position.y = -13.5;

  // Unit ID ring + live status LED
  const ringMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.32 });
  ringMat.clippingPlanes = ctx.clipPlanes;
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.4, 2.5, 12), ringMat);
  collar.position.y = 9.0;

  const ledMat = new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x10b981, emissiveIntensity: 1.4 });
  ledMat.clippingPlanes = ctx.clipPlanes;
  const led = new THREE.Mesh(new THREE.SphereGeometry(1.4, 10, 8), ledMat);
  led.position.set(8.8, 3.5, 4.2);
  ctx.flowSensorLeds[unitIdx] = { mesh: led, mat: ledMat };

  grp.add(body, dome, pcb, jst, topBarb, botBarb, topCuff, botCuff, collar, led);
  return grp;
}

export function buildFluidLoomingHardware() {
  disposeGroup(ctx.groups.fluidLoom);
  if (state.routeArch === 'left_right') {
    if (!state.hoseGuides) return;
    ctx.groups.fluidLoom.add(makeWallSiliconeClipStrip(-1, 92.0,  M.hoseGuideZStart, M.units, M.hoseGuidePitchZ));
    ctx.groups.fluidLoom.add(makeWallSiliconeClipStrip(-1, 182.0, M.hoseGuideZStart, M.units, M.hoseGuidePitchZ));
    ctx.groups.fluidLoom.add(makeWallSiliconeClipStrip( 1, 108.0, M.hoseGuideZStart, M.units, M.hoseGuidePitchZ));
    ctx.groups.fluidLoom.add(makeWallSiliconeClipStrip( 1, 182.0, M.hoseGuideZStart, M.units, M.hoseGuidePitchZ));
  } else if (state.routeArch === 'rear_chase') {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(290, 18, 6), ctx.mats.pvcPlateU);
    bar.position.set(0, 32, 184);
    bar.castShadow = true;
    ctx.groups.fluidLoom.add(bar);
  } else if (state.routeArch === 'side_risers' && state.hoseGuides) {
    [-166, 166].forEach((gx) => {
      ctx.groups.fluidLoom.add(makeGreenClipAndBracket(gx, state.rail2Y, M.hoseGuideWorldY, false));
    });
  }
}
