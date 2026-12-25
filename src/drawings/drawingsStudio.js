import { M, UNIT_COLORS, getPlateRearZ } from '../config/constants.js';
import { state, sim, routingData } from '../state/appState.js';
import { getPumpWorldPos, getPumpUnitMapping, getTieRodPositions } from '../scene/pumpShelf.js';
import { getPvcWellsLayout } from '../scene/pvcWells.js';
import { getGlandPortPos } from '../scene/hardware.js';
import { getBomItems } from '../bom/bomTracker.js';

export function getBackplateHoles() {
  const deck1TopY = state.rail1Y - 12.0 + M.downpipeH;
  const pumpExitY = deck1TopY - 4.0;
  const floatExitY = state.rail2Y + 34.0;
  const flowGromY = 148.0;
  const r3GromY = state.rail3Y - 26.0;
  // Coordinates relative to backplate bottom-left (0..350 X, 0..470 Y); cabinet center X=0 -> plate X=175, cabinet Y=15..485 -> plate Y=Y-15
  const toPX = (wx) => wx + M.galvW / 2;
  const toPY = (wy) => wy - 15.0;

  const holes = [];
  // 4x Corner Mounting Studs (Ø8.5 mm)
  [[-158, 32], [158, 32], [-158, 468], [158, 468]].forEach(([x, y], i) => {
    holes.push({ id: `M${i + 1}`, x: toPX(x), y: toPY(y), d: 8.5, type: 'Mount Stud' });
  });
  // 9x DIN Rail Screws (Ø5.2 mm for M5)
  [state.rail1Y, state.rail2Y, state.rail3Y].forEach((ry, ri) => {
    [-150, 0, 150].forEach((rx, ci) => {
      holes.push({ id: `R${ri + 1}-${ci + 1}`, x: toPX(rx), y: toPY(ry), d: 5.2, type: `DIN Rail ${ri + 1}` });
    });
  });
  // 7x Wire Grommets (Ø14.0 mm)
  [
    [-92, pumpExitY, 'G1'], [92, pumpExitY, 'G2'], [-148, flowGromY, 'G3'],
    [-75, floatExitY, 'G4'], [75, floatExitY, 'G5'], [-65, r3GromY, 'G6'], [65, r3GromY, 'G7']
  ].forEach(([x, y, id]) => {
    holes.push({ id, x: toPX(x), y: toPY(y), d: 14.0, type: 'Wire Grommet' });
  });
  return holes;
}

export function svgDimH(x1, x2, y, text, off = -10) {
  const yd = y + off;
  const mid = (x1 + x2) / 2;
  return `
    <line x1="${x1}" y1="${y}" x2="${x1}" y2="${yd - Math.sign(off) * 2}" stroke="#0284c7" stroke-width="0.35"/>
    <line x1="${x2}" y1="${y}" x2="${x2}" y2="${yd - Math.sign(off) * 2}" stroke="#0284c7" stroke-width="0.35"/>
    <line x1="${x1}" y1="${yd}" x2="${x2}" y2="${yd}" stroke="#0284c7" stroke-width="0.45" marker-start="url(#arr)" marker-end="url(#arr)"/>
    <rect x="${mid - text.length * 1.65}" y="${yd - 3.6}" width="${text.length * 3.3}" height="6.2" fill="#ffffff"/>
    <text x="${mid}" y="${yd + 1.1}" text-anchor="middle" font-size="4.4" font-family="JetBrains Mono, monospace" font-weight="700" fill="#0369a1">${text}</text>
  `;
}

export function svgDimV(x, y1, y2, text, off = -12) {
  const xd = x + off;
  const mid = (y1 + y2) / 2;
  return `
    <line x1="${x}" y1="${y1}" x2="${xd + Math.sign(off) * 2}" y2="${y1}" stroke="#0284c7" stroke-width="0.35"/>
    <line x1="${x}" y1="${y2}" x2="${xd + Math.sign(off) * 2}" y2="${y2}" stroke="#0284c7" stroke-width="0.35"/>
    <line x1="${xd}" y1="${y1}" x2="${xd}" y2="${y2}" stroke="#0284c7" stroke-width="0.45" marker-start="url(#arr)" marker-end="url(#arr)"/>
    <text x="${xd - 2.2}" y="${mid}" text-anchor="middle" font-size="4.4" font-family="JetBrains Mono, monospace" font-weight="700" fill="#0369a1" transform="rotate(-90 ${xd - 2.2} ${mid})">${text}</text>
  `;
}

export function svgTitleBlock(w, h, sheetNo, sheetTitle, scaleStr) {
  const bw = 156, bx = w - bw - 6, by = h - 32;
  const dateStr = new Date().toISOString().slice(0, 10);
  const safeTitle = String(sheetTitle).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return `
    <rect x="6" y="6" width="${w - 12}" height="${h - 12}" fill="none" stroke="#0f172a" stroke-width="0.8"/>
    <rect x="${bx}" y="${by}" width="${bw}" height="26" fill="#f8fafc" stroke="#0f172a" stroke-width="0.65"/>
    <line x1="${bx}" y1="${by + 9}" x2="${bx + bw}" y2="${by + 9}" stroke="#0f172a" stroke-width="0.45"/>
    <line x1="${bx}" y1="${by + 17.5}" x2="${bx + bw}" y2="${by + 17.5}" stroke="#0f172a" stroke-width="0.45"/>
    <line x1="${bx + 96}" y1="${by + 9}" x2="${bx + 96}" y2="${by + 26}" stroke="#0f172a" stroke-width="0.45"/>
    <line x1="${bx + 128}" y1="${by + 17.5}" x2="${bx + 128}" y2="${by + 26}" stroke="#0f172a" stroke-width="0.45"/>
    <text x="${bx + 3.5}" y="${by + 6.2}" font-size="4.4" font-weight="700" font-family="Inter, sans-serif" fill="#0f172a">ELDON MAS0504021R1021 — 10-UNIT RIG</text>
    <text x="${bx + 3.5}" y="${by + 14.6}" font-size="3.4" font-weight="600" font-family="JetBrains Mono, monospace" fill="#1e293b">${safeTitle}</text>
    <text x="${bx + 99}" y="${by + 14.6}" font-size="3.2" font-family="JetBrains Mono, monospace" fill="#334155">ARCH: ${state.routeArch.toUpperCase()}</text>
    <text x="${bx + 3.5}" y="${by + 23.0}" font-size="3.2" font-family="JetBrains Mono, monospace" fill="#475569">UNITS: mm (3RD ANGLE) • ${dateStr}</text>
    <text x="${bx + 99}" y="${by + 23.0}" font-size="3.3" font-weight="700" font-family="JetBrains Mono, monospace" fill="#0369a1">${scaleStr}</text>
    <text x="${bx + 131}" y="${by + 23.0}" font-size="3.4" font-weight="700" font-family="JetBrains Mono, monospace" fill="#0f172a">SHT ${sheetNo}/4</text>
  `;
}

