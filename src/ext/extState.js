export const extState = {
  pvcColOD: 150,        // 110, 150, or 225 mm DWV (dynamic standoff clears rails for all sizes)
  pvcColH: 1950,        // 1.95 m tall (~30.2 L geometric / ~27.1 L usable below 200 mm foam headspace)
  brickMode: 'solid',   // 'solid' | 'wireframe' | 'hidden'
  showFullWall: true,   // Full 20.66 m x 5.42 m side-of-house brick wall & fixtures
  daylightSky: true,    // Outdoor daylight sky vs dark CAD studio
  showFloorCab: true,   // Show IKEA GRILLSKÄR 860x610x920 floor chemical cabinet
  showDims: true,       // Component & landmark labels ON by default
  showUmbilical: true,
  showTubes: true,
  containerFill: 0.65,
  pvcFill: 0.50,
  cabOffsetX: 0,
  cabOffsetZ: 0,
  pvcOffsetX: 0,
  mountOffsetY: 0,
  selectedItem: null,   // null | 'cabinet' | 'pvc' | 'mount'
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
  groups: {},
  labelGroups: { overview: null, local: null, detail: null },
  hemiLight: null,
  keyLight: null,
  studioFloor: null,
  selHelper: null
};
