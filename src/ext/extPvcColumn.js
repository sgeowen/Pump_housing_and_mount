import * as THREE from 'three';
import { EXT_M, getElecBottomY } from './extConstants.js';
import { extState } from './extState.js';
import { addEdges, setShadowFlags } from '../three/geometry.js';

export function getPvcColumnCenterX() {
  // On the RIGHT between the cabinets (+200 mm) and right vertical channel (+470.5 mm)
  return 275 + extState.pvcColOD / 2;
}

export function buildPvcColumn(grp, mats) {
  const colX = getPvcColumnCenterX();
  const colZ = EXT_M.pvcColZ; // +105 mm
  const colBotY = EXT_M.pvcColBottomY; // 1000 mm
  const colH = extState.pvcColH;        // ~1250 mm
  const colTopY = colBotY + colH;
  const od = extState.pvcColOD;
  const rOut = od / 2;
  const rIn = rOut - Math.max(3.2, od * 0.032);

  const timberFrontZ = EXT_M.vertFrontZ + EXT_M.timberD; // +40.5 mm

  // Two clamp elevations bolted directly into Timber 1 (1024 mm) and Timber 4 (2126 mm)
  const clampHeights = [
    EXT_M.wetBottomY + EXT_M.lugYOffsets[0],     // 1024 mm
    getElecBottomY() + EXT_M.lugYOffsets[1]      // 2126 mm
  ];
  const boltGeo = new THREE.CylinderGeometry(7.5, 7.5, 8, 6);

  clampHeights.forEach((cy) => {
    // 1. Stainless flanged wall bracket screwed into horizontal timber front face (+40.5 mm)
    const flange = new THREE.Mesh(new THREE.BoxGeometry(42, 48, 6), mats.stainless);
    flange.position.set(colX, cy, timberFrontZ + 3);
    addEdges(flange, 0x334155, 0.4);
    grp.add(flange);

    const b = new THREE.Mesh(boltGeo, mats.chrome);
    b.rotation.x = Math.PI / 2;
    b.position.set(colX, cy, timberFrontZ + 7);
    grp.add(b);

    // 2. Stainless standoff arm from timber flange out to pipe saddle (colX, colZ)
    const strapLen = Math.max(16, (colZ - rOut) - (timberFrontZ + 6));
    const strap = new THREE.Mesh(new THREE.BoxGeometry(28, 12, strapLen + 10), mats.stainless);
    strap.position.set(colX, cy, timberFrontZ + 6 + strapLen / 2);
    addEdges(strap, 0x334155, 0.4);
    grp.add(strap);

    // 3. Stainless pipe saddle / U-bolt collar clamping the PVC column
    const collarGeo = new THREE.CylinderGeometry(rOut + 4, rOut + 4, 28, 32, 1, true);
    const collar = new THREE.Mesh(collarGeo, mats.stainless);
    collar.position.set(colX, cy, colZ);
    addEdges(collar, 0x334155, 0.45);
    grp.add(collar);
  });

  // 4. Tall PVC DWV Pipe Body (semi-translucent so internal volume is visible)
  const pts = [
    new THREE.Vector2(rIn, 0),
    new THREE.Vector2(rOut, 0),
    new THREE.Vector2(rOut, colH),
    new THREE.Vector2(rIn, colH),
    new THREE.Vector2(rIn, 0)
  ];
  const pipeGeo = new THREE.LatheGeometry(pts, 40);
  const pvcWallMat = new THREE.MeshPhysicalMaterial({
    color: 0xe8edf3,
    roughness: 0.28,
    metalness: 0.02,
    clearcoat: 0.35,
    transparent: true,
    opacity: 0.54,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const pipeMesh = new THREE.Mesh(pipeGeo, pvcWallMat);
  pipeMesh.position.set(colX, colBotY, colZ);
  addEdges(pipeMesh, 0x64748b, 0.35);
  grp.add(pipeMesh);

  // Internal Liquid Column (configurable volume)
  const maxVolL = (Math.PI * rIn * rIn * colH) / 1e6;
  const currentVolL = maxVolL * extState.pvcFill;
  if (extState.pvcFill > 0.01) {
    const liqH = colH * Math.min(0.98, extState.pvcFill);
    const liqMat = new THREE.MeshPhysicalMaterial({
      color: 0x0ea5e9,
      emissive: 0x0369a1,
      emissiveIntensity: 0.20,
      roughness: 0.12,
      transparent: true,
      opacity: 0.72
    });
    const liqMesh = new THREE.Mesh(new THREE.CylinderGeometry(rIn - 1, rIn - 1, liqH, 32), liqMat);
    liqMesh.position.set(colX, colBotY + liqH / 2, colZ);
    grp.add(liqMesh);

    const meniscus = new THREE.Mesh(
      new THREE.CylinderGeometry(rIn - 1, rIn - 1, 3, 32),
      new THREE.MeshBasicMaterial({ color: 0x7dd3fc })
    );
    meniscus.position.set(colX, colBotY + liqH, colZ);
    grp.add(meniscus);
  }

  // Top DWV Socket Cap (10-tube manifold entry)
  const topCap = new THREE.Mesh(new THREE.CylinderGeometry(rOut + 5, rOut + 5, 42, 36), mats.pvcPressure);
  topCap.position.set(colX, colTopY + 14, colZ);
  addEdges(topCap, 0x334155, 0.45);
  grp.add(topCap);

  // Stepped PVC Socket Reducer Fittings: (225->)150 -> 100 -> 50 -> 25 mm
  const steps = od >= 200
    ? [[od, 150, 70], [150, 100, 62], [100, 50, 54], [50, 25, 46]]
    : od >= 130
      ? [[od, 100, 62], [100, 50, 54], [50, 25, 46]]
      : [[od, 50, 54], [50, 25, 46]];

  let curY = colBotY;
  steps.forEach(([dTop, dBot, hFit]) => {
    const rT = dTop / 2;
    const rB = dBot / 2;
    const ptsFit = [
      new THREE.Vector2(rT + 4, 0),
      new THREE.Vector2(rT + 4, -18),
      new THREE.Vector2(rB + 3.5, -hFit),
      new THREE.Vector2(rB + 3.5, -hFit - 16),
      new THREE.Vector2(rB, -hFit - 16),
      new THREE.Vector2(rB, 0)
    ];
    const fitMesh = new THREE.Mesh(new THREE.LatheGeometry(ptsFit, 32), mats.pvcPressure);
    fitMesh.position.set(colX, curY, colZ);
    addEdges(fitMesh, 0x334155, 0.45);
    grp.add(fitMesh);

    // Short PVC pipe stub between fittings
    const stubH = 26;
    const stub = new THREE.Mesh(new THREE.CylinderGeometry(rB, rB, stubH, 24), mats.pvcPipeWhite);
    stub.position.set(colX, curY - hFit - 16 - stubH / 2, colZ);
    addEdges(stub, 0x64748b, 0.35);
    grp.add(stub);

    curY -= (hFit + 16 + stubH);
  });

  // 25 mm Motorised Ball Valve directly below the 25 mm stub
  const valveH = 92;
  const valveY = curY - valveH / 2;

  // True-union UPVC valve body + union nuts
  const valveBody = new THREE.Mesh(new THREE.CylinderGeometry(20, 20, 48, 20), mats.pvcPressure);
  valveBody.position.set(colX, valveY, colZ);
  addEdges(valveBody, 0x1e293b, 0.45);
  grp.add(valveBody);

  const unionMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.35 });
  [valveY + 32, valveY - 32].forEach((uy) => {
    const nut = new THREE.Mesh(new THREE.CylinderGeometry(24, 24, 20, 8), unionMat);
    nut.position.set(colX, uy, colZ);
    addEdges(nut, 0x1e3a8a, 0.45);
    grp.add(nut);
  });

  // Electric Motorised Actuator mounted to valve stem (+Z front)
  const actMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.25 });
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 26, 16), mats.stainless);
  stem.rotation.x = Math.PI / 2;
  stem.position.set(colX, valveY, colZ + 24);
  grp.add(stem);

  const actBox = new THREE.Mesh(new THREE.BoxGeometry(78, 66, 74), actMat);
  actBox.position.set(colX, valveY, colZ + 68);
  addEdges(actBox, 0x0f172a, 0.55);
  grp.add(actBox);

  // Valve position indicator dome + cable gland on actuator
  const dome = new THREE.Mesh(
    new THREE.CylinderGeometry(14, 16, 12, 16),
    new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.25 })
  );
  dome.position.set(colX, valveY + 39, colZ + 68);
  grp.add(dome);

  const actGland = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 16, 12), mats.ldpeBlack);
  actGland.rotation.z = Math.PI / 2;
  actGland.position.set(colX - 46, valveY - 14, colZ + 68);
  grp.add(actGland);

  // 25 mm PVC outlet tailpiece below motorised ball valve
  const tailH = 95;
  const tailPipe = new THREE.Mesh(new THREE.CylinderGeometry(12.5, 12.5, tailH, 20), mats.pvcPipeWhite);
  tailPipe.position.set(colX, curY - valveH - tailH / 2, colZ);
  addEdges(tailPipe, 0x64748b, 0.35);
  grp.add(tailPipe);

  setShadowFlags(grp, true, true);
  return {
    colX,
    colZ,
    colTopY,
    colBotY,
    valveY,
    offsetArmLenMm: 0,
    railLenMm: 0,
    maxVolL,
    currentVolL
  };
}
