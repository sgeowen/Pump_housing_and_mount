/**
 * Precision Parametric Three.js PBR Geometry Builders for ALL 66 Atlas Nodes (L0..L4)
 * Strict metric datum: 1 Three.js unit = 1 mm.
 * Every group child supports userData.exp = [dx, dy, dz] for live 0-100% exploded views,
 * and userData.anim = 'rotor' | 'float' | 'led' for subtle mechanical animation.
 */

import * as THREE from 'three';

// =========================================================================
// 1. Procedural PBR CanvasTextures & Shared Studio Materials
// =========================================================================
function makeSpangleTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#aeb7c2';
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 420; i++) {
    const x = (Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * 256;
    const y = (Math.sin(i * 78.233) * 19341.231 % 1 + 1) % 1 * 256;
    const r = 6 + (i % 14);
    const v = 148 + ((i * 37) % 72);
    g.fillStyle = `rgb(${v},${v + 4},${v + 9})`;
    g.beginPath();
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2 + (i % 7);
      const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
      if (k === 0) g.moveTo(px, py); else g.lineTo(px, py);
    }
    g.closePath();
    g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 4);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeBrushedTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#808080';
  g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y++) {
    const v = 112 + ((y * 53) % 36);
    g.fillStyle = `rgb(${v},${v},${v})`;
    g.fillRect(0, y, 256, 1);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 2);
  return t;
}

function makeThreadTexture() {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 128;
  const g = c.getContext('2d');
  for (let y = 0; y < 128; y++) {
    const v = Math.round(128 + Math.sin((y / 128) * Math.PI * 24) * 110);
    g.fillStyle = `rgb(${v},${v},${v})`;
    g.fillRect(0, y, 64, 1);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(1, 5);
  return t;
}

function makeKnurlTexture() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#606060';
  g.fillRect(0, 0, 128, 128);
  g.strokeStyle = '#ffffff';
  g.lineWidth = 2;
  for (let i = -128; i < 256; i += 8) {
    g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 128, 128); g.stroke();
    g.beginPath(); g.moveTo(i + 128, 0); g.lineTo(i, 128); g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 1);
  return t;
}

function makeBrickTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = '#d8d2c6';
  g.fillRect(0, 0, 512, 512);
  const rows = 10, cols = 4;
  const rh = 512 / rows, cw = 512 / cols;
  for (let r = 0; r < rows; r++) {
    const ox = (r % 2) * (cw * 0.5);
    for (let col = -1; col <= cols; col++) {
      const s = Math.abs(Math.sin(r * 91 + col * 37));
      g.fillStyle = `rgb(${Math.round(176 + s * 28)},${Math.round(102 + s * 22)},${Math.round(68 + s * 16)})`;
      g.fillRect(col * cw + ox + 3, r * rh + 3, cw - 6, rh - 6);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2.5, 2.8);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createAtlasMaterials() {
  const spangle = makeSpangleTexture();
  const brushed = makeBrushedTexture();
  const thread = makeThreadTexture();
  const knurl = makeKnurlTexture();
  const brick = makeBrickTexture();

  return {
    eldon:       new THREE.MeshPhysicalMaterial({ color: 0xeab308, roughness: 0.32, metalness: 0.14, clearcoat: 0.45, clearcoatRoughness: 0.22 }),
    eldonDoor:   new THREE.MeshPhysicalMaterial({ color: 0xfacc15, roughness: 0.30, metalness: 0.12, clearcoat: 0.48, clearcoatRoughness: 0.20 }),
    galv:        new THREE.MeshStandardMaterial({ map: spangle, roughnessMap: spangle, color: 0xd8e0e8, roughness: 0.32, metalness: 0.85 }),
    alPlate:     new THREE.MeshStandardMaterial({ color: 0xd0d8e2, bumpMap: brushed, bumpScale: 0.08, roughness: 0.26, metalness: 0.88 }),
    ss304:       new THREE.MeshStandardMaterial({ color: 0xc2cbd6, bumpMap: brushed, bumpScale: 0.06, roughness: 0.22, metalness: 0.92 }),
    chrome:      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.10, metalness: 0.96 }),
    threadSteel: new THREE.MeshStandardMaterial({ color: 0xcbd5e1, bumpMap: thread, bumpScale: 0.45, roughness: 0.26, metalness: 0.88 }),
    darkSteel:   new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.40, metalness: 0.78 }),
    brass:       new THREE.MeshStandardMaterial({ color: 0xd99b26, bumpMap: knurl, bumpScale: 0.40, roughness: 0.22, metalness: 0.92 }),
    brassSmooth: new THREE.MeshStandardMaterial({ color: 0xe0a838, roughness: 0.18, metalness: 0.94 }),
    kamoerBlue:  new THREE.MeshPhysicalMaterial({ color: 0x0b5ed7, roughness: 0.22, metalness: 0.06, clearcoat: 0.62 }),
    pa66Black:   new THREE.MeshStandardMaterial({ color: 0x1e242d, roughness: 0.48, metalness: 0.08 }),
    epdm:        new THREE.MeshStandardMaterial({ color: 0x14181f, roughness: 0.88, metalness: 0.02 }),
    nylocBlue:   new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.34, metalness: 0.04 }),
    pvcWhite:    new THREE.MeshPhysicalMaterial({ color: 0xf1f5f9, roughness: 0.30, metalness: 0.02, clearcoat: 0.25, side: THREE.DoubleSide }),
    pvcGrey:     new THREE.MeshPhysicalMaterial({ color: 0x7c8796, roughness: 0.34, metalness: 0.04, clearcoat: 0.18 }),
    pvcWeld:     new THREE.MeshPhysicalMaterial({ color: 0x0284c7, roughness: 0.18, clearcoat: 0.65 }),
    ptfe:        new THREE.MeshStandardMaterial({ color: 0xffffff, bumpMap: thread, bumpScale: 0.18, roughness: 0.62 }),
    uPlate:      new THREE.MeshPhysicalMaterial({ color: 0xede6d3, roughness: 0.38, metalness: 0.02, clearcoat: 0.14 }),
    acetal:      new THREE.MeshPhysicalMaterial({ color: 0xf3f6fa, roughness: 0.26, metalness: 0.03, clearcoat: 0.30 }),
    silicone:    new THREE.MeshPhysicalMaterial({ color: 0xdcf0fa, roughness: 0.18, transparent: true, opacity: 0.66, clearcoat: 0.50 }),
    water:       new THREE.MeshPhysicalMaterial({ color: 0x0ea5e9, emissive: 0x0369a1, emissiveIntensity: 0.16, roughness: 0.08, transparent: true, opacity: 0.72, clearcoat: 1.0 }),
    acrylic:     new THREE.MeshPhysicalMaterial({ color: 0xe6f7ff, roughness: 0.06, transparent: true, opacity: 0.42, clearcoat: 1.0, depthWrite: false }),
    wagoGrey:    new THREE.MeshPhysicalMaterial({ color: 0x64748b, roughness: 0.18, transparent: true, opacity: 0.68, clearcoat: 0.55 }),
    wagoOrange:  new THREE.MeshPhysicalMaterial({ color: 0xf97316, roughness: 0.28, clearcoat: 0.28 }),
    clipSil:     new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.76 }),
    pcbGreen:    new THREE.MeshPhysicalMaterial({ color: 0x157347, roughness: 0.28, metalness: 0.10, clearcoat: 0.45 }),
    termGreen:   new THREE.MeshStandardMaterial({ color: 0x198754, roughness: 0.38 }),
    ledGreen:    new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x16a34a, emissiveIntensity: 1.6 }),
    ledRed:      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 1.5 }),
    wireRed:     new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.42 }),
    wireBlack:   new THREE.MeshStandardMaterial({ color: 0x181d24, roughness: 0.52 }),
    wireYellow:  new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.42 }),
    wireWhite:   new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.42 }),
    wireCyan:    new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.34 }),
    braidPet:    new THREE.MeshStandardMaterial({ color: 0x181e27, bumpMap: knurl, bumpScale: 0.32, roughness: 0.70 }),
    pine:        new THREE.MeshStandardMaterial({ color: 0xd4ae7a, roughness: 0.64, metalness: 0.02 }),
    charcoal:    new THREE.MeshStandardMaterial({ color: 0x2a313b, roughness: 0.44, metalness: 0.34 }),
    hdpe:        new THREE.MeshPhysicalMaterial({ color: 0xeef2f6, roughness: 0.36, transparent: true, opacity: 0.82, clearcoat: 0.22 }),
    heatsink:    new THREE.MeshStandardMaterial({ color: 0x1b212a, bumpMap: brushed, bumpScale: 0.06, roughness: 0.32, metalness: 0.86 }),
    ductGrey:    new THREE.MeshStandardMaterial({ color: 0x8a94a2, roughness: 0.42 }),
    fuseRed:     new THREE.MeshPhysicalMaterial({ color: 0xdc2626, roughness: 0.20, transparent: true, opacity: 0.80 }),
    fuseBlue:    new THREE.MeshPhysicalMaterial({ color: 0x2563eb, roughness: 0.20, transparent: true, opacity: 0.80 }),
    fuseYel:     new THREE.MeshPhysicalMaterial({ color: 0xeab308, roughness: 0.20, transparent: true, opacity: 0.80 }),
    brick:       new THREE.MeshStandardMaterial({ map: brick, roughness: 0.88, metalness: 0.02 }),
    amberAccent: new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.32 }),
    norprene:    new THREE.MeshStandardMaterial({ color: 0xd8a764, roughness: 0.44, metalness: 0.02 }),
    polyPipe:    new THREE.MeshPhysicalMaterial({ color: 0x1b2028, roughness: 0.34, metalness: 0.04, clearcoat: 0.24 }),
    hydroStripe: new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.30 }),
    mdpeBlue:    new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.30 }),
    bundYellow:  new THREE.MeshPhysicalMaterial({ color: 0xf59e0b, roughness: 0.34, metalness: 0.04, clearcoat: 0.24 }),
    optoIvory:   new THREE.MeshStandardMaterial({ color: 0xf3ead6, roughness: 0.38, metalness: 0.02 }),
    tapoWhite:   new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, roughness: 0.18, metalness: 0.02, clearcoat: 0.52 }),
    concrete:    new THREE.MeshStandardMaterial({ color: 0x9ca3af, roughness: 0.90, metalness: 0.02 }),
    unitColors:  [0x06b6d4, 0x10b981, 0xf59e0b, 0xec4899, 0x3b82f6, 0x84cc16, 0xf97316, 0xa855f7, 0x14b8a6, 0xf43f5e]
      .map((c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.26, clearcoat: 0.42 }))
  };
}

// =========================================================================
// 2. Precision Parametric Mesh Helpers
// =========================================================================
function addEdges(mesh, color = 0x334155, opacity = 0.26) {
  const e = new THREE.LineSegments(
    new THREE.EdgesGeometry(mesh.geometry, 26),
    new THREE.LineBasicMaterial({ color, transparent: true, opacity })
  );
  e.userData.isCadEdge = true;
  mesh.add(e);
  return mesh;
}

function mkMesh(geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, edges = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  if (rx || ry || rz) m.rotation.set(rx, ry, rz);
  m.castShadow = !mat.transparent;
  m.receiveShadow = true;
  if (edges) addEdges(m);
  return m;
}

function tagExp(obj, dx, dy, dz) {
  obj.userData.exp = [dx, dy, dz];
  return obj;
}

function hexGeo(af, h) {
  const r = (af / 2) / Math.cos(Math.PI / 6);
  return new THREE.CylinderGeometry(r, r, h, 6);
}

function hollowPipeGeo(od, id, h) {
  const s = new THREE.Shape();
  s.absarc(0, 0, od / 2, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.absarc(0, 0, id / 2, 0, Math.PI * 2, true);
  s.holes.push(hole);
  const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 28 });
  g.rotateX(-Math.PI / 2);
  g.translate(0, -h / 2, 0);
  return g;
}

