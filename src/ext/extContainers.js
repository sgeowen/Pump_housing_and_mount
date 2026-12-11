import * as THREE from 'three';
import { EXT_M, getContainers } from './extConstants.js';
import { extState } from './extState.js';
import { UNIT_COLORS } from '../config/constants.js';
import { addEdges, setShadowFlags } from '../three/geometry.js';

const _volTexCache = new Map();
function getVolumeMarkerTexture(spec, unitColorHex) {
  const key = `${spec.id}_${spec.vol}_${spec.h}_${spec.kind}`;
  if (_volTexCache.has(key)) return _volTexCache.get(key);

  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 256, 512);

  const hexStr = '#' + unitColorHex.toString(16).padStart(6, '0');
  g.fillStyle = 'rgba(15, 23, 42, 0.88)';
  g.strokeStyle = hexStr;
  g.lineWidth = 5;
  g.beginPath();
  g.roundRect(18, 22, 220, 92, 16);
  g.fill();
  g.stroke();

  g.fillStyle = '#f8fafc';
  g.font = 'bold 42px "JetBrains Mono", monospace';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(`${spec.vol} L`, 128, 56);

  g.fillStyle = '#cbd5e1';
  g.font = 'bold 21px "Inter", sans-serif';
  const tag = spec.kind === 'bucket' ? `BUCKET B${spec.id + 1}` : `DRUM C${spec.id + 1}`;
  g.fillText(tag, 128, 94);

  g.strokeStyle = 'rgba(15, 23, 42, 0.92)';
  g.fillStyle = 'rgba(15, 23, 42, 0.95)';
  g.lineWidth = 4;
  g.font = 'bold 22px "JetBrains Mono", monospace';
  g.textAlign = 'left';

  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const frac = i / steps;
    const y = 472 - frac * 315;
    const tickVol = +(spec.vol * frac).toFixed(1);
    const tickW = i % 2 === 0 ? 44 : 26;
    g.beginPath();
    g.moveTo(64, y);
    g.lineTo(64 + tickW, y);
    g.stroke();
    if (i > 0 && i % 2 === 0) {
      g.fillText(`${tickVol}L`, 116, y + 2);
    }
  }

  g.beginPath();
  g.moveTo(64, 157);
  g.lineTo(64, 472);
  g.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  _volTexCache.set(key, tex);
  return tex;
}

/**
 * Builds either a tapered 20 L HDPE bucket with a side-shoulder 90° dry-break QD
 * (adds 0 mm above the 385 mm lid so buckets slide out cleanly under the GRILLSKÄR shelf/worktop)
 * + flush breather pinhole valve, or a 5 L HDPE container with screw cap + breather + top barb.
 */
