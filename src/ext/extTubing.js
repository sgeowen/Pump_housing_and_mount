import * as THREE from 'three';
import { EXT_M, getElecBottomY } from './extConstants.js';
import { extState } from './extState.js';
import { UNIT_COLORS } from '../config/constants.js';
import { addEdges, setShadowFlags } from '../three/geometry.js';

export function buildExternalTubing(grp, contInfo, pvcInfo, mats) {
  let inputLenMm = 0;
  let outputLenMm = 0;

  const wetBotY = EXT_M.wetBottomY;
  const elecBotY = getElecBottomY();
  const cabZ = EXT_M.cabRearZ;
  const wallZ = EXT_M.wallFaceZ; // -45.5 mm (41 mm rear cavity spans Z = -45.5 .. -4.5 mm behind pine rails)
  const { colX, colZ, colTopY } = pvcInfo;
  const pvcOnLeft = colX < 0;
  const bundleRiseX = pvcOnLeft ? -246 : 246; // 14 mm clear of 432 mm rain hood (±216 mm)
  const bundleRiseZ = cabZ + 92;              // +136.5 mm

  const containerPorts = contInfo.ports;
  const grommetPos = contInfo.grommetPos;
  const midGrommetZ = contInfo.midGrommetZ || (EXT_M.chemCabZ0 + 26);

  if (extState.showTubes) {
    // --- 1. 10x INPUT SUCTION TUBES (GRILLSKÄR vessels -> mid-shelf rear slot -> SS worktop collar -> Wet gland) ---
    containerPorts.forEach((port, idx) => {
      const color = UNIT_COLORS[idx % UNIT_COLORS.length];
      const mat = new THREE.MeshPhysicalMaterial({
        color,
        roughness: 0.24,
        metalness: 0.04,
        clearcoat: 0.45
      });

      const p0 = port.topPort.clone();
      const gromX = grommetPos.x - 90 + idx * 20;
      const gromZ = grommetPos.z - 10 + Math.floor(idx / 5) * 20;
      const glandX = -90 + idx * 20;
      const glandZ = cabZ + 122;

      const pts = [p0];
      if (port.shelf === 'bottom') {
        const slotX = EXT_M.chemCabX - 180 + idx * 120;
        pts.push(
          new THREE.Vector3(p0.x, 464, p0.z),
          new THREE.Vector3(slotX, 464, midGrommetZ),
          new THREE.Vector3(slotX, 504, midGrommetZ),
          new THREE.Vector3(slotX, 868, midGrommetZ + 8)
        );
      } else {
        pts.push(new THREE.Vector3(p0.x, Math.min(882, p0.y + 42), p0.z));
      }
      pts.push(
        new THREE.Vector3(gromX, EXT_M.chemCabH - 18, gromZ),
        new THREE.Vector3(gromX, grommetPos.y + 24, gromZ),
        new THREE.Vector3(glandX, wetBotY - 38, glandZ),
        new THREE.Vector3(glandX, wetBotY - 4, glandZ)
      );

      const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.2);
      inputLenMm += curve.getLength();
      grp.add(new THREE.Mesh(new THREE.TubeGeometry(curve, port.shelf === 'bottom' ? 56 : 40, 3.2, 8, false), mat));
    });

    // --- 2. 10x GROUPED DOSING OUTPUT TUBES (Wet bottom gland -> UV split sleeve -> PVC top cap, 99 mm air gap) ---
    for (let idx = 0; idx < 10; idx++) {
      const color = UNIT_COLORS[idx % UNIT_COLORS.length];
      const mat = new THREE.MeshPhysicalMaterial({
        color,
        roughness: 0.24,
        metalness: 0.04,
        clearcoat: 0.45
      });

      const ringAngle = (idx / 10) * Math.PI * 2;
      const ringR = 10.5;
      const bx = Math.cos(ringAngle) * ringR;
      const bz = Math.sin(ringAngle) * ringR;

      const glandX = -90 + idx * 20;
      const glandZ = cabZ + 88;
      const capR = Math.min(extState.pvcColOD * 0.34, 42);
      const capX = colX + Math.cos(ringAngle) * capR;
      const capZ = colZ + Math.sin(ringAngle) * capR;

      const pts = [
        new THREE.Vector3(glandX, wetBotY - 4, glandZ),
        new THREE.Vector3(glandX, wetBotY - 56, glandZ),
        new THREE.Vector3(bundleRiseX + bx, wetBotY - 46, bundleRiseZ + bz),
        new THREE.Vector3(bundleRiseX + bx, (wetBotY + colTopY) * 0.5, bundleRiseZ + bz),
        new THREE.Vector3(bundleRiseX + bx, colTopY + 55, bundleRiseZ + bz),
        new THREE.Vector3(colX + (pvcOnLeft ? 1 : -1) * extState.pvcColOD * 0.5 + bx * 0.6, colTopY + 90, colZ + bz * 0.6),
        new THREE.Vector3(capX, colTopY + 85, capZ),
        new THREE.Vector3(capX, colTopY + 34, capZ)
      ];

      const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.25);
      outputLenMm += curve.getLength();
      grp.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 64, 3.2, 8, false), mat));
    }

    // Translucent dark UV-stabilized split corrugated sleeve segments + tie collars (only on actual output bundle)
    const uvBundleMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.78,
      metalness: 0.06,
      transparent: true,
      opacity: 0.48
    });
    const sleeveH = Math.max(80, colTopY - wetBotY - 120);
    const uvBundle = new THREE.Mesh(new THREE.CylinderGeometry(16.5, 16.5, sleeveH, 18, 1, true), uvBundleMat);
    uvBundle.position.set(bundleRiseX, wetBotY + 60 + sleeveH / 2, bundleRiseZ);
    grp.add(uvBundle);

    const tieGeo = new THREE.CylinderGeometry(18, 18, 14, 16);
    for (let ty = wetBotY + 90; ty <= colTopY - 20; ty += 340) {
      const tie = new THREE.Mesh(tieGeo, mats.ldpeBlack);
      tie.position.set(bundleRiseX, ty, bundleRiseZ);
      grp.add(tie);
    }
  }

  // --- 3. 25 MM METRIC LINE (Tank shoulder +688 -> Iso Valve +615 -> Y-Strainer +568 -> Tee -430 -> NC Valve -498 -> Right Conduit -544) ---
  const line25Y = 320;
  const line25Z = wallZ + 22; // -23.5 mm (inside 55 mm rear chase behind GRILLSKÄR)
  const teeX = -430;
  const valveX = -498;
  const condZ = wallZ + 65;   // +19.5 mm
  const condPipeTankX = -544; // Right poly riser inside Ø90 conduit
  const condTankZ = condZ - 6;

  const metric25Mat = new THREE.MeshPhysicalMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.08, clearcoat: 0.25 });
  const blueStripeMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35 });
  const valveBodyMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4 });
  const unionMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.35 });
  const actMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.25 });
  const leverRedMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 });

  // Tank bulkhead flange on curved tank left shoulder
  const tankBulkX = 688;
  const tankBulkZ = wallZ + 178;
  const bulkhead = new THREE.Mesh(new THREE.CylinderGeometry(24, 24, 28, 20), mats.pvcPressure);
  bulkhead.rotation.z = Math.PI / 2;
  bulkhead.position.set(tankBulkX, line25Y, tankBulkZ);
  addEdges(bulkhead, 0x1e293b, 0.45);
  grp.add(bulkhead);

  // Manual 25 mm isolation ball valve + red lever + downstream barrel union
  const isoX = 615;
  const isoZ = wallZ + 125;
  const isoBody = new THREE.Mesh(new THREE.CylinderGeometry(18, 18, 44, 16), mats.pvcPressure);
  isoBody.rotation.z = Math.PI / 2;
  isoBody.position.set(isoX, line25Y, isoZ);
  addEdges(isoBody, 0x1e293b, 0.45);
  grp.add(isoBody);

  const isoStem = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 16, 12), mats.stainless);
  isoStem.position.set(isoX, line25Y + 18, isoZ + 4);
  grp.add(isoStem);

  const isoLever = new THREE.Mesh(new THREE.BoxGeometry(58, 10, 14), leverRedMat);
  isoLever.position.set(isoX + 12, line25Y + 26, isoZ + 8);
  addEdges(isoLever, 0x7f1d1d, 0.4);
  grp.add(isoLever);

  const isoUnion = new THREE.Mesh(new THREE.CylinderGeometry(23, 23, 18, 8), unionMat);
  isoUnion.rotation.z = Math.PI / 2;
  isoUnion.position.set(isoX - 30, line25Y, isoZ);
  addEdges(isoUnion, 0x1e3a8a, 0.45);
  grp.add(isoUnion);

  // Inline 25 mm mesh Y-strainer downstream of isolation valve + union
  const strX = 568;
  const strZ = wallZ + 72;
  const yStrBody = new THREE.Mesh(new THREE.CylinderGeometry(17, 17, 46, 16), mats.pvcPressure);
  yStrBody.rotation.z = Math.PI / 2;
  yStrBody.position.set(strX, line25Y, strZ);
  addEdges(yStrBody, 0x1e293b, 0.45);
  grp.add(yStrBody);

  const yStrBowl = new THREE.Mesh(new THREE.CylinderGeometry(14, 14, 44, 16), mats.pvcPressure);
  yStrBowl.rotation.z = -Math.PI / 4;
  yStrBowl.position.set(strX - 8, line25Y - 22, strZ);
  addEdges(yStrBowl, 0x1e293b, 0.45);
  grp.add(yStrBowl);

  const yStrCap = new THREE.Mesh(new THREE.CylinderGeometry(15.5, 15.5, 10, 12), mats.ldpeBlack);
  yStrCap.rotation.z = -Math.PI / 4;
  yStrCap.position.set(strX - 24, line25Y - 38, strZ);
  grp.add(yStrCap);

  const curve25 = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(tankBulkX, line25Y, tankBulkZ),
      new THREE.Vector3(isoX, line25Y, isoZ),
      new THREE.Vector3(535, line25Y, line25Z),
      new THREE.Vector3(100, line25Y, line25Z),
      new THREE.Vector3(teeX, line25Y, line25Z),
      new THREE.Vector3(valveX, line25Y, line25Z),
      new THREE.Vector3(condPipeTankX, line25Y, condTankZ)
    ],
    false,
    'catmullrom',
    0.15
  );
  const tankLineLenMm = Math.round(curve25.getLength());
  grp.add(new THREE.Mesh(new THREE.TubeGeometry(curve25, 84, 12.5, 14, false), metric25Mat));

  const condElbowTank = new THREE.Mesh(new THREE.CylinderGeometry(18, 18, 28, 16), mats.ldpeBlack);
  condElbowTank.position.set(condPipeTankX, line25Y, condTankZ);
  addEdges(condElbowTank, 0x0f172a, 0.4);
  grp.add(condElbowTank);

  const stripe25 = new THREE.Mesh(new THREE.BoxGeometry(950, 3.5, 1.5), blueStripeMat);
  stripe25.position.set(50, line25Y, line25Z + 12.2);
  grp.add(stripe25);

  [460, 160, -140, -370].forEach((clipX) => {
    const plate = new THREE.Mesh(new THREE.BoxGeometry(16, 46, 4), mats.stainless);
    plate.position.set(clipX, line25Y, wallZ + 2);
    grp.add(plate);
    const clip = new THREE.Mesh(new THREE.CylinderGeometry(14.5, 14.5, 14, 16), mats.stainless);
    clip.rotation.z = Math.PI / 2;
    clip.position.set(clipX, line25Y, line25Z);
    addEdges(clip, 0x334155, 0.35);
    grp.add(clip);
  });

  // 25 mm Supply Tee (upstream of tank motorised valve, at X = -430)
  const teeBody = new THREE.Mesh(new THREE.CylinderGeometry(17.5, 17.5, 62, 18), mats.pvcPressure);
  teeBody.rotation.z = Math.PI / 2;
  teeBody.position.set(teeX, line25Y, line25Z);
  addEdges(teeBody, 0x1e293b, 0.45);
  grp.add(teeBody);

  const teeBranch = new THREE.Mesh(new THREE.CylinderGeometry(14, 15.5, 32, 16), mats.pvcPressure);
  teeBranch.position.set(teeX, line25Y + 16, line25Z);
  addEdges(teeBranch, 0x1e293b, 0.45);
  grp.add(teeBranch);

  // 25 mm 2-Wire Auto-Return NC IP67 Tank Ball Valve (X = -498, Y = 320) + SS wall bracket
  const vBody = new THREE.Mesh(new THREE.CylinderGeometry(18, 18, 44, 18), valveBodyMat);
  vBody.rotation.z = Math.PI / 2;
  vBody.position.set(valveX, line25Y, line25Z);
  addEdges(vBody, 0x0f172a, 0.45);
  grp.add(vBody);

  const vBracket = new THREE.Mesh(new THREE.BoxGeometry(26, 34, 22), mats.stainless);
  vBracket.position.set(valveX, line25Y, wallZ + 11);
  addEdges(vBracket, 0x334155, 0.4);
  grp.add(vBracket);
  const vWallFlange = new THREE.Mesh(new THREE.BoxGeometry(58, 56, 5), mats.stainless);
  vWallFlange.position.set(valveX, line25Y, wallZ + 2.5);
  addEdges(vWallFlange, 0x334155, 0.4);
  grp.add(vWallFlange);

  [valveX - 26, valveX + 26].forEach((ux) => {
    const nut = new THREE.Mesh(new THREE.CylinderGeometry(22, 22, 16, 8), unionMat);
    nut.rotation.z = Math.PI / 2;
    nut.position.set(ux, line25Y, line25Z);
    addEdges(nut, 0x1e3a8a, 0.45);
    grp.add(nut);
  });

  const vStem = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 22, 14), mats.stainless);
  vStem.rotation.x = Math.PI / 2;
  vStem.position.set(valveX, line25Y, line25Z + 20);
  grp.add(vStem);

  const vAct = new THREE.Mesh(new THREE.BoxGeometry(64, 56, 58), actMat);
  vAct.position.set(valveX, line25Y, line25Z + 56);
  addEdges(vAct, 0x334155, 0.45);
  grp.add(vAct);

  const vDome = new THREE.Mesh(
    new THREE.CylinderGeometry(11, 13, 10, 14),
    new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.25 })
  );
  vDome.position.set(valveX, line25Y + 32, line25Z + 56);
  grp.add(vDome);

  const vCableGland = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 6.5, 14, 12), mats.ldpeBlack);
  vCableGland.rotation.z = Math.PI / 2;
  vCableGland.position.set(valveX + 35, line25Y + 12, line25Z + 56);
  grp.add(vCableGland);

  // --- 4. TWO 4 MM FEED LINES (Tank w/ Dry-Run Sensor; Potable Mains w/ Iso Valve + Dual Check + PRV) ---
  const feed4TankMat = new THREE.MeshPhysicalMaterial({ color: 0x06b6d4, roughness: 0.22, clearcoat: 0.45 });
  const feed4WallMat = new THREE.MeshPhysicalMaterial({ color: 0x3b82f6, roughness: 0.22, clearcoat: 0.45 });
  let feed4mmLenMm = 0;

  const belowStrutY = Math.max(EXT_M.chemCabH + 55, EXT_M.vertBotY - 35); // 1005 mm (35 mm below SS vertical strut bottom)

  // 4 mm Line #1A: 25 mm Tee (-430, Y=352) -> Dry-run sensor -> Wet cabinet bottom gland (-112)
  const c4TeeToWet = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(teeX, line25Y + 32, line25Z),
      new THREE.Vector3(teeX, line25Y + 140, wallZ + 22),
      new THREE.Vector3(teeX, belowStrutY, wallZ + 22),
      new THREE.Vector3(-250, belowStrutY, wallZ + 34),
      new THREE.Vector3(-112, wetBotY - 55, cabZ + 88),
      new THREE.Vector3(-112, wetBotY - 4, cabZ + 88)
    ],
    false,
    'catmullrom',
    0.18
  );
  feed4mmLenMm += c4TeeToWet.getLength();
  grp.add(new THREE.Mesh(new THREE.TubeGeometry(c4TeeToWet, 56, 2.6, 8, false), feed4TankMat));

  // Clip-on capacitive dry-run sensor on 4 mm tank suction line
  const dryRunY = line25Y + 140;
  const dryRunZ = wallZ + 22;
  const dryRunBody = new THREE.Mesh(
    new THREE.BoxGeometry(22, 28, 16),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 })
  );
  dryRunBody.position.set(teeX, dryRunY, dryRunZ);
  addEdges(dryRunBody, 0x334155, 0.4);
  grp.add(dryRunBody);
  const dryRunLed = new THREE.Mesh(
    new THREE.CylinderGeometry(3.2, 3.2, 4, 10),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  dryRunLed.rotation.x = Math.PI / 2;
  dryRunLed.position.set(teeX, dryRunY + 4, dryRunZ + 9);
  grp.add(dryRunLed);

  // 4 mm Line #1B: Wet cabinet bottom gland (-112) -> Top of PVC column
  const capR4 = Math.min(extState.pvcColOD * 0.25, 32);
  const c4WetToPvc1 = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-112, wetBotY - 4, cabZ + 88),
      new THREE.Vector3(-112, wetBotY - 55, cabZ + 88),
      new THREE.Vector3(bundleRiseX - 14, wetBotY - 42, bundleRiseZ + 8),
      new THREE.Vector3(bundleRiseX - 14, colTopY + 55, bundleRiseZ + 8),
      new THREE.Vector3(colX - capR4, colTopY + 86, colZ),
      new THREE.Vector3(colX - capR4, colTopY + 34, colZ)
    ],
    false,
    'catmullrom',
    0.25
  );
  feed4mmLenMm += c4WetToPvc1.getLength();
  grp.add(new THREE.Mesh(new THREE.TubeGeometry(c4WetToPvc1, 56, 2.6, 8, false), feed4TankMat));

  // Above-Tank Wall Stub (Y=2,440 mm, +290 mm above 2,150 mm 10k tank):
  // Brass Tee (+1325) -> Manual Iso (+1292) -> AS/NZS 3500.1 Dual Check (+1252) -> PRV (+1208) -> Upstream 24V NC Valve (+1148)
  const mainsY = 2440;
  const mainsZ = wallZ + 38;
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.35, metalness: 0.65 });
  const dcMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.30, metalness: 0.72 });
  const poly25Mat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.42, metalness: 0.08 });
  const poly15Mat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.36, metalness: 0.06 });

  const mainsTee = new THREE.Mesh(new THREE.CylinderGeometry(13, 13, 32, 14), brassMat);
  mainsTee.rotation.z = Math.PI / 2;
  mainsTee.position.set(1325, mainsY, mainsZ);
  addEdges(mainsTee, 0x78350f, 0.4);
  grp.add(mainsTee);

  const miniIso = new THREE.Mesh(new THREE.CylinderGeometry(11, 11, 24, 14), brassMat);
  miniIso.rotation.z = Math.PI / 2;
  miniIso.position.set(1292, mainsY, mainsZ);
  const miniLever = new THREE.Mesh(new THREE.BoxGeometry(28, 7, 9), leverRedMat);
  miniLever.position.set(1292, mainsY + 16, mainsZ + 2);
  grp.add(miniIso, miniLever);

  // AS/NZS 3500.1 Dual Check Valve (secondary upstream defence)
  const dualCheck = new THREE.Mesh(new THREE.CylinderGeometry(13.5, 13.5, 38, 8), dcMat);
  dualCheck.rotation.z = Math.PI / 2;
  dualCheck.position.set(1252, mainsY, mainsZ);
  addEdges(dualCheck, 0x78350f, 0.4);
  grp.add(dualCheck);

  // Inline PRV
  const prvBody = new THREE.Mesh(new THREE.CylinderGeometry(13, 13, 30, 14), brassMat);
  prvBody.rotation.z = Math.PI / 2;
  prvBody.position.set(1208, mainsY, mainsZ);
  const prvDome = new THREE.Mesh(new THREE.CylinderGeometry(10, 12, 20, 14), brassMat);
  prvDome.position.set(1208, mainsY + 19, mainsZ);
  addEdges(prvBody, 0x78350f, 0.4);
  addEdges(prvDome, 0x78350f, 0.35);
  grp.add(prvBody, prvDome);

  // Upstream 24V NC Auto-Return Control Valve (strictly UPSTREAM of physical air gap — fails closed on power/Tapo cut)
  const mainsNcBody = new THREE.Mesh(new THREE.CylinderGeometry(16, 16, 40, 16), valveBodyMat);
  mainsNcBody.rotation.z = Math.PI / 2;
  mainsNcBody.position.set(1148, mainsY, mainsZ);
  const mainsNcAct = new THREE.Mesh(new THREE.BoxGeometry(44, 42, 46), new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.32 }));
  mainsNcAct.position.set(1148, mainsY + 26, mainsZ + 6);
  addEdges(mainsNcBody, 0x0f172a, 0.4);
  addEdges(mainsNcAct, 0x0369a1, 0.45);
  grp.add(mainsNcBody, mainsNcAct);

  // AS/NZS 3500.1 High-Hazard Physical Air-Gap Break (>= 60 mm open vertical gap above 25 mm poly tundish)
  // Always strictly above BOTH the 2,150 mm 10,000 L tank top AND the mixing column top (colTopY)
  const airGapRimY = Math.max(2360, colTopY + 135);
  const airGapMm = 60;
  const spoutTipY = airGapRimY + airGapMm;
  const tundishX = colX + (pvcOnLeft ? 175 : -175);
  const tundishZ = wallZ + 52;

  // Pressurised upstream mains supply pipe from NC Valve (+1126, Y=2440) -> rises above column -> downturned spout
  const cMainsUpstream = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(1126, mainsY, mainsZ),
      new THREE.Vector3(1060, mainsY, wallZ + 32),
      new THREE.Vector3(1060, spoutTipY + 55, wallZ + 32),
      new THREE.Vector3(tundishX, spoutTipY + 55, tundishZ),
      new THREE.Vector3(tundishX, spoutTipY + 10, tundishZ)
    ],
    false,
    'catmullrom',
    0.10
  );
  grp.add(new THREE.Mesh(new THREE.TubeGeometry(cMainsUpstream, 72, 10.0, 12, false), feed4WallMat));

  // Stainless Spout Nozzle terminating cleanly at Y = airGapRimY + 60 mm
  const spoutNozzle = new THREE.Mesh(new THREE.CylinderGeometry(12, 9.5, 28, 16), mats.stainless);
  spoutNozzle.position.set(tundishX, spoutTipY + 14, tundishZ);
  addEdges(spoutNozzle, 0x334155, 0.45);
  grp.add(spoutNozzle);

  // Subtle translucent stream cue inside the open visible 60 mm vertical air gap
  const gapStream = new THREE.Mesh(
    new THREE.CylinderGeometry(4.2, 4.2, airGapMm - 4, 12),
    new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.42, roughness: 0.1 })
  );
  gapStream.position.set(tundishX, airGapRimY + airGapMm / 2, tundishZ);
  grp.add(gapStream);

  // Stainless Wall Alignment Bracket holding spout coaxial over open tundish
  const agWallPlate = new THREE.Mesh(new THREE.BoxGeometry(58, 195, 6), mats.stainless);
  agWallPlate.position.set(tundishX, airGapRimY + 10, wallZ + 3);
  addEdges(agWallPlate, 0x334155, 0.45);
  const agTopArm = new THREE.Mesh(new THREE.BoxGeometry(20, 10, tundishZ - wallZ), mats.stainless);
  agTopArm.position.set(tundishX, spoutTipY + 26, (wallZ + tundishZ) / 2);
  const agBotArm = new THREE.Mesh(new THREE.BoxGeometry(24, 12, tundishZ - wallZ), mats.stainless);
  agBotArm.position.set(tundishX, airGapRimY - 40, (wallZ + tundishZ) / 2);
  grp.add(agWallPlate, agTopArm, agBotArm);

  // Open High-Hazard Stainless Tundish / Funnel (Ø86 mm flared rim at airGapRimY -> 25 mm poly socket at airGapRimY - 72 mm)
  const tundishPts = [
    new THREE.Vector2(12.5, 0),
    new THREE.Vector2(16.0, 0),
    new THREE.Vector2(16.0, 18),
    new THREE.Vector2(43.0, 72),
    new THREE.Vector2(40.0, 72),
    new THREE.Vector2(12.5, 18)
  ];
  const tundishMesh = new THREE.Mesh(new THREE.LatheGeometry(tundishPts, 28), mats.stainless);
  tundishMesh.position.set(tundishX, airGapRimY - 72, tundishZ);
  addEdges(tundishMesh, 0x334155, 0.45);
  grp.add(tundishMesh);

  // Gravity 25 mm Metric Poly Downcomer (R=12.5 mm) feeding continuously downhill from Tundish -> Mixing Column Top Cap
  const cap25X = colX + (pvcOnLeft ? Math.min(extState.pvcColOD * 0.25, 34) : -Math.min(extState.pvcColOD * 0.25, 34));
  const cMainsGravity25 = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(tundishX, airGapRimY - 70, tundishZ),
      new THREE.Vector3(tundishX, airGapRimY - 102, tundishZ),
      new THREE.Vector3((tundishX + cap25X) * 0.5, colTopY + 76, (tundishZ + colZ) * 0.5),
      new THREE.Vector3(cap25X, colTopY + 62, colZ),
      new THREE.Vector3(cap25X, colTopY + 34, colZ)
    ],
    false,
    'catmullrom',
    0.18
  );
  const mains25mmLenMm = Math.round(cMainsUpstream.getLength() + cMainsGravity25.getLength());
  grp.add(new THREE.Mesh(new THREE.TubeGeometry(cMainsGravity25, 48, 12.5, 14, false), poly25Mat));

  // 25 mm poly entry compression bulkhead on mixing column top cap
  const col25Entry = new THREE.Mesh(new THREE.CylinderGeometry(17.5, 17.5, 22, 16), mats.ldpeBlack);
  col25Entry.position.set(cap25X, colTopY + 42, colZ);
  grp.add(col25Entry);

  // --- 5. STRUT-MOUNTED IP55 TAPO P110M BOX + 240 V EXTENSION LEADS (41 mm REAR CAVITY, ZERO RAIL CLASH) ---
  const pwrGlandSide = pvcOnLeft ? 1 : -1;
  const pwrGlandX = pwrGlandSide * (EXT_M.encW / 2 + 6); // +206 mm
  const pwrGlandY = elecBotY + 85;
  const pwrGlandZ = cabZ + 90;

  const tapoX = pvcOnLeft ? 375 : -375;
  const tapoY = wetBotY + 250; // 1370 mm — centered cleanly between Timber 1 (1144±35) & Timber 2 (1596±35)
  const plateFrontZ = EXT_M.vertFrontZ + 6; // +1.5 mm (bolted to FRONT face of SS 316 strut, zero clash!)
  const shellD = 96;
  const tapoCenterZ = plateFrontZ + shellD / 2; // +49.5 mm
  const tapoBoxW = 210;
  const tapoBoxH = 155;

  // Stainless steel adapter plate fastened to right vertical SS 316 strut (±320 mm) via 2x M10 channel nuts
  const strutSideX = pwrGlandSide * (EXT_M.vertPitchX / 2); // +320 mm
  const tapoPlate = new THREE.Mesh(new THREE.BoxGeometry(176, 126, 6), mats.stainless);
  tapoPlate.position.set(tapoX - pwrGlandSide * 8, tapoY, EXT_M.vertFrontZ + 3);
  addEdges(tapoPlate, 0x334155, 0.4);
  grp.add(tapoPlate);
  [-74, 74].forEach((by) => {
    const tab = new THREE.Mesh(new THREE.BoxGeometry(38, 22, 6), mats.stainless);
    tab.position.set(strutSideX, tapoY + by, EXT_M.vertFrontZ + 3);
    const bolt = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 7, 6), mats.chrome);
    bolt.rotation.x = Math.PI / 2;
    bolt.position.set(strutSideX, tapoY + by, plateFrontZ + 3.5);
    grp.add(tab, bolt);
  });

  const tapoShell = new THREE.Mesh(
    new THREE.BoxGeometry(tapoBoxW, tapoBoxH, shellD),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.1 })
  );
  tapoShell.position.set(tapoX, tapoY, tapoCenterZ);
  addEdges(tapoShell, 0x0f172a, 0.5);
  grp.add(tapoShell);

  const tapoLid = new THREE.Mesh(
    new THREE.BoxGeometry(204, 148, 15),
    new THREE.MeshPhysicalMaterial({ color: 0x334155, roughness: 0.18, transparent: true, opacity: 0.38, depthWrite: false })
  );
  tapoLid.position.set(tapoX, tapoY, plateFrontZ + shellD + 7.5);
  addEdges(tapoLid, 0x94a3b8, 0.45);
  grp.add(tapoLid);

  const tapoBody = new THREE.Mesh(
    new THREE.BoxGeometry(52, 72, 38),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.32 })
  );
  tapoBody.position.set(tapoX, tapoY, tapoCenterZ + 6);
  addEdges(tapoBody, 0x64748b, 0.35);
  grp.add(tapoBody);

  const tapoLed = new THREE.Mesh(new THREE.BoxGeometry(6, 6, 4), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
  tapoLed.position.set(tapoX, tapoY + 24, tapoCenterZ + 25);
  grp.add(tapoLed);

  const extLeadMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.42, metalness: 0.05 });
  const tapoOrangePlug = new THREE.Mesh(new THREE.BoxGeometry(36, 36, 22), extLeadMat);
  tapoOrangePlug.position.set(tapoX, tapoY - 4, tapoCenterZ + 30);
  addEdges(tapoOrangePlug, 0x9a3412, 0.35);
  grp.add(tapoOrangePlug);

  [tapoX - 35, tapoX + 35].forEach((gx) => {
    const grom = new THREE.Mesh(new THREE.CylinderGeometry(11, 11, 14, 12), mats.ldpeBlack);
    grom.position.set(gx, tapoY - 77, tapoCenterZ);
    grp.add(grom);
  });

  const gpoPlug = new THREE.Mesh(new THREE.BoxGeometry(36, 36, 26), extLeadMat);
  gpoPlug.position.set(1360, 2555, wallZ + 65);
  addEdges(gpoPlug, 0x9a3412, 0.35);
  grp.add(gpoPlug);

  const pwrCabGland = new THREE.Mesh(new THREE.CylinderGeometry(11, 11, 18, 14), mats.ldpeBlack);
  pwrCabGland.rotation.z = Math.PI / 2;
  pwrCabGland.position.set(pwrGlandX, pwrGlandY, pwrGlandZ);
  grp.add(pwrCabGland);

  // Orange 240 V Extension Lead #1: drops inside 41 mm rear cavity (Z=-25.5, behind all 4 pine rails) w/ drip loop
  const cavityLead1Z = wallZ + 20; // -25.5 mm
  const lead1DropX = pvcOnLeft ? 446 : -446;
  const cExt1 = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(1360, 2542, wallZ + 65),
      new THREE.Vector3(1360, 2370, cavityLead1Z),
      new THREE.Vector3(lead1DropX, 2370, cavityLead1Z),
      new THREE.Vector3(lead1DropX, tapoY - 125, cavityLead1Z),
      new THREE.Vector3(tapoX + 42, tapoY - 142, tapoCenterZ - 12),
      new THREE.Vector3(tapoX + 35, tapoY - 74, tapoCenterZ)
    ],
    false,
    'catmullrom',
    0.14
  );
  grp.add(new THREE.Mesh(new THREE.TubeGeometry(cExt1, 88, 5.5, 10, false), extLeadMat));

  // Orange 240 V Extension Lead #2: rises inside 41 mm rear cavity (Z=-23.5, bay 200..299.5, behind Timbers 2 & 3) w/ drip loops
  const riseExtX = pwrGlandSide * 250;
  const cavityLead2Z = wallZ + 22; // -23.5 mm
  const cExt2 = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(tapoX - 35, tapoY - 74, tapoCenterZ),
      new THREE.Vector3(tapoX - 42, tapoY - 142, tapoCenterZ - 8),
      new THREE.Vector3(riseExtX, tapoY - 115, cavityLead2Z),
      new THREE.Vector3(riseExtX, pwrGlandY - 34, cavityLead2Z),
      new THREE.Vector3(pwrGlandX + pwrGlandSide * 26, pwrGlandY - 26, pwrGlandZ),
      new THREE.Vector3(pwrGlandX - pwrGlandSide * 4, pwrGlandY, pwrGlandZ)
    ],
    false,
    'catmullrom',
    0.14
  );
  grp.add(new THREE.Mesh(new THREE.TubeGeometry(cExt2, 72, 5.5, 10, false), extLeadMat));
  const powerLineLenMm = Math.round(cExt1.getLength() + cExt2.getLength());

  // --- 6. 15 MM METRIC POLY GRAVITY DISCHARGE LINE (25x15 reducer -> Left Ø90 conduit 15 mm riser -> 1,000 L Hydroponic Reservoir) ---
  const tailY = pvcInfo.tailBotY;
  const condPipePvcX = -576;
  const condPvcZ = condZ + 8;
  const curvePvcToCond = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(colX, tailY + 6, colZ),
      new THREE.Vector3(colX, Math.max(515, tailY - 40), colZ),
      new THREE.Vector3(condPipePvcX, Math.max(485, tailY - 70), condPvcZ),
      new THREE.Vector3(condPipePvcX, 440, condPvcZ)
    ],
    false,
    'catmullrom',
    0.18
  );
  const pvcToCondLenMm = Math.round(curvePvcToCond.getLength());
  grp.add(new THREE.Mesh(new THREE.TubeGeometry(curvePvcToCond, 44, 7.5, 14, false), poly15Mat));

  // 25 mm -> 15 mm Metric Reducing Coupler below NC ball valve tailpiece
  const pvcCoupler = new THREE.Mesh(new THREE.CylinderGeometry(16, 11.5, 32, 18), mats.pvcPressure);
  pvcCoupler.position.set(colX, tailY - 2, colZ);
  addEdges(pvcCoupler, 0x334155, 0.4);
  grp.add(pvcCoupler);

  // --- 7. ELV CONTROL & CAPACITIVE SENSOR CABLES (41 mm REAR CAVITY, ZERO RAIL CLASH) ---
  const elvCableMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45 });
  const sensorCableMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35 });
  const elvGlandSide = pvcOnLeft ? -1 : 1;
  const elvGlandX = elvGlandSide * (EXT_M.encW / 2 + 6);
  const elvGlandZ = EXT_M.cabRearZ + 65;
  const yLvl = elecBotY + 340;
  const yV1 = elecBotY + 180;
  const yV2 = elecBotY + 115;
  let controlCableLenMm = 0;

  [yLvl, yV1, yV2].forEach((gy) => {
    const g = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 14, 12), mats.ldpeBlack);
    g.rotation.z = Math.PI / 2;
    g.position.set(elvGlandX, gy, elvGlandZ);
    grp.add(g);
  });

  // Cable 7A: 3x column capacitive sensors + tank dry-run sensor -> Dry cabinet PG9
  const sensPts = pvcInfo.capSensorPositions || [];
  const trunkX = colX - elvGlandSide * (extState.pvcColOD / 2 + 16);
  const trunkZ = colZ + 10;
  if (sensPts.length > 0) {
    const lowSens = sensPts[sensPts.length - 1];
    const highSens = sensPts[0];

    sensPts.forEach((sp) => {
      const cTap = new THREE.CatmullRomCurve3(
        [sp, new THREE.Vector3(trunkX, sp.y - 6, trunkZ)],
        false,
        'catmullrom',
        0.15
      );
      controlCableLenMm += cTap.getLength();
      grp.add(new THREE.Mesh(new THREE.TubeGeometry(cTap, 12, 2.0, 6, false), sensorCableMat));
    });

    const cDryRunLead = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(teeX + 11, dryRunY + 8, dryRunZ),
        new THREE.Vector3(trunkX + 16, Math.max(dryRunY + 24, wetBotY - 120), wallZ + 22),
        new THREE.Vector3(trunkX, lowSens.y - 6, trunkZ)
      ],
      false,
      'catmullrom',
      0.18
    );
    controlCableLenMm += cDryRunLead.getLength();
    grp.add(new THREE.Mesh(new THREE.TubeGeometry(cDryRunLead, 32, 2.0, 6, false), sensorCableMat));

    const cLvl = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(trunkX, lowSens.y - 6, trunkZ),
        new THREE.Vector3(trunkX, highSens.y - 6, trunkZ),
        new THREE.Vector3(elvGlandSide * 252, Math.max(highSens.y, yLvl - 26), wallZ + 24),
        new THREE.Vector3(elvGlandX + elvGlandSide * 28, yLvl - 20, elvGlandZ),
        new THREE.Vector3(elvGlandX - elvGlandSide * 4, yLvl, elvGlandZ)
      ],
      false,
      'catmullrom',
      0.16
    );
    controlCableLenMm += cLvl.getLength();
    grp.add(new THREE.Mesh(new THREE.TubeGeometry(cLvl, 56, 2.8, 8, false), sensorCableMat));
  }

  // Cable 7B: PVC column 25 mm motorised valve -> 41 mm rear cavity (Z=-23.5) -> Dry cabinet PG9 w/ drip loop
  const v1Start = pvcInfo.valveGlandPos;
  const v1RiseX = elvGlandSide * 264;
  const cV1 = new THREE.CatmullRomCurve3(
    [
      v1Start,
      new THREE.Vector3(v1RiseX, v1Start.y - 26, colZ + 44),
      new THREE.Vector3(v1RiseX, wetBotY - 60, wallZ + 22),
      new THREE.Vector3(v1RiseX, yV1 - 28, wallZ + 22),
      new THREE.Vector3(elvGlandX + elvGlandSide * 24, yV1 - 20, elvGlandZ),
      new THREE.Vector3(elvGlandX - elvGlandSide * 4, yV1, elvGlandZ)
    ],
    false,
    'catmullrom',
    0.16
  );
  controlCableLenMm += cV1.getLength();
  grp.add(new THREE.Mesh(new THREE.TubeGeometry(cV1, 60, 3.5, 8, false), elvCableMat));

  // Cable 7C: Lower tank-line IP67 motorised valve -> 41 mm rear cavity (Z=-25.5) -> Dry cabinet PG9 w/ drip loop
  const cV2 = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(valveX + 40, line25Y + 12, line25Z + 56),
      new THREE.Vector3(-405, line25Y + 34, wallZ + 22),
      new THREE.Vector3(-238, 920, wallZ + 20),
      new THREE.Vector3(-238, yV2 - 26, wallZ + 20),
      new THREE.Vector3(-(EXT_M.encW / 2 + 30), yV2 - 20, elvGlandZ),
      new THREE.Vector3(-(EXT_M.encW / 2 + 2), yV2, elvGlandZ)
    ],
    false,
    'catmullrom',
    0.16
  );
  controlCableLenMm += cV2.getLength();
  grp.add(new THREE.Mesh(new THREE.TubeGeometry(cV2, 64, 3.5, 8, false), elvCableMat));

  // --- 8. 4 MM AIR MIXING LINE (Dry Cabinet Air Pump -> Anti-Siphon Loop + Check Valve -> 20 mm PVC Air Lance) ---
  const yAir = elecBotY + 415;
  const airCabGland = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 6.5, 14, 12), mats.ldpeBlack);
  airCabGland.rotation.z = Math.PI / 2;
  airCabGland.position.set(elvGlandX, yAir, elvGlandZ);
  grp.add(airCabGland);

  const airPort = pvcInfo.airLinePortPos;
  const airLoopY = Math.max(colTopY + 118, yAir + 35);
  const airLineMat = new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, roughness: 0.25, clearcoat: 0.4 });
  const cAir = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(elvGlandX - elvGlandSide * 4, yAir, elvGlandZ),
      new THREE.Vector3(elvGlandX + elvGlandSide * 26, yAir, elvGlandZ),
      new THREE.Vector3(elvGlandX + elvGlandSide * 38, airLoopY, colZ),
      new THREE.Vector3(colX, airLoopY, colZ),
      airPort
    ],
    false,
    'catmullrom',
    0.16
  );
  const airLineLenMm = Math.round(cAir.getLength());
  grp.add(new THREE.Mesh(new THREE.TubeGeometry(cAir, 52, 2.6, 8, false), airLineMat));

  const chkX = (colX + elvGlandX) * 0.5;
  const chkBody = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 26, 14), mats.whiteBarb);
  chkBody.rotation.z = Math.PI / 2;
  chkBody.position.set(chkX, airLoopY - 2, colZ);
  addEdges(chkBody, 0x334155, 0.35);
  grp.add(chkBody);

  const chkBand = new THREE.Mesh(
    new THREE.CylinderGeometry(7.6, 7.6, 6, 14),
    new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 })
  );
  chkBand.rotation.z = Math.PI / 2;
  chkBand.position.set(chkX + (colX > chkX ? 4 : -4), airLoopY - 2, colZ);
  grp.add(chkBand);

  setShadowFlags(grp, true, false);
  return {
    inputLenMm: Math.round(inputLenMm),
    outputLenMm: Math.round(outputLenMm),
    tankLineLenMm,
    feed4mmLenMm: Math.round(feed4mmLenMm),
    mains25mmLenMm,
    powerLineLenMm,
    pvcToCondLenMm,
    controlCableLenMm: Math.round(controlCableLenMm),
    airLineLenMm,
    anchors: {
      airCheckValve: new THREE.Vector3(chkX, airLoopY, colZ),
      outputBundle: new THREE.Vector3(bundleRiseX, (wetBotY + colTopY) * 0.56, bundleRiseZ + 14),
      inputTubes: new THREE.Vector3(0, (EXT_M.chemCabH + wetBotY) * 0.5 + 10, cabZ + 118),
      gpo: new THREE.Vector3(1360, 2580, wallZ + 68),
      mainsAssembly: new THREE.Vector3(1238, mainsY + 14, mainsZ + 12),
      mainsAirGap: new THREE.Vector3(tundishX, airGapRimY + 28, tundishZ + 22),
      mainsGravity25: new THREE.Vector3((tundishX + cap25X) * 0.5, colTopY + 76, (tundishZ + colZ) * 0.5),
      extLeads: new THREE.Vector3(lead1DropX, 1980, cavityLead1Z),
      tapoBox: new THREE.Vector3(tapoX + tapoBoxW / 2, tapoY, tapoCenterZ + 24),
      tapoPlate: new THREE.Vector3(strutSideX, tapoY + 74, plateFrontZ + 4),
      elvCables: new THREE.Vector3(elvGlandX, yV1, elvGlandZ),
      pvcOutletLine: new THREE.Vector3((colX + condPipePvcX) * 0.5, Math.max(485, tailY - 55), (colZ + condPvcZ) * 0.5),
      dryRunSensor: new THREE.Vector3(teeX, dryRunY, dryRunZ + 10),
      tankTee: new THREE.Vector3(teeX, line25Y, line25Z + 18),
      tankValve: new THREE.Vector3(valveX, line25Y, line25Z + 62),
      conduit: new THREE.Vector3(-560, 120, condZ + 44),
      tankLine25: new THREE.Vector3(-140, line25Y, line25Z + 14),
      tankBulkhead: new THREE.Vector3(tankBulkX, line25Y, tankBulkZ + 22),
      tankIsoValve: new THREE.Vector3(isoX, line25Y + 24, isoZ + 12),
      tankYStrainer: new THREE.Vector3(strX - 10, line25Y - 24, strZ + 14)
    }
  };
}
