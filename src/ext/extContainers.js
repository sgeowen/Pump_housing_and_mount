import * as THREE from 'three';
import { EXT_M, getContainersForPreset } from './extConstants.js';
import { extState } from './extState.js';
import { UNIT_COLORS } from '../config/constants.js';
import { addEdges, setShadowFlags } from '../three/geometry.js';

const _volTexCache = new Map();
function getVolumeMarkerTexture(spec, unitColorHex) {
  const key = `${spec.id}_${spec.vol}_${spec.h}`;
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
  g.font = 'bold 22px "Inter", sans-serif';
  g.fillText(`CONTAINER #${spec.id + 1}`, 128, 94);

  // Graduation tick scale down the front of the tall narrow drum
  g.strokeStyle = 'rgba(15, 23, 42, 0.92)';
  g.fillStyle = 'rgba(15, 23, 42, 0.95)';
  g.lineWidth = 4;
  g.font = 'bold 22px "JetBrains Mono", monospace';
  g.textAlign = 'left';

  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const frac = i / steps;
    const y = 472 - frac * 315;
    const tickVol = Math.round(spec.vol * frac);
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

function createHdpeDrum(spec, fillRatio, mats) {
  const grp = new THREE.Group();
  const r = spec.dia / 2;
  const h = spec.h;
  const unitColor = UNIT_COLORS[spec.id % UNIT_COLORS.length];

  // Semi-translucent HDPE tall narrow drum body
  const hdpeMat = new THREE.MeshPhysicalMaterial({
    color: 0xe2e8f0,
    roughness: 0.36,
    metalness: 0.02,
    clearcoat: 0.2,
    transparent: true,
    opacity: 0.72,
    depthWrite: false
  });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h - 22, 28), hdpeMat);
  body.position.y = (h - 22) / 2;
  addEdges(body, 0x94a3b8, 0.35);
  grp.add(body);

  // Tapered shoulder
  const shoulder = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.42, r, 22, 28), hdpeMat);
  shoulder.position.y = h - 11;
  grp.add(shoulder);

  // Internal liquid fill computed from true nominal liter volume (1 L = 1,000,000 mm^3)
  const rIn = r - 6;
  const nominalFullH = Math.min(h - 46, (spec.vol * 1e6) / (Math.PI * rIn * rIn));
  if (fillRatio > 0.02) {
    const liqH = nominalFullH * Math.min(1.0, fillRatio);
    const liqMat = new THREE.MeshPhysicalMaterial({
      color: unitColor,
      emissive: unitColor,
      emissiveIntensity: 0.14,
      roughness: 0.16,
      transparent: true,
      opacity: 0.56
    });
    const liq = new THREE.Mesh(new THREE.CylinderGeometry(rIn, rIn, liqH, 24), liqMat);
    liq.position.y = liqH / 2 + 5;
    grp.add(liq);

    const meniscus = new THREE.Mesh(
      new THREE.CylinderGeometry(rIn, rIn, 2, 24),
      new THREE.MeshBasicMaterial({ color: unitColor, transparent: true, opacity: 0.85 })
    );
    meniscus.position.y = liqH + 5;
    grp.add(meniscus);
  }

  // Front curved Volume Marker & Graduation Scale
  const volTex = getVolumeMarkerTexture(spec, unitColor);
  const labelGeo = new THREE.CylinderGeometry(
    r + 1.5,
    r + 1.5,
    h * 0.78,
    20,
    1,
    true,
    -Math.PI * 0.28,
    Math.PI * 0.56
  );
  const labelMat = new THREE.MeshBasicMaterial({
    map: volTex,
    transparent: true,
    depthWrite: false
  });
  const volLabel = new THREE.Mesh(labelGeo, labelMat);
  volLabel.position.y = (h - 22) * 0.5;
  grp.add(volLabel);

  // Color-coded screw cap + barb port
  const capMat = new THREE.MeshStandardMaterial({ color: unitColor, roughness: 0.35 });
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(24, 24, 20, 20), capMat);
  cap.position.y = h + 10;
  grp.add(cap);

  const barb = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 16, 12), mats.whiteBarb);
  barb.position.y = h + 26;
  grp.add(barb);

  setShadowFlags(grp, true, true);
  return grp;
}

