/**
 * Dry Cabinet ("ELECTRICALS") — ELDON MAS0504021R1021 Metric Constants (mm)
 * Strict Metric: 1 unit = 1 mm
 * Cabinet Origin: X = Width (-200..+200) | Y = Height (0..500) | Z = Depth (0..210)
 * Galvanized Backplate: 350 x 470 x 2 mm, front face at Z = 17.0 mm
 */

export const DRY_BEACON_DUR = 2.0;

export const DRY_BOM_KEY = 'eldon_dry_cab_bom_v1';

export const DRY_M = {
  // ELDON MAS0504021R1021 Enclosure Shell
  encW: 400.0,
  encH: 500.0,
  encD: 210.0,
  wallT: 1.5,

  // Galvanized Backplate
  galvW: 350.0,
  galvH: 470.0,
  galvT: 2.0,
  galvFrontZ: 17.0,

  // PCB Mounting Standoffs (M3 brass hex)
  standoffZ: 12.0,
  pcbRearZ: 29.0, // galvFrontZ (17.0) + standoffZ (12.0)
  pcbT: 1.6,

  // Backplate Component Zones (verified zero-overlap)
  pcb3: { cx: -90.0, cy: 412.0, w: 156.0, h: 115.0 },  // X: -168..-12, Y: 354.5..469.5 (GND_ISO Sensor & I2C Hub)
  pcb1: { cx:  90.0, cy: 412.0, w: 156.0, h: 115.0 },  // X: +12..+168, Y: 354.5..469.5 (15V->24V Boost + Iso 5V)
  ductUpper: { cx: 0.0, cy: 330.0, w: 336.0, h: 25.0, d: 30.0 }, // Y: 317.5..342.5
  pcb2a: { cx: -88.0, cy: 242.0, w: 160.0, h: 125.0 }, // X: -168..-8,  Y: 179.5..304.5 (10x IN Pumps + 2x Ball Valves)
  pcb2b: { cx:  88.0, cy: 242.0, w: 160.0, h: 125.0 }, // X: +8..+168,  Y: 179.5..304.5 (10x OUT Pumps + Air Pump)
  ductLower: { cx: 0.0, cy: 157.0, w: 336.0, h: 25.0, d: 30.0 }, // Y: 144.5..169.5
  psuBay: { cx: -90.0, cy: 80.0, w: 156.0, h: 108.0 }, // X: -168..-12, Y: 26..134 (Surface Brick or DIN Terminals)
  airBay: { cx:  88.0, cy: 78.0, w: 150.0, h: 108.0 }, // X: +13..+163, Y: 24..132 (Internal Diaphragm Air Pump)

  // Microsoft Surface Dock Gen 1 PSU (Model 1749) — 15V 6A 90W
  brickW: 130.0,
  brickH: 70.0,
  brickD: 30.0,

  // External ESP32 DN50 PVC Pipe Pod (left of cabinet, +125 mm clear of 135 deg door sweep)
  podX: -265.0,
  podZ: 55.0,
  podBotY: 295.0,
  podH: 185.0,
  podOD: 60.0,
  podID: 53.0,

  // Cable & Airline Glands
  glands: {
    // Bottom wall (Y = 0): [x, z]
    psuIn:        { x: -145.0, y: 0.0, z: 85.0 },
    wetSensUmb:   { x:  -55.0, y: 0.0, z: 90.0 },
    wetPumpUmb:   { x:   20.0, y: 0.0, z: 90.0 },
    tank10kValve: { x:   88.0, y: 0.0, z: 105.0 },
    airBreather:  { x:  145.0, y: 0.0, z: 80.0 },

    // Right wall (X = +200): [y, z]
    pvcSensors:   { x: 200.0, y: 405.0, z: 85.0 },
    pvcValve:     { x: 200.0, y: 225.0, z: 85.0 },
    airOutBarb:   { x: 200.0, y: 110.0, z: 85.0 },

    // Left wall (X = -200): [y, z]
    espI2c:       { x: -200.0, y: 412.0, z: 55.0 }
  }
};

export const DRY_PWR = {
  psuVolts: 15.0,
  psuMaxAmps: 6.0,
  psuMaxWatts: 90.0,
  pumpW: 5.0,      // Kamoer NKP-DA-S10B (~24V x 0.205A)
  boostEff: 0.90,  // 15V -> 24V boost efficiency
  valveW: 4.5,     // Motorised ball valve actuating power
  airPumpW: 6.0,   // Compact diaphragm air pump
  logicBaseW: 3.5  // ESP32 + 4x MCP23017 + 20x EPT/Float sensors via Iso 5V
};
