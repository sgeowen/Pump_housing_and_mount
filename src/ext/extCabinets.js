import * as THREE from 'three';
import { EXT_M, getElecBottomY } from './extConstants.js';
import { extState } from './extState.js';
import { createSlottedChannel } from './extStrut.js';
import { createBadgeTexture } from '../three/textures.js';
import { addEdges, setShadowFlags } from '../three/geometry.js';

function createYellowCabinetShell(labelTitle, labelSub, bottomY, mats) {
  const grp = new THREE.Group();
  const { encW, encH, encD, lugX, lugYOffsets, lugSize, lugT, cabRearZ } = EXT_M;

  const yellowBodyMat = new THREE.MeshPhysicalMaterial({
    color: 0xfacc15,
    metalness: 0.16,
    roughness: 0.34,
    clearcoat: 0.42,
    clearcoatRoughness: 0.22
  });
  const yellowDoorMat = new THREE.MeshPhysicalMaterial({
    color: 0xfde047,
    metalness: 0.16,
    roughness: 0.30,
    clearcoat: 0.48,
    clearcoatRoughness: 0.20
  });

  // Main enclosure box shifted to cabRearZ
  const bodyGeo = new THREE.BoxGeometry(encW, encH, encD - 15);
  const body = new THREE.Mesh(bodyGeo, yellowBodyMat);
  body.position.set(0, bottomY + encH / 2, cabRearZ + (encD - 15) / 2);
  addEdges(body, 0x854d0e, 0.55);
  grp.add(body);

  // Front hinged door
  const doorGeo = new THREE.BoxGeometry(encW - 6, encH - 6, 15);
  const door = new THREE.Mesh(doorGeo, yellowDoorMat);
  door.position.set(0, bottomY + encH / 2, cabRearZ + encD - 7.5);
  addEdges(door, 0x713f12, 0.65);
  grp.add(door);

  // Left hinges (2x)
  const hingeGeo = new THREE.CylinderGeometry(5, 5, 28, 12);
  [100, encH - 100].forEach((hy) => {
    const h = new THREE.Mesh(hingeGeo, mats.ldpeBlack);
    h.position.set(-encW / 2 - 2, bottomY + hy, cabRearZ + encD - 6);
    grp.add(h);
  });

  // Right quarter-turn lock
  const lockBase = new THREE.Mesh(new THREE.CylinderGeometry(11, 11, 6, 16), mats.ldpeBlack);
  lockBase.rotation.x = Math.PI / 2;
  lockBase.position.set(encW / 2 - 26, bottomY + encH / 2, cabRearZ + encD + 2);
  const lockKey = new THREE.Mesh(new THREE.BoxGeometry(16, 4, 4), mats.chrome);
  lockKey.position.set(encW / 2 - 26, bottomY + encH / 2, cabRearZ + encD + 5);
  grp.add(lockBase, lockKey);

  // Front identification badge
  const badgeTex = createBadgeTexture(labelTitle, labelSub, '#facc15', '#fef08a');
  const badge = new THREE.Mesh(
    new THREE.PlaneGeometry(240, 56),
    new THREE.MeshBasicMaterial({ map: badgeTex })
  );
  badge.position.set(0, bottomY + encH - 95, cabRearZ + encD + 0.8);
  grp.add(badge);

  // 4x Rear mounting lugs resting flush on front of horizontal cross-rails (Z = 36.5 .. 40.5)
  const lugGeo = new THREE.BoxGeometry(lugSize, lugSize, lugT);
  const boltGeo = new THREE.CylinderGeometry(7.5, 7.5, 7, 6);
  [-lugX, lugX].forEach((lx) => {
    lugYOffsets.forEach((ly) => {
      const lug = new THREE.Mesh(lugGeo, mats.galvPlate);
      lug.position.set(lx, bottomY + ly, cabRearZ - lugT / 2);
      addEdges(lug, 0x334155, 0.4);
      grp.add(lug);

      const bolt = new THREE.Mesh(boltGeo, mats.chrome);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(lx, bottomY + ly, cabRearZ + 1.5);
      grp.add(bolt);
    });
  });

  setShadowFlags(grp, true, true);
  return grp;
}