function flatPlateGeo(w, d, t, holes) {
  const s = new THREE.Shape();
  const hw = w / 2, hd = d / 2, cr = 2.0;
  s.moveTo(-hw + cr, -hd);
  s.lineTo(hw - cr, -hd); s.quadraticCurveTo(hw, -hd, hw, -hd + cr);
  s.lineTo(hw, hd - cr);  s.quadraticCurveTo(hw, hd, hw - cr, hd);
  s.lineTo(-hw + cr, hd); s.quadraticCurveTo(-hw, hd, -hw, hd - cr);
  s.lineTo(-hw, -hd + cr);s.quadraticCurveTo(-hw, -hd, -hw + cr, -hd);
  holes.forEach(([hx, hz, hr]) => {
    const p = new THREE.Path();
    p.absarc(hx, -hz, hr, 0, Math.PI * 2, true);
    s.holes.push(p);
  });
  const g = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: true, bevelThickness: 0.15, bevelSize: 0.12, bevelSegments: 1, curveSegments: 20 });
  g.rotateX(-Math.PI / 2);
  return g;
}

function uPlateGeo() {
  const s = new THREE.Shape();
  const cx = -12.5, cy = -12.5;
  s.moveTo(cx, cy + 9.3); s.lineTo(cx, cy); s.lineTo(cx + 45, cy);
  s.lineTo(cx + 45, cy + 25); s.lineTo(cx, cy + 25); s.lineTo(cx, cy + 15.7);
  s.lineTo(cx + 8.3, cy + 15.7);
  s.absarc(0, 0, 5.25, Math.atan2(3.2, -4.2), Math.atan2(-3.2, -4.2), true);
  s.closePath();
  const m6 = new THREE.Path();
  m6.absarc(21.0, 0, 3.25, 0, Math.PI * 2, true);
  s.holes.push(m6);
  const g = new THREE.ExtrudeGeometry(s, { depth: 4.5, bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.18, bevelSegments: 1, curveSegments: 20 });
  g.rotateX(-Math.PI / 2);
  return g;
}

function octFlangeGeo() {
  const s = new THREE.Shape();
  s.moveTo(-27.2, -3.6); s.lineTo(-10.5, -16.0); s.lineTo(10.5, -16.0); s.lineTo(27.2, -3.6);
  s.lineTo(27.2, 3.6); s.lineTo(10.5, 16.0); s.lineTo(-10.5, 16.0); s.lineTo(-27.2, 3.6);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 3.0, bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.15, bevelSegments: 1 });
  g.rotateX(-Math.PI / 2);
  return g;
}

function ts35Geo(len) {
  const s = new THREE.Shape(), t = 1.0;
  s.moveTo(7.5, 17.5); s.lineTo(7.5, 12); s.lineTo(t, 12); s.lineTo(t, -12);
  s.lineTo(7.5, -12); s.lineTo(7.5, -17.5); s.lineTo(7.5 - t, -17.5);
  s.lineTo(7.5 - t, -13); s.lineTo(0, -13); s.lineTo(0, 13);
  s.lineTo(7.5 - t, 13); s.lineTo(7.5 - t, 17.5); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: len, bevelEnabled: false });
  g.rotateY(-Math.PI / 2); g.translate(len / 2, 0, 0);
  return g;
}

function unistrutGeo(len) {
  const s = new THREE.Shape();
  const w = 20.5, d = 20.5, t = 2.5, lip = 7.0, sw = 11.0;
  s.moveTo(-w, -d); s.lineTo(w, -d); s.lineTo(w, d); s.lineTo(sw, d);
  s.lineTo(sw, d - lip); s.lineTo(sw + t, d - lip); s.lineTo(sw + t, d - t);
  s.lineTo(w - t, d - t); s.lineTo(w - t, -d + t); s.lineTo(-w + t, -d + t);
  s.lineTo(-w + t, d - t); s.lineTo(-sw - t, d - t); s.lineTo(-sw - t, d - lip);
  s.lineTo(-sw, d - lip); s.lineTo(-sw, d); s.lineTo(-w, d); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: len, bevelEnabled: false });
  g.rotateX(-Math.PI / 2);
  g.translate(0, -len / 2, 0);
  return g;
}

function barbStemGeo() {
  const pts = [
    new THREE.Vector2(1.4, 0), new THREE.Vector2(2.5, 0), new THREE.Vector2(2.5, 1.5),
    new THREE.Vector2(1.85, 1.8), new THREE.Vector2(2.4, 3.8), new THREE.Vector2(1.8, 4.1),
    new THREE.Vector2(2.35, 6.2), new THREE.Vector2(1.75, 6.5), new THREE.Vector2(2.25, 8.8),
    new THREE.Vector2(1.6, 10.2), new THREE.Vector2(1.25, 10.2)
  ];
  return new THREE.LatheGeometry(pts, 16);
}

// Shared exact Ferracut hole layouts (centered on plate origin)
const PUMP_HOLES = (() => {
  const arr = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 5; c++) {
      const cx = (c - 2) * 58.0, cz = -75.0 + 22.0 + r * 34.0;
      arr.push([cx, cz, 15.0], [cx - 24.25, cz, 1.75], [cx + 24.25, cz, 1.75]);
    }
  }
  return arr;
})();

const PVC_WELL_COORDS = [
  [-96, -48], [-32, -48], [32, -48], [96, -48],
  [-88, 0],   [-24, 0],   [40, 0],   [104, 0],
  [-40, 48],  [40, 48]
];

const PVC_HOLES = (() => {
  const arr = [];
  PVC_WELL_COORDS.forEach(([wx, wz]) => {
    arr.push([wx, wz, 17.0], [wx + 21.0, wz, 3.25]);
  });
  [[-148, -63], [148, -63], [-148, 63], [148, 63]].forEach(([tx, tz]) => arr.push([tx, tz, 3.25]));
  return arr;
})();

const GLAND_HOLES = (() => {
  const arr = [];
  for (let u = 0; u < 10; u++) {
    const c = u % 5, r = Math.floor(u / 5), z = -16 + r * 28;
    arr.push([-132 + c * 22, z, 4.25], [44 + c * 22, z, 4.25]);
  }
  [-14, 0, 14].forEach((x) => arr.push([x, -32, 6.5]));
  return arr;
})();

// =========================================================================
// 3. Reusable Mechanical Part Factories
// =========================================================================
function makeBracket(mats, x = 0, y = 0, z = 0) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.add(
    mkMesh(new THREE.BoxGeometry(22, 56, 3), mats.ss304, 0, -12, 1.5),
    mkMesh(new THREE.BoxGeometry(22, 3, 76), mats.ss304, 0, -1.5, 38),
    mkMesh(new THREE.BoxGeometry(3, 22, 22), mats.ss304, 0, -12, 12),
    mkMesh(new THREE.BoxGeometry(22, 12, 18), mats.darkSteel, 0, -14, 11),
    mkMesh(hexGeo(9, 4), mats.chrome, 0, -28, 4.5, Math.PI / 2, 0, 0, false),
    mkMesh(hexGeo(8, 3.5), mats.chrome, 0, -4.5, 42, 0, 0, 0, false)
  );
  return g;
}

function makeKamoerMotor(mats, withFlange = true) {
  const g = new THREE.Group();
  g.add(
    mkMesh(new THREE.CylinderGeometry(14.5, 14.5, 44, 28), mats.ss304, 0, 25, 0),
    mkMesh(new THREE.CylinderGeometry(14.7, 14.7, 20, 28, 1, true), mats.pa66Black, 0, 25, 0, 0, 0, 0, false),
    mkMesh(new THREE.CylinderGeometry(4.0, 4.0, 4, 18), mats.brassSmooth, 0, 48.5, 0, 0, 0, 0, false),
    mkMesh(new THREE.BoxGeometry(3.2, 8, 4.8), mats.wireRed, -5.5, 51, 0),
    mkMesh(new THREE.BoxGeometry(3.2, 8, 4.8), mats.wireBlack, 5.5, 51, 0)
  );
  if (withFlange) g.add(mkMesh(octFlangeGeo(), mats.pa66Black, 0, -3.5, 0));
  return g;
}

function makeKamoerHead(mats, openShowcase = false) {
  const g = new THREE.Group();
  const body = openShowcase
    ? mkMesh(hollowPipeGeo(32.2, 26.8, 19), mats.kamoerBlue, 0, -14, 0)
    : mkMesh(new THREE.CylinderGeometry(16, 16, 21, 28), mats.kamoerBlue, 0, -14.2, 0);
  g.add(body);
  if (openShowcase) {
    g.add(mkMesh(new THREE.CylinderGeometry(16.1, 16.1, 2.6, 28), mats.kamoerBlue, 0, -4.2, 0));
    const loop = mkMesh(new THREE.TorusGeometry(11.2, 2.2, 12, 28), mats.silicone, 0, -14.5, 0, Math.PI / 2, 0, 0, false);
    g.add(loop);
    const cov = tagExp(mkMesh(new THREE.CylinderGeometry(15.6, 15.6, 2.0, 28), mats.acrylic, 0, -25.2, 0, 0, 0, 0, false), 0, -22, 0);
    g.add(cov);
  }
  [-16.6, 16.6].forEach((tx) => g.add(mkMesh(new THREE.BoxGeometry(2.6, 14.5, 7.2), mats.kamoerBlue, tx, -14.2, 0)));
  // Animated 3-roller planetary rotor
  const rotor = new THREE.Group();
  rotor.position.y = -15.0;
  rotor.userData.anim = 'rotor';
  rotor.add(mkMesh(new THREE.CylinderGeometry(3.4, 3.4, 11, 16), mats.chrome, 0, 0, 0, 0, 0, 0, false));
  for (let k = 0; k < 3; k++) {
    const a = (k / 3) * Math.PI * 2;
    rotor.add(mkMesh(new THREE.CylinderGeometry(3.6, 3.6, 9.5, 16), mats.acetal, Math.cos(a) * 7.2, 0, Math.sin(a) * 7.2, 0, 0, 0, false));
    rotor.add(mkMesh(new THREE.CylinderGeometry(1.3, 1.3, 11.5, 12), mats.chrome, Math.cos(a) * 7.2, 0, Math.sin(a) * 7.2, 0, 0, 0, false));
  }
  g.add(rotor);
  const bGeo = barbStemGeo();
  [-5.5, 5.5].forEach((sx) => {
    g.add(mkMesh(bGeo, mats.acetal, sx, -24, 0, Math.PI, 0, 0, false));
    g.add(mkMesh(hollowPipeGeo(5.4, 3.2, 7.5), mats.silicone, sx, -29.5, 0, 0, 0, 0, false));
  });
  return g;
}

function makeM3Hardware(mats, x = 0, y = 0, z = 0) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.add(
    tagExp(mkMesh(new THREE.CylinderGeometry(1.5, 1.5, 16, 12), mats.threadSteel, 0, 1.5, 0, 0, 0, 0, false), 0, -14, 0),
    tagExp(mkMesh(new THREE.CylinderGeometry(2.8, 2.8, 2.4, 16), mats.chrome, 0, -6.5, 0, 0, 0, 0, false), 0, -14, 0),
    tagExp(mkMesh(new THREE.CylinderGeometry(3.8, 3.8, 0.8, 16), mats.chrome, 0, 3.5, 0, 0, 0, 0, false), 0, 6, 0),
    tagExp(mkMesh(hexGeo(5.5, 3.0), mats.chrome, 0, 5.4, 0, 0, 0, 0, false), 0, 15, 0),
    tagExp(mkMesh(new THREE.CylinderGeometry(2.4, 2.4, 1.4, 14), mats.nylocBlue, 0, 7.4, 0, 0, 0, 0, false), 0, 15, 0)
  );
  return g;
}

