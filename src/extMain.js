import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

import { EXT_M, applyMountOffsets } from './ext/extConstants.js';
import { extState, extCamLerp, extCtx } from './ext/extState.js';
import { buildBrickWallAndVerticals, getBrickTexture, getBrickBumpTexture } from './ext/extStrut.js';
import { buildFullWallEnvironment } from './ext/extFullWall.js';
import { buildCabinetsAndUmbilical } from './ext/extCabinets.js';
import { buildPvcColumn, getPvcColumnCenterX } from './ext/extPvcColumn.js';
import { buildContainersAndShelf } from './ext/extContainers.js';
import { buildExternalTubing } from './ext/extTubing.js';
import { disposeGroup } from './three/geometry.js';
import { createBrushedMetalTexture, createZincSpangleTexture } from './three/textures.js';

function createExtMaterials() {
  const brushedTex = createBrushedMetalTexture();
  const zincMap = createZincSpangleTexture();
  const mats = {
    stainless: new THREE.MeshStandardMaterial({ color: 0xe2e8f0, bumpMap: brushedTex, bumpScale: 0.06, metalness: 0.92, roughness: 0.20 }),
    galvPlate: new THREE.MeshStandardMaterial({ map: zincMap, roughnessMap: zincMap, color: 0xe2e8f0, metalness: 0.82, roughness: 0.32 }),
    darkSteel: new THREE.MeshStandardMaterial({ color: 0x334155, bumpMap: brushedTex, bumpScale: 0.08, metalness: 0.78, roughness: 0.36 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.96, roughness: 0.10 }),
    ldpeBlack: new THREE.MeshStandardMaterial({ color: 0x14171d, roughness: 0.56, metalness: 0.06 }),
    pvcPipeWhite: new THREE.MeshPhysicalMaterial({ color: 0xe8edf3, roughness: 0.30, metalness: 0.02, clearcoat: 0.28, side: THREE.DoubleSide }),
    pvcPressure: new THREE.MeshPhysicalMaterial({ color: 0x64748b, roughness: 0.36, metalness: 0.06, clearcoat: 0.18, side: THREE.DoubleSide }),
    whiteBarb: new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, roughness: 0.28, metalness: 0.04, clearcoat: 0.30 })
  };
  Object.values(mats).forEach((m) => {
    m.userData = { shared: true };
  });
  return mats;
}

/**
 * Renders a dynamically sized high-DPI canvas pill sprite so text never clips or stretches.
 */
function makeLabelSprite(text, color = '#38bdf8', worldH = 74, { fontPx = 42, align = 'center', padX = 32 } = {}) {
  const c = document.createElement('canvas');
  const g = c.getContext('2d');
  const font = `700 ${fontPx}px "JetBrains Mono", ui-monospace, monospace`;
  g.font = font;
  const textW = Math.ceil(g.measureText(text).width);
  const cH = Math.round(fontPx * 2.05);
  const cW = Math.max(120, textW + padX * 2);
  c.width = cW;
  c.height = cH;

  g.fillStyle = 'rgba(10, 17, 30, 0.94)';
  g.strokeStyle = color;
  g.lineWidth = Math.max(4, Math.round(fontPx * 0.11));
  const inset = Math.ceil(g.lineWidth / 2) + 1;
  g.beginPath();
  g.roundRect(inset, inset, cW - inset * 2, cH - inset * 2, Math.round(cH * 0.24));
  g.fill();
  g.stroke();

  const dotR = Math.round(fontPx * 0.16);
  if (align === 'right' || align === 'left') {
    g.fillStyle = color;
    g.beginPath();
    g.arc(align === 'right' ? cW - inset - 15 : inset + 15, cH / 2, dotR, 0, Math.PI * 2);
    g.fill();
  }

  g.fillStyle = '#f8fafc';
  g.font = font;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const shiftX = align === 'right' ? -6 : (align === 'left' ? 6 : 0);
  g.fillText(text, cW / 2 + shiftX, cH / 2 + 1);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.minFilter = THREE.LinearFilter;
  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    depthTest: false,
    depthWrite: false
  });
  mat.userData = { disposeMap: true };
  const sp = new THREE.Sprite(mat);
  const worldW = worldH * (cW / cH);
  sp.scale.set(worldW, worldH, 1);
  if (align === 'right') sp.center.set(1, 0.5);
  else if (align === 'left') sp.center.set(0, 0.5);
  else sp.center.set(0.5, 0.5);
  sp.renderOrder = 20;
  return sp;
}

function addComponentCallout(grp, anchor, edgeX, labelY, labelZ, text, color, align, { worldH = 72, kneeOffset = 90 } = {}) {
  if (!anchor) return;
  const baseCol = new THREE.Color(color);
  // Darken very bright pastel leader lines slightly so they stay high-contrast across the cream water tank
  const hsl = { h: 0, s: 0, l: 0 };
  baseCol.getHSL(hsl);
  const lineCol = new THREE.Color().setHSL(hsl.h, Math.min(1, hsl.s * 1.1), Math.min(hsl.l, 0.42));

  const pinHalo = new THREE.Mesh(
    new THREE.SphereGeometry(14, 10, 10),
    new THREE.MeshBasicMaterial({ color: 0x0a111e, depthTest: false, depthWrite: false })
  );
  pinHalo.position.copy(anchor);
  pinHalo.renderOrder = 18;
  grp.add(pinHalo);

  const pin = new THREE.Mesh(
    new THREE.SphereGeometry(9.5, 10, 10),
    new THREE.MeshBasicMaterial({ color: baseCol.getHex(), depthTest: false, depthWrite: false })
  );
  pin.position.copy(anchor);
  pin.renderOrder = 19;
  grp.add(pin);

  const kneeX = align === 'right' ? edgeX + kneeOffset : edgeX - kneeOffset;
  const pts = [
    anchor.clone(),
    new THREE.Vector3(kneeX, labelY, labelZ),
    new THREE.Vector3(edgeX, labelY, labelZ)
  ];
  const line = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(pts),
    new THREE.LineBasicMaterial({ color: lineCol.getHex(), transparent: true, opacity: 0.94, depthTest: false, depthWrite: false })
  );
  line.renderOrder = 17;
  grp.add(line);

  const sp = makeLabelSprite(text, color, worldH, { align, fontPx: 40, padX: 30 });
  sp.position.set(edgeX, labelY, labelZ);
  grp.add(sp);
}

/**
 * Distributes callout label Y positions from top to bottom without overlap while preserving order.
 */
function layoutColumnYs(items, yTop, yBot, minPitch) {
  const n = items.length;
  if (n === 0) return [];
  const span = Math.max(minPitch * (n - 1), yTop - yBot);
  const top = Math.max(yTop, yBot + span);
  const step = n > 1 ? span / (n - 1) : 0;
  return items.map((_, i) => Math.round(top - i * step));
}

