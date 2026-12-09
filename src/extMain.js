import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

import { EXT_M, getElecBottomY } from './ext/extConstants.js';
import { extState, extCamLerp, extCtx } from './ext/extState.js';
import { buildBrickWallAndVerticals } from './ext/extStrut.js';
import { buildCabinetsAndUmbilical } from './ext/extCabinets.js';
import { buildPvcColumn, getPvcColumnCenterX } from './ext/extPvcColumn.js';
import { buildContainersAndShelf } from './ext/extContainers.js';
import { buildExternalTubing } from './ext/extTubing.js';
import { disposeGroup } from './three/geometry.js';
import { createBrushedMetalTexture, createZincSpangleTexture } from './three/textures.js';

function createExtMaterials() {
  const brushedTex = createBrushedMetalTexture();
  const zincMap = createZincSpangleTexture();
  return {
    stainless: new THREE.MeshStandardMaterial({ color: 0xe2e8f0, bumpMap: brushedTex, bumpScale: 0.06, metalness: 0.92, roughness: 0.20 }),
    galvPlate: new THREE.MeshStandardMaterial({ map: zincMap, roughnessMap: zincMap, color: 0xe2e8f0, metalness: 0.82, roughness: 0.32 }),
    darkSteel: new THREE.MeshStandardMaterial({ color: 0x334155, bumpMap: brushedTex, bumpScale: 0.08, metalness: 0.78, roughness: 0.36 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.96, roughness: 0.10 }),
    ldpeBlack: new THREE.MeshStandardMaterial({ color: 0x14171d, roughness: 0.56, metalness: 0.06 }),
    braidedSleeve: new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.82, metalness: 0.10 }),
    pvcPipeWhite: new THREE.MeshPhysicalMaterial({ color: 0xe8edf3, roughness: 0.30, metalness: 0.02, clearcoat: 0.28, side: THREE.DoubleSide }),
    pvcPressure: new THREE.MeshPhysicalMaterial({ color: 0x64748b, roughness: 0.36, metalness: 0.06, clearcoat: 0.18, side: THREE.DoubleSide }),
    whiteBarb: new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, roughness: 0.28, metalness: 0.04, clearcoat: 0.30 })
  };
}

function makeDimSprite(text, color = '#38bdf8') {
  const c = document.createElement('canvas');
  c.width = 420;
  c.height = 84;
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(15, 23, 42, 0.86)';
  g.strokeStyle = color;
  g.lineWidth = 3;
  g.beginPath();
  g.roundRect(6, 6, 408, 72, 14);
  g.fill();
  g.stroke();

  g.fillStyle = '#f8fafc';
  g.font = 'bold 28px "JetBrains Mono", monospace';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, 210, 44);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  mat.userData = { disposeMap: true };
  const sp = new THREE.Sprite(mat);
  sp.scale.set(270, 54, 1);
  return sp;
}

function addDimLine(grp, pA, pB, label, colorHex = 0x38bdf8, textColor = '#38bdf8') {
  const geo = new THREE.BufferGeometry().setFromPoints([pA, pB]);
  const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 0.85 }));
  grp.add(line);

  const mid = pA.clone().add(pB).multiplyScalar(0.5);
  const sp = makeDimSprite(label, textColor);
  sp.position.copy(mid);
  grp.add(sp);
}

