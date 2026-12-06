import * as THREE from 'three';
import { M, UNIT_COLORS, FLUIDS } from '../config/constants.js';
import { state, sim, routingData, ctx } from '../state/appState.js';

export function computeLoopHydraulics(lenMm, elevMm, elbows, joiners, hasSensor, idMm, qNomMlMin, fluid, fault) {
  if (fault === 'stall' || qNomMlMin <= 0.01) {
    return { qMlMin: 0, velMs: 0, dpKpa: 0, re: 0, dry: fault === 'dry' };
  }
  if (fault === 'dry') {
    return { qMlMin: 0, velMs: 0, dpKpa: 0.4, re: 0, dry: true };
  }

  const D = idMm / 1000.0;
  const L = Math.max(0.05, lenMm / 1000.0);
  const A = Math.PI * (D * D) / 4.0;
  const g = 9.81;

  // Fault restriction multiplier
  let extraK = 0;
  let effQ = qNomMlMin;
  if (fault === 'pinch') { extraK = 140; effQ *= 0.38; }
  if (fault === 'clog')  { extraK = 480; effQ *= 0.12; }

  // Kamoer NKP-DA-S10B peristaltic head derating iteration (2 passes)
  let qM3s = (effQ * 1e-6) / 60.0;
  let dpPa = 0, vel = 0, Re = 0;
  const kFittings = elbows * 1.6 + joiners * 0.6 + 1.8 + (hasSensor ? 2.2 : 0) + extraK;

  for (let iter = 0; iter < 2; iter++) {
    vel = qM3s / A;
    Re = (fluid.rho * vel * D) / fluid.mu;
    const f = Re < 1e-4 ? 0 : (Re < 2300 ? (64.0 / Re) : (0.3164 / Math.pow(Re, 0.25)));
    const dPfric = (f * (L / D) + kFittings) * 0.5 * fluid.rho * vel * vel;
    const dPstat = fluid.rho * g * (elevMm / 1000.0);
    dpPa = Math.max(0, dPfric + dPstat);
    // Gentle peristaltic slip at high backpressure (max rated ~150 kPa)
    const slip = Math.max(0.15, 1.0 - (dpPa / 240000.0));
    qM3s = ((effQ * slip) * 1e-6) / 60.0;
  }

  return {
    qMlMin: qM3s * 60.0 * 1e6,
    velMs: vel,
    dpKpa: dpPa / 1000.0,
    re: Re,
    dry: false
  };
}

