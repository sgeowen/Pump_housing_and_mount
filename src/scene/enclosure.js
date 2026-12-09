import * as THREE from 'three';
import { M, getPlateRearZ } from '../config/constants.js';
import { state, ctx } from '../state/appState.js';
import { disposeGroup, addEdges, createHexGeometry } from '../three/geometry.js';

export function buildEnclosure() {
  disposeGroup(ctx.groups.enclosure);
  const w = M.encW, h = M.encH, d = M.encD, t = M.wallT;

  const addWall = (sx, sy, sz, x, y, z) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), ctx.mats.eldonShell);
    m.position.set(x, y, z);
    m.receiveShadow = true;
    addEdges(m, 0xa16207, 0.45);
    ctx.groups.enclosure.add(m);
  };
  addWall(w, h, t, 0, h / 2, t / 2);
  addWall(t, h, d, -w / 2 + t / 2, h / 2, d / 2);
  addWall(t, h, d,  w / 2 - t / 2, h / 2, d / 2);
  addWall(w, t, d, 0, h - t / 2, d / 2);
  addWall(w, t, d, 0, t / 2, d / 2);

  // Formed Rain-Gutter Front Lip around Cabinet Opening
  const lipTop = new THREE.Mesh(new THREE.BoxGeometry(w + 3, 5.0, 8.0), ctx.mats.eldonShell);
  lipTop.position.set(0, h - 2.5, d + 2.0);
  const lipBot = new THREE.Mesh(new THREE.BoxGeometry(w + 3, 5.0, 6.0), ctx.mats.eldonShell);
  lipBot.position.set(0, 2.5, d + 1.0);
  ctx.groups.enclosure.add(lipTop, lipBot);

  // 4x Rear Wall-Mount Keyhole Brackets (exterior corners)
  [-w / 2 + 18, w / 2 - 18].forEach((mx) => {
    [24, h - 24].forEach((my) => {
      const lug = new THREE.Mesh(new THREE.BoxGeometry(20, 20, 4), ctx.mats.darkSteel);
      lug.position.set(mx, my, -2.5);
      ctx.groups.enclosure.add(lug);
    });
  });

  // Left-side Chrome Concealed Pin Hinges
  [95, 405].forEach((hy) => {
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, 26.0, 16), ctx.mats.chrome);
    pin.position.set(-w / 2 - 2.5, hy, d);
    pin.castShadow = true;
    ctx.groups.enclosure.add(pin);
  });

  // Hinged RAL 1021 Yellow Door
  ctx.groups.doorPivot = new THREE.Group();
  ctx.groups.doorPivot.position.set(-w / 2, 0, d);
  const doorMesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, 2.4), ctx.mats.eldonDoor);
  doorMesh.position.set(w / 2, h / 2, 1.2);
  addEdges(doorMesh, 0xca8a04, 0.50);
  ctx.groups.doorPivot.add(doorMesh);

  // Interior stiffening return lips on door
  const dLipL = new THREE.Mesh(new THREE.BoxGeometry(2.0, h - 10, 14.0), ctx.mats.eldonDoor);
  dLipL.position.set(8, h / 2, -6.5);
  const dLipR = dLipL.clone(); dLipR.position.x = w - 8;
  ctx.groups.doorPivot.add(dLipL, dLipR);

  // Exterior ELDON Badge
  const badge = new THREE.Mesh(new THREE.PlaneGeometry(118, 26), ctx.mats.eldonBadge);
  badge.position.set(w - 78, h - 34, 2.6);
  ctx.groups.doorPivot.add(badge);

  // IP66 Foamed Polyurethane Black Gasket + Twin Chrome Quarter-Turn Cam Locks
  const gTop = new THREE.Mesh(new THREE.BoxGeometry(w - 24, 5, 3), ctx.mats.gasketBlack);
  gTop.position.set(w / 2, h - 14, -1.5);
  const gBot = gTop.clone(); gBot.position.y = 14;
  const gL = new THREE.Mesh(new THREE.BoxGeometry(5, h - 24, 3), ctx.mats.gasketBlack);
  gL.position.set(14, h / 2, -1.5);
  const gR = gL.clone(); gR.position.x = w - 14;
  ctx.groups.doorPivot.add(gTop, gBot, gL, gR);

  [140, 360].forEach((ly) => {
    const bezel = new THREE.Mesh(new THREE.CylinderGeometry(10.5, 11.2, 2.2, 20), ctx.mats.darkSteel);
    bezel.rotation.x = Math.PI / 2; bezel.position.set(w - 22, ly, 3.0);
    const lock = new THREE.Mesh(new THREE.CylinderGeometry(8.0, 8.0, 6.5, 20), ctx.mats.chrome);
    lock.rotation.x = Math.PI / 2; lock.position.set(w - 22, ly, 4.4);
    const slot = new THREE.Mesh(new THREE.BoxGeometry(2.4, 9.0, 1.5), ctx.mats.gasketBlack);
    slot.position.set(w - 22, ly, 7.8);
    ctx.groups.doorPivot.add(bezel, lock, slot);
  });

  ctx.groups.doorPivot.rotation.y = -THREE.MathUtils.degToRad(state.doorDeg);
  ctx.groups.enclosure.add(ctx.groups.doorPivot);

  // Galvanized Steel Backplate (350 x 470 x 2 mm, front at Z = 17 mm)
  disposeGroup(ctx.groups.backplate);
  const galv = new THREE.Mesh(new THREE.BoxGeometry(M.galvW, M.galvH, M.galvT), ctx.mats.galvPlate);
  galv.position.set(0, M.encH / 2, M.galvFrontZ - M.galvT / 2);
  galv.castShadow = true; galv.receiveShadow = true;
  addEdges(galv, 0x64748b, 0.45);
  ctx.groups.backplate.add(galv);

  // 4x 15 mm Backplate Mounting Studs + M8 Hex Flange Nuts
  const studGeo = new THREE.CylinderGeometry(4.0, 4.0, 15.0, 12);
  studGeo.rotateX(Math.PI / 2);
  const nutGeo = createHexGeometry(13.0, 5.0, 4.0);
  nutGeo.rotateX(Math.PI / 2);
  [-158, 158].forEach((sx) => {
    [32, 468].forEach((sy) => {
      const st = new THREE.Mesh(studGeo, ctx.mats.darkSteel);
      st.position.set(sx, sy, 8.5);
      const nt = new THREE.Mesh(nutGeo, ctx.mats.chrome);
      nt.position.set(sx, sy, M.galvFrontZ + 0.5);
      ctx.groups.backplate.add(st, nt);
    });
  });
}