export function buildDrawingSvg(sheetId) {
  const defs = `<defs><marker id="arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0284c7"/></marker></defs>`;
  const showD = state.drwDims, showC = state.drwCenter, showT = state.drwTable, showB = state.drwBalloons;
  const { wells } = getPvcWellsLayout();
  const pumpMap = getPumpUnitMapping();
  const zRear = getPlateRearZ();

  if (sheetId === 'ga') {
    // Sheet 1: A3 Landscape 420 x 297 mm General Assembly (Scale 1:3)
    const W = 420, H = 297, S = 1 / 3;
    const fy = (wy) => 222 - wy * S; // Front/Side Y projection
    const fx = (wx) => 98 + wx * S;  // Front X
    const sx = (wz) => 210 + wz * S; // Side Z -> X
    const ty = (wz) => 12 + wz * S;  // Top view Z -> Y (Wait: put Top below Front or side-by-side)
    const topOriginY = 18;
    const frontOriginY = 236;
    const frontY = (wy) => frontOriginY - wy * S;

    let body = '';
    // FRONT VIEW (400 x 500 mm scaled 1:3 = 133.3 x 166.7 mm)
    const encL = fx(-200), encW = 400 * S, encH = 500 * S, encT = frontY(500);
    body += `<rect x="${encL}" y="${encT}" width="${encW}" height="${encH}" fill="#fefce8" stroke="#0f172a" stroke-width="0.7"/>`;
    // Backplate outline
    body += `<rect x="${fx(-175)}" y="${frontY(485)}" width="${350 * S}" height="${470 * S}" fill="none" stroke="#64748b" stroke-width="0.4" stroke-dasharray="3,1.5"/>`;
    // 3 DIN Rails
    [state.rail1Y, state.rail2Y, state.rail3Y].forEach((ry, i) => {
      body += `<rect x="${fx(-190)}" y="${frontY(ry + 17.5)}" width="${380 * S}" height="${35 * S}" fill="#e2e8f0" stroke="#334155" stroke-width="0.45"/>`;
      if (showC) body += `<line x1="${fx(-196)}" y1="${frontY(ry)}" x2="${fx(196)}" y2="${frontY(ry)}" stroke="#ef4444" stroke-width="0.25" stroke-dasharray="5,1.5,1,1.5"/>`;
    });
    // Pump Deck & PVC Deck Front Faces
    const d1Bot = state.rail1Y - 12, d2Bot = state.rail2Y - 22;
    body += `<rect x="${fx(-M.pumpDeckW / 2)}" y="${frontY(d1Bot + M.downpipeH)}" width="${M.pumpDeckW * S}" height="${M.downpipeH * S}" fill="#f1f5f9" stroke="#0f172a" stroke-width="0.6"/>`;
    body += `<rect x="${fx(-143)}" y="${frontY(d2Bot + M.downpipeH)}" width="${286 * S}" height="${M.downpipeH * S}" fill="#f1f5f9" stroke="#0f172a" stroke-width="0.6"/>`;
    // 5 Pump Columns visible from front
    for (let c = 0; c < 5; c++) {
      const px = (c - 2) * M.pumpPitchX;
      body += `<rect x="${fx(px - 16)}" y="${frontY(d1Bot - 4)}" width="${32 * S}" height="${21 * S}" fill="#dbeafe" stroke="#1d4ed8" stroke-width="0.45"/>`;
    }
    // DN25 PVC Wells + M10 Float Stacks
    wells.forEach((w) => {
      const pipeY0 = d2Bot - 6;
      body += `<rect x="${fx(w.x - M.pvcOD / 2)}" y="${frontY(pipeY0 + M.pvcH)}" width="${M.pvcOD * S}" height="${M.pvcH * S}" fill="#e0f2fe" stroke="#0369a1" stroke-width="0.45"/>`;
      const calY = pipeY0 + M.pvcH + 6 + state.floatCal;
      body += `<rect x="${fx(w.x - 12.5)}" y="${frontY(calY + 4.5)}" width="${45 * S}" height="${4.5 * S}" fill="#fef3c7" stroke="#b45309" stroke-width="0.35"/>`;
    });
    // Wall Risers (Left & Right)
    body += `<line x1="${fx(-M.hoseGuideX)}" y1="${frontY(44)}" x2="${fx(-M.hoseGuideX)}" y2="${frontY(212)}" stroke="#10b981" stroke-width="0.8"/>`;
    body += `<line x1="${fx(M.hoseGuideX)}" y1="${frontY(44)}" x2="${fx(M.hoseGuideX)}" y2="${frontY(212)}" stroke="#f59e0b" stroke-width="0.8"/>`;
    body += `<text x="${fx(0)}" y="${frontOriginY + 12}" text-anchor="middle" font-size="4.8" font-weight="700" font-family="Inter, sans-serif" fill="#0f172a">FRONT ELEVATION (DOOR REMOVED)</text>`;

    // RIGHT SIDE VIEW (210 x 500 mm scaled 1:3 = 70 x 166.7 mm)
    body += `<rect x="${sx(0)}" y="${encT}" width="${210 * S}" height="${encH}" fill="#fefce8" stroke="#0f172a" stroke-width="0.7"/>`;
    body += `<rect x="${sx(15)}" y="${frontY(485)}" width="${2 * S}" height="${470 * S}" fill="#cbd5e1" stroke="#334155" stroke-width="0.4"/>`;
    body += `<rect x="${sx(zRear)}" y="${frontY(d1Bot + M.downpipeH)}" width="${M.downpipeTotalZ * S}" height="${M.downpipeH * S}" fill="#f1f5f9" stroke="#0f172a" stroke-width="0.6"/>`;
    body += `<rect x="${sx(zRear)}" y="${frontY(d2Bot + M.downpipeH)}" width="${M.downpipeTotalZ * S}" height="${M.downpipeH * S}" fill="#f1f5f9" stroke="#0f172a" stroke-width="0.6"/>`;
    // 3 Well Rows in Side View
    [64, 112, 160].forEach((wz) => {
      const pipeY0 = d2Bot - 6;
      body += `<rect x="${sx(wz - M.pvcOD / 2)}" y="${frontY(pipeY0 + M.pvcH)}" width="${M.pvcOD * S}" height="${M.pvcH * S}" fill="#e0f2fe" stroke="#0369a1" stroke-width="0.45"/>`;
    });
    body += `<text x="${sx(105)}" y="${frontOriginY + 12}" text-anchor="middle" font-size="4.8" font-weight="700" font-family="Inter, sans-serif" fill="#0f172a">RIGHT SIDE SECTION</text>`;

    // TOP PLAN VIEW (400 x 210 mm scaled 1:3) placed in upper-right area (X: 300..405)
    const tx = (wx) => 352 + wx * 0.25;
    const tz = (wz) => 28 + wz * 0.25;
    body += `<rect x="${tx(-200)}" y="${tz(0)}" width="${400 * 0.25}" height="${210 * 0.25}" fill="#fefce8" stroke="#0f172a" stroke-width="0.65"/>`;
    body += `<rect x="${tx(-143)}" y="${tz(zRear)}" width="${286 * 0.25}" height="${150 * 0.25}" fill="#f1f5f9" stroke="#334155" stroke-width="0.45"/>`;
    wells.forEach((w) => {
      body += `<circle cx="${tx(w.x)}" cy="${tz(w.z)}" r="${(M.pvcOD / 2) * 0.25}" fill="#e0f2fe" stroke="#0369a1" stroke-width="0.45"/>`;
      body += `<text x="${tx(w.x)}" y="${tz(w.z) + 1.2}" text-anchor="middle" font-size="2.8" font-family="JetBrains Mono, monospace" fill="#0f172a">U${w.unitIdx + 1}</text>`;
    });
    body += `<text x="${tx(0)}" y="${tz(210) + 9}" text-anchor="middle" font-size="4.2" font-weight="700" font-family="Inter, sans-serif" fill="#0f172a">TOP PLAN (10× DN25 WELLS, 1:4)</text>`;

    // Key Specs & Summary Box
    if (showT) {
      body += `
        <rect x="298" y="102" width="112" height="148" fill="#f8fafc" stroke="#334155" stroke-width="0.5"/>
        <rect x="298" y="102" width="112" height="9" fill="#0f172a"/>
        <text x="302" y="108.2" font-size="4.0" font-weight="700" font-family="JetBrains Mono, monospace" fill="#ffffff">ASSEMBLY METRICS &amp; NOTES</text>
        <text x="302" y="118" font-size="3.6" font-family="JetBrains Mono, monospace" fill="#0f172a">1. Cabinet: ELDON MAS0504021R1021</text>
        <text x="302" y="125" font-size="3.6" font-family="JetBrains Mono, monospace" fill="#0f172a">   500H × 400W × 210D mm (RAL 1021)</text>
        <text x="302" y="134" font-size="3.6" font-family="JetBrains Mono, monospace" fill="#0f172a">2. DIN Rails (TS35×7.5 × 380 mm):</text>
        <text x="302" y="141" font-size="3.6" font-family="JetBrains Mono, monospace" fill="#0369a1">   R1=${state.rail1Y} | R2=${state.rail2Y} | R3=${state.rail3Y} mm</text>
        <text x="302" y="150" font-size="3.6" font-family="JetBrains Mono, monospace" fill="#0f172a">3. Clearances:</text>
        <text x="302" y="157" font-size="3.6" font-family="JetBrains Mono, monospace" fill="#047857">   Door Clear: +${(M.encD - 1.5 - (zRear + M.downpipeTotalZ)).toFixed(1)} mm</text>
        <text x="302" y="164" font-size="3.6" font-family="JetBrains Mono, monospace" fill="#047857">   Ratchet Gap: ${((state.rail2Y - 74) - (d1Bot + M.downpipeH)).toFixed(1)} mm (Tool 26mm)</text>
        <text x="302" y="171" font-size="3.6" font-family="JetBrains Mono, monospace" fill="#047857">   Float Cal Offset: +${state.floatCal.toFixed(1)} mm</text>
        <text x="302" y="180" font-size="3.6" font-family="JetBrains Mono, monospace" fill="#0f172a">4. Barb Piping (${state.routeArch}):</text>
        <text x="302" y="187" font-size="3.6" font-family="JetBrains Mono, monospace" fill="#0f172a">   Tubing: ${state.tubingType === 'silicone' ? '3×5mm Soft Silicone' : '4×2.5mm PU'}</text>
        <text x="302" y="194" font-size="3.6" font-family="JetBrains Mono, monospace" fill="#0f172a">   Int. Length: ${(routingData.totalInternalMm / 1000).toFixed(2)} m</text>
        <text x="302" y="201" font-size="3.6" font-family="JetBrains Mono, monospace" fill="#0f172a">   90° Barb Elbows: ${routingData.fittings.elbows90} pcs</text>
        <text x="302" y="208" font-size="3.6" font-family="JetBrains Mono, monospace" fill="#0f172a">   Straight Joiners: ${routingData.fittings.joinersStraight} pcs</text>
        <text x="302" y="215" font-size="3.6" font-family="JetBrains Mono, monospace" fill="#0f172a">   4-G1/2-4 Dual Barbs: 10 pcs</text>
        <text x="302" y="224" font-size="3.6" font-weight="700" font-family="JetBrains Mono, monospace" fill="${routingData.clashes.length === 0 ? '#047857' : '#be123c'}">5. 3D Clash Status: ${routingData.clashes.length} CLASHES</text>
        <text x="302" y="231" font-size="3.5" font-family="JetBrains Mono, monospace" fill="#475569">   Min Tube Clear: ${routingData.minClearanceMm.toFixed(1)} mm</text>
        <text x="302" y="240" font-size="3.5" font-family="JetBrains Mono, monospace" fill="#0369a1">6. Avg Fill ΔP: ${document.getElementById('hud-dp').textContent}</text>
      `;
    }

    // Dimensions
    if (showD) {
      body += svgDimH(encL, encL + encW, encT, '400.0', -10);
      body += svgDimV(encL, encT, frontOriginY, '500.0', -12);
      body += svgDimH(sx(0), sx(210), encT, '210.0', -10);
      body += svgDimH(sx(zRear), sx(zRear + M.downpipeTotalZ), frontY(d1Bot + M.downpipeH), '150.0', -8);
      body += svgDimV(sx(0), frontY(state.rail1Y), frontOriginY, `R1 ${state.rail1Y}`, -10);
      body += svgDimV(sx(0), frontY(state.rail2Y), frontY(state.rail1Y), `${(state.rail2Y - state.rail1Y).toFixed(0)}`, -10);
      body += svgDimV(sx(0), frontY(state.rail3Y), frontY(state.rail2Y), `${(state.rail3Y - state.rail2Y).toFixed(0)}`, -10);
    }

    // Callout Balloons
    if (showB) {
      const addBalloon = (x1, y1, bx, by, num) => `
        <line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="#0f172a" stroke-width="0.4"/>
        <circle cx="${x1}" cy="${y1}" r="1.0" fill="#0f172a"/>
        <circle cx="${bx}" cy="${by}" r="4.2" fill="#ffffff" stroke="#0f172a" stroke-width="0.55"/>
        <text x="${bx}" y="${by + 1.4}" text-anchor="middle" font-size="3.8" font-weight="700" font-family="JetBrains Mono, monospace" fill="#0f172a">${num}</text>
      `;
      body += addBalloon(fx(0), frontY(state.rail3Y), fx(-160), frontY(475), '1');
      body += addBalloon(fx(-96), frontY(d2Bot + 65), fx(-172), frontY(385), '2');
      body += addBalloon(fx(-M.hoseGuideX), frontY(148), fx(-215), frontY(155), '3');
      body += addBalloon(fx(-58), frontY(d1Bot - 14), fx(-172), frontY(60), '4');
    }

    body += svgTitleBlock(W, H, 1, 'GENERAL ASSEMBLY (3RD ANGLE)', 'SCALE 1:3');
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}mm" height="${H}mm" viewBox="0 0 ${W} ${H}">${defs}${body}</svg>`;
  }

  if (sheetId === 'backplate') {
    // Sheet 2: TRUE 1:1 Galvanized Backplate Drill Template (350 x 470 mm inside 520 x 540 mm sheet)
    const W = 520, H = 540;
    const ox = 36, oy = 500; // bottom-left of backplate in SVG coords (Y grows down, so plate Y=0 -> oy, Y=470 -> oy-470=30)
    const holes = getBackplateHoles();

    let body = '';
    // Backplate outline (350 x 470 mm exact 1:1!)
    body += `<rect x="${ox}" y="${oy - M.galvH}" width="${M.galvW}" height="${M.galvH}" fill="#f8fafc" stroke="#0f172a" stroke-width="0.9"/>`;
    if (showC) {
      body += `<line x1="${ox + M.galvW / 2}" y1="${oy - M.galvH - 8}" x2="${ox + M.galvW / 2}" y2="${oy + 8}" stroke="#ef4444" stroke-width="0.35" stroke-dasharray="8,2,1.5,2"/>`;
    }
    // DIN Rail footprints
    [state.rail1Y, state.rail2Y, state.rail3Y].forEach((ry, idx) => {
      const py = ry - 15.0;
      body += `<rect x="${ox + 5}" y="${oy - py - 17.5}" width="340" height="35" fill="none" stroke="#94a3b8" stroke-width="0.45" stroke-dasharray="4,2"/>`;
      body += `<text x="${ox + 12}" y="${oy - py - 19.5}" font-size="5.0" font-family="JetBrains Mono, monospace" fill="#475569">TS35 DIN RAIL ${idx + 1} (Y=${py.toFixed(1)} mm FROM PLATE BOT)</text>`;
    });

    // All drill holes exact 1:1
    holes.forEach((h) => {
      const cx = ox + h.x, cy = oy - h.y, r = h.d / 2;
      const col = h.d >= 12 ? '#0284c7' : (h.d >= 8 ? '#b45309' : '#0f172a');
      body += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${col}" stroke-width="0.65"/>`;
      if (showC) {
        body += `<line x1="${cx - r - 3}" y1="${cy}" x2="${cx + r + 3}" y2="${cy}" stroke="#ef4444" stroke-width="0.3"/>`;
        body += `<line x1="${cx}" y1="${cy - r - 3}" x2="${cx}" y2="${cy + r + 3}" stroke="#ef4444" stroke-width="0.3"/>`;
      }
      body += `<text x="${cx + r + 2}" y="${cy - 2}" font-size="4.4" font-weight="700" font-family="JetBrains Mono, monospace" fill="${col}">${h.id} Ø${h.d}</text>`;
    });

    if (showD) {
      body += svgDimH(ox, ox + M.galvW, oy - M.galvH, '350.0 mm (1:1)', -14);
      body += svgDimV(ox, oy - M.galvH, oy, '470.0 mm (1:1)', -16);
    }

    // 100 mm Print Calibration Bar
    body += `
      <rect x="${ox}" y="514" width="100" height="4" fill="#0f172a"/>
      <rect x="${ox + 25}" y="514" width="25" height="4" fill="#ffffff" stroke="#0f172a" stroke-width="0.4"/>
      <rect x="${ox + 75}" y="514" width="25" height="4" fill="#ffffff" stroke="#0f172a" stroke-width="0.4"/>
      <text x="${ox}" y="525" font-size="4.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="#0f172a">1:1 PRINT CALIBRATION BAR — MUST MEASURE EXACTLY 100.0 mm</text>
    `;

    // Hole Coordinate Table
    if (showT) {
      const tx = 398, ty = 30;
      body += `<rect x="${tx}" y="${ty}" width="112" height="${16 + holes.length * 10.5}" fill="#ffffff" stroke="#0f172a" stroke-width="0.5"/>`;
      body += `<rect x="${tx}" y="${ty}" width="112" height="12" fill="#0f172a"/>`;
      body += `<text x="${tx + 3}" y="${ty + 8}" font-size="4.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="#ffffff">ID   X(mm)  Y(mm)  Ø(mm)  NOTE</text>`;
      holes.forEach((h, i) => {
        const ry = ty + 20 + i * 10.5;
        if (i % 2 === 1) body += `<rect x="${tx + 0.5}" y="${ry - 7.5}" width="111" height="10.5" fill="#f8fafc"/>`;
        body += `<text x="${tx + 3}" y="${ry}" font-size="4.2" font-family="JetBrains Mono, monospace" fill="#0f172a">${h.id.padEnd(5)} ${h.x.toFixed(1).padStart(5)} ${h.y.toFixed(1).padStart(6)}  Ø${h.d.toFixed(1).padStart(4)}  ${h.type}</text>`;
      });
    }

    body += svgTitleBlock(W, H, 2, 'GALV BACKPLATE DRILL TEMPLATE', 'SCALE 1:1');
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}mm" height="${H}mm" viewBox="0 0 ${W} ${H}">${defs}${body}</svg>`;
  }

  if (sheetId === 'decks') {
    // Sheet 3: TRUE 1:1 Fabrication Templates (Pump Plate 320x150, PVC Plate 320x150, Gland 294x86, U-Plate 45x25)
    const W = 710, H = 400;
    let body = '';
    const tieRods = getTieRodPositions();

    // 1. PUMP PLATE (320 x 150 mm) at (24, 28)
    const pdX = 24, pdY = 28;
    body += `<rect x="${pdX}" y="${pdY}" width="${M.plateW}" height="${M.plateD}" fill="#f8fafc" stroke="#0f172a" stroke-width="0.8"/>`;
    body += `<text x="${pdX + 4}" y="${pdY - 4}" font-size="5.2" font-weight="700" font-family="Inter, sans-serif" fill="#0f172a">1. RAIL 1 PUMP PLATE (320 × 150 × 3 mm FLAT) — 20× Ø30 + 40× Ø3.5 + 4× Ø6.5 M6 RODS</text>`;
    for (let r = 0; r < M.pumpRows; r++) {
      for (let c = 0; c < M.pumpCols; c++) {
        const p = getPumpWorldPos(c, r);
        const cx = pdX + M.plateW / 2 + p.x;
        const cy = pdY + (p.z - zRear);
        body += `<circle cx="${cx}" cy="${cy}" r="15.0" fill="none" stroke="#1d4ed8" stroke-width="0.6"/>`;
        [-24.25, 24.25].forEach((dx) => {
          body += `<circle cx="${cx + dx}" cy="${cy}" r="1.75" fill="none" stroke="#0f172a" stroke-width="0.5"/>`;
        });
        if (showC) {
          body += `<line x1="${cx - 17}" y1="${cy}" x2="${cx + 17}" y2="${cy}" stroke="#ef4444" stroke-width="0.25"/>`;
          body += `<line x1="${cx}" y1="${cy - 17}" x2="${cx}" y2="${cy + 17}" stroke="#ef4444" stroke-width="0.25"/>`;
        }
      }
    }
    tieRods.forEach((tr) => {
      const cx = pdX + M.plateW / 2 + tr.x, cy = pdY + tr.lz;
      body += `<circle cx="${cx}" cy="${cy}" r="${M.tieRodHoleD / 2}" fill="#dcfce7" stroke="#15803d" stroke-width="0.65"/>`;
    });
    if (showD) {
      body += svgDimH(pdX, pdX + M.plateW, pdY + M.plateD, '320.0', 11);
      body += svgDimV(pdX, pdY, pdY + M.plateD, '150.0', -11);
    }

    // 2. PVC COLUMN PLATE (320 x 150 mm) at (366, 28)
    const vdX = 366, vdY = 28;
    body += `<rect x="${vdX}" y="${vdY}" width="${M.plateW}" height="${M.plateD}" fill="#f8fafc" stroke="#0f172a" stroke-width="0.8"/>`;
    body += `<text x="${vdX + 4}" y="${vdY - 4}" font-size="5.2" font-weight="700" font-family="Inter, sans-serif" fill="#0f172a">2. RAIL 2 PVC COLUMN PLATE (320 × 150 × 3 mm FLAT) — 10× Ø34 + 10× Ø6.5 + 4× Ø6.5 M6 RODS</text>`;
    wells.forEach((w) => {
      const cx = vdX + M.plateW / 2 + w.x;
      const cy = vdY + (w.z - zRear);
      body += `<circle cx="${cx}" cy="${cy}" r="17.0" fill="#e0f2fe" stroke="#0369a1" stroke-width="0.7"/>`;
      body += `<circle cx="${cx + 21}" cy="${cy}" r="3.25" fill="none" stroke="#b45309" stroke-width="0.6"/>`;
      body += `<text x="${cx}" y="${cy + 1.8}" text-anchor="middle" font-size="5.0" font-weight="700" font-family="JetBrains Mono, monospace" fill="#0f172a">U${w.unitIdx + 1}</text>`;
      if (showC) {
        body += `<line x1="${cx - 20}" y1="${cy}" x2="${cx + 27}" y2="${cy}" stroke="#ef4444" stroke-width="0.25"/>`;
        body += `<line x1="${cx}" y1="${cy - 20}" x2="${cx}" y2="${cy + 20}" stroke="#ef4444" stroke-width="0.25"/>`;
      }
    });
    tieRods.forEach((tr) => {
      const cx = vdX + M.plateW / 2 + tr.x, cy = vdY + tr.lz;
      body += `<circle cx="${cx}" cy="${cy}" r="${M.tieRodHoleD / 2}" fill="#dcfce7" stroke="#15803d" stroke-width="0.65"/>`;
    });
    if (showD) {
      body += svgDimH(vdX, vdX + M.plateW, vdY + M.plateD, '320.0', 11);
      body += svgDimV(vdX + M.plateW, vdY, vdY + M.plateD, '150.0', 11);
    }

    // 3. BOTTOM GLAND BULKHEAD PLATE (294 x 86 mm) at (24, 224)
    const glX = 24, glY = 224;
    body += `<rect x="${glX}" y="${glY}" width="${M.glandW}" height="${M.glandD}" fill="#f8fafc" stroke="#0f172a" stroke-width="0.8"/>`;
    body += `<text x="${glX + 4}" y="${glY - 4}" font-size="5.5" font-weight="700" font-family="Inter, sans-serif" fill="#0f172a">3. BOTTOM GLAND BULKHEAD (294 × 86 mm) — 20× Ø8.5 BARBS + 3× Ø14 CABLES</text>`;
    for (let i = 0; i < M.units; i++) {
      const pIn = getGlandPortPos(i, 'IN'), pOut = getGlandPortPos(i, 'OUT');
      const ix = glX + M.glandW / 2 + pIn.x, iy = glY + M.glandD / 2 + (pIn.z - M.glandCenterZ);
      const ox2 = glX + M.glandW / 2 + pOut.x, oy2 = glY + M.glandD / 2 + (pOut.z - M.glandCenterZ);
      body += `<circle cx="${ix}" cy="${iy}" r="4.25" fill="none" stroke="#10b981" stroke-width="0.65"/>`;
      body += `<text x="${ix}" y="${iy + 8}" text-anchor="middle" font-size="3.6" font-family="JetBrains Mono, monospace" fill="#047857">IN${i+1}</text>`;
      body += `<circle cx="${ox2}" cy="${oy2}" r="4.25" fill="none" stroke="#f59e0b" stroke-width="0.65"/>`;
      body += `<text x="${ox2}" y="${oy2 + 8}" text-anchor="middle" font-size="3.6" font-family="JetBrains Mono, monospace" fill="#b45309">OT${i+1}</text>`;
    }
    [-14, 0, 14].forEach((ux) => {
      const cx = glX + M.glandW / 2 + ux, cy = glY + M.glandD / 2 - 32;
      body += `<circle cx="${cx}" cy="${cy}" r="6.5" fill="none" stroke="#0f172a" stroke-width="0.7"/>`;
    });
    if (showD) {
      body += svgDimH(glX, glX + M.glandW, glY + M.glandD, '294.0', 11);
      body += svgDimV(glX, glY, glY + M.glandD, '86.0', -11);
    }

    // 4. U-SHAPED PVC FLOAT PLATE (45 x 25 mm) at (368, 240) — 1:1
    const upX = 368, upY = 240;
    body += `<text x="${upX}" y="${upY - 17}" font-size="5.5" font-weight="700" font-family="Inter, sans-serif" fill="#0f172a">4. U-PVC FLOAT PLATE (45 × 25 × 4.5 mm, QTY 10)</text>`;
    // Profile: X in [0..45], Y in [0..25], M10 center at (12.5, 12.5), M6 at (33.5, 12.5)
    body += `<path d="M ${upX} ${upY + 9.3} L ${upX} ${upY} L ${upX + 45} ${upY} L ${upX + 45} ${upY + 25} L ${upX} ${upY + 25} L ${upX} ${upY + 15.7} L ${upX + 8.3} ${upY + 15.7} A 5.25 5.25 0 1 0 ${upX + 8.3} ${upY + 9.3} Z" fill="#fef3c7" stroke="#0f172a" stroke-width="0.75"/>`;
    body += `<circle cx="${upX + 33.5}" cy="${upY + 12.5}" r="3.25" fill="#ffffff" stroke="#0f172a" stroke-width="0.65"/>`;
    if (showD) {
      body += svgDimH(upX, upX + 45, upY + 25, '45.0', 10);
      body += svgDimV(upX + 45, upY, upY + 25, '25.0', 10);
      body += svgDimH(upX + 12.5, upX + 33.5, upY, '21.0', -8);
    }

    // 100 mm Calibration Bar
    body += `<rect x="24" y="366" width="100" height="4" fill="#0f172a"/><text x="24" y="378" font-size="4.6" font-weight="700" font-family="JetBrains Mono, monospace" fill="#0f172a">1:1 SCALE CHECK: 100.0 mm</text>`;
    body += svgTitleBlock(W, H, 3, '1:1 DECK, GLAND & FLOAT TEMPLATES', 'SCALE 1:1');
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}mm" height="${H}mm" viewBox="0 0 ${W} ${H}">${defs}${body}</svg>`;
  }

  // Sheet 4: Barb Piping Schematic & Per-Unit Cut-List (420 x 297 mm A3)
  const W = 420, H = 297;
  let body = '';
  body += `<text x="16" y="20" font-size="6.5" font-weight="700" font-family="Inter, sans-serif" fill="#0f172a">BARB-JOINED FLUID LOOP SCHEMATIC (TYPICAL OF 10 IDENTICAL CHANNELS U1–U10)</text>`;

  // Clean Technical Schematic Flow Diagram
  const boxes = [
    { x: 16,  y: 30, w: 46, h: 24, t1: 'GLAND IN',   t2: '4mm Bulkhead', c: '#ecfdf5', s: '#059669' },
    { x: 76,  y: 30, w: 50, h: 24, t1: 'PUMP IN',    t2: 'Kamoer S10B',  c: '#eff6ff', s: '#2563eb' },
    { x: 140, y: 30, w: 48, h: 24, t1: 'EPT FLOW',   t2: 'Barbed Inline',c: '#f0f9ff', s: '#0284c7' },
    { x: 202, y: 26, w: 62, h: 32, t1: 'DN25 WELL',  t2: '4-G1/2-4 Barb + M10', c: '#fefce8', s: '#ca8a04' },
    { x: 278, y: 30, w: 50, h: 24, t1: 'PUMP OUT',   t2: 'Kamoer S10B',  c: '#eff6ff', s: '#2563eb' },
    { x: 342, y: 30, w: 56, h: 24, t1: 'GLAND OUT',  t2: '4mm Bulkhead', c: '#fffbeb', s: '#d97706' }
  ];
  boxes.forEach((b, i) => {
    body += `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="2" fill="${b.c}" stroke="${b.s}" stroke-width="0.7"/>`;
    body += `<text x="${b.x + b.w / 2}" y="${b.y + 10}" text-anchor="middle" font-size="4.4" font-weight="700" font-family="JetBrains Mono, monospace" fill="#0f172a">${b.t1}</text>`;
    body += `<text x="${b.x + b.w / 2}" y="${b.y + 17.5}" text-anchor="middle" font-size="3.4" font-family="JetBrains Mono, monospace" fill="#475569">${b.t2}</text>`;
    if (i < boxes.length - 1) {
      const nx = boxes[i + 1].x;
      body += `<line x1="${b.x + b.w}" y1="42" x2="${nx}" y2="42" stroke="#0f172a" stroke-width="0.7" marker-end="url(#arr)"/>`;
      body += `<text x="${(b.x + b.w + nx) / 2}" y="39" text-anchor="middle" font-size="2.8" font-family="JetBrains Mono, monospace" fill="#0369a1">BARB</text>`;
    }
  });

  // Per-Unit Cut-List & Hydraulic Table
  const tx = 16, ty = 72;
  body += `<rect x="${tx}" y="${ty}" width="388" height="162" fill="#ffffff" stroke="#0f172a" stroke-width="0.6"/>`;
  body += `<rect x="${tx}" y="${ty}" width="388" height="12" fill="#0f172a"/>`;
  body += `<text x="${tx + 4}" y="${ty + 8}" font-size="4.0" font-weight="700" font-family="JetBrains Mono, monospace" fill="#ffffff">UNIT  WELL(R,C)  INT-IN(mm)  INT-OUT(mm)  EXT-IN(mm)  EXT-OUT(mm)  90°BARBS  JOINERS  FILL ΔP(kPa)  FLOW(mL/m)</text>`;

  let sumIn = 0, sumOut = 0, sumExtIn = 0, sumExtOut = 0;
  routingData.units.forEach((rm, i) => {
    const su = sim.units[i];
    const ry = ty + 22 + i * 13.5;
    sumIn += rm.inLenMm; sumOut += rm.outLenMm; sumExtIn += rm.extInLenMm; sumExtOut += rm.extOutLenMm;
    if (i % 2 === 1) body += `<rect x="${tx + 0.5}" y="${ry - 9}" width="387" height="13.5" fill="#f8fafc"/>`;
    const colHex = '#' + UNIT_COLORS[i].toString(16).padStart(6, '0');
    body += `<circle cx="${tx + 7}" cy="${ry - 2}" r="2.2" fill="${colHex}"/>`;
    body += `<text x="${tx + 12}" y="${ry}" font-size="4.0" font-family="JetBrains Mono, monospace" fill="#0f172a">U${String(i + 1).padEnd(3)}  R${rm.wellRow}/C${rm.wellCol}      ${rm.inLenMm.toFixed(0).padStart(7)}     ${rm.outLenMm.toFixed(0).padStart(7)}     ${rm.extInLenMm.toFixed(0).padStart(7)}      ${rm.extOutLenMm.toFixed(0).padStart(7)}        ${String(rm.inElbows + rm.outElbows).padStart(4)}     ${String(rm.joiners).padStart(4)}       ${su.dpInKpa.toFixed(2).padStart(6)}       ${su.qInMlMin.toFixed(1).padStart(6)}</text>`;
  });

  const totMm = sumIn + sumOut + sumExtIn + sumExtOut;
  body += `
    <rect x="16" y="242" width="268" height="44" fill="#f0fdf4" stroke="#15803d" stroke-width="0.55"/>
    <text x="21" y="251" font-size="4.4" font-weight="700" font-family="JetBrains Mono, monospace" fill="#14532d">CUT-LIST &amp; BARB HARDWARE SUMMARY (${state.routeArch.toUpperCase()})</text>
    <text x="21" y="260" font-size="3.9" font-family="JetBrains Mono, monospace" fill="#0f172a">Internal Silicone: ${((sumIn + sumOut) / 1000).toFixed(2)} m  |  External Gland-to-Pump: ${((sumExtIn + sumExtOut) / 1000).toFixed(2)} m</text>
    <text x="21" y="268" font-size="3.9" font-family="JetBrains Mono, monospace" fill="#0f172a">Total Net Tubing: ${(totMm / 1000).toFixed(2)} m  |  Recommended Order (+15%): ${((totMm * 1.15) / 1000).toFixed(2)} m</text>
    <text x="21" y="276" font-size="3.9" font-family="JetBrains Mono, monospace" fill="#0369a1">Barbs: ${routingData.fittings.elbows90}× 90° Elbows, ${routingData.fittings.joinersStraight}× Straight Joiners, 10× 4-G1/2-4 Tees, 20× Bulkheads, 20× Springs</text>
  `;

  body += svgTitleBlock(W, H, 4, 'BARB PIPING SCHEMATIC & CUT-LIST', 'NTS / TABLE');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}mm" height="${H}mm" viewBox="0 0 ${W} ${H}">${defs}${body}</svg>`;
}

