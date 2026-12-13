# 8-Channel Isolated Dual-Rail Relay Controller — Design Spec (10-Dogbone Rev)

![10-Dogbone Perfboard Layout](./8-Channel_Relay_Board_10DB.png)

## 1. Overview & Revision Summary
8-channel galvanically isolated relay controller switching **24V DC** and **12V DC** inductive loads (peristaltic pumps/solenoids) from a **3.3V MCP23017**. Condensed from **15 dogbones (45 × 44 holes ≈ 114 × 112 mm)** down to **10 dogbones (30 × 43 holes ≈ 76 × 109 mm — 33% narrower)** with zero loss of isolation or functionality:

* **Stack `SIP #1` under `SIP #2` on `DB1` (Col 5):** Saves 1 dogbone; Ch 5–8 cathodes connect via four straight 1-hole bridges (`Col 5 → Col 6`).
* **Stack `TD62083AP` under `PC847 #2` on `DB3–DB4` (Rows 25–33):** Saves 3 dogbones while preserving >10 mm clearance from all live logic copper (which ends at Row 20).
* **Route `+15V Bus #2` on underside `DB5` Col 17:** Leaves `Col 15` clear beside `JST-3`, letting `TD62083AP Pin 10 (COM)` bridge straight across (`Col 14 → Col 15`, Row 33).
* **Tighten `HK4100F` → Terminal spacing to `DB6–DB9`:** Saves 1 dogbone while retaining a 5.0 mm air gap between relays and screw terminals, plus dedicated `+15V / PWR GND` power entry on `DB4` (Rows 37 & 39).

---

## 2. Power Distribution & Load Rules
Star-wire the **Surface Dock Gen 1 PSU (Model 1749, 15V DC @ 6A / 90W)** in parallel to three feeds (*never* cascade 24V → 12V):

| Feed | Stage / Regulation | Bulk Decoupling | Target & Notes |
| :--- | :--- | :--- | :--- |
| **15V Input** | **5A–6A inline fuse** immediately after 7.4 × 5.0 mm plug | — | Verify barrel polarity with multimeter first |
| **+24V Rail** | **Jaycar XC4609** Boost (`15V → 24.0V`, dial before load) | 1000–2200 µF (35–50V) across `OUT±` | 2.0–2.5A continuous sweet spot (48–60W) |
| **+12V Rail** | **XL4015 5A** Buck (`15V → 12.0V`) | 1000–2200 µF (25V+) across `OUT±` | Dedicated to 12V pumps/solenoids (steady flow) |
| **+15V Bus** | Direct fused 15V → board `DB4` Row 37 / `PWR GND` Row 39 | — | Drives PC847 collectors, TD62083AP `COM`, coils |

* **Sequencing:** Run **1 load at a time** or stagger motor startups by **250–500 ms** so 3×–6× brushed-motor inrush spikes do not trip PSU overcurrent latch-off.
* **External Flyback Diodes (Mandatory):** Wire a **1N4007** or **1N5822** (cathode to `+V`, anode to `GND`) directly across every pump/solenoid to protect the HK4100F contacts (3A @ 30VDC resistive) and XC4609 35V output caps.

---

## 3. Per-Channel Signal Path & Electrical Budgets

| Stage | Signal Chain | Current / Voltage Budget |
| :--- | :--- | :--- |
| **Logic LED (3.3V)** | `MCP23017` → Green LED → `SIP #2 (330–680 Ω)` → `LOGIC GND` | ~2–4 mA/ch |
| **Opto Drive (3.3V)** | `MCP23017` → `JST-1` / Harness 1 → `PC847` A→K → `SIP #1 (220–330 Ω)` → `LOGIC GND` | ~6–9 mA/ch (saturates even at 50% CTR); **all 8 ON ≈ 96 mA** (< 125 mA MCP23017 limit) |
| **Driver (+15V)** | `+15V` → `PC847` C→E → Harness 2 / `JST-2` → `TD62083AP I1–I8` (int. 2.7 kΩ) | ~5 mA input (no external resistor); `Vce(sat) ≈ 1.0V`; `Pin 9 → PWR GND`, `Pin 10 (COM) → +15V` |
| **Coil + Dropper LED** | `+15V` → 5 mm Diffused Red/Yel/Grn LED (~2V) → `HK4100F` Coil → Harness 3 / `JST-3` → `TD62083AP O1–O8` | $15\text{V} - 2\text{V} - 1\text{V} \approx 12\text{V}$ across ~720 Ω coil → **~16.7 mA** (no series R); kickback circulates *forward* through LED via `Pin 10 COM` |

