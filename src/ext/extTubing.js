import * as THREE from 'three';
import { EXT_M } from './extConstants.js';
import { extState } from './extState.js';
import { UNIT_COLORS } from '../config/constants.js';
import { setShadowFlags } from '../three/geometry.js';

export function buildExternalTubing(grp, containerPorts, pvcInfo, mats) {
  if (!extState.showTubes) {
    return { inputLenMm: 0, outputLenMm: 0 };
  }

  let inputLenMm = 0;
  let outputLenMm = 0;

  const wetBotY = EXT_M.wetBottomY; // 500 mm
  const elecTopY = EXT_M.wetBottomY + EXT_M.encH * 2 + EXT_M.cabGapY; // 1650 mm
  const cabZ = EXT_M.cabRearZ; // 40.5 mm

  // --- 1. 10x INPUT TUBES (10 containers inside floor cabinet -> roof grommet -> Wet bottom gland) ---
  const grommetY = EXT_M.chemCabH + 4; // 854 mm
  containerPorts.forEach((port, idx) => {
    const color = UNIT_COLORS[idx % UNIT_COLORS.length];
    const mat = new THREE.MeshPhysicalMaterial({
      color,
      roughness: 0.24,
      metalness: 0.04,
      clearcoat: 0.45
    });

    const p0 = port.topPort.clone();
    const gromX = -90 + idx * 20;
    const gromZ = EXT_M.chemCabZ0 + 105 + Math.floor(idx / 5) * 20;
    const glandX = -90 + idx * 20;
    const glandZ = cabZ + 122;

    const pts = [
      p0,
      new THREE.Vector3(p0.x, Math.min(EXT_M.chemCabH - 30, p0.y + 50), p0.z),
      new THREE.Vector3(gromX, grommetY - 25, gromZ),
      new THREE.Vector3(gromX, grommetY + 25, gromZ),
      new THREE.Vector3(glandX, wetBotY - 40, glandZ),
      new THREE.Vector3(glandX, wetBotY - 4, glandZ)
    ];

    const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.25);
    inputLenMm += curve.getLength();
    const tubeMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 44, 3.2, 8, false), mat);
    grp.add(tubeMesh);
  });

  // --- 2. 10x GROUPED OUTPUT TUBES (Wet cabinet bottom gland -> Top of 1.25 m PVC Column on RIGHT) ---
  const { colX, colZ, colTopY } = pvcInfo;
  const bundleRiseX = 238;
  const bundleRiseZ = cabZ + 92;

  for (let idx = 0; idx < 10; idx++) {
    const color = UNIT_COLORS[idx % UNIT_COLORS.length];
    const mat = new THREE.MeshPhysicalMaterial({
      color,
      roughness: 0.24,
      metalness: 0.04,
      clearcoat: 0.45
    });

    const ringAngle = (idx / 10) * Math.PI * 2;
    const ringR = 11;
    const bx = Math.cos(ringAngle) * ringR;
    const bz = Math.sin(ringAngle) * ringR;

    const glandX = -90 + idx * 20;
    const glandZ = cabZ + 88;

    const capR = Math.min(extState.pvcColOD * 0.34, 42);
    const capX = colX + Math.cos(ringAngle) * capR;
    const capZ = colZ + Math.sin(ringAngle) * capR;

    const pts = [
      new THREE.Vector3(glandX, wetBotY - 4, glandZ),
      new THREE.Vector3(glandX, wetBotY - 58, glandZ),
      new THREE.Vector3(bundleRiseX + bx, wetBotY - 48, bundleRiseZ + bz),
      new THREE.Vector3(bundleRiseX + bx, (wetBotY + colTopY) * 0.5, bundleRiseZ + bz),
      new THREE.Vector3(bundleRiseX + bx, colTopY + 55, bundleRiseZ + bz),
      new THREE.Vector3(colX - extState.pvcColOD * 0.5 + bx * 0.6, colTopY + 90, colZ + bz * 0.6),
      new THREE.Vector3(capX, colTopY + 85, capZ),
      new THREE.Vector3(capX, colTopY + 34, capZ)
    ];

    const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.25);
    outputLenMm += curve.getLength();
    const tubeMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 64, 3.2, 8, false), mat);
    grp.add(tubeMesh);
  }

  // Cable tie collars along the vertical grouped output bundle
  const tieGeo = new THREE.CylinderGeometry(16, 16, 14, 16);
  for (let ty = wetBotY + 100; ty <= colTopY; ty += 340) {
    const tie = new THREE.Mesh(tieGeo, mats.ldpeBlack);
    tie.position.set(bundleRiseX, ty, bundleRiseZ);
    grp.add(tie);
  }

  // Cable tie collars on the right-side grouped input bundle
  for (let ty = wetBotY + 120; ty <= elecTopY + 20; ty += 340) {
    const tie = new THREE.Mesh(new THREE.CylinderGeometry(20, 20, 14, 16), mats.ldpeBlack);
    tie.position.set(244, ty, cabZ + 71);
    grp.add(tie);
  }

  setShadowFlags(grp, true, false);
  return {
    inputLenMm: Math.round(inputLenMm),
    outputLenMm: Math.round(outputLenMm)
  };
}