function makeDn25Pipe(mats, h = 105) {
  const g = new THREE.Group();
  g.add(
    mkMesh(hollowPipeGeo(33.5, 27.0, h), mats.pvcWhite, 0, 0, 0),
    mkMesh(new THREE.TorusGeometry(17.2, 1.0, 8, 28), mats.pvcWeld, 0, -h / 2 + 10, 0, Math.PI / 2, 0, 0, false),
    mkMesh(new THREE.TorusGeometry(17.2, 1.0, 8, 28), mats.pvcWeld, 0, -h / 2 + 62, 0, Math.PI / 2, 0, 0, false),
    mkMesh(new THREE.CylinderGeometry(1.8, 1.8, 4.0, 12), mats.epdm, 0, h / 2 - 12, 15.8, Math.PI / 2, 0, 0, false),
    mkMesh(new THREE.CylinderGeometry(12.6, 12.6, 56, 24), mats.water, 0, -h / 2 + 30, 0, 0, 0, 0, false)
  );
  return g;
}

function makeWellFittings(mats) {
  const g = new THREE.Group();
  const red = tagExp(new THREE.Group(), 0, -14, 0);
  red.add(
    mkMesh(new THREE.CylinderGeometry(20.0, 20.0, 12, 24), mats.pvcGrey, 0, 14, 0),
    mkMesh(new THREE.CylinderGeometry(19.2, 13.8, 12, 24), mats.pvcGrey, 0, 2, 0),
    mkMesh(new THREE.CylinderGeometry(13.6, 13.6, 8, 24), mats.pvcGrey, 0, -8, 0)
  );
  const adap = tagExp(new THREE.Group(), 0, -28, 0);
  adap.add(
    mkMesh(hexGeo(26.5, 11), mats.pvcGrey, 0, -17.5, 0),
    mkMesh(new THREE.CylinderGeometry(10.6, 10.6, 3.5, 22), mats.ptfe, 0, -24.5, 0, 0, 0, 0, false)
  );
  const tee = tagExp(new THREE.Group(), 0, -44, 0);
  tee.position.y = -30;
  tee.rotation.y = -THREE.MathUtils.degToRad(32);
  tee.add(
    mkMesh(hexGeo(20.5, 5), mats.acetal, 0, 2.5, 0),
    mkMesh(new THREE.CylinderGeometry(4.2, 4.2, 24, 18), mats.acetal, 0, 0, 0, 0, 0, Math.PI / 2, false)
  );
  const bGeo = barbStemGeo();
  tee.add(
    mkMesh(bGeo, mats.acetal, 12, 0, 0, 0, 0, -Math.PI / 2, false),
    mkMesh(bGeo, mats.acetal, -12, 0, 0, 0, 0, Math.PI / 2, false)
  );
  g.add(red, adap, tee);
  return g;
}

function makeFloatSwitch(mats) {
  const g = new THREE.Group();
  g.add(
    mkMesh(new THREE.CylinderGeometry(4.8, 4.8, 22, 20), mats.uPlate, 0, 26, 0),
    mkMesh(hexGeo(17, 5), mats.uPlate, 0, 30, 0),
    mkMesh(hexGeo(17, 5), mats.uPlate, 0, 18, 0),
    mkMesh(new THREE.CylinderGeometry(2.8, 2.8, 54, 16), mats.uPlate, 0, -6, 0, 0, 0, 0, false)
  );
  const bob = mkMesh(new THREE.CylinderGeometry(11.0, 11.0, 22, 24), mats.pa66Black, 0, -22, 0);
  bob.userData.anim = 'float';
  bob.userData.baseY = -22;
  g.add(bob);
  return g;
}

function makeCalRodStack(mats) {
  const g = new THREE.Group();
  g.add(
    mkMesh(new THREE.CylinderGeometry(3.0, 3.0, 125, 16), mats.threadSteel, 0, 0, 0, 0, 0, 0, false),
    tagExp(mkMesh(new THREE.CylinderGeometry(8.2, 8.2, 6.5, 24), mats.brass, 0, 36, 0), 0, 8, 0),
    tagExp(mkMesh(new THREE.CylinderGeometry(5.6, 5.6, 3.0, 20), mats.brassSmooth, 0, 40.5, 0, 0, 0, 0, false), 0, 8, 0),
    tagExp(mkMesh(new THREE.CylinderGeometry(6.8, 6.8, 1.4, 20), mats.chrome, 0, 47, 0, 0, 0, 0, false), 0, 16, 0)
  );
  const wing = tagExp(new THREE.Group(), 0, 24, 0);
  wing.position.y = 51;
  wing.add(
    mkMesh(new THREE.CylinderGeometry(5.4, 5.4, 6.0, 18), mats.ss304, 0, 0, 0),
    mkMesh(new THREE.BoxGeometry(8.2, 8.2, 2.4), mats.ss304, 7.0, 2.5, 0, 0, 0, -0.28),
    mkMesh(new THREE.BoxGeometry(8.2, 8.2, 2.4), mats.ss304, -7.0, 2.5, 0, 0, 0, 0.28)
  );
  g.add(wing);
  return g;
}

function makeEptSensor(mats, colorMat) {
  const g = new THREE.Group();
  g.add(
    mkMesh(new THREE.CylinderGeometry(5.2, 5.2, 16.5, 20), mats.pa66Black, 0, 0, 0),
    mkMesh(new THREE.BoxGeometry(9.5, 16.5, 7.5), mats.acrylic, 4.6, 0, 2.0),
    mkMesh(new THREE.BoxGeometry(6.5, 12.2, 1.3), mats.pcbGreen, 4.6, 0, 1.6, 0, 0, 0, false),
    mkMesh(new THREE.BoxGeometry(4.5, 6.8, 4.2), mats.acetal, -7.0, 0, 0),
    mkMesh(new THREE.CylinderGeometry(3.6, 3.6, 2.6, 16), colorMat || mats.wireCyan, 0, 9.2, 0, 0, 0, 0, false)
  );
  const led = mkMesh(new THREE.SphereGeometry(1.5, 10, 10), mats.ledGreen.clone(), 8.8, 3.2, 4.2, 0, 0, 0, false);
  led.userData.anim = 'led';
  g.add(led);
  const bGeo = barbStemGeo();
  g.add(
    mkMesh(bGeo, mats.darkSteel, 0, 8.0, 0, 0, 0, 0, false),
    mkMesh(bGeo, mats.darkSteel, 0, -8.0, 0, Math.PI, 0, 0, false)
  );
  return g;
}

function makeWagoClip(mats, x = 0, y = 0, z = 0) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.add(
    mkMesh(new THREE.BoxGeometry(5.6, 26, 9.5), mats.wagoGrey, 0, 0, 0),
    mkMesh(new THREE.BoxGeometry(4.4, 9.0, 2.4), mats.wagoOrange, 0, 7.2, 5.5, -0.22, 0, 0),
    mkMesh(new THREE.BoxGeometry(4.4, 9.0, 2.4), mats.wagoOrange, 0, -7.2, 5.5, 0.22, 0, 0),
    mkMesh(new THREE.BoxGeometry(1.8, 18, 2.8), mats.brassSmooth, 0, 0, -1, 0, 0, 0, false)
  );
  return g;
}

function makeEldonShell(mats) {
  const g = new THREE.Group();
  const w = 400, h = 500, d = 210, t = 2.0;
  g.add(
    mkMesh(new THREE.BoxGeometry(w, h, t), mats.eldon, 0, h / 2, t / 2),
    mkMesh(new THREE.BoxGeometry(t, h, d), mats.eldon, -w / 2 + t / 2, h / 2, d / 2),
    mkMesh(new THREE.BoxGeometry(t, h, d), mats.eldon,  w / 2 - t / 2, h / 2, d / 2),
    mkMesh(new THREE.BoxGeometry(w, t, d), mats.eldon, 0, h - t / 2, d / 2),
    mkMesh(new THREE.BoxGeometry(w, t, d), mats.eldon, 0, t / 2, d / 2),
    mkMesh(new THREE.BoxGeometry(w + 4, 6, 9), mats.eldon, 0, h - 3, d + 2),
    mkMesh(new THREE.BoxGeometry(w + 4, 6, 7), mats.eldon, 0, 3, d + 1)
  );
  [-182, 182].forEach((mx) => [24, 476].forEach((my) => {
    g.add(mkMesh(new THREE.BoxGeometry(22, 22, 4.5), mats.darkSteel, mx, my, -2.5));
  }));
  [95, 405].forEach((hy) => g.add(mkMesh(new THREE.CylinderGeometry(4.5, 4.5, 26, 16), mats.chrome, -w / 2 - 2.5, hy, d, 0, 0, 0, false)));
  return g;
}

function makeEldonDoor(mats, openDeg = 105) {
  const pivot = new THREE.Group();
  pivot.position.set(-200, 0, 210);
  const w = 400, h = 500;
  pivot.add(
    mkMesh(new THREE.BoxGeometry(w, h, 2.8), mats.eldonDoor, w / 2, h / 2, 1.4),
    mkMesh(new THREE.BoxGeometry(w - 24, 6, 4), mats.epdm, w / 2, h - 14, -2),
    mkMesh(new THREE.BoxGeometry(w - 24, 6, 4), mats.epdm, w / 2, 14, -2),
    mkMesh(new THREE.BoxGeometry(6, h - 24, 4), mats.epdm, 14, h / 2, -2),
    mkMesh(new THREE.BoxGeometry(6, h - 24, 4), mats.epdm, w - 14, h / 2, -2)
  );
  [140, 360].forEach((ly) => {
    pivot.add(
      mkMesh(new THREE.CylinderGeometry(11, 11.5, 2.5, 20), mats.pa66Black, w - 22, ly, 3.2, Math.PI / 2, 0, 0, false),
      mkMesh(new THREE.CylinderGeometry(8.2, 8.2, 6.5, 20), mats.chrome, w - 22, ly, 5.2, Math.PI / 2, 0, 0, false)
    );
  });
  pivot.rotation.y = -THREE.MathUtils.degToRad(openDeg);
  return pivot;
}

function makeGalvBackplate(mats) {
  const g = new THREE.Group();
  g.add(mkMesh(new THREE.BoxGeometry(350, 470, 2.2), mats.galv, 0, 250, 16));
  [-158, 158].forEach((sx) => [32, 468].forEach((sy) => {
    g.add(
      mkMesh(new THREE.CylinderGeometry(4, 4, 15, 14), mats.darkSteel, sx, sy, 8.5, Math.PI / 2, 0, 0, false),
      mkMesh(hexGeo(13, 5.5), mats.chrome, sx, sy, 18.5, Math.PI / 2, 0, 0, false)
    );
  }));
  return g;
}

function makePcb1(mats) {
  const g = new THREE.Group();
  g.add(mkMesh(new THREE.BoxGeometry(156, 115, 2.0), mats.pcbGreen, 0, 0, 0));
  [-70, 70].forEach((sx) => [-50, 50].forEach((sy) => g.add(mkMesh(hexGeo(5.5, 12), mats.brassSmooth, sx, sy, -7, Math.PI / 2, 0, 0, false))));
  g.add(mkMesh(new THREE.BoxGeometry(2.5, 92, 2.5), mats.epdm, -16, 0, 0, 0, 0, 0, false));
  g.add(mkMesh(new THREE.BoxGeometry(26, 26, 13), mats.pa66Black, -44, 10, 7.5));
  const hs = tagExp(new THREE.Group(), 0, 0, 18);
  hs.add(mkMesh(new THREE.BoxGeometry(54, 42, 4), mats.heatsink, 30, 18, 3));
  for (let i = 0; i < 8; i++) hs.add(mkMesh(new THREE.BoxGeometry(2.2, 42, 20), mats.heatsink, 7 + i * 6.5, 18, 14, 0, 0, 0, false));
  g.add(hs);
  [mats.fuseRed, mats.fuseBlue, mats.fuseYel, mats.fuseRed].forEach((fm, i) => {
    g.add(mkMesh(new THREE.BoxGeometry(6.5, 19, 14), fm, -58 + i * 11, -34, 8));
  });
  [-66, 66].forEach((tx) => g.add(mkMesh(new THREE.BoxGeometry(10, 42, 12), mats.termGreen, tx, -10, 7)));
  return g;
}