**Pre-Solder Checks:** (1) Measure relay coils — must be **~720 Ω** (`0.2W` sensitive `H`-coil); do **not** wire a 20 mA LED in series if a batch measures ~400 Ω (30 mA). (2) Verify relay `NO` vs `NC` continuity. (3) Confirm `PC847` pinout: left odd = Anode (`1,3,5,7`), even = Cathode (`2,4,6,8`); right opposite Anode = Collector (`16,14,12,10`), opposite Cathode = Emitter (`15,13,11,9`).

---

## 4. 10-Dogbone Perfboard Map (`DB0–DB9`, 30 × 43 Holes)
* **Grid:** 3-hole horizontal dogbones on 2.54 mm pitch (`Cols 0–29` × `Rows 0–42` ≈ **76.2 × 109.2 mm**).
* **Galvanic Isolation Moat:** Unbroken natural copper break between **`DB2` (Col 8)** and **`DB3` (Col 9)**. `LOGIC GND` and `PWR GND` never cross.

| Dogbone | Cols | Top Zone (Rows 2–20) | Lower Zone (Rows 25–39) | Full-Height / Relay Zone (Rows 2–40) |
| :--- | :---: | :--- | :--- | :--- |
| **`DB0`** | 0–2 | `JST-1` (bot, C0) · `MCP23017` 9-pin (C1, R10=`LOGIC GND`) · `3.3V LED A` (C2) | *Empty (moat buffer)* | — |
| **`DB1`** | 3–5 | `3.3V LED K` (C4) · `SIP #2` (C5, R2–10; R10=COM) · `SIP #1` (C5, R12–20; R12=COM) | *Empty (moat buffer)* | — |
| **`DB2`** | 6–8 | `PC847 #1/#2` Left (C7: R2–9 & R12–19; C6 free for H1 & SIP #1) | *Empty (>10 mm to JST-2)* | — |
| **MOAT** | **8\|9** | **Strict vertical copper break — zero traces or harnesses cross** | **Unbroken** | **Unbroken** |
| **`DB3`** | 9–11 | `PC847 #1/#2` Right (C10: R2–9 & R12–19; C11 free for +15V & H2) | `JST-2` (bot, C9, R25–32) · `TD62083AP` Left (C10, R25–33; R33=`GND`) · `PWR GND` vertical (C11, R33–39) | — |
| **`DB4`** | 12–14 | `+15V Bus #1` vertical (C12, R2–18; R2 tie `C14→C15`) | `TD62083AP` Right (C13, R25–33; R33=`COM→C15`) · `JST-3` (bot, C14, R25–32) · `15V PSU IN` (C13: R37=`+15V`, R39=`GND`) | — |
| **`DB5`** | 15–17 | — | — | `+15V Bus #2` (underside bare wire C17, R2–37) · `15V LED A` (C16 on `r`) |
| **`DB6`** | 18–20 | — | — | `15V LED K` (C18 on `r`) · `HK4100F Coil+` (C19 on `r`) · `Coil-` (C19 on `r+3`, H3 at C18) |
| **`DB7`** | 21–23 | — | — | `HK4100F COM` (C22 on `r` & `r+3`, internally bridged; steps `C23→C24` onto `r+2`) |
| **`DB8`** | 24–26 | — | — | `HK4100F NO` (C24 on `r`) · `COM` pass-through (`r+2`) · `NC` (C24 on `r+3`, unused) |
| **`DB9`** | 27–29 | — | — | 8× 2-pin **5.08 mm Screw Terminals** (C28: `NO` on `r`, `COM` on `r+2`) |

*Relay base rows (`r` at 5-row / 12.7 mm pitch):* `R1=2, R2=7, R3=12, R4=17, R5=22, R6=27, R7=32, R8=37`.

### Key Assembly & Underside Harness Notes
* **Underside 8-Pin JST-XH (`JST-1`, `JST-2`, `JST-3`):**
  * **Harness 1 (Logic only):** `JST-1` (`DB0` C0, R2–9) → `PC847` Anodes (`DB2` C6: R2,4,6,8,12,14,16,18).
  * **Harness 2 (Power only):** `PC847` Emitters (`DB3` C11: R3,5,7,9,13,15,17,19) → `JST-2` (`DB3` C9, R25–32).
  * **Harness 3 (Power only):** `JST-3` (`DB4` C14, R25–32) → `HK4100F Coil-` (`DB6` C18: R5,10,15,20,25,30,35,40).
  * **Orientation & Fit:** Mark **Pin 1** on the underside before mating. Orient `JST-2` and `JST-3` with **flat walls (2.35 mm) facing outward** and **keyed latches (3.40 mm) facing inward** under `TD62083AP` (5.9 mm gap between housings; `JST-3` clears `Col 16` LED pads by 2.7 mm). Standard 2.50 mm JST-XH fits 2.54 mm holes with 0.28 mm total flex across 8 pins.
* **`SIP #1` Shortcut:** Because `SIP #1` sits at `DB1` C5 (R12–20), **Rows 13, 15, 17, 19** connect straight across (`C5 → C6`) to `PC847 #2` cathodes; only Rows 14, 16, 18, 20 need short jumpers up to `PC847 #1` (R3, 5, 7, 9).
* **3.3V LED Fit (2.54 mm Pitch):** Standard 5 mm round LEDs exceed 2.54 mm row pitch; use **2×5 mm rectangular LEDs**, an **8/10-segment LED bar graph**, or **3 mm round LEDs** staggered across `Col 3–4`.
* **Load Contact Wiring:** Reinforce the short `NO` (`C24→C28`) and `COM` (`C22→C28`) paths with **20–22 AWG wire** for 2.5–3A loads.

---

## 5. Bill of Materials (BOM)
| Qty | Component | Spec / Notes |
| :---: | :--- | :--- |
| 1 | 15V 6A PSU + 5A–6A Inline Fuse | Microsoft Surface Dock Gen 1 (Model 1749, 90W) + fuse holder |
| 1 | Jaycar XC4609 Boost / 1× XL4015 Buck | `15V → 24.0V` boost & `15V → 12.0V` 5A buck |
| 2 | Bulk Electrolytic Capacitors | 1000–2200 µF (1× 35–50V for 24V rail; 1× 25V+ for 12V rail) |
| 2 | PC847 Quad Optocoupler | DIP-16 (8 isolated channels total) |
| 1 | TD62083AP Darlington Array | DIP-18 (8-ch low-side sink, internal 2.7 kΩ input R & clamp diodes) |
| 8 | HK4100F-DC12V-SHG Relay | 12V 0.2W (~720 Ω) SPDT 6-pin DIP, 3A @ 30VDC |
| 8 | 5 mm Diffused LED (15V Power) | Red / Yellow / Classic Green (~2V drop, series w/ coils) |
| 8 | Compact Green LED (3.3V Logic) | 2×5 mm rectangular, 8/10-seg bar graph, or staggered 3 mm LEDs |
| 2 | 9-Pin Bussed SIP Resistor Networks | #1: **220–330 Ω** (PC847 cathodes); #2: **330–680 Ω** (3.3V LEDs) |
| 3 | 8-Pin JST-XH Headers + Harnesses | Mounted vertically on underside (`JST-1`, `JST-2`, `JST-3`) |
| 8 (+1 opt.) | 2-Pin 5.08 mm Screw Terminals | 8× Load `NO`/`COM` outputs (`DB9`); +1 optional for `15V PSU IN` (`DB4` R37/39) |
| 8 | 1N4007 or 1N5822 Flyback Diodes | Mounted directly at each 12V/24V pump or solenoid |
| 1 | 2.54 mm 3-Hole Dogbone Perfboard | **Min. 10 dogbones (30 holes) × 43 rows** (fits standard 80 × 120 mm FR-4) |