function buildComponentLabels(rootGrp, strutInfo, cabInfo, pvcInfo, contInfo, tubeInfo, wallCallouts = []) {
  const overviewGrp = new THREE.Group();
  const localGrp = new THREE.Group();
  const detailGrp = new THREE.Group();
  rootGrp.add(overviewGrp, localGrp, detailGrp);
  extCtx.labelGroups = { overview: overviewGrp, local: localGrp, detail: detailGrp };

  const labelZ = Math.max(pvcInfo.colZ + 80, 260);
  const tailClr = Math.round(pvcInfo.tailBotY);

  // LEFT FAN-OUT COLUMN (sorted top -> bottom strictly matching pier elevations)
  const leftItems = [
    { a: tubeInfo.anchors.mainsAirGap, t: 'AS/NZS 3500.1 Air-Gap Tundish (≥60 mm >2.15m Tank)', c: '#38bdf8' },
    { a: tubeInfo.anchors.mainsGravity25, t: '25 mm Gravity Mains Rinse/Fill → Column', c: '#3b82f6' },
    { a: pvcInfo.anchors.ventCap, t: 'Screened Breather Vent Cap', c: '#34d399' },
    { a: pvcInfo.anchors.topCap, t: 'Top DWV Socket Cap (99 mm Air Gap)', c: '#34d399' },
    pvcInfo.anchors.upperClamp ? { a: pvcInfo.anchors.upperClamp, t: '3rd Upper Brick Wall Clamp (SS)', c: '#e2e8f0' } : null,
    { a: pvcInfo.anchors.sensHigh, t: 'Capacitive Sensor — HIGH (200 mm Foam Gap)', c: '#f97316' },
    { a: pvcInfo.anchors.columnBody, t: `PVC DWV Column Ø${extState.pvcColOD}×${extState.pvcColH} (${pvcInfo.currentVolL.toFixed(1)}/${pvcInfo.maxVolL.toFixed(1)} L)`, c: '#38bdf8' },
    { a: tubeInfo.anchors.airCheckValve, t: '4 mm Air Mixing Line + Check Valve', c: '#38bdf8' },
    { a: pvcInfo.anchors.timberClamp, t: `Rail Saddle Clamps (×${pvcInfo.clampHeights.length}, +${EXT_M.pvcStandoffMm} mm Standoff)`, c: '#e2e8f0' },
    { a: pvcInfo.anchors.sensMid, t: 'Capacitive Sensor — MID (Bare PVC Cutout)', c: '#06b6d4' },
    extState.showTubes ? { a: tubeInfo.anchors.outputBundle, t: '10× Dosing Tubes (Acid-Safe pH) + UV Sleeve', c: '#a78bfa' } : null,
    { a: pvcInfo.anchors.uvSleeve, t: 'UV / Algae Shield Sleeve + Sight Slit', c: '#94a3b8' },
    { a: tubeInfo.anchors.elvCables, t: 'ELV Sensor & Valve Cables (Rear Cavity)', c: '#f59e0b' },
    { a: pvcInfo.anchors.sensLow, t: 'Capacitive Sensor — LOW (Bare PVC Cutout)', c: '#10b981' },
    { a: pvcInfo.anchors.airLance, t: '20 mm PVC Air Sparger Lance + Diffuser', c: '#38bdf8' },
    { a: cabInfo.anchors.drainPlug, t: 'IP67 Breather-Drain Plugs (×2)', c: '#facc15' },
    { a: pvcInfo.anchors.thrustBracket, t: 'Axial Thrust-Support Bracket (SS 316)', c: '#e2e8f0' },
    { a: pvcInfo.anchors.reducers, t: `Stepped Reducers (${pvcInfo.stepLabel} mm, ×${pvcInfo.stepCount})`, c: '#34d399' },
    { a: pvcInfo.anchors.ballValve, t: '25 mm NC Ball Valve + 25×15 Reducer', c: '#34d399' },
    { a: pvcInfo.anchors.overflow, t: '25 mm Air-Gapped Overflow Pipe', c: '#cbd5e1' },
    { a: tubeInfo.anchors.pvcOutletLine, t: `15 mm Gravity Poly → 1,000 L Hydro (Y=${tailClr})`, c: '#10b981' },
    { a: tubeInfo.anchors.dryRunSensor, t: '4 mm Tank Line + Capacitive Dry-Run Sensor', c: '#06b6d4' },
    { a: tubeInfo.anchors.tankTee, t: '25 mm Supply Tee (Pre-Valve Branch)', c: '#38bdf8' },
    { a: tubeInfo.anchors.tankValve, t: '25 mm IP67 NC Tank Valve → 800 L Tactical', c: '#38bdf8' },
    { a: tubeInfo.anchors.conduit, t: 'Ø90 Slab Conduit (15 mm Hydro + 25 mm 800 L)', c: '#10b981' }
  ].filter(Boolean);

  const leftEdgeX = Math.min(-780, pvcInfo.colX - 290);
  const leftYs = layoutColumnYs(leftItems, Math.max(3480, pvcInfo.colTopY + 320), 90, 124);
  leftItems.forEach((item, i) => {
    addComponentCallout(localGrp, item.a, leftEdgeX, leftYs[i], labelZ, item.t, item.c, 'right', {
      worldH: 74,
      kneeOffset: 90
    });
  });

  // ABOVE-TANK FIXTURE CALLOUTS (placed cleanly ABOVE Y=2600 so physical GPO, brass tee, iso, dual check, PRV & upstream NC valve stay visible)
  addComponentCallout(localGrp, tubeInfo.anchors.gpo, 1460, 2960, labelZ, 'Above-Tank Weatherproof GPO', '#fb923c', 'left', {
    worldH: 70,
    kneeOffset: 75
  });
  addComponentCallout(localGrp, tubeInfo.anchors.mainsAssembly, 1460, 2820, labelZ, 'Mains Iso + Dual Check + PRV + Upstream NC Valve', '#f59e0b', 'left', {
    worldH: 70,
    kneeOffset: 95
  });

  // RIGHT FAN-OUT COLUMN (capped below Y=2310 to keep the above-tank GPO & mains assembly unobstructed)
  const rightItems = [
    { a: new THREE.Vector3(strutInfo.halfPitch, strutInfo.strutTopY - 45, strutInfo.strutCenterZ + 18), t: '2× SS 316 Strut Verticals (41×41×1350 mm = 2.70 m)', c: '#38bdf8' },
    { a: cabInfo.anchors.hood, t: 'Sloped SS Rain / Sun Hood (432×276 mm)', c: '#e2e8f0' },
    { a: cabInfo.anchors.timberRail, t: '4× H3/H4 Treated Pine Rails (1040×70×45)', c: '#d97706' },
    { a: cabInfo.anchors.eldonLug, t: '8× ELDON Rear Lugs + EPDM IP66 Washers', c: '#facc15' },
    { a: cabInfo.anchors.elecCab, t: 'Dry Electricals Cab (ELDON 500×400×210)', c: '#facc15' },
    { a: tubeInfo.anchors.extLeads, t: '2× 240 V Extension Leads (41 mm Cavity)', c: '#f97316' },
    extState.showUmbilical ? { a: cabInfo.anchors.umbilical, t: 'IP68 Liquid-Tight Umbilical Conduit (Ø25)', c: '#facc15' } : null,
    { a: new THREE.Vector3(strutInfo.halfPitch, strutInfo.anchorYs[3] || strutInfo.anchorYs[2], strutInfo.strutCenterZ + 10), t: '12× M10 SS Masonry Anchors (Mid-Brick)', c: '#e2e8f0' },
    { a: cabInfo.anchors.wetCab, t: 'Wet Pump Enclosure (ELDON 500×400×210)', c: '#facc15' },
    { a: tubeInfo.anchors.tapoPlate, t: 'Strut-Mounted Tapo Adapter Plate (SS 316)', c: '#e2e8f0' },
    { a: tubeInfo.anchors.tapoBox, t: 'IP55 Weatherproof Box + Tapo P110 (HA AC)', c: '#fb923c' },
    { a: cabInfo.anchors.glandPlate, t: 'Wet Bottom Gland Bulkhead (294×86 mm)', c: '#94a3b8' },
    extState.showTubes ? { a: tubeInfo.anchors.inputTubes, t: '10× Chemical Suction Tubes (Acid-Safe U9/U10)', c: '#a78bfa' } : null,
    extState.showFloorCab ? { a: contInfo.anchors.worktopCollar, t: 'Weatherproof SS Worktop Collar + EPDM Seal', c: '#38bdf8' } : null,
    extState.showFloorCab ? { a: contInfo.anchors.cabinet, t: 'IKEA GRILLSKÄR Cabinet (860×610×920 mm)', c: '#f8fafc' } : null,
    extState.showFloorCab ? { a: contInfo.anchors.louvreVent, t: 'Passive Side Louvre Vent Grilles (×2)', c: '#94a3b8' } : null,
    extState.showFloorCab ? { a: contInfo.anchors.drums5L, t: '5× 5 L HDPE Drums (C6–C10, Top Shelf)', c: '#10b981' } : null,
    extState.showFloorCab ? { a: contInfo.anchors.topBund, t: 'Top HDPE Bund Tray (28 L, Offset Weir)', c: '#eab308' } : null,
    extState.showFloorCab ? { a: contInfo.anchors.midShelf, t: 'Mid Shelf + Rear EPDM Tube Pass-Through', c: '#94a3b8' } : null,
    { a: tubeInfo.anchors.tankBulkhead, t: '25 mm Tank Bulkhead Flange (10,000 L Tank)', c: '#38bdf8' },
    { a: tubeInfo.anchors.tankIsoValve, t: '25 mm Manual Iso Valve + Barrel Union', c: '#ef4444' },
    { a: tubeInfo.anchors.tankYStrainer, t: '25 mm Inline Mesh Y-Strainer', c: '#38bdf8' },
    { a: tubeInfo.anchors.tankLine25, t: '25 mm Rainwater Line (→ 800 L Tactical Tank)', c: '#0284c7' },
    extState.showFloorCab ? { a: contInfo.anchors.buckets20L, t: '5× 20 L HDPE Buckets (Side-Shoulder 90° QD)', c: '#06b6d4' } : null,
    extState.showFloorCab ? { a: contInfo.anchors.botBund, t: 'Bottom HDPE Bund Tray (28 L, 32° Weir)', c: '#eab308' } : null,
    extState.showFloorCab ? { a: contInfo.anchors.supportFeet, t: '2× SS Under-Shelf Load Bearers (50 kg Mod)', c: '#e2e8f0' } : null
  ].filter(Boolean);

  const rightEdgeX = Math.max(820, EXT_M.chemCabX + EXT_M.chemCabW / 2 + 280);
  const rightYs = layoutColumnYs(rightItems, 2320, 60, 86);
  rightItems.forEach((item, i) => {
    addComponentCallout(localGrp, item.a, rightEdgeX, rightYs[i], labelZ, item.t, item.c, 'left', {
      worldH: 64,
      kneeOffset: 88
    });
  });

  // DETAIL TIER: Individual vessel chips visible when zoomed close to GRILLSKÄR
  if (extState.showFloorCab && contInfo.vesselTags) {
    contInfo.vesselTags.forEach((vt) => {
      const chip = makeLabelSprite(vt.tag, vt.color, 44, { fontPx: 34, padX: 20 });
      chip.position.copy(vt.pos);
      detailGrp.add(chip);
    });
  }

  // OVERVIEW TIER: Full 20.66 m exterior wall landmarks when zoomed out
  if (extState.showFullWall && wallCallouts.length > 0) {
    wallCallouts.forEach((c) => {
      const dx = c.offsetX ?? 0;
      const dy = c.offsetY ?? 620;
      const topPos = c.pos.clone().add(new THREE.Vector3(dx, dy, 120));
      const colorInt = new THREE.Color(c.color).getHex();

      const stem = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([c.pos, topPos]),
        new THREE.LineBasicMaterial({ color: colorInt, transparent: true, opacity: 0.9 })
      );
      overviewGrp.add(stem);

      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(48, 10, 10),
        new THREE.MeshBasicMaterial({ color: colorInt })
      );
      dot.position.copy(c.pos);
      overviewGrp.add(dot);

      const sp = makeLabelSprite(c.label, c.color, 265, { fontPx: 44, padX: 30 });
      sp.position.copy(topPos);
      overviewGrp.add(sp);
    });
  }

  syncLabelTierVisibility();
}