function buildDimensions(grp, pvcInfo) {
  if (!extState.showDims) return;

  // 4-Brick vertical slotted channel pitch
  const halfPitch = EXT_M.vertPitchX / 2;
  addDimLine(
    grp,
    new THREE.Vector3(-halfPitch, 2410, 20),
    new THREE.Vector3(halfPitch, 2410, 20),
    `SS STRUT PITCH ${EXT_M.vertPitchX} mm (4 bricks)`,
    0x38bdf8, '#38bdf8'
  );

  // Floor Chemical Cabinet height (at offset X = chemCabX)
  addDimLine(
    grp,
    new THREE.Vector3(EXT_M.chemCabX + EXT_M.chemCabW / 2 + 65, 0, EXT_M.chemCabZ0 + EXT_M.chemCabD / 2),
    new THREE.Vector3(EXT_M.chemCabX + EXT_M.chemCabW / 2 + 65, EXT_M.chemCabH, EXT_M.chemCabZ0 + EXT_M.chemCabD / 2),
    `CHEM CAB ${EXT_M.chemCabW}×${EXT_M.chemCabH}×${EXT_M.chemCabD}`,
    0x38bdf8, '#38bdf8'
  );

  // Clear space below PVC pipe down to floor
  addDimLine(
    grp,
    new THREE.Vector3(pvcInfo.colX, 0, pvcInfo.colZ),
    new THREE.Vector3(pvcInfo.colX, pvcInfo.colBotY, pvcInfo.colZ),
    `CLEAR BELOW PVC ${pvcInfo.colBotY} mm`,
    0x34d399, '#34d399'
  );

  // Electricals + Wet gap
  addDimLine(
    grp,
    new THREE.Vector3(245, EXT_M.wetBottomY + EXT_M.encH, EXT_M.cabRearZ + 110),
    new THREE.Vector3(245, getElecBottomY(), EXT_M.cabRearZ + 110),
    `GAP ${EXT_M.cabGapY} mm`,
    0xfacc15, '#facc15'
  );

  // Tall PVC Column height, internal volume & 25 mm step-down
  addDimLine(
    grp,
    new THREE.Vector3(pvcInfo.colX + extState.pvcColOD / 2 + 95, pvcInfo.colBotY, pvcInfo.colZ),
    new THREE.Vector3(pvcInfo.colX + extState.pvcColOD / 2 + 95, pvcInfo.colTopY, pvcInfo.colZ),
    `PVC Ø${extState.pvcColOD}→25mm (${pvcInfo.currentVolL.toFixed(1)}/${pvcInfo.maxVolL.toFixed(1)} L)`,
    0x34d399, '#34d399'
  );
}

