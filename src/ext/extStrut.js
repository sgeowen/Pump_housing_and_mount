import * as THREE from 'three';
import { EXT_M, getTimberYs } from './extConstants.js';
import { extState } from './extState.js';
import { addEdges, setShadowFlags } from '../three/geometry.js';

let _brickTex = null;
let _brickBumpTex = null;

function _seededRand(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function getBrickTexture() {
  if (_brickTex) return _brickTex;
  const W = 1024;
  const H = 1024;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');

  // Cream/off-white mortar base (matches calibrated site photos)
  g.fillStyle = '#d9d3c7';
  g.fillRect(0, 0, W, H);

  // 4 bricks wide x 12 courses tall => 960 mm x 1032 mm (230x76 brick + 10 mm mortar)
  const rows = 12;
  const cols = 4;
  const rowH = H / rows;
  const colW = W / cols;
  const mortarX = Math.round(colW * (10 / 240));
  const mortarY = Math.round(rowH * (10 / 86));

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (colW * 0.5);
    for (let col = -1; col <= cols; col++) {
      const bx = col * colW + offset + mortarX / 2;
      const by = r * rowH + mortarY / 2;
      const bw = colW - mortarX;
      const bh = rowH - mortarY;

      const s1 = _seededRand(r * 97 + col * 31 + 3);
      const s2 = _seededRand(r * 53 + col * 79 + 11);

      const rCol = Math.round(188 + s1 * 28);
      const gCol = Math.round(118 + s1 * 25 + (s2 - 0.5) * 10);
      const bCol = Math.round(78 + s1 * 20 + (s2 - 0.5) * 8);
      g.fillStyle = `rgb(${rCol},${gCol},${bCol})`;
      g.fillRect(bx, by, bw, bh);

      g.fillStyle = 'rgba(255,245,230,0.12)';
      g.fillRect(bx, by, bw, 2.5);
      g.fillStyle = 'rgba(70,35,18,0.16)';
      g.fillRect(bx, by + bh - 2.5, bw, 2.5);

      for (let st = 0; st < 4; st++) {
        const sy = by + 8 + _seededRand(r * 13 + col * 19 + st) * (bh - 16);
        g.fillStyle = st % 2 === 0 ? 'rgba(95,48,22,0.08)' : 'rgba(255,236,214,0.08)';
        g.fillRect(bx + 2, sy, bw - 4, 2);
      }

      for (let f = 0; f < 36; f++) {
        const fx = bx + 3 + _seededRand(r * 311 + col * 173 + f * 7) * (bw - 6);
        const fy = by + 3 + _seededRand(r * 193 + col * 241 + f * 13) * (bh - 6);
        const fr = 1 + _seededRand(r * 41 + col * 61 + f) * 2.1;
        const kind = _seededRand(r * 71 + col * 107 + f * 3);
        if (kind < 0.55) {
          g.fillStyle = 'rgba(62,32,16,0.34)';
        } else if (kind < 0.85) {
          g.fillStyle = 'rgba(246,232,212,0.28)';
        } else {
          g.fillStyle = 'rgba(130,68,36,0.24)';
        }
        g.fillRect(fx, fy, fr, fr * 0.9);
      }
    }
  }

  for (let m = 0; m < 600; m++) {
    const mx = _seededRand(m * 17 + 1) * W;
    const my = _seededRand(m * 29 + 5) * H;
    g.fillStyle = 'rgba(120,112,100,0.08)';
    g.fillRect(mx, my, 2, 2);
  }

  _brickTex = new THREE.CanvasTexture(c);
  _brickTex.wrapS = THREE.RepeatWrapping;
  _brickTex.wrapT = THREE.RepeatWrapping;
  _brickTex.anisotropy = 8;
  _brickTex.colorSpace = THREE.SRGBColorSpace;
  return _brickTex;
}

export function getBrickBumpTexture() {
  if (_brickBumpTex) return _brickBumpTex;
  const W = 1024;
  const H = 1024;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');

  g.fillStyle = '#484848';
  g.fillRect(0, 0, W, H);

  const rows = 12;
  const cols = 4;
  const rowH = H / rows;
  const colW = W / cols;
  const mortarX = Math.round(colW * (10 / 240));
  const mortarY = Math.round(rowH * (10 / 86));

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (colW * 0.5);
    for (let col = -1; col <= cols; col++) {
      const bx = col * colW + offset + mortarX / 2;
      const by = r * rowH + mortarY / 2;
      const bw = colW - mortarX;
      const bh = rowH - mortarY;

      const base = Math.round(205 + _seededRand(r * 43 + col * 67) * 30);
      g.fillStyle = `rgb(${base},${base},${base})`;
      g.fillRect(bx, by, bw, bh);

      for (let f = 0; f < 28; f++) {
        const fx = bx + 3 + _seededRand(r * 311 + col * 173 + f * 7) * (bw - 6);
        const fy = by + 3 + _seededRand(r * 193 + col * 241 + f * 13) * (bh - 6);
        g.fillStyle = f % 2 === 0 ? 'rgba(90,90,90,0.45)' : 'rgba(255,255,255,0.22)';
        g.fillRect(fx, fy, 2.2, 2.0);
      }
    }
  }

  _brickBumpTex = new THREE.CanvasTexture(c);
  _brickBumpTex.wrapS = THREE.RepeatWrapping;
  _brickBumpTex.wrapT = THREE.RepeatWrapping;
  _brickBumpTex.anisotropy = 8;
  return _brickBumpTex;
}