function syncLabelTierVisibility() {
  const { overview, local, detail } = extCtx.labelGroups;
  if (!overview || !local || !detail) return;
  if (!extState.showDims) {
    overview.visible = false;
    local.visible = false;
    detail.visible = false;
    return;
  }
  const dist = (extCtx.camera && extCtx.controls)
    ? extCtx.camera.position.distanceTo(extCtx.controls.target)
    : 5600;
  const isOverview = extState.showFullWall && dist >= 9800;
  const isTightCloseup = dist < 2100;
  overview.visible = isOverview;
  local.visible = !isOverview && !isTightCloseup;
  detail.visible = !isOverview && dist < 3100;
}

let extNeedsRender = true;
function extRequestRender(updateShadow = false) {
  extNeedsRender = true;
  if (updateShadow && extCtx.renderer) {
    extCtx.renderer.shadowMap.needsUpdate = true;
  }
}

function applyEnvironmentLighting() {
  if (!extCtx.scene) return;
  const daylight = extState.showFullWall && extState.daylightSky;
  if (daylight) {
    extCtx.scene.background = new THREE.Color(0xc6dff0);
    extCtx.scene.fog = new THREE.Fog(0xc6dff0, 32000, 78000);
    if (extCtx.hemiLight) {
      extCtx.hemiLight.color.setHex(0xe0f2fe);
      extCtx.hemiLight.groundColor.setHex(0x64748b);
      extCtx.hemiLight.intensity = 0.95;
    }
    if (extCtx.keyLight) extCtx.keyLight.intensity = 1.55;
  } else {
    extCtx.scene.background = new THREE.Color(0x080c14);
    extCtx.scene.fog = null;
    if (extCtx.hemiLight) {
      extCtx.hemiLight.color.setHex(0xdbeafe);
      extCtx.hemiLight.groundColor.setHex(0x1e293b);
      extCtx.hemiLight.intensity = 0.72;
    }
    if (extCtx.keyLight) extCtx.keyLight.intensity = 1.45;
  }
  extRequestRender(false);
}

