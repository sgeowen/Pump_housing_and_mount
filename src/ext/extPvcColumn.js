import * as THREE from 'three';
import { EXT_M, getPvcColumnBaseX, getPvcColumnCenterZ, getTimberYs } from './extConstants.js';
import { extState } from './extState.js';
import { addEdges, setShadowFlags } from '../three/geometry.js';

export function getPvcColumnCenterX() {
  return getPvcColumnBaseX(extState.pvcColOD) + (extState.pvcOffsetX || 0);
}

/**
 * Adds a horizontal band of the opaque UV/algae shield sleeve leaving:
 *  - a front (+Z) vertical sight slit (theta in [-0.24, +0.24]), and
 *  - when cutAngle is specified, a bare-PVC mounting window around each external
 *    capacitive level sensor so sensors bond flush to the pipe with zero sleeve gap.
 */
function addUvSleeveBand(grp, colX, colZ, rOut, y0, y1, mat, cutTheta = null) {
  const h = y1 - y0;
  if (h < 8) return;
  const slitHalf = 0.24;
  const arcs = [];
  if (cutTheta == null) {
    arcs.push([slitHalf, Math.PI * 2 - slitHalf]);
  } else {
    const pad = 0.30; // ~22.5 mm half-window on Ø150 for Ø32 mm puck + EPDM bezel
    const c0 = Math.max(slitHalf, cutTheta - pad);
    const c1 = Math.min(Math.PI * 2 - slitHalf, cutTheta + pad);
    if (c0 > slitHalf + 0.04) arcs.push([slitHalf, c0]);
    if (Math.PI * 2 - slitHalf > c1 + 0.04) arcs.push([c1, Math.PI * 2 - slitHalf]);
  }
  arcs.forEach(([a0, a1]) => {
    const geo = new THREE.CylinderGeometry(rOut + 0.9, rOut + 0.9, h, 36, 1, true, a0, a1 - a0);
    const m = new THREE.Mesh(geo, mat);
    m.position.set(colX, (y0 + y1) / 2, colZ);
    grp.add(m);
  });
}

function addPipeWallClamp(grp, colX, colZ, cy, rOut, backZ, mats) {
  const boltGeo = new THREE.CylinderGeometry(7.5, 7.5, 8, 6);
  const flange = new THREE.Mesh(new THREE.BoxGeometry(42, 48, 6), mats.stainless);
  flange.position.set(colX, cy, backZ + 3);
  addEdges(flange, 0x334155, 0.4);
  grp.add(flange);

  const b = new THREE.Mesh(boltGeo, mats.chrome);
  b.rotation.x = Math.PI / 2;
  b.position.set(colX, cy, backZ + 7);
  grp.add(b);

  const gapToPipe = (colZ - rOut) - (backZ + 6);
  const strapLen = Math.max(10, gapToPipe);
  const strap = new THREE.Mesh(new THREE.BoxGeometry(28, 14, strapLen + 4), mats.stainless);
  strap.position.set(colX, cy, backZ + 6 + strapLen / 2);
  addEdges(strap, 0x334155, 0.4);
  grp.add(strap);

  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(rOut + 4, rOut + 4, 28, 32, 1, true),
    mats.stainless
  );
  collar.position.set(colX, cy, colZ);
  addEdges(collar, 0x334155, 0.45);
  grp.add(collar);
}