function rebuildExternalScene() {
  Object.values(extCtx.groups).forEach((g) => disposeGroup(g));

  const strutInfo = buildBrickWallAndVerticals(extCtx.groups.wall, extCtx.mats);
  const cabInfo = buildCabinetsAndUmbilical(extCtx.groups.cabinets, extCtx.mats);
  const pvcInfo = buildPvcColumn(extCtx.groups.pvc, extCtx.mats);
  const contInfo = buildContainersAndShelf(extCtx.groups.containers, extCtx.mats);
  const tubeInfo = buildExternalTubing(extCtx.groups.tubing, contInfo.ports, pvcInfo, extCtx.mats);
  buildDimensions(extCtx.groups.dims, pvcInfo);

  // Compute total 41x41 mm SS strut length (exact 3,000 mm = 3.00 m)
  const totalStrutMm = strutInfo.totalChannelMm;
  const totalTubeM = ((tubeInfo.inputLenMm + tubeInfo.outputLenMm) / 1000).toFixed(1);

  // Update HUD & PVC volume readout
  const hudStrut = document.getElementById('hud-strut-len');
  if (hudStrut) hudStrut.textContent = `${(totalStrutMm / 1000).toFixed(2)} / 3.00 m`;
  const hudTube = document.getElementById('hud-tube-len');
  if (hudTube) hudTube.textContent = `${totalTubeM} m`;
  const hudPvc = document.getElementById('hud-pvc-spec');
  if (hudPvc) hudPvc.textContent = `${pvcInfo.currentVolL.toFixed(1)} / ${pvcInfo.maxVolL.toFixed(1)} L`;
  const hudPvcDim = document.getElementById('hud-pvc-dim');
  if (hudPvcDim) hudPvcDim.textContent = `Ø${extState.pvcColOD}→25 × ${extState.pvcColH}`;
  const valPvcFill = document.getElementById('val-pvc-fill');
  if (valPvcFill) {
    valPvcFill.textContent = `${pvcInfo.currentVolL.toFixed(1)} / ${pvcInfo.maxVolL.toFixed(1)} L (${Math.round(extState.pvcFill * 100)}%)`;
  }

  // Update BOM
  extState.bomItems = [
    { item: '41×41 mm SS 316 Slotted Channel (P1000T)', qty: `${(totalStrutMm / 1000).toFixed(2)} m`, note: '2× 1,500 mm verticals, 4 bricks apart (900 mm clear)' },
    { item: 'Horizontal Timber Rails (1120×70×45 mm)', qty: '4 pcs', note: 'Bolted across verticals; carries enclosures + PVC pipe' },
    { item: 'M10 Mechanical Masonry Anchor Screws (SS)', qty: `${strutInfo.anchorCount} pcs`, note: '6× per vertical into solid brick (no chem bolts)' },
    { item: 'M10 Channel Nuts, Coach Bolts & Wood Screws', qty: '24 sets', note: '8× timber-to-strut, 8× cabinet lugs, 2× PVC saddles' },
    { item: 'ELDON MAS0504021R1021 Yellow Enclosures', qty: '2 pcs', note: 'Electricals (upper) + Wet (lower) mounted to timbers' },
    { item: 'Braided Umbilical Cord + Cable Glands', qty: `${(cabInfo.umbilicalLenMm / 1000).toFixed(2)} m`, note: 'Electricals bottom → Wet top' },
    { item: `PVC DWV Column (Ø${extState.pvcColOD} mm, ${pvcInfo.maxVolL.toFixed(1)} L)`, qty: `${(extState.pvcColH / 1000).toFixed(2)} m`, note: `Right side, stepped reducers 150→100→50→25 mm` },
    { item: 'Stepped PVC Reducers (150→100, 100→50, 50→25)', qty: '3 pcs', note: 'Socket reducer fittings + short PVC stubs' },
    { item: '25 mm Motorised Ball Valve (UPVC + Actuator)', qty: '1 pc', note: 'True-union 25 mm valve below stepped reducers' },
    { item: `Floor Chemical Cabinet (${EXT_M.chemCabW}×${EXT_M.chemCabH}×${EXT_M.chemCabD})`, qty: '1 pc', note: 'Left side (-620 mm X / +80 mm Z); holds 10× 30L barrels' },
    { item: `HDPE Chemical Barrels (${extState.containerPreset})`, qty: '10 pcs', note: 'Inside floor cabinet (2 rows × 5) with volume markers' },
    { item: 'Input Tubes (10× Cabinet → Wet Gland)', qty: `${(tubeInfo.inputLenMm / 1000).toFixed(1)} m`, note: '1 tube per barrel through roof grommet' },
    { item: 'Grouped Output Tubes (Wet → PVC Top)', qty: `${(tubeInfo.outputLenMm / 1000).toFixed(1)} m`, note: '10-tube bundled harness on right side' }
  ];
  renderBomList();
}

function renderBomList() {
  const el = document.getElementById('ext-bom-list');
  if (!el) return;
  el.innerHTML = extState.bomItems
    .map((b) => `
      <div class="bom-row" style="padding:8px 10px;border-bottom:1px solid rgba(148,163,184,0.14);">
        <div style="display:flex;justify-content:space-between;gap:8px;font-weight:600;color:#f1f5f9;font-size:12px;">
          <span>${b.item}</span>
          <span style="color:#38bdf8;font-family:'JetBrains Mono',monospace;white-space:nowrap;">${b.qty}</span>
        </div>
        <div style="font-size:11px;color:#94a3b8;margin-top:2px;">${b.note}</div>
      </div>
    `)
    .join('');
}

