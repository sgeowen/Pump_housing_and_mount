import * as THREE from 'three';
import { DRY_M, DRY_BEACON_DUR } from './dryConstants.js';
import { dryCamLerp, dryCtx } from './dryState.js';

export function flyDryCamera(pos, target) {
  dryCamLerp.active = true;
  dryCamLerp.startPos.copy(dryCtx.camera.position);
  dryCamLerp.endPos.copy(pos);
  dryCamLerp.startTarget.copy(dryCtx.controls.target);
  dryCamLerp.endTarget.copy(target);
  dryCamLerp.t = 0;
}

export function getDryDefaultCameraPose() {
  const narrow = typeof window !== 'undefined' && window.innerWidth < 960;
  if (narrow) {
    return {
      pos: new THREE.Vector3(-15, 340, 2100),
      target: new THREE.Vector3(-10, 310, 75)
    };
  }
  return {
    pos: new THREE.Vector3(240, 310, 960),
    target: new THREE.Vector3(-25, 245, 75)
  };
}

export function applyDryCameraPreset(name) {
  const { pcb3, pcb1, pcb2a, airBay, podX, podBotY, podZ, glands } = DRY_M;
  if (name === 'front34') {
    const def = getDryDefaultCameraPose();
    flyDryCamera(def.pos, def.target);
  }
  if (name === 'esppod')    flyDryCamera(new THREE.Vector3(-470, 415, 290), new THREE.Vector3(podX + 35, podBotY + 95, podZ));
  if (name === 'pcb3')      flyDryCamera(new THREE.Vector3(pcb3.cx - 35, pcb3.cy + 15, 260), new THREE.Vector3(pcb3.cx, pcb3.cy, 32));
  if (name === 'pcb1')      flyDryCamera(new THREE.Vector3(pcb1.cx + 45, pcb1.cy + 15, 260), new THREE.Vector3(pcb1.cx, pcb1.cy, 35));
  if (name === 'drivers')   flyDryCamera(new THREE.Vector3(0, pcb2a.cy + 15, 340), new THREE.Vector3(0, pcb2a.cy, 35));
  if (name === 'airpump')   flyDryCamera(new THREE.Vector3(airBay.cx + 95, airBay.cy + 65, 310), new THREE.Vector3(airBay.cx + 45, airBay.cy + 15, 65));
  if (name === 'glands')    flyDryCamera(new THREE.Vector3(160, -85, 320), new THREE.Vector3(10, -45, 90));
  if (name === 'isolation') flyDryCamera(new THREE.Vector3(-210, 295, 560), new THREE.Vector3(-20, 295, 35));
}

export function triggerDryBeacon(coords) {
  dryCtx.groups.beacon.position.set(...coords);
  dryCtx.groups.beacon.visible = true;
  dryCtx.beaconTimer = DRY_BEACON_DUR;
}