export function solveHydraulics() {
  const fluid = FLUIDS[sim.fluidKey] || FLUIDS.water;
  const qMax = 85.0 * (sim.pwm / 100.0); // Kamoer NKP-DA-S10B rated 85 mL/min @ 24V
  const idMm = routingData.tubeID || 3.0;
  const wellAreaMm2 = Math.PI * Math.pow(M.pvcID / 2, 2); // 572.55 mm^2
  const tripH = 44.0 + state.floatCal; // 44..76 mm inside 105 mm hollow DN25 pipe

  let sumDp = 0, maxDp = 0, sumRe = 0, sumQ = 0, activeCount = 0;

  for (let u = 0; u < M.units; u++) {
    const su = sim.units[u];
    const rm = routingData.units[u];
    if (!rm) continue;
    su.tripHeightMm = tripH;

    const wantFill = (sim.mode === 'continuous') || (sim.mode === 'manual') || (sim.mode === 'auto' && su.phase === 'fill');
    const wantDrain = (sim.mode === 'continuous') || (sim.mode === 'auto' && su.phase === 'drain');

    const hIn = computeLoopHydraulics(rm.inLenMm + rm.extInLenMm, rm.inElevMm, rm.inElbows, rm.joiners, true, idMm, wantFill ? qMax : 0, fluid, su.fault);
    const hOut = computeLoopHydraulics(rm.outLenMm + rm.extOutLenMm, rm.outElevMm, rm.outElbows, rm.joiners, false, idMm, wantDrain ? qMax : 0, fluid, su.fault === 'dry' ? 'none' : su.fault);

    su.qInMlMin = hIn.qMlMin;
    su.qOutMlMin = hOut.qMlMin;
    su.dpInKpa = hIn.dpKpa;
    su.dpOutKpa = hOut.dpKpa;
    su.velInMs = hIn.velMs;
    su.velOutMs = hOut.velMs;
    su.reIn = hIn.re;
    su.flowDetected = !hIn.dry && hIn.qMlMin > 4.0;

    // Reference benchmark (full-flow Fill ΔP even if unit is currently in drain phase)
    const refIn = computeLoopHydraulics(rm.inLenMm + rm.extInLenMm, rm.inElevMm, rm.inElbows, rm.joiners, true, idMm, qMax, fluid, su.fault);
    sumDp += refIn.dpKpa;
    if (refIn.dpKpa > maxDp) maxDp = refIn.dpKpa;
    sumRe += refIn.re;
    sumQ += refIn.qMlMin;
    activeCount++;
  }

  const avgDp = activeCount ? (sumDp / activeCount) : 0;
  const avgRe = activeCount ? (sumRe / activeCount) : 0;
  const avgQ  = activeCount ? (sumQ / activeCount) : 0;
  const tripVolMl = (wellAreaMm2 * tripH) / 1000.0; // mm^3 -> mL
  const estFillSec = avgQ > 0.5 ? (tripVolMl / (avgQ / 60.0)) : 0;

  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setTxt('hud-dp', `${avgDp.toFixed(2)} kPa`);
  setTxt('hud-flow-q', `${avgQ.toFixed(0)} mL/min`);
  setTxt('sim-avg-dp', `${avgDp.toFixed(2)} kPa`);
  setTxt('sim-max-dp', `${maxDp.toFixed(2)} kPa`);
  setTxt('sim-re', `${avgRe.toFixed(0)} (${avgRe < 2300 ? 'Lam' : 'Turb'})`);
  setTxt('sim-fill-t', `${estFillSec.toFixed(1)} s`);
}

export function heatColorForNorm(t) {
  const c = new THREE.Color();
  const x = THREE.MathUtils.clamp(t, 0, 1);
  if (x < 0.35) c.lerpColors(new THREE.Color(0x0ea5e9), new THREE.Color(0x10b981), x / 0.35);
  else if (x < 0.70) c.lerpColors(new THREE.Color(0x10b981), new THREE.Color(0xf59e0b), (x - 0.35) / 0.35);
  else c.lerpColors(new THREE.Color(0xf59e0b), new THREE.Color(0xef4444), (x - 0.70) / 0.30);
  return c;
}

export function applyTubeHeatmap() {
  const legend = document.getElementById('heatmap-legend');
  const title = document.getElementById('heatmap-legend-title');
  const range = document.getElementById('heatmap-legend-range');

  if (state.heatMode === 'unit') {
    legend.classList.add('hidden');
    for (const tr of ctx.flowTracks) {
      if (tr.dimmed || !tr.mesh || !tr.mesh.material || tr.mesh.material === ctx.mats.dimmedTube) continue;
      tr.mesh.material.color.setHex(tr.baseColor);
    }
    return;
  }

  legend.classList.remove('hidden');
  const isP = state.heatMode === 'pressure';
  const maxVal = isP ? 14.0 : 0.35;
  title.textContent = isP ? 'Hydraulic Pressure Drop (ΔP)' : 'Fluid Velocity (v)';
  range.textContent = isP ? `0.0 → ${maxVal.toFixed(1)} kPa` : `0.00 → ${maxVal.toFixed(2)} m/s`;

  for (const tr of ctx.flowTracks) {
    if (tr.dimmed || !tr.mesh || !tr.mesh.material || tr.mesh.material === ctx.mats.dimmedTube) continue;
    const su = sim.units[tr.unitIdx];
    if (!su) continue;
    const isIn = tr.role === 'IN' || tr.role === 'EXT_IN';
    const val = isP ? (isIn ? su.dpInKpa : su.dpOutKpa) : (isIn ? su.velInMs : su.velOutMs);
    tr.mesh.material.color.copy(heatColorForNorm(val / maxVal));
  }
}

