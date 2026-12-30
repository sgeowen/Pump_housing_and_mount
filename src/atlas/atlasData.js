/**
 * Unified 5-Tier Engineering Atlas Data Registry (66 Nodes: L4 -> L3 -> L2 -> L1 -> L0)
 * Also includes exact Ferracut-ready 1:1 mm R12 DXF generation matching export-ferracut-dxf.mjs.
 */

import { HIGH_TIER_NODES } from './atlasDataHigh.js';
import { L0_COMPONENTS_A } from './atlasDataComponentsA.js';
import { L0_COMPONENTS_B } from './atlasDataComponentsB.js';

export const TIER_META = {
  4: {
    code: 'L4',
    short: 'Groups⁴ · Plant',
    label: 'L4 · Complete Plant System',
    chain: 'Groups of Groups of Groups of Groups',
    badgeClass: 'tier-4',
    color: '#0369a1'
  },
  3: {
    code: 'L3',
    short: 'Groups³ · Stations',
    label: 'L3 · Enclosure & Station Systems',
    chain: 'Groups of Groups of Groups',
    badgeClass: 'tier-3',
    color: '#0284c7'
  },
  2: {
    code: 'L2',
    short: 'Groups² · Decks',
    label: 'L2 · Functional Sub-Assemblies',
    chain: 'Groups of Groups',
    badgeClass: 'tier-2',
    color: '#0d9488'
  },
  1: {
    code: 'L1',
    short: 'Groups¹ · Clusters',
    label: 'L1 · Component Groups',
    chain: 'Groups of Components',
    badgeClass: 'tier-1',
    color: '#b45309'
  },
  0: {
    code: 'L0',
    short: 'Components',
    label: 'L0 · Individual Components',
    chain: 'Single Component in Isolation',
    badgeClass: 'tier-0',
    color: '#334155'
  }
};

export const ATLAS_NODES = [
  ...HIGH_TIER_NODES,
  ...L0_COMPONENTS_A,
  ...L0_COMPONENTS_B
];

export const ATLAS_BY_ID = Object.fromEntries(ATLAS_NODES.map((n) => [n.id, n]));

export function getAncestors(id) {
  const trail = [];
  let cur = ATLAS_BY_ID[id];
  while (cur) {
    trail.unshift(cur);
    cur = cur.parentId ? ATLAS_BY_ID[cur.parentId] : null;
  }
  return trail;
}

export function getDirectChildren(id) {
  const node = ATLAS_BY_ID[id];
  if (!node || !node.childrenIds) return [];
  return node.childrenIds.map((cid) => ATLAS_BY_ID[cid]).filter(Boolean);
}

export function getDescendantLeaves(id) {
  const node = ATLAS_BY_ID[id];
  if (!node) return [];
  if (node.tier === 0) return [node];
  const leaves = [];
  const walk = (n) => {
    if (n.tier === 0) {
      leaves.push(n);
      return;
    }
    (n.childrenIds || []).forEach((cid) => {
      if (ATLAS_BY_ID[cid]) walk(ATLAS_BY_ID[cid]);
    });
  };
  walk(node);
  return leaves;
}

export function getSiblingNodes(id) {
  const node = ATLAS_BY_ID[id];
  if (!node || !node.parentId) return [];
  const parent = ATLAS_BY_ID[node.parentId];
  if (!parent) return [];
  return parent.childrenIds.map((cid) => ATLAS_BY_ID[cid]).filter(Boolean);
}

export function getAtlasStats() {
  const byTier = { 4: 0, 3: 0, 2: 0, 1: 0, 0: 0 };
  let totalAlts = 0;
  ATLAS_NODES.forEach((n) => {
    byTier[n.tier]++;
    totalAlts += (n.alternatives || []).length;
  });
  return { total: ATLAS_NODES.length, byTier, totalAlts };
}