function flyToPreset(name) {
  const pvcX = getPvcColumnCenterX();
  const presets = {
    full: { pos: new THREE.Vector3(-900, 1650, 3450), target: new THREE.Vector3(-280, 1100, 260) },
    cabinets: { pos: new THREE.Vector3(520, 1600, 1350), target: new THREE.Vector3(40, 1550, 80) },
    pvc: { pos: new THREE.Vector3(pvcX + 480, 1680, 1250), target: new THREE.Vector3(pvcX, 1525, 105) },
    containers: { pos: new THREE.Vector3(EXT_M.chemCabX - 420, 680, 2250), target: new THREE.Vector3(EXT_M.chemCabX, 380, EXT_M.chemCabZ0 + 360) },
    tubing: { pos: new THREE.Vector3(420, 1350, 1650), target: new THREE.Vector3(60, 1250, 120) }
  };
  const p = presets[name] || presets.full;
  extCamLerp.pos = p.pos;
  extCamLerp.target = p.target;
  extCamLerp.active = true;
}

function exportBomCsv() {
  const header = 'Item,Quantity,Notes\n';
  const rows = extState.bomItems
    .map((b) => `"${b.item.replace(/"/g, '""')}","${b.qty}","${b.note.replace(/"/g, '""')}"`)
    .join('\n');
  const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'external-wall-mount-bom.csv';
  a.click();
  URL.revokeObjectURL(a.href);
}

