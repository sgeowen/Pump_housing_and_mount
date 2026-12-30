/**
 * Interactive 5-Tier Systems Engineering Atlas & 3D Isolation Modeller Controller
 * Powers Inspector (Dual Photo + Live 3D PBR Stage), 5-Tier Visual Map, and
 * Global Alternatives Decision Matrix across all 66 nodes (L4 -> L0).
 */

import {
  ATLAS_NODES,
  ATLAS_BY_ID,
  TIER_META,
  DXF_CATALOG,
  getAncestors,
  getDirectChildren,
  getDescendantLeaves,
  getSiblingNodes,
  getAtlasStats,
  generateFerracutDxf
} from './atlasData.js';
import { IsolationModeller } from './atlasViewer.js';

const RENDER_BASE = window.__ATLAS_RENDER_BASE__ || './assets/renders/';

const ui = {
  view: 'inspector',        // 'inspector' | 'map' | 'matrix'
  selectedId: 'L4-01',
  stageMode: window.innerWidth >= 1080 ? 'split' : 'photo', // 'split' | 'photo' | '3d'
  tierFilter: 'all',        // 'all' | '4' | '3' | '2' | '1' | '0'
  domainFilter: 'all',
  search: '',
  matrixSearch: '',
  matrixTier: 'all',
  theme: 'light',
  expanded: new Set(['L4-01', 'L3-01', 'L3-02', 'L3-03', 'L2-01', 'L2-02', 'L2-03', 'L2-04'])
};

let modeller = null;

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getRenderSrc(node) {
  if (window.__ATLAS_EMBED_IMAGES__ && window.__ATLAS_EMBED_IMAGES__[node.renderFile]) {
    return window.__ATLAS_EMBED_IMAGES__[node.renderFile];
  }
  return RENDER_BASE + node.renderFile;
}

function downloadDxf(partKey) {
  const info = DXF_CATALOG[partKey];
  if (!info) return;
  const text = generateFerracutDxf(partKey);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'application/dxf' }));
  a.download = info.filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1200);
}

// =========================================================================
// 1. Left 5-Tier Taxonomy Tree Renderer
// =========================================================================
function renderSidebarTree() {
  const host = document.getElementById('tree-list');
  const q = ui.search.trim().toLowerCase();
  const tf = ui.tierFilter;

  const matches = (n) => {
    const tierOk = tf === 'all' || String(n.tier) === tf;
    if (!tierOk) return false;
    if (!q) return true;
    const blob = `${n.id} ${n.title} ${n.subtitle} ${n.category} ${n.domain} ${n.material} ${(n.alternatives || []).map((a) => a.name).join(' ')}`.toLowerCase();
    return blob.includes(q);
  };

  const rows = [];
  if (q || tf !== 'all') {
    // Flat filtered list sorted highest tier -> lowest
    ATLAS_NODES.filter(matches).forEach((n) => rows.push({ node: n, depth: 0, flat: true }));
  } else {
    // Collapsible 5-tier hierarchy starting from L4-01
    const walk = (id, depth) => {
      const n = ATLAS_BY_ID[id];
      if (!n) return;
      rows.push({ node: n, depth, flat: false });
      if (n.childrenIds && n.childrenIds.length && ui.expanded.has(id)) {
        n.childrenIds.forEach((cid) => walk(cid, depth + 1));
      }
    };
    walk('L4-01', 0);
  }

  host.innerHTML = rows.map(({ node, depth, flat }) => {
    const hasKids = node.childrenIds && node.childrenIds.length > 0;
    const isExp = ui.expanded.has(node.id);
    const isSel = node.id === ui.selectedId;
    const pad = flat ? 8 : 8 + depth * 13;
    const tm = TIER_META[node.tier];
    return `
      <div class="tree-row ${isSel ? 'is-selected' : ''}" data-node-id="${node.id}" style="padding-left:${pad}px;">
        <button type="button" class="tree-exp ${hasKids && !flat ? '' : 'is-leaf'}" data-exp-id="${node.id}" aria-label="Toggle group">
          ${isExp ? '▾' : '▸'}
        </button>
        <img class="tree-thumb" src="${getRenderSrc(node)}" alt="" loading="lazy" />
        <div class="tree-meta">
          <div class="tree-top">
            <span class="tree-id ${tm.badgeClass}">${node.id}</span>
            <span class="tree-name">${esc(node.title)}</span>
          </div>
          <div class="tree-sub">${esc(node.qty)} · ${esc(node.domain)}</div>
        </div>
      </div>
    `;
  }).join('') || `<div style="padding:18px; text-align:center; color:var(--ink-muted); font-size:12.5px;">No matching components or groups.</div>`;

  document.getElementById('tree-count').textContent = `${rows.length} / ${ATLAS_NODES.length} shown`;

  host.querySelectorAll('.tree-exp').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.expId;
      if (ui.expanded.has(id)) ui.expanded.delete(id);
      else ui.expanded.add(id);
      renderSidebarTree();
    });
  });

  host.querySelectorAll('.tree-row').forEach((row) => {
    row.addEventListener('click', () => {
      selectNode(row.dataset.nodeId, true);
      closeDrawer();
    });
  });
}

