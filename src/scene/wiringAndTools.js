import * as THREE from 'three';
import { M, getPlateRearZ } from '../config/constants.js';
import { state, ctx } from '../state/appState.js';
import { disposeGroup, buildFilletedPath } from '../three/geometry.js';
import { getPumpWorldPos, getPumpUnitMapping } from './pumpShelf.js';
import { getPvcWellsLayout } from './pvcWells.js';

export function buildWiring() {
  disposeGroup(ctx.groups.wiring);
  ctx.groups.wiring.visible = state.showWiring;
  if (!state.showWiring) return;

  const { wells } = getPvcWellsLayout();
  const pumpMap = getPumpUnitMapping();
  const zRear = getPlateRearZ();
  const rearGapZ = M.galvFrontZ - M.galvT - 5.5;
  const deckBotY = state.rail1Y - 12.0;
  const deckTopY = deckBotY + M.downpipeH;
  const r3RearZ = zRear + 8.0;
  const r3FrontZ = zRear + 30.0;

  const addFineWire = (pts, r, mat, cornerR = 5.0) => {
    const c = buildFilletedPath(pts, cornerR);
    if (!c || c.curves.length === 0) return;
    const len = c.getLength();
    if (!isFinite(len) || len < 0.8) return;
    const segs = Math.max(10, Math.min(40, Math.round(len / 8.0)));
    ctx.groups.wiring.add(new THREE.Mesh(new THREE.TubeGeometry(c, segs, r, 6, false), mat));
  };

  const addGrommet = (x, y) => {
    const g = new THREE.Mesh(new THREE.TorusGeometry(6.5, 2.0, 8, 16), ctx.mats.gasketBlack);
    g.position.set(x, y, M.galvFrontZ - 1.0);
    ctx.groups.wiring.add(g);
  };

  const addSaddleTie = (x, y, z, r = 4.2) => {
    const pad = new THREE.Mesh(new THREE.BoxGeometry(11.0, 7.0, 2.0), ctx.mats.velcroBlack);
    pad.position.set(x, y, M.galvFrontZ - M.galvT - 1.0);
    const strap = new THREE.Mesh(new THREE.TorusGeometry(r, 0.85, 6, 14), ctx.mats.velcroBlack);
    strap.rotation.x = Math.PI / 2; strap.position.set(x, y, z);
    ctx.groups.wiring.add(pad, strap);
  };

  const pumpExitY = deckTopY - 4.0;
  const floatExitY = state.rail2Y + 34.0;
  const flowGromY = 148.0;
  const r3GromY = state.rail3Y - 26.0;
  addGrommet(-92.0, pumpExitY); addGrommet(92.0, pumpExitY);
  addGrommet(-148.0, flowGromY);
  addGrommet(-75.0, floatExitY); addGrommet(75.0, floatExitY);
  addGrommet(-65.0, r3GromY); addGrommet(65.0, r3GromY);

  const addMultiStrandTrunk = (cx, y0, y1, strandMats, bundleR = 2.4) => {
    strandMats.forEach((sm, i) => {
      const a = (i / strandMats.length) * Math.PI * 2;
      addFineWire([
        new THREE.Vector3(cx + Math.cos(a) * bundleR, y0, rearGapZ + Math.sin(a) * bundleR),
        new THREE.Vector3(cx + Math.cos(a) * bundleR, y1, rearGapZ + Math.sin(a) * bundleR)
      ], 0.78, sm, 2.0);
    });
  };

  addMultiStrandTrunk(-46, 44, r3GromY, [ctx.mats.wireRed, ctx.mats.wireBlack, ctx.mats.wireRed, ctx.mats.wireBlack, ctx.mats.wireRed, ctx.mats.wireBlack, ctx.mats.wireRed, ctx.mats.wireBlack], 2.5);
  addMultiStrandTrunk(  0, 44, r3GromY, [ctx.mats.wireYellow, ctx.mats.wireRed, ctx.mats.wireBlack, ctx.mats.wireYellow, ctx.mats.wireRed, ctx.mats.wireBlack], 2.0);
  addMultiStrandTrunk( 46, 44, r3GromY, [ctx.mats.wireWhite, ctx.mats.wireGrey, ctx.mats.wireWhite, ctx.mats.wireGrey, ctx.mats.wireWhite, ctx.mats.wireGrey], 1.8);

  for (let ty = 68; ty <= r3GromY - 24; ty += 56) {
    addSaddleTie(-46, ty, rearGapZ, 3.8);
    addSaddleTie(  0, ty, rearGapZ, 3.2);
    addSaddleTie( 46, ty, rearGapZ, 3.0);
  }

  [-14, 0, 14].forEach((ux, i) => {
    const srcX = i === 0 ? -46 : (i === 1 ? 0 : 46);
    const c = buildFilletedPath([
      new THREE.Vector3(srcX, 46, rearGapZ),
      new THREE.Vector3(ux, 24, rearGapZ),
      new THREE.Vector3(ux, 10, M.glandCenterZ - 32),
      new THREE.Vector3(ux, -44, M.glandCenterZ - 32)
    ], 10.0);
    ctx.groups.wiring.add(new THREE.Mesh(new THREE.TubeGeometry(c, 24, 4.2, 10, false), ctx.mats.braidedSleeve));
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(4.8, 4.5, 9.0, 12), ctx.mats.velcroBlack);
    collar.position.set(srcX, 46, rearGapZ);
    ctx.groups.wiring.add(collar);
  });

  pumpMap.forEach((p) => {
    const gromX = p.x < 0 ? -92.0 : 92.0;
    const laneX = p.x + (p.x < 0 ? -15.5 : 15.5);
    const bootTopY = deckTopY + 8.0;
    const wireY = deckTopY + 11.0 + (p.row % 2) * 1.6;
    addFineWire([
      new THREE.Vector3(p.x - 5.5, bootTopY, p.z), new THREE.Vector3(p.x - 5.5, wireY + 2.5, p.z),
      new THREE.Vector3(laneX - 1.2, wireY, p.z - 4.0), new THREE.Vector3(laneX - 1.2, wireY, zRear + 5.0),
      new THREE.Vector3(gromX - 1.5, pumpExitY + 1.0, zRear + 4.0), new THREE.Vector3(gromX - 1.5, pumpExitY + 1.0, rearGapZ),
      new THREE.Vector3(-46, pumpExitY + 1.0, rearGapZ)
    ], 0.58, ctx.mats.wireRed, 3.5);
    addFineWire([
      new THREE.Vector3(p.x + 5.5, bootTopY, p.z), new THREE.Vector3(p.x + 5.5, wireY + 2.0, p.z),
      new THREE.Vector3(laneX + 1.2, wireY - 1.0, p.z - 4.0), new THREE.Vector3(laneX + 1.2, wireY - 1.0, zRear + 6.5),
      new THREE.Vector3(gromX + 1.5, pumpExitY - 1.0, zRear + 4.0), new THREE.Vector3(gromX + 1.5, pumpExitY - 1.0, rearGapZ),
      new THREE.Vector3(-46, pumpExitY - 1.0, rearGapZ)
    ], 0.58, ctx.mats.wireBlack, 3.5);
  });

  if (state.routeArch === 'left_right') {
    const wallWireX = -195.0;
    for (let u = 0; u < M.units; u++) {
      const slotIdx = wells[u].allLeftSlotIdx;
      const slotZ = M.hoseGuideZStart + slotIdx * M.hoseGuidePitchZ;
      const fsY = (slotIdx % 2 === 0) ? 126.0 : 170.0;
      [{ dy: 1.4, mat: ctx.mats.wireRed }, { dy: 0.0, mat: ctx.mats.wireYellow }, { dy: -1.4, mat: ctx.mats.wireBlack }].forEach((strand) => {
        addFineWire([
          new THREE.Vector3(-M.hoseGuideX - 7.5, fsY + strand.dy, slotZ),
          new THREE.Vector3(wallWireX, fsY + strand.dy, slotZ),
          new THREE.Vector3(wallWireX, flowGromY + strand.dy, zRear - 10.0),
          new THREE.Vector3(-148.0, flowGromY + strand.dy, zRear - 10.0),
          new THREE.Vector3(-148.0, flowGromY + strand.dy, rearGapZ),
          new THREE.Vector3(0, flowGromY + strand.dy, rearGapZ)
        ], 0.44, strand.mat, 4.0);
      });
    }
  }

  const calTopY = state.rail2Y - 28.0 + M.pvcH + 18.0 + state.floatCal;
  wells.forEach((w) => {
    const gromX = w.x < 0 ? -75.0 : 75.0;
    [{ dx: -1.3, mat: ctx.mats.wireWhite }, { dx: 1.3, mat: ctx.mats.wireGrey }].forEach((strand) => {
      addFineWire([
        new THREE.Vector3(w.x + strand.dx, calTopY, w.z),
        new THREE.Vector3(w.x + strand.dx, calTopY + 9.0, w.z - 4.0),
        new THREE.Vector3(w.x + strand.dx, floatExitY + 18.0, zRear + 4.0),
        new THREE.Vector3(gromX + strand.dx, floatExitY, zRear + 4.0),
        new THREE.Vector3(gromX + strand.dx, floatExitY, rearGapZ),
        new THREE.Vector3(46, floatExitY, rearGapZ)
      ], 0.48, strand.mat, 4.5);
    });
  });

  for (let i = 0; i < 12; i++) {
    const dstX = -150 + (i / 11) * 300;
    const gromX = dstX < 0 ? -65.0 : 65.0;
    addFineWire([
      new THREE.Vector3(-46, r3GromY, rearGapZ), new THREE.Vector3(gromX, r3GromY, rearGapZ),
      new THREE.Vector3(gromX, r3GromY, r3FrontZ), new THREE.Vector3(dstX, state.rail3Y - 26.0, r3FrontZ)
    ], 0.62, i % 2 === 0 ? ctx.mats.wireRed : ctx.mats.wireBlack, 5.0);

    const sMat = i % 3 === 0 ? ctx.mats.wireYellow : (i % 3 === 1 ? ctx.mats.wireWhite : ctx.mats.wireGrey);
    addFineWire([
      new THREE.Vector3(i % 3 === 0 ? 0 : 46, r3GromY, rearGapZ), new THREE.Vector3(gromX, r3GromY, rearGapZ),
      new THREE.Vector3(gromX, r3GromY, r3RearZ), new THREE.Vector3(dstX, state.rail3Y - 8.0, r3RearZ)
    ], 0.52, sMat, 5.0);
  }
}

