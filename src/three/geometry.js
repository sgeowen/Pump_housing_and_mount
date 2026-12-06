import * as THREE from 'three';
import { M } from '../config/constants.js';
import { state, ctx } from '../state/appState.js';

export function disposeGroup(grp) {
  if (!grp) return;
  while (grp.children.length > 0) {
    const ch = grp.children[0];
    if (ch.children && ch.children.length > 0) disposeGroup(ch);
    if (ch.geometry) ch.geometry.dispose();
    if (ch.material) {
      const list = Array.isArray(ch.material) ? ch.material : [ch.material];
      list.forEach((m) => {
        if (m.map && m.userData && m.userData.disposeMap) m.map.dispose();
        if (!m.userData || !m.userData.shared) m.dispose();
      });
    }
    grp.remove(ch);
  }
}

export function addEdges(mesh, color = 0x475569, opacity = 0.42) {
  const e = new THREE.LineSegments(
    new THREE.EdgesGeometry(mesh.geometry, 28),
    new THREE.LineBasicMaterial({ color, transparent: true, opacity })
  );
  e.userData.isCadEdge = true;
  mesh.add(e);
}

export function setShadowFlags(obj, cast = true, receive = true) {
  obj.traverse((n) => {
    if (n.isMesh) {
      n.castShadow = cast;
      n.receiveShadow = receive;
    }
  });
}

export function createHexGeometry(af, h, holeR = 0) {
  const rV = (af / 2) / Math.cos(Math.PI / 6);
  const s = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const a = Math.PI / 6 + i * Math.PI / 3;
    const x = Math.cos(a) * rV, y = Math.sin(a) * rV;
    if (i === 0) s.moveTo(x, y); else s.lineTo(x, y);
  }
  s.closePath();
  if (holeR > 0) {
    const hole = new THREE.Path();
    hole.absarc(0, 0, holeR, 0, Math.PI * 2, true);
    s.holes.push(hole);
  }
  const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelThickness: 0.25, bevelSize: 0.2, bevelSegments: 1 });
  g.rotateX(-Math.PI / 2);
  return g;
}

export function createHollowDn25PipeGeo(height) {
  const rOut = M.pvcOD / 2;
  const rIn = M.pvcID / 2;
  const pts = [
    new THREE.Vector2(rIn, 0),
    new THREE.Vector2(rOut, 0),
    new THREE.Vector2(rOut, height - 1.2),
    new THREE.Vector2(rOut - 0.8, height),
    new THREE.Vector2(rIn + 0.6, height),
    new THREE.Vector2(rIn, height - 0.8),
    new THREE.Vector2(rIn, 0)
  ];
  return new THREE.LatheGeometry(pts, 32);
}

export function createReducer25to15Geo() {
  const pts = [
    new THREE.Vector2(10.5, 0),
    new THREE.Vector2(20.2, 0),
    new THREE.Vector2(20.2, -13.0),
    new THREE.Vector2(19.2, -14.2),
    new THREE.Vector2(13.6, -21.0),
    new THREE.Vector2(13.6, -29.0),
    new THREE.Vector2(10.5, -29.0),
    new THREE.Vector2(10.5, 0)
  ];
  return new THREE.LatheGeometry(pts, 28);
}

export function createUShapedPvcPlateGeometry() {
  const s = new THREE.Shape();
  const xMin = -12.5, xMax = 32.5, hw = 12.5, cr = 2.5, slotHalf = 3.2, m10R = 5.25;
  s.moveTo(xMin, slotHalf);
  s.lineTo(xMin, hw - cr); s.quadraticCurveTo(xMin, hw, xMin + cr, hw);
  s.lineTo(xMax - cr, hw); s.quadraticCurveTo(xMax, hw, xMax, hw - cr);
  s.lineTo(xMax, -hw + cr); s.quadraticCurveTo(xMax, -hw, xMax - cr, -hw);
  s.lineTo(xMin + cr, -hw); s.quadraticCurveTo(xMin, -hw, xMin, -hw + cr);
  s.lineTo(xMin, -slotHalf);
  const a0 = Math.asin(slotHalf / m10R);
  s.lineTo(-Math.cos(a0) * m10R, -slotHalf);
  s.absarc(0, 0, m10R, -Math.PI + a0, Math.PI - a0, false);
  s.lineTo(xMin, slotHalf);
  s.closePath();

  const m6Hole = new THREE.Path();
  m6Hole.absarc(21.0, 0, 3.25, 0, Math.PI * 2, true);
  s.holes.push(m6Hole);

  const g = new THREE.ExtrudeGeometry(s, { depth: 4.5, bevelEnabled: true, bevelThickness: 0.25, bevelSize: 0.2, bevelSegments: 2 });
  g.rotateX(-Math.PI / 2);
  return g;
}

