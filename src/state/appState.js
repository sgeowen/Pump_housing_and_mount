import * as THREE from 'three';
import { M, BOM_KEY } from '../config/constants.js';

// Interactive Application State
export const state = {
  routeArch: 'left_right',  // 'left_right' | 'rear_chase' | 'thru_deck' | 'side_risers'
  tubingType: 'silicone',   // Default: 3x5mm soft silicone + 4mm stepped barbs ('silicone' | 'pu')
  isolateUnit: -1,          // -1 = All, 0..9 = single unit
  encMode: 'xray',          // 'xray' | 'solid' | 'hidden'
  shadeMode: 'pbr',         // 'pbr' | 'cad' | 'clay'
  heatMode: 'unit',         // 'unit' | 'pressure' | 'velocity'
  shadowsOn: true,
  postFxOn: false,
  clipX: 210, clipY: 510, clipZ: 220,
  doorDeg: 110,
  floatCal: 12.0,
  rail1Y: 122.0,
  rail2Y: 294.0,
  rail3Y: 452.0,
  hoseGuides: true,
  showSprings: true,
  showWiring: true,
  showPulses: true,
  showClashMarkers: true,
  pvcXray: true,            // Default ON so dynamic water levels & floats are immediately visible!
  headXray: false,
  deckXray: false,
  ratchetGhost: false,
  wallTool: true,
  show3DDims: true,
  dimFilter: 'all',
  detailsVisible: true,
  // Drawings state
  activeSheet: 'ga',
  drwDims: true, drwCenter: true, drwTable: true, drwBalloons: true,
  drwZoom: 1.0
};

// 1D Hydraulic Simulator State
export const sim = {
  running: true,
  mode: 'auto',     // 'auto' | 'continuous' | 'manual'
  pwm: 80,          // %
  speed: 4,         // time multiplier
  fluidKey: 'water',
  units: Array.from({ length: M.units }, (_, i) => ({
    unitIdx: i,
    phase: 'fill',        // 'fill' | 'hold' | 'drain'
    holdTimer: 0,
    levelMm: (i * 7.5) % 62, // Stagger initial levels visually
    tripHeightMm: 60.0,
    floatTripped: false,
    flowDetected: true,
    fault: 'none',        // 'none' | 'pinch' | 'clog' | 'dry' | 'stall'
    qInMlMin: 0,
    qOutMlMin: 0,
    dpInKpa: 0,
    dpOutKpa: 0,
    velInMs: 0,
    velOutMs: 0,
    reIn: 0
  }))
};

// Unified parametric routing & clash output (single source of truth for 3D, Hydraulics, Drawings, BOM)
export const routingData = {
  units: [],
  totalInternalMm: 0,
  totalExternalMm: 0,
  fittings: { elbows90: 0, joinersStraight: 0, barbTees: 10, bulkheadBarbs: 20, springGuards: 0 },
  clashes: [],
  minClearanceMm: 99,
  allCurvesForClash: []
};

export function resetRoutingData() {
  routingData.units = [];
  routingData.totalInternalMm = 0;
  routingData.totalExternalMm = 0;
  routingData.fittings = { elbows90: 0, joinersStraight: 0, barbTees: 10, bulkheadBarbs: 20, springGuards: 0 };
  routingData.clashes = [];
  routingData.minClearanceMm = 99;
  routingData.allCurvesForClash = [];
}

export const camLerp = {
  active: false,
  startPos: new THREE.Vector3(),
  endPos: new THREE.Vector3(),
  startTarget: new THREE.Vector3(),
  endTarget: new THREE.Vector3(),
  t: 0
};

// BOM tracker UI persistence state
let initialChecked = {};
try { initialChecked = JSON.parse(localStorage.getItem(BOM_KEY) || '{}') || {}; } catch (_) {}

export const bomState = {
  checked: initialChecked,
  search: ''
};

// Shared Three.js runtime context populated during scene init()
export const ctx = {
  scene: null,
  camera: null,
  renderer: null,
  controls: null,
  mats: null,
  composer: null,
  gtaoPass: null,
  bloomPass: null,
  postFxSupported: true,
  keyLight: null,
  groundPlane: null,
  clipPlanes: [],
  groups: {
    enclosure: null,
    doorPivot: null,
    backplate: null,
    dinRails: null,
    pumpShelf: null,
    pvcStack: null,
    rail3Clips: null,
    glandBulkhead: null,
    fluidLoom: null,
    piping: null,
    pulses: null,
    wiring: null,
    wallTool: null,
    ratchetGhost: null,
    dims: null,
    dimCabinet: null,
    dimRails: null,
    dimDecks: null,
    dimPvc: null,
    dimPumps: null,
    clash: null,
    beacon: null,
    // Reserved scene group for PR #2 (brick wall, 41x41mm Unistrut slotted channel & hanging barrels)
    wallMount: null
  },
  pumpRotors: [],       // { mesh, unitIdx, role }
  flowTracks: [],       // { curve, beads, unitIdx, role, lenMm, mesh }
  calGroups: [],        // Moving calibration assemblies per well
  knurledNuts: [],      // Brass knurled nuts
  wellWaterMeshes: [],  // Dynamic liquid column + meniscus per well
  floatBodies: [],      // Buoyant float mesh per well (moves vertically with water)
  flowSensorLeds: [],   // Live LED mesh per flow sensor
  keysPressed: new Set(),
  beaconTimer: 0
};