function makeRelayBoard10Db(mats) {
  const g = new THREE.Group();
  g.add(mkMesh(new THREE.BoxGeometry(80, 116, 1.8), mats.pcbGreen, 0, 0, 0));
  [-34, 34].forEach((sx) => [-52, 52].forEach((sy) => g.add(mkMesh(hexGeo(5.5, 12), mats.brassSmooth, sx, sy, -7, Math.PI / 2, 0, 0, false))));
  // Unbroken galvanic isolation moat + 8x hand-soldered ivory DIP-4 PC817 optocouplers
  g.add(mkMesh(new THREE.BoxGeometry(2.2, 106, 2.2), mats.epdm, -14, 0, 0, 0, 0, 0, false));
  for (let i = 0; i < 8; i++) {
    const ry = -44 + i * 12.6;
    g.add(
      mkMesh(new THREE.BoxGeometry(7.0, 5.2, 3.8), mats.optoIvory, -14, ry, 2.8),
      tagExp(mkMesh(new THREE.BoxGeometry(15.5, 10.5, 11.5), mats.pa66Black, 14, ry, 6.8), 0, 0, 14),
      mkMesh(new THREE.BoxGeometry(8.2, 10.2, 10.5), mats.termGreen, 32, ry, 6.2)
    );
    const led = mkMesh(new THREE.CylinderGeometry(2.3, 2.3, 6.5, 14), (i % 2 === 0 ? mats.ledRed : mats.ledGreen).clone(), 1, ry, 4.5, Math.PI / 2, 0, 0, false);
    led.userData.anim = 'led';
    g.add(led);
  }
  return g;
}

function makePcb3(mats) {
  const g = new THREE.Group();
  g.add(mkMesh(new THREE.BoxGeometry(156, 115, 2.0), mats.pcbGreen, 0, 0, 0));
  [-70, 70].forEach((sx) => [-50, 50].forEach((sy) => g.add(mkMesh(hexGeo(5.5, 12), mats.brassSmooth, sx, sy, -7, Math.PI / 2, 0, 0, false))));
  [-16, 20].forEach((my) => {
    g.add(
      mkMesh(new THREE.BoxGeometry(36, 10, 3), mats.darkSteel, -8, my, 2.5),
      tagExp(mkMesh(new THREE.BoxGeometry(34, 8, 4.2), mats.pa66Black, -8, my, 6), 0, 0, 14)
    );
  });
  g.add(
    mkMesh(new THREE.BoxGeometry(126, 9.5, 11), mats.termGreen, 0, 50, 6.5),
    mkMesh(new THREE.BoxGeometry(126, 9.5, 11), mats.termGreen, 0, -50, 6.5),
    mkMesh(new THREE.BoxGeometry(11, 30, 10), mats.acetal, -68, 4, 6)
  );
  return g;
}

function makeEspPod(mats) {
  const g = new THREE.Group();
  g.add(
    mkMesh(hollowPipeGeo(60, 53, 155), mats.pvcWhite, 0, 0, 0),
    mkMesh(new THREE.CylinderGeometry(32, 32, 18, 28), mats.pvcWhite, 0, -80, 0),
    tagExp(mkMesh(new THREE.CylinderGeometry(33.5, 33.5, 24, 28), mats.pvcWhite, 0, 88, 0), 0, 42, 0),
    tagExp(mkMesh(new THREE.BoxGeometry(28, 54, 2.2), mats.pa66Black, 0, 44, 0), 0, 26, 0),
    tagExp(mkMesh(new THREE.BoxGeometry(18, 20, 3.4), mats.chrome, 0, 56, 2), 0, 26, 0),
    mkMesh(hexGeo(18, 16), mats.pvcGrey, 36, -30, 0, 0, 0, Math.PI / 2)
  );
  return g;
}

function makeTapoP110Box(mats) {
  const g = new THREE.Group();
  // IP55 outdoor polycarbonate enclosure + Tapo P110 smart plug inside
  g.add(
    mkMesh(new THREE.BoxGeometry(88, 112, 58), mats.ductGrey, 0, 0, 0),
    mkMesh(new THREE.BoxGeometry(80, 104, 12), mats.acrylic, 0, 0, 32),
    tagExp(mkMesh(new THREE.BoxGeometry(52, 72, 34), mats.tapoWhite, 0, 2, 6), 0, 0, 26),
    mkMesh(new THREE.CylinderGeometry(5, 5, 3, 16), mats.ledGreen.clone(), 0, -18, 24, Math.PI / 2, 0, 0, false),
    mkMesh(hexGeo(18, 14), mats.pa66Black, -18, -62, 0),
    mkMesh(hexGeo(18, 14), mats.pa66Black,  18, -62, 0)
  );
  return g;
}

function makeBundTray(mats, w = 808, d = 556, h = 62) {
  const b = new THREE.Group();
  const t = 5;
  b.add(
    mkMesh(new THREE.BoxGeometry(w, t, d), mats.bundYellow, 0, t / 2, 0),
    mkMesh(new THREE.BoxGeometry(w, h, t), mats.bundYellow, 0, h / 2, -d / 2 + t / 2),
    mkMesh(new THREE.BoxGeometry(w, h, t), mats.bundYellow, 0, h / 2,  d / 2 - t / 2),
    mkMesh(new THREE.BoxGeometry(t, h, d - t * 2), mats.bundYellow, -w / 2 + t / 2, h / 2, 0),
    mkMesh(new THREE.BoxGeometry(t, h, d - t * 2), mats.bundYellow,  w / 2 - t / 2, h / 2, 0)
  );
  return b;
}

function makeGrillskar(mats, withVessels = false) {
  const g = new THREE.Group();
  const w = 860, h = 920, d = 610;
  [-w / 2 + 20, w / 2 - 20].forEach((lx) => [-d / 2 + 20, d / 2 - 20].forEach((lz) => {
    g.add(mkMesh(new THREE.BoxGeometry(30, h - 30, 30), mats.charcoal, lx, (h - 30) / 2, lz));
  }));
  g.add(
    mkMesh(new THREE.BoxGeometry(w - 10, h - 110, 14), mats.charcoal, 0, h / 2 + 35, -d / 2 + 12),
    mkMesh(new THREE.BoxGeometry(14, h - 110, d - 10), mats.charcoal, -w / 2 + 12, h / 2 + 35, 0),
    mkMesh(new THREE.BoxGeometry(14, h - 110, d - 10), mats.charcoal,  w / 2 - 12, h / 2 + 35, 0),
    mkMesh(new THREE.BoxGeometry(w - 24, 16, d - 24), mats.charcoal, 0, 110, 0),
    mkMesh(new THREE.BoxGeometry(w - 24, 16, d - 24), mats.charcoal, 0, 505, 0)
  );
  // Brushed stainless worktop + upturned SS304 tubing collar blocking washdown drips
  const topGrp = tagExp(new THREE.Group(), 0, 75, 0);
  topGrp.add(
    mkMesh(new THREE.BoxGeometry(w + 14, 34, d + 14), mats.ss304, 0, h - 17, 0),
    mkMesh(new THREE.BoxGeometry(180, 26, 56), mats.ss304, -140, h + 13, -d / 2 + 62),
    mkMesh(new THREE.BoxGeometry(164, 12, 40), mats.epdm, -140, h + 24, -d / 2 + 62)
  );
  g.add(topGrp);

  // Twin 62 mm chemical-grade yellow HDPE spill bund trays (28 L gross ea.)
  const bundLow = tagExp(makeBundTray(mats, 804, 548, 62), 0, 0, 65);
  bundLow.position.set(0, 118, 4);
  const bundMid = tagExp(makeBundTray(mats, 804, 548, 62), 0, 12, 65);
  bundMid.position.set(0, 513, 4);
  g.add(bundLow, bundMid);

  const dL = tagExp(mkMesh(new THREE.BoxGeometry(w / 2 - 16, h - 140, 14), mats.charcoal, -w / 2 - 25, h / 2 + 35, d / 2 + 165, 0, -1.15, 0), -60, 0, 40);
  const dR = tagExp(mkMesh(new THREE.BoxGeometry(w / 2 - 16, h - 140, 14), mats.charcoal,  w / 2 + 25, h / 2 + 35, d / 2 + 165, 0,  1.15, 0),  60, 0, 40);
  g.add(dL, dR);
  if (withVessels) {
    const vGrp = tagExp(new THREE.Group(), 0, 0, 140);
    [[-220, 124, -110], [80, 124, -110], [-220, 124, 160], [80, 124, 160], [-220, 519, 10]].forEach(([vx, vy, vz], i) => {
      vGrp.add(
        mkMesh(new THREE.CylinderGeometry(142, 126, 355, 24), mats.hdpe, vx, vy + 178, vz),
        mkMesh(new THREE.CylinderGeometry(148, 148, 14, 24), mats.pvcWhite, vx, vy + 360, vz),
        mkMesh(new THREE.CylinderGeometry(120, 112, 230, 20), mats.unitColors[i], vx, vy + 120, vz, 0, 0, 0, false),
        // Zero-height 90-deg side-shoulder dry-break QD
        mkMesh(new THREE.CylinderGeometry(10, 10, 24, 14), mats.acetal, vx + 144, vy + 324, vz, 0, 0, Math.PI / 2, false)
      );
    });
    for (let k = 0; k < 5; k++) {
      const isPh = k >= 3; // U9 & U10 strong pH vessels w/ amber Norprene + PP/PVDF QDs
      const qdMat = isPh ? mats.norprene : mats.acetal;
      if (k < 3) {
        const vx = 285, vz = -170 + k * 170;
        vGrp.add(
          mkMesh(new THREE.CylinderGeometry(72, 72, 285, 20), mats.hdpe, vx, 124 + 142, vz),
          mkMesh(new THREE.CylinderGeometry(24, 24, 18, 16), mats.unitColors[5 + k], vx, 124 + 294, vz, 0, 0, 0, false),
          mkMesh(new THREE.CylinderGeometry(8, 8, 20, 12), qdMat, vx, 124 + 310, vz, 0, 0, 0, false)
        );
      } else {
        const vx = 70 + (k - 3) * 180;
        vGrp.add(
          mkMesh(new THREE.CylinderGeometry(72, 72, 285, 20), mats.hdpe, vx, 519 + 142, 10),
          mkMesh(new THREE.CylinderGeometry(24, 24, 18, 16), mats.unitColors[5 + k], vx, 519 + 294, 10, 0, 0, 0, false),
          mkMesh(new THREE.CylinderGeometry(9, 9, 24, 12), qdMat, vx, 519 + 312, 10, 0, 0, 0, false)
        );
      }
    }
    g.add(vGrp);
  }
  return g;
}

