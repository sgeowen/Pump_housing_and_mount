import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

import { DRY_M, DRY_PWR, DRY_BOM_KEY } from './dry/dryConstants.js';
import { dryState, drySim, dryCamLerp, dryBomState, dryCtx } from './dry/dryState.js';
import { createDryMaterials, applyDryEncMode, applyDryShadingMode } from './dry/dryMaterials.js';
import { flyDryCamera, getDryDefaultCameraPose, applyDryCameraPreset } from './dry/dryCamera.js';
import { buildDryEnclosure } from './dry/dryEnclosure.js';
import { buildDryPcbs } from './dry/dryPcbs.js';
import { buildPowerBayAndAirPump } from './dry/dryPowerAndAir.js';
import { buildEsp32PvcPod } from './dry/dryEspPod.js';
import { buildDryWiring, buildDryIsoOverlay } from './dry/dryWiring.js';
import { buildDryDimensions } from './dry/dryDims.js';
import { getDryBomItems, renderDryBom } from './dry/dryBom.js';

export function computeDryPowerBudget() {
  const totalPumps = drySim.inPumpsOn + drySim.outPumpsOn;
  const pump24vW = totalPumps * DRY_PWR.pumpW;
  const pumpInputW = pump24vW / DRY_PWR.boostEff;
  const valveW = (drySim.pvcValveOpen ? DRY_PWR.valveW : 0) + (drySim.tank10kValveOpen ? DRY_PWR.valveW : 0);
  const airW = drySim.airPumpOn ? DRY_PWR.airPumpW : 0;
  const logicW = DRY_PWR.logicBaseW;
  const totalW = pumpInputW + valveW + airW + logicW;
  const amps15v = totalW / DRY_PWR.psuVolts;
  const pct = (totalW / DRY_PWR.psuMaxWatts) * 100;
  const status = totalW > 85 ? 'overload' : (totalW > 70 ? 'warn' : 'ok');

  return {
    totalPumps,
    pump24vW: Number(pump24vW.toFixed(1)),
    pumpInputW: Number(pumpInputW.toFixed(1)),
    valveW: Number(valveW.toFixed(1)),
    airW: Number(airW.toFixed(1)),
    logicW: Number(logicW.toFixed(1)),
    totalW: Number(totalW.toFixed(1)),
    amps15v: Number(amps15v.toFixed(2)),
    maxW: DRY_PWR.psuMaxWatts,
    maxA: DRY_PWR.psuMaxAmps,
    pct: Number(pct.toFixed(0)),
    status
  };
}

export function syncDryChannelLeds() {
  const leds = dryCtx.channelLeds;
  const setLed = (entry, on, colorOn = 0x10b981) => {
    if (!entry || !entry.mat) return;
    entry.mat.color.setHex(on ? colorOn : 0x1e293b);
    entry.mat.emissive.setHex(on ? colorOn : 0x000000);
    entry.mat.emissiveIntensity = on ? 1.2 : 0.0;
  };

  leds.inPumps.forEach((l, idx) => setLed(l, idx < drySim.inPumpsOn, 0x10b981));
  leds.outPumps.forEach((l, idx) => setLed(l, idx < drySim.outPumpsOn, 0xf59e0b));
  setLed(leds.pvcValve, drySim.pvcValveOpen, 0x38bdf8);
  setLed(leds.tankValve, drySim.tank10kValveOpen, 0x38bdf8);
  setLed(leds.airPump, drySim.airPumpOn, 0x34d399);
  setLed(leds.pvcSensLed, drySim.pvcSensorHigh, 0xfacc15);
  setLed(leds.espLed, true, 0x06b6d4);
}

