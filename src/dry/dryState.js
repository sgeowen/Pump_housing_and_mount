import * as THREE from 'three';
import { DRY_BOM_KEY } from './dryConstants.js';

export const dryState = {
  encMode: 'xray',        // 'xray' | 'solid' | 'hidden'
  shadeMode: 'pbr',       // 'pbr' | 'cad' | 'clay'
  brickMode: 'external',  // 'external' | 'internal'
  doorDeg: 110,
  clipX: 220,
  clipY: 580,
  clipZ: 220,
  shadowsOn: true,
  showWiring: true,
  showExtCables: true,
  showIsoOverlay: true,
  podXray: true,
  showAirLoop: true,
  show3DDims: true,
  detailsVisible: true
};

export const drySim = {
  inPumpsOn: 4,           // 0..10 active IN Kamoer pumps
  outPumpsOn: 0,          // 0..10 active OUT Kamoer pumps
  pvcValveOpen: false,
  tank10kValveOpen: false,
  airPumpOn: true,
  pvcSensorHigh: false,
  showPulses: true
};

export const dryCamLerp = {
  active: false,
  startPos: new THREE.Vector3(),
  endPos: new THREE.Vector3(),
  startTarget: new THREE.Vector3(),
  endTarget: new THREE.Vector3(),
  t: 0
};

let dryInitialChecked = {};
try {
  dryInitialChecked = JSON.parse(localStorage.getItem(DRY_BOM_KEY) || '{}') || {};
} catch (_) {}

export const dryBomState = {
  checked: dryInitialChecked,
  search: ''
};

export const dryCtx = {
  scene: null,
  camera: null,
  renderer: null,
  controls: null,
  mats: null,
  keyLight: null,
  groundPlane: null,
  clipPlanes: [],
  groups: {
    enclosure: null,
    doorPivot: null,
    backplate: null,
    pcbs: null,
    powerAndAir: null,
    espPod: null,
    wiring: null,
    isoOverlay: null,
    pulses: null,
    dims: null,
    beacon: null
  },
  channelLeds: {
    inPumps: [],
    outPumps: [],
    pvcValve: null,
    tankValve: null,
    airPump: null,
    espLed: null,
    pvcSensLed: null
  },
  pulseTracks: [],
  keysPressed: new Set(),
  beaconTimer: 0
};
