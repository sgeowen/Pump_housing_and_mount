import * as THREE from 'three';
import { M, BOM_KEY } from '../config/constants.js';
import { state, sim, routingData, bomState, ctx } from '../state/appState.js';
import { applyShadingMode } from '../three/materials.js';
import { flyCamera, applyCameraPreset } from '../three/camera.js';
import { ensurePostProcessing } from '../three/postfx.js';
import { buildPumpShelf } from '../scene/pumpShelf.js';
import { buildPvcStack } from '../scene/pvcWells.js';
import { buildFluidLoomingHardware } from '../scene/hardware.js';
import { buildPiping } from '../scene/piping.js';
import { buildWiring, buildWallTool, buildRatchetGhost } from '../scene/wiringAndTools.js';
import { applyDimFilter } from '../scene/dimensions.js';
import { rebuildAll } from '../scene/rebuild.js';
import {
  solveHydraulics,
  applyTubeHeatmap,
  buildFlowDrawerTable,
  updateFlowDrawerLive
} from '../simulation/hydraulics.js';
import {
  buildDrawingSvg,
  generateDxfForSheet,
  generateLaserDxf,
  generateCutListCsv,
  downloadFile,
  renderActiveDrawing
} from '../drawings/drawingsStudio.js';
import { renderBom } from '../bom/bomTracker.js';

export function rebuildUnitTracerButtons() {
  const bar = document.getElementById('unit-tracer-bar');
  bar.innerHTML = '';
  const mkBtn = (label, val) => {
    const b = document.createElement('button');
    b.type = 'button';
    const active = state.isolateUnit === val;
    b.textContent = label;
    b.className = active ? 'cad-btn font-mono-tech is-active' : 'cad-btn font-mono-tech';
    b.addEventListener('click', () => {
      state.isolateUnit = val;
      rebuildUnitTracerButtons();
      buildPumpShelf();
      buildPvcStack();
      buildPiping();
    });
    bar.appendChild(b);
  };
  mkBtn('All', -1);
  for (let i = 0; i < M.units; i++) mkBtn(`U${i + 1}`, i);
}

export function updateClipPlanes() {
  ctx.clipPlanes[0].constant = state.clipX;
  ctx.clipPlanes[1].constant = state.clipY;
  ctx.clipPlanes[2].constant = state.clipZ;
  document.getElementById('val-clip-x').textContent = state.clipX >= 210 ? 'Off' : `${state.clipX} mm`;
  document.getElementById('val-clip-y').textContent = state.clipY >= 510 ? 'Off' : `${state.clipY} mm`;
  document.getElementById('val-clip-z').textContent = state.clipZ >= 220 ? 'Off' : `${state.clipZ} mm`;
}

