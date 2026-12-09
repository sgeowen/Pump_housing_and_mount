import * as THREE from 'three';
import { EXT_M } from './extConstants.js';
import { extState } from './extState.js';
import { addEdges, setShadowFlags } from '../three/geometry.js';

let _brickTex = null;
function getBrickTexture() {
  if (_brickTex) return _brickTex;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d');

  // Mortar base
  g.fillStyle = '#9ca3af';
  g.fillRect(0, 0, 512, 512);

  const rows = 16;
  const cols = 4;
  const rowH = 512 / rows;
  const colW = 512 / cols;
  const mortar = 4;

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (colW * 0.5);
    for (let col = -1; col <= cols; col++) {
      const bx = col * colW + offset + mortar / 2;
      const by = r * rowH + mortar / 2;
      const bw = colW - mortar;
      const bh = rowH - mortar;
      // Subtle brick color variation
      const shade = 138 + ((r * 37 + col * 53) % 34) - 17;
      const red = Math.min(205, shade + 24);
      const grn = Math.max(55, shade - 55);
      const blu = Math.max(45, shade - 72);
      g.fillStyle = `rgb(${red},${grn},${blu})`;
      g.fillRect(bx, by, bw, bh);

      // Subtle speckle
      g.fillStyle = 'rgba(0,0,0,0.08)';
      g.fillRect(bx + 4, by + 4, bw * 0.3, 3);
    }
  }

  _brickTex = new THREE.CanvasTexture(c);
  _brickTex.wrapS = THREE.RepeatWrapping;
  _brickTex.wrapT = THREE.RepeatWrapping;
  _brickTex.repeat.set(3.5, 4.5);
  _brickTex.colorSpace = THREE.SRGBColorSpace;
  return _brickTex;
}

/**
 * Creates a true-profile 41x41 mm P1000T slotted channel Shape centered at (0,0) in X/Y,
 * with open slot facing +Y in 2D shape space (which maps to +Z when rotated/extruded).
 */
function createP1000TShape() {
  const W = EXT_M.strutW / 2;   // 20.5
  const D = EXT_M.strutD / 2;   // 20.5
  const t = EXT_M.strutT;       // 2.5
  const slotHalf = EXT_M.slotW / 2; // 11.0
  const lip = EXT_M.lipD;       // 7.0

  const s = new THREE.Shape();
  // Outer perimeter clockwise starting at top-left lip
  s.moveTo(-slotHalf, D);
  s.lineTo(-W, D);
  s.lineTo(-W, -D);
  s.lineTo(W, -D);
  s.lineTo(W, D);
  s.lineTo(slotHalf, D);
  // Right inward-returned lip
  s.lineTo(slotHalf, D - lip);
  s.lineTo(slotHalf + t, D - lip);
  s.lineTo(slotHalf + t, D - t);
  s.lineTo(W - t, D - t);
  s.lineTo(W - t, -D + t);
  s.lineTo(-W + t, -D + t);
  s.lineTo(-W + t, D - t);
  s.lineTo(-slotHalf - t, D - t);
  s.lineTo(-slotHalf - t, D - lip);
  s.lineTo(-slotHalf, D - lip);
  s.closePath();
  return s;
}

let _p1000Shape = null;

/**
 * Builds a 41x41 mm stainless steel slotted channel along an axis ('x' | 'y' | 'z')
 * centered at (cx, cy, cz) with given length.
 * slotDir: '+z' (default, open slot faces +Z) or '+y' (open slot faces +Y).
 */
export function createSlottedChannel(length, axis, mats, { caps = true, slotDir = '+z' } = {}) {
  if (!_p1000Shape) _p1000Shape = createP1000TShape();
  const grp = new THREE.Group();

  const geo = new THREE.ExtrudeGeometry(_p1000Shape, {
    depth: length,
    bevelEnabled: false,
    curveSegments: 1
  });
  geo.translate(0, 0, -length / 2);

  if (axis === 'x') {
    geo.rotateX(Math.PI / 2);
    geo.rotateZ(Math.PI / 2);
    if (slotDir === '+y') geo.rotateX(-Math.PI / 2);
  } else if (axis === 'y') {
    geo.rotateX(-Math.PI / 2);
    // After rotateX(-PI/2), shape +Y becomes +Z (open slot faces +Z outwards)
  } else if (axis === 'z') {
    // Extrude along Z; shape +Y faces +Y
  }

  const mesh = new THREE.Mesh(geo, mats.stainless);
  addEdges(mesh, 0x334155, 0.45);
  grp.add(mesh);

  // Rear oblong mounting slots visual detail (dark recesses)
  const slotCount = Math.max(2, Math.floor(length / 100));
  const slotGeo = new THREE.BoxGeometry(10, 22, 1.2);
  for (let i = 0; i < slotCount; i++) {
    const offset = -length / 2 + 50 + i * ((length - 100) / Math.max(1, slotCount - 1));
    const sm = new THREE.Mesh(slotGeo, mats.darkSteel);
    if (axis === 'y') {
      sm.position.set(0, offset, -EXT_M.strutD / 2 + 2.2);
    } else if (axis === 'x') {
      sm.rotation.z = Math.PI / 2;
      sm.position.set(offset, 0, -EXT_M.strutD / 2 + 2.2);
    } else {
      sm.rotation.x = Math.PI / 2;
      sm.position.set(0, -EXT_M.strutD / 2 + 2.2, offset);
    }
    grp.add(sm);
  }

  if (caps) {
    const capGeo = new THREE.BoxGeometry(EXT_M.strutW + 1, EXT_M.strutD + 1, 5);
    [-length / 2 - 2.5, length / 2 + 2.5].forEach((pos) => {
      const cap = new THREE.Mesh(capGeo, mats.ldpeBlack);
      if (axis === 'x') {
        cap.rotation.y = Math.PI / 2;
        cap.position.x = pos;
      } else if (axis === 'y') {
        cap.rotation.x = Math.PI / 2;
        cap.position.y = pos;
      } else {
        cap.position.z = pos;
      }
      grp.add(cap);
    });
  }

  setShadowFlags(grp, true, true);
  return grp;
}