function tagPickTarget(obj, targetName, filterFn = null) {
  obj.traverse((child) => {
    if (child.isMesh && (!filterFn || filterFn(child))) {
      child.userData.pickTarget = targetName;
    }
  });
}

let updateSelectionUI = () => {};

function rebuildExternalScene() {
  applyMountOffsets(extState);
  Object.values(extCtx.groups).forEach((g) => disposeGroup(g));

  const strutInfo = buildBrickWallAndVerticals(extCtx.groups.wall, extCtx.mats);
  tagPickTarget(extCtx.groups.wall, 'mount', (m) => m.position.z > EXT_M.wallFaceZ + 1);

  const wallInfo = buildFullWallEnvironment(
    extCtx.groups.wall,
    extCtx.mats,
    getBrickTexture(),
    getBrickBumpTexture()
  );
  const cabInfo = buildCabinetsAndUmbilical(extCtx.groups.cabinets, extCtx.mats);
  tagPickTarget(extCtx.groups.cabinets, 'mount');

  const pvcInfo = buildPvcColumn(extCtx.groups.pvc, extCtx.mats);
  tagPickTarget(extCtx.groups.pvc, 'pvc');

  const contInfo = buildContainersAndShelf(extCtx.groups.containers, extCtx.mats);
  tagPickTarget(extCtx.groups.containers, 'cabinet');

  const tubeInfo = buildExternalTubing(extCtx.groups.tubing, contInfo, pvcInfo, extCtx.mats);

  extCtx.groups.containers.visible = extState.showFloorCab;
  if (extCtx.studioFloor) extCtx.studioFloor.visible = !extState.showFullWall;
  applyEnvironmentLighting();

  buildComponentLabels(extCtx.groups.dims, strutInfo, cabInfo, pvcInfo, contInfo, tubeInfo, wallInfo.callouts);
  updateSelectionUI();
  extRequestRender(true);

  const totalStrutMm = strutInfo.totalChannelMm;
  const totalTubeM = ((tubeInfo.inputLenMm + tubeInfo.outputLenMm) / 1000).toFixed(1);

  const hudStrut = document.getElementById('hud-strut-len');
  if (hudStrut) hudStrut.textContent = `${(totalStrutMm / 1000).toFixed(2)} / 2.70 m`;
  const hudTube = document.getElementById('hud-tube-len');
  if (hudTube) hudTube.textContent = `${totalTubeM} m`;
  const hudPvc = document.getElementById('hud-pvc-spec');
  if (hudPvc) hudPvc.textContent = `${pvcInfo.currentVolL.toFixed(1)} / ${pvcInfo.maxVolL.toFixed(1)} L`;
  const hudPvcDim = document.getElementById('hud-pvc-dim');
  if (hudPvcDim) hudPvcDim.textContent = `Ø${extState.pvcColOD}→15 × ${extState.pvcColH}`;
  const valPvcFill = document.getElementById('val-pvc-fill');
  if (valPvcFill) {
    valPvcFill.textContent = `${pvcInfo.currentVolL.toFixed(1)} / ${pvcInfo.maxVolL.toFixed(1)} L (${Math.round(extState.pvcFill * 100)}%)`;
  }

  extState.bomItems = [
    { item: '41×41 mm SS 316 Slotted Channel (P1000T, Purchased)', qty: `${(totalStrutMm / 1000).toFixed(2)} m`, note: '2× 1,350 mm verticals = 2.70 m exact @ ±320 mm (Y=1,030..2,380 mm; 219.5 mm off window jamb)' },
    { item: 'H3/H4 CCA-Free Treated Structural Pine Rails', qty: '4 pcs', note: '1040×70×45 mm w/ sealed cut ends; copper-safe with SS 316 fasteners' },
    { item: 'M10 SS 316 Mechanical Masonry Anchor Screws', qty: `${strutInfo.anchorCount + 6} pcs`, note: `6×/vertical aligned to mid-brick courses (${strutInfo.anchorYs.join(', ')} mm, ≥55 mm off rail nuts) + thrust/valve/air-gap brackets` },
    { item: 'SS 316 Rail-to-Strut Bolts, Channel Nuts & Washers', qty: '8 sets', note: 'M10×70 SS 316 hex bolts + P1000T spring channel nuts + Ø32 mm mudguard washers' },
    { item: 'SS 316 ELDON Through-Bolts & EPDM Sealing Washers', qty: '8 sets', note: 'M8×65 SS 316 through-bolts w/ penny washers & EPDM gaskets (preserves IP66)' },
    { item: 'SS 316 Clamp Screws & Strut Tapo Bracket Bolts', qty: '6 + 2 sets', note: 'M8 coach screws for PVC rail saddles + 2× M10 channel-nut bolts for Tapo plate' },
    { item: 'Sloped SS / Powder-Coated Rain & Sun Hood', qty: '1 pc', note: '432×276 mm (9° pitch, drip lip) above Dry Electricals; clears dosing tube bundle' },
    { item: 'ELDON MAS0504021R1021 Yellow Enclosures (Purchased)', qty: '2 pcs', note: `Dry Electricals (Y=${Math.round(cabInfo.elecY)} mm) + Wet (Y=${Math.round(cabInfo.wetY)} mm), IP67 breather-drain plugs` },
    { item: 'IP68 UV Liquid-Tight Corrugated Conduit Umbilical', qty: `${(cabInfo.umbilicalLenMm / 1000).toFixed(2)} m`, note: 'Ø25 mm nylon conduit + 2× flanged IP68 glands (no moisture-wicking braid)' },
    { item: `PVC DWV Column (Ø${extState.pvcColOD} mm, ${pvcInfo.maxVolL.toFixed(1)} L / ${pvcInfo.usableVolL.toFixed(1)} L usable)`, qty: `${(extState.pvcColH / 1000).toFixed(2)} m`, note: `@ X=${Math.round(pvcInfo.colX)}, Z=${pvcInfo.colZ.toFixed(1)} mm (+${EXT_M.pvcStandoffMm} mm off rails); UV sleeve w/ bare-PVC sensor cutouts` },
    { item: 'SS 316 Axial Thrust Bracket & Valve Anti-Torque Bracket', qty: '1 + 1 pc', note: 'Carries ~30–35 kg wet column load under reducer shoulder & reacts ball-valve torque' },
    { item: 'PVC Screened Breather Vent & 25 mm Air-Gapped Overflow', qty: '1 set', note: `99 mm physical air gap above overflow invert; ${((pvcInfo.overflowLenMm || 0) / 1000).toFixed(2)} m vertical drop` },
    { item: '3× External Non-Contact Capacitive Level Sensors', qty: '3 pcs', note: 'High / Mid / Low bonded direct to bare PVC cutouts w/ silicone rain hoods (200 mm foam headspace)' },
    { item: '20 mm Pressure PVC Air Mixing Lance + 4 mm Airline & Check Valve', qty: '1 set', note: `Base diffuser + ${((tubeInfo.airLineLenMm || 0) / 1000).toFixed(2)} m 4 mm airline via anti-siphon loop (≥35–40 kPa diaphragm pump)` },
    { item: `Stepped PVC Reducers (${pvcInfo.stepLabel} mm) + DWV→Pressure Bush`, qty: `${pvcInfo.stepCount} + 1 pcs`, note: 'Socket reducer fittings + short PVC stubs + DWV-to-DN25 (33.5 mm OD) pressure transition' },
    { item: '25 mm 2-Wire Auto-Return NC Motorised Ball Valve + 25×15 Reducer', qty: '1 + 1 pc', note: 'True-union fail-safe NC valve (EPDM/FKM/PTFE acid-safe seals) transitioning to 15 mm hydro discharge' },
    { item: 'IKEA GRILLSKÄR Outdoor Cabinet (860×610×920 mm)', qty: '1 unit', note: `AU combo 894.004.05 @ X=${Math.round(EXT_M.chemCabX)}, Z=${EXT_M.chemCabZ0.toFixed(1)} mm (55 mm rear chase; slide out to service rear valve)` },
    { item: 'SS Under-Shelf Load Bearers + Leveling Pads (Load Mod)', qty: '2 bearers / 4 pads', note: '36×18 mm front-to-back SS bearers on 4 leveling pads transfer ~84 kg (4×20 L) straight to slab' },
    { item: '62 mm HDPE Spill / Bund Trays (28.0 L gross ea.) + Louvre Vents', qty: '2 trays + 2 vents', note: 'Exceeds 110% of 20 L bucket (22 L); dual segregated bund trays protect GRILLSKÄR & slab from acid/nutrient spills' },
    { item: 'Weatherproof SS Worktop Tube Collar + Mid-Shelf EPDM Slot', qty: '1 + 1 pc', note: 'Upturned 32 mm flanged benchtop collar sheds rain; slotted mid-shelf grommet & rear chase prevent kinking' },
    { item: '20 L HDPE Buckets (Side-Shoulder 90° QD + Breather) & 5 L Drums', qty: '5 + 5 pcs', note: '125 L total; <2 min drip-free swap; strong pH acid/KOH vessels use PP/PVDF/HDPE QDs (zero brass/POM)' },
    { item: 'Input Suction Tubes (10× GRILLSKÄR → Wet Gland)', qty: `${(tubeInfo.inputLenMm / 1000).toFixed(1)} m`, note: 'Silicone on mineral salts + Norprene/Santoprene/Viton on strong pH acid/KOH channels (U9/U10)' },
    { item: 'Grouped Output Dosing Tubes + UV Split Corrugated Sleeve', qty: `${(tubeInfo.outputLenMm / 1000).toFixed(1)} m`, note: '10-tube harness at X=-246 mm (14 mm clear of rain hood) → PVC top cap; acid-safe elastomer on U9/U10' },
    { item: '25 mm Metric Poly Line (10,000 L Tank → 800 L Tactical Tank)', qty: `${((tubeInfo.tankLineLenMm || 0) / 1000).toFixed(2)} m`, note: 'Tank bulkhead (+688) → Iso (+615) → Y-Strainer (+568) → Tee (-430) → NC Valve (-498) → Ø90 Right Riser (-544)' },
    { item: '25 mm Manual Iso Valve, Barrel Union, Mesh Y-Strainer & 4× SS Clips', qty: '1 set', note: 'In tank-shoulder pocket; 4× SS 316 saddle clips along 55 mm rear chase' },
    { item: '25 mm Supply Tee + 2-Wire Auto-Return NC IP67 Tank Valve', qty: '1 + 1 pc', note: 'Controls 10,000 L → 800 L tactical tank feed; fails closed on Tapo P110 power cut' },
    { item: 'AS/NZS 3500.1 High-Hazard Mains Air-Gap Break (≥60 mm Tundish + 25 mm Gravity Line)', qty: `${((tubeInfo.mains25mmLenMm || 0) / 1000).toFixed(2)} m`, note: 'Upstream Iso + Dual Check + PRV + 24V NC Valve (Y=2,440 mm) → ≥60 mm visible air gap above 2,150 mm tank → open SS tundish → 25 mm gravity poly to mixing column' },
    { item: '4 mm Tank Suction Line + Capacitive Dry-Run Sensor (X=-430)', qty: `${((tubeInfo.feed4mmLenMm || 0) / 1000).toFixed(1)} m`, note: 'Triggers automatic mains air-gap failover when 10,000 L rainwater tank runs dry' },
    { item: 'ELV Valve & Capacitive Sensor Cables (→ Dry Cab PG9)', qty: `${((tubeInfo.controlCableLenMm || 0) / 1000).toFixed(2)} m`, note: 'Routed inside 41 mm rear cavity behind pine rails w/ downward drip loops' },
    { item: 'Strut-Mounted IP55 Box + Tapo P110 & 2× 240 V Extension Leads', qty: `${((tubeInfo.powerLineLenMm || 0) / 1000).toFixed(2)} m`, note: 'Home Assistant orchestrates Tapo P110 AC power switching & hard fail-closed cutoff' },
    { item: '15 mm Metric Poly Gravity Discharge (Column → 1,000 L Hydroponic Reservoir)', qty: `${((tubeInfo.pvcToCondLenMm || 0) / 1000).toFixed(2)} m`, note: `25×15 reducer below valve (Y=${Math.round(pvcInfo.tailBotY)} mm) → Ø90 conduit left 15 mm poly riser (-576, Y=440 mm) → 1,000 L reservoir` }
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
  const wetY = EXT_M.wetBottomY;
  const cabX = EXT_M.chemCabX;
  const cabMidY = EXT_M.chemCabH * 0.52;
  const cabZ = EXT_M.chemCabZ0 + EXT_M.chemCabD * 0.5;
  const colTopY = EXT_M.pvcColBottomY + extState.pvcColH;
  const airGapY = Math.max(2360, colTopY + 135);
  const presets = {
    fullwall: { pos: new THREE.Vector3(-5230, 3150, 22000), target: new THREE.Vector3(-5230, 2350, 0) },
    full: { pos: new THREE.Vector3(20, 1780, 5650), target: new THREE.Vector3(20, 1680, 120) },
    airgap: { pos: new THREE.Vector3(380, airGapY - 120, 2350), target: new THREE.Vector3(320, airGapY - 220, 40) },
    watertank: { pos: new THREE.Vector3(2850, 1900, 5300), target: new THREE.Vector3(2800, 1280, 420) },
    hws: { pos: new THREE.Vector3(-5050, 1550, 4600), target: new THREE.Vector3(-5050, 1180, 180) },
    nbnac: { pos: new THREE.Vector3(-12900, 1550, 6900), target: new THREE.Vector3(-12900, 1050, 120) },
    conduit: { pos: new THREE.Vector3(-480, 520, 1450), target: new THREE.Vector3(-480, 350, 40) },
    cabinets: { pos: new THREE.Vector3(260, wetY + 620, 1950), target: new THREE.Vector3(40, wetY + 580, 90) },
    pvc: { pos: new THREE.Vector3(pvcX + 180, wetY + 950, 3600), target: new THREE.Vector3(pvcX - 40, wetY + 950, 130) },
    containers: { pos: new THREE.Vector3(cabX - 180, cabMidY + 220, 1950), target: new THREE.Vector3(cabX, cabMidY, cabZ) },
    tubing: { pos: new THREE.Vector3(260, wetY + 420, 2400), target: new THREE.Vector3(100, wetY + 320, 100) }
  };
  const p = presets[name] || presets.full;
  extCamLerp.pos = p.pos;
  extCamLerp.target = p.target;
  extCamLerp.active = true;
  extRequestRender(false);

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.preset === name);
  });
}

