import * as THREE from 'three';
import { dryState, dryCtx } from './dryState.js';
import {
  createZincSpangleTexture,
  createPowderCoatBumpTexture,
  createBrushedMetalTexture,
  createKnurlBumpTexture,
  createBadgeTexture
} from '../three/textures.js';

export function createDryMaterials() {
  const powderBump = createPowderCoatBumpTexture();
  const brushedTex = createBrushedMetalTexture();
  const knurlBump = createKnurlBumpTexture();
  const zincMap = createZincSpangleTexture();

  const m = {
    // ELDON RAL 1021 Enclosure Shell & Door
    eldonShell: new THREE.MeshPhysicalMaterial({
      color: 0xfacc15, metalness: 0.18, roughness: 0.34, clearcoat: 0.45, clearcoatRoughness: 0.22,
      bumpMap: powderBump, bumpScale: 0.18, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide
    }),
    eldonDoor: new THREE.MeshPhysicalMaterial({
      color: 0xfde047, metalness: 0.18, roughness: 0.32, clearcoat: 0.48, clearcoatRoughness: 0.20,
      bumpMap: powderBump, bumpScale: 0.18, transparent: true, opacity: 0.25, depthWrite: false, side: THREE.DoubleSide
    }),
    gasketBlack: new THREE.MeshStandardMaterial({ color: 0x11151c, roughness: 0.88, metalness: 0.04 }),
    galvPlate: new THREE.MeshStandardMaterial({ map: zincMap, roughnessMap: zincMap, color: 0xe2e8f0, metalness: 0.82, roughness: 0.32 }),
    dinSteel: new THREE.MeshStandardMaterial({ color: 0xcbd5e1, bumpMap: brushedTex, bumpScale: 0.08, metalness: 0.90, roughness: 0.24 }),
    stainless: new THREE.MeshStandardMaterial({ color: 0xe2e8f0, bumpMap: brushedTex, bumpScale: 0.06, metalness: 0.92, roughness: 0.20 }),
    heatsinkAl: new THREE.MeshStandardMaterial({ color: 0xcbd5e1, bumpMap: brushedTex, bumpScale: 0.05, metalness: 0.88, roughness: 0.26 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.96, roughness: 0.10 }),
    darkSteel: new THREE.MeshStandardMaterial({ color: 0x475569, bumpMap: brushedTex, bumpScale: 0.08, metalness: 0.82, roughness: 0.34 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xe0a838, bumpMap: knurlBump, bumpScale: 0.35, metalness: 0.90, roughness: 0.22 }),

    // PCBs & Electronic Components
    pcbGreen: new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.42, metalness: 0.12 }),
    pcbTeal: new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.40, metalness: 0.14 }),
    pcbEmerald: new THREE.MeshStandardMaterial({ color: 0x065f46, roughness: 0.42, metalness: 0.12 }),
    pcbEspDark: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.10 }),
    silkWhite: new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.55, metalness: 0.02 }),
    icBlack: new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.48, metalness: 0.06 }),
    optoIvory: new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.38, metalness: 0.04 }),
    termGreen: new THREE.MeshPhysicalMaterial({ color: 0x16a34a, roughness: 0.36, metalness: 0.04, clearcoat: 0.18 }),
    termBlue: new THREE.MeshPhysicalMaterial({ color: 0x2563eb, roughness: 0.36, metalness: 0.04, clearcoat: 0.18 }),
    isoOrange: new THREE.MeshPhysicalMaterial({ color: 0xea580c, roughness: 0.34, metalness: 0.06, clearcoat: 0.25 }),
    copperCoil: new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.90, roughness: 0.24 }),
    capBlack: new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.32, metalness: 0.14 }),
    relayBlue: new THREE.MeshPhysicalMaterial({ color: 0x0284c7, roughness: 0.28, metalness: 0.06, clearcoat: 0.32 }),
    fuseRed: new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35 }),
    fuseAmber: new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35 }),
    fuseViolet: new THREE.MeshStandardMaterial({ color: 0xa855f7, roughness: 0.35 }),
    goldPin: new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.94, roughness: 0.18 }),

    // Ducts, Glands, Air Pump & PVC Pod
    ductGrey: new THREE.MeshPhysicalMaterial({ color: 0x64748b, roughness: 0.46, metalness: 0.05, clearcoat: 0.12 }),
    ldpeBlack: new THREE.MeshStandardMaterial({ color: 0x14171d, roughness: 0.54, metalness: 0.06 }),
    glandGrey: new THREE.MeshPhysicalMaterial({ color: 0x94a3b8, roughness: 0.42, metalness: 0.04, clearcoat: 0.15 }),
    rubberBlack: new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.88, metalness: 0.02 }),
    brickBody: new THREE.MeshPhysicalMaterial({ color: 0x181c24, roughness: 0.44, metalness: 0.12, clearcoat: 0.18 }),
    pvcPipeWhite: new THREE.MeshPhysicalMaterial({ color: 0xe8edf3, roughness: 0.30, metalness: 0.02, clearcoat: 0.28, side: THREE.DoubleSide }),
    pvcPipeXray: new THREE.MeshPhysicalMaterial({ color: 0xe8edf3, roughness: 0.24, metalness: 0.02, clearcoat: 0.35, transparent: true, opacity: 0.30, depthWrite: false, side: THREE.DoubleSide }),
    pvcPressure: new THREE.MeshPhysicalMaterial({ color: 0x94a3b8, roughness: 0.36, metalness: 0.06, clearcoat: 0.18, side: THREE.DoubleSide }),
    siliconeClear: new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, roughness: 0.16, envMapIntensity: 1.4, transparent: true, opacity: 0.68, clearcoat: 0.65 }),
    braidedSleeve: new THREE.MeshStandardMaterial({ color: 0x0f172a, bumpMap: knurlBump, bumpScale: 0.25, roughness: 0.84, metalness: 0.08 }),
    shieldedGrey: new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.48, metalness: 0.10 }),
    checkValveRed: new THREE.MeshPhysicalMaterial({ color: 0xef4444, roughness: 0.30, clearcoat: 0.3 }),

    // Isolation Zone Overlays
    isoCyanZone: new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide }),
    pwrAmberZone: new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.15, depthWrite: false, side: THREE.DoubleSide }),

    // Wire Colors
    wireRed: new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.44 }),
    wireBlack: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.50 }),
    wireCyan: new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.40 }),
    wireYellow: new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.44 }),
    wireOrange: new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.44 }),
    wireBlue: new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.44 }),
    wireWhite: new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.44 }),
    wireGreen: new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.44 }),

    // Utility / Clay / Badges
    clayMat: new THREE.MeshStandardMaterial({ color: 0xd8dee9, roughness: 0.78, metalness: 0.05 }),
    eldonBadge: new THREE.MeshBasicMaterial({ map: createBadgeTexture('ELECTRICALS • DRY CABINET', 'ELDON 500×400×210 • PC817 + HA/ESP32', '#facc15', '#fef08a') })
  };

  Object.values(m).forEach((mat) => {
    mat.userData = { shared: true };
    mat.clippingPlanes = dryCtx.clipPlanes;
  });

  return m;
}