// =========================================================================
// 2. Inspector View Renderer (Hero Dual Studio Stage + Dossier + Alternatives)
// =========================================================================
function renderScoreBars(scores) {
  const keys = [
    ['cost', 'Cost Value'],
    ['reliability', 'Reliability'],
    ['serviceability', 'Service'],
    ['compactness', 'Compactness'],
    ['durability', 'Durability']
  ];
  return keys.map(([k, lbl]) => {
    const v = scores[k] ?? 5;
    return `
      <div class="score-row">
        <span class="score-lbl">${lbl}</span>
        <div class="score-track"><div class="score-fill" style="width:${v * 10}%"></div></div>
        <span class="score-num">${v}/10</span>
      </div>
    `;
  }).join('');
}

function renderInspector() {
  const node = ATLAS_BY_ID[ui.selectedId] || ATLAS_NODES[0];
  const tm = TIER_META[node.tier];
  const ancestors = getAncestors(node.id);
  const children = getDirectChildren(node.id);
  const leaves = getDescendantLeaves(node.id);
  const siblings = getSiblingNodes(node.id);
  const sibIdx = siblings.findIndex((s) => s.id === node.id);

  // Flat prev/next across all 66 nodes
  const allIdx = ATLAS_NODES.findIndex((n) => n.id === node.id);
  const prevNode = allIdx > 0 ? ATLAS_NODES[allIdx - 1] : null;
  const nextNode = allIdx < ATLAS_NODES.length - 1 ? ATLAS_NODES[allIdx + 1] : null;

  const mainEl = document.getElementById('view-inspector');
  mainEl.innerHTML = `
    <!-- 5-Tier Breadcrumb -->
    <nav class="breadcrumb" aria-label="Hierarchy trail">
      ${ancestors.map((a, idx) => {
        const isLast = idx === ancestors.length - 1;
        const atm = TIER_META[a.tier];
        return `
          ${idx > 0 ? '<span>›</span>' : ''}
          <button type="button" class="crumb-btn ${isLast ? 'is-current' : ''}" data-jump="${a.id}">
            <span class="tree-id ${atm.badgeClass}">${a.id}</span>
            <span>${esc(a.title.length > 36 ? a.title.slice(0, 35) + '…' : a.title)}</span>
          </button>
        `;
      }).join('')}
    </nav>

    <!-- Node Header -->
    <header class="node-header">
      <div class="node-title-block">
        <div class="node-kicker">
          <span class="badge ${tm.badgeClass}">${tm.label}</span>
          <span class="badge badge-domain">${esc(node.domain)} · ${esc(node.category)}</span>
          <span class="badge badge-chain">${tm.chain}</span>
        </div>
        <h1 class="node-title">${esc(node.title)}</h1>
        <p class="node-subtitle">${esc(node.subtitle)}</p>
      </div>
      <div class="node-actions">
        ${node.dxfKey ? `<button type="button" class="btn btn-dxf" id="btn-dl-dxf">Download Ferracut DXF</button>` : ''}
        ${node.parentId ? `<button type="button" class="btn" data-jump="${node.parentId}">↑ Up to ${node.parentId}</button>` : ''}
        <a class="btn btn-primary" href="./core-cad.html${node.coreCadId ? '#' + node.coreCadId : ''}" target="_blank" rel="noopener">Open in Live Core 3D CAD ↗</a>
      </div>
    </header>

    <!-- Quick Engineering KPI Strip -->
    <div class="kpi-strip">
      <div class="kpi-cell"><div class="kpi-lbl">Metric Envelope</div><div class="kpi-val">${esc(node.dims)}</div></div>
      <div class="kpi-cell"><div class="kpi-lbl">BOM Quantity</div><div class="kpi-val">${esc(node.qty)}</div></div>
      <div class="kpi-cell"><div class="kpi-lbl">Material / Grade</div><div class="kpi-val">${esc(node.material)}</div></div>
      <div class="kpi-cell"><div class="kpi-lbl">Rig Coordinate Datum</div><div class="kpi-val">${esc(node.datum)}</div></div>
      <div class="kpi-cell"><div class="kpi-lbl">Est. Cost / Alternatives</div><div class="kpi-val">${esc(node.unitCostAud)} · ${(node.alternatives || []).length} options</div></div>
    </div>

    <!-- Dual Visual Studio Stage: High-Res Photorealistic Render + Interactive 3D Isolation Modeller -->
    <section class="stage-card">
      <div class="stage-toolbar">
        <div class="stage-mode-tabs" role="tablist">
          <button type="button" class="stage-tab ${ui.stageMode === 'split' ? 'is-active' : ''}" data-smode="split">Split Studio</button>
          <button type="button" class="stage-tab ${ui.stageMode === 'photo' ? 'is-active' : ''}" data-smode="photo">Photorealistic Render</button>
          <button type="button" class="stage-tab ${ui.stageMode === '3d' ? 'is-active' : ''}" data-smode="3d">3D Isolation Modeller</button>
        </div>
        <div class="stage-controls">
          <label class="explode-wrap" title="Explode sub-parts outward along assembly axes">
            <span>Explode</span>
            <input id="sl-explode" type="range" min="0" max="100" value="0" />
            <span id="val-explode">0%</span>
          </label>
          <button type="button" class="btn btn-sm" id="btn-xray">X-Ray</button>
          <button type="button" class="btn btn-sm is-active" id="btn-edges">CAD Edges</button>
          <button type="button" class="btn btn-sm" id="btn-dims">3D Dims</button>
          <button type="button" class="btn btn-sm" id="btn-spin">Turntable</button>
        </div>
      </div>

      <div id="stage-grid" class="stage-grid mode-${ui.stageMode}">
        <div class="pane-photo">
          <div class="pane-tag">${esc(node.renderSource)} · ${node.id}</div>
          <div class="photo-frame" id="photo-trigger" title="Click to open high-resolution studio lightbox">
            <img src="${getRenderSrc(node)}" alt="${esc(node.title)} photorealistic studio render" />
          </div>
          <button type="button" class="zoom-btn" id="btn-lightbox">Expand Hi-Res ⤢</button>
        </div>

        <div class="pane-3d">
          <div class="pane-tag">Interactive 3D PBR Modeller · Isolation View</div>
          <div id="canvas-host" class="canvas-host"></div>
          <div class="cam-bar">
            <div class="cam-group">
              <button type="button" class="cam-btn is-active" data-cam="iso">Iso</button>
              <button type="button" class="cam-btn" data-cam="front">Front</button>
              <button type="button" class="cam-btn" data-cam="side">Side</button>
              <button type="button" class="cam-btn" data-cam="top">Top</button>
              <button type="button" class="cam-btn" data-cam="rear">Rear</button>
            </div>
            <div id="cad-bounds-pill" class="dims-pill">Orbit · Scroll · Drag</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Child Hierarchy Breakdown (for L1-L4) OR Peer Components Strip (for L0) -->
    ${children.length ? `
      <section class="section">
        <div class="section-hdr">
          <h2>Contained ${TIER_META[node.tier - 1].label} (${children.length})</h2>
          <span class="section-meta">${leaves.length} total individual L0 components rolled up inside ${node.id}</span>
        </div>
        <div class="children-grid">
          ${children.map((ch) => `
            <button type="button" class="child-card" data-jump="${ch.id}">
              <div class="child-img-wrap">
                <img src="${getRenderSrc(ch)}" alt="${esc(ch.title)}" loading="lazy" />
                <span class="child-img-badge">${ch.id}</span>
              </div>
              <div class="child-body">
                <div class="child-title">${esc(ch.title)}</div>
                <div class="child-sub">${esc(ch.subtitle)}</div>
                <div class="child-foot">
                  <span>${esc(ch.qty)}</span>
                  <span>${(ch.alternatives || []).length} alternatives →</span>
                </div>
              </div>
            </button>
          `).join('')}
        </div>
      </section>
    ` : (siblings.length > 1 ? `
      <section class="section">
        <div class="section-hdr">
          <h2>Peer Components in ${esc(ATLAS_BY_ID[node.parentId]?.title || node.parentId)}</h2>
          <span class="section-meta">${sibIdx + 1} of ${siblings.length} components in group ${node.parentId}</span>
        </div>
        <div class="children-grid">
          ${siblings.map((sb) => `
            <button type="button" class="child-card" data-jump="${sb.id}" style="${sb.id === node.id ? 'border-color:var(--accent); box-shadow:0 0 0 1px var(--accent);' : ''}">
              <div class="child-img-wrap">
                <img src="${getRenderSrc(sb)}" alt="${esc(sb.title)}" loading="lazy" />
                <span class="child-img-badge">${sb.id}${sb.id === node.id ? ' · ACTIVE' : ''}</span>
              </div>
              <div class="child-body">
                <div class="child-title">${esc(sb.title)}</div>
                <div class="child-sub">${esc(sb.subtitle)}</div>
                <div class="child-foot"><span>${esc(sb.qty)}</span><span>${esc(sb.unitCostAud)}</span></div>
              </div>
            </button>
          `).join('')}
        </div>
      </section>
    ` : '')}

    <!-- Exact Details, Use Case, Specifications & DFM Notes -->
    <section class="section">
      <div class="section-hdr">
        <h2>Engineering Use Case, Exact Specifications &amp; Fabrication Notes</h2>
        <span class="section-meta">Strict Metric Datum · 1 unit = 1 mm</span>
      </div>
      <div class="details-grid">
        <div class="panel">
          <h3>Functional Use Case &amp; Mechanical Role</h3>
          <p class="use-case-text">${esc(node.useCase)}</p>
          ${(node.dfmNotes && node.dfmNotes.length) ? `
            <h3>DFM, Assembly &amp; Serviceability Notes</h3>
            <ul class="dfm-list">
              ${node.dfmNotes.map((note) => `<li>${esc(note)}</li>`).join('')}
            </ul>
          ` : ''}
        </div>
        <div class="panel">
          <h3>Locked Technical Specifications</h3>
          <table class="spec-table">
            <tbody>
              ${(node.specs || []).map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Alternatives Considered & Engineering Decision Matrix -->
    <section class="section">
      <div class="section-hdr">
        <h2>Alternatives Considered &amp; Trade-Off Analysis (${(node.alternatives || []).length} Options)</h2>
        <span class="section-meta">Evaluated at ${tm.code} (${tm.chain})</span>
      </div>
      <div class="alt-grid">
        ${(node.alternatives || []).map((alt) => `
          <article class="alt-card ${alt.selected ? 'is-selected' : ''}">
            <div class="alt-top">
              <div class="alt-name">${esc(alt.name)}</div>
              <span class="alt-pill ${alt.selected ? 'sel' : 'opt'}">${alt.selected ? 'SELECTED BASELINE' : 'ALTERNATIVE'}</span>
            </div>
            <div class="alt-cost">${esc(alt.costDelta)}</div>
            <div class="score-rows">${renderScoreBars(alt.scores || {})}</div>
            <div class="pros-cons">
              <ul class="pc-list">
                ${(alt.pros || []).map((p) => `<li class="pc-pro">${esc(p)}</li>`).join('')}
                ${(alt.cons || []).map((c) => `<li class="pc-con">${esc(c)}</li>`).join('')}
              </ul>
            </div>
            <div class="alt-verdict"><strong>Engineering Verdict:</strong> ${esc(alt.verdict)}</div>
          </article>
        `).join('')}
      </div>
    </section>

    <!-- Prev / Next Pager -->
    <div class="pager-bar">
      <div>
        ${prevNode ? `<button type="button" class="btn" data-jump="${prevNode.id}">← ${prevNode.id}: ${esc(prevNode.title.slice(0, 32))}</button>` : ''}
      </div>
      <div>
        ${nextNode ? `<button type="button" class="btn" data-jump="${nextNode.id}">${nextNode.id}: ${esc(nextNode.title.slice(0, 32))} →</button>` : ''}
      </div>
    </div>
  `;

  // Bind jump buttons
  mainEl.querySelectorAll('[data-jump]').forEach((el) => {
    el.addEventListener('click', () => selectNode(el.dataset.jump, true));
  });

  // Bind DXF button
  const dxfBtn = document.getElementById('btn-dl-dxf');
  if (dxfBtn) dxfBtn.addEventListener('click', () => downloadDxf(node.dxfKey));

  // Bind lightbox triggers
  const openLb = () => openLightbox(node);
  document.getElementById('photo-trigger')?.addEventListener('click', openLb);
  document.getElementById('btn-lightbox')?.addEventListener('click', openLb);

  // Mount or re-attach 3D PBR Isolation Modeller
  const host = document.getElementById('canvas-host');
  if (modeller) {
    modeller.dispose();
    modeller = null;
  }
  try {
    modeller = new IsolationModeller(host);
    modeller.setTheme(ui.theme === 'dark');
    const dims = modeller.loadNode(node.id);
    const pill = document.getElementById('cad-bounds-pill');
    if (pill) pill.textContent = `CAD Box: ${dims.w} × ${dims.h} × ${dims.d} mm`;
  } catch (err) {
    host.innerHTML = `<div style="display:grid;place-items:center;height:100%;padding:24px;color:var(--ink-muted);text-align:center;font-size:12.5px;">3D WebGL unavailable in this browser context.<br/>Photorealistic studio render remains active.</div>`;
  }

  // Bind Stage Mode tabs
  mainEl.querySelectorAll('[data-smode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.stageMode = btn.dataset.smode;
      mainEl.querySelectorAll('[data-smode]').forEach((b) => b.classList.toggle('is-active', b.dataset.smode === ui.stageMode));
      const sg = document.getElementById('stage-grid');
      sg.className = `stage-grid mode-${ui.stageMode}`;
      setTimeout(() => modeller?.resize(), 30);
    });
  });

  // Bind 3D Studio controls
  const slExp = document.getElementById('sl-explode');
  const valExp = document.getElementById('val-explode');
  slExp?.addEventListener('input', () => {
    const pct = parseInt(slExp.value, 10);
    valExp.textContent = `${pct}%`;
    modeller?.setExplode(pct / 100);
  });

  document.getElementById('btn-xray')?.addEventListener('click', (e) => {
    const next = !e.currentTarget.classList.contains('is-active');
    e.currentTarget.classList.toggle('is-active', next);
    modeller?.setXray(next);
  });
  document.getElementById('btn-edges')?.addEventListener('click', (e) => {
    const next = !e.currentTarget.classList.contains('is-active');
    e.currentTarget.classList.toggle('is-active', next);
    modeller?.setCadEdges(next);
  });
  document.getElementById('btn-dims')?.addEventListener('click', (e) => {
    const next = !e.currentTarget.classList.contains('is-active');
    e.currentTarget.classList.toggle('is-active', next);
    modeller?.setDimsVisible(next);
  });
  document.getElementById('btn-spin')?.addEventListener('click', (e) => {
    const next = !e.currentTarget.classList.contains('is-active');
    e.currentTarget.classList.toggle('is-active', next);
    modeller?.setAutoRotate(next);
  });

  mainEl.querySelectorAll('[data-cam]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mainEl.querySelectorAll('[data-cam]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      modeller?.setViewPreset(btn.dataset.cam, true);
    });
  });
}

