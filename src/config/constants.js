/**
 * Locked 10-Unit ELDON MAS0504021R1021 Metric Constants (mm)
 * Strict Metric: 1 unit = 1 mm
 * X = Width (-200..+200) | Y = Height (0..500) | Z = Depth (0..210)
 */

export const BEACON_DUR = 2.0;

export const M = {
  units: 10,
  pumpCols: 5, pumpRows: 4, pumpPitchX: 58.0, pumpPitchZ: 34.0,
  pumpDeckW: 320.0,
  plateW: 320.0,
  plateD: 150.0,
  plateT: 3.0,
  tieRodX: 148.0,
  tieRodZRear: 12.0,
  tieRodZFront: 138.0,
  tieRodHoleD: 6.5,
  pvcCols: 4, pvcRows: 3, pvcPitchX: 64.0, pvcPitchZ: 48.0,
  encW: 400.0, encH: 500.0, encD: 210.0, wallT: 1.5,
  galvW: 350.0, galvH: 470.0, galvT: 2.0, galvFrontZ: 17.0,
  railLen: 380.0, railDepth: 7.5,
  greenClipH: 43.0, greenClipW: 10.0, greenClipStandoff: 20.0,
  bracketLegY: 80.0, bracketArmZ: 80.0, bracketW: 19.0, bracketT: 3.0,
  downpipeRearZ: 100.0, downpipeFrontCutZ: 68.0, downpipeOverlap: 18.0, downpipeH: 50.0,
  motorDia: 29.0, motorH: 44.0,
  pvcOD: 33.5, pvcID: 27.0, pvcH: 105.0,
  hoseGuideX: 180.0,
  hoseGuideZStart: 48.0,
  hoseGuidePitchZ: 12.6,      // Expanded from 5.6 -> 12.6 mm (25.2 mm staggered pitch -> 14+ mm sensor gap!)
  hoseGuideWorldY: 200.0,
  glandW: 294.0, glandD: 86.0, glandCenterZ: 106.0,
  toolWallX: 189.0, toolWallY: 305.0, toolWallZ: 176.0
};
M.downpipeTotalZ = M.plateD; // 150.0 mm (flat laser-cut plate depth)

export const UNIT_COLORS = [
  0x06b6d4, 0x10b981, 0xf59e0b, 0xec4899, 0x3b82f6,
  0x84cc16, 0xf97316, 0xa855f7, 0x14b8a6, 0xf43f5e
];

export const FLUIDS = {
  water:   { name: 'Water 20°C',      rho: 998,  mu: 0.001002 },
  saline:  { name: 'Nutrient/Saline', rho: 1020, mu: 0.00125  },
  reagent: { name: 'Viscous Reagent', rho: 1080, mu: 0.00500  }
};

export const BOM_KEY = 'eldon_10u_pro_bom_v1';

export function getPlateRearZ() {
  return M.galvFrontZ + M.greenClipStandoff; // 37.0 mm
}