export function updateDryPowerUi() {
  const b = computeDryPowerBudget();
  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };

  setTxt('hud-pwr-w', `${b.totalW.toFixed(1)} / ${b.maxW} W`);
  setTxt('hud-pwr-a', `${b.amps15v.toFixed(2)} / ${b.maxA.toFixed(1)} A @ 15V`);
  setTxt('pwr-pill-text', `${b.totalW.toFixed(1)} / ${b.maxW} W`);

  const pill = document.getElementById('btn-pwr-pill');
  if (pill) {
    pill.classList.toggle('is-ok', b.status === 'ok');
    pill.classList.toggle('is-danger', b.status !== 'ok');
  }

  setTxt('sim-total-w', `${b.totalW.toFixed(1)} W`);
  setTxt('sim-total-a', `${b.amps15v.toFixed(2)} A`);
  setTxt('sim-pumps-w', `${b.pumpInputW.toFixed(1)} W`);
  setTxt('sim-aux-w', `${(b.valveW + b.airW + b.logicW).toFixed(1)} W`);
  setTxt('val-in-pumps', `${drySim.inPumpsOn} / 10`);
  setTxt('val-out-pumps', `${drySim.outPumpsOn} / 10`);

  const bar = document.getElementById('sim-pwr-bar');
  if (bar) {
    bar.style.width = `${Math.min(100, b.pct)}%`;
    bar.style.background = b.status === 'overload'
      ? 'linear-gradient(90deg, #f59e0b, #ef4444)'
      : (b.status === 'warn'
        ? 'linear-gradient(90deg, #10b981, #f59e0b)'
        : 'linear-gradient(90deg, #10b981, #38bdf8)');
  }

  const warn = document.getElementById('sim-pwr-note');
  if (warn) {
    if (b.status === 'overload') {
      warn.textContent = `OVERLOAD RISK (${b.totalW.toFixed(1)}W / 90W): Limit firmware concurrency to ≤10 pumps simultaneously!`;
      warn.className = 'clash-box is-danger';
    } else if (b.status === 'warn') {
      warn.textContent = `HIGH LOAD (${b.totalW.toFixed(1)}W / 90W): Safe, near Surface Dock Gen 1 PSU continuous ceiling.`;
      warn.className = 'clash-box';
    } else {
      warn.textContent = `SAFE BUDGET (${b.totalW.toFixed(1)}W / 90W): ${(b.maxW - b.totalW).toFixed(1)}W headroom on 15V 6A PSU.`;
      warn.className = 'clash-box';
    }
  }

  syncDryChannelLeds();
}

export function rebuildDryAll() {
  buildDryEnclosure();
  const pcbPorts = buildDryPcbs();
  const airPorts = buildPowerBayAndAirPump();
  const espPorts = buildEsp32PvcPod();
  buildDryWiring(pcbPorts, airPorts, espPorts);
  buildDryIsoOverlay();
  buildDryDimensions();
  applyDryEncMode();
  applyDryShadingMode();
  updateDryPowerUi();
  renderDryBom();
}

function updateDryClipPlanes() {
  dryCtx.clipPlanes[0].constant = dryState.clipX;
  dryCtx.clipPlanes[1].constant = dryState.clipY;
  dryCtx.clipPlanes[2].constant = dryState.clipZ;
  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setTxt('val-clip-x', dryState.clipX >= 220 ? 'Off' : `${dryState.clipX} mm`);
  setTxt('val-clip-y', dryState.clipY >= 580 ? 'Off' : `${dryState.clipY} mm`);
  setTxt('val-clip-z', dryState.clipZ >= 220 ? 'Off' : `${dryState.clipZ} mm`);
}

function downloadDryCsv() {
  const items = getDryBomItems();
  const header = 'Category,Item,Specification,Quantity,Unit\n';
  const rows = items.map((it) =>
    `"${it.cat}","${it.name.replace(/"/g, '""')}","${it.spec.replace(/"/g, '""')}","${it.qty}","${it.unit}"`
  ).join('\n');
  const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'ELDON_DryCabinet_BOM.csv';
  a.click();
  URL.revokeObjectURL(a.href);
}