// =========================================================================
// 3. 5-Tier Visual Systems Architecture Map View
// =========================================================================
function renderHierarchyMap() {
  const host = document.getElementById('view-map');
  const stats = getAtlasStats();
  const domains = ['all', 'System', 'Wet Cabinet', 'Dry Cabinet', 'External Mount'];

  host.innerHTML = `
    <div class="node-header">
      <div class="node-title-block">
        <div class="node-kicker">
          <span class="badge tier-4">5-TIER ARCHITECTURE</span>
          <span class="badge badge-chain">${stats.total} Nodes · ${stats.totalAlts} Evaluated Engineering Options</span>
        </div>
        <h1 class="node-title">5-Tier Systems Hierarchy Map (L4 → L0)</h1>
        <p class="node-subtitle">Every level from the complete wall-mounted plant (Groups⁴) down to each individual isolated fastener, plate, pump, sensor, and circuit board. Click any card to open its Photorealistic Studio Render, 3D Isolation Modeller, and Alternatives Matrix.</p>
      </div>
    </div>

    <div class="matrix-controls">
      ${domains.map((d) => `<button type="button" class="btn btn-sm ${ui.domainFilter === d ? 'is-active' : ''}" data-dom="${d}">${d === 'all' ? 'All Domains' : d}</button>`).join('')}
    </div>

    ${[4, 3, 2, 1, 0].map((t) => {
      const tm = TIER_META[t];
      const list = ATLAS_NODES.filter((n) => n.tier === t && (ui.domainFilter === 'all' || n.domain === ui.domainFilter));
      if (!list.length) return '';
      return `
        <section class="tier-swimlane">
          <div class="swimlane-hdr">
            <div style="display:flex; align-items:center; gap:9px;">
              <span class="badge ${tm.badgeClass}">${tm.code}</span>
              <strong style="font-family:var(--font-sans); font-size:15px;">${tm.label}</strong>
              <span style="font-size:12px; color:var(--ink-muted);">— ${tm.chain}</span>
            </div>
            <span class="section-meta">${list.length} nodes</span>
          </div>
          <div class="swimlane-cards">
            ${list.map((n) => `
              <button type="button" class="child-card" data-jump="${n.id}">
                <div class="child-img-wrap">
                  <img src="${getRenderSrc(n)}" alt="${esc(n.title)}" loading="lazy" />
                  <span class="child-img-badge">${n.id}</span>
                </div>
                <div class="child-body">
                  <div class="child-title">${esc(n.title)}</div>
                  <div class="child-foot"><span>${esc(n.qty)}</span><span>${(n.alternatives || []).length} opts →</span></div>
                </div>
              </button>
            `).join('')}
          </div>
        </section>
      `;
    }).join('')}
  `;

  host.querySelectorAll('[data-dom]').forEach((b) => {
    b.addEventListener('click', () => {
      ui.domainFilter = b.dataset.dom;
      renderHierarchyMap();
    });
  });
  host.querySelectorAll('[data-jump]').forEach((b) => {
    b.addEventListener('click', () => {
      setView('inspector');
      selectNode(b.dataset.jump, true);
    });
  });
}