export function makeBrassKnurledNut() {
  const grp = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(8.0, 8.0, 6.0, 24), ctx.mats.brass);
  body.position.y = 3.0;
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.6, 3.0, 18), ctx.mats.brass);
  collar.position.y = 7.5;
  grp.add(body, collar);
  return grp;
}

export function makeStainlessWingNut() {
  const grp = new THREE.Group();
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.8, 6.0, 16), ctx.mats.stainless);
  hub.position.y = 3.0;
  grp.add(hub);
  [-1, 1].forEach((side) => {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(7.8, 7.6, 2.2), ctx.mats.stainless);
    wing.position.set(side * 6.8, 5.4, 0);
    wing.rotation.z = side * 0.28;
    grp.add(wing);
  });
  return grp;
}

// Shared barb geometries for fast, high-detail stepped barb elbows & joiners
let sharedBarbGeo = null;
export function getSharedBarbGeos() {
  if (sharedBarbGeo) return sharedBarbGeo;
  // Stepped 3-ridge barb profile (LatheGeometry along +Y from y=0..10.5 mm)
  const pts = [
    new THREE.Vector2(1.4, 0),
    new THREE.Vector2(2.6, 0),
    new THREE.Vector2(2.6, 1.5),
    new THREE.Vector2(1.9, 1.8),
    new THREE.Vector2(2.35, 3.8),
    new THREE.Vector2(1.85, 4.1),
    new THREE.Vector2(2.30, 6.4),
    new THREE.Vector2(1.80, 6.7),
    new THREE.Vector2(2.22, 9.0),
    new THREE.Vector2(1.65, 10.4),
    new THREE.Vector2(1.3, 10.4)
  ];
  sharedBarbGeo = {
    stem: new THREE.LatheGeometry(pts, 14),
    elbowBody: new THREE.SphereGeometry(3.4, 12, 10),
    collar: new THREE.CylinderGeometry(3.4, 3.4, 2.4, 14),
    cuff: new THREE.CylinderGeometry(3.1, 3.2, 7.5, 12),
    clamp: new THREE.TorusGeometry(3.35, 0.45, 6, 14),
    bulkheadHex: createHexGeometry(11.0, 4.0, 2.5),
    oRing: new THREE.TorusGeometry(4.5, 0.9, 8, 16)
  };
  sharedBarbGeo.oRing.rotateX(Math.PI / 2);
  return sharedBarbGeo;
}

// High-fidelity 90° Stepped Barbed Elbow + Stretched Silicone Cuffs + Spring Clamps
export function addBarbedElbow90(parent, pos, dirA, dirB, tubeMat, dimmed = false) {
  const g = getSharedBarbGeos();
  const bodyMat = dimmed ? ctx.mats.dimmedTube : ctx.mats.barbAcetal;
  const grp = new THREE.Group();
  grp.position.copy(pos);

  const knee = new THREE.Mesh(g.elbowBody, bodyMat);
  grp.add(knee);

  const upY = new THREE.Vector3(0, 1, 0);
  const zAxis = new THREE.Vector3(0, 0, 1);

  [dirA, dirB].forEach((d) => {
    const n = d.clone().normalize();
    const stem = new THREE.Mesh(g.stem, bodyMat);
    stem.quaternion.setFromUnitVectors(upY, n);
    stem.position.copy(n).multiplyScalar(1.4);
    grp.add(stem);

    // Stretched tube cuff overlapping the stepped barb
    const cuffMat = dimmed ? ctx.mats.dimmedTube : (state.tubingType === 'silicone' ? ctx.mats.siliconeClear : tubeMat);
    const cuff = new THREE.Mesh(g.cuff, cuffMat);
    cuff.quaternion.setFromUnitVectors(upY, n);
    cuff.position.copy(n).multiplyScalar(7.0);
    grp.add(cuff);

    // Stainless pinch/spring band clamp over barb
    if (state.showSprings && !dimmed) {
      const cl = new THREE.Mesh(g.clamp, ctx.mats.springSteel);
      cl.quaternion.setFromUnitVectors(zAxis, n);
      cl.position.copy(n).multiplyScalar(6.5);
      grp.add(cl);
    }
  });

  parent.add(grp);
}

