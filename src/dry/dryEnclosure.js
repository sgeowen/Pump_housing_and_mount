import * as THREE from 'three';
import { DRY_M } from './dryConstants.js';
import { dryState, dryCtx } from './dryState.js';
import { disposeGroup, addEdges, createHexGeometry, setShadowFlags } from '../three/geometry.js';

function makeDryCableGland(outerR, nutH, collarMat, bodyMat) {
  const grp = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(outerR * 1.15, outerR * 1.15, 4.0, 16), bodyMat);
  base.position.y = 2.0;
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(outerR * 0.88, outerR * 0.88, nutH, 16), bodyMat);
  barrel.position.y = -nutH / 2;
  const domeNut = new THREE.Mesh(createHexGeometry(outerR * 2.0, nutH * 0.65, outerR * 0.55), collarMat);
  domeNut.position.y = -nutH * 0.9;
  const boot = new THREE.Mesh(new THREE.CylinderGeometry(outerR * 0.52, outerR * 0.78, 7.0, 14), collarMat);
  boot.position.y = -nutH - 2.5;
  grp.add(base, barrel, domeNut, boot);
  return grp;
}

function makeDryWireDuct(cx, cy, w, h, d, mats) {
  const grp = new THREE.Group();
  const backZ = DRY_M.galvFrontZ;
  const t = 2.0;

  // Rear base plate
  const back = new THREE.Mesh(new THREE.BoxGeometry(w, h, t), mats.ductGrey);
  back.position.set(cx, cy, backZ + t / 2);
  addEdges(back, 0x1e293b, 0.35);
  grp.add(back);

  // Slotted finger walls (top & bottom)
  const slotPitch = 14.0;
  const fingerW = 6.5;
  const count = Math.floor((w - 10) / slotPitch);
  const startX = cx - ((count - 1) * slotPitch) / 2;
  const fingerGeo = new THREE.BoxGeometry(fingerW, t, d - t);

  for (let i = 0; i < count; i++) {
    const fx = startX + i * slotPitch;
    const fTop = new THREE.Mesh(fingerGeo, mats.ductGrey);
    fTop.position.set(fx, cy + h / 2 - t / 2, backZ + t + (d - t) / 2);
    const fBot = new THREE.Mesh(fingerGeo, mats.ductGrey);
    fBot.position.set(fx, cy - h / 2 + t / 2, backZ + t + (d - t) / 2);
    grp.add(fTop, fBot);
  }

  // Translucent front clip-on duct cover outline so internal wires stay visible
  const coverMat = new THREE.MeshPhysicalMaterial({
    color: 0x94a3b8, roughness: 0.38, metalness: 0.05, transparent: true, opacity: 0.24, depthWrite: false
  });
  coverMat.clippingPlanes = dryCtx.clipPlanes;
  const cover = new THREE.Mesh(new THREE.BoxGeometry(w, h, 2.0), coverMat);
  cover.position.set(cx, cy, backZ + d + 1.0);
  addEdges(cover, 0x334155, 0.45);
  grp.add(cover);

  return grp;
}