// =========================================================================
// 4. Global Alternatives Decision Matrix (All 66 Nodes)
// =========================================================================
function renderAlternativesMatrix() {
  const host = document.getElementById('view-matrix');
  const stats = getAtlasStats();
  const q = ui.matrixSearch.trim().toLowerCase();

  const filtered = ATLAS_NODES.filter((n) => {
    if (ui.matrixTier !== 'all' && String(n.tier) !== ui.matrixTier) return false;
    if (!q) return true;
    const blob = `${n.id} ${n.title} ${n.domain} ${(n.alternatives || []).map((a) => a.name + ' ' + a.verdict).join(' ')}`.toLowerCase();
    return blob.includes(q);
  });

  host.innerHTML = `
    <div class="node-header">
      <div class="node-title-block">
        <div class="node-kicker">
          <span class="badge tier-2">GLOBAL TRADE-OFF LEDGER</span>
          <span class="badge badge-chain">${stats.totalAlts} Options across all 5 Tiers</span>
        </div>
        <h1 class="node-title">Complete Alternatives Decision Matrix</h1>
        <p class="node-subtitle">Side-by-side summary of every selected baseline and all engineering alternatives considered across L4 Plant, L3 Stations, L2 Decks, L1 Groups, and all 36 L0 Components. Click any row to open its interactive isolation view.</p>
      </div>
    </div>

    <div class="matrix-controls">
      <input id="matrix-q" class="search-input" style="max-width:340px; padding-left:12px;" type="search" value="${esc(ui.matrixSearch)}" placeholder="Filter alternatives (e.g. stainless, clear PVC, stepper, PEM)..." />
      ${['all', '4', '3', '2', '1', '0'].map((t) => `<button type="button" class="btn btn-sm ${ui.matrixTier === t ? 'is-active' : ''}" data-mt="${t}">${t === 'all' ? 'All Tiers' : 'L' + t}</button>`).join('')}
      <span class="section-meta" style="margin-left:auto;">${filtered.length} nodes shown</span>
    </div>

    <div class="matrix-table-wrap">
      <table class="matrix-table">
        <thead>
          <tr>
            <th>Node</th>
            <th>Component / Group</th>
            <th>Selected Baseline</th>
            <th>Alternatives Evaluated</th>
            <th>Key Verdict</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.map((n) => {
            const tm = TIER_META[n.tier];
            const base = (n.alternatives || []).find((a) => a.selected) || (n.alternatives || [])[0];
            const others = (n.alternatives || []).filter((a) => !a.selected);
            return `
              <tr data-jump="${n.id}">
                <td><span class="tree-id ${tm.badgeClass}">${n.id}</span></td>
                <td><strong>${esc(n.title)}</strong><div style="font-size:11px;color:var(--ink-muted);font-family:var(--font-mono);margin-top:2px;">${esc(n.domain)} · ${esc(n.qty)}</div></td>
                <td><span style="color:var(--ok);font-weight:700;">✓</span> ${esc(base ? base.name : '—')}<div style="font-size:11px;font-family:var(--font-mono);color:var(--ink-muted);">${esc(base?.costDelta || '')}</div></td>
                <td>${others.map((o) => `<div style="margin-bottom:3px;">• ${esc(o.name)} <span style="font-family:var(--font-mono);font-size:10.5px;color:var(--ink-muted);">(${esc(o.costDelta)})</span></div>`).join('')}</td>
                <td style="font-size:12px;color:var(--ink-secondary);">${esc(base?.verdict || '')}</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;

  const mq = document.getElementById('matrix-q');
  mq?.addEventListener('input', () => {
    ui.matrixSearch = mq.value;
    renderAlternativesMatrix();
    const fresh = document.getElementById('matrix-q');
    if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
  });
  host.querySelectorAll('[data-mt]').forEach((b) => {
    b.addEventListener('click', () => {
      ui.matrixTier = b.dataset.mt;
      renderAlternativesMatrix();
    });
  });
  host.querySelectorAll('tr[data-jump]').forEach((tr) => {
    tr.addEventListener('click', () => {
      setView('inspector');
      selectNode(tr.dataset.jump, true);
    });
  });
}

