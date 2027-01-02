import * as THREE from 'three';
import { DRY_M } from './dryConstants.js';
import { dryState, dryCtx } from './dryState.js';
import { disposeGroup } from '../three/geometry.js';

function makeDryDimSprite(text, color = '#38bdf8', scaleH = 10.0) {
  const c = document.createElement('canvas');
  const g = c.getContext('2d');
  g.font = '700 30px "JetBrains Mono", monospace';
  const tw = Math.ceil(g.measureText(text).width);
  c.width = tw + 36;
  c.height = 52;
  g.fillStyle = 'rgba(9, 14, 23, 0.93)';
  g.strokeStyle = color;
  g.lineWidth = 4;
  g.fillRect(2, 2, c.width - 4, c.height - 4);
  g.strokeRect(2, 2, c.width - 4, c.height - 4);
  g.font = '700 30px "JetBrains Mono", monospace';
  g.fillStyle = '#f8fafc';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, c.width / 2, c.height / 2 + 1);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  mat.userData = { disposeMap: true };
  const sp = new THREE.Sprite(mat);
  sp.scale.set(scaleH * (c.width / c.height), scaleH, 1);
  sp.renderOrder = 999;
  return sp;
}

function addDryDim3D(parent, p1, p2, off, label, hex = 0x38bdf8, scaleH = 9.5) {
  const d1 = p1.clone().add(off);
  const d2 = p2.clone().add(off);
  const extDir = off.lengthSq() > 0.001 ? off.clone().normalize() : new THREE.Vector3(0, 1, 0);
  const extLines = new THREE.LineSegments(
    new THREE.BufferGeometry().setFromPoints([
      p1.clone().addScaledVector(extDir, 2), d1.clone().addScaledVector(extDir, 3),
      p2.clone().addScaledVector(extDir, 2), d2.clone().addScaledVector(extDir, 3)
    ]),
    new THREE.LineBasicMaterial({ color: hex, transparent: true, opacity: 0.45, depthTest: false })
  );
  extLines.renderOrder = 988;
  parent.add(extLines);

  const line = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([d1, d2]),
    new THREE.LineBasicMaterial({ color: hex, transparent: true, opacity: 0.94, depthTest: false })
  );
  line.renderOrder = 990;
  parent.add(line);

  const sp = makeDryDimSprite(label, '#' + new THREE.Color(hex).getHexString(), scaleH);
  sp.position.addVectors(d1, d2).multiplyScalar(0.5);
  parent.add(sp);
}

function addDryTag(parent, pos, label, colorHex = '#38bdf8', scaleH = 10.5) {
  const sp = makeDryDimSprite(label, colorHex, scaleH);
  sp.position.copy(pos);
  parent.add(sp);
}

export function buildDryDimensions() {
  disposeGroup(dryCtx.groups.dims);
  dryCtx.groups.dims.visible = dryState.show3DDims;
  if (!dryState.show3DDims) return;

  const grp = dryCtx.groups.dims;
  const { podX, podBotY, podH, podZ, glands } = DRY_M;

  // Cabinet Overall Envelope
  addDryDim3D(grp, new THREE.Vector3(-200, 500, 210), new THREE.Vector3(200, 500, 210), new THREE.Vector3(0, 32, 0), 'ELDON DRY: 400 mm W', 0xfacc15, 10.5);
  addDryDim3D(grp, new THREE.Vector3(200, 0, 210), new THREE.Vector3(200, 500, 210), new THREE.Vector3(44, 0, 0), '500 mm H', 0xa78bfa, 10.5);

  // ESP32 PVC Pod & I2C Link
  addDryTag(grp, new THREE.Vector3(podX, podBotY + podH + 40, podZ), 'ESP32 IN DN50 PVC (HA + LOCAL TIMERS)', '#06b6d4', 10.2);
  addDryTag(grp, new THREE.Vector3(-226, 444, podZ + 12), 'I2C + 5V_ISO (~160 mm)', '#38bdf8', 9.2);

  // Isolation Barrier Tag centered in open gap without covering PC817 chips
  addDryTag(grp, new THREE.Vector3(0, 314, 52), 'GND_ISO (TOP) | PC817 THT BARRIER | GND_PWR (BOT)', '#f8fafc', 8.4);

  // Bottom & Right External I/O Callouts
  addDryTag(grp, new THREE.Vector3(glands.psuIn.x - 10, -124, glands.psuIn.z), 'TAPO P110 → 15V 6A PSU', '#f59e0b', 8.4);
  addDryTag(grp, new THREE.Vector3(glands.wetSensUmb.x - 24, -104, glands.wetSensUmb.z), '23-CORE SENS UMB', '#94a3b8', 8.8);
  addDryTag(grp, new THREE.Vector3(glands.wetPumpUmb.x + 26, -138, glands.wetPumpUmb.z), '22-CORE PUMP UMB', '#38bdf8', 8.8);
  addDryTag(grp, new THREE.Vector3(glands.tank10kValve.x + 56, -110, glands.tank10kValve.z), '800L TACTICAL VALVE (25mm)', '#60a5fa', 8.4);
  addDryTag(grp, new THREE.Vector3(270, 565, glands.airOutBarb.z), 'ANTI-SIPHON AIR LOOP > PVC TOP', '#34d399', 9.4);
  addDryTag(grp, new THREE.Vector3(286, 442, glands.pvcSensors.z), 'PVC COL SENSORS + MAINS VLV', '#facc15', 8.4);
  addDryTag(grp, new THREE.Vector3(282, 152, glands.pvcValve.z), '15mm HYDRO DUMP VALVE', '#60a5fa', 8.6);
}