// Pure Client-Side AutoCAD R12 DXF Generator (exact millimeter coordinates)
function makeDxfWriter(singleLayer = null) {
  const out = [
    '0', 'SECTION', '2', 'HEADER',
    '9', '$ACADVER', '1', 'AC1009',
    '9', '$INSUNITS', '70', '4',
    '0', 'ENDSEC',
    '0', 'SECTION', '2', 'ENTITIES'
  ];
  const lyr = (layer) => singleLayer || layer;
  const addLine = (layer, x1, y1, x2, y2) => {
    out.push('0', 'LINE', '8', lyr(layer), '10', x1.toFixed(3), '20', y1.toFixed(3), '30', '0', '11', x2.toFixed(3), '21', y2.toFixed(3), '31', '0');
  };
  const addClosedPoly = (layer, pts) => {
    const L = lyr(layer);
    out.push('0', 'POLYLINE', '8', L, '66', '1', '70', '1', '10', '0', '20', '0', '30', '0');
    pts.forEach((p) => {
      out.push('0', 'VERTEX', '8', L, '10', p.x.toFixed(3), '20', p.y.toFixed(3), '30', '0');
      if (p.b) out.push('42', p.b.toFixed(6));
    });
    out.push('0', 'SEQEND', '8', L);
  };
  const addRect = (layer, x, y, w, h) => {
    addClosedPoly(layer, [
      { x, y },
      { x: x + w, y },
      { x: x + w, y: y + h },
      { x, y: y + h }
    ]);
  };
  const addCircle = (layer, cx, cy, r) => {
    out.push('0', 'CIRCLE', '8', lyr(layer), '10', cx.toFixed(3), '20', cy.toFixed(3), '30', '0', '40', r.toFixed(3));
  };
  const addText = (layer, x, y, h, txt) => {
    if (singleLayer) return; // Laser-cut DXFs exclude all text/annotations
    out.push('0', 'TEXT', '8', lyr(layer), '10', x.toFixed(3), '20', y.toFixed(3), '30', '0', '40', h.toFixed(2), '1', txt);
  };
  const finish = () => {
    out.push('0', 'ENDSEC', '0', 'EOF');
    return out.join('\n');
  };
  return { addLine, addClosedPoly, addRect, addCircle, addText, finish };
}