export function buildDryEnclosure() {
  disposeGroup(dryCtx.groups.enclosure);
  disposeGroup(dryCtx.groups.backplate);

  const mats = dryCtx.mats;
  const { encW: w, encH: h, encD: d, wallT: t, glands } = DRY_M;

  const addWall = (sx, sy, sz, x, y, z) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), mats.eldonShell);
    m.position.set(x, y, z);
    m.receiveShadow = true;
    addEdges(m, 0xa16207, 0.45);
    dryCtx.groups.enclosure.add(m);
  };
  addWall(w, h, t, 0, h / 2, t / 2);
  addWall(t, h, d, -w / 2 + t / 2, h / 2, d / 2);
  addWall(t, h, d,  w / 2 - t / 2, h / 2, d / 2);
  addWall(w, t, d, 0, h - t / 2, d / 2);
  addWall(w, t, d, 0, t / 2, d / 2);

  // Formed Rain-Gutter Front Lip around Cabinet Opening
  const lipTop = new THREE.Mesh(new THREE.BoxGeometry(w + 3, 5.0, 8.0), mats.eldonShell);
  lipTop.position.set(0, h - 2.5, d + 2.0);
  const lipBot = new THREE.Mesh(new THREE.BoxGeometry(w + 3, 5.0, 6.0), mats.eldonShell);
  lipBot.position.set(0, 2.5, d + 1.0);
  dryCtx.groups.enclosure.add(lipTop, lipBot);

  // 4x Rear Wall-Mount Keyhole Brackets (exterior corners at Z = -2.5 mm)
  [-w / 2 + 18, w / 2 - 18].forEach((mx) => {
    [24, h - 24].forEach((my) => {
      const lug = new THREE.Mesh(new THREE.BoxGeometry(20, 20, 4), mats.darkSteel);
      lug.position.set(mx, my, -2.5);
      dryCtx.groups.enclosure.add(lug);
    });
  });

  // Left-side Chrome Concealed Pin Hinges
  [95, 405].forEach((hy) => {
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, 26.0, 16), mats.chrome);
    pin.position.set(-w / 2 - 2.5, hy, d);
    pin.castShadow = true;
    dryCtx.groups.enclosure.add(pin);
  });

  // Hinged RAL 1021 Yellow Door
  dryCtx.groups.doorPivot = new THREE.Group();
  dryCtx.groups.doorPivot.position.set(-w / 2, 0, d);
  const doorMesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, 2.4), mats.eldonDoor);
  doorMesh.position.set(w / 2, h / 2, 1.2);
  addEdges(doorMesh, 0xca8a04, 0.50);
  dryCtx.groups.doorPivot.add(doorMesh);

  // Interior stiffening return lips on door
  const dLipL = new THREE.Mesh(new THREE.BoxGeometry(2.0, h - 10, 14.0), mats.eldonDoor);
  dLipL.position.set(8, h / 2, -6.5);
  const dLipR = dLipL.clone();
  dLipR.position.x = w - 8;
  dryCtx.groups.doorPivot.add(dLipL, dLipR);

  // Exterior ELECTRICALS / DRY CABINET Badge
  const badge = new THREE.Mesh(new THREE.PlaneGeometry(160, 35), mats.eldonBadge);
  badge.position.set(w / 2, h - 42, 2.8);
  dryCtx.groups.doorPivot.add(badge);

  // IP66 Foamed Polyurethane Black Gasket + Twin Chrome Quarter-Turn Cam Locks
  const gTop = new THREE.Mesh(new THREE.BoxGeometry(w - 24, 5, 3), mats.gasketBlack);
  gTop.position.set(w / 2, h - 14, -1.5);
  const gBot = gTop.clone(); gBot.position.y = 14;
  const gL = new THREE.Mesh(new THREE.BoxGeometry(5, h - 24, 3), mats.gasketBlack);
  gL.position.set(14, h / 2, -1.5);
  const gR = gL.clone(); gR.position.x = w - 14;
  dryCtx.groups.doorPivot.add(gTop, gBot, gL, gR);

  [140, 360].forEach((ly) => {
    const bezel = new THREE.Mesh(new THREE.CylinderGeometry(10.5, 11.2, 2.2, 20), mats.darkSteel);
    bezel.rotation.x = Math.PI / 2; bezel.position.set(w - 22, ly, 3.0);
    const lock = new THREE.Mesh(new THREE.CylinderGeometry(8.0, 8.0, 6.5, 20), mats.chrome);
    lock.rotation.x = Math.PI / 2; lock.position.set(w - 22, ly, 4.4);
    const slot = new THREE.Mesh(new THREE.BoxGeometry(2.4, 9.0, 1.5), mats.gasketBlack);
    slot.position.set(w - 22, ly, 7.8);
    dryCtx.groups.doorPivot.add(bezel, lock, slot);
  });

  dryCtx.groups.doorPivot.rotation.y = -THREE.MathUtils.degToRad(dryState.doorDeg);
  dryCtx.groups.enclosure.add(dryCtx.groups.doorPivot);

  // Galvanized Steel Backplate (350 x 470 x 2 mm, front at Z = 17 mm)
  const galv = new THREE.Mesh(new THREE.BoxGeometry(DRY_M.galvW, DRY_M.galvH, DRY_M.galvT), mats.galvPlate);
  galv.position.set(0, DRY_M.encH / 2, DRY_M.galvFrontZ - DRY_M.galvT / 2);
  galv.castShadow = true;
  galv.receiveShadow = true;
  addEdges(galv, 0x64748b, 0.45);
  dryCtx.groups.backplate.add(galv);

  // 4x 15 mm Backplate Mounting Studs + M8 Hex Flange Nuts
  const studGeo = new THREE.CylinderGeometry(4.0, 4.0, 15.0, 12);
  studGeo.rotateX(Math.PI / 2);
  const nutGeo = createHexGeometry(13.0, 5.0, 4.0);
  nutGeo.rotateX(Math.PI / 2);
  [-158, 158].forEach((sx) => {
    [32, 468].forEach((sy) => {
      const st = new THREE.Mesh(studGeo, mats.darkSteel);
      st.position.set(sx, sy, 8.5);
      const nt = new THREE.Mesh(nutGeo, mats.chrome);
      nt.position.set(sx, sy, DRY_M.galvFrontZ + 0.5);
      dryCtx.groups.backplate.add(st, nt);
    });
  });

  // Earth bonding stud on bottom-left of backplate
  const peStud = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 3.5, 10.0, 12), mats.brass);
  peStud.rotation.x = Math.PI / 2;
  peStud.position.set(-164, 24, DRY_M.galvFrontZ + 5.0);
  const peCollar = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 5.5, 2.0, 12), mats.wireGreen);
  peCollar.rotation.x = Math.PI / 2;
  peCollar.position.set(-164, 24, DRY_M.galvFrontZ + 2.0);
  dryCtx.groups.backplate.add(peStud, peCollar);

  // 2x Slotted PVC Wiring Ducts (Upper Y=330 mm, Lower Y=157 mm)
  const upperDuct = makeDryWireDuct(DRY_M.ductUpper.cx, DRY_M.ductUpper.cy, DRY_M.ductUpper.w, DRY_M.ductUpper.h, DRY_M.ductUpper.d, mats);
  const lowerDuct = makeDryWireDuct(DRY_M.ductLower.cx, DRY_M.ductLower.cy, DRY_M.ductLower.w, DRY_M.ductLower.h, DRY_M.ductLower.d, mats);
  dryCtx.groups.backplate.add(upperDuct, lowerDuct);

  // Bottom Wall Cable & Breather Glands (Y = 0)
  const addBotGland = (pos, r, hLen, cMat, bMat) => {
    const g = makeDryCableGland(r, hLen, cMat, bMat);
    g.position.set(pos.x, pos.y, pos.z);
    dryCtx.groups.backplate.add(g);
  };
  addBotGland(glands.psuIn,        7.5, 13.0, mats.ldpeBlack, mats.ldpeBlack);
  addBotGland(glands.wetSensUmb,  11.5, 16.0, mats.glandGrey, mats.glandGrey); // 23-core shielded sensor umbilical
  addBotGland(glands.wetPumpUmb,  11.5, 16.0, mats.ldpeBlack, mats.ldpeBlack); // 22-core braided pump umbilical
  addBotGland(glands.tank10kValve, 7.5, 13.0, mats.termBlue,  mats.ldpeBlack);

  // M20 Filtered Breather Vent Gland (Bottom-Right X = +145, Y = 0, Z = 80)
  const breatherGrp = new THREE.Group();
  breatherGrp.position.set(glands.airBreather.x, 0, glands.airBreather.z);
  const bBody = new THREE.Mesh(createHexGeometry(26.0, 10.0, 6.0), mats.stainless);
  bBody.position.y = -10.0;
  const bCap = new THREE.Mesh(new THREE.CylinderGeometry(12.5, 12.5, 8.0, 20), mats.stainless);
  bCap.position.y = -14.0;
  const bMeshFilter = new THREE.Mesh(new THREE.CylinderGeometry(9.0, 9.0, 3.0, 16), mats.darkSteel);
  bMeshFilter.position.y = -18.5;
  const bBarb = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.8, 12.0, 12), mats.brass);
  bBarb.position.y = 6.0;
  breatherGrp.add(bBody, bCap, bMeshFilter, bBarb);
  dryCtx.groups.backplate.add(breatherGrp);

  // Right Wall Glands (X = +200 mm)
  const gPvcSens = makeDryCableGland(7.5, 13.0, mats.glandGrey, mats.glandGrey);
  gPvcSens.rotation.z = Math.PI / 2;
  gPvcSens.position.set(glands.pvcSensors.x, glands.pvcSensors.y, glands.pvcSensors.z);
  dryCtx.groups.backplate.add(gPvcSens);

  const gPvcVlv = makeDryCableGland(7.5, 13.0, mats.termBlue, mats.ldpeBlack);
  gPvcVlv.rotation.z = Math.PI / 2;
  gPvcVlv.position.set(glands.pvcValve.x, glands.pvcValve.y, glands.pvcValve.z);
  dryCtx.groups.backplate.add(gPvcVlv);

  // Bulkhead Airline Barb on Right Wall (X = +200, Y = 110, Z = 85)
  const airBulkGrp = new THREE.Group();
  airBulkGrp.position.set(glands.airOutBarb.x, glands.airOutBarb.y, glands.airOutBarb.z);
  const abHex = new THREE.Mesh(createHexGeometry(14.0, 6.0, 2.5), mats.brass);
  abHex.rotation.z = Math.PI / 2;
  abHex.position.x = 3.0;
  const abInBarb = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.4, 14.0, 12), mats.brass);
  abInBarb.rotation.z = Math.PI / 2;
  abInBarb.position.x = -7.0;
  const abOutBarb = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.4, 14.0, 12), mats.brass);
  abOutBarb.rotation.z = -Math.PI / 2;
  abOutBarb.position.x = 9.0;
  airBulkGrp.add(abHex, abInBarb, abOutBarb);
  dryCtx.groups.backplate.add(airBulkGrp);

  // Left Wall M12 Shielded I2C Gland (X = -200, Y = 412, Z = 55)
  const gEspI2c = makeDryCableGland(6.5, 12.0, mats.wireCyan, mats.ldpeBlack);
  gEspI2c.rotation.z = -Math.PI / 2;
  gEspI2c.position.set(glands.espI2c.x, glands.espI2c.y, glands.espI2c.z);
  dryCtx.groups.backplate.add(gEspI2c);

  setShadowFlags(dryCtx.groups.backplate, true, true);
}
