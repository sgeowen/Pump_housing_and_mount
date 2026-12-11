import * as THREE from 'three';
import { DRY_M } from './dryConstants.js';
import { dryState, dryCtx } from './dryState.js';
import { createDrySilkscreenPlane } from './dryMaterials.js';
import { disposeGroup, addEdges, createHexGeometry, buildFilletedPath, setShadowFlags } from '../three/geometry.js';

export function buildEsp32PvcPod() {
  disposeGroup(dryCtx.groups.espPod);
  const grp = dryCtx.groups.espPod;
  const mats = dryCtx.mats;

  const { podX, podZ, podBotY, podH, podOD, podID, glands } = DRY_M;
  const rOut = podOD / 2;
  const rIn = podID / 2;
  const podTopY = podBotY + podH;

  // 1. Two Stainless Wall Saddle Clamps (connecting PVC pod back to Z = 0 wall datum)
  [podBotY + 38, podTopY - 38].forEach((cy) => {
    const flange = new THREE.Mesh(new THREE.BoxGeometry(36, 26, 4), mats.stainless);
    flange.position.set(podX, cy, 2);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(20, 14, podZ - rOut + 4), mats.stainless);
    arm.position.set(podX, cy, (podZ - rOut) / 2 + 2);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(rOut + 3, rOut + 3, 20, 24, 1, true), mats.stainless);
    collar.position.set(podX, cy, podZ);
    addEdges(collar, 0x334155, 0.45);
    grp.add(flange, arm, collar);
  });

  // 2. DN50 White PVC Pipe Body (semi-translucent when podXray is ON)
  const pipePts = [
    new THREE.Vector2(rIn, 0),
    new THREE.Vector2(rOut, 0),
    new THREE.Vector2(rOut, podH),
    new THREE.Vector2(rIn, podH),
    new THREE.Vector2(rIn, 0)
  ];
  const pipeGeo = new THREE.LatheGeometry(pipePts, 32);
  const pipeMat = dryState.podXray ? mats.pvcPipeXray : mats.pvcPipeWhite;
  const pipeMesh = new THREE.Mesh(pipeGeo, pipeMat);
  pipeMesh.position.set(podX, podBotY, podZ);
  addEdges(pipeMesh, 0x64748b, 0.38);
  grp.add(pipeMesh);

  // Top Solvent-Welded End Cap (sealed dome for outdoor Wi-Fi visibility)
  const topCap = new THREE.Mesh(new THREE.CylinderGeometry(rOut + 4, rOut + 4, 24, 28), mats.pvcPipeWhite);
  topCap.position.set(podX, podTopY + 8, podZ);
  addEdges(topCap, 0x64748b, 0.4);
  grp.add(topCap);

  // Bottom Threaded Inspection Screw Cap (with knurled grip lugs)
  const botCap = new THREE.Mesh(new THREE.CylinderGeometry(rOut + 4.5, rOut + 4.5, 22, 28), mats.pvcPressure);
  botCap.position.set(podX, podBotY - 8, podZ);
  const screwKnob = new THREE.Mesh(createHexGeometry(28, 12, 0), mats.pvcPressure);
  screwKnob.position.set(podX, podBotY - 22, podZ);
  addEdges(botCap, 0x334155, 0.45);
  grp.add(botCap, screwKnob);

  // 3. Internal PVC Mounting Sled + ESP32-WROOM-32 DevKit
  const sled = new THREE.Mesh(new THREE.BoxGeometry(34, 130, 3.0), mats.pvcPipeWhite);
  sled.position.set(podX, podBotY + 95, podZ - 4);
  grp.add(sled);

  const espY = podBotY + 115;
  const espZ = podZ + 1.5;
  const espPcb = new THREE.Mesh(new THREE.BoxGeometry(28, 56, 1.8), mats.pcbEspDark);
  espPcb.position.set(podX, espY, espZ);
  addEdges(espPcb, 0x0f172a, 0.5);
  grp.add(espPcb);

  // Silver RF Shield Can + Top PCB Wi-Fi Trace Antenna (pointing up inside non-metallic PVC!)
  const rfCan = new THREE.Mesh(new THREE.BoxGeometry(18, 16, 3.2), mats.chrome);
  rfCan.position.set(podX, espY + 12, espZ + 2.4);
  const antArea = new THREE.Mesh(new THREE.BoxGeometry(18, 9, 0.6), mats.pcbEspDark);
  antArea.position.set(podX, espY + 25, espZ + 1.1);
  const antTrace = new THREE.Mesh(new THREE.BoxGeometry(14, 5, 0.4), mats.goldPin);
  antTrace.position.set(podX, espY + 25, espZ + 1.5);
  grp.add(rfCan, antArea, antTrace);

  // Dual pin headers + downward USB-C port
  [-11.5, 11.5].forEach((hx) => {
    const hdr = new THREE.Mesh(new THREE.BoxGeometry(3.2, 46, 4.5), mats.ldpeBlack);
    hdr.position.set(podX + hx, espY - 3, espZ + 2.5);
    grp.add(hdr);
  });
  const usbPort = new THREE.Mesh(new THREE.BoxGeometry(9.0, 7.5, 3.5), mats.chrome);
  usbPort.position.set(podX, espY - 26, espZ + 2.2);
  grp.add(usbPort);

  // Live Glowing Cyan ESP32 Wi-Fi/I2C Status LED
  const espLedMat = new THREE.MeshStandardMaterial({
    color: 0x06b6d4,
    emissive: 0x06b6d4,
    emissiveIntensity: 1.2,
    roughness: 0.2
  });
  espLedMat.clippingPlanes = dryCtx.clipPlanes;
  const espLed = new THREE.Mesh(new THREE.SphereGeometry(2.1, 10, 8), espLedMat);
  espLed.position.set(podX + 6, espY - 14, espZ + 2.5);
  grp.add(espLed);
  dryCtx.channelLeds.espLed = { mesh: espLed, mat: espLedMat };

  // Front Curved Identification Badge on PVC Pod
  const podLbl = createDrySilkscreenPlane('ESP32 PVC POD', 'WIFI CLEAR • I2C + 5V_ISO', 52, 16, '#06b6d4');
  podLbl.position.set(podX, podBotY + 38, podZ + rOut + 1.2);
  grp.add(podLbl);

  // 4. Right-side M12 Gland on PVC Pod + Short Shielded I2C Cable -> Cabinet Left Wall
  const podGland = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 6.5, 12, 14), mats.wireCyan);
  podGland.rotation.z = Math.PI / 2;
  podGland.position.set(podX + rOut + 4, espY - 20, podZ);
  grp.add(podGland);

  const i2cCurve = buildFilletedPath([
    new THREE.Vector3(podX + rOut + 8, espY - 20, podZ),
    new THREE.Vector3(podX + rOut + 20, espY - 20, podZ),
    new THREE.Vector3(-214, glands.espI2c.y, glands.espI2c.z),
    new THREE.Vector3(glands.espI2c.x + 2, glands.espI2c.y, glands.espI2c.z)
  ], 10);
  const i2cCable = new THREE.Mesh(new THREE.TubeGeometry(i2cCurve, 28, 3.6, 10, false), mats.wireCyan);
  grp.add(i2cCable);

  setShadowFlags(grp, true, true);
  return {
    espI2cCurve: i2cCurve,
    espLedPos: new THREE.Vector3(podX, espY - 20, podZ)
  };
}
