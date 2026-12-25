#!/usr/bin/env node
/**
 * Generates clean, Ferracut-ready 1:1 millimeter DXF files into cad/ferracut/
 * - Single layer: CUT
 * - AutoCAD R12 (AC1009), $INSUNITS = 4 (mm)
 * - Closed POLYLINE outer contours (flag 70 = 1)
 * - CIRCLE entities for internal holes
 * - Zero TEXT, zero CENTERLINES, zero duplicate entities
 *
 * Run: node scripts/export-ferracut-dxf.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { M } from '../src/config/constants.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../cad/ferracut');
fs.mkdirSync(outDir, { recursive: true });

function makeDxf() {
  const out = [
    '0', 'SECTION', '2', 'HEADER',
    '9', '$ACADVER', '1', 'AC1009',
    '9', '$INSUNITS', '70', '4',
    '0', 'ENDSEC',
    '0', 'SECTION', '2', 'ENTITIES'
  ];
  const addClosedPoly = (pts) => {
    out.push('0', 'POLYLINE', '8', 'CUT', '66', '1', '70', '1', '10', '0', '20', '0', '30', '0');
    for (const p of pts) {
      out.push('0', 'VERTEX', '8', 'CUT', '10', p.x.toFixed(3), '20', p.y.toFixed(3), '30', '0');
      if (p.b) out.push('42', p.b.toFixed(6));
    }
    out.push('0', 'SEQEND', '8', 'CUT');
  };
  const addRect = (w, h) => addClosedPoly([
    { x: 0, y: 0 },
    { x: w, y: 0 },
    { x: w, y: h },
    { x: 0, y: h }
  ]);
  const addCircle = (cx, cy, r) => {
    out.push('0', 'CIRCLE', '8', 'CUT', '10', cx.toFixed(3), '20', cy.toFixed(3), '30', '0', '40', r.toFixed(3));
  };
  const finish = () => {
    out.push('0', 'ENDSEC', '0', 'EOF');
    return out.join('\n') + '\n';
  };
  return { addClosedPoly, addRect, addCircle, finish };
}

const tieRods = [
  { x: -M.tieRodX, y: M.tieRodZRear },
  { x:  M.tieRodX, y: M.tieRodZRear },
  { x: -M.tieRodX, y: M.tieRodZFront },
  { x:  M.tieRodX, y: M.tieRodZFront }
];

// 1. Pump Plate (320 x 150 mm) — qty 1
{
  const d = makeDxf();
  d.addRect(M.plateW, M.plateD);
  for (let r = 0; r < M.pumpRows; r++) {
    for (let c = 0; c < M.pumpCols; c++) {
      const cx = M.plateW / 2 + (c - (M.pumpCols - 1) / 2) * M.pumpPitchX;
      const cy = 22.0 + r * M.pumpPitchZ;
      d.addCircle(cx, cy, 15.0);
      d.addCircle(cx - 24.25, cy, 1.75);
      d.addCircle(cx + 24.25, cy, 1.75);
    }
  }
  for (const tr of tieRods) {
    d.addCircle(M.plateW / 2 + tr.x, tr.y, M.tieRodHoleD / 2);
  }
  fs.writeFileSync(path.join(outDir, 'pump_plate_320x150.dxf'), d.finish());
}

// 2. PVC Column Plate (320 x 150 mm) — qty 1
{
  const d = makeDxf();
  d.addRect(M.plateW, M.plateD);
  const rowDefs = [
    { xs: [-96, -32, 32, 96], y: 27.0 },
    { xs: [-88, -24, 40, 104], y: 75.0 },
    { xs: [-40, 40], y: 123.0 }
  ];
  for (const rd of rowDefs) {
    for (const wx of rd.xs) {
      const cx = M.plateW / 2 + wx;
      const cy = rd.y;
      d.addCircle(cx, cy, 17.0);
      d.addCircle(cx + 21.0, cy, 3.25);
    }
  }
  for (const tr of tieRods) {
    d.addCircle(M.plateW / 2 + tr.x, tr.y, M.tieRodHoleD / 2);
  }
  fs.writeFileSync(path.join(outDir, 'pvc_column_plate_320x150.dxf'), d.finish());
}

// 3. Bottom Gland Bulkhead Plate (294 x 86 mm) — qty 1 (optional)
{
  const d = makeDxf();
  d.addRect(M.glandW, M.glandD);
  for (let u = 0; u < M.units; u++) {
    const col = u % 5, row = Math.floor(u / 5);
    const zOff = -16 + row * 28;
    d.addCircle(M.glandW / 2 + (-132 + col * 22), M.glandD / 2 + zOff, 4.25);
    d.addCircle(M.glandW / 2 + (44 + col * 22),   M.glandD / 2 + zOff, 4.25);
  }
  for (const ux of [-14, 0, 14]) {
    d.addCircle(M.glandW / 2 + ux, M.glandD / 2 - 32, 6.5);
  }
  fs.writeFileSync(path.join(outDir, 'gland_bulkhead_294x86.dxf'), d.finish());
}

// 4. U-Slotted Float Plate (45 x 25 mm) — qty 10 (optional)
{
  const d = makeDxf();
  const dx = 12.5 - 8.3;
  const dy = 12.5 - 9.3;
  const halfAng = Math.PI - Math.atan2(dy, dx);
  const bulge = Math.tan(halfAng / 2);
  d.addClosedPoly([
    { x: 0,    y: 9.3 },
    { x: 0,    y: 0 },
    { x: 45.0, y: 0 },
    { x: 45.0, y: 25.0 },
    { x: 0,    y: 25.0 },
    { x: 0,    y: 15.7 },
    { x: 8.3,  y: 15.7, b: bulge },
    { x: 8.3,  y: 9.3 }
  ]);
  d.addCircle(33.5, 12.5, 3.25);
  fs.writeFileSync(path.join(outDir, 'float_u_plate_45x25.dxf'), d.finish());
}

console.log(`Generated Ferracut-ready DXFs in ${outDir}`);