export function buildPvcColumn(grp, mats) {
  const od = extState.pvcColOD;
  const rOut = od / 2;
  const rIn = rOut - Math.max(3.2, od * 0.032);
  const colX = getPvcColumnCenterX();
  const colZ = getPvcColumnCenterZ(od); // Always +22 mm clear in front of horizontal rails (+40.5 mm)
  const colBotY = EXT_M.pvcColBottomY;
  const colH = extState.pvcColH;
  const colTopY = colBotY + colH;

  const timberFrontZ = EXT_M.timberFrontZ; // +40.5 mm
  const wallFaceZ = EXT_M.wallFaceZ;       // -45.5 mm
  const timberYs = getTimberYs();
  const backedByTimber = Math.abs(colX) <= EXT_M.timberW / 2 - 21;
  const primaryBackZ = backedByTimber ? timberFrontZ : wallFaceZ;

  // Dynamic rail clamp elevations so clamps NEVER float above a shortened column
  const upperCandidate = timberYs[3] <= colTopY - 36
    ? timberYs[3]
    : (timberYs[2] <= colTopY - 36 ? timberYs[2] : timberYs[1]);
  const clampHeights = [timberYs[0], upperCandidate].filter((cy) => cy <= colTopY - 30);

  clampHeights.forEach((cy) => {
    addPipeWallClamp(grp, colX, colZ, cy, rOut, primaryBackZ, mats);
  });

  // 3rd Upper Brick Wall Clamp when column rises > 220 mm above highest timber clamp
  const topPrimaryClampY = clampHeights[clampHeights.length - 1] || colBotY;
  const upperWallClampY = colTopY > topPrimaryClampY + 220 ? colTopY - 120 : null;
  if (upperWallClampY != null) {
    addPipeWallClamp(grp, colX, colZ, upperWallClampY, rOut, wallFaceZ, mats);
  }

  // Bottom Axial Thrust-Support Bracket under first reducer shoulder (carries ~30-35 kg wet load)
  const thrustY = colBotY - 14;
  const thrustWallPlate = new THREE.Mesh(new THREE.BoxGeometry(92, 64, 6), mats.stainless);
  thrustWallPlate.position.set(colX, thrustY - 22, wallFaceZ + 3);
  addEdges(thrustWallPlate, 0x334155, 0.45);
  grp.add(thrustWallPlate);

  const armReach = colZ - (wallFaceZ + 6);
  [-rOut * 0.56, rOut * 0.56].forEach((ax) => {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(12, 12, armReach), mats.stainless);
    arm.position.set(colX + ax, thrustY, wallFaceZ + 6 + armReach / 2);
    addEdges(arm, 0x334155, 0.4);
    grp.add(arm);

    const braceLen = Math.hypot(armReach * 0.78, 44);
    const brace = new THREE.Mesh(new THREE.BoxGeometry(8, 10, braceLen), mats.stainless);
    brace.position.set(colX + ax, thrustY - 22, wallFaceZ + 6 + armReach * 0.39);
    brace.rotation.x = -Math.atan2(44, armReach * 0.78);
    addEdges(brace, 0x334155, 0.35);
    grp.add(brace);
  });
  const bearingRing = new THREE.Mesh(
    new THREE.TorusGeometry(rOut + 1.5, 5.5, 8, 32),
    mats.stainless
  );
  bearingRing.rotation.x = Math.PI / 2;
  bearingRing.position.set(colX, thrustY + 2, colZ);
  grp.add(bearingRing);

  // Tall PVC DWV Pipe Body (semi-translucent so internal batch volume & air lance show)
  const pts = [
    new THREE.Vector2(rIn, 0),
    new THREE.Vector2(rOut, 0),
    new THREE.Vector2(rOut, colH),
    new THREE.Vector2(rIn, colH),
    new THREE.Vector2(rIn, 0)
  ];
  const pipeGeo = new THREE.LatheGeometry(pts, 40);
  const pvcWallMat = new THREE.MeshPhysicalMaterial({
    color: 0xe8edf3,
    roughness: 0.28,
    metalness: 0.02,
    clearcoat: 0.35,
    transparent: true,
    opacity: 0.54,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const pipeMesh = new THREE.Mesh(pipeGeo, pvcWallMat);
  pipeMesh.position.set(colX, colBotY, colZ);
  addEdges(pipeMesh, 0x64748b, 0.35);
  grp.add(pipeMesh);

  // External Non-Contact Capacitive Level Sensor elevations (200 mm foam headspace at HIGH)
  let yHigh = colTopY - 200;
  clampHeights.forEach((cy) => {
    if (Math.abs(yHigh - cy) < 55) yHigh = cy - 62;
  });
  const yMid = colBotY + colH * 0.50;
  const yLow = Math.max(colBotY + 88, (clampHeights[0] || colBotY) + 64);
  const sensAngle = colX < 0 ? 0.55 : Math.PI - 0.55;
  const snx = Math.cos(sensAngle);
  const snz = Math.sin(sensAngle);
  const sensCylTheta = (Math.atan2(snx, snz) + Math.PI * 2) % (Math.PI * 2);

  // Opaque UV / Algae Shield Sleeve with front sight slit & bare-wall cutouts around all 3 sensors
  const uvSleeveMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.72,
    metalness: 0.08,
    side: THREE.DoubleSide
  });
  const winHalfH = 26;
  const sleeveBot = colBotY + 12;
  const sleeveTop = colTopY - 12;
  const sortedSensYs = [yLow, yMid, yHigh].sort((a, b) => a - b);
  let cursorY = sleeveBot;
  sortedSensYs.forEach((sy) => {
    const w0 = Math.max(cursorY, sy - winHalfH);
    const w1 = Math.min(sleeveTop, sy + winHalfH);
    addUvSleeveBand(grp, colX, colZ, rOut, cursorY, w0, uvSleeveMat, null);
    addUvSleeveBand(grp, colX, colZ, rOut, w0, w1, uvSleeveMat, sensCylTheta);
    cursorY = w1;
  });
  addUvSleeveBand(grp, colX, colZ, rOut, cursorY, sleeveTop, uvSleeveMat, null);

  // Internal Liquid Column (geometric total + usable working volume up to yHigh)
  const maxVolL = (Math.PI * rIn * rIn * colH) / 1e6;
  const usableVolL = (Math.PI * rIn * rIn * Math.max(0, yHigh - colBotY)) / 1e6;
  const currentVolL = maxVolL * extState.pvcFill;
  if (extState.pvcFill > 0.01) {
    const liqH = colH * Math.min(0.98, extState.pvcFill);
    const liqMat = new THREE.MeshPhysicalMaterial({
      color: 0x0ea5e9,
      emissive: 0x0369a1,
      emissiveIntensity: 0.20,
      roughness: 0.12,
      transparent: true,
      opacity: 0.44,
      depthWrite: false
    });
    const liqMesh = new THREE.Mesh(new THREE.CylinderGeometry(rIn - 1, rIn - 1, liqH, 32), liqMat);
    liqMesh.position.set(colX, colBotY + liqH / 2, colZ);
    grp.add(liqMesh);

    const meniscus = new THREE.Mesh(
      new THREE.CylinderGeometry(rIn - 1, rIn - 1, 3, 32),
      new THREE.MeshBasicMaterial({ color: 0x7dd3fc })
    );
    meniscus.position.set(colX, colBotY + liqH, colZ);
    grp.add(meniscus);
  }

  // Top DWV Socket Cap (10-tube + dual 4 mm manifold entry w/ 99 mm physical air gap above overflow)
  const topCap = new THREE.Mesh(new THREE.CylinderGeometry(rOut + 5, rOut + 5, 42, 36), mats.pvcPressure);
  topCap.position.set(colX, colTopY + 14, colZ);
  addEdges(topCap, 0x334155, 0.45);
  grp.add(topCap);

  const glandSide = colX < 0 ? 1 : -1;

  // Screened Breather Vent on rear of Top Cap
  const ventZ = colZ - Math.min(rOut * 0.58, 44);
  const ventStub = new THREE.Mesh(new THREE.CylinderGeometry(10, 10, 48, 16), mats.pvcPipeWhite);
  ventStub.position.set(colX, colTopY + 59, ventZ);
  addEdges(ventStub, 0x64748b, 0.35);
  grp.add(ventStub);
  const ventMesh = new THREE.Mesh(new THREE.CylinderGeometry(13, 13, 6, 16), mats.darkSteel);
  ventMesh.position.set(colX, colTopY + 77, ventZ);
  grp.add(ventMesh);
  const ventCap = new THREE.Mesh(new THREE.CylinderGeometry(16, 16, 14, 18), mats.ldpeBlack);
  ventCap.position.set(colX, colTopY + 86, ventZ);
  addEdges(ventCap, 0x0f172a, 0.4);
  grp.add(ventCap);

  // 20 mm Pressure PVC Air Sparger / Mixing Lance down column centerline
  const airGland = new THREE.Mesh(new THREE.CylinderGeometry(16, 16, 22, 18), mats.ldpeBlack);
  airGland.position.set(colX, colTopY + 38, colZ);
  grp.add(airGland);

  const spargeBotY = colBotY + 14;
  const spargeTopY = colTopY + 72;
  const spargeLen = spargeTopY - spargeBotY;
  const spargePipe = new THREE.Mesh(new THREE.CylinderGeometry(10, 10, spargeLen, 18), mats.pvcPressure);
  spargePipe.position.set(colX, spargeBotY + spargeLen / 2, colZ);
  addEdges(spargePipe, 0x1e293b, 0.35);
  grp.add(spargePipe);

  const airCap = new THREE.Mesh(
    new THREE.CylinderGeometry(13, 13, 14, 16),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4 })
  );
  airCap.position.set(colX, colTopY + 76, colZ);
  addEdges(airCap, 0x0f172a, 0.4);
  grp.add(airCap);

  const airPushCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(6, 6, 10, 12),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35 })
  );
  airPushCollar.position.set(colX, colTopY + 84, colZ);
  grp.add(airPushCollar);

  const diffuserMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.42,
    roughness: 0.30
  });
  const diffuserTip = new THREE.Mesh(new THREE.CylinderGeometry(13.5, 13.5, 50, 18), diffuserMat);
  diffuserTip.position.set(colX, colBotY + 33, colZ);
  addEdges(diffuserTip, 0x0369a1, 0.4);
  grp.add(diffuserTip);

  [colBotY + 22, colBotY + 46].forEach((by) => {
    const band = new THREE.Mesh(new THREE.CylinderGeometry(14, 14, 3.5, 18), mats.ldpeBlack);
    band.position.set(colX, by, colZ);
    grp.add(band);
  });

  if (extState.pvcFill > 0.05) {
    const bubbleMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.86
    });
    const maxBubbleRise = Math.max(80, Math.min(colH * extState.pvcFill - 25, 520));
    for (let i = 0; i < 12; i++) {
      const frac = i / 11;
      const bAngle = i * 1.45;
      const bRad = 18 + (i % 3) * 8;
      const bMesh = new THREE.Mesh(new THREE.SphereGeometry(3.8 + (i % 3) * 1.1, 10, 10), bubbleMat);
      bMesh.position.set(
        colX + Math.cos(bAngle) * bRad,
        colBotY + 58 + frac * maxBubbleRise,
        colZ + Math.sin(bAngle) * bRad
      );
      grp.add(bMesh);
    }
  }

  // Mount the 3 capacitive level sensors flush against the bare PVC wall cutouts + silicone rain hoods
  const absWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.34, metalness: 0.05 });
  const puckQuat = new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    new THREE.Vector3(snx, 0, snz)
  );
  const capSensorPositions = [];

  [
    { y: yHigh, ledColor: 0xf97316 },
    { y: yMid,  ledColor: 0x06b6d4 },
    { y: yLow,  ledColor: 0x10b981 }
  ].forEach(({ y, ledColor }) => {
    const strap = new THREE.Mesh(new THREE.TorusGeometry(rOut + 2.5, 2.5, 8, 36), mats.ldpeBlack);
    strap.rotation.x = Math.PI / 2;
    strap.position.set(colX, y, colZ);
    grp.add(strap);

    const puck = new THREE.Mesh(new THREE.CylinderGeometry(16, 16, 14, 20), absWhiteMat);
    puck.position.set(colX + snx * (rOut + 7), y, colZ + snz * (rOut + 7));
    puck.quaternion.copy(puckQuat);
    addEdges(puck, 0x334155, 0.4);
    grp.add(puck);

    const shieldRim = new THREE.Mesh(new THREE.CylinderGeometry(18.5, 18.5, 5, 20), mats.ldpeBlack);
    shieldRim.position.set(colX + snx * (rOut + 2.6), y, colZ + snz * (rOut + 2.6));
    shieldRim.quaternion.copy(puckQuat);
    grp.add(shieldRim);

    const rainHood = new THREE.Mesh(
      new THREE.CylinderGeometry(19.5, 19.5, 20, 16, 1, true, -Math.PI * 0.5, Math.PI),
      mats.ldpeBlack
    );
    rainHood.position.set(colX + snx * (rOut + 9), y + 4, colZ + snz * (rOut + 9));
    rainHood.quaternion.copy(puckQuat);
    grp.add(rainHood);

    const ledDot = new THREE.Mesh(
      new THREE.CylinderGeometry(6, 6, 4.5, 14),
      new THREE.MeshBasicMaterial({ color: ledColor })
    );
    ledDot.position.set(colX + snx * (rOut + 15), y, colZ + snz * (rOut + 15));
    ledDot.quaternion.copy(puckQuat);
    grp.add(ledDot);

    capSensorPositions.push(new THREE.Vector3(colX + snx * (rOut + 14), y - 6, colZ + snz * (rOut + 14)));
  });

  // 25 mm Overflow Port & Vertical Air-Gapped Drop Pipe (clears both left SS strut and GRILLSKÄR)
  const overflowY = colTopY - 65; // 99 mm physical air gap below top-cap tube tips (colTopY + 34)
  const ovBoss = new THREE.Mesh(new THREE.CylinderGeometry(18, 18, 20, 18), mats.pvcPressure);
  ovBoss.rotation.z = Math.PI / 2;
  ovBoss.position.set(colX + rOut + 4, overflowY, colZ);
  addEdges(ovBoss, 0x334155, 0.4);
  grp.add(ovBoss);

  const upperDropX = colX + rOut + 18;
  const cabLeftX = EXT_M.chemCabX - EXT_M.chemCabW / 2;
  const lowerDropX = (extState.showFloorCab && upperDropX > cabLeftX - 20) ? (cabLeftX - 20) : upperDropX;
  const ovZ = colZ - 24;
  const ovCurve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(colX + rOut, overflowY, colZ),
      new THREE.Vector3(upperDropX, overflowY, ovZ),
      new THREE.Vector3(upperDropX, Math.max(960, colBotY - 80), ovZ),
      new THREE.Vector3(lowerDropX, 910, ovZ),
      new THREE.Vector3(lowerDropX, 115, ovZ),
      new THREE.Vector3(lowerDropX, 78, ovZ + 28)
    ],
    false,
    'catmullrom',
    0.16
  );
  const ovPipe = new THREE.Mesh(new THREE.TubeGeometry(ovCurve, 64, 12.5, 14, false), mats.pvcPipeWhite);
  grp.add(ovPipe);
  const ovTipCap = new THREE.Mesh(new THREE.CylinderGeometry(13.5, 13.5, 10, 16), mats.ldpeBlack);
  ovTipCap.rotation.x = Math.PI / 4;
  ovTipCap.position.set(lowerDropX, 78, ovZ + 28);
  grp.add(ovTipCap);

  clampHeights.forEach((cy) => {
    const ovStrapLen = Math.max(12, ovZ - (primaryBackZ + 4));
    const ovStrut = new THREE.Mesh(new THREE.BoxGeometry(20, 10, ovStrapLen), mats.stainless);
    ovStrut.position.set(upperDropX, cy, primaryBackZ + 4 + ovStrapLen / 2);
    grp.add(ovStrut);
    const ovCollar = new THREE.Mesh(new THREE.CylinderGeometry(15, 15, 14, 16), mats.stainless);
    ovCollar.position.set(upperDropX, cy, ovZ);
    grp.add(ovCollar);
  });
  if (upperWallClampY != null) {
    const uOvLen = Math.max(12, ovZ - (wallFaceZ + 4));
    const uOvStrut = new THREE.Mesh(new THREE.BoxGeometry(20, 10, uOvLen), mats.stainless);
    uOvStrut.position.set(upperDropX, upperWallClampY, wallFaceZ + 4 + uOvLen / 2);
    grp.add(uOvStrut);
    const uOvCollar = new THREE.Mesh(new THREE.CylinderGeometry(15, 15, 14, 16), mats.stainless);
    uOvCollar.position.set(upperDropX, upperWallClampY, ovZ);
    grp.add(uOvCollar);
  }

  // Stepped PVC Socket Reducer Fittings (dynamic by selected OD)
  const steps = od >= 200
    ? [[od, 150, 70], [150, 100, 62], [100, 50, 54], [50, 25, 46]]
    : od >= 130
      ? [[od, 100, 62], [100, 50, 54], [50, 25, 46]]
      : [[od, 50, 54], [50, 25, 46]];
  const stepLabel = [od, ...steps.map((s) => s[1])].join('→');

  let curY = colBotY;
  const reducerMidY = colBotY - 140;
  steps.forEach(([dTop, dBot, hFit]) => {
    const rT = dTop / 2;
    const rB = dBot / 2;
    const ptsFit = [
      new THREE.Vector2(rT + 4, 0),
      new THREE.Vector2(rT + 4, -18),
      new THREE.Vector2(rB + 3.5, -hFit),
      new THREE.Vector2(rB + 3.5, -hFit - 16),
      new THREE.Vector2(rB, -hFit - 16),
      new THREE.Vector2(rB, 0)
    ];
    const fitMesh = new THREE.Mesh(new THREE.LatheGeometry(ptsFit, 32), mats.pvcPressure);
    fitMesh.position.set(colX, curY, colZ);
    addEdges(fitMesh, 0x334155, 0.45);
    grp.add(fitMesh);

    const stubH = 26;
    const stub = new THREE.Mesh(new THREE.CylinderGeometry(rB, rB, stubH, 24), mats.pvcPipeWhite);
    stub.position.set(colX, curY - hFit - 16 - stubH / 2, colZ);
    addEdges(stub, 0x64748b, 0.35);
    grp.add(stub);

    curY -= (hFit + 16 + stubH);
  });

  // 25 mm 2-Wire Auto-Return NC Motorised Ball Valve + Anti-Torque Wall Support Bracket
  const valveH = 92;
  const valveY = curY - valveH / 2;

  const vFlange = new THREE.Mesh(new THREE.BoxGeometry(56, 54, 5), mats.stainless);
  vFlange.position.set(colX, valveY, wallFaceZ + 2.5);
  addEdges(vFlange, 0x334155, 0.4);
  grp.add(vFlange);
  const vStandLen = Math.max(16, (colZ - 20) - (wallFaceZ + 5));
  const vStand = new THREE.Mesh(new THREE.BoxGeometry(24, 30, vStandLen + 4), mats.stainless);
  vStand.position.set(colX, valveY, wallFaceZ + 5 + vStandLen / 2);
  addEdges(vStand, 0x334155, 0.4);
  grp.add(vStand);

  const valveBody = new THREE.Mesh(new THREE.CylinderGeometry(20, 20, 48, 20), mats.pvcPressure);
  valveBody.position.set(colX, valveY, colZ);
  addEdges(valveBody, 0x1e293b, 0.45);
  grp.add(valveBody);

  const unionMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.35 });
  [valveY + 32, valveY - 32].forEach((uy) => {
    const nut = new THREE.Mesh(new THREE.CylinderGeometry(24, 24, 20, 8), unionMat);
    nut.position.set(colX, uy, colZ);
    addEdges(nut, 0x1e3a8a, 0.45);
    grp.add(nut);
  });

  const actMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.25 });
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 26, 16), mats.stainless);
  stem.rotation.x = Math.PI / 2;
  stem.position.set(colX, valveY, colZ + 24);
  grp.add(stem);

  const actBox = new THREE.Mesh(new THREE.BoxGeometry(78, 66, 74), actMat);
  actBox.position.set(colX, valveY, colZ + 68);
  addEdges(actBox, 0x0f172a, 0.55);
  grp.add(actBox);

  const dome = new THREE.Mesh(
    new THREE.CylinderGeometry(14, 16, 12, 16),
    new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.25 })
  );
  dome.position.set(colX, valveY + 39, colZ + 68);
  grp.add(dome);

  const actGland = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 16, 12), mats.ldpeBlack);
  actGland.rotation.z = Math.PI / 2;
  actGland.position.set(colX + glandSide * 46, valveY - 14, colZ + 68);
  grp.add(actGland);

  // 25 mm PVC outlet tailpiece below motorised ball valve
  const tailH = 95;
  const tailBotY = curY - valveH - tailH;
  const tailPipe = new THREE.Mesh(new THREE.CylinderGeometry(12.5, 12.5, tailH, 20), mats.pvcPipeWhite);
  tailPipe.position.set(colX, curY - valveH - tailH / 2, colZ);
  addEdges(tailPipe, 0x64748b, 0.35);
  grp.add(tailPipe);

  setShadowFlags(grp, true, true);
  return {
    colX,
    colZ,
    colTopY,
    colBotY,
    valveY,
    tailBotY,
    capSensorPositions,
    sensorYs: { high: yHigh, mid: yMid, low: yLow },
    airLinePortPos: new THREE.Vector3(colX, colTopY + 84, colZ),
    valveGlandPos: new THREE.Vector3(colX + glandSide * 52, valveY - 14, colZ + 68),
    overflowLenMm: Math.round(ovCurve.getLength()),
    stepCount: steps.length,
    stepLabel,
    clampHeights,
    upperWallClampY,
    maxVolL,
    usableVolL,
    currentVolL,
    anchors: {
      ventCap: new THREE.Vector3(colX, colTopY + 86, ventZ),
      topCap: new THREE.Vector3(colX - rOut, colTopY + 14, colZ),
      upperClamp: upperWallClampY != null ? new THREE.Vector3(colX - rOut - 4, upperWallClampY, colZ) : null,
      timberClamp: new THREE.Vector3(colX - rOut - 4, clampHeights[clampHeights.length - 1] || colBotY + 24, colZ),
      columnBody: new THREE.Vector3(colX - rOut, colBotY + colH * 0.68, colZ),
      uvSleeve: new THREE.Vector3(colX - rOut, colBotY + colH * 0.34, colZ + 18),
      airLance: new THREE.Vector3(colX, colBotY + 95, colZ + 14),
      diffuser: new THREE.Vector3(colX, colBotY + 34, colZ + 14),
      sensHigh: new THREE.Vector3(colX + snx * (rOut + 15), yHigh, colZ + snz * (rOut + 15)),
      sensMid: new THREE.Vector3(colX + snx * (rOut + 15), yMid, colZ + snz * (rOut + 15)),
      sensLow: new THREE.Vector3(colX + snx * (rOut + 15), yLow, colZ + snz * (rOut + 15)),
      overflow: new THREE.Vector3(lowerDropX, colBotY - 380, ovZ),
      thrustBracket: new THREE.Vector3(colX - rOut - 4, thrustY, colZ),
      reducers: new THREE.Vector3(colX - 42, reducerMidY, colZ),
      ballValve: new THREE.Vector3(colX - 40, valveY, colZ + 52)
    }
  };
}