/**
 * 90-degree 4-hole gusseted strut bracket (stainless steel)
 */
export function createGussetBracket90(mats) {
  const grp = new THREE.Group();
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.lineTo(90, 0);
  s.lineTo(90, 6);
  s.lineTo(6, 6);
  s.lineTo(6, 90);
  s.lineTo(0, 90);
  s.closePath();

  const armGeo = new THREE.ExtrudeGeometry(s, { depth: 38, bevelEnabled: false });
  armGeo.translate(0, 0, -19);
  const arm = new THREE.Mesh(armGeo, mats.stainless);
  addEdges(arm, 0x334155, 0.45);
  grp.add(arm);

  // Side gusset web
  const webShape = new THREE.Shape();
  webShape.moveTo(6, 6);
  webShape.lineTo(84, 6);
  webShape.lineTo(6, 84);
  webShape.closePath();
  const webGeo = new THREE.ExtrudeGeometry(webShape, { depth: 4, bevelEnabled: false });
  [-19, 15].forEach((zOff) => {
    const w = new THREE.Mesh(webGeo, mats.stainless);
    w.position.z = zOff;
    addEdges(w, 0x334155, 0.35);
    grp.add(w);
  });

  // M10 bolt heads
  const boltGeo = new THREE.CylinderGeometry(8, 8, 6, 6);
  [[32, 9, 0], [68, 9, 0], [9, 32, Math.PI / 2], [9, 68, Math.PI / 2]].forEach(([bx, by, rot]) => {
    const b = new THREE.Mesh(boltGeo, mats.chrome);
    b.position.set(bx, by, 0);
    b.rotation.z = rot;
    grp.add(b);
  });

  setShadowFlags(grp, true, true);
  return grp;
}

/**
 * M10 Masonry sleeve anchor bolt + washer head protruding from strut rear slot
 */
export function createMasonryAnchor(mats) {
  const grp = new THREE.Group();
  const washer = new THREE.Mesh(new THREE.BoxGeometry(24, 24, 4), mats.stainless);
  washer.position.z = -EXT_M.strutD / 2 + 4.5;
  const nut = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 8.5, 8, 6), mats.chrome);
  nut.rotation.x = Math.PI / 2;
  nut.position.z = -EXT_M.strutD / 2 + 10;
  grp.add(washer, nut);
  return grp;
}

export function buildBrickWallAndVerticals(grp, mats) {
  const wallW = 3400;
  const wallH = 2600;

  // 1. Brick Wall Backdrop (Z = -45.5 extending rearward)
  if (extState.brickMode !== 'hidden') {
    const tex = getBrickTexture();
    tex.repeat.set(wallW / 900, wallH / 1200);
    const wallGeo = new THREE.BoxGeometry(wallW, wallH, EXT_M.wallThick);
    const brickMat = extState.brickMode === 'wireframe'
      ? new THREE.MeshBasicMaterial({ color: 0x94a3b8, wireframe: true, transparent: true, opacity: 0.35 })
      : new THREE.MeshStandardMaterial({
          map: tex,
          roughness: 0.88,
          metalness: 0.02
        });

    const wall = new THREE.Mesh(wallGeo, brickMat);
    wall.position.set(-400, wallH / 2, EXT_M.wallFaceZ - EXT_M.wallThick / 2);
    wall.receiveShadow = true;
    grp.add(wall);
  }

  const strutCenterZ = EXT_M.wallFaceZ + EXT_M.strutD / 2; // -25.0 mm (open slot faces +Z outwards)
  let anchorCount = 0;

  // 2. Two Vertical 1,500 mm SS Channels spaced 4 bricks apart (941 mm centers, X = ±470.5 mm)
  const halfPitch = EXT_M.vertPitchX / 2; // 470.5 mm (900 mm clear = 4 bricks)
  const vH = EXT_M.vertLen;               // 1,500 mm (2 x 1.5 m = 3.00 m exact)
  const vCenterY = EXT_M.vertBotY + vH / 2;
  const vAnchorYs = [980, 1240, 1500, 1780, 2060, 2340];

  [-halfPitch, halfPitch].forEach((vx) => {
    const ch = createSlottedChannel(vH, 'y', mats);
    ch.position.set(vx, vCenterY, strutCenterZ);
    grp.add(ch);

    vAnchorYs.forEach((ay) => {
      const anc = createMasonryAnchor(mats);
      anc.position.set(vx, ay, strutCenterZ);
      grp.add(anc);
      anchorCount++;
    });
  });

  return {
    totalChannelMm: 2 * EXT_M.vertLen, // 3,000 mm exact
    anchorCount
  };
}

/**
 * Angled 41x41 mm stainless steel diagonal brace between two 3D points
 */
export function createDiagonalBrace(pA, pB, mats) {
  const dir = new THREE.Vector3().subVectors(pB, pA);
  const len = dir.length();
  const mid = new THREE.Vector3().addVectors(pA, pB).multiplyScalar(0.5);

  const brace = createSlottedChannel(len, 'y', mats, { caps: true });
  brace.position.copy(mid);
  brace.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return { brace, lenMm: Math.round(len) };
}