let simUiAccum = 0;
export function stepFlowSim(dt) {
  if (!sim.running) return;
  const simDt = dt * sim.speed;
  const wellAreaMm2 = Math.PI * Math.pow(M.pvcID / 2, 2);

  for (let u = 0; u < M.units; u++) {
    const su = sim.units[u];
    const netMlSec = (su.qInMlMin - su.qOutMlMin) / 60.0;
    const dhMm = (netMlSec * 1000.0 * simDt) / wellAreaMm2;

    if (sim.mode === 'continuous') {
      const target = su.tripHeightMm * 0.72;
      su.levelMm += (target - su.levelMm) * Math.min(1, simDt * 0.8);
    } else {
      su.levelMm = THREE.MathUtils.clamp(su.levelMm + dhMm, 2.0, 92.0);
    }

    // M10 Float Switch Hysteresis Trip Logic
    if (su.levelMm >= su.tripHeightMm) su.floatTripped = true;
    else if (su.levelMm < su.tripHeightMm - 6.0) su.floatTripped = false;

    // Auto Cycle State Machine: Fill -> Trip -> 2.5s Hold -> Drain -> Repeat
    if (sim.mode === 'auto') {
      if (su.phase === 'fill' && su.floatTripped) {
        su.phase = 'hold';
        su.holdTimer = 2.5;
      } else if (su.phase === 'hold') {
        su.holdTimer -= simDt;
        if (su.holdTimer <= 0) su.phase = 'drain';
      } else if (su.phase === 'drain' && su.levelMm <= 5.0) {
        su.phase = 'fill';
      }
    }

    // Update 3D Water Column + Meniscus inside hollow DN25 well
    const wm = ctx.wellWaterMeshes[u];
    if (wm) {
      const h = Math.max(0.8, su.levelMm);
      wm.waterCol.scale.y = h;
      wm.meniscus.position.y = wm.baseY + h;
    }

    // Update Buoyant M10 Float Body (physically lifts with water!)
    const fb = ctx.floatBodies[u];
    if (fb) {
      const submerge = THREE.MathUtils.clamp((su.levelMm - (su.tripHeightMm - 16.0)) / 16.0, 0, 1);
      fb.mesh.position.y = fb.baseLocalY + submerge * fb.tripLiftMm;
      fb.mat.emissive.setHex(su.floatTripped ? 0x10b981 : 0x000000);
      fb.mat.emissiveIntensity = su.floatTripped ? 0.45 : 0;
    }

    // Update EPT SZ Flow Sensor Status LED
    const led = ctx.flowSensorLeds[u];
    if (led) {
      if (su.fault === 'dry') { led.mat.color.setHex(0xf43f5e); led.mat.emissive.setHex(0xf43f5e); }
      else if (su.flowDetected) { led.mat.color.setHex(0x10b981); led.mat.emissive.setHex(0x10b981); }
      else { led.mat.color.setHex(0xf59e0b); led.mat.emissive.setHex(0xf59e0b); }
    }
  }

  solveHydraulics();
  if (state.heatMode !== 'unit') applyTubeHeatmap();

  simUiAccum += dt;
  if (simUiAccum >= 0.25) {
    simUiAccum = 0;
    if (!document.getElementById('flow-drawer').classList.contains('hidden')) {
      updateFlowDrawerLive();
    }
  }
}