export function makeMiniRatchet(isGhost = false) {
  const grp = new THREE.Group();
  const matBody = isGhost ? ctx.mats.ghostCyan : ctx.mats.chrome;
  const matAcc = isGhost ? ctx.mats.ghostCyan : ctx.mats.kamoerBlue;
  const handle = new THREE.Mesh(new THREE.BoxGeometry(10.0, 96.0, 4.5), matBody); handle.position.y = 48.0;
  const head = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 8.5, 9.0, 18), matBody); head.rotation.x = Math.PI / 2;
  const dial = new THREE.Mesh(new THREE.CylinderGeometry(6.0, 6.0, 2.5, 14), matAcc); dial.rotation.x = Math.PI / 2; dial.position.z = 5.0;
  const sock = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 5.2, 17.0, 14), matBody); sock.rotation.x = Math.PI / 2; sock.position.z = -12.5;
  grp.add(handle, head, dial, sock);
  return grp;
}

export function buildWallTool() {
  disposeGroup(ctx.groups.wallTool);
  ctx.groups.wallTool.visible = state.wallTool;
  if (!state.wallTool) return;
  const tool = makeMiniRatchet(false);
  tool.position.set(M.toolWallX, M.toolWallY - 45, M.toolWallZ);
  tool.rotation.y = Math.PI / 2;
  ctx.groups.wallTool.add(tool);
  [-20, 28].forEach((dy) => {
    const clip = new THREE.Mesh(new THREE.TorusGeometry(6.5, 1.4, 8, 16, Math.PI * 1.45), ctx.mats.darkSteel);
    clip.position.set(M.toolWallX + 4.5, M.toolWallY + dy, M.toolWallZ);
    clip.rotation.x = Math.PI / 2;
    ctx.groups.wallTool.add(clip);
  });
  const lbl = new THREE.Mesh(new THREE.PlaneGeometry(58, 12), ctx.mats.wallLabel);
  lbl.position.set(M.encW / 2 - 2.2, M.toolWallY + 64, M.toolWallZ);
  lbl.rotation.y = -Math.PI / 2;
  ctx.groups.wallTool.add(lbl);
}

export function buildRatchetGhost(deckTopY) {
  disposeGroup(ctx.groups.ratchetGhost);
  ctx.groups.ratchetGhost.visible = state.ratchetGhost;
  if (!state.ratchetGhost) return;
  const pRear = getPumpWorldPos(1, 0);
  const ghost = makeMiniRatchet(true);
  ghost.rotation.x = -Math.PI / 2;
  ghost.position.set(pRear.x + 24.25, deckTopY + 23.0, pRear.z);
  ctx.groups.ratchetGhost.add(ghost);
}