export function bindUI() {
  const bomDrawer = document.getElementById('bom-drawer');
  const flowDrawer = document.getElementById('flow-drawer');
  const drawModal = document.getElementById('drawings-modal');
  const sidebar = document.getElementById('details-sidebar');
  const kbHint = document.getElementById('kb-hint');
  const toggleBtn = document.getElementById('btn-toggle-details');
  const dimsBtn = document.getElementById('btn-toggle-3ddims');

  const syncHudVisibility = () => {
    const leftBusy = !bomDrawer.classList.contains('hidden') || !flowDrawer.classList.contains('hidden');
    const narrow = window.innerWidth < 960;
    const hideHud = leftBusy || (!narrow && !state.detailsVisible);
    document.getElementById('details-hud').classList.toggle('hidden', hideHud);
  };

  const applyPanelVisibility = () => {
    sidebar.classList.toggle('hidden', !state.detailsVisible);
    kbHint.classList.toggle('hidden', !state.detailsVisible);
    toggleBtn.textContent = state.detailsVisible ? 'Hide UI' : 'Show UI';
    toggleBtn.classList.toggle('is-active', state.detailsVisible);
    syncHudVisibility();
  };

  // Start with inspector collapsed on mobile/tablet so the 3D cabinet is immediately visible
  if (window.innerWidth < 960) {
    state.detailsVisible = false;
  }
  applyPanelVisibility();

  toggleBtn.addEventListener('click', () => {
    state.detailsVisible = !state.detailsVisible;
    if (state.detailsVisible && window.innerWidth < 960) {
      bomDrawer.classList.add('hidden');
      flowDrawer.classList.add('hidden');
    }
    applyPanelVisibility();
  });

  dimsBtn.addEventListener('click', () => {
    state.show3DDims = !state.show3DDims;
    applyDimFilter();
    dimsBtn.textContent = state.show3DDims ? 'Hide Dims' : 'Show Dims';
    dimsBtn.classList.toggle('is-active', state.show3DDims);
  });

  document.getElementById('btn-clash-pill').addEventListener('click', () => {
    if (routingData.clashes.length > 0) {
      const p = routingData.clashes[0].pos;
      flyCamera(p.clone().add(new THREE.Vector3(95, 45, 130)), p);
    } else {
      applyCameraPreset('barbs');
    }
  });

  // BOM Drawer
  document.getElementById('btn-toggle-bom').addEventListener('click', () => {
    const open = bomDrawer.classList.toggle('hidden') === false;
    if (open) {
      flowDrawer.classList.add('hidden');
      if (window.innerWidth < 960) {
        state.detailsVisible = false;
        applyPanelVisibility();
      }
      renderBom();
    }
    syncHudVisibility();
  });
  document.getElementById('btn-close-bom').addEventListener('click', () => { bomDrawer.classList.add('hidden'); syncHudVisibility(); });
  document.getElementById('btn-bom-clear').addEventListener('click', () => {
    bomState.checked = {};
    try { localStorage.setItem(BOM_KEY, '{}'); } catch (_) {}
    renderBom();
  });
  document.getElementById('bom-search').addEventListener('input', (e) => { bomState.search = e.target.value; renderBom(); });
  document.getElementById('btn-bom-csv').addEventListener('click', () => {
    downloadFile(`ELDON_10Unit_BOM_CutList_${state.routeArch}.csv`, generateCutListCsv(), 'text/csv');
  });

  // Flow Sim Drawer
  const toggleFlowDrawer = () => {
    const open = flowDrawer.classList.toggle('hidden') === false;
    if (open) {
      bomDrawer.classList.add('hidden');
      if (window.innerWidth < 960) {
        state.detailsVisible = false;
        applyPanelVisibility();
      }
      buildFlowDrawerTable();
    }
    syncHudVisibility();
  };
  document.getElementById('btn-toggle-flow').addEventListener('click', toggleFlowDrawer);
  document.getElementById('btn-close-flow').addEventListener('click', () => { flowDrawer.classList.add('hidden'); syncHudVisibility(); });
  document.getElementById('btn-sim-play').addEventListener('click', () => {
    sim.running = !sim.running;
    const playBtn = document.getElementById('btn-sim-play');
    playBtn.textContent = sim.running ? 'Pause' : 'Play';
    playBtn.classList.toggle('is-active', sim.running);
  });
  document.querySelectorAll('.simmode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      sim.mode = btn.dataset.simmode;
      document.querySelectorAll('.simmode-btn').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.simmode === sim.mode);
      });
      solveHydraulics();
      updateFlowDrawerLive();
    });
  });
  document.getElementById('sl-pwm').addEventListener('input', (e) => {
    sim.pwm = parseFloat(e.target.value);
    document.getElementById('val-pwm').textContent = `${sim.pwm}%`;
    solveHydraulics();
  });
  document.getElementById('sl-simspd').addEventListener('input', (e) => {
    sim.speed = parseFloat(e.target.value);
    document.getElementById('val-simspd').textContent = `${sim.speed}×`;
  });
  document.getElementById('sel-fluid').addEventListener('change', (e) => {
    sim.fluidKey = e.target.value;
    solveHydraulics();
    applyTubeHeatmap();
  });
  document.getElementById('btn-sim-reset').addEventListener('click', () => {
    sim.units.forEach((u) => { u.levelMm = 4.0; u.phase = 'fill'; u.floatTripped = false; });
    solveHydraulics(); updateFlowDrawerLive();
  });
  document.getElementById('btn-sim-clear-faults').addEventListener('click', () => {
    sim.units.forEach((u) => { u.fault = 'none'; });
    buildFlowDrawerTable(); solveHydraulics(); applyTubeHeatmap();
  });

  // Engineering Drawings Modal
  const openDrawings = () => {
    drawModal.classList.remove('hidden');
    renderActiveDrawing();
  };
  document.getElementById('btn-open-drawings').addEventListener('click', openDrawings);
  document.getElementById('btn-close-drawings').addEventListener('click', () => drawModal.classList.add('hidden'));
  document.querySelectorAll('.sheet-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeSheet = btn.dataset.sheet;
      document.querySelectorAll('.sheet-btn').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.sheet === state.activeSheet);
      });
      renderActiveDrawing();
    });
  });
  ['drw-dims', 'drw-center', 'drw-table', 'drw-balloons'].forEach((id) => {
    document.getElementById(id).addEventListener('change', (e) => {
      if (id === 'drw-dims') state.drwDims = e.target.checked;
      if (id === 'drw-center') state.drwCenter = e.target.checked;
      if (id === 'drw-table') state.drwTable = e.target.checked;
      if (id === 'drw-balloons') state.drwBalloons = e.target.checked;
      renderActiveDrawing();
    });
  });
  document.getElementById('btn-drw-zin').addEventListener('click', () => { state.drwZoom = Math.min(2.5, state.drwZoom + 0.2); renderActiveDrawing(); });
  document.getElementById('btn-drw-zout').addEventListener('click', () => { state.drwZoom = Math.max(0.5, state.drwZoom - 0.2); renderActiveDrawing(); });
  document.getElementById('btn-drw-zrst').addEventListener('click', () => { state.drwZoom = 1.0; renderActiveDrawing(); });

  document.getElementById('btn-dl-dxf-pump').addEventListener('click', () => {
    downloadFile('ferracut_pump_plate_320x150.dxf', generateLaserDxf('pump_plate'), 'application/dxf');
  });
  document.getElementById('btn-dl-dxf-pvc').addEventListener('click', () => {
    downloadFile('ferracut_pvc_column_plate_320x150.dxf', generateLaserDxf('pvc_plate'), 'application/dxf');
  });
  document.getElementById('btn-dl-svg').addEventListener('click', () => {
    downloadFile(`ELDON_10Unit_Sheet_${state.activeSheet}_${state.routeArch}.svg`, buildDrawingSvg(state.activeSheet), 'image/svg+xml');
  });
  document.getElementById('btn-dl-dxf').addEventListener('click', () => {
    downloadFile(`ELDON_10Unit_${state.activeSheet}_${state.routeArch}.dxf`, generateDxfForSheet(state.activeSheet), 'application/dxf');
  });
  document.getElementById('btn-dl-csv').addEventListener('click', () => {
    downloadFile(`ELDON_10Unit_BOM_CutList_${state.routeArch}.csv`, generateCutListCsv(), 'text/csv');
  });
  document.getElementById('btn-print-pdf').addEventListener('click', () => {
    const pc = document.getElementById('print-sheet-container');
    pc.innerHTML = buildDrawingSvg(state.activeSheet);
    window.print();
  });

  // Architecture Switcher
  const archNotesMap = {
    left_right: 'Row-matched pump mapping (Rear→Rear, Mid→Mid, Front→Front). Staggered 3-tier under-deck Z-alleys (Y=188..212 mm) + 12.6 mm wall clip pitch give zero crossings and 14+ mm sensor air gap. All joins use 4 mm stepped barbs.',
    rear_chase: '20 vertical risers in a 2-row staggered chase (Z=22.5 / 30.5 mm) strictly inside the clear gaps between DIN clips. Barbed elbows + front-lip flow sensor bar.',
    thru_deck:  '20 barbed risers pass straight through Ø8 mm deck grommets in the diagonal clear pockets between Kamoer motors — shortest hydraulic path & lowest ΔP.',
    side_risers:'5L / 5R side-riser layout with wide 24 mm Z-spacing, staggered basement & top elevations, and 4 mm stepped barbed elbows.'
  };
  document.querySelectorAll('.arch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.routeArch = btn.dataset.arch;
      document.getElementById('arch-notes').textContent = archNotesMap[state.routeArch];
      document.querySelectorAll('.arch-btn').forEach((b) => {
        b.classList.toggle('is-active-emerald', b.dataset.arch === state.routeArch);
      });
      rebuildAll();
    });
  });

  // Tubing Spec Switcher
  document.querySelectorAll('.tubing-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tubingType = btn.dataset.tubing;
      document.querySelectorAll('.tubing-btn').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.tubing === state.tubingType);
      });
      buildPiping(); renderBom();
    });
  });

  // Visual Shading & Heatmap Modes
  document.querySelectorAll('.shade-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.shadeMode = btn.dataset.shade;
      document.querySelectorAll('.shade-btn').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.shade === state.shadeMode);
      });
      applyShadingMode();
    });
  });

  document.querySelectorAll('.heat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.heatMode = btn.dataset.heat;
      document.querySelectorAll('.heat-btn').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.heat === state.heatMode);
      });
      applyTubeHeatmap();
    });
  });

  document.getElementById('chk-shadows').addEventListener('change', (e) => {
    state.shadowsOn = e.target.checked;
    ctx.renderer.shadowMap.enabled = state.shadowsOn;
    if (ctx.keyLight) ctx.keyLight.castShadow = state.shadowsOn;
    if (ctx.groundPlane) ctx.groundPlane.visible = state.shadowsOn;
  });
  document.getElementById('chk-postfx').addEventListener('change', (e) => {
    if (e.target.checked) {
      state.postFxOn = ensurePostProcessing();
      if (!state.postFxOn) e.target.checked = false;
    } else {
      state.postFxOn = false;
    }
  });
  document.getElementById('chk-clash-markers').addEventListener('change', (e) => {
    state.showClashMarkers = e.target.checked;
    ctx.groups.clash.visible = state.showClashMarkers && routingData.clashes.length > 0;
  });

  // Section Cut Sliders
  document.getElementById('sl-clip-x').addEventListener('input', (e) => { state.clipX = parseFloat(e.target.value); updateClipPlanes(); });
  document.getElementById('sl-clip-y').addEventListener('input', (e) => { state.clipY = parseFloat(e.target.value); updateClipPlanes(); });
  document.getElementById('sl-clip-z').addEventListener('input', (e) => { state.clipZ = parseFloat(e.target.value); updateClipPlanes(); });
  document.getElementById('btn-reset-clip').addEventListener('click', () => {
    state.clipX = 210; state.clipY = 510; state.clipZ = 220;
    document.getElementById('sl-clip-x').value = 210;
    document.getElementById('sl-clip-y').value = 510;
    document.getElementById('sl-clip-z').value = 220;
    updateClipPlanes();
  });

  // 3D Dim Filter
  document.querySelectorAll('.dim-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.dimFilter = btn.dataset.dim;
      state.show3DDims = true;
      dimsBtn.textContent = 'Hide Dims';
      dimsBtn.classList.add('is-active');
      document.querySelectorAll('.dim-btn').forEach((b) => {
        b.classList.toggle('is-active-amber', b.dataset.dim === state.dimFilter);
      });
      applyDimFilter();
    });
  });

  // Inspection Checkboxes
  document.getElementById('chk-hose-guides').addEventListener('change', (e) => { state.hoseGuides = e.target.checked; buildFluidLoomingHardware(); });
  document.getElementById('chk-springs').addEventListener('change', (e) => { state.showSprings = e.target.checked; buildPiping(); });
  document.getElementById('chk-wiring').addEventListener('change', (e) => { state.showWiring = e.target.checked; buildWiring(); });
  document.getElementById('chk-pulses').addEventListener('change', (e) => { state.showPulses = e.target.checked; buildPiping(); });
  document.getElementById('chk-pvc-xray').addEventListener('change', (e) => { state.pvcXray = e.target.checked; buildPvcStack(); });
  document.getElementById('chk-head-xray').addEventListener('change', (e) => { state.headXray = e.target.checked; buildPumpShelf(); });
  document.getElementById('chk-deck-xray').addEventListener('change', (e) => { state.deckXray = e.target.checked; buildPumpShelf(); buildPvcStack(); });
  document.getElementById('chk-ratchet-ghost').addEventListener('change', (e) => { state.ratchetGhost = e.target.checked; buildRatchetGhost(state.rail1Y - 12.0 + M.downpipeH); });
  document.getElementById('chk-wall-tool').addEventListener('change', (e) => { state.wallTool = e.target.checked; buildWallTool(); });

  // Camera Presets
  document.querySelectorAll('.cam-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyCameraPreset(btn.dataset.cam));
  });

  // Enclosure Mode
  document.querySelectorAll('.enc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.encMode = btn.dataset.enc;
      ctx.groups.enclosure.visible = state.encMode !== 'hidden';
      const isXray = state.encMode === 'xray';
      ctx.mats.eldonShell.transparent = isXray; ctx.mats.eldonShell.opacity = isXray ? 0.22 : 1.0; ctx.mats.eldonShell.depthWrite = !isXray;
      ctx.mats.eldonDoor.transparent = isXray; ctx.mats.eldonDoor.opacity = isXray ? 0.25 : 1.0; ctx.mats.eldonDoor.depthWrite = !isXray;
      ctx.mats.eldonShell.needsUpdate = ctx.mats.eldonDoor.needsUpdate = true;
      document.querySelectorAll('.enc-btn').forEach((b) => {
        b.classList.toggle('is-active-amber', b.dataset.enc === state.encMode);
      });
    });
  });

  // Sliders
  document.getElementById('sl-door').addEventListener('input', (e) => {
    state.doorDeg = parseFloat(e.target.value);
    document.getElementById('val-door').textContent = `${state.doorDeg}°`;
    if (ctx.groups.doorPivot) ctx.groups.doorPivot.rotation.y = -THREE.MathUtils.degToRad(state.doorDeg);
  });
  document.getElementById('sl-float').addEventListener('input', (e) => {
    state.floatCal = parseFloat(e.target.value);
    document.getElementById('val-float').textContent = `+${state.floatCal.toFixed(1)} mm`;
    const baseH = state.rail2Y - 28.0 + M.pvcH + 6.0;
    ctx.calGroups.forEach((g) => { g.position.y = baseH + state.floatCal; });
    ctx.knurledNuts.forEach((n) => { n.rotation.y = state.floatCal * Math.PI * 2; });
    solveHydraulics();
  });
  document.getElementById('sl-r1').addEventListener('input', (e) => { state.rail1Y = parseFloat(e.target.value); document.getElementById('val-r1').textContent = `${state.rail1Y} mm`; rebuildAll(); });
  document.getElementById('sl-r2').addEventListener('input', (e) => { state.rail2Y = parseFloat(e.target.value); document.getElementById('val-r2').textContent = `${state.rail2Y} mm`; rebuildAll(); });
  document.getElementById('sl-r3').addEventListener('input', (e) => { state.rail3Y = parseFloat(e.target.value); document.getElementById('val-r3').textContent = `${state.rail3Y} mm`; rebuildAll(); });

  window.addEventListener('keydown', (e) => {
    if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'SELECT')) return;
    if (e.code === 'KeyD' && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
      if (drawModal.classList.contains('hidden')) openDrawings(); else drawModal.classList.add('hidden');
      return;
    }
    if (e.code === 'KeyF' && !e.ctrlKey && !e.metaKey) {
      toggleFlowDrawer(); return;
    }
    if (e.code === 'Escape') { drawModal.classList.add('hidden'); return; }
    ctx.keysPressed.add(e.code);
  });
  window.addEventListener('keyup', (e) => ctx.keysPressed.delete(e.code));
  window.addEventListener('blur', () => ctx.keysPressed.clear());
}
