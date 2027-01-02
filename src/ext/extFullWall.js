import * as THREE from 'three';
import { EXT_M } from './extConstants.js';
import { extState } from './extState.js';
import { addEdges, setShadowFlags } from '../three/geometry.js';

/**
 * Full 20.66 m × 5.42 m Side-of-House Wall Environment (1 Three.js unit = 1 mm)
 * Tape-measure calibrated & brick-counted from 49 site reference photos:
 *   Y = 0             : Top of concrete side-path slab
 *   Z = wallFaceZ     : Brick wall front face (-45.5 mm, wall thickness 110 mm rearward)
 *   X = 0             : Center of 5-brick pier (X = -560 .. +530 -> 1,090 mm tape-verified)
 *
 * Wall X Layout (Left -> Right, 20,660 mm total):
 *   -15,560           : Left brick corner (+ side return)
 *   -15,070           : Downpipe #1 (white 100x55 rectangular)
 *   -14,710           : Left wooden gate / fence + steel post
 *   -14,350           : Copper/galv garden stub pipe
 *   -13,360           : NBN utility box (PCD, Y=774..1032) + vertical conduit
 *   -11,810           : Downpipe #2 + Ø90 stormwater slab riser
 *   -11,750           : Vertical Brick Expansion Joint #1
 *   -11,320           : Twin-fan AC condenser (-11,980..-10,660) + isolator (-10,480)
 *    -7,870 .. -6,970 : Glazed laundry door (recessed) + EJ #2 above left jamb
 *    -6,610           : Twin security spotlight
 *    -6,020 .. -5,420 : High narrow vertical window (recessed above left of heat pump)
 *    -5,345 / -4,540  : Reclaim CO2 heat pump (Y=1204..1874) + cylinder (Y=50..1720)
 *    -3,340           : Reclaim digital wall controller (Y=774..974) + sensor cables
 *    -2,360 ..   -560 : Low horizontal window (5 courses: Y=1118..1548) + EJ #3
 *    -2,360 ..    +40 : High horizontal window under eave (10 bricks: Y=4988..5414)
 *      -560 ..   +530 : 1,090 mm tape-measured pier (41x41 SS struts, ELDON cabinets, PVC col)
 *            -560     : Embedded Ø90 mm PVC conduit opening (beside low window)
 *      +530 .. +3,950 : 3,420 L × 980 D × 2,150 H Cream corrugated slimline water tank
 *    +1,360 / +3,020  : Above-tank wall GPO + stub pipes & louvred exhaust vent
 *    +1,970           : Vertical Brick Expansion Joint #4
 *    +3,900 -> +4,860 : Ø90 mm PVC tank overflow drop (X=+4,090) & slab drain (+ IO cap +4,220)
 *    +4,790           : Downpipe #3 -> rectangular-to-round shoe -> Ø90 inlet to strainer (+3,450)
 *    +5,100           : Right brick corner (+ side return) & Right steel-framed wooden gate
 */

let fwConcreteTex = null;
let fwWoodTex = null;
const fwBadgeCache = new Map();

function fwSeedRand(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function fwGetConcreteTex() {
  if (fwConcreteTex) return fwConcreteTex;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = '#c5bfb3';
  g.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 2) {
    const shade = Math.round((fwSeedRand(y * 7) - 0.5) * 14);
    g.fillStyle = shade >= 0 ? `rgba(255,250,242,${shade * 0.008})` : `rgba(55,48,40,${-shade * 0.008})`;
    g.fillRect(0, y, 512, 1.5);
  }
  for (let i = 0; i < 2400; i++) {
    const px = fwSeedRand(i * 13 + 3) * 512;
    const py = fwSeedRand(i * 29 + 7) * 512;
    const r = 0.8 + fwSeedRand(i * 41) * 2.2;
    g.fillStyle = i % 3 === 0 ? 'rgba(85,78,68,0.16)' : 'rgba(242,238,228,0.16)';
    g.fillRect(px, py, r, r);
  }

  fwConcreteTex = new THREE.CanvasTexture(c);
  fwConcreteTex.wrapS = THREE.RepeatWrapping;
  fwConcreteTex.wrapT = THREE.RepeatWrapping;
  fwConcreteTex.repeat.set(14, 1.5);
  fwConcreteTex.anisotropy = 4;
  fwConcreteTex.colorSpace = THREE.SRGBColorSpace;
  return fwConcreteTex;
}

function fwGetWoodTex() {
  if (fwWoodTex) return fwWoodTex;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = '#b59f84';
  g.fillRect(0, 0, 512, 512);

  for (let x = 0; x < 512; x += 2) {
    const s = fwSeedRand(x * 19 + 5);
    g.fillStyle = s > 0.5 ? `rgba(72,54,36,${(s - 0.5) * 0.22})` : `rgba(235,222,202,${(0.5 - s) * 0.18})`;
    g.fillRect(x, 0, 2, 512);
  }
  for (let i = 0; i < 240; i++) {
    const px = fwSeedRand(i * 17 + 9) * 512;
    const py = fwSeedRand(i * 31 + 2) * 512;
    const h = 30 + fwSeedRand(i * 47) * 90;
    g.fillStyle = i % 2 === 0 ? 'rgba(68,50,32,0.14)' : 'rgba(232,218,196,0.12)';
    g.fillRect(px, py, 2, h);
  }

  fwWoodTex = new THREE.CanvasTexture(c);
  fwWoodTex.wrapS = THREE.RepeatWrapping;
  fwWoodTex.wrapT = THREE.RepeatWrapping;
  fwWoodTex.anisotropy = 4;
  fwWoodTex.colorSpace = THREE.SRGBColorSpace;
  return fwWoodTex;
}

function fwGetCanvasBadge(key, width, height, drawFn) {
  if (fwBadgeCache.has(key)) return fwBadgeCache.get(key);
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  drawFn(c.getContext('2d'), width, height);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  fwBadgeCache.set(key, tex);
  return tex;
}

function fwAddBox(grp, w, h, d, x, y, z, mat, edges = true, edgeColor = 0x1e293b, edgeAlpha = 0.22) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.position.set(x, y, z);
  setShadowFlags(mesh, true, true);
  grp.add(mesh);
  if (edges) addEdges(mesh, edgeColor, edgeAlpha);
  return mesh;
}

function fwAddCyl(grp, rTop, rBot, h, x, y, z, mat, axis = 'y', segs = 20, edges = false) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, segs), mat);
  mesh.position.set(x, y, z);
  if (axis === 'x') mesh.rotation.z = Math.PI / 2;
  if (axis === 'z') mesh.rotation.x = Math.PI / 2;
  setShadowFlags(mesh, true, true);
  grp.add(mesh);
  if (edges) addEdges(mesh, 0x334155, 0.25);
  return mesh;
}