function createHdpeVessel(spec, fillRatio, portAngleRad, mats) {
  const grp = new THREE.Group();
  const isBucket = spec.kind === 'bucket';
  const rTop = spec.dia / 2;
  const rBot = spec.diaBot ? spec.diaBot / 2 : rTop;
  const h = spec.h;
  const unitColor = UNIT_COLORS[spec.id % UNIT_COLORS.length];

  const hdpeMat = new THREE.MeshPhysicalMaterial({
    color: isBucket ? 0xf1f5f9 : 0xe2e8f0,
    roughness: 0.36,
    metalness: 0.02,
    clearcoat: 0.2,
    transparent: true,
    opacity: 0.72,
    depthWrite: false
  });

  if (isBucket) {
    const bodyH = h - 14;
    const body = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, bodyH, 28), hdpeMat);
    body.position.y = bodyH / 2;
    addEdges(body, 0x94a3b8, 0.35);
    grp.add(body);

    const rim = new THREE.Mesh(new THREE.CylinderGeometry(rTop + 5, rTop + 5, 16, 28), hdpeMat);
    rim.position.y = bodyH - 8;
    addEdges(rim, 0x64748b, 0.35);
    grp.add(rim);

    const lidMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.38, metalness: 0.05 });
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(rTop + 7, rTop + 7, 14, 28), lidMat);
    lid.position.y = h - 7;
    addEdges(lid, 0x64748b, 0.4);
    grp.add(lid);

    // Flush 2 mm lid breather check-valve disc (prevents vacuum collapse during pumping)
    const breather = new THREE.Mesh(
      new THREE.CylinderGeometry(7, 7, 2.2, 14),
      new THREE.MeshStandardMaterial({ color: unitColor, roughness: 0.4 })
    );
    breather.position.set(0, h + 1.1, 0);
    grp.add(breather);

    // Wire bail handle resting neatly within rim envelope
    const bailCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-rTop - 4, bodyH - 8, 0),
      new THREE.Vector3(-rTop * 0.72, bodyH - 55, rTop * 0.84),
      new THREE.Vector3(0, bodyH - 72, rTop * 1.01),
      new THREE.Vector3(rTop * 0.72, bodyH - 55, rTop * 0.84),
      new THREE.Vector3(rTop + 4, bodyH - 8, 0)
    ]);
    grp.add(new THREE.Mesh(new THREE.TubeGeometry(bailCurve, 24, 2.8, 8, false), mats.chrome));
  } else {
    const body = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rTop, h - 22, 28), hdpeMat);
    body.position.y = (h - 22) / 2;
    addEdges(body, 0x94a3b8, 0.35);
    grp.add(body);

    const shoulder = new THREE.Mesh(new THREE.CylinderGeometry(rTop * 0.42, rTop, 22, 28), hdpeMat);
    shoulder.position.y = h - 11;
    grp.add(shoulder);
  }

  // Internal liquid fill
  const rInBot = rBot - 6;
  const rInTop = rTop - 6;
  const rMean = (rInBot + rInTop) / 2;
  const nominalFullH = Math.min(h - 46, (spec.vol * 1e6) / (Math.PI * rMean * rMean));
  if (fillRatio > 0.02) {
    const liqH = nominalFullH * Math.min(1.0, fillRatio);
    const t = Math.min(1, liqH / Math.max(1, h - 14));
    const rLiqTop = rInBot + (rInTop - rInBot) * t;
    const liqMat = new THREE.MeshPhysicalMaterial({
      color: unitColor,
      emissive: unitColor,
      emissiveIntensity: 0.14,
      roughness: 0.16,
      transparent: true,
      opacity: 0.56
    });
    const liq = new THREE.Mesh(new THREE.CylinderGeometry(rLiqTop, rInBot, liqH, 24), liqMat);
    liq.position.y = liqH / 2 + 5;
    grp.add(liq);

    const meniscus = new THREE.Mesh(
      new THREE.CylinderGeometry(rLiqTop, rLiqTop, 2, 24),
      new THREE.MeshBasicMaterial({ color: unitColor, transparent: true, opacity: 0.85 })
    );
    meniscus.position.y = liqH + 5;
    grp.add(meniscus);
  }

  // Front curved volume badge & graduation ticks
  const volTex = getVolumeMarkerTexture(spec, unitColor);
  const labelRTop = rBot + (rTop - rBot) * 0.85 + 2;
  const labelRBot = rBot + (rTop - rBot) * 0.15 + 2;
  const labelGeo = new THREE.CylinderGeometry(
    labelRTop,
    labelRBot,
    h * 0.76,
    20,
    1,
    true,
    -Math.PI * 0.28,
    Math.PI * 0.56
  );
  const volLabel = new THREE.Mesh(
    labelGeo,
    new THREE.MeshBasicMaterial({ map: volTex, transparent: true, depthWrite: false })
  );
  volLabel.position.y = (h - 18) * 0.5;
  grp.add(volLabel);

  const capMat = new THREE.MeshStandardMaterial({ color: unitColor, roughness: 0.35 });
  let localPort;
  if (isBucket) {
    // Upper-shoulder side-wall 90° bulkhead elbow + dry-break quick-disconnect (0 mm above lid)
    const portY = h - 42;
    const rAtPort = rBot + (rTop - rBot) * (portY / (h - 14));
    const dx = Math.cos(portAngleRad);
    const dz = Math.sin(portAngleRad);
    const qdGrp = new THREE.Group();
    qdGrp.position.set(dx * rAtPort, portY, dz * rAtPort);
    qdGrp.rotation.y = -portAngleRad;

    const flange = new THREE.Mesh(new THREE.CylinderGeometry(11, 11, 5, 16), capMat);
    flange.rotation.z = Math.PI / 2;
    flange.position.x = 2;
    qdGrp.add(flange);

    const elbowH = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 14, 12), mats.whiteBarb);
    elbowH.rotation.z = Math.PI / 2;
    elbowH.position.x = 9;
    qdGrp.add(elbowH);

    const elbowV = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 14, 12), mats.whiteBarb);
    elbowV.position.set(14, 6, 0);
    qdGrp.add(elbowV);

    const qdCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(6.8, 6.8, 7, 12),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35 })
    );
    qdCollar.position.set(14, 12, 0);
    qdGrp.add(qdCollar);
    grp.add(qdGrp);

    localPort = new THREE.Vector3(dx * (rAtPort + 14), portY + 15, dz * (rAtPort + 14));
  } else {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(24, 24, 18, 20), capMat);
    cap.position.y = h + 9;
    grp.add(cap);

    const barb = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 16, 12), mats.whiteBarb);
    barb.position.y = h + 24;
    grp.add(barb);

    localPort = new THREE.Vector3(0, h + 30, 0);
  }

  setShadowFlags(grp, true, true);
  return { grp, localPort };
}