// =========================================================================
// Exact Ferracut-Ready 1:1 mm R12 DXF Generator (Matches export-ferracut-dxf.mjs)
// =========================================================================
export const DXF_CATALOG = {
  pump:   { filename: 'ferracut_pump_plate_320x150.dxf',          label: 'Pump Plate 320×150 (Qty 1 · 60 holes)' },
  pvc:    { filename: 'ferracut_pvc_column_plate_320x150_qty2.dxf', label: 'PVC Collar Plate 320×150 (Qty 2 · 24 holes)' },
  gland:  { filename: 'ferracut_gland_bulkhead_294x86.dxf',       label: 'Gland Bulkhead 294×86 (Qty 1 · 23 holes)' },
  uplate: { filename: 'ferracut_float_u_plate_45x25_qty10.dxf',   label: 'Float U-Plate 45×25 (Qty 10 · CW Arc)' }
};

export function generateFerracutDxf(partKey) {
  const out = [
    '0', 'SECTION', '2', 'HEADER',
    '9', '$ACADVER', '1', 'AC1009',
    '9', '$INSUNITS', '70', '4',
    '0', 'ENDSEC', '0', 'SECTION', '2', 'ENTITIES'
  ];
  const poly = (pts) => {
    out.push('0', 'POLYLINE', '8', 'CUT', '66', '1', '70', '1', '10', '0', '20', '0', '30', '0');
    pts.forEach((p) => {
      out.push('0', 'VERTEX', '8', 'CUT', '10', p.x.toFixed(3), '20', p.y.toFixed(3), '30', '0');
      if (p.b) out.push('42', p.b.toFixed(6));
    });
    out.push('0', 'SEQEND', '8', 'CUT');
  };
  const rect = (w, h) => poly([{ x: 0, y: 0 }, { x: w, y: 0 }, { x: w, y: h }, { x: 0, y: h }]);
  const circ = (cx, cy, r) => out.push('0', 'CIRCLE', '8', 'CUT', '10', cx.toFixed(3), '20', cy.toFixed(3), '30', '0', '40', r.toFixed(3));

  if (partKey === 'pump') {
    rect(320, 150);
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 5; c++) {
        const cx = 160 + (c - 2) * 58.0;
        const cy = 22.0 + r * 34.0;
        circ(cx, cy, 15.0);
        circ(cx - 24.25, cy, 1.75);
        circ(cx + 24.25, cy, 1.75);
      }
    }
  } else if (partKey === 'pvc') {
    rect(320, 150);
    [
      { xs: [-96, -32, 32, 96], y: 27.0 },
      { xs: [-88, -24, 40, 104], y: 75.0 },
      { xs: [-40, 40], y: 123.0 }
    ].forEach((rd) => {
      rd.xs.forEach((wx) => {
        circ(160 + wx, rd.y, 17.0);
        circ(160 + wx + 21.0, rd.y, 3.25);
      });
    });
    [[-148, 12], [148, 12], [-148, 138], [148, 138]].forEach(([tx, ty]) => circ(160 + tx, ty, 3.25));
  } else if (partKey === 'gland') {
    rect(294, 86);
    for (let u = 0; u < 10; u++) {
      const col = u % 5, row = Math.floor(u / 5);
      const zOff = -16 + row * 28;
      circ(147 + (-132 + col * 22), 43 + zOff, 4.25);
      circ(147 + (44 + col * 22),   43 + zOff, 4.25);
    }
    [-14, 0, 14].forEach((ux) => circ(147 + ux, 43 - 32, 6.5));
  } else if (partKey === 'uplate') {
    const halfAng = Math.PI - Math.atan2(12.5 - 9.3, 12.5 - 8.3);
    const bulge = Math.tan(halfAng / 2);
    poly([
      { x: 0, y: 9.3 }, { x: 0, y: 0 }, { x: 45, y: 0 }, { x: 45, y: 25 },
      { x: 0, y: 25 }, { x: 0, y: 15.7 }, { x: 8.3, y: 15.7, b: -bulge }, { x: 8.3, y: 9.3 }
    ]);
    circ(33.5, 12.5, 3.25);
  }
  out.push('0', 'ENDSEC', '0', 'EOF');
  return out.join('\n') + '\n';
}
