import * as THREE from 'three';
import { EXT_M, getElecBottomY, getTimberYs } from './extConstants.js';
import { extState } from './extState.js';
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

  // Main enclosure box shifted to cabRearZ (+44.5 mm)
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

  // Bottom IP67 breather-drain plug (prevents internal condensation buildup)
  const drainPlug = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 10, 12), mats.darkSteel);
  drainPlug.position.set(-encW / 2 + 38, bottomY - 5, cabRearZ + 38);
  addEdges(drainPlug, 0x0f172a, 0.35);
  grp.add(drainPlug);

  // Front identification badge
  const badgeTex = createBadgeTexture(labelTitle, labelSub, '#facc15', '#fef08a');
  const badgeMat = new THREE.MeshBasicMaterial({ map: badgeTex });
  badgeMat.userData = { disposeMap: true };
  const badge = new THREE.Mesh(new THREE.PlaneGeometry(240, 56), badgeMat);
  badge.position.set(0, bottomY + encH - 95, cabRearZ + encD + 0.8);
  grp.add(badge);

  // 4x Rear mounting lugs with EPDM IP66 sealing washers + SS 316 through-bolt heads
  const lugGeo = new THREE.BoxGeometry(lugSize, lugSize, lugT);
  const epdmGeo = new THREE.CylinderGeometry(11, 11, 2, 16);
  const boltGeo = new THREE.CylinderGeometry(7.5, 7.5, 7, 6);
  [-lugX, lugX].forEach((lx) => {
    lugYOffsets.forEach((ly) => {
      const epdm = new THREE.Mesh(epdmGeo, mats.ldpeBlack);
      epdm.rotation.x = Math.PI / 2;
      epdm.position.set(lx, bottomY + ly, EXT_M.timberFrontZ + 1.0);
      grp.add(epdm);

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

/**
 * Compact sloped SS/powder-coated aluminium rain & sun hood above the Dry Electricals enclosure.
 * Width = 432 mm (X = -216..+216 mm) clears the grouped dosing tube bundle rising at X = -246 mm.
 */
function createRainSunHood(elecTopY, mats) {
  const grp = new THREE.Group();
  const hoodW = 432;
  const hoodD = 276;
  const rearZ = EXT_M.timberFrontZ;
  const rearY = elecTopY + 54;
  const slopeRad = 0.16; // ~9.2° downward forward pitch

  // Rear mounting upstand anchored to upper rail / brick standoff strip
  const backFlange = new THREE.Mesh(new THREE.BoxGeometry(hoodW, 44, 4), mats.stainless);
  backFlange.position.set(0, rearY - 12, rearZ + 2);
  addEdges(backFlange, 0x334155, 0.45);
  grp.add(backFlange);

  // Vertical strap tabs tying hood down to Timber 4 (elecTopY - 24)
  [-175, 175].forEach((sx) => {
    const tabH = (rearY - 12) - (elecTopY - 24);
    const tab = new THREE.Mesh(new THREE.BoxGeometry(28, tabH, 4), mats.stainless);
    tab.position.set(sx, elecTopY - 24 + tabH / 2, rearZ + 2);
    addEdges(tab, 0x334155, 0.35);
    grp.add(tab);
  });

  // Sloped canopy roof panel
  const roofPivot = new THREE.Group();
  roofPivot.position.set(0, rearY + 8, rearZ + 4);
  roofPivot.rotation.x = slopeRad;
  const roof = new THREE.Mesh(new THREE.BoxGeometry(hoodW, 4, hoodD), mats.stainless);
  roof.position.set(0, 0, hoodD / 2);
  addEdges(roof, 0x334155, 0.5);
  roofPivot.add(roof);

  // Turned-down front drip lip
  const dripLip = new THREE.Mesh(new THREE.BoxGeometry(hoodW, 18, 4), mats.stainless);
  dripLip.position.set(0, -9, hoodD - 2);
  addEdges(dripLip, 0x334155, 0.45);
  roofPivot.add(dripLip);

  // Side rain-deflecting skirts
  [-hoodW / 2 + 2, hoodW / 2 - 2].forEach((gx) => {
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(4, 24, hoodD - 4), mats.stainless);
    skirt.position.set(gx, -12, hoodD / 2);
    addEdges(skirt, 0x334155, 0.4);
    roofPivot.add(skirt);
  });
  grp.add(roofPivot);

  setShadowFlags(grp, true, true);
  return { grp, topY: rearY + 10 };
}

export function buildCabinetsAndUmbilical(grp, mats) {
  const wetY = EXT_M.wetBottomY;
  const elecY = getElecBottomY();
  const elecTopY = elecY + EXT_M.encH;
  const halfPitch = EXT_M.vertPitchX / 2; // ±320 mm
  const timberZ = EXT_M.vertFrontZ + EXT_M.timberD / 2; // +18.0 mm

  // H3/H4 CCA-free treated structural pine with dark end-grain weather sealer
  const timberMat = new THREE.MeshStandardMaterial({
    color: 0xa9824f,
    roughness: 0.78,
    metalness: 0.04
  });
  const endSealMat = new THREE.MeshStandardMaterial({
    color: 0x5c4326,
    roughness: 0.86,
    metalness: 0.02
  });

  const timberYs = getTimberYs();
  const timberGeo = new THREE.BoxGeometry(EXT_M.timberW, EXT_M.timberH, EXT_M.timberD);
  const endCapGeo = new THREE.BoxGeometry(3, EXT_M.timberH + 0.5, EXT_M.timberD + 0.5);
  const washerGeo = new THREE.CylinderGeometry(16, 16, 3, 20); // Ø32 mm SS 316 mudguard washer
  const boltGeo = new THREE.CylinderGeometry(8.5, 8.5, 10, 6); // M10 SS 316 hex bolt head

  timberYs.forEach((ty) => {
    const timber = new THREE.Mesh(timberGeo, timberMat);
    timber.position.set(0, ty, timberZ);
    addEdges(timber, 0x6b3a10, 0.45);
    grp.add(timber);

    [-EXT_M.timberW / 2, EXT_M.timberW / 2].forEach((ex) => {
      const cap = new THREE.Mesh(endCapGeo, endSealMat);
      cap.position.set(ex, ty, timberZ);
      grp.add(cap);
    });

    // M10 SS 316 hex bolts + Ø32 mm mudguard washers into P1000T spring channel nuts at ±320 mm
    [-halfPitch, halfPitch].forEach((vx) => {
      const w = new THREE.Mesh(washerGeo, mats.stainless);
      w.rotation.x = Math.PI / 2;
      w.position.set(vx, ty, EXT_M.timberFrontZ + 1.5);
      grp.add(w);

      const b = new THREE.Mesh(boltGeo, mats.chrome);
      b.rotation.x = Math.PI / 2;
      b.position.set(vx, ty, EXT_M.timberFrontZ + 6.5);
      grp.add(b);
    });
  });

  // Lower Enclosure: WET (pumps & float wells)
  const wetCab = createYellowCabinetShell(
    'WET ENCLOSURE',
    'ELDON 500×400×210 • PUMPS & WELLS',
    wetY,
    mats
  );
  grp.add(wetCab);

  // Bottom gland bulkhead plate under Wet enclosure
  const glandPlate = new THREE.Mesh(new THREE.BoxGeometry(294, 6, 86), mats.darkSteel);
  glandPlate.position.set(0, wetY - 3, EXT_M.cabRearZ + 106);
  addEdges(glandPlate, 0x1e293b, 0.5);
  grp.add(glandPlate);

  // Upper Enclosure: DRY ELECTRICALS (150 mm vertical separation above Wet)
  const elecCab = createYellowCabinetShell(
    'DRY ELECTRICALS',
    'ELDON 500×400×210 • CONTROLS & PSU',
    elecY,
    mats
  );
  grp.add(elecCab);

  // Sloped rain & sun hood above Dry Electricals enclosure
  const hood = createRainSunHood(elecTopY, mats);
  grp.add(hood.grp);

  // IP68 UV Liquid-Tight Corrugated Nylon Conduit Umbilical (replaces moisture-wicking bare braid)
  let umbilicalLenMm = 0;
  const uX = 75;
  const uZ = EXT_M.cabRearZ + 82;
  const botEntryY = wetY + EXT_M.encH;
  const topExitY = elecY;
  if (extState.showUmbilical) {
    const glandGeo = new THREE.CylinderGeometry(16, 16, 16, 16);
    const nutGeo = new THREE.CylinderGeometry(20, 20, 7, 6);
    [
      { gy: topExitY - 8, ny: topExitY - 3.5 },
      { gy: botEntryY + 8, ny: botEntryY + 3.5 }
    ].forEach(({ gy, ny }) => {
      const gl = new THREE.Mesh(glandGeo, mats.ldpeBlack);
      gl.position.set(uX, gy, uZ);
      addEdges(gl, 0x0f172a, 0.4);
      const ln = new THREE.Mesh(nutGeo, mats.darkSteel);
      ln.position.set(uX, ny, uZ);
      grp.add(gl, ln);
    });

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(uX, topExitY - 12, uZ),
      new THREE.Vector3(uX + 4, (topExitY + botEntryY) / 2, uZ + 6),
      new THREE.Vector3(uX, botEntryY + 12, uZ)
    ]);
    umbilicalLenMm = Math.round(curve.getLength());
    const conduitGeo = new THREE.TubeGeometry(curve, 24, 12.5, 16, false);
    const conduitMesh = new THREE.Mesh(conduitGeo, mats.ldpeBlack);
    grp.add(conduitMesh);

    // Corrugated nylon bellows rings along the 150 mm IP68 span
    const ringGeo = new THREE.TorusGeometry(13.2, 1.5, 6, 16);
    for (let i = 1; i <= 10; i++) {
      const pt = curve.getPoint(i / 11);
      const ring = new THREE.Mesh(ringGeo, mats.darkSteel);
      ring.rotation.x = Math.PI / 2;
      ring.position.copy(pt);
      grp.add(ring);
    }
  }

  setShadowFlags(grp, true, true);
  return {
    wetY,
    elecY,
    elecTopY,
    timberYs,
    hoodTopY: hood.topY,
    umbilicalLenMm,
    anchors: {
      hood: new THREE.Vector3(0, hood.topY - 6, EXT_M.cabRearZ + 140),
      elecCab: new THREE.Vector3(EXT_M.encW / 2, elecY + 320, EXT_M.cabRearZ + 120),
      wetCab: new THREE.Vector3(EXT_M.encW / 2, wetY + 260, EXT_M.cabRearZ + 120),
      umbilical: new THREE.Vector3(uX + 12, (topExitY + botEntryY) / 2, uZ + 6),
      glandPlate: new THREE.Vector3(0, wetY - 3, EXT_M.cabRearZ + 148),
      drainPlug: new THREE.Vector3(-EXT_M.encW / 2 + 38, wetY - 6, EXT_M.cabRearZ + 44),
      timberRail: new THREE.Vector3(390, timberYs[3], EXT_M.timberFrontZ),
      eldonLug: new THREE.Vector3(EXT_M.lugX, elecY + EXT_M.lugYOffsets[1], EXT_M.cabRearZ)
    }
  };
}