function addUPlateContour(d, ox, oy) {
  // 45 x 25 mm U-slotted float plate matching SVG profile (M10 slot centered at 12.5, 12.5, R=5.25)
  // Slot throat width = 6.4 mm (y = 9.3 .. 15.7) joining circle at x = 8.3
  const dx = 12.5 - 8.3;
  const dy = 12.5 - 9.3;
  const halfAng = Math.PI - Math.atan2(dy, dx);
  const bulge = Math.tan(halfAng / 2); // > 0 CCW arc around the right side of the M10 circle
  d.addClosedPoly('OUTLINE', [
    { x: ox, y: oy + 9.3 },
    { x: ox, y: oy },
    { x: ox + 45.0, y: oy },
    { x: ox + 45.0, y: oy + 25.0 },
    { x: ox, y: oy + 25.0 },
    { x: ox, y: oy + 15.7 },
    { x: ox + 8.3, y: oy + 15.7, b: -bulge },
    { x: ox + 8.3, y: oy + 9.3 }
  ]);
  d.addCircle('HOLES', ox + 33.5, oy + 12.5, 3.25);
}

// Single-part, Ferracut/laser-ready DXF (1:1 mm, single CUT layer, closed contours, zero text/centerlines)
export function generateLaserDxf(partId) {
  const d = makeDxfWriter('CUT');
  const { wells } = getPvcWellsLayout();
  const zRear = getPlateRearZ();
  const tieRods = getTieRodPositions();

  if (partId === 'pump_plate') {
    d.addRect('CUT', 0, 0, M.plateW, M.plateD);
    for (let r = 0; r < M.pumpRows; r++) {
      for (let c = 0; c < M.pumpCols; c++) {
        const p = getPumpWorldPos(c, r);
        const cx = M.plateW / 2 + p.x, cy = p.z - zRear;
        d.addCircle('CUT', cx, cy, 15.0);
        d.addCircle('CUT', cx - 24.25, cy, 1.75);
        d.addCircle('CUT', cx + 24.25, cy, 1.75);
      }
    }
    tieRods.forEach((tr) => d.addCircle('CUT', M.plateW / 2 + tr.x, tr.lz, M.tieRodHoleD / 2));
  } else if (partId === 'pvc_plate') {
    d.addRect('CUT', 0, 0, M.plateW, M.plateD);
    wells.forEach((w) => {
      const cx = M.plateW / 2 + w.x, cy = w.z - zRear;
      d.addCircle('CUT', cx, cy, 17.0);
      d.addCircle('CUT', cx + 21.0, cy, 3.25);
    });
    tieRods.forEach((tr) => d.addCircle('CUT', M.plateW / 2 + tr.x, tr.lz, M.tieRodHoleD / 2));
  } else if (partId === 'gland_plate') {
    d.addRect('CUT', 0, 0, M.glandW, M.glandD);
    for (let i = 0; i < M.units; i++) {
      const pIn = getGlandPortPos(i, 'IN'), pOut = getGlandPortPos(i, 'OUT');
      d.addCircle('CUT', M.glandW / 2 + pIn.x, M.glandD / 2 + (pIn.z - M.glandCenterZ), 4.25);
      d.addCircle('CUT', M.glandW / 2 + pOut.x, M.glandD / 2 + (pOut.z - M.glandCenterZ), 4.25);
    }
    [-14, 0, 14].forEach((ux) => d.addCircle('CUT', M.glandW / 2 + ux, M.glandD / 2 - 32, 6.5));
  } else if (partId === 'float_u_plate') {
    addUPlateContour(d, 0, 0);
  } else if (partId === 'backplate') {
    d.addRect('CUT', 0, 0, M.galvW, M.galvH);
    getBackplateHoles().forEach((h) => d.addCircle('CUT', h.x, h.y, h.d / 2));
  }
  return d.finish();
}