function fwAddTube(grp, pts, radius, mat, tubularSegs = 28, radialSegs = 10) {
  const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.28);
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, tubularSegs, radius, radialSegs, false), mat);
  setShadowFlags(mesh, true, true);
  grp.add(mesh);
  return mesh;
}

/**
 * Extrudes the 20,660 x 5,418 mm brick facade with 4 real recessed openings
 * and applies exact metric world-space UVs (960 x 1032 mm brick repeat)
 * across both front faces and 110 mm brick reveals.
 */
function fwCreateBrickWallGeo(wallLeft, wallRight, wallH, wallT, wallZ) {
  const shape = new THREE.Shape();
  shape.moveTo(wallLeft, 0);
  shape.lineTo(wallRight, 0);
  shape.lineTo(wallRight, wallH);
  shape.lineTo(wallLeft, wallH);
  shape.closePath();

  const holes = [
    [-7870, 172, -6970, 2236],   // Laundry door opening above 2-course sill
    [-6020, 4170, -5420, 5414],  // High narrow vertical window above left of heat pump
    [-2360, 1118, -560, 1548],   // Low horizontal window (5 courses tall: 430 mm)
    [-2360, 4988, 40, 5414]      // High horizontal window under eave (10 bricks: 2,400 mm)
  ];

  holes.forEach(([x0, y0, x1, y1]) => {
    const p = new THREE.Path();
    p.moveTo(x0, y0);
    p.lineTo(x0, y1);
    p.lineTo(x1, y1);
    p.lineTo(x1, y0);
    p.closePath();
    shape.holes.push(p);
  });

  const geo = new THREE.ExtrudeGeometry(shape, { depth: wallT, bevelEnabled: false });
  geo.translate(0, 0, wallZ - wallT);
  geo.computeVertexNormals();

  const pos = geo.attributes.position;
  const norm = geo.attributes.normal;
  const uv = geo.attributes.uv;
  const tileW = 960;
  const tileH = 1032;

  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i);
    const vy = pos.getY(i);
    const vz = pos.getZ(i);
    const nx = Math.abs(norm.getX(i));
    const nz = Math.abs(norm.getZ(i));

    if (nz > 0.5) {
      uv.setXY(i, (vx - wallLeft) / tileW, vy / tileH);
    } else if (nx > 0.5) {
      uv.setXY(i, (wallZ - vz) / tileW, vy / tileH);
    } else {
      uv.setXY(i, (vx - wallLeft) / tileW, (wallZ - vz) / tileH);
    }
  }
  uv.needsUpdate = true;
  return geo;
}

/**
 * Creates a sloped brick-on-edge rowlock sill with mortar joints
 */
function fwCreateRowlockSill(grp, x0, x1, yTop, height, wallZ, mat, jointMat) {
  const span = x1 - x0;
  const pitch = 86;
  const count = Math.max(1, Math.round(span / pitch));
  const bw = span / count;
  const depth = 135;

  for (let i = 0; i < count; i++) {
    const bx = x0 + (i + 0.5) * bw;
    const brick = new THREE.Mesh(new THREE.BoxGeometry(bw - 8, height, depth), mat);
    brick.position.set(bx, yTop - height / 2, wallZ - depth / 2 + 22);
    brick.rotation.x = 0.08;
    setShadowFlags(brick, true, true);
    grp.add(brick);
  }
  fwAddBox(grp, span, height - 4, 112, (x0 + x1) / 2, yTop - height / 2 - 2, wallZ - 54, jointMat, false);
}

/**
 * Smooth uniform-arc-length stadium corrugated tank shell + top deck
 */
function fwCreateCorrugatedTankMeshes(tankW, tankH, tankD, creamMat, darkSteelMat) {
  const grp = new THREE.Group();
  const R = tankD / 2; // 490 mm
  const straightHalf = (tankW - tankD) / 2; // 1220 mm
  const L1 = 2 * straightHalf; // 2440 mm
  const L2 = Math.PI * R;      // ~1539.4 mm
  const perim = 2 * L1 + 2 * L2;

  const samplePerimeter = (t) => {
    let d = ((t % 1) + 1) % 1 * perim;
    if (d < L1) {
      return { x: -straightHalf + d, z: R, nx: 0, nz: 1 };
    }
    d -= L1;
    if (d < L2) {
      const th = Math.PI / 2 - d / R;
      return { x: straightHalf + R * Math.cos(th), z: R * Math.sin(th), nx: Math.cos(th), nz: Math.sin(th) };
    }
    d -= L2;
    if (d < L1) {
      return { x: straightHalf - d, z: -R, nx: 0, nz: -1 };
    }
    d -= L1;
    const th = -Math.PI / 2 - d / R;
    return { x: -straightHalf + R * Math.cos(th), z: R * Math.sin(th), nx: Math.cos(th), nz: Math.sin(th) };
  };

  const segU = 64;
  const segV = 84;
  const ribs = 28;
  const amp = 10.5;

  const positions = new Float32Array((segU + 1) * (segV + 1) * 3);
  const uvs = new Float32Array((segU + 1) * (segV + 1) * 2);
  const indices = [];

  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV;
    const y = v * tankH;
    const envBot = THREE.MathUtils.smoothstep(y, 18, 85);
    const envTop = 1 - THREE.MathUtils.smoothstep(y, tankH - 85, tankH - 18);
    const wave = Math.sin(v * Math.PI * 2 * ribs) * amp * envBot * envTop;

    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU;
      const p = samplePerimeter(u);
      const idx = iv * (segU + 1) + iu;
      positions[idx * 3] = p.x + p.nx * wave;
      positions[idx * 3 + 1] = y;
      positions[idx * 3 + 2] = p.z + p.nz * wave;
      uvs[idx * 2] = u;
      uvs[idx * 2 + 1] = v;
    }
  }

  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * (segU + 1) + iu;
      const b = a + 1;
      const c = (iv + 1) * (segU + 1) + iu;
      const d = c + 1;
      indices.push(a, b, d, a, d, c);
    }
  }

  const shellGeo = new THREE.BufferGeometry();
  shellGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  shellGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  shellGeo.setIndex(indices);
  shellGeo.computeVertexNormals();

  const shellMat = creamMat.clone();
  shellMat.side = THREE.FrontSide;
  const shellMesh = new THREE.Mesh(shellGeo, shellMat);
  setShadowFlags(shellMesh, true, true);
  grp.add(shellMesh);

  // Stadium top deck & rolled rim beads
  const deckShape = new THREE.Shape();
  deckShape.moveTo(-straightHalf, -R);
  deckShape.lineTo(straightHalf, -R);
  deckShape.absarc(straightHalf, 0, R, -Math.PI / 2, Math.PI / 2, false);
  deckShape.lineTo(-straightHalf, R);
  deckShape.absarc(-straightHalf, 0, R, Math.PI / 2, (Math.PI * 3) / 2, false);

  const deckGeo = new THREE.ExtrudeGeometry(deckShape, { depth: 8, bevelEnabled: false, curveSegments: 28 });
  deckGeo.rotateX(-Math.PI / 2);
  const deck = new THREE.Mesh(deckGeo, creamMat);
  deck.position.y = tankH - 8;
  setShadowFlags(deck, true, true);
  grp.add(deck);

  [12, tankH - 6].forEach((by) => {
    const rimGeo = new THREE.ExtrudeGeometry(deckShape, { depth: 20, bevelEnabled: false, curveSegments: 28 });
    rimGeo.rotateX(-Math.PI / 2);
    const rim = new THREE.Mesh(rimGeo, creamMat);
    rim.scale.set(1.004, 1, 1.022);
    rim.position.y = by - 10;
    addEdges(rim, 0x948c7d, 0.25);
    grp.add(rim);
  });

  // 3 vertical sheet-metal rivet seam columns across the front face
  [-780, 0, 780].forEach((rx) => {
    for (let ry = 180; ry < tankH - 120; ry += 210) {
      const rivet = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 5.5, 6, 8), darkSteelMat);
      rivet.rotation.x = Math.PI / 2;
      rivet.position.set(rx, ry, R + 9);
      grp.add(rivet);
    }
  });

  return grp;
}