function makeMixingColumn(mats, includeConduitAndAirGap = true) {
  const g = new THREE.Group();
  const h = 920;
  const colTop = h + 120; // 1040 local
  g.add(
    mkMesh(hollowPipeGeo(150, 138, h), mats.pvcWhite, 0, h / 2 + 120, 0),
    mkMesh(new THREE.CylinderGeometry(64, 64, 610, 24), mats.water, 0, 440, 0, 0, 0, 0, false),
    tagExp(mkMesh(hollowPipeGeo(155, 151, 680), mats.pa66Black, 0, h / 2 + 120, 0), 0, 0, 35),
    mkMesh(new THREE.BoxGeometry(22, 560, 8), mats.acrylic, 0, h / 2 + 120, 76, 0, 0, 0, false),
    // Top cap
    mkMesh(new THREE.CylinderGeometry(79, 79, 24, 28), mats.pvcGrey, 0, colTop + 8, 0)
  );
  [260, 820].forEach((cy) => {
    g.add(
      mkMesh(hollowPipeGeo(162, 154, 28), mats.ss304, 0, cy, 0),
      mkMesh(new THREE.BoxGeometry(44, 48, 10), mats.ss304, 0, cy, -106),
      mkMesh(new THREE.BoxGeometry(28, 16, 30), mats.ss304, 0, cy, -90)
    );
  });
  const thrust = tagExp(new THREE.Group(), 0, -45, 0);
  thrust.add(
    mkMesh(new THREE.BoxGeometry(110, 72, 8), mats.ss304, 0, 86, -106),
    mkMesh(new THREE.TorusGeometry(78, 6.5, 10, 28), mats.ss304, 0, 118, 0, Math.PI / 2, 0, 0, false),
    mkMesh(new THREE.BoxGeometry(14, 14, 110), mats.ss304, -46, 112, -50),
    mkMesh(new THREE.BoxGeometry(14, 14, 110), mats.ss304,  46, 112, -50)
  );
  g.add(thrust);
  // Bottom concentric reducer + 24V NC motorized ball valve + 25x15 reducing coupler
  g.add(
    mkMesh(new THREE.CylinderGeometry(74, 44, 58, 24), mats.pvcGrey, 0, 84, 0),
    mkMesh(new THREE.CylinderGeometry(22, 22, 54, 20), mats.pvcGrey, 0, 34, 0),
    mkMesh(new THREE.BoxGeometry(66, 52, 52), mats.pa66Black, 54, 34, 0),
    mkMesh(new THREE.CylinderGeometry(18, 12, 34, 18), mats.pvcGrey, 0, -10, 0) // 25x15 reducer
  );
  [220, 560, 860].forEach((sy) => {
    g.add(mkMesh(new THREE.CylinderGeometry(16, 16, 12, 20), mats.pa66Black, 64, sy, 48, Math.PI / 2, 0, -0.6));
    const led = mkMesh(new THREE.SphereGeometry(3.2, 8, 8), mats.ledGreen.clone(), 70, sy, 54, 0, 0, 0, false);
    led.userData.anim = 'led';
    g.add(led);
  });

  if (includeConduitAndAirGap) {
    // 1. AS/NZS 3500.1 Elevated >= 60 mm Open Physical Air-Gap Tundish Break (>2,150 mm tank)
    const airGap = tagExp(new THREE.Group(), 0, 65, 0);
    const tundishRimY = colTop + 140;
    const spoutTipY = tundishRimY + 62; // >= 60 mm visible air gap!
    // Upstream brass Dual Check + PRV + 24V NC Auto-Return Control Valve (right of column)
    airGap.add(
      mkMesh(new THREE.CylinderGeometry(12, 12, 52, 16), mats.brassSmooth, 148, colTop + 16, -42, 0, 0, Math.PI / 2),
      mkMesh(new THREE.BoxGeometry(44, 42, 42), mats.pa66Black, 102, colTop + 32, -42), // 24V NC actuator
      mkMesh(new THREE.CylinderGeometry(10, 10, 210, 16), mats.brassSmooth, 102, colTop + 130, -42),
      // Gooseneck into downward spout above tundish
      mkMesh(new THREE.CylinderGeometry(10, 10, 62, 16), mats.brassSmooth, 72, spoutTipY + 32, -42, 0, 0, Math.PI / 2),
      mkMesh(new THREE.CylinderGeometry(10, 10, 34, 16), mats.brassSmooth, 46, spoutTipY + 17, -42),
      // Translucent cyan water-drop jet indicator showing open 62 mm physical air gap!
      mkMesh(new THREE.CylinderGeometry(4.5, 4.5, 58, 12), mats.water, 46, tundishRimY + 31, -42, 0, 0, 0, false),
      // Open brushed stainless Ø86 mm -> 25 mm wall-mounted tundish funnel
      mkMesh(new THREE.CylinderGeometry(43, 15, 72, 28, 1, true), mats.ss304, 46, tundishRimY - 36, -42),
      mkMesh(new THREE.TorusGeometry(43, 3.2, 10, 28), mats.ss304, 46, tundishRimY, -42, Math.PI / 2, 0, 0, false),
      // Wall bracket supporting tundish
      mkMesh(new THREE.BoxGeometry(16, 16, 66), mats.ss304, 46, tundishRimY - 46, -76),
      mkMesh(new THREE.BoxGeometry(58, 36, 6), mats.ss304, 46, tundishRimY - 46, -106)
    );
    // Downhill 25 mm metric poly gravity feed into mixing column top cap (black + blue stripe)
    const gravCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(46, tundishRimY - 72, -42),
      new THREE.Vector3(46, colTop + 48, -28),
      new THREE.Vector3(14, colTop + 26, -8),
      new THREE.Vector3(0, colTop + 14, 0)
    ]);
    airGap.add(
      mkMesh(new THREE.TubeGeometry(gravCurve, 22, 12.5, 14, false), mats.polyPipe, 0, 0, 0, 0, 0, 0, false),
      mkMesh(new THREE.CylinderGeometry(16, 16, 18, 16), mats.mdpeBlue, 46, tundishRimY - 78, -42, 0, 0, 0, false),
      mkMesh(new THREE.CylinderGeometry(16, 16, 18, 16), mats.mdpeBlue, 0, colTop + 22, 0, 0, 0, 0, false)
    );
    g.add(airGap);

    // 2. Shared Ø90 Concrete Floor Conduit Stub (15 mm hydro gravity + 25 mm 800 L tactical riser)
    const cond = tagExp(new THREE.Group(), 0, -55, 0);
    // 15 mm metric poly gravity discharge dropping from bottom 25x15 reducer into conduit
    const disCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -25, 0),
      new THREE.Vector3(0, -85, -18),
      new THREE.Vector3(-18, -145, -28),
      new THREE.Vector3(-18, -240, -28)
    ]);
    cond.add(
      mkMesh(new THREE.TubeGeometry(disCurve, 20, 7.5, 12, false), mats.polyPipe, 0, 0, 0, 0, 0, 0, false),
      mkMesh(new THREE.CylinderGeometry(10.5, 10.5, 18, 14), mats.hydroStripe, -18, -190, -28, 0, 0, 0, false),
      // Parallel 25 mm rainwater riser (10,000 L -> 800 L tactical tank) sharing the same Ø90 conduit
      mkMesh(new THREE.CylinderGeometry(12.5, 12.5, 110, 16), mats.polyPipe, 18, -195, -28),
      mkMesh(new THREE.CylinderGeometry(16.5, 16.5, 18, 16), mats.mdpeBlue, 18, -165, -28, 0, 0, 0, false),
      // Ø90 PVC conduit stub rising through concrete floor pad cutaway
      mkMesh(hollowPipeGeo(90, 82, 54), mats.pvcGrey, 0, -238, -28),
      mkMesh(new THREE.CylinderGeometry(96, 96, 26, 24), mats.concrete, 0, -262, -28)
    );
    g.add(cond);
  }

  return g;
}

// =========================================================================
// 4. Composite Sub-Assembly Builders (L2, L3, L4)
// =========================================================================
function buildPumpDeckAssembly(mats) {
  const g = new THREE.Group();
  const plate = tagExp(mkMesh(flatPlateGeo(320, 150, 3.0, PUMP_HOLES), mats.alPlate, 0, 0, 0), 0, -10, 0);
  const brks = tagExp(new THREE.Group(), 0, -18, -36);
  [-126, 0, 126].forEach((bx) => brks.add(makeBracket(mats, bx, 0, -95)));
  const motors = tagExp(new THREE.Group(), 0, 34, 0);
  const heads = tagExp(new THREE.Group(), 0, -42, 0);
  const hw = tagExp(new THREE.Group(), 0, 16, 0);
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 5; c++) {
      const px = (c - 2) * 58.0, pz = -75.0 + 22.0 + r * 34.0;
      const m = makeKamoerMotor(mats, true); m.position.set(px, 0, pz); motors.add(m);
      const h = makeKamoerHead(mats, false); h.position.set(px, 0, pz); heads.add(h);
      hw.add(makeM3Hardware(mats, px - 24.25, 0, pz), makeM3Hardware(mats, px + 24.25, 0, pz));
    }
  }
  g.add(plate, brks, motors, heads, hw);
  return g;
}

function buildPvcStackAssembly(mats) {
  const g = new THREE.Group();
  const pLow = tagExp(mkMesh(flatPlateGeo(320, 150, 3.0, PVC_HOLES), mats.alPlate, 0, 0, 0), 0, -12, 0);
  const pHigh = tagExp(mkMesh(flatPlateGeo(320, 150, 3.0, PVC_HOLES), mats.alPlate, 0, 52, 0), 0, 28, 0);
  const brks = tagExp(new THREE.Group(), 0, 0, -42);
  [-126, 126].forEach((bx) => {
    brks.add(makeBracket(mats, bx, 0, -95), makeBracket(mats, bx, 52, -95));
  });
  const rods = tagExp(new THREE.Group(), 0, 48, 0);
  [[-148, -63], [148, -63], [-148, 63], [148, 63]].forEach(([tx, tz]) => {
    rods.add(mkMesh(new THREE.CylinderGeometry(3, 3, 86, 12), mats.threadSteel, tx, 27, tz, 0, 0, 0, false));
    [0, 52].forEach((py) => {
      rods.add(
        mkMesh(hexGeo(10, 5), mats.chrome, tx, py - 4, tz, 0, 0, 0, false),
        mkMesh(hexGeo(10, 5), mats.chrome, tx, py + 6.5, tz, 0, 0, 0, false)
      );
    });
  });
  const pipes = tagExp(new THREE.Group(), 0, 62, 0);
  const fits = tagExp(new THREE.Group(), 0, -48, 0);
  const floats = tagExp(new THREE.Group(), 0, 118, 0);
  const cals = tagExp(new THREE.Group(), 0, 88, 0);
  const upGeo = uPlateGeo();
  PVC_WELL_COORDS.forEach(([wx, wz]) => {
    const p = makeDn25Pipe(mats, 105); p.position.set(wx, 46.5, wz); pipes.add(p);
    const f = makeWellFittings(mats); f.position.set(wx, -26, wz); fits.add(f);
    const fl = new THREE.Group(); fl.position.set(wx, 106, wz);
    fl.add(mkMesh(upGeo, mats.uPlate, 0, 0, 0), makeFloatSwitch(mats));
    floats.add(fl);
    const c = makeCalRodStack(mats); c.position.set(wx + 21, 56, wz); cals.add(c);
  });
  g.add(pLow, pHigh, brks, rods, pipes, fits, floats, cals);
  return g;
}

function buildPlumbingWiringAssembly(mats) {
  const g = new THREE.Group();
  const gland = tagExp(new THREE.Group(), 0, -52, 0);
  gland.add(
    mkMesh(flatPlateGeo(294, 86, 4.5, GLAND_HOLES), mats.uPlate, 0, 0, 0),
    mkMesh(new THREE.BoxGeometry(52, 16, 4), mats.pvcGrey, 0, 10, -26)
  );
  const bGeo = barbStemGeo();
  for (let u = 0; u < 10; u++) {
    const c = u % 5, r = Math.floor(u / 5), z = -16 + r * 28;
    [-132 + c * 22, 44 + c * 22].forEach((px) => {
      gland.add(
        mkMesh(hexGeo(11, 3.5), mats.acetal, px, 6.2, z, 0, 0, 0, false),
        mkMesh(bGeo, mats.acetal, px, 8, z, 0, 0, 0, false),
        mkMesh(bGeo, mats.acetal, px, 0, z, Math.PI, 0, 0, false)
      );
    });
  }
  const rail3 = tagExp(new THREE.Group(), 0, 62, 0);
  rail3.position.set(0, 440, -68);
  rail3.add(mkMesh(ts35Geo(380), mats.ss304, 0, 0, 0));
  rail3.add(mkMesh(new THREE.BoxGeometry(340, 38, 3.5), mats.uPlate, 0, 0, 14));
  for (let i = 0; i < 32; i++) rail3.add(makeWagoClip(mats, -155 + i * 10, 0, 21));

  const sensors = tagExp(new THREE.Group(), -48, 0, 0);
  const tubes = tagExp(new THREE.Group(), 0, 0, 24);
  for (let u = 0; u < 10; u++) {
    const z = -58 + u * 12.6;
    const sy = u % 2 === 0 ? 126 : 164;
    const s = makeEptSensor(mats, mats.unitColors[u]); s.position.set(-180, sy, z); sensors.add(s);
    const cIn = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-132 + (u % 5) * 22, 10, -16 + Math.floor(u / 5) * 28),
      new THREE.Vector3(-180, 52, z),
      new THREE.Vector3(-180, 235, z),
      new THREE.Vector3(-85 + (u % 4) * 56, 210, z * 0.5)
    ]);
    const cOut = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-55 + (u % 4) * 56, 210, z * 0.5),
      new THREE.Vector3(180, 235, z),
      new THREE.Vector3(180, 52, z),
      new THREE.Vector3(44 + (u % 5) * 22, 10, -16 + Math.floor(u / 5) * 28)
    ]);
    tubes.add(
      mkMesh(new THREE.TubeGeometry(cIn, 24, 2.5, 8, false), mats.unitColors[u], 0, 0, 0, 0, 0, 0, false),
      mkMesh(new THREE.TubeGeometry(cOut, 24, 2.5, 8, false), mats.unitColors[u], 0, 0, 0, 0, 0, 0, false)
    );
  }
  g.add(gland, rail3, sensors, tubes);
  return g;
}