// High-fidelity Straight Inline Double-Barb Joiner + Stop Flange + Clamps
export function addBarbedJoinerStraight(parent, pos, axisDir, tubeMat, dimmed = false) {
  const g = getSharedBarbGeos();
  const bodyMat = dimmed ? ctx.mats.dimmedTube : ctx.mats.barbAcetal;
  const n = axisDir.clone().normalize();
  const upY = new THREE.Vector3(0, 1, 0);
  const zAxis = new THREE.Vector3(0, 0, 1);

  const grp = new THREE.Group();
  grp.position.copy(pos);

  const flange = new THREE.Mesh(g.collar, bodyMat);
  flange.quaternion.setFromUnitVectors(upY, n);
  grp.add(flange);

  [1, -1].forEach((sgn) => {
    const dir = n.clone().multiplyScalar(sgn);
    const stem = new THREE.Mesh(g.stem, bodyMat);
    stem.quaternion.setFromUnitVectors(upY, dir);
    stem.position.copy(dir).multiplyScalar(0.8);
    grp.add(stem);

    const cuff = new THREE.Mesh(g.cuff, dimmed ? ctx.mats.dimmedTube : (state.tubingType === 'silicone' ? ctx.mats.siliconeClear : tubeMat));
    cuff.quaternion.setFromUnitVectors(upY, dir);
    cuff.position.copy(dir).multiplyScalar(6.6);
    grp.add(cuff);

    if (state.showSprings && !dimmed) {
      const cl = new THREE.Mesh(g.clamp, ctx.mats.springSteel);
      cl.quaternion.setFromUnitVectors(zAxis, dir);
      cl.position.copy(dir).multiplyScalar(6.2);
      grp.add(cl);
    }
  });

  parent.add(grp);
}

export function buildFilletedPath(pts, cornerR = 8.0) {
  const clean = [];
  for (let i = 0; i < pts.length; i++) {
    if (clean.length === 0 || clean[clean.length - 1].distanceTo(pts[i]) > 0.6) {
      clean.push(pts[i].clone());
    }
  }
  const path = new THREE.CurvePath();
  if (clean.length < 2) return path;
  if (clean.length === 2) {
    path.add(new THREE.LineCurve3(clean[0], clean[1]));
    return path;
  }
  let prevEnd = clean[0].clone();
  for (let i = 1; i < clean.length - 1; i++) {
    const pPrev = clean[i - 1], pCurr = clean[i], pNext = clean[i + 1];
    const v1 = new THREE.Vector3().subVectors(pCurr, pPrev);
    const v2 = new THREE.Vector3().subVectors(pNext, pCurr);
    const l1 = v1.length(), l2 = v2.length();
    if (l1 < 0.6 || l2 < 0.6) continue;
    const n1 = v1.clone().divideScalar(l1);
    const n2 = v2.clone().divideScalar(l2);
    if (n1.dot(n2) > 0.996 || n1.dot(n2) < -0.996) continue;
    const r = Math.min(cornerR, l1 * 0.42, l2 * 0.42);
    const pIn = pCurr.clone().addScaledVector(n1, -r);
    const pOut = pCurr.clone().addScaledVector(n2, r);
    if (prevEnd.distanceTo(pIn) > 0.3) path.add(new THREE.LineCurve3(prevEnd, pIn));
    path.add(new THREE.QuadraticBezierCurve3(pIn, pCurr, pOut));
    prevEnd = pOut;
  }
  const last = clean[clean.length - 1];
  if (prevEnd.distanceTo(last) > 0.3) path.add(new THREE.LineCurve3(prevEnd, last));
  return path;
}