export function buildFlowDrawerTable() {
  const host = document.getElementById('sim-unit-table');
  if (!host) return;
  host.innerHTML = '';
  for (let u = 0; u < M.units; u++) {
    const colHex = '#' + UNIT_COLORS[u].toString(16).padStart(6, '0');
    const row = document.createElement('div');
    row.className = 'p-2 rounded-xl bg-slate-950/75 border border-slate-800 space-y-1.5';
    row.innerHTML = `
      <div class="flex items-center justify-between gap-1.5 text-[10px]">
        <div class="flex items-center gap-1.5">
          <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${colHex}"></span>
          <span class="font-bold text-slate-100">U${u + 1}</span>
          <span id="sim-u-phase-${u}" class="px-1.5 py-0.2 rounded text-[8.5px] bg-sky-500/20 text-sky-300 border border-sky-500/35 uppercase">FILL</span>
          <span id="sim-u-float-${u}" class="px-1.5 py-0.2 rounded text-[8.5px] bg-slate-800 text-slate-400">M10 OPEN</span>
          <span id="sim-u-ept-${u}" class="px-1.5 py-0.2 rounded text-[8.5px] bg-emerald-500/15 text-emerald-300">EPT FLOW</span>
        </div>
        <select data-fault-u="${u}" class="fault-sel bg-slate-900 border border-slate-700 rounded px-1.5 py-0.5 text-[9px] text-slate-200 outline-none">
          <option value="none">Normal</option>
          <option value="pinch">Pinched Tube</option>
          <option value="clog">Clogged Barb</option>
          <option value="dry">Dry Run / Air</option>
          <option value="stall">Pump Stall</option>
        </select>
      </div>
      <div class="flex items-center gap-2">
        <div class="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
          <div id="sim-u-bar-${u}" class="h-full bg-gradient-to-r from-sky-500 to-cyan-300 transition-all duration-150" style="width: 30%;"></div>
        </div>
        <span id="sim-u-metrics-${u}" class="text-[9px] text-slate-300 shrink-0 w-[165px] text-right">-- mm | -- mL/m | -- kPa</span>
      </div>
    `;
    host.appendChild(row);
  }

  host.querySelectorAll('.fault-sel').forEach((sel) => {
    const u = parseInt(sel.dataset.faultU, 10);
    sel.value = sim.units[u].fault;
    sel.addEventListener('change', (e) => {
      sim.units[u].fault = e.target.value;
      solveHydraulics();
      applyTubeHeatmap();
      updateFlowDrawerLive();
    });
  });
  updateFlowDrawerLive();
}

export function updateFlowDrawerLive() {
  for (let u = 0; u < M.units; u++) {
    const su = sim.units[u];
    const bar = document.getElementById(`sim-u-bar-${u}`);
    const met = document.getElementById(`sim-u-metrics-${u}`);
    const ph = document.getElementById(`sim-u-phase-${u}`);
    const fl = document.getElementById(`sim-u-float-${u}`);
    const ep = document.getElementById(`sim-u-ept-${u}`);
    if (!bar) return;

    const pct = Math.min(100, Math.round((su.levelMm / 92.0) * 100));
    bar.style.width = `${pct}%`;
    const qDisp = su.qInMlMin > 0.5 ? su.qInMlMin : su.qOutMlMin;
    const dpDisp = su.qInMlMin > 0.5 ? su.dpInKpa : su.dpOutKpa;
    met.textContent = `${su.levelMm.toFixed(0)}mm | ${qDisp.toFixed(0)}mL/m | ${dpDisp.toFixed(1)}kPa`;

    ph.textContent = sim.mode === 'continuous' ? 'RECIRC' : (sim.mode === 'manual' ? 'FILL' : su.phase.toUpperCase());
    fl.textContent = su.floatTripped ? 'M10 TRIP' : 'M10 OPEN';
    fl.className = su.floatTripped
      ? 'px-1.5 py-0.2 rounded text-[8.5px] bg-emerald-500/25 text-emerald-200 border border-emerald-400/50 font-bold'
      : 'px-1.5 py-0.2 rounded text-[8.5px] bg-slate-800 text-slate-400';

    if (su.fault === 'dry') {
      ep.textContent = 'EPT DRY!';
      ep.className = 'px-1.5 py-0.2 rounded text-[8.5px] bg-rose-500/25 text-rose-200 border border-rose-400/60 font-bold';
    } else if (su.flowDetected) {
      ep.textContent = 'EPT FLOW';
      ep.className = 'px-1.5 py-0.2 rounded text-[8.5px] bg-emerald-500/15 text-emerald-300';
    } else {
      ep.textContent = 'EPT IDLE';
      ep.className = 'px-1.5 py-0.2 rounded text-[8.5px] bg-amber-500/15 text-amber-300';
    }
  }
}
