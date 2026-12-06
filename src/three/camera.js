import * as THREE from 'three';
import { M, BEACON_DUR } from '../config/constants.js';
import { state, camLerp, ctx } from '../state/appState.js';

export function flyCamera(pos, target) {
  camLerp.active = true;
  camLerp.startPos.copy(ctx.camera.position);
  camLerp.endPos.copy(pos);
  camLerp.startTarget.copy(ctx.controls.target);
  camLerp.endTarget.copy(target);
  camLerp.t = 0;
}

export function applyCameraPreset(name) {
  if (name === 'front34')   flyCamera(new THREE.Vector3(270, 295, 625), new THREE.Vector3(0, 240, 85));
  if (name === 'pvcdetail') flyCamera(new THREE.Vector3(125, state.rail2Y + 42, 265), new THREE.Vector3(10, state.rail2Y + 18, 120));
  if (name === 'leftup')    flyCamera(new THREE.Vector3(-345, 195, 255), new THREE.Vector3(-178, 155, 105));
  if (name === 'rightdown') flyCamera(new THREE.Vector3(345, 195, 255), new THREE.Vector3(178, 155, 105));
  if (name === 'barbs')     flyCamera(new THREE.Vector3(110, state.rail2Y - 82, 255), new THREE.Vector3(0, state.rail2Y - 88, 110));
  if (name === 'basement')  flyCamera(new THREE.Vector3(175, 82, 325), new THREE.Vector3(0, 52, 105));
  if (name === 'walltool')  flyCamera(new THREE.Vector3(45, M.toolWallY + 25, M.toolWallZ + 125), new THREE.Vector3(M.toolWallX, M.toolWallY, M.toolWallZ));
  if (name === 'rearwire')  flyCamera(new THREE.Vector3(-230, 285, -240), new THREE.Vector3(0, 250, 12));
}

export function triggerBeacon(targetCoords) {
  ctx.groups.beacon.position.set(...targetCoords);
  ctx.groups.beacon.visible = true;
  ctx.beaconTimer = BEACON_DUR;
}
