/**
 * External Wall-Mount + Floor Chemical Cabinet 3D CAD Metric Constants (mm)
 * Strict 3.00 m (3,000 mm) Stainless 41x41 mm Slotted Channel Budget:
 *   - 2x Verticals (1,500 mm each = 3,000 mm) spaced 4 bricks apart (900 mm clear, 941 mm centers)
 *   - 4x Horizontal Timber Rails (1100 x 70 x 45 mm) bolted to the 2 verticals
 *   - Both Yellow Enclosures + Tall PVC Pipe mount directly to the 4 horizontal timbers
 *   - 10x Chemical Containers sit inside the Floor Storage Cabinet (Y = 0..850 mm)
 */

export const EXT_M = {
  // Floor Chemical Storage Cabinet (holds 10x 30L barrels, on LEFT, clear of PVC pipe on RIGHT)
  chemCabW: 1680.0,
  chemCabH: 740.0,
  chemCabD: 720.0,
  chemCabX: -620.0, // Right edge at X = +220 mm (clear space below PVC pipe at X >= +275 mm)
  chemCabZ0: 80.0,  // Offset forward +80 mm from Z = 0 wall mount datum

  // ELDON MAS0504021R1021 Cabinet Shell (Wet & Electricals on wall above floor cabinet)
  encW: 400.0,
  encH: 500.0,
  encD: 210.0,
  wallT: 1.5,
  lugX: 182.0,
  lugYOffsets: [24.0, 476.0],
  lugSize: 20.0,
  lugT: 4.0,

  // Wall-mounted Enclosures Elevation (above 740 mm floor cabinet + 260 mm tubing clearance)
  wetBottomY: 1000.0,
  cabGapY: 150.0,

  // 41x41 mm Slotted Channel (SS 316) — 2 x 1,500 mm = 3,000 mm exact, 4 bricks apart
  strutW: 41.0,
  strutD: 41.0,
  strutT: 2.5,
  slotW: 22.0,
  lipD: 7.0,
  wallFaceZ: -45.5,
  wallThick: 110.0,
  vertPitchX: 941.0, // 4 bricks clear (900 mm) + 41 mm strut
  vertLen: 1500.0,   // 2 x 1.5 m = 3.00 m total
  vertBotY: 920.0,

  // 4x Horizontal Timber Rails mounted on front of the 2 verticals (Z = -4.5 .. +40.5)
  vertFrontZ: -4.5,
  timberW: 1120.0,
  timberH: 70.0,
  timberD: 45.0,
  cabRearZ: 44.5, // -4.5 + 45.0 (timber) + 4.0 (lug)

  // Tall PVC DWV Column mounted to the horizontal timbers alongside enclosures
  pvcColBottomY: 1000.0,
  pvcColZ: 105.0
};

export function getElecBottomY() {
  return EXT_M.wetBottomY + EXT_M.encH + EXT_M.cabGapY; // 1650 mm
}

export function getContainersForPreset(preset) {
  const specs = {
    '2L': { vol: 2, dia: 84, h: 460 },
    '3L': { vol: 3, dia: 92, h: 550 },
    '5L': { vol: 5, dia: 112, h: 610 },
    '10L': { vol: 10, dia: 142, h: 660 },
    '30L': { vol: 30, dia: 300, h: 500 }
  };
  if (preset === 'mixed') {
    const vols = ['10L', '10L', '5L', '5L', '5L', '3L', '3L', '3L', '2L', '2L'];
    return vols.map((k, id) => ({ id, label: `C${id + 1} • ${specs[k].vol} L`, ...specs[k] }));
  }
  const s = specs[preset] || specs['30L'];
  return Array.from({ length: 10 }, (_, id) => ({ id, label: `C${id + 1} • ${s.vol} L`, ...s }));
}