export function buildCabinetsAndUmbilical(grp, mats) {
  const wetY = EXT_M.wetBottomY;
  const elecY = getElecBottomY();
  const halfPitch = EXT_M.vertPitchX / 2; // ±470.5 mm
  const timberZ = EXT_M.vertFrontZ + EXT_M.timberD / 2; // -4.5 + 22.5 = +18.0 mm

  const timberMat = new THREE.MeshStandardMaterial({
    color: 0xc2955d,
    roughness: 0.78,
    metalness: 0.04
  });

  // 4x Horizontal Timber Rails (1120 x 70 x 45 mm) bolted across the 2 vertical 1.5m SS channels
  const timberYs = [
    wetY + EXT_M.lugYOffsets[0],  // 1024 mm
    wetY + EXT_M.lugYOffsets[1],  // 1476 mm
    elecY + EXT_M.lugYOffsets[0], // 1674 mm
    elecY + EXT_M.lugYOffsets[1]  // 2126 mm
  ];

  const timberGeo = new THREE.BoxGeometry(EXT_M.timberW, EXT_M.timberH, EXT_M.timberD);
  const boltGeo = new THREE.CylinderGeometry(7.5, 7.5, 10, 6);
  timberYs.forEach((ty) => {
    const timber = new THREE.Mesh(timberGeo, timberMat);
    timber.position.set(0, ty, timberZ);
    addEdges(timber, 0x78350f, 0.45);
    grp.add(timber);

    // Coach bolts + washers securing each timber to the 2 vertical SS channels
    [-halfPitch, halfPitch].forEach((vx) => {
      const b = new THREE.Mesh(boltGeo, mats.chrome);
      b.rotation.x = Math.PI / 2;
      b.position.set(vx, ty, timberZ + EXT_M.timberD / 2 + 2);
      grp.add(b);
    });
  });

  // Lower Cabinet: WET (bolted onto front of lower 2 timbers)
  const wetCab = createYellowCabinetShell(
    'WET ENCLOSURE',
    'ELDON 500×400×210 • PUMPS & WELLS',
    wetY,
    mats
  );
  grp.add(wetCab);

  // Bottom gland bulkhead plate under Wet cabinet
  const glandPlate = new THREE.Mesh(
    new THREE.BoxGeometry(294, 6, 86),
    mats.darkSteel
  );
  glandPlate.position.set(0, wetY - 3, EXT_M.cabRearZ + 106);
  addEdges(glandPlate, 0x1e293b, 0.5);
  grp.add(glandPlate);

  // Upper Cabinet: ELECTRICALS (60 mm gap above Wet, lugs bolt directly to ±182 mm verticals)
  const elecCab = createYellowCabinetShell(
    'ELECTRICALS',
    'ELDON 500×400×210 • CONTROLS & PSU',
    elecY,
    mats
  );
  grp.add(elecCab);

  // Braided Umbilical Cord (Electricals bottom -> Wet top across 60 mm gap)
  let umbilicalLenMm = 0;
  if (extState.showUmbilical) {
    const uX = 75;
    const uZ = EXT_M.cabRearZ + 82;
    const topExitY = elecY;
    const botEntryY = wetY + EXT_M.encH;

    const glandGeo = new THREE.CylinderGeometry(14, 14, 14, 16);
    const gTop = new THREE.Mesh(glandGeo, mats.ldpeBlack);
    gTop.position.set(uX, topExitY - 7, uZ);
    const gBot = new THREE.Mesh(glandGeo, mats.ldpeBlack);
    gBot.position.set(uX, botEntryY + 7, uZ);
    grp.add(gTop, gBot);

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(uX, topExitY - 8, uZ),
      new THREE.Vector3(uX + 8, (topExitY + botEntryY) / 2, uZ + 12),
      new THREE.Vector3(uX, botEntryY + 8, uZ)
    ]);
    umbilicalLenMm = Math.round(curve.getLength());
    const umbGeo = new THREE.TubeGeometry(curve, 24, 11, 14, false);
    const umbMesh = new THREE.Mesh(umbGeo, mats.braidedSleeve);
    addEdges(umbMesh, 0x0f172a, 0.3);
    grp.add(umbMesh);
  }

  setShadowFlags(grp, true, true);
  return {
    crossRailCount: 0,
    crossRailLenMm: 0,
    umbilicalLenMm
  };
}