function buildWetCabinetAssembly(mats) {
  const g = new THREE.Group();
  const shell = tagExp(makeEldonShell(mats), 0, 0, -75);
  const door = tagExp(makeEldonDoor(mats, 108), -55, 0, 120);
  const bp = tagExp(makeGalvBackplate(mats), 0, 0, -32);
  const pDeck = tagExp(buildPumpDeckAssembly(mats), 0, -32, 24);
  pDeck.position.set(0, 112, 112);
  const pvc = tagExp(buildPvcStackAssembly(mats), 0, 32, 30);
  pvc.position.set(0, 262, 112);
  const plumb = tagExp(buildPlumbingWiringAssembly(mats), 0, 0, 18);
  plumb.position.set(0, 4, 106);
  g.add(shell, door, bp, pDeck, pvc, plumb);
  return g;
}

function buildDryCabinetAssembly(mats) {
  const g = new THREE.Group();
  g.add(
    tagExp(makeEldonShell(mats), 0, 0, -75),
    tagExp(makeEldonDoor(mats, 105), -55, 0, 120),
    tagExp(makeGalvBackplate(mats), 0, 0, -32)
  );
  const p3 = tagExp(makePcb3(mats), -28, 22, 32); p3.position.set(-90, 412, 29);
  const p1 = tagExp(makePcb1(mats),  28, 22, 32); p1.position.set( 90, 412, 29);
  const p2a = tagExp(makeRelayBoard10Db(mats), -28, 0, 36); p2a.position.set(-88, 242, 29);
  const p2b = tagExp(makeRelayBoard10Db(mats),  28, 0, 36); p2b.position.set( 88, 242, 29);
  const d1 = mkMesh(new THREE.BoxGeometry(336, 25, 30), mats.ductGrey, 0, 330, 32);
  const d2 = mkMesh(new THREE.BoxGeometry(336, 25, 30), mats.ductGrey, 0, 157, 32);
  const psu = tagExp(mkMesh(new THREE.BoxGeometry(130, 70, 30), mats.pa66Black, -90, 80, 36), -25, -25, 30);
  const air = tagExp(new THREE.Group(), 25, -25, 30);
  air.position.set(88, 78, 48);
  air.add(
    mkMesh(new THREE.CylinderGeometry(24, 24, 58, 24), mats.pa66Black, 10, 0, 0, 0, 0, Math.PI / 2),
    mkMesh(new THREE.BoxGeometry(26, 50, 50), mats.pa66Black, -22, 0, 0)
  );
  const pod = tagExp(makeEspPod(mats), -65, 0, 0); pod.position.set(-265, 385, 55);
  g.add(p3, p1, p2a, p2b, d1, d2, psu, air, pod);
  return g;
}

function buildWallFrameAssembly(mats) {
  const g = new THREE.Group();
  // Exact purchased 2.70 m SS316 strut = 2x 1,350 mm spanning local Y = 0..1,350 (world Y = 1,030..2,380)
  const sL = tagExp(mkMesh(unistrutGeo(1350), mats.ss304, -320, 675, 0), -45, 0, -35);
  const sR = tagExp(mkMesh(unistrutGeo(1350), mats.ss304,  320, 675, 0),  45, 0, -35);
  g.add(sL, sR);
  [114, 566, 764, 1216].forEach((ry, i) => {
    const rail = tagExp(mkMesh(new THREE.BoxGeometry(1040, 70, 45), mats.pine, 0, ry, 43), 0, (i - 1.5) * 18, 45);
    g.add(rail);
  });
  return g;
}

function buildCompletePlantAssembly(mats) {
  const g = new THREE.Group();
  // Brick pier backdrop tall enough for elevated air-gap tundish above column top
  const wall = tagExp(mkMesh(new THREE.BoxGeometry(1420, 2680, 110), mats.brick, 0, 1340, -100), 0, 0, -120);
  const frame = tagExp(buildWallFrameAssembly(mats), 0, 0, -40);
  frame.position.set(0, 1030, -25);
  const wet = tagExp(buildWetCabinetAssembly(mats), 0, 0, 55);
  wet.position.set(0, 1120, 44.5);
  const dry = tagExp(buildDryCabinetAssembly(mats), 0, 70, 55);
  dry.position.set(0, 1770, 44.5);
  const bench = tagExp(makeGrillskar(mats, true), 0, -40, 85);
  bench.position.set(70, 0, 315);
  const col = tagExp(makeMixingColumn(mats, true), -95, 0, 45);
  col.position.set(-476, 1120, 138);
  g.add(wall, frame, wet, dry, bench, col);
  return g;
}

