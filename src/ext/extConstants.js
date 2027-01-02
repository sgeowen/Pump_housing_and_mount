/**
 * External Wall-Mount + IKEA GRILLSKÄR Chemical Cabinet 3D CAD Metric Constants (mm)
 * Strict 2.70 m (2,700 mm) Purchased Stainless 41x41 mm Slotted Channel Budget:
 *   - 2x Verticals (1,350 mm each = 2,700 mm) at ±320 mm (640 mm pitch, 220 mm clear of low window jamb)
 *   - 4x Horizontal H3/H4 CCA-free treated pine rails (1040 x 70 x 45 mm) bolted to the 2 verticals
 *   - Both ELDON MAS0504021R1021 enclosures + sloped rain hood + tall PVC mixing column mount on the pier
 *   - Locked floor cabinet: IKEA GRILLSKÄR 860 x 610 x 920 mm (AU combo 894.004.05) with 55 mm rear chase
 *   - Locked vessels: 5x 20 L HDPE buckets (side-shoulder 90° QDs) + 5x 5 L HDPE containers (125 L total)
 */

export const GRILLSKAR_BASE = {
  chemCabW: 860.0,
  chemCabH: 920.0,
  chemCabD: 610.0,
  chemCabX: 70.0,   // Spans X = -360 .. +500 mm: 30 mm clear of tank (+530) & 200 mm gap to window jamb (-560)
  rearChaseMm: 55.0, // Rear wall gap for 25 mm metric tank line & SS saddle clips
  wetBottomY: 1120.0,
  vertBotY: 1030.0,  // Strut spans Y = 1,030..2,380 mm (+79 mm below Rail 1, +99 mm above Rail 4)
  pvcColBottomY: 1120.0
};

export const EXT_M = {
  // Floor Chemical Storage Cabinet (IKEA GRILLSKÄR 860 x 610 x 920 mm)
  chemCabW: GRILLSKAR_BASE.chemCabW,
  chemCabH: GRILLSKAR_BASE.chemCabH,
  chemCabD: GRILLSKAR_BASE.chemCabD,
  chemCabX: GRILLSKAR_BASE.chemCabX,
  chemCabZ0: -45.5 + GRILLSKAR_BASE.rearChaseMm, // +9.5 mm
  cabWallT: 10.0, // Folded galvanized powder-coated steel side/back panel flange
  cabDoorT: 10.0,

  // ELDON MAS0504021R1021 Enclosure Shell (Wet below, Dry Electricals above)
  encW: 400.0,
  encH: 500.0,
  encD: 210.0,
  wallT: 1.5,
  lugX: 182.0,
  lugYOffsets: [24.0, 476.0],
  lugSize: 20.0,
  lugT: 4.0,

  // Wall-mounted Enclosures Elevation (200 mm clear above 920 mm GRILLSKÄR worktop)
  wetBottomY: GRILLSKAR_BASE.wetBottomY,
  cabGapY: 150.0,

  // 41x41 mm Slotted Channel (SS 316 P1000T) — 2 x 1,350 mm = 2,700 mm (2.70 m purchased)
  strutW: 41.0,
  strutD: 41.0,
  strutT: 2.5,
  slotW: 22.0,
  lipD: 7.0,
  wallFaceZ: -45.5,
  wallThick: 110.0,
  brickCourseH: 86.0, // Australian standard brick (76 mm + 10 mm mortar bed)
  vertPitchX: 640.0,  // ±320 mm centers (219.5 mm clear from low window jamb at -560 mm)
  vertLen: 1350.0,    // 2 x 1.35 m = 2.70 m purchased stock
  vertBotY: GRILLSKAR_BASE.vertBotY,

  // 4x Horizontal H3/H4 Treated Pine Rails mounted on front of the 2 verticals (Z = -4.5 .. +40.5)
  vertFrontZ: -4.5,
  timberW: 1040.0,    // X = -520 .. +520 mm (40 mm from window jamb, 10 mm from tank)
  timberH: 70.0,
  timberD: 45.0,
  timberFrontZ: 40.5, // vertFrontZ + timberD
  cabRearZ: 44.5,     // timberFrontZ + lugT (4.0 mm)

  // Tall PVC DWV Mixing Column on left side of pier (dynamic X & Z computed for zero clash)
  pvcColBottomY: GRILLSKAR_BASE.pvcColBottomY,
  pvcStandoffMm: 22.0 // Clear gap from front face of horizontal rails (+40.5 mm) to rear of pipe wall
};

export function getElecBottomY() {
  return EXT_M.wetBottomY + EXT_M.encH + EXT_M.cabGapY; // 1770 mm default
}

export function getTimberYs() {
  const wetY = EXT_M.wetBottomY;
  const elecY = getElecBottomY();
  return [
    wetY + EXT_M.lugYOffsets[0],  // 1144 mm
    wetY + EXT_M.lugYOffsets[1],  // 1596 mm
    elecY + EXT_M.lugYOffsets[0], // 1794 mm
    elecY + EXT_M.lugYOffsets[1]  // 2246 mm
  ];
}

/**
 * Returns default PVC column centerline X on the left side of the 1,090 mm pier,
 * keeping the socket cap (OD/2 + 5 mm) inside the low window jamb line (X = -560 mm) for <= 150 mm
 * and keeping the pipe barrel inside X = -560 mm for 225 mm.
 */
export function getPvcColumnBaseX(od) {
  return od >= 200 ? -447.5 : -476.0;
}

/**
 * Computes PVC column centerline Z so the rear outer barrel always stays
 * EXT_M.pvcStandoffMm (22 mm) clear in front of the horizontal rails (+40.5 mm).
 */
export function getPvcColumnCenterZ(od) {
  return EXT_M.timberFrontZ + od / 2 + EXT_M.pvcStandoffMm;
}

export function applyMountOffsets(offsets = {}) {
  EXT_M.chemCabW = GRILLSKAR_BASE.chemCabW;
  EXT_M.chemCabH = GRILLSKAR_BASE.chemCabH;
  EXT_M.chemCabD = GRILLSKAR_BASE.chemCabD;
  EXT_M.chemCabX = GRILLSKAR_BASE.chemCabX + (offsets.cabOffsetX || 0);
  EXT_M.chemCabZ0 = EXT_M.wallFaceZ + GRILLSKAR_BASE.rearChaseMm + (offsets.cabOffsetZ || 0);

  const dy = offsets.mountOffsetY || 0;
  EXT_M.vertBotY = GRILLSKAR_BASE.vertBotY + dy;
  EXT_M.wetBottomY = GRILLSKAR_BASE.wetBottomY + dy;
  EXT_M.pvcColBottomY = GRILLSKAR_BASE.pvcColBottomY + dy;
}

/**
 * Locked vessel inventory for the IKEA GRILLSKÄR 860 x 610 x 920 mm cabinet:
 * 5x 20 L tapered HDPE buckets (side-shoulder 90° dry-break QDs) + 5x 5 L HDPE drums (125 L total).
 */
export function getContainers() {
  const bucket20 = { vol: 20, dia: 300, diaBot: 270, h: 385, kind: 'bucket' };
  const drum5 = { vol: 5, dia: 150, h: 305, kind: 'drum' };
  return [
    ...Array.from({ length: 5 }, (_, i) => ({ id: i, shortTag: `B${i + 1} · 20L`, label: `B${i + 1} • 20 L`, ...bucket20 })),
    ...Array.from({ length: 5 }, (_, i) => ({ id: 5 + i, shortTag: `C${i + 6} · 5L`, label: `C${i + 6} • 5 L`, ...drum5 }))
  ];
}