export function createDrySilkscreenPlane(title, subtitle, widthMm, heightMm, accentHex = '#38bdf8') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const g = c.getContext('2d');

  g.fillStyle = 'rgba(15, 23, 42, 0.94)';
  g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = accentHex;
  g.lineWidth = 6;
  g.strokeRect(4, 4, c.width - 8, c.height - 8);

  g.fillStyle = '#f8fafc';
  g.font = 'bold 30px "JetBrains Mono", monospace';
  g.textAlign = 'center';
  g.textBaseline = 'middle';

  if (subtitle) {
    g.fillText(title, 256, 44);
    g.fillStyle = accentHex;
    g.font = '600 22px "JetBrains Mono", monospace';
    g.fillText(subtitle, 256, 88);
  } else {
    g.fillText(title, 256, 64);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true });
  mat.userData = { disposeMap: true };
  mat.clippingPlanes = dryCtx.clipPlanes;
  return new THREE.Mesh(new THREE.PlaneGeometry(widthMm, heightMm), mat);
}

export function applyDryEncMode() {
  const mode = dryState.encMode;
  const show = mode !== 'hidden';
  if (dryCtx.groups.enclosure) dryCtx.groups.enclosure.visible = show;
  if (!show || !dryCtx.mats) return;

  const isXray = mode === 'xray';
  dryCtx.mats.eldonShell.transparent = isXray;
  dryCtx.mats.eldonShell.opacity = isXray ? 0.22 : 1.0;
  dryCtx.mats.eldonShell.depthWrite = !isXray;
  dryCtx.mats.eldonShell.needsUpdate = true;

  dryCtx.mats.eldonDoor.transparent = isXray;
  dryCtx.mats.eldonDoor.opacity = isXray ? 0.25 : 1.0;
  dryCtx.mats.eldonDoor.depthWrite = !isXray;
  dryCtx.mats.eldonDoor.needsUpdate = true;
}

export function applyDryShadingMode() {
  const mode = dryState.shadeMode;
  if (mode === 'clay') {
    dryCtx.scene.overrideMaterial = dryCtx.mats.clayMat;
    dryCtx.mats.clayMat.clippingPlanes = dryCtx.clipPlanes;
  } else {
    dryCtx.scene.overrideMaterial = null;
  }
  dryCtx.scene.traverse((n) => {
    if (n.userData && n.userData.isCadEdge) {
      n.material.opacity = mode === 'cad' ? 0.88 : 0.36;
      n.material.needsUpdate = true;
    }
  });
}