function fwBuildWoodenGate(grp, x, wallZ, isRight, mats, woodMats, creamMat) {
  const leafDepth = 1480;
  const leafCenterZ = wallZ + 45 + leafDepth / 2;
  const sign = isRight ? -1 : 1;

  if (!isRight) {
    fwAddBox(grp, 65, 1810, 65, x, 905, wallZ + 35, mats.galvPlate, true, 0x334155, 0.35);
    [180, 900, 1580].forEach((ry) => {
      fwAddBox(grp, 42, 72, leafDepth, x + sign * 24, ry, leafCenterZ, woodMats[1], true);
    });
  } else {
    // Cream Colorbond wall jamb channel + dark charcoal steel gate frame
    fwAddBox(grp, 48, 1860, 48, x - 24, 930, wallZ + 26, creamMat, true, 0x64748b, 0.3);
    fwAddBox(grp, 32, 1880, 32, x - 24, 940, wallZ + 56, mats.darkSteel, true);
    fwAddBox(grp, 32, 1880, 32, x - 24, 940, wallZ + leafDepth + 30, mats.darkSteel, true);
    fwAddBox(grp, 32, 1880, 26, x - 24, 940, wallZ + 760, mats.darkSteel, true);
    [180, 960, 1680].forEach((ry) => {
      fwAddBox(grp, 34, 34, leafDepth, x - 24, ry, leafCenterZ, mats.darkSteel, true);
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(28, 5, 8, 18), mats.ldpeBlack);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(x - 45, 990, wallZ + 740);
    grp.add(ring);
    [680, 810].forEach((bz) => {
      fwAddCyl(grp, 7, 7, 260, x - 44, 150, wallZ + bz, mats.ldpeBlack, 'y', 10);
    });
  }

  // 14 individual weathered hardwood palings with narrow daylight gaps
  const palingCount = 14;
  const pitch = leafDepth / palingCount;
  for (let i = 0; i < palingCount; i++) {
    const pz = wallZ + 48 + (i + 0.5) * pitch;
    const h = isRight ? 1890 : 1910;
    const mat = woodMats[i % woodMats.length];
    const px = isRight ? x + 4 : x - 22;
    fwAddBox(grp, 18, h, pitch - 7, px, h / 2, pz, mat, true, 0x6b563e, 0.22);
  }
}

function fwBuildDownpipe(grp, x, botY, topY, wallZ, mats, clipYs) {
  const h = topY - botY;
  fwAddBox(grp, 100, h, 55, x, botY + h / 2, wallZ + 29, mats.pvcPipeWhite, true, 0x94a3b8, 0.28);
  fwAddTube(
    grp,
    [
      new THREE.Vector3(x, topY + 25, wallZ + 605),
      new THREE.Vector3(x, topY - 40, wallZ + 540),
      new THREE.Vector3(x, topY - 190, wallZ + 120),
      new THREE.Vector3(x, topY - 240, wallZ + 29)
    ],
    34,
    mats.pvcPipeWhite,
    18,
    8
  );
  clipYs.forEach((cy) => {
    fwAddBox(grp, 140, 26, 4, x, cy, wallZ + 3, mats.pvcPipeWhite, true, 0x64748b, 0.25);
    fwAddBox(grp, 108, 26, 58, x, cy, wallZ + 29, mats.pvcPipeWhite, true, 0x64748b, 0.25);
  });
}

function fwBuildWindow(grp, wx, wy, ww, wh, wallZ, alumMat, glassMat, frostedMat, splitRatio, awningOpen = false) {
  const winZ = wallZ - 46;
  const fT = 36;
  fwAddBox(grp, ww, fT, 54, wx, wy + wh / 2 - fT / 2, winZ, alumMat, true);
  fwAddBox(grp, ww, fT, 54, wx, wy - wh / 2 + fT / 2, winZ, alumMat, true);
  fwAddBox(grp, fT, wh, 54, wx - ww / 2 + fT / 2, wy, winZ, alumMat, true);
  fwAddBox(grp, fT, wh, 54, wx + ww / 2 - fT / 2, wy, winZ, alumMat, true);

  if (wh > ww) {
    const mY = wy + wh * (splitRatio - 0.5);
    fwAddBox(grp, ww - fT * 2, 30, 44, wx, mY, winZ, alumMat, true);
    const topH = wy + wh / 2 - fT - (mY + 15);
    const botH = mY - 15 - (wy - wh / 2 + fT);
    fwAddBox(grp, ww - fT * 2, topH, 12, wx, mY + 15 + topH / 2, winZ - 4, frostedMat, false);
    fwAddBox(grp, ww - fT * 2, botH, 12, wx, wy - wh / 2 + fT + botH / 2, winZ - 4, glassMat, false);
  } else {
    const mX = wx + ww * (splitRatio - 0.5);
    fwAddBox(grp, 32, wh - fT * 2, 46, mX, wy, winZ, alumMat, true);
    const leftW = mX - 16 - (wx - ww / 2 + fT);
    const rightW = wx + ww / 2 - fT - (mX + 16);
    const leftX = wx - ww / 2 + fT + leftW / 2;
    const rightX = mX + 16 + rightW / 2;

    const sashGrp = new THREE.Group();
    sashGrp.position.set(leftX, wy + (wh - fT * 2) / 2, winZ);
    if (awningOpen) sashGrp.rotation.x = -0.16;
    const sH = wh - fT * 2;
    fwAddBox(sashGrp, leftW, sH, 14, 0, -sH / 2, 0, frostedMat, false);
    fwAddBox(sashGrp, leftW, 24, 24, 0, -12, 2, alumMat, true);
    fwAddBox(sashGrp, leftW, 24, 24, 0, -sH + 12, 2, alumMat, true);
    fwAddBox(sashGrp, 24, sH, 24, -leftW / 2 + 12, -sH / 2, 2, alumMat, true);
    fwAddBox(sashGrp, 24, sH, 24, leftW / 2 - 12, -sH / 2, 2, alumMat, true);
    grp.add(sashGrp);

    fwAddBox(grp, rightW, wh - fT * 2, 12, rightX, wy, winZ - 4, glassMat, false);
  }
}

export function buildFullWallEnvironment(grp, mats, brickTex, brickBumpTex) {
  if (!extState.showFullWall) {
    return { callouts: [] };
  }

  const wallZ = EXT_M.wallFaceZ; // -45.5
  const wallLeft = -15560;
  const wallRight = 5100;
  const wallCenterX = (wallLeft + wallRight) / 2; // -5,230 mm
  const wallH = 5418; // 63 courses @ 86 mm
  const wallT = EXT_M.wallThick; // 110 mm

  const fwBrickMap = brickTex.clone();
  fwBrickMap.needsUpdate = true;
  fwBrickMap.repeat.set(1, 1);

  const fwBrickBump = brickBumpTex ? brickBumpTex.clone() : null;
  if (fwBrickBump) {
    fwBrickBump.needsUpdate = true;
    fwBrickBump.repeat.set(1, 1);
  }

  const brickMat = extState.brickMode === 'wireframe'
    ? new THREE.MeshBasicMaterial({ color: 0x94a3b8, wireframe: true, transparent: true, opacity: 0.35 })
    : new THREE.MeshStandardMaterial({
        map: fwBrickMap,
        bumpMap: fwBrickBump,
        bumpScale: 4.5,
        roughness: 0.88,
        metalness: 0.02
      });

  const concreteMat = new THREE.MeshStandardMaterial({ map: fwGetConcreteTex(), roughness: 0.92, metalness: 0.02 });
  const yardMat = new THREE.MeshStandardMaterial({ color: 0x4c5443, roughness: 0.96, metalness: 0.01 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x2f3640, roughness: 0.56, metalness: 0.25 });
  const fasciaMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.42, metalness: 0.38 });
  const soffitMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.78, metalness: 0.02 });
  const jointMat = new THREE.MeshStandardMaterial({ color: 0x4b3b2c, roughness: 0.95 });
  const mortarMat = new THREE.MeshStandardMaterial({ color: 0xd9d3c7, roughness: 0.92 });
  const interiorMat = new THREE.MeshStandardMaterial({ color: 0x161b24, roughness: 0.96 });
  const creamTankMat = new THREE.MeshStandardMaterial({ color: 0xe8e1d5, roughness: 0.42, metalness: 0.14 });
  const acCreamMat = new THREE.MeshStandardMaterial({ color: 0xe6e0d4, roughness: 0.44, metalness: 0.16 });
  const paperbarkMat = new THREE.MeshStandardMaterial({ color: 0xc9c2b4, roughness: 0.46, metalness: 0.14 });
  const alumMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.34, metalness: 0.48 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x3b638c, roughness: 0.14, metalness: 0.42, transparent: true, opacity: 0.56 });
  const frostedMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.48, metalness: 0.08, transparent: true, opacity: 0.78 });
  const nbnGreyMat = new THREE.MeshStandardMaterial({ color: 0xc8ced6, roughness: 0.52, metalness: 0.06 });
  const foamPipeMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.88, metalness: 0.02 });
  const blueFinMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.45, metalness: 0.55 });
  const blueMdpeMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.42, metalness: 0.05 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4a24e, roughness: 0.36, metalness: 0.82 });
  const tapeMat = new THREE.MeshStandardMaterial({ color: 0xa1a7b0, roughness: 0.35, metalness: 0.55 });
  const redLedMat = new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 0.8 });

  const woodTex = fwGetWoodTex();
  const woodMats = [0xf2ece2, 0xe6ddd0, 0xddd2c2, 0xd2c5b3].map((tint) =>
    new THREE.MeshStandardMaterial({ map: woodTex, color: tint, roughness: 0.84, metalness: 0.02 })
  );

  // =========================================================================
  // 1. 2-Storey Extruded Brick Wall with 4 Recessed Openings + Returns
  // =========================================================================
  if (extState.brickMode !== 'hidden') {
    const wallGeo = fwCreateBrickWallGeo(wallLeft, wallRight, wallH, wallT, wallZ);
    const wallMesh = new THREE.Mesh(wallGeo, brickMat);
    setShadowFlags(wallMesh, true, true);
    grp.add(wallMesh);

    const retMap = brickTex.clone();
    retMap.needsUpdate = true;
    retMap.repeat.set(2400 / 960, wallH / 1032);
    const retMat = extState.brickMode === 'wireframe'
      ? brickMat
      : new THREE.MeshStandardMaterial({ map: retMap, roughness: 0.88, metalness: 0.02 });

    [wallLeft + wallT / 2, wallRight - wallT / 2].forEach((rx) => {
      const ret = new THREE.Mesh(new THREE.BoxGeometry(wallT, wallH, 2400), retMat);
      ret.position.set(rx, wallH / 2, wallZ - wallT - 1200);
      setShadowFlags(ret, true, true);
      grp.add(ret);
    });

    // 4 Vertical Brick Expansion Joints (EJ #1 .. EJ #4)
    [
      [-11750, 0, wallH],
      [-7870, 2236, wallH],
      [-2360, 0, 1118],
      [-2360, 1548, 4988],
      [1970, 0, wallH]
    ].forEach(([jx, jy0, jy1]) => {
      fwAddBox(grp, 12, jy1 - jy0, 4, jx, (jy0 + jy1) / 2, wallZ + 0.8, jointMat, false);
    });

    // Rowlock sills under laundry door & recessed windows
    const sillBrickMat = new THREE.MeshStandardMaterial({ color: 0xc98057, roughness: 0.88, metalness: 0.02 });
    fwCreateRowlockSill(grp, -7870, -6970, 172, 172, wallZ, sillBrickMat, mortarMat);
    fwCreateRowlockSill(grp, -2360, -560, 1118, 172, wallZ, sillBrickMat, mortarMat);
    fwCreateRowlockSill(grp, -6020, -5420, 4170, 86, wallZ, sillBrickMat, mortarMat);
  }

  // Dark room backing behind all 4 openings
  [
    [-7420, 1204, 960, 2120],
    [-5720, 4792, 660, 1300],
    [-1460, 1333, 1860, 490],
    [-1160, 5201, 2460, 460]
  ].forEach(([ix, iy, iw, ih]) => {
    fwAddBox(grp, iw, ih, 8, ix, iy, wallZ - wallT - 12, interiorMat, false);
  });

  // =========================================================================
  // 2. Roof Eave, Lined Soffit, Colorbond Fascia, Quad Gutter & Pitched Roof
  // =========================================================================
  const eaveLeft = wallLeft - 600;
  const eaveRight = wallRight + 600;
  const eaveW = eaveRight - eaveLeft;
  const eaveCenterX = (eaveLeft + eaveRight) / 2;

  fwAddBox(grp, eaveW, 25, 650, eaveCenterX, wallH + 12.5, wallZ + 275, soffitMat, false);
  for (let sx = eaveLeft + 1200; sx < eaveRight; sx += 1200) {
    fwAddBox(grp, 5, 4, 650, sx, wallH - 1, wallZ + 275, mats.darkSteel, false);
  }
  fwAddBox(grp, eaveW, 192, 24, eaveCenterX, wallH + 96, wallZ + 595, fasciaMat, true, 0x1e293b, 0.35);
  fwAddBox(grp, eaveW + 40, 105, 115, eaveCenterX, wallH + 135, wallZ + 655, fasciaMat, true, 0x1e293b, 0.35);
  [eaveLeft + 12, eaveRight - 12].forEach((bx) => {
    fwAddBox(grp, 24, 192, 3100, bx, wallH + 96, wallZ - 950, fasciaMat, true);
  });
  const roofSlope = new THREE.Mesh(new THREE.BoxGeometry(eaveW, 60, 3200), roofMat);
  roofSlope.position.set(eaveCenterX, wallH + 740, wallZ - 850);
  roofSlope.rotation.x = 0.36;
  setShadowFlags(roofSlope, true, true);
  grp.add(roofSlope);

  // =========================================================================
  // 3. Full Concrete Side-Path Slab & Tape-Measured 1,330 mm Longitudinal Joint
  // =========================================================================
  const slabW = 22800;
  const slabD = 2200;
  const slabCenterX = wallCenterX;
  fwAddBox(grp, slabW, 80, slabD, slabCenterX, -40, wallZ + slabD / 2, concreteMat, false);
  // Tape-measured longitudinal saw-cut expansion joint at 1,330 mm from brick wall
  fwAddBox(grp, slabW, 2, 10, slabCenterX, 0.5, wallZ + 1330, jointMat, false);
  // Transverse concrete joints (matching tank curve & slab bays)
  [530, 4050, -1470, -3470, -5470, -7470, -9470, -11470, -13470, -15470].forEach((jx) => {
    fwAddBox(grp, 10, 2, slabD, jx, 0.5, wallZ + slabD / 2, jointMat, false);
  });
  // Outer earth/gravel/lawn verge beyond concrete path
  fwAddBox(grp, slabW + 18000, 40, 18000, slabCenterX, -24, wallZ + slabD + 9000, yardMat, false);

  // =========================================================================
  // 4. Wooden Gates (Left @ -14,710, Right @ +5,100)
  // =========================================================================
  fwBuildWoodenGate(grp, -14710, wallZ, false, mats, woodMats, creamTankMat);
  fwBuildWoodenGate(grp, 5100, wallZ, true, mats, woodMats, creamTankMat);

  // =========================================================================
  // 5. 3x Rectangular White Downpipes + Stormwater Collar & Tank Inlet
  // =========================================================================
  fwBuildDownpipe(grp, -15070, 0, wallH, wallZ, mats, [1200, 2600, 4000]);
  fwBuildDownpipe(grp, -11810, 120, wallH, wallZ, mats, [1200, 2600, 4000]);
  fwAddCyl(grp, 52, 52, 130, -11810, 65, wallZ + 29, mats.pvcPipeWhite, 'y', 20, true);
  fwBuildDownpipe(grp, 4790, 2390, wallH, wallZ, mats, [2520, 3800, 5000]);

  // Downpipe #3 adaptor shoe -> Ø90 mm horizontal PVC inlet pipe to tank strainer (+3,450)
  fwAddBox(grp, 114, 110, 68, 4790, 2345, wallZ + 34, mats.pvcPipeWhite, true);
  fwAddCyl(grp, 52, 52, 100, 4790, 2300, wallZ + 45, mats.pvcPipeWhite, 'y', 18);
  fwAddCyl(grp, 45, 45, 1360, 4120, 2300, wallZ + 58, mats.pvcPipeWhite, 'x', 20);
  [4350, 3750].forEach((cx) => {
    fwAddBox(grp, 18, 125, 12, cx, 2300, wallZ + 6, mats.pvcPipeWhite, true);
    fwAddCyl(grp, 49, 49, 22, cx, 2300, wallZ + 58, mats.pvcPipeWhite, 'x', 18);
  });
  fwAddTube(
    grp,
    [
      new THREE.Vector3(3460, 2300, wallZ + 58),
      new THREE.Vector3(3450, 2295, wallZ + 310),
      new THREE.Vector3(3450, 2260, wallZ + 480),
      new THREE.Vector3(3450, 2150, wallZ + 520)
    ],
    45,
    mats.pvcPipeWhite,
    22,
    14
  );

  // =========================================================================
  // 6. NBN Box (-13,360, Y=774..1032) & Copper Stub (-14,350)
  // =========================================================================
  fwAddBox(grp, 210, 258, 105, -13360, 903, wallZ + 52.5, nbnGreyMat, true);
  fwAddBox(grp, 198, 246, 22, -13360, 903, wallZ + 108, nbnGreyMat, true);
  for (let r = 0; r < 6; r++) {
    fwAddBox(grp, 8, 180, 12, -13468, 903, wallZ + 30 + r * 14, mats.darkSteel, false);
  }
  const nbnTex = fwGetCanvasBadge('nbn', 256, 128, (g, w, h) => {
    g.fillStyle = '#dce1e7';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#334155';
    g.font = 'bold 54px Inter, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('nbn', w / 2, h / 2);
  });
  const nbnLogo = new THREE.Mesh(new THREE.PlaneGeometry(110, 55), new THREE.MeshBasicMaterial({ map: nbnTex }));
  nbnLogo.position.set(-13360, 933, wallZ + 120);
  grp.add(nbnLogo);
  fwAddCyl(grp, 14, 14, 774, -13360, 387, wallZ + 18, nbnGreyMat, 'y', 14);
  [260, 540].forEach((sy) => fwAddBox(grp, 52, 16, 26, -13360, sy, wallZ + 13, mats.galvPlate, true));
  // Garden copper stub pipe
  fwAddCyl(grp, 12, 12, 85, -14350, 260, wallZ + 42, brassMat, 'z', 14);
  fwAddCyl(grp, 16, 16, 18, -14350, 260, wallZ + 85, mats.galvPlate, 'z', 6);

  // =========================================================================
  // 7. Twin-Fan AC Condenser (-11,320) & Isolator (-10,480)
  // =========================================================================
  const acX = -11320;
  const acZ = wallZ + 330;
  [-11840, -10800].forEach((fx) => {
    fwAddBox(grp, 90, 35, 460, fx, 17.5, acZ, mats.ldpeBlack, true);
  });
  fwAddBox(grp, 1320, 825, 480, acX, 447.5, acZ, acCreamMat, true);
  fwAddBox(grp, 1240, 740, 40, acX, 445, acZ + 225, mats.ldpeBlack, false);
  for (let i = 0; i < 24; i++) {
    const ly = 95 + i * 30.5;
    const slat = new THREE.Mesh(new THREE.BoxGeometry(1240, 10, 24), acCreamMat);
    slat.position.set(acX, ly, acZ + 244);
    slat.rotation.x = 0.28;
    setShadowFlags(slat, true, true);
    grp.add(slat);
  }
  [-11610, -11030].forEach((fx) => {
    fwAddCyl(grp, 220, 220, 10, fx, 861, acZ, mats.ldpeBlack, 'y', 28);
    [80, 140, 200].forEach((rr) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(rr, 3.5, 6, 28), mats.ldpeBlack);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(fx, 868, acZ);
      grp.add(ring);
    });
    for (let s = 0; s < 4; s++) {
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(430, 5, 5), mats.ldpeBlack);
      spoke.position.set(fx, 868, acZ);
      spoke.rotation.y = (s * Math.PI) / 4;
      grp.add(spoke);
    }
  });
  fwAddBox(grp, 95, 135, 75, -10480, 860, wallZ + 37.5, nbnGreyMat, true);
  fwAddCyl(grp, 22, 22, 18, -10480, 860, wallZ + 82, alumMat, 'z', 14);
  fwAddTube(
    grp,
    [
      new THREE.Vector3(-10660, 620, acZ - 140),
      new THREE.Vector3(-10540, 670, wallZ + 80),
      new THREE.Vector3(-10480, 690, wallZ + 4)
    ],
    18,
    alumMat,
    14,
    8
  );

  // =========================================================================
  // 8. Glazed Laundry Door (-7,870 .. -6,970) & Twin Spotlight (-6,610)
  // =========================================================================
  const doorX = -7420;
  const doorZ = wallZ - 42;
  fwAddBox(grp, 900, 28, 120, doorX, 186, wallZ - 10, mats.stainless, true);
  fwAddBox(grp, 42, 2064, 56, doorX - 429, 1204, doorZ, alumMat, true);
  fwAddBox(grp, 42, 2064, 56, doorX + 429, 1204, doorZ, alumMat, true);
  fwAddBox(grp, 900, 42, 56, doorX, 2215, doorZ, alumMat, true);
  fwAddBox(grp, 900, 32, 56, doorX, 212, doorZ, alumMat, true);
  fwAddBox(grp, 82, 1980, 38, doorX - 367, 1204, doorZ + 4, alumMat, true);
  fwAddBox(grp, 82, 1980, 38, doorX + 367, 1204, doorZ + 4, alumMat, true);
  fwAddBox(grp, 816, 110, 38, doorX, 275, doorZ + 4, alumMat, true);
  fwAddBox(grp, 816, 85, 38, doorX, 2152, doorZ + 4, alumMat, true);
  fwAddBox(grp, 652, 1780, 12, doorX, 1218, doorZ + 2, glassMat, false);
  for (let sq = -2; sq <= 2; sq++) {
    fwAddBox(grp, 36, 36, 14, doorX + sq * 96, 980, doorZ + 3, frostedMat, false);
  }
  fwAddCyl(grp, 26, 26, 45, doorX - 367, 1050, doorZ + 38, mats.chrome, 'z', 16);
  fwAddCyl(grp, 42, 42, 36, -6610, 2280, wallZ + 18, alumMat, 'z', 16);
  [-55, 55].forEach((dx) => {
    const head = new THREE.Mesh(new THREE.CylinderGeometry(30, 30, 110, 16), alumMat);
    head.position.set(-6610 + dx, 2285, wallZ + 70);
    head.rotation.x = 1.05;
    head.rotation.z = dx > 0 ? -0.35 : 0.35;
    setShadowFlags(head, true, true);
    grp.add(head);
  });

  // =========================================================================
  // 9. 3x Recessed Aluminium Windows
  // =========================================================================
  fwBuildWindow(grp, -5720, 4792, 600, 1244, wallZ, alumMat, glassMat, frostedMat, 0.48, false);
  fwBuildWindow(grp, -1460, 1333, 1800, 430, wallZ, alumMat, glassMat, frostedMat, 0.33, true);
  fwBuildWindow(grp, -1160, 5201, 2400, 426, wallZ, alumMat, glassMat, frostedMat, 0.50, false);

  // =========================================================================
  // 10. Reclaim Energy CO2 Hot Water System (Heat Pump + Cylinder + Controller)
  // =========================================================================
  const hpX = -5345;
  const hpY = 1539; // Courses 14..22 (1,204 .. 1,874 mm)
  const hpZ = wallZ + 235;
  [-5665, -5025].forEach((bx) => {
    fwAddBox(grp, 45, 340, 16, bx, 1260, wallZ + 8, acCreamMat, true);
    fwAddBox(grp, 45, 22, 360, bx, 1190, wallZ + 180, acCreamMat, true);
  });
  fwAddBox(grp, 850, 670, 310, hpX, hpY, hpZ, acCreamMat, true);
  fwAddBox(grp, 32, 560, 240, hpX - 418, hpY, hpZ, blueFinMat, false);
  for (let s = 0; s < 10; s++) {
    fwAddBox(grp, 12, 14, 260, hpX - 428, hpY - 250 + s * 55, hpZ, acCreamMat, false);
  }
  fwAddCyl(grp, 240, 240, 12, hpX - 90, hpY, hpZ + 153, mats.ldpeBlack, 'z', 28);
  [70, 125, 180, 232].forEach((rr) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(rr, 4, 6, 28), acCreamMat);
    ring.position.set(hpX - 90, hpY, hpZ + 161);
    grp.add(ring);
  });
  for (let s = 0; s < 4; s++) {
    const sp = new THREE.Mesh(new THREE.BoxGeometry(470, 6, 6), acCreamMat);
    sp.position.set(hpX - 90, hpY, hpZ + 161);
    sp.rotation.z = (s * Math.PI) / 4;
    grp.add(sp);
  }
  const reclaimTex = fwGetCanvasBadge('reclaim', 256, 72, (g, w, h) => {
    g.fillStyle = '#f8fafc';
    g.fillRect(0, 0, w, h);
    const grad = g.createLinearGradient(14, 14, 54, 58);
    grad.addColorStop(0, '#ec4899');
    grad.addColorStop(0.5, '#6366f1');
    grad.addColorStop(1, '#06b6d4');
    g.fillStyle = grad;
    g.beginPath();
    g.arc(34, 36, 18, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#0f172a';
    g.font = 'bold 28px Inter, sans-serif';
    g.textBaseline = 'middle';
    g.fillText('RECLAIM', 64, 32);
    g.font = '600 13px Inter, sans-serif';
    g.fillStyle = '#64748b';
    g.fillText('ENERGY', 66, 54);
  });
  const hpBadge = new THREE.Mesh(new THREE.PlaneGeometry(190, 54), new THREE.MeshBasicMaterial({ map: reclaimTex }));
  hpBadge.position.set(hpX + 260, hpY + 170, hpZ + 157);
  grp.add(hpBadge);

  // Under-heat-pump isolator, double GPO, & brass tap
  fwAddBox(grp, 95, 130, 75, -5280, 925, wallZ + 37.5, nbnGreyMat, true);
  fwAddBox(grp, 125, 86, 62, -5110, 965, wallZ + 31, nbnGreyMat, true);
  fwAddCyl(grp, 12, 12, 95, -5440, 720, wallZ + 48, brassMat, 'z', 14);
  fwAddCyl(grp, 10, 10, 65, -5440, 690, wallZ + 86, brassMat, 'y', 12);

  // Tall Reclaim Storage Cylinder (-4,540, Y=50..1,720) on concrete plinth paver
  const cylX = -4540;
  const cylZ = wallZ + 380;
  fwAddBox(grp, 680, 50, 680, cylX, 25, cylZ, concreteMat, true);
  fwAddCyl(grp, 320, 320, 1640, cylX, 870, cylZ, paperbarkMat, 'y', 32, true);
  fwAddCyl(grp, 324, 324, 35, cylX, 1702.5, cylZ, mats.darkSteel, 'y', 32);
  fwAddBox(grp, 125, 195, 55, cylX, 440, cylZ + 320, nbnGreyMat, true);
  const cylBadge = new THREE.Mesh(
    new THREE.CylinderGeometry(322, 322, 110, 24, 1, true, -0.34, 0.68),
    new THREE.MeshBasicMaterial({ map: reclaimTex })
  );
  cylBadge.position.set(cylX, 1480, cylZ);
  grp.add(cylBadge);

  // Clean horizontal + vertical foam-insulated flow/return pipes between heat pump & tank
  fwAddTube(
    grp,
    [
      new THREE.Vector3(hpX + 425, 1360, hpZ),
      new THREE.Vector3(cylX - 240, 1360, cylZ + 240),
      new THREE.Vector3(cylX - 70, 1360, cylZ + 322)
    ],
    22,
    foamPipeMat,
    20,
    10
  );
  fwAddTube(
    grp,
    [
      new THREE.Vector3(hpX + 425, 1280, hpZ - 40),
      new THREE.Vector3(cylX - 285, 1255, cylZ + 215),
      new THREE.Vector3(cylX - 285, 760, cylZ + 235),
      new THREE.Vector3(cylX - 275, 255, cylZ + 245),
      new THREE.Vector3(cylX - 110, 240, cylZ + 322)
    ],
    22,
    foamPipeMat,
    28,
    10
  );

  // Reclaim Digital Wall Controller (-3,340, Y=774..974) + glowing red LED + twin sensor wires
  fwAddBox(grp, 165, 200, 55, -3340, 874, wallZ + 27.5, alumMat, true);
  fwAddBox(grp, 105, 42, 6, -3340, 924, wallZ + 56, redLedMat, false);
  [0, 1].forEach((wi) => {
    fwAddTube(
      grp,
      [
        new THREE.Vector3(-3365 + wi * 38, 774, wallZ + 24),
        new THREE.Vector3(-3600, 680 - wi * 40, wallZ + 45),
        new THREE.Vector3(cylX + 300, 610 - wi * 30, cylZ)
      ],
      4.5,
      mats.ldpeBlack,
      18,
      6
    );
  });

  // =========================================================================
  // 11. Embedded Ø90 mm PVC Conduit Opening (X = -560)
  // =========================================================================
  const condX = -560;
  const condZ = wallZ + 65; // +19.5 mm (clean rear chase behind chemCabZ0=+80 mm)
  const condPts = [
    new THREE.Vector2(41, 0),
    new THREE.Vector2(45, 0),
    new THREE.Vector2(45, 82),
    new THREE.Vector2(41, 82),
    new THREE.Vector2(41, 0)
  ];
  const condShell = new THREE.Mesh(new THREE.LatheGeometry(condPts, 28), mats.pvcPipeWhite);
  condShell.position.set(condX, 0, condZ);
  setShadowFlags(condShell, true, true);
  grp.add(condShell);
  fwAddCyl(grp, 40.5, 40.5, 16, condX, 8, condZ, mats.ldpeBlack, 'y', 20);
  fwAddCyl(grp, 46.5, 46.5, 26, condX, 68, condZ, tapeMat, 'y', 24);
  const hydroStripeMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.35 });
  [
    { px: condX - 16, pz: condZ + 8, pipeH: 440, r: 7.5,  couplerR: 11.5, stripe: hydroStripeMat }, // Left 15 mm metric poly -> 1,000 L hydroponic reservoir
    { px: condX + 16, pz: condZ - 6, pipeH: 320, r: 12.5, couplerR: 18.0, stripe: blueMdpeMat }     // Right 25 mm metric poly (10k tank -> 800 L tactical tank)
  ].forEach(({ px, pz, pipeH, r, couplerR, stripe }) => {
    fwAddCyl(grp, r, r, pipeH, px, pipeH / 2, pz, mats.ldpeBlack, 'y', 16);
    const stripeH = Math.max(40, pipeH - 110);
    fwAddBox(grp, r > 10 ? 3.5 : 2.5, stripeH, 1.6, px, 86 + stripeH / 2, pz + r - 0.3, stripe, false);
    fwAddCyl(grp, couplerR, couplerR, 30, px, pipeH, pz, mats.ldpeBlack, 'y', 16);
  });

  // =========================================================================
  // 12. Slimline Corrugated 10,000L Water Tank (X = +530 .. +3,950, D = 980 mm)
  // =========================================================================
  const tankW = 3420;
  const tankH = 2150;
  const tankD = 980;
  const tankX = 2240;
  const tankZ = wallZ + 540; // +494.5 mm (wall gap = 50 mm, front = wallZ + 1030 mm)
  const tankGrp = fwCreateCorrugatedTankMeshes(tankW, tankH, tankD, creamTankMat, mats.darkSteel);
  tankGrp.position.set(tankX, 0, tankZ);
  grp.add(tankGrp);

  // Top black circular leaf strainer collar + stainless mesh disc
  fwAddCyl(grp, 205, 205, 48, 3450, tankH + 10, wallZ + 520, mats.ldpeBlack, 'y', 28);
  fwAddCyl(grp, 182, 182, 6, 3450, tankH + 26, wallZ + 520, mats.darkSteel, 'y', 24);

  // Ø90 mm PVC Overflow assembly: exits upper right-rear -> clear drop at X=+4,090 -> slab drain at +4,860
  fwAddCyl(grp, 56, 56, 85, 3900, 2060, wallZ + 165, mats.pvcPipeWhite, 'x', 20);
  fwAddTube(
    grp,
    [
      new THREE.Vector3(3900, 2060, wallZ + 165),
      new THREE.Vector3(4090, 2060, wallZ + 95),
      new THREE.Vector3(4090, 1980, wallZ + 95),
      new THREE.Vector3(4090, 305, wallZ + 95),
      new THREE.Vector3(4160, 305, wallZ + 95),
      new THREE.Vector3(4800, 305, wallZ + 95),
      new THREE.Vector3(4860, 240, wallZ + 95),
      new THREE.Vector3(4860, 0, wallZ + 95)
    ],
    45,
    mats.pvcPipeWhite,
    40,
    14
  );
  // Flush white Ø100 mm PVC inspection cap in slab beside right tank curve
  fwAddCyl(grp, 52, 52, 12, 4220, 6, wallZ + 650, mats.pvcPipeWhite, 'y', 20, true);

  // Above-tank wall fixtures: single weatherproof GPO + twin stubs (+1,360) & exhaust vent (+3,020)
  fwAddBox(grp, 115, 75, 65, 1360, 2580, wallZ + 32.5, nbnGreyMat, true);
  fwAddCyl(grp, 12, 12, 55, 1325, 2440, wallZ + 27, brassMat, 'z', 12);
  fwAddCyl(grp, 12, 12, 55, 1395, 2440, wallZ + 27, brassMat, 'z', 12);
  fwAddTube(
    grp,
    [
      new THREE.Vector3(1325, 2440, wallZ + 52),
      new THREE.Vector3(1360, 2395, wallZ + 82),
      new THREE.Vector3(1395, 2440, wallZ + 52)
    ],
    7,
    mats.stainless,
    12,
    8
  );

  // Square white louvred exhaust vent
  fwAddBox(grp, 180, 180, 18, 3020, 2580, wallZ + 9, alumMat, true);
  for (let l = 0; l < 6; l++) {
    fwAddBox(grp, 144, 12, 12, 3020, 2515 + l * 26, wallZ + 20, mats.darkSteel, false);
  }

  return {
    callouts: [
      { pos: new THREE.Vector3(-15070, 3600, wallZ + 80), offsetY: 750, label: 'DOWNPIPE #1', color: '#cbd5e1' },
      { pos: new THREE.Vector3(-14710, 1920, wallZ + 700), offsetY: 560, label: 'LEFT GATE', color: '#facc15' },
      { pos: new THREE.Vector3(-13360, 1060, wallZ + 120), offsetY: 620, label: 'NBN BOX (PCD)', color: '#38bdf8' },
      { pos: new THREE.Vector3(-11810, 3400, wallZ + 80), offsetY: 750, label: 'DOWNPIPE #2', color: '#cbd5e1' },
      { pos: new THREE.Vector3(-11320, 880, acZ), offsetY: 560, offsetX: 350, label: 'TWIN-FAN AC + ISOLATOR', color: '#38bdf8' },
      { pos: new THREE.Vector3(-7420, 2240, wallZ + 80), offsetY: 680, label: 'LAUNDRY DOOR', color: '#94a3b8' },
      { pos: new THREE.Vector3(-6610, 3200, wallZ + 120), offsetY: 640, offsetX: 200, label: 'SECURITY SPOTLIGHT', color: '#fde047' },
      { pos: new THREE.Vector3(-5720, 4650, wallZ + 80), offsetY: 480, label: 'HIGH VERT. WINDOW', color: '#94a3b8' },
      { pos: new THREE.Vector3(-4950, 1920, cylZ), offsetY: 560, label: 'RECLAIM CO2 HWS', color: '#fb923c' },
      { pos: new THREE.Vector3(-3340, 974, wallZ + 80), offsetY: 620, label: 'HWS CONTROLLER', color: '#fb923c' },
      { pos: new THREE.Vector3(-1460, 1548, wallZ + 80), offsetY: 540, offsetX: -260, label: 'LOW WINDOW', color: '#94a3b8' },
      { pos: new THREE.Vector3(-1160, 4988, wallZ + 80), offsetY: 540, label: 'HIGH EAVE WINDOW', color: '#94a3b8' },
      { pos: new THREE.Vector3(0, 3070, 180), offsetY: 640, label: 'PUMP MOUNT + GRILLSKÄR (2.7m STRUT)', color: '#facc15' },
      { pos: new THREE.Vector3(-560, 40, condZ), offsetY: -460, label: 'Ø90 CONDUIT (15mm HYDRO + 25mm 800L)', color: '#34d399' },
      { pos: new THREE.Vector3(1360, 2610, wallZ + 80), offsetY: 980, offsetX: 320, label: 'GPO + MAINS AIR-GAP BREAK', color: '#fb923c' },
      { pos: new THREE.Vector3(2240, 2180, tankZ), offsetY: 540, label: '10,000L TANK (H=2,150mm)', color: '#38bdf8' },
      { pos: new THREE.Vector3(3020, 2670, wallZ + 80), offsetY: 960, offsetX: 200, label: 'EXHAUST VENT', color: '#cbd5e1' },
      { pos: new THREE.Vector3(4120, 1450, wallZ + 120), offsetY: 580, offsetX: 180, label: 'TANK OVERFLOW', color: '#34d399' },
      { pos: new THREE.Vector3(4790, 3550, wallZ + 80), offsetY: 720, label: 'DOWNPIPE #3', color: '#cbd5e1' },
      { pos: new THREE.Vector3(5000, 1920, wallZ + 700), offsetY: 420, offsetX: 520, label: 'RIGHT GATE', color: '#facc15' }
    ]
  };
}