// =========================================================================
// 5. Master Node Router (All 66 IDs -> Exact Isolation 3D Model!)
// =========================================================================
export function buildNode3DModel(nodeId, mats) {
  const root = new THREE.Group();
  root.name = nodeId;

  switch (nodeId) {
    // --- TIER 4 ---
    case 'L4-01': root.add(buildCompletePlantAssembly(mats)); break;

    // --- TIER 3 ---
    case 'L3-01': root.add(buildWetCabinetAssembly(mats)); break;
    case 'L3-02': root.add(buildDryCabinetAssembly(mats)); break;
    case 'L3-03': {
      const wall = tagExp(mkMesh(new THREE.BoxGeometry(1320, 2640, 90), mats.brick, 0, 1320, -95), 0, 0, -90);
      const frame = tagExp(buildWallFrameAssembly(mats), 0, 0, -20); frame.position.set(0, 1030, -25);
      const bench = tagExp(makeGrillskar(mats, true), 0, -30, 80); bench.position.set(70, 0, 315);
      const col = tagExp(makeMixingColumn(mats, true), -80, 0, 35); col.position.set(-476, 1120, 138);
      root.add(wall, frame, bench, col);
      break;
    }

    // --- TIER 2 ---
    case 'L2-01':
      root.add(tagExp(makeEldonShell(mats), 0, 0, -55), tagExp(makeEldonDoor(mats, 105), -40, 0, 95), tagExp(makeGalvBackplate(mats), 0, 0, -20));
      break;
    case 'L2-02': root.add(buildPumpDeckAssembly(mats)); break;
    case 'L2-03': root.add(buildPvcStackAssembly(mats)); break;
    case 'L2-04': root.add(buildPlumbingWiringAssembly(mats)); break;
    case 'L2-05': {
      const p3 = tagExp(makePcb3(mats), -30, 24, 15); p3.position.set(-92, 74, 0);
      const p1 = tagExp(makePcb1(mats),  30, 24, 15); p1.position.set( 92, 74, 0);
      const p2a = tagExp(makeRelayBoard10Db(mats), -30, -24, 15); p2a.position.set(-92, -74, 0);
      const p2b = tagExp(makeRelayBoard10Db(mats),  30, -24, 15); p2b.position.set( 92, -74, 0);
      root.add(p3, p1, p2a, p2b);
      break;
    }
    case 'L2-06': {
      const pod = tagExp(makeEspPod(mats), -45, 0, 0); pod.position.set(-185, 85, 0);
      const tapo = tagExp(makeTapoP110Box(mats), -15, 16, 0); tapo.position.set(-72, 68, -28);
      const psu = tagExp(mkMesh(new THREE.BoxGeometry(130, 30, 70), mats.pa66Black, 40, 18, 0), 0, 12, 0);
      const crd = mkMesh(new THREE.BoxGeometry(148, 3, 84), mats.ss304, 40, 1.5, 0);
      const air = tagExp(new THREE.Group(), 45, 0, 0); air.position.set(180, 36, 0);
      air.add(
        mkMesh(new THREE.CylinderGeometry(24, 24, 58, 24), mats.pa66Black, 10, 0, 0, 0, 0, Math.PI / 2),
        mkMesh(new THREE.BoxGeometry(26, 50, 50), mats.pa66Black, -22, 0, 0),
        mkMesh(hexGeo(24, 14), mats.ss304, 48, -22, 22)
      );
      root.add(pod, tapo, psu, crd, air);
      break;
    }
    case 'L2-07': root.add(buildWallFrameAssembly(mats)); break;
    case 'L2-08': {
      const bench = tagExp(makeGrillskar(mats, true), 45, 0, 0); bench.position.set(140, 0, 0);
      const col = tagExp(makeMixingColumn(mats, true), -55, 0, 0); col.position.set(-420, 0, 0);
      root.add(bench, col);
      break;
    }

    // --- TIER 1 ---
    case 'L1-01': root.add(tagExp(makeEldonShell(mats), 0, 0, -45), tagExp(makeEldonDoor(mats, 98), -35, 0, 85)); break;
    case 'L1-02': root.add(makeGalvBackplate(mats)); break;
    case 'L1-03':
      root.add(tagExp(mkMesh(flatPlateGeo(320, 150, 3.0, PUMP_HOLES), mats.alPlate, 0, 0, 0), 0, 22, 0));
      [-126, 0, 126].forEach((bx) => root.add(tagExp(makeBracket(mats, bx, 0, -95), 0, -18, -28)));
      break;
    case 'L1-04':
      [-38, 38].forEach((px, idx) => {
        const u = tagExp(new THREE.Group(), idx === 0 ? -18 : 18, 0, 0); u.position.x = px;
        u.add(tagExp(makeKamoerMotor(mats, true), 0, 18, 0), tagExp(makeKamoerHead(mats, idx === 1), 0, -24, 0));
        u.add(makeM3Hardware(mats, -24.25, 0, 0), makeM3Hardware(mats, 24.25, 0, 0));
        root.add(u);
      });
      break;
    case 'L1-05': {
      root.add(
        tagExp(mkMesh(flatPlateGeo(320, 150, 3.0, PVC_HOLES), mats.alPlate, 0, 0, 0), 0, -18, 0),
        tagExp(mkMesh(flatPlateGeo(320, 150, 3.0, PVC_HOLES), mats.alPlate, 0, 52, 0), 0, 26, 0)
      );
      [-126, 126].forEach((bx) => {
        root.add(tagExp(makeBracket(mats, bx, 0, -95), 0, -18, -32), tagExp(makeBracket(mats, bx, 52, -95), 0, 26, -32));
      });
      [[-148, -63], [148, -63], [-148, 63], [148, 63]].forEach(([tx, tz]) => {
        const r = tagExp(new THREE.Group(), 0, 44, 0);
        r.add(mkMesh(new THREE.CylinderGeometry(3, 3, 86, 14), mats.threadSteel, tx, 27, tz, 0, 0, 0, false));
        [0, 52].forEach((py) => r.add(mkMesh(hexGeo(10, 5), mats.chrome, tx, py - 4, tz, 0, 0, 0, false), mkMesh(hexGeo(10, 5), mats.chrome, tx, py + 6.5, tz, 0, 0, 0, false)));
        root.add(r);
      });
      break;
    }
    case 'L1-06':
      [-56, 0, 56].forEach((wx, i) => {
        const g = tagExp(new THREE.Group(), (i - 1) * 18, 0, 0); g.position.x = wx;
        const p = tagExp(makeDn25Pipe(mats, 105), 0, 24, 0); p.position.y = 52;
        const f = tagExp(makeWellFittings(mats), 0, -24, 0); f.position.y = -20;
        g.add(p, f); root.add(g);
      });
      break;
    case 'L1-07': {
      const up = tagExp(mkMesh(uPlateGeo(), mats.uPlate, 0, 32, 0), 0, 14, 0);
      const fl = tagExp(makeFloatSwitch(mats), -18, 28, 0); fl.position.y = 32;
      const cal = tagExp(makeCalRodStack(mats), 18, -12, 0); cal.position.set(21, -8, 0);
      root.add(up, fl, cal);
      break;
    }
    case 'L1-08': {
      root.add(mkMesh(flatPlateGeo(294, 86, 4.5, GLAND_HOLES), mats.uPlate, 0, 0, 0));
      root.add(mkMesh(new THREE.BoxGeometry(52, 16, 4), mats.pvcGrey, 0, 10, -26));
      const bGeo = barbStemGeo();
      for (let u = 0; u < 10; u++) {
        const c = u % 5, r = Math.floor(u / 5), z = -16 + r * 28;
        [-132 + c * 22, 44 + c * 22].forEach((px) => {
          const bg = tagExp(new THREE.Group(), 0, 18, 0); bg.position.set(px, 4, z);
          bg.add(mkMesh(hexGeo(11, 3.5), mats.acetal, 0, 2, 0, 0, 0, 0, false), mkMesh(bGeo, mats.acetal, 0, 4, 0, 0, 0, 0, false), mkMesh(bGeo, mats.acetal, 0, -4, 0, Math.PI, 0, 0, false));
          root.add(bg);
        });
      }
      [-14, 0, 14].forEach((ux) => root.add(mkMesh(new THREE.CylinderGeometry(7, 7, 8, 18), mats.epdm, ux, 4, -32, 0, 0, 0, false)));
      break;
    }
    case 'L1-09': {
      [24, 112].forEach((cy) => {
        const cl = tagExp(new THREE.Group(), 0, 0, -20);
        cl.add(mkMesh(new THREE.BoxGeometry(74, 13, 5.5), mats.clipSil, 0, cy, -10));
        for (let i = 0; i <= 5; i++) cl.add(mkMesh(new THREE.BoxGeometry(2.6, 11.5, 15), mats.clipSil, -31.5 + i * 12.6, cy, 0));
        root.add(cl);
      });
      for (let i = 0; i < 5; i++) {
        const x = -25.2 + i * 12.6, sy = i % 2 === 0 ? 54 : 86;
        const tubeMat = i >= 3 ? mats.norprene : mats.silicone; // U9/U10 acid-safe Norprene!
        const s = tagExp(makeEptSensor(mats, mats.unitColors[i]), 0, 0, 18); s.position.set(x, sy, 0);
        root.add(s, mkMesh(new THREE.CylinderGeometry(2.5, 2.5, 140, 12), tubeMat, x, 70, 0, 0, 0, 0, false));
      }
      break;
    }
    case 'L1-10': {
      const r3 = tagExp(new THREE.Group(), 0, 26, -18);
      r3.add(mkMesh(ts35Geo(340), mats.ss304, 0, 120, -14));
      const w = tagExp(new THREE.Group(), 0, 26, 22);
      w.add(mkMesh(new THREE.BoxGeometry(310, 38, 3.5), mats.uPlate, 0, 120, 4));
      for (let i = 0; i < 28; i++) w.add(makeWagoClip(mats, -135 + i * 10, 120, 11));
      const loom = tagExp(new THREE.Group(), 0, -22, -24);
      [-50, 0, 50].forEach((tx) => {
        const c = new THREE.CatmullRomCurve3([new THREE.Vector3(tx, 100, -10), new THREE.Vector3(tx, 45, -10), new THREE.Vector3(tx * 0.4, 5, 14)]);
        loom.add(mkMesh(new THREE.TubeGeometry(c, 18, 4.8, 10, false), mats.braidPet, 0, 0, 0, 0, 0, 0, false));
      });
      root.add(r3, w, loom);
      break;
    }
    case 'L1-11': root.add(makePcb1(mats)); break;
    case 'L1-12': {
      const a = tagExp(makePcb3(mats), -26, 0, 0); a.position.x = -68;
      const b = tagExp(makeRelayBoard10Db(mats), 26, 0, 0); b.position.x = 68;
      root.add(a, b);
      break;
    }
    case 'L1-13': {
      root.add(makeEspPod(mats));
      [-35, 45].forEach((cy) => root.add(mkMesh(hollowPipeGeo(66, 60.5, 15), mats.ss304, 0, cy, 0)));
      break;
    }
    case 'L1-14': {
      const tapo = tagExp(makeTapoP110Box(mats), -36, 12, 0); tapo.position.set(-155, 62, -16);
      const psu = tagExp(mkMesh(new THREE.BoxGeometry(130, 30, 70), mats.pa66Black, -18, 18, 0), -10, 0, 0);
      const air = tagExp(new THREE.Group(), 26, 0, 0); air.position.set(112, 34, 0);
      air.add(
        mkMesh(new THREE.CylinderGeometry(24, 24, 56, 24), mats.pa66Black, 10, 0, 0, 0, 0, Math.PI / 2),
        mkMesh(new THREE.BoxGeometry(26, 50, 50), mats.pa66Black, -22, 0, 0)
      );
      root.add(tapo, psu, air);
      break;
    }
    case 'L1-15':
      [-180, 180].forEach((ux, i) => root.add(tagExp(mkMesh(unistrutGeo(850), mats.ss304, ux, 0, 0), i === 0 ? -35 : 35, 0, 0)));
      break;
    case 'L1-16':
      [0, 1, 2, 3].forEach((i) => root.add(tagExp(mkMesh(new THREE.BoxGeometry(520, 48, 45), mats.pine, 0, -90 + i * 62, 0), 0, (i - 1.5) * 16, 0)));
      root.add(tagExp(mkMesh(new THREE.BoxGeometry(460, 3, 240), mats.ss304, 0, 165, 85, 0.22, 0, 0), 0, 45, 0));
      break;
    case 'L1-17': root.add(makeGrillskar(mats, true)); break;
    case 'L1-18': root.add(makeMixingColumn(mats, true)); break;

    // --- TIER 0 INDIVIDUAL COMPONENTS IN ISOLATION (ALL 36!) ---
    case 'L0-01': root.add(makeEldonShell(mats)); break;
    case 'L0-02': root.add(makeEldonDoor(mats, 0)); break;
    case 'L0-03': root.add(makeGalvBackplate(mats)); break;
    case 'L0-04': root.add(mkMesh(flatPlateGeo(320, 150, 3.0, PUMP_HOLES), mats.alPlate, 0, 0, 0)); break;
    case 'L0-05': [-48, 0, 48].forEach((bx, i) => root.add(tagExp(makeBracket(mats, bx, 0, -35), (i - 1) * 16, 0, 0))); break;
    case 'L0-06': {
      root.add(makeKamoerMotor(mats, true));
      root.add(mkMesh(new THREE.CylinderGeometry(2.0, 2.0, 14, 16), mats.chrome, 0, -10, 0, 0, 0, 0, false));
      break;
    }
    case 'L0-07': {
      const h = makeKamoerHead(mats, true);
      h.rotation.x = Math.PI; // Flip open clear rotor face UP toward camera in isolation!
      root.add(h);
      break;
    }
    case 'L0-08': {
      const m = makeM3Hardware(mats, 0, 0, 0);
      m.scale.setScalar(2.4);
      root.add(m);
      break;
    }
    case 'L0-09':
      root.add(
        tagExp(mkMesh(flatPlateGeo(320, 150, 3.0, PVC_HOLES), mats.alPlate, 0, 0, 0), 0, -16, 0),
        tagExp(mkMesh(flatPlateGeo(320, 150, 3.0, PVC_HOLES), mats.alPlate, 0, 49, 0), 0, 22, 0)
      );
      break;
    case 'L0-10':
      [-42, -14, 14, 42].forEach((tx, idx) => {
        const g = tagExp(new THREE.Group(), (idx - 1.5) * 12, 0, 0);
        g.add(mkMesh(new THREE.CylinderGeometry(3, 3, 85, 16), mats.threadSteel, tx, 0, 0, 0, 0, 0, false));
        [-24, 24].forEach((py) => {
          g.add(
            mkMesh(new THREE.CylinderGeometry(6.2, 6.2, 1.4, 18), mats.chrome, tx, py - 0.8, 0, 0, 0, 0, false),
            mkMesh(hexGeo(10, 5.2), mats.chrome, tx, py - 4.2, 0, 0, 0, 0, false),
            mkMesh(new THREE.CylinderGeometry(3.4, 3.4, 1.8, 16), mats.nylocBlue, tx, py - 7.4, 0, 0, 0, 0, false),
            mkMesh(new THREE.CylinderGeometry(6.2, 6.2, 1.4, 18), mats.chrome, tx, py + 3.8, 0, 0, 0, 0, false),
            mkMesh(hexGeo(10, 5.2), mats.chrome, tx, py + 7.2, 0, 0, 0, 0, false),
            mkMesh(new THREE.CylinderGeometry(3.4, 3.4, 1.8, 16), mats.nylocBlue, tx, py + 10.4, 0, 0, 0, 0, false)
          );
        });
        root.add(g);
      });
      break;
    case 'L0-11': root.add(makeDn25Pipe(mats, 105)); break;
    case 'L0-12': {
      const r = tagExp(new THREE.Group(), 0, 12, 0);
      r.add(
        mkMesh(new THREE.CylinderGeometry(20, 20, 14, 28), mats.pvcGrey, 0, 20, 0),
        mkMesh(new THREE.CylinderGeometry(19.2, 13.8, 13, 28), mats.pvcGrey, 0, 7, 0),
        mkMesh(new THREE.CylinderGeometry(13.6, 13.6, 9, 28), mats.pvcGrey, 0, -4, 0)
      );
      const a = tagExp(new THREE.Group(), 0, -14, 0);
      a.add(
        mkMesh(hexGeo(27, 12), mats.pvcGrey, 0, -14.5, 0),
        mkMesh(new THREE.CylinderGeometry(10.8, 10.8, 4.5, 24), mats.ptfe, 0, -22.5, 0, 0, 0, 0, false)
      );
      root.add(r, a);
      break;
    }
    case 'L0-13': {
      root.add(
        mkMesh(new THREE.CylinderGeometry(10.4, 10.4, 11, 24), mats.ptfe, 0, 16, 0, 0, 0, 0, false),
        mkMesh(hexGeo(21, 6), mats.acetal, 0, 8, 0),
        mkMesh(new THREE.CylinderGeometry(5.2, 5.2, 8, 20), mats.acetal, 0, 2, 0, 0, 0, 0, false)
      );
      const arms = new THREE.Group();
      arms.rotation.y = -THREE.MathUtils.degToRad(32);
      arms.add(mkMesh(new THREE.CylinderGeometry(4.2, 4.2, 24, 20), mats.acetal, 0, 0, 0, 0, 0, Math.PI / 2, false));
      const bGeo = barbStemGeo();
      arms.add(mkMesh(bGeo, mats.acetal, 12, 0, 0, 0, 0, -Math.PI / 2, false), mkMesh(bGeo, mats.acetal, -12, 0, 0, 0, 0, Math.PI / 2, false));
      root.add(arms);
      break;
    }
    case 'L0-14': root.add(makeFloatSwitch(mats)); break;
    case 'L0-15': root.add(mkMesh(uPlateGeo(), mats.uPlate, -8, 0, 0)); break;
    case 'L0-16': root.add(makeCalRodStack(mats)); break;
    case 'L0-17':
      root.add(mkMesh(flatPlateGeo(294, 86, 4.5, GLAND_HOLES), mats.uPlate, 0, 0, 0));
      root.add(tagExp(mkMesh(new THREE.BoxGeometry(52, 16, 4.5), mats.pvcGrey, 0, 10, -24), 0, 16, 0));
      break;
    case 'L0-18': {
      const bGeo = barbStemGeo();
      [-16, 0].forEach((bx) => {
        const g = tagExp(new THREE.Group(), bx * 0.5, 0, 0);
        g.add(
          mkMesh(hexGeo(11.5, 4), mats.acetal, bx, 0, 0),
          tagExp(mkMesh(new THREE.TorusGeometry(4.6, 1.0, 10, 22), mats.epdm, bx, -2.8, 0, Math.PI / 2, 0, 0, false), 0, -6, 0),
          mkMesh(bGeo, mats.acetal, bx, 2, 0, 0, 0, 0, false),
          mkMesh(bGeo, mats.acetal, bx, -2.5, 0, Math.PI, 0, 0, false)
        );
        root.add(g);
      });
      root.add(tagExp(mkMesh(new THREE.TorusGeometry(7.2, 2.6, 12, 24), mats.epdm, 18, 0, 0, Math.PI / 2, 0, 0, false), 10, 0, 0));
      break;
    }
    case 'L0-19':
      [-16, 16].forEach((sz, idx) => {
        const g = tagExp(new THREE.Group(), 0, 0, idx === 0 ? -10 : 10);
        g.add(mkMesh(new THREE.BoxGeometry(68, 13.5, 5.5), mats.clipSil, 0, 0, sz));
        for (let i = 0; i <= 5; i++) g.add(mkMesh(new THREE.BoxGeometry(2.8, 12.0, 15.0), mats.clipSil, -31.5 + i * 12.6, 0, sz + 9.5));
        root.add(g);
      });
      break;
    case 'L0-20': root.add(makeEptSensor(mats, mats.wireCyan)); break;
    case 'L0-21': {
      // Translucent silicone loop (U1–U8 mineral salts)
      const c = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-38, 0, 14), new THREE.Vector3(-38, 0, -14), new THREE.Vector3(-18, 0, -28),
        new THREE.Vector3(18, 0, -28), new THREE.Vector3(38, 0, -14), new THREE.Vector3(38, 0, 14)
      ]);
      // Parallel amber Norprene/Santoprene acid-safe loop (U9–U10 strong pH)
      const cPh = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-28, 8, 22), new THREE.Vector3(-28, 8, -4), new THREE.Vector3(-12, 8, -16),
        new THREE.Vector3(12, 8, -16), new THREE.Vector3(28, 8, -4), new THREE.Vector3(28, 8, 22)
      ]);
      root.add(
        mkMesh(new THREE.TubeGeometry(c, 36, 2.5, 12, false), mats.silicone, 0, 0, 0, 0, 0, 0, false),
        tagExp(mkMesh(new THREE.TubeGeometry(cPh, 36, 2.5, 12, false), mats.norprene, 0, 0, 0, 0, 0, 0, false), 0, 12, 8)
      );
      const bGeo = barbStemGeo();
      const elb = tagExp(new THREE.Group(), -12, 0, 12); elb.position.set(-14, 0, 8);
      elb.add(mkMesh(new THREE.SphereGeometry(3.8, 14, 14), mats.acetal, 0, 0, 0, 0, 0, 0, false), mkMesh(bGeo, mats.acetal, 0, 0, 0, 0, 0, -Math.PI / 2, false), mkMesh(bGeo, mats.acetal, 0, 0, 0, Math.PI / 2, 0, 0, false));
      const jnr = tagExp(new THREE.Group(), 12, 0, 12); jnr.position.set(16, 0, 8);
      jnr.add(mkMesh(new THREE.CylinderGeometry(3.6, 3.6, 3, 16), mats.acetal, 0, 0, 0, 0, 0, Math.PI / 2, false), mkMesh(bGeo, mats.acetal, 1.5, 0, 0, 0, 0, -Math.PI / 2, false), mkMesh(bGeo, mats.acetal, -1.5, 0, 0, 0, 0, Math.PI / 2, false));
      const spr = tagExp(new THREE.Group(), 0, 14, -10);
      for (let i = 0; i < 10; i++) spr.add(mkMesh(new THREE.TorusGeometry(3.4, 0.55, 8, 18), mats.chrome, -12 + i * 2.6, 0, -28, 0, Math.PI / 2, 0, false));
      root.add(elb, jnr, spr);
      break;
    }
    case 'L0-22': root.add(mkMesh(ts35Geo(380), mats.ss304, 0, 0, 0)); break;
    case 'L0-23': {
      root.add(mkMesh(new THREE.BoxGeometry(82, 38, 4), mats.uPlate, 0, 0, -6));
      for (let i = 0; i < 10; i++) root.add(tagExp(makeWagoClip(mats, -31.5 + i * 7, 0, 1), 0, 0, 12 + (i % 2) * 8));
      break;
    }
    case 'L0-24': {
      [[-36, [mats.wireRed, mats.wireBlack]], [0, [mats.wireYellow, mats.wireRed]], [36, [mats.wireWhite, mats.pvcGrey]]].forEach(([tx, wms], idx) => {
        const g = tagExp(new THREE.Group(), (idx - 1) * 14, 0, 0);
        wms.forEach((wm, k) => {
          const c = new THREE.CatmullRomCurve3([new THREE.Vector3(tx + (k - 0.5) * 3, 60, 0), new THREE.Vector3(tx + (k - 0.5) * 3, 0, 0), new THREE.Vector3(tx * 0.4, -30, 14)]);
          g.add(mkMesh(new THREE.TubeGeometry(c, 18, 1.3, 8, false), wm, 0, 0, 0, 0, 0, 0, false));
        });
        const sl = new THREE.CatmullRomCurve3([new THREE.Vector3(tx * 0.4, -22, 12), new THREE.Vector3(tx * 0.4, -55, 22)]);
        g.add(
          mkMesh(new THREE.TubeGeometry(sl, 14, 5.2, 10, false), mats.braidPet, 0, 0, 0, 0, 0, 0, false),
          mkMesh(new THREE.TorusGeometry(6.8, 2.2, 10, 20), mats.epdm, tx, 38, 0, 0, 0, 0, false)
        );
        root.add(g);
      });
      break;
    }
    case 'L0-25': {
      const r = tagExp(new THREE.Group(), 0, 14, 0);
      r.add(
        mkMesh(new THREE.BoxGeometry(96, 4.8, 10.5), mats.chrome, 0, 0, 0),
        mkMesh(new THREE.CylinderGeometry(8.8, 8.8, 9.5, 24), mats.chrome, -46, 0, 0),
        mkMesh(new THREE.CylinderGeometry(6.2, 6.2, 3.0, 20), mats.kamoerBlue, -46, 5.8, 0, 0, 0, 0, false),
        mkMesh(new THREE.CylinderGeometry(4.6, 5.2, 17, 20), mats.chrome, -46, -12, 0)
      );
      const clips = tagExp(new THREE.Group(), 0, -14, 16);
      [-10, 24].forEach((cx) => clips.add(mkMesh(new THREE.TorusGeometry(7.0, 1.5, 10, 18, Math.PI * 1.45), mats.darkSteel, cx, -8, 16, 0, Math.PI / 2, 0, false)));
      root.add(r, clips);
      break;
    }
    case 'L0-26': root.add(makePcb1(mats)); break;
    case 'L0-27': root.add(makeRelayBoard10Db(mats)); break;
    case 'L0-28': root.add(makePcb3(mats)); break;
    case 'L0-29': root.add(makeEspPod(mats)); break;
    case 'L0-30': {
      const tapo = tagExp(makeTapoP110Box(mats), -28, 14, 0); tapo.position.set(-135, 56, -16);
      root.add(
        tapo,
        tagExp(mkMesh(new THREE.BoxGeometry(130, 30, 70), mats.pa66Black, 28, 18, -20), 0, 18, 0),
        mkMesh(new THREE.BoxGeometry(148, 2.5, 86), mats.ss304, 28, 1.25, -20),
        mkMesh(new THREE.BoxGeometry(220, 30, 25), mats.ductGrey, 18, 15, 42)
      );
      break;
    }
    case 'L0-31': {
      root.add(
        mkMesh(new THREE.CylinderGeometry(26, 26, 62, 28), mats.pa66Black, 10, 38, 0, 0, 0, Math.PI / 2),
        mkMesh(new THREE.BoxGeometry(28, 56, 56), mats.pa66Black, -24, 38, 0),
        tagExp(mkMesh(hexGeo(24, 14), mats.ss304, 58, 14, 24), 16, 0, 12)
      );
      const lp = new THREE.CatmullRomCurve3([new THREE.Vector3(-38, 52, 0), new THREE.Vector3(-56, 78, 22), new THREE.Vector3(-12, 92, 44), new THREE.Vector3(32, 62, 32)]);
      root.add(mkMesh(new THREE.TubeGeometry(lp, 26, 2.8, 10, false), mats.silicone, 0, 0, 0, 0, 0, 0, false));
      break;
    }
    case 'L0-32': {
      root.add(mkMesh(unistrutGeo(340), mats.ss304, 0, 0, 0));
      root.add(
        tagExp(mkMesh(new THREE.BoxGeometry(34, 8.5, 19), mats.ss304, 48, -60, 16), 24, 0, 14),
        tagExp(mkMesh(new THREE.BoxGeometry(40, 5, 40), mats.ss304, 48, -60, -24), 24, 0, -14),
        tagExp(mkMesh(hexGeo(17, 7), mats.chrome, 48, -54, -24, 0, 0, 0, false), 24, 10, -14)
      );
      break;
    }
    case 'L0-33':
      [0, 1, 2, 3].forEach((i) => root.add(tagExp(mkMesh(new THREE.BoxGeometry(480, 48, 45), mats.pine, 0, -80 + i * 54, 0), 0, (i - 1.5) * 14, 0)));
      break;
    case 'L0-34': root.add(makeGrillskar(mats, false)); break;
    case 'L0-35': {
      const b = tagExp(new THREE.Group(), -28, 0, 0); b.position.x = -120;
      b.add(
        mkMesh(new THREE.CylinderGeometry(150, 135, 370, 32), mats.hdpe, 0, 185, 0),
        mkMesh(new THREE.CylinderGeometry(157, 157, 14, 32), mats.pvcWhite, 0, 378, 0),
        mkMesh(new THREE.CylinderGeometry(132, 122, 240, 24), mats.water, 0, 125, 0, 0, 0, 0, false),
        mkMesh(new THREE.CylinderGeometry(10, 10, 24, 16), mats.acetal, 152, 328, 22, 0, 0, Math.PI / 2)
      );
      const d = tagExp(new THREE.Group(), 28, 0, 0); d.position.x = 140;
      d.add(
        mkMesh(new THREE.CylinderGeometry(75, 75, 282, 28), mats.hdpe, 0, 141, 0),
        mkMesh(new THREE.CylinderGeometry(28, 75, 22, 28), mats.hdpe, 0, 293, 0),
        mkMesh(new THREE.CylinderGeometry(24, 24, 18, 20), mats.amberAccent, 0, 310, 0),
        // PP/PVDF acid-safe valved QD + Norprene suction collar on 5 L pH drum
        mkMesh(new THREE.CylinderGeometry(8, 8, 26, 14), mats.norprene, 0, 330, 0)
      );
      // Yellow HDPE secondary spill bund tray beneath vessels
      const bund = tagExp(makeBundTray(mats, 540, 340, 48), 0, -24, 0);
      bund.position.set(0, -10, 0);
      root.add(b, d, bund);
      break;
    }
    case 'L0-36': root.add(makeMixingColumn(mats, true)); break;

    default:
      root.add(mkMesh(new THREE.BoxGeometry(80, 80, 80), mats.alPlate));
  }

  // Record original rest positions & materials for fast Explode & X-Ray toggling
  root.traverse((o) => {
    if (o.userData.exp) o.userData.origPos = o.position.clone();
    if (o.isMesh && !o.userData.origMat) o.userData.origMat = o.material;
  });

  return root;
}
