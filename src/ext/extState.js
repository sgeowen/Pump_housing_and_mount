export const extState = {
  verticalPitchX: 364,  // Matches cabinet rear lugs (±182 mm) directly
  verticalLenMm: 1050,  // 2 x 1050 = 2100 mm
  hangRailLenMm: 900,   // + 900 mm = 3000 mm (3.00 m total)
  containerPreset: '30L', // '30L' | '10L' | '5L' | '3L' | '2L' | 'mixed'
  pvcColOD: 150,        // 110, 150, or 225 mm DWV (steps down 150->100->50->25 mm)
  pvcColH: 1250,        // ~1.25 m tall
  brickMode: 'solid',   // 'solid' | 'wireframe' | 'hidden'
  showDims: false,      // Default hidden for mobile-first clean viewport
  showUmbilical: true,
  showTubes: true,
  containerFill: 0.65,
  pvcFill: 0.50,
  bomItems: []
};

export const extCamLerp = {
  active: false,
  pos: null,
  target: null
};

export const extCtx = {
  scene: null,
  camera: null,
  renderer: null,
  controls: null,
  mats: null,
  groups: {}
};