function bindDryUI() {
  const bomDrawer = document.getElementById('bom-drawer');
  const simDrawer = document.getElementById('sim-drawer');
  const sidebar = document.getElementById('details-sidebar');
  const kbHint = document.getElementById('kb-hint');
  const toggleBtn = document.getElementById('btn-toggle-details');
  const dimsBtn = document.getElementById('btn-toggle-3ddims');

  const syncHudVisibility = () => {
    const leftBusy = !bomDrawer.classList.contains('hidden') || !simDrawer.classList.contains('hidden');
    const narrow = window.innerWidth < 960;
    const hideHud = leftBusy || (!narrow && !dryState.detailsVisible);
    document.getElementById('details-hud').classList.toggle('hidden', hideHud);
  };

  const applyPanelVisibility = () => {
    sidebar.classList.toggle('hidden', !dryState.detailsVisible);
    kbHint.classList.toggle('hidden', !dryState.detailsVisible);
    toggleBtn.textContent = dryState.detailsVisible ? 'Hide UI' : 'Show UI';
    toggleBtn.classList.toggle('is-active', dryState.detailsVisible);
    syncHudVisibility();
  };

  if (window.innerWidth < 960) dryState.detailsVisible = false;
  applyPanelVisibility();

  toggleBtn.addEventListener('click', () => {
    dryState.detailsVisible = !dryState.detailsVisible;
    if (dryState.detailsVisible && window.innerWidth < 960) {
      bomDrawer.classList.add('hidden');
      simDrawer.classList.add('hidden');
    }
    applyPanelVisibility();
  });

  const syncDimsToggle = () => {
    dryCtx.groups.dims.visible = dryState.show3DDims;
    dimsBtn.textContent = dryState.show3DDims ? 'Hide Dims' : 'Show Dims';
    dimsBtn.classList.toggle('is-active', dryState.show3DDims);
    const chk = document.getElementById('chk-3ddims');
    if (chk) chk.checked = dryState.show3DDims;
  };
  dimsBtn.addEventListener('click', () => {
    dryState.show3DDims = !dryState.show3DDims;
    syncDimsToggle();
  });

  const openSimDrawer = (forceOpen = null) => {
    const willOpen = forceOpen === null ? simDrawer.classList.contains('hidden') : forceOpen;
    simDrawer.classList.toggle('hidden', !willOpen);
    if (willOpen) {
      bomDrawer.classList.add('hidden');
      if (window.innerWidth < 960) { dryState.detailsVisible = false; applyPanelVisibility(); }
      updateDryPowerUi();
    }
    syncHudVisibility();
  };

  document.getElementById('btn-toggle-sim').addEventListener('click', () => openSimDrawer());
  document.getElementById('btn-pwr-pill').addEventListener('click', () => openSimDrawer(true));
  document.getElementById('btn-close-sim').addEventListener('click', () => openSimDrawer(false));

  document.getElementById('btn-toggle-bom').addEventListener('click', () => {
    const open = bomDrawer.classList.toggle('hidden') === false;
    if (open) {
      simDrawer.classList.add('hidden');
      if (window.innerWidth < 960) { dryState.detailsVisible = false; applyPanelVisibility(); }
      renderDryBom();
    }
    syncHudVisibility();
  });
  document.getElementById('btn-close-bom').addEventListener('click', () => { bomDrawer.classList.add('hidden'); syncHudVisibility(); });
  document.getElementById('btn-bom-clear').addEventListener('click', () => {
    dryBomState.checked = {};
    try { localStorage.setItem(DRY_BOM_KEY, '{}'); } catch (_) {}
    renderDryBom();
  });
  document.getElementById('bom-search').addEventListener('input', (e) => { dryBomState.search = e.target.value; renderDryBom(); });
  document.getElementById('btn-bom-csv').addEventListener('click', downloadDryCsv);

  // Camera Presets
  document.querySelectorAll('.cam-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyDryCameraPreset(btn.dataset.cam));
  });

  // Brick Mode (External vs Internal Surface Dock 15V 6A PSU)
  document.querySelectorAll('.brick-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      dryState.brickMode = btn.dataset.brick;
      document.querySelectorAll('.brick-btn').forEach((b) => b.classList.toggle('is-active-emerald', b.dataset.brick === dryState.brickMode));
      const note = document.getElementById('brick-note');
      if (note) {
        note.textContent = dryState.brickMode === 'internal'
          ? 'Surface Dock Gen 1 brick (130×70×30 mm) mounted in bottom-left stainless cradle; figure-8 AC cord enters bottom-left.'
          : 'Surface Dock 15V/6A brick stays outside; only safe 15V DC enters via bottom-left gland to TS35 DIN terminal blocks.';
      }
      rebuildDryAll();
    });
  });

  // Checkboxes
  document.getElementById('chk-iso-overlay').addEventListener('change', (e) => { dryState.showIsoOverlay = e.target.checked; buildDryIsoOverlay(); });
  document.getElementById('chk-wiring').addEventListener('change', (e) => { dryState.showWiring = e.target.checked; rebuildDryAll(); });
  document.getElementById('chk-ext-cables').addEventListener('change', (e) => { dryState.showExtCables = e.target.checked; rebuildDryAll(); });
  document.getElementById('chk-pod-xray').addEventListener('change', (e) => { dryState.podXray = e.target.checked; rebuildDryAll(); });
  document.getElementById('chk-air-loop').addEventListener('change', (e) => { dryState.showAirLoop = e.target.checked; rebuildDryAll(); });
  document.getElementById('chk-pulses').addEventListener('change', (e) => {
    drySim.showPulses = e.target.checked;
    dryCtx.groups.pulses.visible = drySim.showPulses;
  });
  document.getElementById('chk-3ddims').addEventListener('change', (e) => { dryState.show3DDims = e.target.checked; syncDimsToggle(); });

  // Shading & Enclosure Modes
  document.querySelectorAll('.shade-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      dryState.shadeMode = btn.dataset.shade;
      document.querySelectorAll('.shade-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.shade === dryState.shadeMode));
      applyDryShadingMode();
    });
  });

  document.querySelectorAll('.enc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      dryState.encMode = btn.dataset.enc;
      document.querySelectorAll('.enc-btn').forEach((b) => b.classList.toggle('is-active-amber', b.dataset.enc === dryState.encMode));
      applyDryEncMode();
    });
  });

  document.getElementById('chk-shadows').addEventListener('change', (e) => {
    dryState.shadowsOn = e.target.checked;
    dryCtx.renderer.shadowMap.enabled = dryState.shadowsOn;
    if (dryCtx.keyLight) dryCtx.keyLight.castShadow = dryState.shadowsOn;
    if (dryCtx.groundPlane) dryCtx.groundPlane.visible = dryState.shadowsOn;
  });

  // Door & Section Cut Sliders
  document.getElementById('sl-door').addEventListener('input', (e) => {
    dryState.doorDeg = parseFloat(e.target.value);
    document.getElementById('val-door').textContent = `${dryState.doorDeg}°`;
    if (dryCtx.groups.doorPivot) dryCtx.groups.doorPivot.rotation.y = -THREE.MathUtils.degToRad(dryState.doorDeg);
  });

  document.getElementById('sl-clip-x').addEventListener('input', (e) => { dryState.clipX = parseFloat(e.target.value); updateDryClipPlanes(); });
  document.getElementById('sl-clip-y').addEventListener('input', (e) => { dryState.clipY = parseFloat(e.target.value); updateDryClipPlanes(); });
  document.getElementById('sl-clip-z').addEventListener('input', (e) => { dryState.clipZ = parseFloat(e.target.value); updateDryClipPlanes(); });
  document.getElementById('btn-reset-clip').addEventListener('click', () => {
    dryState.clipX = 220; dryState.clipY = 580; dryState.clipZ = 220;
    document.getElementById('sl-clip-x').value = 220;
    document.getElementById('sl-clip-y').value = 580;
    document.getElementById('sl-clip-z').value = 220;
    updateDryClipPlanes();
  });

  // Circuit & Power Simulator Controls
  const slIn = document.getElementById('sl-in-pumps');
  const slOut = document.getElementById('sl-out-pumps');
  const chkVlvPvc = document.getElementById('chk-vlv-pvc');
  const chkVlvTank = document.getElementById('chk-vlv-tank');
  const chkAirPump = document.getElementById('chk-air-pump');
  const chkPvcSens = document.getElementById('chk-pvc-sens');

  slIn.addEventListener('input', (e) => { drySim.inPumpsOn = parseInt(e.target.value, 10); updateDryPowerUi(); });
  slOut.addEventListener('input', (e) => { drySim.outPumpsOn = parseInt(e.target.value, 10); updateDryPowerUi(); });
  chkVlvPvc.addEventListener('change', (e) => { drySim.pvcValveOpen = e.target.checked; updateDryPowerUi(); });
  chkVlvTank.addEventListener('change', (e) => { drySim.tank10kValveOpen = e.target.checked; updateDryPowerUi(); });
  chkAirPump.addEventListener('change', (e) => { drySim.airPumpOn = e.target.checked; updateDryPowerUi(); });
  chkPvcSens.addEventListener('change', (e) => { drySim.pvcSensorHigh = e.target.checked; updateDryPowerUi(); });

  const applySimScenario = (inN, outN, vPvc, vTank, airOn) => {
    drySim.inPumpsOn = inN;
    drySim.outPumpsOn = outN;
    drySim.pvcValveOpen = vPvc;
    drySim.tank10kValveOpen = vTank;
    drySim.airPumpOn = airOn;
    slIn.value = inN;
    slOut.value = outN;
    chkVlvPvc.checked = vPvc;
    chkVlvTank.checked = vTank;
    chkAirPump.checked = airOn;
    updateDryPowerUi();
  };
  document.getElementById('btn-scen-normal').addEventListener('click', () => applySimScenario(4, 0, false, false, true));
  document.getElementById('btn-scen-maxsafe').addEventListener('click', () => applySimScenario(6, 4, true, false, true));
  document.getElementById('btn-scen-overload').addEventListener('click', () => applySimScenario(10, 10, true, true, true));

  // Keyboard Navigation
  window.addEventListener('keydown', (e) => {
    if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'SELECT')) return;
    if (e.code === 'KeyF' && !e.ctrlKey && !e.metaKey) { openSimDrawer(); return; }
    if (e.code === 'Escape') { openSimDrawer(false); bomDrawer.classList.add('hidden'); syncHudVisibility(); return; }
    dryCtx.keysPressed.add(e.code);
  });
  window.addEventListener('keyup', (e) => dryCtx.keysPressed.delete(e.code));
  window.addEventListener('blur', () => dryCtx.keysPressed.clear());
}