function exportBomCsv() {
  const header = 'Item,Quantity,Notes\n';
  const rows = extState.bomItems
    .map((b) => `"${b.item.replace(/"/g, '""')}","${b.qty}","${b.note.replace(/"/g, '""')}"`)
    .join('\n');
  const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'external-wall-mount-grillskar-bom.csv';
  a.click();
  URL.revokeObjectURL(a.href);
}

function init() {
  const container = document.getElementById('viewport');
  extCtx.scene = new THREE.Scene();
  extCtx.scene.background = new THREE.Color(0xc6dff0);

  extCtx.camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 25, 85000);
  // Start framed directly on the IKEA GRILLSKÄR pump mount so every component label is readable immediately
  extCtx.camera.position.set(20, 1780, 5650);

  extCtx.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  extCtx.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  extCtx.renderer.setSize(window.innerWidth, window.innerHeight);
  extCtx.renderer.shadowMap.enabled = true;
  extCtx.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  extCtx.renderer.shadowMap.autoUpdate = false;
  extCtx.renderer.shadowMap.needsUpdate = true;
  extCtx.renderer.toneMapping = THREE.ACESFilmicToneMapping;
  extCtx.renderer.toneMappingExposure = 1.06;
  extCtx.renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(extCtx.renderer.domElement);

  const pmrem = new THREE.PMREMGenerator(extCtx.renderer);
  extCtx.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  extCtx.controls = new OrbitControls(extCtx.camera, extCtx.renderer.domElement);
  extCtx.controls.target.set(20, 1680, 120);
  extCtx.controls.enableDamping = true;
  extCtx.controls.dampingFactor = 0.09;
  extCtx.controls.minDistance = 200;
  extCtx.controls.maxDistance = 32000;
  extCtx.controls.maxPolarAngle = Math.PI * 0.492;
  extCtx.controls.screenSpacePanning = true;
  extCtx.controls.addEventListener('start', () => {
    extCamLerp.active = false;
    extRequestRender(false);
  });
  extCtx.controls.addEventListener('change', () => {
    syncLabelTierVisibility();
    extNeedsRender = true;
  });

  // Outdoor + Studio Lighting
  const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x64748b, 0.95);
  extCtx.hemiLight = hemi;
  extCtx.scene.add(hemi);

  const key = new THREE.DirectionalLight(0xfffbeb, 1.55);
  key.position.set(-2800, 12500, 11000);
  key.target.position.set(-5230, 2200, 0);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 1000;
  key.shadow.camera.far = 28000;
  key.shadow.camera.left = -13000;
  key.shadow.camera.right = 13000;
  key.shadow.camera.top = 7500;
  key.shadow.camera.bottom = -3500;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 14;
  extCtx.keyLight = key;
  extCtx.scene.add(key);
  extCtx.scene.add(key.target);

  const fill = new THREE.DirectionalLight(0x93c5fd, 0.62);
  fill.position.set(4500, 6500, 8000);
  extCtx.scene.add(fill);

  // Studio-only dark floor & grid (kept forward of brick face Z = -45.5 mm)
  const studioFloor = new THREE.Group();
  const groundMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.92, metalness: 0.04 });
  const groundPlane = new THREE.Mesh(new THREE.PlaneGeometry(4800, 3200), groundMat);
  groundPlane.rotation.x = -Math.PI / 2;
  groundPlane.position.set(0, 0, EXT_M.wallFaceZ + 1600);
  groundPlane.receiveShadow = true;
  studioFloor.add(groundPlane);

  const grid = new THREE.GridHelper(3200, 32, 0x475569, 0x0f172a);
  grid.position.set(0, 1.5, EXT_M.wallFaceZ + 1600);
  studioFloor.add(grid);
  studioFloor.visible = !extState.showFullWall;
  extCtx.studioFloor = studioFloor;
  extCtx.scene.add(studioFloor);

  extCtx.mats = createExtMaterials();
  ['wall', 'cabinets', 'pvc', 'containers', 'tubing', 'dims'].forEach((k) => {
    const g = new THREE.Group();
    extCtx.groups[k] = g;
    extCtx.scene.add(g);
  });

  // Tap-to-Select & Move Bar (GRILLSKÄR Cabinet X/Z, PVC Column X, SS Channel & Mount Y)
  const moveBar = document.getElementById('ext-move-bar');
  const moveTitle = document.getElementById('move-bar-title');
  const moveCoord = document.getElementById('move-bar-coord');
  const moveSlider = document.getElementById('move-bar-slider');
  const btnMoveSnap = document.getElementById('btn-move-snap');
  moveBar?.addEventListener('pointerdown', (e) => e.stopPropagation());
  moveBar?.addEventListener('pointerup', (e) => e.stopPropagation());

  updateSelectionUI = function updateSel() {
    if (extCtx.selHelper) {
      extCtx.scene.remove(extCtx.selHelper);
      extCtx.selHelper.geometry?.dispose();
      extCtx.selHelper.material?.dispose();
      extCtx.selHelper = null;
    }
    const sel = extState.selectedItem;
    if (!sel) {
      moveBar?.classList.add('ext-hidden');
      return;
    }
    moveBar?.classList.remove('ext-hidden');

    const box = new THREE.Box3();
    if (sel === 'cabinet' && extCtx.groups.containers) {
      box.setFromObject(extCtx.groups.containers);
      const x0 = Math.round(EXT_M.chemCabX - EXT_M.chemCabW / 2);
      const x1 = Math.round(EXT_M.chemCabX + EXT_M.chemCabW / 2);
      if (moveTitle) moveTitle.textContent = 'IKEA GRILLSKÄR (Left / Right)';
      if (moveCoord) moveCoord.textContent = `X=${Math.round(EXT_M.chemCabX)} (${x0}..${x1}) | Z=${EXT_M.chemCabZ0.toFixed(1)}`;
      if (moveSlider) { moveSlider.min = -3200; moveSlider.max = 800; moveSlider.value = extState.cabOffsetX; }
      const atChase = EXT_M.chemCabZ0 < 40;
      if (btnMoveSnap) btnMoveSnap.textContent = atChase ? 'Pull Out (Service)' : '55 mm Rear Chase';
    } else if (sel === 'pvc' && extCtx.groups.pvc) {
      box.setFromObject(extCtx.groups.pvc);
      const cx = Math.round(getPvcColumnCenterX());
      if (moveTitle) moveTitle.textContent = 'PVC Column (Left / Right)';
      if (moveCoord) moveCoord.textContent = `X=${cx} mm | Y=${Math.round(EXT_M.pvcColBottomY)}..${Math.round(EXT_M.pvcColBottomY + extState.pvcColH)}`;
      if (moveSlider) { moveSlider.min = -1500; moveSlider.max = 1500; moveSlider.value = extState.pvcOffsetX; }
      if (btnMoveSnap) btnMoveSnap.textContent = 'Default Pier Pos';
    } else if (sel === 'mount' && extCtx.groups.cabinets) {
      box.setFromObject(extCtx.groups.cabinets);
      if (moveTitle) moveTitle.textContent = 'SS Channel & Mount (Up / Down)';
      if (moveCoord) moveCoord.textContent = `Strut Y=${Math.round(EXT_M.vertBotY)}..${Math.round(EXT_M.vertBotY + EXT_M.vertLen)} (2.70m) | Wet=${Math.round(EXT_M.wetBottomY)}`;
      if (moveSlider) { moveSlider.min = -400; moveSlider.max = 900; moveSlider.value = extState.mountOffsetY; }
      if (btnMoveSnap) btnMoveSnap.textContent = 'Above GRILLSKÄR';
    }
    if (!box.isEmpty()) {
      box.expandByScalar(18);
      extCtx.selHelper = new THREE.Box3Helper(box, 0x38bdf8);
      extCtx.scene.add(extCtx.selHelper);
    }
  };

  rebuildExternalScene();

  // Bind UI Controls
  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => flyToPreset(btn.dataset.preset));
  });

  const chkFullWall = document.getElementById('chk-fullwall');
  chkFullWall?.addEventListener('change', () => {
    extState.showFullWall = chkFullWall.checked;
    rebuildExternalScene();
    flyToPreset('full');
  });

  const chkDaylight = document.getElementById('chk-daylight');
  chkDaylight?.addEventListener('change', () => {
    extState.daylightSky = chkDaylight.checked;
    applyEnvironmentLighting();
  });

  const chkFloorCab = document.getElementById('chk-floorcab');
  chkFloorCab?.addEventListener('change', () => {
    extState.showFloorCab = chkFloorCab.checked;
    extCtx.groups.containers.visible = extState.showFloorCab;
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
    syncLabelTierVisibility();
    extRequestRender(false);
  });
  chkDims?.addEventListener('change', () => {
    extState.showDims = chkDims.checked;
    btnLabels?.classList.toggle('is-active', extState.showDims);
    syncLabelTierVisibility();
    extRequestRender(false);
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

  function applyMoveDelta(deltaMm) {
    const sel = extState.selectedItem;
    if (!sel) return;
    if (sel === 'cabinet') {
      extState.cabOffsetX = Math.max(-3200, Math.min(800, extState.cabOffsetX + deltaMm));
    } else if (sel === 'pvc') {
      extState.pvcOffsetX = Math.max(-1500, Math.min(1500, extState.pvcOffsetX + deltaMm));
    } else if (sel === 'mount') {
      extState.mountOffsetY = Math.max(-400, Math.min(900, extState.mountOffsetY + deltaMm));
    }
    rebuildExternalScene();
  }

  document.getElementById('btn-move-m50')?.addEventListener('click', () => applyMoveDelta(-50));
  document.getElementById('btn-move-m10')?.addEventListener('click', () => applyMoveDelta(-10));
  document.getElementById('btn-move-p10')?.addEventListener('click', () => applyMoveDelta(10));
  document.getElementById('btn-move-p50')?.addEventListener('click', () => applyMoveDelta(50));
  moveSlider?.addEventListener('input', () => {
    const v = Number(moveSlider.value);
    if (extState.selectedItem === 'cabinet') extState.cabOffsetX = v;
    else if (extState.selectedItem === 'pvc') extState.pvcOffsetX = v;
    else if (extState.selectedItem === 'mount') extState.mountOffsetY = v;
    rebuildExternalScene();
  });
  btnMoveSnap?.addEventListener('click', () => {
    const sel = extState.selectedItem;
    if (sel === 'cabinet') {
      extState.cabOffsetZ = EXT_M.chemCabZ0 < 40 ? 450 : 0; // Pull out 450 mm for rear tank valve access or seat at 55 mm chase
    } else if (sel === 'pvc') {
      extState.pvcOffsetX = 0;
    } else if (sel === 'mount') {
      extState.mountOffsetY = 0;
    }
    rebuildExternalScene();
  });
  document.getElementById('btn-move-reset')?.addEventListener('click', () => {
    if (extState.selectedItem === 'cabinet') { extState.cabOffsetX = 0; extState.cabOffsetZ = 0; }
    else if (extState.selectedItem === 'pvc') extState.pvcOffsetX = 0;
    else if (extState.selectedItem === 'mount') extState.mountOffsetY = 0;
    rebuildExternalScene();
  });
  document.getElementById('btn-move-close')?.addEventListener('click', () => {
    extState.selectedItem = null;
    updateSelectionUI();
    extRequestRender(false);
  });

  // Raycaster for Tap-to-Select & Direct Pointer Drag
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  const dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -120);
  const dragHit = new THREE.Vector3();
  const dragStartHit = new THREE.Vector3();
  let ptrDownPos = null;
  let activeDragTarget = null;
  let dragStartOffset = 0;

  function setPointerNdc(e) {
    const rect = extCtx.renderer.domElement.getBoundingClientRect();
    pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  function pickAtPointer(e) {
    setPointerNdc(e);
    raycaster.setFromCamera(pointerNdc, extCtx.camera);
    const pickRoots = [
      extCtx.groups.containers,
      extCtx.groups.pvc,
      extCtx.groups.cabinets,
      extCtx.groups.wall
    ].filter(Boolean);
    const hits = raycaster.intersectObjects(pickRoots, true);
    for (const hit of hits) {
      if (hit.object?.userData?.pickTarget) {
        return { target: hit.object.userData.pickTarget, point: hit.point };
      }
    }
    return null;
  }

  const domEl = extCtx.renderer.domElement;
  domEl.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    ptrDownPos = { x: e.clientX, y: e.clientY };
    const picked = pickAtPointer(e);
    if (picked && picked.target === extState.selectedItem) {
      activeDragTarget = picked.target;
      extCtx.controls.enabled = false;
      dragPlane.setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 0, 1), picked.point);
      dragStartHit.copy(picked.point);
      dragStartOffset = activeDragTarget === 'cabinet'
        ? extState.cabOffsetX
        : activeDragTarget === 'pvc'
          ? extState.pvcOffsetX
          : extState.mountOffsetY;
    } else {
      activeDragTarget = null;
    }
  });

  domEl.addEventListener('pointermove', (e) => {
    if (!activeDragTarget) return;
    setPointerNdc(e);
    raycaster.setFromCamera(pointerNdc, extCtx.camera);
    if (raycaster.ray.intersectPlane(dragPlane, dragHit)) {
      if (activeDragTarget === 'cabinet') {
        extState.cabOffsetX = Math.max(-3200, Math.min(800, Math.round((dragStartOffset + (dragHit.x - dragStartHit.x)) / 5) * 5));
      } else if (activeDragTarget === 'pvc') {
        extState.pvcOffsetX = Math.max(-1500, Math.min(1500, Math.round((dragStartOffset + (dragHit.x - dragStartHit.x)) / 5) * 5));
      } else if (activeDragTarget === 'mount') {
        extState.mountOffsetY = Math.max(-400, Math.min(900, Math.round((dragStartOffset + (dragHit.y - dragStartHit.y)) / 5) * 5));
      }
      rebuildExternalScene();
    }
  });

  domEl.addEventListener('pointerup', (e) => {
    if (activeDragTarget) {
      activeDragTarget = null;
      extCtx.controls.enabled = true;
      ptrDownPos = null;
      return;
    }
    if (ptrDownPos) {
      const dist = Math.hypot(e.clientX - ptrDownPos.x, e.clientY - ptrDownPos.y);
      ptrDownPos = null;
      if (dist < 6) {
        const picked = pickAtPointer(e);
        extState.selectedItem = picked ? picked.target : null;
        updateSelectionUI();
        extRequestRender(false);
      }
    }
  });

  // Keyboard pan/zoom (WASD + Q/E, Shift boost) + Arrow nudge when item selected
  const keysDown = new Set();
  window.addEventListener('keydown', (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
    if (e.code === 'Escape' && extState.selectedItem) {
      extState.selectedItem = null;
      updateSelectionUI();
      extRequestRender(false);
      return;
    }
    if (extState.selectedItem && (e.code === 'ArrowLeft' || e.code === 'ArrowRight' || e.code === 'ArrowUp' || e.code === 'ArrowDown')) {
      const step = e.shiftKey ? 50 : 10;
      if (extState.selectedItem === 'mount' && (e.code === 'ArrowUp' || e.code === 'ArrowDown')) {
        e.preventDefault();
        applyMoveDelta(e.code === 'ArrowUp' ? step : -step);
        return;
      }
      if ((extState.selectedItem === 'cabinet' || extState.selectedItem === 'pvc') && (e.code === 'ArrowLeft' || e.code === 'ArrowRight')) {
        e.preventDefault();
        applyMoveDelta(e.code === 'ArrowRight' ? step : -step);
        return;
      }
    }
    keysDown.add(e.code);
  });
  window.addEventListener('keyup', (e) => keysDown.delete(e.code));
  window.addEventListener('blur', () => keysDown.clear());

  const topbarEl = document.getElementById('cad-topbar');
  const syncTopbarHeight = () => {
    if (topbarEl) {
      document.documentElement.style.setProperty('--topbar-h', `${topbarEl.offsetHeight}px`);
    }
  };
  syncTopbarHeight();
  if (typeof ResizeObserver !== 'undefined' && topbarEl) {
    new ResizeObserver(syncTopbarHeight).observe(topbarEl);
  }

  window.addEventListener('resize', () => {
    syncTopbarHeight();
    extCtx.camera.aspect = window.innerWidth / window.innerHeight;
    extCtx.camera.updateProjectionMatrix();
    extCtx.renderer.setSize(window.innerWidth, window.innerHeight);
    extRequestRender(false);
  });

  window.__EXT_CAD__ = { extState, extCtx, flyToPreset, rebuildExternalScene, updateSelectionUI, syncLabelTierVisibility };

  const panFwd = new THREE.Vector3();
  const panRight = new THREE.Vector3();
  const panUp = new THREE.Vector3(0, 1, 0);
  let lastTime = performance.now();

  function animate(now = performance.now()) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.12, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;

    if (keysDown.size > 0) {
      const dist = extCtx.camera.position.distanceTo(extCtx.controls.target);
      const speed = Math.max(24, dist * 0.65 * dt) * (keysDown.has('ShiftLeft') || keysDown.has('ShiftRight') ? 2.5 : 1);
      extCtx.camera.getWorldDirection(panFwd);
      panRight.crossVectors(panFwd, panUp).normalize();
      const delta = new THREE.Vector3();
      if (keysDown.has('KeyA') || keysDown.has('ArrowLeft')) delta.addScaledVector(panRight, -speed);
      if (keysDown.has('KeyD') || keysDown.has('ArrowRight')) delta.addScaledVector(panRight, speed);
      if (keysDown.has('KeyW') || keysDown.has('ArrowUp')) delta.addScaledVector(panUp, speed);
      if (keysDown.has('KeyS') || keysDown.has('ArrowDown')) delta.addScaledVector(panUp, -speed);
      if (keysDown.has('KeyE')) delta.addScaledVector(panFwd, speed);
      if (keysDown.has('KeyQ')) delta.addScaledVector(panFwd, -speed);
      if (delta.lengthSq() > 0) {
        extCamLerp.active = false;
        extCtx.camera.position.add(delta);
        if (!keysDown.has('KeyQ') && !keysDown.has('KeyE')) {
          extCtx.controls.target.add(delta);
        }
        syncLabelTierVisibility();
        extNeedsRender = true;
      }
    }

    if (extCamLerp.active && extCamLerp.pos && extCamLerp.target) {
      const alpha = 1 - Math.exp(-9.0 * dt);
      extCtx.camera.position.lerp(extCamLerp.pos, alpha);
      extCtx.controls.target.lerp(extCamLerp.target, alpha);
      syncLabelTierVisibility();
      extNeedsRender = true;
      if (extCtx.camera.position.distanceTo(extCamLerp.pos) < 18) {
        extCtx.camera.position.copy(extCamLerp.pos);
        extCtx.controls.target.copy(extCamLerp.target);
        syncLabelTierVisibility();
        extCamLerp.active = false;
      }
    }

    const controlsMoved = extCtx.controls.update();
    if (controlsMoved || extNeedsRender) {
      extNeedsRender = false;
      extCtx.renderer.render(extCtx.scene, extCtx.camera);
    }
  }
  animate();
}

init();
