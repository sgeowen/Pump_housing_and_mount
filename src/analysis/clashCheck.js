import * as THREE from 'three';
import { state, routingData, ctx } from '../state/appState.js';
import { disposeGroup } from '../three/geometry.js';

export function runClashAnalysis() {
  disposeGroup(ctx.groups.clash);
  const samples = [];
  const curves = routingData.allCurvesForClash || [];

  for (let ci = 0; ci < curves.length; ci++) {
    const item = curves[ci];
    const len = item.curve.getLength();
    const steps = Math.max(8, Math.ceil(len / 5.5));
    for (let s = 1; s < steps; s++) { // skip exact shared endpoints
      const t = s / steps;
      const pt = item.curve.getPointAt(t);
      samples.push({ x: pt.x, y: pt.y, z: pt.z, ci, unitIdx: item.unitIdx, role: item.role, r: item.r, label: item.label });
    }
  }

  // Spatial hash grid (cell = 10 mm) for fast O(N) proximity checks
  const cellSize = 10.0;
  const grid = new Map();
  const keyOf = (ix, iy, iz) => `${ix},${iy},${iz}`;

  for (let i = 0; i < samples.length; i++) {
    const p = samples[i];
    const ix = Math.floor(p.x / cellSize), iy = Math.floor(p.y / cellSize), iz = Math.floor(p.z / cellSize);
    const k = keyOf(ix, iy, iz);
    if (!grid.has(k)) grid.set(k, []);
    grid.get(k).push(i);
  }

  let minClear = 99.0;
  const clashes = [];
  const seenPairs = new Set();

  for (let i = 0; i < samples.length; i++) {
    const a = samples[i];
    const ix = Math.floor(a.x / cellSize), iy = Math.floor(a.y / cellSize), iz = Math.floor(a.z / cellSize);
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dz = -1; dz <= 1; dz++) {
          const bucket = grid.get(keyOf(ix + dx, iy + dy, iz + dz));
          if (!bucket) continue;
          for (let bi = 0; bi < bucket.length; bi++) {
            const j = bucket[bi];
            if (j <= i) continue;
            const b = samples[j];
            if (a.ci === b.ci) continue;
            // Ignore direct arc-to-main handoff on the same unit & role
            if (a.unitIdx === b.unitIdx && a.role === b.role) continue;
            const d = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
            const clear = d - (a.r + b.r);
            if (clear < minClear) minClear = clear;
            if (clear < -0.35) {
              const pairKey = a.ci < b.ci ? `${a.ci}:${b.ci}` : `${b.ci}:${a.ci}`;
              if (!seenPairs.has(pairKey)) {
                seenPairs.add(pairKey);
                clashes.push({
                  pos: new THREE.Vector3((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2),
                  overlapMm: Math.abs(clear),
                  a: a.label, b: b.label
                });
              }
            }
          }
        }
      }
    }
  }

  routingData.clashes = clashes;
  routingData.minClearanceMm = isFinite(minClear) ? Math.max(0, minClear) : 0;

  // Render 3D clash markers if any exist
  if (clashes.length > 0) {
    const mGeo = new THREE.SphereGeometry(5.5, 14, 12);
    clashes.forEach((c) => {
      const sp = new THREE.Mesh(mGeo, ctx.mats.clashRed);
      sp.position.copy(c.pos);
      sp.renderOrder = 995;
      ctx.groups.clash.add(sp);
    });
  }
  ctx.groups.clash.visible = state.showClashMarkers && clashes.length > 0;

  // Update HUD clash indicators
  const pill = document.getElementById('btn-clash-pill');
  const dot = document.getElementById('clash-dot');
  const pillTxt = document.getElementById('clash-pill-text');
  const sumBox = document.getElementById('clash-summary-box');
  const sumTxt = document.getElementById('clash-summary-text');
  const hudMin = document.getElementById('hud-min-clear');

  hudMin.textContent = `Min Tube ${routingData.minClearanceMm.toFixed(1)} mm`;
  if (clashes.length === 0) {
    pill.className = 'bg-slate-900/92 hover:bg-slate-800 border border-emerald-500/55 text-emerald-300 rounded-full px-2.5 py-1.5 text-[10.5px] font-mono-tech font-bold shadow-xl backdrop-blur-md transition flex items-center gap-1.5';
    dot.className = 'w-2 h-2 rounded-full bg-emerald-400';
    pillTxt.textContent = '0 CLASHES';
    sumBox.className = 'mt-2 px-2 py-1.5 rounded-lg bg-emerald-950/50 border border-emerald-500/35 text-[9.5px] font-mono-tech text-emerald-200 flex items-center justify-between';
    sumTxt.textContent = `Clash Check: 0 clashes (min ${routingData.minClearanceMm.toFixed(1)} mm)`;
  } else {
    pill.className = 'bg-rose-950/95 hover:bg-rose-900 border border-rose-500/75 text-rose-200 rounded-full px-2.5 py-1.5 text-[10.5px] font-mono-tech font-bold shadow-xl backdrop-blur-md transition flex items-center gap-1.5';
    dot.className = 'w-2 h-2 rounded-full bg-rose-400 animate-ping';
    pillTxt.textContent = `${clashes.length} CLASH${clashes.length > 1 ? 'ES' : ''}`;
    sumBox.className = 'mt-2 px-2 py-1.5 rounded-lg bg-rose-950/60 border border-rose-500/50 text-[9.5px] font-mono-tech text-rose-200 flex items-center justify-between';
    sumTxt.textContent = `Warning: ${clashes.length} tube interference(s)`;
  }
}