// =========================================================================
// 5. Navigation, Theme, Lightbox & Drawer Orchestration
// =========================================================================
function selectNode(id, pushHash = false) {
  if (!ATLAS_BY_ID[id]) return;
  ui.selectedId = id;
  // Auto-expand ancestor chain in tree
  getAncestors(id).forEach((a) => ui.expanded.add(a.id));
  if (pushHash && window.location.hash !== `#${id}`) {
    history.replaceState(null, '', `#${id}`);
  }
  renderSidebarTree();
  if (ui.view === 'inspector') {
    renderInspector();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function setView(nextView) {
  ui.view = nextView;
  document.querySelectorAll('[data-view]').forEach((b) => b.classList.toggle('is-active', b.dataset.view === nextView));
  document.getElementById('view-inspector').style.display = nextView === 'inspector' ? 'block' : 'none';
  document.getElementById('view-map').style.display = nextView === 'map' ? 'block' : 'none';
  document.getElementById('view-matrix').style.display = nextView === 'matrix' ? 'block' : 'none';

  if (nextView === 'inspector') renderInspector();
  else if (nextView === 'map') renderHierarchyMap();
  else if (nextView === 'matrix') renderAlternativesMatrix();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function openLightbox(node) {
  const lb = document.getElementById('lightbox');
  document.getElementById('lb-img').src = getRenderSrc(node);
  document.getElementById('lb-caption').textContent = `${node.id} · ${node.title} — ${node.dims} (${node.renderSource})`;
  lb.classList.add('is-open');
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('is-open');
}
function openDrawer() {
  document.getElementById('sidebar').classList.add('is-open');
  document.getElementById('drawer-backdrop').classList.add('is-open');
}
function closeDrawer() {
  document.getElementById('sidebar').classList.remove('is-open');
  document.getElementById('drawer-backdrop').classList.remove('is-open');
}

function applyTheme(theme) {
  ui.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  const btn = document.getElementById('btn-theme');
  if (btn) btn.textContent = theme === 'dark' ? '☀ Light Studio' : '☾ Dark CAD';
  modeller?.setTheme(theme === 'dark');
  try { localStorage.setItem('atlas_theme_v1', theme); } catch (_) {}
}

function init() {
  // Restore theme
  try {
    const saved = localStorage.getItem('atlas_theme_v1');
    if (saved === 'dark' || saved === 'light') ui.theme = saved;
  } catch (_) {}
  applyTheme(ui.theme);

  // Check URL hash for deep link (supports #L0-07 or #coreCadId like #pumpHeads)
  const rawHash = (window.location.hash || '').replace(/^#/, '').trim();
  if (rawHash) {
    if (ATLAS_BY_ID[rawHash]) {
      ui.selectedId = rawHash;
    } else {
      const byCore = ATLAS_NODES.find((n) => n.coreCadId === rawHash);
      if (byCore) ui.selectedId = byCore.id;
    }
  }

  // Bind top & mobile view switchers
  document.querySelectorAll('[data-view]').forEach((b) => {
    b.addEventListener('click', () => setView(b.dataset.view));
  });

  // Bind sidebar search & tier filters
  const sInput = document.getElementById('tree-search');
  sInput.addEventListener('input', () => {
    ui.search = sInput.value;
    renderSidebarTree();
  });
  document.querySelectorAll('[data-tf]').forEach((b) => {
    b.addEventListener('click', () => {
      ui.tierFilter = b.dataset.tf;
      document.querySelectorAll('[data-tf]').forEach((x) => x.classList.toggle('is-active', x.dataset.tf === ui.tierFilter));
      renderSidebarTree();
    });
  });

  document.getElementById('btn-theme').addEventListener('click', () => {
    applyTheme(ui.theme === 'dark' ? 'light' : 'dark');
  });
  document.getElementById('btn-menu').addEventListener('click', openDrawer);
  document.getElementById('drawer-backdrop').addEventListener('click', closeDrawer);
  document.getElementById('lb-close').addEventListener('click', closeLightbox);
  document.getElementById('lightbox').addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') closeLightbox();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeLightbox(); closeDrawer(); }
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
      e.preventDefault(); sInput.focus(); openDrawer();
    }
  });

  window.addEventListener('hashchange', () => {
    const h = (window.location.hash || '').replace(/^#/, '');
    if (ATLAS_BY_ID[h] && h !== ui.selectedId) {
      setView('inspector');
      selectNode(h, false);
    }
  });

  selectNode(ui.selectedId, false);
  setView('inspector');
}

init();