/**
 * Locked IKEA GRILLSKÄR 860 × 610 × 920 mm outdoor cabinet (AU combo 894.004.05):
 *  - Brushed stainless folded inverted-pan worktop (36 mm drip skirt, Y=902 mm clear inner ceiling)
 *  - Matte black powder-coated galvanized steel panels (10 mm flange), twin magnetic doors & adjustable corner legs
 *  - 2x center under-shelf SS load-bearing leveling feet (transfer ~84 kg bottom shelf directly to slab vs 50 kg shelf rating)
 *  - 2x 62 mm HDPE chemical spill/bund trays (28.0 L gross each, > 110% of 20 L bucket = 22 L):
 *      * Bottom tray: 32.2° angled segregation weir isolating B1+B2 from B3+B4 (zero bucket overlap)
 *      * Top tray: offset straight segregation weir at X = cabX - 80 mm isolating B5+C8 from C6-C10
 *  - Mid-shelf rear slotted EPDM pass-through grommet + weatherproof upturned SS worktop tube collar
 */
export function buildContainersAndShelf(grp, mats) {
  const containers = getContainers();
  const { chemCabW: W, chemCabH: H, chemCabD: D, chemCabX: cabX, chemCabZ0: cabZ0 } = EXT_M;
  const wallT = EXT_M.cabWallT; // 10 mm folded steel panel flange
  const doorT = EXT_M.cabDoorT; // 10 mm

  const cabMat = new THREE.MeshPhysicalMaterial({
    color: 0x181b20,
    roughness: 0.54,
    metalness: 0.48,
    clearcoat: 0.2
  });
  const doorGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x1e293b,
    roughness: 0.42,
    metalness: 0.35,
    transparent: true,
    opacity: 0.32,
    depthWrite: false
  });

  // 1. Hollow-recessed folded stainless steel worktop (Y=902..920 deck + 36 mm perimeter skirt)
  const wtW = W + 6;
  const wtD = D + 6;
  const wtZ = cabZ0 + D / 2;
  const topDeck = new THREE.Mesh(new THREE.BoxGeometry(wtW, 18, wtD), mats.stainless);
  topDeck.position.set(cabX, H - 9, wtZ);
  const skirtF = new THREE.Mesh(new THREE.BoxGeometry(wtW, 18, 6), mats.stainless);
  skirtF.position.set(cabX, H - 27, wtZ + wtD / 2 - 3);
  const skirtB = new THREE.Mesh(new THREE.BoxGeometry(wtW, 18, 6), mats.stainless);
  skirtB.position.set(cabX, H - 27, wtZ - wtD / 2 + 3);
  const skirtL = new THREE.Mesh(new THREE.BoxGeometry(6, 18, wtD - 12), mats.stainless);
  skirtL.position.set(cabX - wtW / 2 + 3, H - 27, wtZ);
  const skirtR = new THREE.Mesh(new THREE.BoxGeometry(6, 18, wtD - 12), mats.stainless);
  skirtR.position.set(cabX + wtW / 2 - 3, H - 27, wtZ);
  [topDeck, skirtF, skirtB, skirtL, skirtR].forEach((p) => {
    addEdges(p, 0x334155, 0.38);
    grp.add(p);
  });

  // Bottom shelf (Y=55..71, 16 mm), Mid shelf (Y=476..488, 12 mm), Back & Side panels
  const botPanel = new THREE.Mesh(new THREE.BoxGeometry(W - 8, 16, D - 8), cabMat);
  botPanel.position.set(cabX, 63, cabZ0 + D / 2);
  const backPanel = new THREE.Mesh(new THREE.BoxGeometry(W - 8, H - 91, wallT), cabMat);
  backPanel.position.set(cabX, 55 + (H - 91) / 2, cabZ0 + wallT / 2);
  const leftPanel = new THREE.Mesh(new THREE.BoxGeometry(wallT, H - 91, D - 8), cabMat);
  leftPanel.position.set(cabX - W / 2 + wallT / 2, 55 + (H - 91) / 2, cabZ0 + D / 2);
  const rightPanel = new THREE.Mesh(new THREE.BoxGeometry(wallT, H - 91, D - 8), cabMat);
  rightPanel.position.set(cabX + W / 2 - wallT / 2, 55 + (H - 91) / 2, cabZ0 + D / 2);
  const midShelf = new THREE.Mesh(new THREE.BoxGeometry(W - wallT * 2, 12, D - wallT - doorT), cabMat);
  midShelf.position.set(cabX, 482, cabZ0 + D / 2);

  [botPanel, backPanel, leftPanel, rightPanel, midShelf].forEach((p) => {
    addEdges(p, 0x0f172a, 0.55);
    grp.add(p);
  });

  // Mid-shelf rear slotted EPDM pass-through grommet strip for B1-B4 suction tubes
  const midGrommetZ = cabZ0 + 26;
  const midGrommet = new THREE.Mesh(new THREE.BoxGeometry(580, 16, 28), mats.ldpeBlack);
  midGrommet.position.set(cabX, 482, midGrommetZ);
  addEdges(midGrommet, 0x334155, 0.4);
  grp.add(midGrommet);

  // 2. Dual 62 mm HDPE Chemical Spill / Bund Trays (834 x 582 mm outer, 28.0 L gross ea.)
  const bundMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.42, metalness: 0.04 });
  const divMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.42, metalness: 0.04 });
  const tW = W - wallT * 2 - 6;          // 834 mm
  const tD = D - wallT - doorT - 8;      // 582 mm
  const tH = 62;                         // 59 mm internal spill depth => 28.0 L gross (>110% of 20 L = 22 L)
  const tFloor = 3;
  const tT = 4;
  const trayZ = cabZ0 + wallT + 4 + tD / 2;
  const innerD = tD - tT * 2;            // 574 mm

  const addBundTray = (baseY, dividerMode) => {
    const floor = new THREE.Mesh(new THREE.BoxGeometry(tW, tFloor, tD), bundMat);
    floor.position.set(cabX, baseY + tFloor / 2, trayZ);
    const frontW = new THREE.Mesh(new THREE.BoxGeometry(tW, tH, tT), bundMat);
    frontW.position.set(cabX, baseY + tH / 2, trayZ + tD / 2 - tT / 2);
    const backW = new THREE.Mesh(new THREE.BoxGeometry(tW, tH, tT), bundMat);
    backW.position.set(cabX, baseY + tH / 2, trayZ - tD / 2 + tT / 2);
    const leftW = new THREE.Mesh(new THREE.BoxGeometry(tT, tH, tD), bundMat);
    leftW.position.set(cabX - tW / 2 + tT / 2, baseY + tH / 2, trayZ);
    const rightW = new THREE.Mesh(new THREE.BoxGeometry(tT, tH, tD), bundMat);
    rightW.position.set(cabX + tW / 2 - tT / 2, baseY + tH / 2, trayZ);

    let divider;
    if (dividerMode === 'angled') {
      // 32.2° angled weir (dx/dz = 0.63) cleanly separates staggered B1+B2 from B3+B4
      const slope = 0.63;
      const weirLen = Math.hypot(innerD * slope, innerD) - 2;
      divider = new THREE.Mesh(new THREE.BoxGeometry(4, tH - 3, weirLen), divMat);
      divider.position.set(cabX, baseY + tFloor + (tH - 3) / 2, trayZ);
      divider.rotation.y = Math.atan(slope);
    } else {
      // Offset straight weir at X = cabX - 80 mm isolates B5+C8 from C6-C10 with >= 20 mm clearance
      divider = new THREE.Mesh(new THREE.BoxGeometry(4, tH - 3, innerD - 2), divMat);
      divider.position.set(cabX - 80, baseY + tFloor + (tH - 3) / 2, trayZ);
    }

    [floor, frontW, backW, leftW, rightW, divider].forEach((m) => {
      addEdges(m, 0x854d0e, 0.45);
      grp.add(m);
    });
  };
  addBundTray(71, 'angled');  // Floor top = 74 mm (clear height to midShelf 476 = 402 mm -> +17 mm over 20 L lid)
  addBundTray(488, 'offset'); // Floor top = 491 mm (clear height to topDeck 902 = 411 mm -> +26 mm over 20 L lid)

  // Passive side louvre vent grilles against chemical fume buildup
  [-1, 1].forEach((side) => {
    const vx = cabX + side * (W / 2 + 2);
    const vy = H - 150;
    const vz = cabZ0 + D / 2;
    const vFrame = new THREE.Mesh(new THREE.BoxGeometry(6, 76, 130), mats.darkSteel);
    vFrame.position.set(vx, vy, vz);
    addEdges(vFrame, 0x0f172a, 0.45);
    grp.add(vFrame);
    for (let li = 0; li < 4; li++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(8, 8, 112), mats.ldpeBlack);
      slat.position.set(vx + side * 2, vy - 24 + li * 16, vz);
      slat.rotation.z = side * 0.35;
      grp.add(slat);
    }
  });

  // 4 Standard GRILLSKÄR corner legs (Y = 0..55 mm)
  [
    [cabX - W / 2 + 20, cabZ0 + 20],
    [cabX + W / 2 - 20, cabZ0 + 20],
    [cabX - W / 2 + 20, cabZ0 + D - 20],
    [cabX + W / 2 - 20, cabZ0 + D - 20]
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(34, 55, 34), cabMat);
    leg.position.set(lx, 27.5, lz);
    addEdges(leg, 0x0f172a, 0.5);
    grp.add(leg);
  });

  // 2x Added Center Under-Shelf SS Leveling Support Bearers (transfer ~84 kg bottom shelf directly to slab)
  [-170, 170].forEach((fx) => {
    const bearer = new THREE.Mesh(new THREE.BoxGeometry(36, 18, D - 90), mats.stainless);
    bearer.position.set(cabX + fx, 46, cabZ0 + D / 2);
    addEdges(bearer, 0x334155, 0.45);
    grp.add(bearer);
    [cabZ0 + 135, cabZ0 + D - 125].forEach((fz) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(13, 13, 29, 14), mats.stainless);
      post.position.set(cabX + fx, 22.5, fz);
      addEdges(post, 0x334155, 0.4);
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(24, 26, 8, 16), mats.ldpeBlack);
      pad.position.set(cabX + fx, 4, fz);
      grp.add(post, pad);
    });
  });

  // Twin semi-translucent front doors (rendered translucent for internal CAD inspection) + handles
  const doorH = H - 104;
  const doorY = 60 + doorH / 2;
  [-W / 4, W / 4].forEach((dx) => {
    const door = new THREE.Mesh(new THREE.BoxGeometry(W / 2 - wallT - 4, doorH, doorT), doorGlassMat);
    door.position.set(cabX + dx, doorY, cabZ0 + D - doorT / 2);
    addEdges(door, 0x64748b, 0.5);
    grp.add(door);
  });
  [-24, 24].forEach((hx) => {
    const handle = new THREE.Mesh(new THREE.BoxGeometry(10, 90, 14), mats.chrome);
    handle.position.set(cabX + hx, H - 170, cabZ0 + D + 7);
    grp.add(handle);
  });

  // Weatherproof upturned SS worktop pass-through collar + EPDM seal (blocks benchtop rain ingress)
  const gromX = 0;
  const gromZ = cabZ0 + 82;
  const collarBase = new THREE.Mesh(new THREE.BoxGeometry(278, 5, 76), mats.stainless);
  collarBase.position.set(gromX, H + 2.5, gromZ);
  addEdges(collarBase, 0x334155, 0.4);
  const collarUp = new THREE.Mesh(new THREE.BoxGeometry(264, 28, 62), mats.stainless);
  collarUp.position.set(gromX, H + 18, gromZ);
  addEdges(collarUp, 0x334155, 0.45);
  const gromSeal = new THREE.Mesh(new THREE.BoxGeometry(256, 8, 54), mats.ldpeBlack);
  gromSeal.position.set(gromX, H + 33, gromZ);
  grp.add(collarBase, collarUp, gromSeal);

  // 3. Place locked 5x 20 L buckets + 5x 5 L drums with positive clearances to panels, lids & bund weirs
  const botY = 74;
  const topY = 491;
  const rearZ = cabZ0 + 169;
  const frontZ = cabZ0 + 441;
  // portAngleRad aims each 20 L bucket's upper-shoulder 90° QD into the open inter-bucket triangular pocket
  const slots = [
    { x: cabX - 258, y: botY, z: rearZ,         shelf: 'bottom', angle: 0.72 },          // B1 (rear-L) -> SE pocket
    { x: cabX - 86,  y: botY, z: frontZ,        shelf: 'bottom', angle: -Math.PI * 0.5 }, // B2 (front-L) -> rear pocket
    { x: cabX + 86,  y: botY, z: rearZ,         shelf: 'bottom', angle: 0.72 },          // B3 (rear-R) -> SE pocket
    { x: cabX + 258, y: botY, z: frontZ,        shelf: 'bottom', angle: -Math.PI * 0.5 }, // B4 (front-R) -> rear pocket
    { x: cabX - 250, y: topY, z: cabZ0 + 180,   shelf: 'top',    angle: 0.25 },          // B5 (top rear-L) -> right gap
    { x: cabX + 58,  y: topY, z: cabZ0 + 180,   shelf: 'top',    angle: 0 },             // C6 (5 L)
    { x: cabX + 278, y: topY, z: cabZ0 + 180,   shelf: 'top',    angle: 0 },             // C7 (5 L)
    { x: cabX - 250, y: topY, z: cabZ0 + 448,   shelf: 'top',    angle: 0 },             // C8 (5 L)
    { x: cabX + 58,  y: topY, z: cabZ0 + 448,   shelf: 'top',    angle: 0 },             // C9 (5 L)
    { x: cabX + 278, y: topY, z: cabZ0 + 448,   shelf: 'top',    angle: 0 }              // C10 (5 L)
  ];

  const ports = [];
  const vesselTags = [];
  containers.forEach((spec, idx) => {
    const sl = slots[idx];
    const { grp: vessel, localPort } = createHdpeVessel(spec, extState.containerFill, sl.angle, mats);
    vessel.position.set(sl.x, sl.y, sl.z);
    grp.add(vessel);

    ports.push({
      id: spec.id,
      label: spec.label,
      vol: spec.vol,
      shelf: sl.shelf,
      topPort: new THREE.Vector3(sl.x + localPort.x, sl.y + localPort.y, sl.z + localPort.z)
    });
    const isRearRow = sl.z < cabZ0 + D * 0.5;
    vesselTags.push({
      tag: spec.shortTag,
      color: '#' + UNIT_COLORS[spec.id % UNIT_COLORS.length].toString(16).padStart(6, '0'),
      pos: new THREE.Vector3(
        sl.x,
        isRearRow
          ? (spec.kind === 'bucket' ? sl.y + spec.h - 24 : sl.y + spec.h + 44)
          : sl.y + spec.h * 0.50,
        sl.z + (isRearRow ? 0 : spec.dia * 0.46)
      )
    });
  });

  setShadowFlags(grp, true, true);
  return {
    ports,
    vesselTags,
    midGrommetZ,
    grommetPos: new THREE.Vector3(gromX, H + 34, gromZ),
    anchors: {
      cabinet: new THREE.Vector3(cabX + W / 2, H - 60, cabZ0 + D),
      worktopCollar: new THREE.Vector3(gromX + 95, H + 26, gromZ + 20),
      louvreVent: new THREE.Vector3(cabX + W / 2 + 4, H - 150, cabZ0 + D / 2),
      midShelf: new THREE.Vector3(cabX + W / 2, 482, cabZ0 + D - 40),
      topBund: new THREE.Vector3(cabX + W / 2 - 40, 520, cabZ0 + D - 22),
      botBund: new THREE.Vector3(cabX + W / 2 - 40, 104, cabZ0 + D - 22),
      supportFeet: new THREE.Vector3(cabX + 170, 28, cabZ0 + D / 2 + 20),
      buckets20L: new THREE.Vector3(cabX - 86, botY + 260, frontZ + 120),
      drums5L: new THREE.Vector3(cabX + 278, topY + 210, cabZ0 + 448 + 70)
    }
  };
}