function init() {
  const container = document.getElementById('viewport');
  extCtx.scene = new THREE.Scene();
  extCtx.scene.background = new THREE.Color(0x080c14);

  extCtx.camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 5, 12000);
  extCtx.camera.position.set(950, 1850, 3400);

  extCtx.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  extCtx.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  extCtx.renderer.setSize(window.innerWidth, window.innerHeight);
  extCtx.renderer.shadowMap.enabled = true;
  extCtx.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  extCtx.renderer.toneMapping = THREE.ACESFilmicToneMapping;
  extCtx.renderer.toneMappingExposure = 1.08;
  extCtx.renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(extCtx.renderer.domElement);

  const pmrem = new THREE.PMREMGenerator(extCtx.renderer);
  extCtx.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  extCtx.controls = new OrbitControls(extCtx.camera, extCtx.renderer.domElement);
  extCtx.controls.target.set(0, 1550, 80);
  extCtx.controls.enableDamping = true;
  extCtx.controls.dampingFactor = 0.07;
  extCtx.controls.minDistance = 200;
  extCtx.controls.maxDistance = 6500;
  extCtx.controls.addEventListener('start', () => { extCamLerp.active = false; });

  // Studio Lighting
  extCtx.scene.add(new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.72));
  const key = new THREE.DirectionalLight(0xfffbeb, 1.45);
  key.position.set(1400, 3400, 2200);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 200;
  key.shadow.camera.far = 7000;
  key.shadow.camera.left = -2000;
  key.shadow.camera.right = 2000;
  key.shadow.camera.top = 2400;
  key.shadow.camera.bottom = -1800;
  key.shadow.bias = -0.0004;
  extCtx.scene.add(key);

  const fill = new THREE.DirectionalLight(0x93c5fd, 0.55);
  fill.position.set(-1600, 1800, 1400);
  extCtx.scene.add(fill);

  // Solid Ground Plane at Y = 0 + Floor Grid
  const groundMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.92,
    metalness: 0.04
  });
  const groundPlane = new THREE.Mesh(new THREE.PlaneGeometry(4800, 3200), groundMat);
  groundPlane.rotation.x = -Math.PI / 2;
  groundPlane.position.set(0, 0, 1200);
  groundPlane.receiveShadow = true;
  extCtx.scene.add(groundPlane);

  const grid = new THREE.GridHelper(4800, 48, 0x475569, 0x0f172a);
  grid.position.set(0, 1.5, 1200);
  extCtx.scene.add(grid);

  extCtx.mats = createExtMaterials();
  ['wall', 'cabinets', 'pvc', 'containers', 'tubing', 'dims'].forEach((k) => {
    const g = new THREE.Group();
    extCtx.groups[k] = g;
    extCtx.scene.add(g);
  });

  rebuildExternalScene();

  // Bind UI Controls
  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => flyToPreset(btn.dataset.preset));
  });

  const contPresetSel = document.getElementById('sel-cont-preset');
  contPresetSel?.addEventListener('change', () => {
    extState.containerPreset = contPresetSel.value;
    rebuildExternalScene();
  });

  const pvcOdSel = document.getElementById('sel-pvc-od');
  pvcOdSel?.addEventListener('change', () => {
    extState.pvcColOD = Number(pvcOdSel.value);
    rebuildExternalScene();
  });

  const pvcHSlider = document.getElementById('inp-pvc-h');
  const pvcHVal = document.getElementById('val-pvc-h');
  pvcHSlider?.addEventListener('input', () => {
    extState.pvcColH = Number(pvcHSlider.value);
    if (pvcHVal) pvcHVal.textContent = `${extState.pvcColH} mm`;
    rebuildExternalScene();
  });

  const brickSel = document.getElementById('sel-brick');
  brickSel?.addEventListener('change', () => {
    extState.brickMode = brickSel.value;
    rebuildExternalScene();
  });

  const btnMenu = document.getElementById('btn-toggle-menu');
  const sidebar = document.getElementById('ext-sidebar');
  btnMenu?.addEventListener('click', () => {
    const hidden = sidebar?.classList.toggle('ext-hidden');
    btnMenu.classList.toggle('is-active', !hidden);
  });

  const btnHud = document.getElementById('btn-toggle-hud');
  const hud = document.getElementById('details-hud');
  btnHud?.addEventListener('click', () => {
    const hidden = hud?.classList.toggle('ext-hidden');
    btnHud.classList.toggle('is-active', !hidden);
  });

  const btnLabels = document.getElementById('btn-toggle-labels');
  const chkDims = document.getElementById('chk-dims');
  btnLabels?.addEventListener('click', () => {
    extState.showDims = !extState.showDims;
    if (chkDims) chkDims.checked = extState.showDims;
    btnLabels.classList.toggle('is-active', extState.showDims);
    rebuildExternalScene();
  });

  const pvcFillSlider = document.getElementById('inp-pvc-fill');
  pvcFillSlider?.addEventListener('input', () => {
    extState.pvcFill = Number(pvcFillSlider.value) / 100;
    rebuildExternalScene();
  });

  const fillSlider = document.getElementById('inp-fill');
  const fillVal = document.getElementById('val-fill');
  fillSlider?.addEventListener('input', () => {
    extState.containerFill = Number(fillSlider.value) / 100;
    if (fillVal) fillVal.textContent = `${fillSlider.value}%`;
    rebuildExternalScene();
  });

  chkDims?.addEventListener('change', () => {
    extState.showDims = chkDims.checked;
    btnLabels?.classList.toggle('is-active', extState.showDims);
    rebuildExternalScene();
  });

  const chkTubes = document.getElementById('chk-tubes');
  chkTubes?.addEventListener('change', () => {
    extState.showTubes = chkTubes.checked;
    rebuildExternalScene();
  });

  const chkUmb = document.getElementById('chk-umbilical');
  chkUmb?.addEventListener('change', () => {
    extState.showUmbilical = chkUmb.checked;
    rebuildExternalScene();
  });

  document.getElementById('btn-export-bom')?.addEventListener('click', exportBomCsv);

  window.addEventListener('resize', () => {
    extCtx.camera.aspect = window.innerWidth / window.innerHeight;
    extCtx.camera.updateProjectionMatrix();
    extCtx.renderer.setSize(window.innerWidth, window.innerHeight);
  });

  function animate() {
    requestAnimationFrame(animate);
    if (extCamLerp.active && extCamLerp.pos && extCamLerp.target) {
      extCtx.camera.position.lerp(extCamLerp.pos, 0.08);
      extCtx.controls.target.lerp(extCamLerp.target, 0.08);
      if (extCtx.camera.position.distanceTo(extCamLerp.pos) < 5) {
        extCamLerp.active = false;
      }
    }
    extCtx.controls.update();
    extCtx.renderer.render(extCtx.scene, extCtx.camera);
  }
  animate();
}

init();