function createP1000TShape() {
  const W = EXT_M.strutW / 2;
  const D = EXT_M.strutD / 2;
  const t = EXT_M.strutT;
  const slotHalf = EXT_M.slotW / 2;
  const lip = EXT_M.lipD;

  const s = new THREE.Shape();
  s.moveTo(-slotHalf, D);
  s.lineTo(-W, D);
  s.lineTo(-W, -D);
  s.lineTo(W, -D);
  s.lineTo(W, D);
  s.lineTo(slotHalf, D);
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
  }

  const mesh = new THREE.Mesh(geo, mats.stainless);
  addEdges(mesh, 0x334155, 0.45);
  grp.add(mesh);

  // Rear oblong mounting slots visual detail (50 mm nominal pitch visual cues)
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

function createMasonryAnchor(mats) {
  const grp = new THREE.Group();
  const washer = new THREE.Mesh(new THREE.BoxGeometry(24, 24, 4), mats.stainless);
  washer.position.z = -EXT_M.strutD / 2 + 4.5;
  const nut = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 8.5, 8, 6), mats.chrome);
  nut.rotation.x = Math.PI / 2;
  nut.position.z = -EXT_M.strutD / 2 + 10;
  grp.add(washer, nut);
  return grp;
}

/**
 * Selects 6 masonry anchor elevations per vertical strut seated on the vertical centerline
 * of solid 76 mm Australian face bricks (k * 86 + 43 mm) and staying >= 55 mm clear of every
 * horizontal rail's M10 spring channel nut.
 */
function computeMidBrickAnchorYs(vertBotY, vertLen, timberYs) {
  const pitch = EXT_M.brickCourseH; // 86 mm
  const yMin = vertBotY + 32;
  const yMax = vertBotY + vertLen - 32;
  const candidates = [];
  const kStart = Math.ceil((yMin - pitch / 2) / pitch);
  const kEnd = Math.floor((yMax - pitch / 2) / pitch);
  for (let k = kStart; k <= kEnd; k++) {
    const y = k * pitch + pitch / 2;
    const minRailGap = Math.min(...timberYs.map((ty) => Math.abs(y - ty)));
    if (minRailGap >= 55) candidates.push(y);
  }
  const targets = [35, 293, 465, 895, 1067, 1411].map((dy) => vertBotY + dy);
  const chosen = [];
  targets.forEach((t) => {
    let best = null;
    let bestDist = Infinity;
    candidates.forEach((cy) => {
      if (chosen.includes(cy)) return;
      const d = Math.abs(cy - t);
      if (d < bestDist) {
        bestDist = d;
        best = cy;
      }
    });
    if (best != null) chosen.push(best);
  });
  return chosen.sort((a, b) => a - b);
}

export function buildBrickWallAndVerticals(grp, mats) {
  const wallW = 3400;
  const wallH = 3400;

  // 1. Compact Brick Wall Backdrop (only when Full Wall mode is off)
  if (!extState.showFullWall && extState.brickMode !== 'hidden') {
    const tex = getBrickTexture().clone();
    tex.needsUpdate = true;
    tex.repeat.set(wallW / 960, wallH / 1032);
    const bump = getBrickBumpTexture().clone();
    bump.needsUpdate = true;
    bump.repeat.set(wallW / 960, wallH / 1032);
    const wallGeo = new THREE.BoxGeometry(wallW, wallH, EXT_M.wallThick);
    const brickMat = extState.brickMode === 'wireframe'
      ? new THREE.MeshBasicMaterial({ color: 0x94a3b8, wireframe: true, transparent: true, opacity: 0.35 })
      : new THREE.MeshStandardMaterial({
          map: tex,
          bumpMap: bump,
          bumpScale: 3.5,
          roughness: 0.88,
          metalness: 0.02
        });
    brickMat.userData = { disposeMap: true };

    const wall = new THREE.Mesh(wallGeo, brickMat);
    wall.position.set(-100, wallH / 2, EXT_M.wallFaceZ - EXT_M.wallThick / 2);
    wall.receiveShadow = true;
    grp.add(wall);
  }

  const strutCenterZ = EXT_M.wallFaceZ + EXT_M.strutD / 2; // -25.0 mm (open slot faces +Z)
  let anchorCount = 0;

  // 2. Two Vertical 1,350 mm SS 316 P1000T Channels (2.70 m total) at ±320 mm (640 mm pitch, 219.5 mm clear of window jamb)
  const halfPitch = EXT_M.vertPitchX / 2;
  const vH = EXT_M.vertLen;
  const vCenterY = EXT_M.vertBotY + vH / 2;
  const timberYs = getTimberYs();
  const vAnchorYs = computeMidBrickAnchorYs(EXT_M.vertBotY, vH, timberYs);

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
    totalChannelMm: 2 * EXT_M.vertLen,
    anchorCount,
    anchorYs: vAnchorYs,
    halfPitch,
    strutTopY: EXT_M.vertBotY + vH,
    strutCenterZ
  };
}