export function buildContainersAndShelf(grp, mats) {
  const containers = getContainersForPreset(extState.containerPreset);
  const { chemCabW: W, chemCabH: H, chemCabD: D, chemCabX: cabX, chemCabZ0: cabZ0 } = EXT_M;
  const wallT = 18;

  // 1. Floor Chemical Storage Cabinet Shell (offset +X / +Z from wall mount, clear of PVC pipe)
  const cabMat = new THREE.MeshPhysicalMaterial({
    color: 0x334155,
    roughness: 0.45,
    metalness: 0.45,
    clearcoat: 0.2
  });
  const doorGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x94a3b8,
    roughness: 0.15,
    metalness: 0.1,
    transparent: true,
    opacity: 0.24,
    depthWrite: false
  });

  // Top worktop, bottom plinth, back, left & right sides
  const topPanel = new THREE.Mesh(new THREE.BoxGeometry(W, wallT, D), cabMat);
  topPanel.position.set(cabX, H - wallT / 2, cabZ0 + D / 2);
  const botPanel = new THREE.Mesh(new THREE.BoxGeometry(W, 40, D), cabMat);
  botPanel.position.set(cabX, 20, cabZ0 + D / 2);
  const backPanel = new THREE.Mesh(new THREE.BoxGeometry(W, H, wallT), cabMat);
  backPanel.position.set(cabX, H / 2, cabZ0 + wallT / 2);
  const leftPanel = new THREE.Mesh(new THREE.BoxGeometry(wallT, H, D), cabMat);
  leftPanel.position.set(cabX - W / 2 + wallT / 2, H / 2, cabZ0 + D / 2);
  const rightPanel = new THREE.Mesh(new THREE.BoxGeometry(wallT, H, D), cabMat);
  rightPanel.position.set(cabX + W / 2 - wallT / 2, H / 2, cabZ0 + D / 2);

  [topPanel, botPanel, backPanel, leftPanel, rightPanel].forEach((p) => {
    addEdges(p, 0x0f172a, 0.55);
    grp.add(p);
  });

  // Twin semi-translucent front doors + handles
  [-W / 4, W / 4].forEach((dx) => {
    const door = new THREE.Mesh(new THREE.BoxGeometry(W / 2 - wallT - 4, H - 64, 12), doorGlassMat);
    door.position.set(cabX + dx, H / 2 + 10, cabZ0 + D - 6);
    addEdges(door, 0x64748b, 0.5);
    grp.add(door);
  });
  [-24, 24].forEach((hx) => {
    const handle = new THREE.Mesh(new THREE.BoxGeometry(10, 90, 14), mats.chrome);
    handle.position.set(cabX + hx, H / 2 + 40, cabZ0 + D + 7);
    grp.add(handle);
  });

  // Top bulkhead grommet strip aligned under Wet enclosure (X = 0)
  const grommet = new THREE.Mesh(new THREE.BoxGeometry(280, 12, 60), mats.ldpeBlack);
  grommet.position.set(0, H + 4, cabZ0 + 115);
  grp.add(grommet);

  // 2. Place all 10x 30L barrels inside the offset floor cabinet in 2 rows of 5
  const floorY = 40;
  const colPitch = 322;
  const rowZs = [cabZ0 + 190, cabZ0 + 530]; // Rear row & front row

  const ports = [];
  containers.forEach((spec, idx) => {
    const row = Math.floor(idx / 5);
    const col = idx % 5;
    const cx = cabX + (col - 2) * colPitch;
    const cz = rowZs[row];

    const drum = createHdpeDrum(spec, extState.containerFill, mats);
    drum.position.set(cx, floorY, cz);
    grp.add(drum);

    ports.push({
      id: spec.id,
      label: spec.label,
      vol: spec.vol,
      mount: 'cabinet',
      topPort: new THREE.Vector3(cx, floorY + spec.h + 32, cz)
    });
  });

  setShadowFlags(grp, true, true);
  return {
    ports,
    railLenMm: 0,
    bracketArmLenMm: 0,
    braceTotalLenMm: 0
  };
}