export function buildDinRails() {
  disposeGroup(ctx.groups.dinRails);
  const s = new THREE.Shape();
  const t = 1.0;
  s.moveTo(7.5, 17.5); s.lineTo(7.5, 12.0); s.lineTo(t, 12.0); s.lineTo(t, -12.0);
  s.lineTo(7.5, -12.0); s.lineTo(7.5, -17.5); s.lineTo(7.5 - t, -17.5);
  s.lineTo(7.5 - t, -13.0); s.lineTo(0, -13.0); s.lineTo(0, 13.0);
  s.lineTo(7.5 - t, 13.0); s.lineTo(7.5 - t, 17.5); s.closePath();

  const railGeo = new THREE.ExtrudeGeometry(s, { depth: M.railLen, bevelEnabled: false });
  railGeo.rotateY(-Math.PI / 2);
  railGeo.translate(M.railLen / 2, 0, 0);

  const slotGeo = new THREE.BoxGeometry(14.0, 5.2, 1.4);
  const screwGeo = new THREE.CylinderGeometry(4.0, 4.0, 2.2, 12);
  screwGeo.rotateX(Math.PI / 2);

  [state.rail1Y, state.rail2Y, state.rail3Y].forEach((ry) => {
    const rail = new THREE.Mesh(railGeo, ctx.mats.dinSteel);
    rail.position.set(0, ry, M.galvFrontZ);
    rail.castShadow = true; rail.receiveShadow = true;
    addEdges(rail, 0x334155, 0.45);
    ctx.groups.dinRails.add(rail);

    // Perforated mounting slots + pan-head screws
    for (let sx = -165; sx <= 165; sx += 25) {
      const sl = new THREE.Mesh(slotGeo, ctx.mats.gasketBlack);
      sl.position.set(sx, ry, M.galvFrontZ + 0.6);
      ctx.groups.dinRails.add(sl);
    }
    [-150, 0, 150].forEach((sx) => {
      const sc = new THREE.Mesh(screwGeo, ctx.mats.chrome);
      sc.position.set(sx, ry, M.galvFrontZ + 1.8);
      ctx.groups.dinRails.add(sc);
    });
  });
}

export function makeGreenClipAndBracket(xWorld, railY, armLocalY, includeHeel = true) {
  const grp = new THREE.Group();
  const zRear = getPlateRearZ();

  const clip = new THREE.Mesh(new THREE.BoxGeometry(M.greenClipW, M.greenClipH, M.greenClipStandoff), ctx.mats.greenClip);
  clip.position.set(xWorld, railY, M.galvFrontZ + M.greenClipStandoff / 2);
  clip.castShadow = true; clip.receiveShadow = true;
  addEdges(clip, 0x052e16, 0.48);
  grp.add(clip);

  const vLeg = new THREE.Mesh(new THREE.BoxGeometry(M.bracketW, M.bracketLegY, M.bracketT), ctx.mats.stainless);
  vLeg.position.set(xWorld, railY - 12.0, zRear + M.bracketT / 2);
  vLeg.castShadow = true; vLeg.receiveShadow = true;
  grp.add(vLeg);

  const hArm = new THREE.Mesh(new THREE.BoxGeometry(M.bracketW, M.bracketT, M.bracketArmZ), ctx.mats.stainless);
  hArm.position.set(xWorld, armLocalY, zRear + M.bracketArmZ / 2);
  hArm.castShadow = true; hArm.receiveShadow = true;
  grp.add(hArm);

  if (includeHeel) {
    const heel = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.5, 20.0, 12), ctx.mats.threadedSteel);
    heel.rotation.x = Math.PI / 2;
    heel.position.set(xWorld, railY - 38.0, M.galvFrontZ + 10.0);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(4.0, 4.0, 3.0, 14), ctx.mats.gasketBlack);
    cap.rotation.x = Math.PI / 2;
    cap.position.set(xWorld, railY - 38.0, M.galvFrontZ + 1.5);
    grp.add(heel, cap);
  }
  return grp;
}