function initDryApp() {
  const container = document.getElementById('viewport');
  dryCtx.scene = new THREE.Scene();
  dryCtx.scene.background = new THREE.Color(0x080c14);

  const defCam = getDryDefaultCameraPose();
  dryCtx.camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 2, 4800);
  dryCtx.camera.position.copy(defCam.pos);

  dryCtx.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: true });
  dryCtx.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  dryCtx.renderer.setSize(window.innerWidth, window.innerHeight);
  dryCtx.renderer.shadowMap.enabled = true;
  dryCtx.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  dryCtx.renderer.toneMapping = THREE.ACESFilmicToneMapping;
  dryCtx.renderer.toneMappingExposure = 1.08;
  dryCtx.renderer.outputColorSpace = THREE.SRGBColorSpace;
  dryCtx.renderer.localClippingEnabled = true;
  container.appendChild(dryCtx.renderer.domElement);

  dryCtx.clipPlanes = [
    new THREE.Plane(new THREE.Vector3(-1, 0, 0), dryState.clipX),
    new THREE.Plane(new THREE.Vector3(0, -1, 0), dryState.clipY),
    new THREE.Plane(new THREE.Vector3(0, 0, -1), dryState.clipZ)
  ];

  const pmrem = new THREE.PMREMGenerator(dryCtx.renderer);
  dryCtx.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  dryCtx.controls = new OrbitControls(dryCtx.camera, dryCtx.renderer.domElement);
  dryCtx.controls.target.copy(defCam.target);
  dryCtx.controls.enableDamping = true;
  dryCtx.controls.dampingFactor = 0.07;
  dryCtx.controls.minDistance = 45;
  dryCtx.controls.maxDistance = 2600;
  dryCtx.controls.addEventListener('start', () => { dryCamLerp.active = false; });

  // Studio Lighting
  dryCtx.scene.add(new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.72));
  dryCtx.keyLight = new THREE.DirectionalLight(0xfffbeb, 1.50);
  dryCtx.keyLight.position.set(340, 620, 480);
  dryCtx.keyLight.castShadow = true;
  dryCtx.keyLight.shadow.mapSize.set(2048, 2048);
  dryCtx.keyLight.shadow.camera.near = 100;
  dryCtx.keyLight.shadow.camera.far = 1700;
  dryCtx.keyLight.shadow.camera.left = -450;
  dryCtx.keyLight.shadow.camera.right = 450;
  dryCtx.keyLight.shadow.camera.top = 480;
  dryCtx.keyLight.shadow.camera.bottom = -420;
  dryCtx.keyLight.shadow.bias = -0.0004;
  dryCtx.keyLight.shadow.normalBias = 0.8;
  dryCtx.scene.add(dryCtx.keyLight);

  const fill = new THREE.DirectionalLight(0x93c5fd, 0.58);
  fill.position.set(-420, 260, 220);
  dryCtx.scene.add(fill);

  const rim = new THREE.DirectionalLight(0xfef08a, 0.42);
  rim.position.set(0, 300, -380);
  dryCtx.scene.add(rim);

  const grid = new THREE.GridHelper(1200, 48, 0x334155, 0x131c2e);
  grid.position.set(-40, -155, 80);
  dryCtx.scene.add(grid);

  dryCtx.groundPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(1200, 1200),
    new THREE.ShadowMaterial({ opacity: 0.34 })
  );
  dryCtx.groundPlane.rotation.x = -Math.PI / 2;
  dryCtx.groundPlane.position.set(-40, -155.2, 80);
  dryCtx.groundPlane.receiveShadow = true;
  dryCtx.scene.add(dryCtx.groundPlane);

  dryCtx.mats = createDryMaterials();
  ['enclosure', 'backplate', 'pcbs', 'powerAndAir', 'espPod', 'wiring', 'isoOverlay', 'pulses', 'dims'].forEach((k) => {
    const g = new THREE.Group();
    dryCtx.groups[k] = g;
    dryCtx.scene.add(g);
  });

  dryCtx.groups.beacon = new THREE.Group();
  dryCtx.groups.beacon.visible = false;
  const bRing = new THREE.Mesh(new THREE.TorusGeometry(14, 1.4, 10, 32), new THREE.MeshBasicMaterial({ color: 0x38bdf8, depthTest: false }));
  bRing.renderOrder = 1000;
  dryCtx.groups.beacon.add(bRing);
  dryCtx.scene.add(dryCtx.groups.beacon);

  rebuildDryAll();
  bindDryUI();

  window.__DRY_CAD__ = {
    getState: () => ({ ...dryState, sim: { ...drySim } }),
    getPowerBudget: computeDryPowerBudget,
    getBomItems: () => getDryBomItems().map((b) => ({ id: b.id, cat: b.cat, name: b.name, qty: b.qty, unit: b.unit })),
    setCamera: (preset) => {
      applyDryCameraPreset(preset);
      dryCtx.camera.position.copy(dryCamLerp.endPos);
      dryCtx.controls.target.copy(dryCamLerp.endTarget);
      dryCamLerp.active = false;
      dryCtx.controls.update();
    },
    setBrickMode: (mode) => {
      const btn = document.querySelector(`.brick-btn[data-brick="${mode}"]`);
      if (btn) btn.click();
    },
    setEncMode: (mode) => {
      const btn = document.querySelector(`.enc-btn[data-enc="${mode}"]`);
      if (btn) btn.click();
    }
  };

  window.addEventListener('resize', () => {
    dryCtx.camera.aspect = window.innerWidth / window.innerHeight;
    dryCtx.camera.updateProjectionMatrix();
    dryCtx.renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

const dryClock = new THREE.Clock();
let dryAnimT = 0;
const dryVRight = new THREE.Vector3();
const dryVUp = new THREE.Vector3();
const dryVFwd = new THREE.Vector3();
const dryVPan = new THREE.Vector3();

function animateDry() {
  requestAnimationFrame(animateDry);
  const dt = Math.min(dryClock.getDelta(), 0.05);
  dryAnimT += dt;

  if (dryCamLerp.active) {
    dryCamLerp.t = Math.min(1, dryCamLerp.t + 0.055);
    const ease = 1 - Math.pow(1 - dryCamLerp.t, 3);
    dryCtx.camera.position.lerpVectors(dryCamLerp.startPos, dryCamLerp.endPos, ease);
    dryCtx.controls.target.lerpVectors(dryCamLerp.startTarget, dryCamLerp.endTarget, ease);
    if (dryCamLerp.t >= 1) dryCamLerp.active = false;
  }

  if (dryCtx.keysPressed.size > 0) {
    const boost = (dryCtx.keysPressed.has('ShiftLeft') || dryCtx.keysPressed.has('ShiftRight')) ? 3.0 : 1.0;
    const spd = 240.0 * boost * dt;
    dryVPan.set(0, 0, 0);
    dryVRight.setFromMatrixColumn(dryCtx.camera.matrixWorld, 0).normalize();
    dryVUp.setFromMatrixColumn(dryCtx.camera.matrixWorld, 1).normalize();
    if (dryCtx.keysPressed.has('KeyD')) dryVPan.addScaledVector(dryVRight, spd);
    if (dryCtx.keysPressed.has('KeyA')) dryVPan.addScaledVector(dryVRight, -spd);
    if (dryCtx.keysPressed.has('KeyW')) dryVPan.addScaledVector(dryVUp, spd);
    if (dryCtx.keysPressed.has('KeyS')) dryVPan.addScaledVector(dryVUp, -spd);
    if (dryVPan.lengthSq() > 0) { dryCtx.camera.position.add(dryVPan); dryCtx.controls.target.add(dryVPan); }
    const zIn = dryCtx.keysPressed.has('KeyE');
    const zOut = dryCtx.keysPressed.has('KeyQ');
    if (zIn !== zOut) {
      dryVFwd.subVectors(dryCtx.controls.target, dryCtx.camera.position);
      const dist = dryVFwd.length();
      if (dist > 1) {
        dryVFwd.divideScalar(dist);
        const nextD = THREE.MathUtils.clamp(dist - spd * 1.4 * (zIn ? 1 : -1), dryCtx.controls.minDistance, dryCtx.controls.maxDistance);
        dryCtx.camera.position.copy(dryCtx.controls.target).addScaledVector(dryVFwd, -nextD);
      }
    }
  }

  // Animated I2C & Active Power Pulses
  if (drySim.showPulses) {
    for (const tr of dryCtx.pulseTracks) {
      let active = true;
      let speedMm = 140;
      if (tr.role === 'inPump') { active = drySim.inPumpsOn > 0; speedMm = 110 + drySim.inPumpsOn * 12; }
      if (tr.role === 'outPump') { active = drySim.outPumpsOn > 0; speedMm = 110 + drySim.outPumpsOn * 12; }
      if (tr.role === 'pvcValve') active = drySim.pvcValveOpen;
      if (tr.role === 'tankValve') active = drySim.tank10kValveOpen;
      if (tr.role === 'air') active = drySim.airPumpOn;
      if (tr.role === 'i2c') speedMm = 175;

      const du = (speedMm * dt) / Math.max(30, tr.lenMm);
      for (const b of tr.beads) {
        b.mesh.visible = active;
        if (active) {
          b.u = (b.u + du) % 1.0;
          b.mesh.position.copy(tr.curve.getPointAt(b.u));
        }
      }
    }
  }

  // Subtle ESP32 heartbeat pulse
  if (dryCtx.channelLeds.espLed && dryCtx.channelLeds.espLed.mat) {
    dryCtx.channelLeds.espLed.mat.emissiveIntensity = 0.8 + Math.sin(dryAnimT * 4.5) * 0.45;
  }

  if (dryCtx.groups.beacon && dryCtx.groups.beacon.visible) {
    dryCtx.beaconTimer -= dt;
    if (dryCtx.beaconTimer <= 0) dryCtx.groups.beacon.visible = false;
    else {
      dryCtx.groups.beacon.lookAt(dryCtx.camera.position);
      dryCtx.groups.beacon.scale.setScalar(1.0 + Math.sin(dryAnimT * 9) * 0.16);
    }
  }

  dryCtx.controls.update();
  dryCtx.renderer.render(dryCtx.scene, dryCtx.camera);
}

function bootDryApp() {
  if (window.__DRY_CAD__) return;
  try {
    initDryApp();
    animateDry();
  } catch (err) {
    console.error('Dry Cabinet CAD Init Error:', err);
    document.getElementById('error-msg').textContent = err.message || 'Failed to initialize 3D WebGL viewport.';
    document.getElementById('error-modal').classList.remove('hidden');
  }
}

if (document.readyState !== 'loading') requestAnimationFrame(bootDryApp);
else document.addEventListener('DOMContentLoaded', () => requestAnimationFrame(bootDryApp));