export function generateDxfForSheet(sheetId) {
  const d = makeDxfWriter(null);
  const { wells } = getPvcWellsLayout();
  const zRear = getPlateRearZ();
  const tieRods = getTieRodPositions();

  if (sheetId === 'backplate') {
    d.addRect('OUTLINE', 0, 0, M.galvW, M.galvH);
    d.addText('TEXT', 5, M.galvH + 8, 6, `ELDON BACKPLATE 350x470mm (R1=${state.rail1Y}, R2=${state.rail2Y}, R3=${state.rail3Y})`);
    getBackplateHoles().forEach((h) => {
      d.addCircle('HOLES', h.x, h.y, h.d / 2);
      d.addLine('CENTERLINES', h.x - h.d, h.y, h.x + h.d, h.y);
      d.addLine('CENTERLINES', h.x, h.y - h.d, h.x, h.y + h.d);
      d.addText('TEXT', h.x + h.d / 2 + 2, h.y + 1, 3.5, `${h.id} D${h.d}`);
    });
  } else if (sheetId === 'decks') {
    // Pump Plate (320 x 150 mm) at (0, 200)
    d.addRect('OUTLINE', 0, 200, M.plateW, M.plateD);
    d.addText('TEXT', 0, 356, 6, 'PUMP PLATE 320x150x3mm FLAT');
    for (let r = 0; r < M.pumpRows; r++) {
      for (let c = 0; c < M.pumpCols; c++) {
        const p = getPumpWorldPos(c, r);
        const cx = M.plateW / 2 + p.x, cy = 200 + (p.z - zRear);
        d.addCircle('HOLES', cx, cy, 15.0);
        d.addCircle('HOLES', cx - 24.25, cy, 1.75);
        d.addCircle('HOLES', cx + 24.25, cy, 1.75);
      }
    }
    tieRods.forEach((tr) => d.addCircle('HOLES', M.plateW / 2 + tr.x, 200 + tr.lz, M.tieRodHoleD / 2));

    // PVC Column Plate (320 x 150 mm) at (360, 200)
    d.addRect('OUTLINE', 360, 200, M.plateW, M.plateD);
    d.addText('TEXT', 360, 356, 6, 'PVC COLUMN PLATE 320x150x3mm FLAT');
    wells.forEach((w) => {
      const cx = 360 + M.plateW / 2 + w.x, cy = 200 + (w.z - zRear);
      d.addCircle('HOLES', cx, cy, 17.0);
      d.addCircle('HOLES', cx + 21.0, cy, 3.25);
      d.addText('TEXT', cx - 4, cy - 2, 4, `U${w.unitIdx + 1}`);
    });
    tieRods.forEach((tr) => d.addCircle('HOLES', 360 + M.plateW / 2 + tr.x, 200 + tr.lz, M.tieRodHoleD / 2));

    // Gland bulkhead at (0, 40)
    d.addRect('OUTLINE', 0, 40, M.glandW, M.glandD);
    d.addText('TEXT', 0, 132, 6, 'GLAND BULKHEAD 294x86mm');
    for (let i = 0; i < M.units; i++) {
      const pIn = getGlandPortPos(i, 'IN'), pOut = getGlandPortPos(i, 'OUT');
      d.addCircle('HOLES', M.glandW / 2 + pIn.x, 40 + M.glandD / 2 + (pIn.z - M.glandCenterZ), 4.25);
      d.addCircle('HOLES', M.glandW / 2 + pOut.x, 40 + M.glandD / 2 + (pOut.z - M.glandCenterZ), 4.25);
    }
    [-14, 0, 14].forEach((ux) => d.addCircle('HOLES', M.glandW / 2 + ux, 40 + M.glandD / 2 - 32, 6.5));

    // U-Plate at (360, 40) — exact U-slot closed contour!
    addUPlateContour(d, 360, 40);
    d.addText('TEXT', 360, 70, 5, 'U-FLOAT PLATE 45x25mm');
  } else {
    // GA Front + Side exact 1:1 millimeter elevation
    d.addRect('OUTLINE', 0, 0, M.encW, M.encH);
    d.addRect('OUTLINE', 460, 0, M.encD, M.encH);
    [state.rail1Y, state.rail2Y, state.rail3Y].forEach((ry) => {
      d.addRect('RAILS', 10, ry - 17.5, M.railLen, 35);
    });
    d.addRect('DECKS', (M.encW - M.plateW) / 2, state.rail1Y - 12, M.plateW, M.plateT);
    d.addRect('DECKS', (M.encW - M.plateW) / 2, state.rail2Y - 22, M.plateW, M.plateT);
    d.addRect('DECKS', 460 + zRear, state.rail1Y - 12, M.plateD, M.plateT);
    d.addRect('DECKS', 460 + zRear, state.rail2Y - 22, M.plateD, M.plateT);
    d.addText('TEXT', 0, M.encH + 12, 8, `ELDON MAS0504021R1021 GA (${state.routeArch.toUpperCase()})`);
  }

  return d.finish();
}

