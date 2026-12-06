import * as THREE from 'three';
import { M, getPlateRearZ } from '../config/constants.js';
import { state, ctx } from '../state/appState.js';
import { disposeGroup } from '../three/geometry.js';
import { getPumpWorldPos } from './pumpShelf.js';
import { getPvcWellsLayout } from './pvcWells.js';

export function createDimSprite(text, color = '#38bdf8', scaleH = 9.5) {
  const c = document.createElement('canvas');
  const ctx = c.getContext('2d');
  ctx.font = '700 32px "JetBrains Mono", monospace';
  const tw = Math.ceil(ctx.measureText(text).width);
  c.width = tw + 34; c.height = 52;
  ctx.fillStyle = 'rgba(9, 14, 23, 0.93)';
  ctx.strokeStyle = color; ctx.lineWidth = 4;
  ctx.fillRect(2, 2, c.width - 4, c.height - 4);
  ctx.strokeRect(2, 2, c.width - 4, c.height - 4);
  ctx.font = '700 32px "JetBrains Mono", monospace';
  ctx.fillStyle = '#f8fafc'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, c.width / 2, c.height / 2 + 1);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  mat.userData = { disposeMap: true };
  const sp = new THREE.Sprite(mat);
  sp.scale.set(scaleH * (c.width / c.height), scaleH, 1);
  sp.renderOrder = 999;
  return sp;
}

export function addDim3D(parent, p1, p2, off, label, hex = 0x38bdf8, scaleH = 9.0) {
  const d1 = p1.clone().add(off), d2 = p2.clone().add(off);
  const extDir = off.lengthSq() > 0.001 ? off.clone().normalize() : new THREE.Vector3(0, 1, 0);
  const extLines = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints([
    p1.clone().addScaledVector(extDir, 2), d1.clone().addScaledVector(extDir, 3),
    p2.clone().addScaledVector(extDir, 2), d2.clone().addScaledVector(extDir, 3)
  ]), new THREE.LineBasicMaterial({ color: hex, transparent: true, opacity: 0.45, depthTest: false }));
  extLines.renderOrder = 988; parent.add(extLines);

  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([d1, d2]), new THREE.LineBasicMaterial({ color: hex, transparent: true, opacity: 0.94, depthTest: false }));
  line.renderOrder = 990; parent.add(line);

  const dir = new THREE.Vector3().subVectors(d2, d1);
  const len = dir.length();
  if (len > 6.0) {
    dir.normalize();
    const aLen = Math.min(4.8, len * 0.22);
    const cGeo = new THREE.ConeGeometry(aLen * 0.34, aLen, 8);
    const cMat = new THREE.MeshBasicMaterial({ color: hex, depthTest: false });
    const upY = new THREE.Vector3(0, 1, 0);
    const c1 = new THREE.Mesh(cGeo, cMat); c1.position.copy(d1).addScaledVector(dir, aLen * 0.5); c1.quaternion.setFromUnitVectors(upY, dir.clone().negate()); c1.renderOrder = 992;
    const c2 = new THREE.Mesh(cGeo, cMat); c2.position.copy(d2).addScaledVector(dir, -aLen * 0.5); c2.quaternion.setFromUnitVectors(upY, dir); c2.renderOrder = 992;
    parent.add(c1, c2);
  }
  const sp = createDimSprite(label, '#' + new THREE.Color(hex).getHexString(), scaleH);
  sp.position.addVectors(d1, d2).multiplyScalar(0.5);
  parent.add(sp);
}

export function applyDimFilter() {
  const on = state.show3DDims;
  const f = state.dimFilter;
  ctx.groups.dims.visible = on;
  ctx.groups.dimCabinet.visible = on && (f === 'all' || f === 'cabinet');
  ctx.groups.dimRails.visible   = on && (f === 'all' || f === 'rails');
  ctx.groups.dimDecks.visible   = on && (f === 'all' || f === 'decks');
  ctx.groups.dimPvc.visible     = on && (f === 'all' || f === 'pvc');
  ctx.groups.dimPumps.visible   = on && (f === 'all' || f === 'pumps');
}

