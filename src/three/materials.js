import * as THREE from 'three';
import { state, ctx } from '../state/appState.js';
import {
  createZincSpangleTexture,
  createPowderCoatBumpTexture,
  createBrushedMetalTexture,
  createThreadBumpTexture,
  createKnurlBumpTexture,
  createKamoerLabelTexture,
  createBadgeTexture
} from './textures.js';

export function createMaterials() {
  const powderBump = createPowderCoatBumpTexture();
  const brushedTex = createBrushedMetalTexture();
  const threadBump = createThreadBumpTexture();
  const knurlBump  = createKnurlBumpTexture();
  const zincMap    = createZincSpangleTexture();

  const m = {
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
    threadedSteel: new THREE.MeshStandardMaterial({ color: 0xdbe3ec, bumpMap: threadBump, bumpScale: 0.45, metalness: 0.88, roughness: 0.26 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.96, roughness: 0.10 }),
    darkSteel: new THREE.MeshStandardMaterial({ color: 0x475569, bumpMap: brushedTex, bumpScale: 0.08, metalness: 0.82, roughness: 0.34 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xe0a838, bumpMap: knurlBump, bumpScale: 0.35, metalness: 0.90, roughness: 0.22 }),
    greenClip: new THREE.MeshPhysicalMaterial({ color: 0x16a34a, roughness: 0.38, metalness: 0.05, clearcoat: 0.18 }),
    pvcDownpipe: new THREE.MeshPhysicalMaterial({ color: 0xf1f5f9, roughness: 0.30, metalness: 0.02, clearcoat: 0.32, side: THREE.DoubleSide }),
    pvcPressure: new THREE.MeshPhysicalMaterial({ color: 0x94a3b8, roughness: 0.36, metalness: 0.06, clearcoat: 0.18, side: THREE.DoubleSide }),
    pvcPipeWhite: new THREE.MeshPhysicalMaterial({ color: 0xe8edf3, roughness: 0.30, metalness: 0.02, clearcoat: 0.28, side: THREE.DoubleSide }),
    pvcBlueWeld: new THREE.MeshPhysicalMaterial({ color: 0x0284c7, roughness: 0.20, clearcoat: 0.6, transparent: true, opacity: 0.84 }),
    ptfeTape: new THREE.MeshStandardMaterial({ color: 0xffffff, bumpMap: threadBump, bumpScale: 0.22, roughness: 0.58 }),
    pvcPlateU: new THREE.MeshPhysicalMaterial({ color: 0xe2e8f0, roughness: 0.38, metalness: 0.02, clearcoat: 0.15 }),
    whiteBarb: new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, roughness: 0.28, metalness: 0.04, clearcoat: 0.30 }),
    barbAcetal: new THREE.MeshPhysicalMaterial({ color: 0xe2e8f0, roughness: 0.30, metalness: 0.05, clearcoat: 0.28 }),
    barbDark: new THREE.MeshPhysicalMaterial({ color: 0x334155, roughness: 0.36, metalness: 0.10, clearcoat: 0.22 }),
    kamoerBlue: new THREE.MeshPhysicalMaterial({ color: 0x2563eb, roughness: 0.24, metalness: 0.08, clearcoat: 0.48, side: THREE.DoubleSide }),
    flangeBlack: new THREE.MeshStandardMaterial({ color: 0x181e28, roughness: 0.48, metalness: 0.08 }),
    motorSilver: new THREE.MeshStandardMaterial({ color: 0xd8e1ec, bumpMap: brushedTex, bumpScale: 0.06, metalness: 0.90, roughness: 0.22 }),
    motorLabel: new THREE.MeshStandardMaterial({ map: createKamoerLabelTexture(), roughness: 0.44 }),
    nylocBlue: new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.38 }),
    springSteel: new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.94, roughness: 0.16 }),
    flowAcrylic: new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, roughness: 0.08, metalness: 0.02, envMapIntensity: 1.6, transparent: true, opacity: 0.48, clearcoat: 1.0, clearcoatRoughness: 0.06, depthWrite: false }),
    pcbGreen: new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.42, metalness: 0.12 }),
    wagoBody: new THREE.MeshPhysicalMaterial({ color: 0x64748b, roughness: 0.16, clearcoat: 0.6, transparent: true, opacity: 0.64 }),
    wagoOrange: new THREE.MeshPhysicalMaterial({ color: 0xf97316, roughness: 0.30, clearcoat: 0.25 }),
    siliconeClip: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.74, metalness: 0.05 }),
    velcroBlack: new THREE.MeshStandardMaterial({ color: 0x11151c, roughness: 0.88 }),
    braidedSleeve: new THREE.MeshStandardMaterial({ color: 0x0f172a, bumpMap: knurlBump, bumpScale: 0.25, roughness: 0.84, metalness: 0.08 }),
    ldpeBlack: new THREE.MeshStandardMaterial({ color: 0x14171d, roughness: 0.54, metalness: 0.06 }),
    siliconeClear: new THREE.MeshPhysicalMaterial({ color: 0xf1f5f9, roughness: 0.18, envMapIntensity: 1.3, transparent: true, opacity: 0.70, clearcoat: 0.55 }),
    waterLiquid: new THREE.MeshPhysicalMaterial({ color: 0x0ea5e9, emissive: 0x0369a1, emissiveIntensity: 0.22, roughness: 0.08, metalness: 0.05, envMapIntensity: 1.7, transparent: true, opacity: 0.74, clearcoat: 1.0, clearcoatRoughness: 0.05 }),
    waterMeniscus: new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x38bdf8, emissiveIntensity: 0.45, roughness: 0.15 }),
    wireRed: new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.44 }),
    wireBlack: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.50 }),
    wireYellow: new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.44 }),
    wireWhite: new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.44 }),
    wireGrey: new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.48 }),
    ghostCyan: new THREE.MeshPhysicalMaterial({ color: 0x22d3ee, emissive: 0x0891b2, emissiveIntensity: 0.45, transparent: true, opacity: 0.52, depthWrite: false }),
    dimmedTube: new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.5, transparent: true, opacity: 0.09, depthWrite: false }),
    clayMat: new THREE.MeshStandardMaterial({ color: 0xd8dee9, roughness: 0.78, metalness: 0.05 }),
    clashRed: new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 1.1, transparent: true, opacity: 0.85, depthTest: false }),
    wallLabel: new THREE.MeshBasicMaterial({ map: createBadgeTexture('90° 5.5mm MINI RATCHET', null, '#38bdf8', '#e0f2fe') }),
    eldonBadge: new THREE.MeshBasicMaterial({ map: createBadgeTexture('ELDON MAS0504021R1021', '500×400×210 IP66 RAL1021', '#facc15', '#fef08a') })
  };
  Object.values(m).forEach((mat) => {
    mat.userData = { shared: true };
    mat.clippingPlanes = ctx.clipPlanes;
  });
  return m;
}

export function applyClippingToGroup(grp) {
  if (!grp) return;
  grp.traverse((n) => {
    if (n.isMesh && n.material) {
      const list = Array.isArray(n.material) ? n.material : [n.material];
      list.forEach((m) => { m.clippingPlanes = ctx.clipPlanes; });
    }
  });
}

export function applyShadingMode() {
  const mode = state.shadeMode;
  if (mode === 'clay') {
    ctx.scene.overrideMaterial = ctx.mats.clayMat;
    ctx.mats.clayMat.clippingPlanes = ctx.clipPlanes;
  } else {
    ctx.scene.overrideMaterial = null;
  }
  ctx.scene.traverse((n) => {
    if (n.userData && n.userData.isCadEdge) {
      n.material.opacity = mode === 'cad' ? 0.88 : 0.36;
      n.material.needsUpdate = true;
    }
  });
}