export function generateCutListCsv() {
  const lines = ['Section,Item,Spec_or_Unit,Qty_or_IN_mm,Unit_or_OUT_mm,Ext_IN_mm,Ext_OUT_mm,Elbows90,Joiners,Fill_dP_kPa'];
  routingData.units.forEach((rm, i) => {
    const su = sim.units[i];
    lines.push(`TubeCut,U${i + 1},Row${rm.wellRow}_Col${rm.wellCol},${rm.inLenMm.toFixed(1)},${rm.outLenMm.toFixed(1)},${rm.extInLenMm.toFixed(1)},${rm.extOutLenMm.toFixed(1)},${rm.inElbows + rm.outElbows},${rm.joiners},${su.dpInKpa.toFixed(2)}`);
  });
  getBomItems().forEach((b) => {
    lines.push(`BOM,"${b.name.replace(/"/g, '""')}","${b.spec.replace(/"/g, '""')}",${b.qty},${b.unit},,,,,`);
  });
  return lines.join('\n');
}

export function downloadFile(filename, content, mime = 'text/plain') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function renderActiveDrawing() {
  const host = document.getElementById('drawing-svg-host');
  if (!host) return;
  host.innerHTML = buildDrawingSvg(state.activeSheet);
  const svg = host.querySelector('svg');
  if (svg) {
    svg.style.maxWidth = state.drwZoom === 1.0 ? '96%' : 'none';
    svg.style.maxHeight = state.drwZoom === 1.0 ? '94%' : 'none';
    svg.style.transform = `scale(${state.drwZoom})`;
  }
  document.getElementById('drw-zoom-lbl').textContent = `${Math.round(state.drwZoom * 100)}%`;
}