export function build3DDimensions() {
  disposeGroup(ctx.groups.dimCabinet); disposeGroup(ctx.groups.dimRails); disposeGroup(ctx.groups.dimDecks);
  disposeGroup(ctx.groups.dimPvc); disposeGroup(ctx.groups.dimPumps);

  const zRear = getPlateRearZ();
  const deck1BotY = state.rail1Y - 12.0;
  const deck2BotY = state.rail2Y - 22.0;
  const { wells } = getPvcWellsLayout();
  const wRef = wells[0], wFront = wells[8];

  addDim3D(ctx.groups.dimCabinet, new THREE.Vector3(-200, 500, 210), new THREE.Vector3(200, 500, 210), new THREE.Vector3(0, 28, 0), 'ELDON W: 400 mm', 0xfacc15, 10.2);
  addDim3D(ctx.groups.dimCabinet, new THREE.Vector3(200, 0, 210), new THREE.Vector3(200, 500, 210), new THREE.Vector3(38, 0, 0), 'ELDON H: 500 mm', 0xa78bfa, 10.2);
  addDim3D(ctx.groups.dimCabinet, new THREE.Vector3(200, 500, 0), new THREE.Vector3(200, 500, 210), new THREE.Vector3(30, 24, 0), 'ELDON D: 210 mm', 0xf59e0b, 9.8);

  addDim3D(ctx.groups.dimRails, new THREE.Vector3(-190, 0, 24), new THREE.Vector3(-190, state.rail1Y, 24), new THREE.Vector3(-34, 0, 0), `R1 Y: ${state.rail1Y} mm`, 0x10b981, 8.6);
  addDim3D(ctx.groups.dimRails, new THREE.Vector3(-190, state.rail1Y, 24), new THREE.Vector3(-190, state.rail2Y, 24), new THREE.Vector3(-34, 0, 0), `R1→R2: ${(state.rail2Y - state.rail1Y).toFixed(0)} mm`, 0x38bdf8, 8.6);
  addDim3D(ctx.groups.dimRails, new THREE.Vector3(-190, state.rail2Y, 24), new THREE.Vector3(-190, state.rail3Y, 24), new THREE.Vector3(-34, 0, 0), `R2→R3: ${(state.rail3Y - state.rail2Y).toFixed(0)} mm`, 0xf97316, 8.6);

  addDim3D(ctx.groups.dimDecks, new THREE.Vector3(149, deck1BotY + 25, zRear), new THREE.Vector3(149, deck1BotY + 25, zRear + M.downpipeTotalZ), new THREE.Vector3(28, 0, 0), 'Nested Deck Z: 150 mm', 0x38bdf8, 8.6);
  addDim3D(ctx.groups.dimDecks, new THREE.Vector3(149, deck1BotY + 25, zRear + M.downpipeTotalZ), new THREE.Vector3(149, deck1BotY + 25, M.encD - 1.5), new THREE.Vector3(28, 18, 0), `Door Clear: +${(M.encD - 1.5 - (zRear + M.downpipeTotalZ)).toFixed(1)} mm`, 0x10b981, 8.4);

  if (wRef && wFront) {
    const pipeY0 = deck2BotY - 6.0;
    addDim3D(ctx.groups.dimPvc, new THREE.Vector3(wRef.x - 16.75, pipeY0, wRef.z), new THREE.Vector3(wRef.x - 16.75, pipeY0 + M.pvcH, wRef.z), new THREE.Vector3(-34, 0, 14), 'DN25 Ø33.5×105 mm', 0x22d3ee, 8.6);
    addDim3D(ctx.groups.dimPvc, new THREE.Vector3(wFront.x - 24, state.rail2Y - 74.0, wFront.z), new THREE.Vector3(wFront.x + 24, state.rail2Y - 74.0, wFront.z), new THREE.Vector3(0, -18, 22), '4-G1/2-4 Barb Tee (49 mm)', 0x38bdf8, 8.4);
    addDim3D(ctx.groups.dimPvc, new THREE.Vector3(wFront.x, pipeY0 + M.pvcH + 6 + state.floatCal, wFront.z), new THREE.Vector3(wFront.x + 21, pipeY0 + M.pvcH + 6 + state.floatCal, wFront.z), new THREE.Vector3(0, 22, 16), 'U-PVC 45×25 (M10 / M6)', 0xf59e0b, 8.4);
  }

  const p0 = getPumpWorldPos(0, 3), p1 = getPumpWorldPos(1, 3);
  addDim3D(ctx.groups.dimPumps, new THREE.Vector3(p0.x, deck1BotY - 22, p0.z), new THREE.Vector3(p1.x, deck1BotY - 22, p1.z), new THREE.Vector3(0, -24, 16), 'Pump Pitch: 58×34 mm', 0x60a5fa, 8.6);
  const headroom = state.rail2Y - 74.0 - (deck1BotY + M.downpipeH);
  addDim3D(ctx.groups.dimPumps, new THREE.Vector3(p0.x, deck1BotY + M.downpipeH, p0.z), new THREE.Vector3(p0.x, state.rail2Y - 74.0, p0.z), new THREE.Vector3(-36, 0, 16), `Headroom: ${headroom.toFixed(0)} mm`, 0x10b981, 8.6);
  addDim3D(ctx.groups.dimPumps, new THREE.Vector3(-198, 182, 48), new THREE.Vector3(-198, 182, 161.4), new THREE.Vector3(-34, 0, 0), '10× Clips (12.6mm Pitch)', 0x10b981, 8.4);

  applyDimFilter();
}
