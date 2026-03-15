---

tags:

  - VIDZUR

  - FOUNDRY

  - HARDWARE

  - INFRASTRUCTURE

  - BUILD

  - REFERENCE

  - ACTIVE

type: BUILD

domain: 03-FOUNDRY

date: 2026-03-13

time: 23:36

---

  

# 2026-03-13-2336-RELATIVTY-HADESVR-BUILD

**agent:** SOCRATES

**domain:** 03-FOUNDRY

**date:** 2026-03-13 23:36

  

---

  

## WHAT THIS IS

Relativty and HadesVR are open source DIY VR headsets — not consumer products.

No store. No kit. You build it yourself from files, cheap parts, and a 3D printer.

Relativty was built by two teenagers in a bedroom with a soldering iron.

Everything needed lives in GitHub repos. Community support via Discord.

This doc is the build reference for executing that on [[ATHELSTAN]] + Bambu X1C.

  

---

  

## RELATIVTY vs HADESVR — CHOOSE ONE

  

### Relativty — 3-DoF (simpler, starter build)

Tracks head ROTATION only — left/right, up/down, tilt.

Cannot track physical position — you can look around but not walk in VR.

Good for: VR video, basic experiences, learning the build process.

Not good for: room-scale gaming, full motion tracking.

GitHub: https://github.com/relativty/Relativty

Difficulty: Medium — Arduino firmware + 3D print + display wiring.

  

### HadesVR — 6-DoF (full build, recommended)

Tracks head rotation AND physical position in space — full room-scale VR.

Controller support included — full SteamVR compatible.

Good for: actual VR gaming, room-scale, proper immersive experience.

Relativty team themselves recommend HadesVR for full-featured build.

GitHub: https://github.com/HadesVR/HadesVR

Difficulty: Higher — additional IMU arrays, more calibration, controller build.

**Recommendation: Build Relativty first to learn the process. Upgrade to HadesVR.**

  

---

  

## BILL OF MATERIALS — RELATIVTY

  

### Electronics

| Part | Spec | Source | Approx Cost |

|---|---|---|---|

| Display + driver board | 2560x1440 LCD, buy as bundle | AliExpress | $150 |

| Arduino Due | ARM Cortex-M3, standard board | Amazon / AliExpress | $20 |

| MPU-6050 | IMU / accelerometer for head tracking | AliExpress | $5 |

| OR: Custom Relativty PCB | Atmel SAM3X8E, Gerber files in repo | JLCPCB | $4 |

| USB cable | Arduino Due connection | On hand | $0 |

  

### Mechanical

| Part | Spec | Source | Approx Cost |

|---|---|---|---|

| 3D printed shell | STL files in Relativty_Mechanical_build/ | Print on Bambu X1C | ~$15 filament |

| Fresnel lenses | 40mm diameter / 50mm focal length | AliExpress | $10 |

| HTC Vive strap + foam | Replacement parts, standard fit | AliExpress | $20 |

| Screws | BOM in screws_BOM.xlsx in repo | Hardware store | $5 |

  

**TOTAL: ~$200-225**

  

### Prescription lens addition

VirtuClear inserts: ~$60-80 — submit prescription, inserts clip inside headset.

Design note: leave clearance gap in shell print between lens and display for inserts.

Modify STL in Shapr3D before printing if prescription support needed from day one.

https://www.virtuclear.com

  

---

  

## BUILD SEQUENCE — RELATIVTY

  

### Phase 1 — Electronics

1. Order display + driver board bundle from AliExpress — buy as matched set, compatibility critical.

2. Order Arduino Due OR order custom PCB from JLCPCB using Gerber files at:

   `Relativty_Electronics_build/GerberFiles.zip`

3. Order MPU-6050 from AliExpress.

4. Wire MPU-6050 to Arduino Due:

   ```

   MPU-6050 VCC  → Arduino 5V

   MPU-6050 GND  → Arduino GND

   MPU-6050 SDA  → Arduino pin 20

   MPU-6050 SCL  → Arduino pin 21

   MPU-6050 INT  → Arduino pin 2

   ```

  

### Phase 2 — Firmware

5. Install Arduino IDE on [[ATHELSTAN]].

6. Install FastIMU library via Arduino Library Manager.

7. Add Relativty board to Arduino IDE — paste this JSON URL in Additional Boards Manager:

   `https://raw.githubusercontent.com/relativty/Relativty/master/Relativty_Firmware/package_Relativty_board_index.json`

8. Select Relativty board under Tools → Boards.

9. Open `Relativty_Firmware/firmware/firmware.ino`.

10. Upload to Arduino Due.

11. Open Serial Monitor — run IMU calibration sequence (only once, stored in EEPROM).

  

### Phase 3 — 3D Print

12. Clone repo: `git clone https://github.com/relativty/Relativty`

13. Find STL files in `Relativty_Mechanical_build/` folder.

14. Open in OrcaSlicer on [[ATHELSTAN]].

15. Recommended filament: PETG (durable, slight flex, good for wearables) or PCTG.

16. If adding prescription inserts: open STL in Shapr3D first, add 3-4mm clearance gap behind lenses.

17. Print shell, print any brackets or clips.

  

### Phase 4 — Assembly

18. Insert display into printed shell — secure with screws per screws_BOM.xlsx.

19. Mount Fresnel lenses in lens housing — confirm 50mm focal length alignment.

20. Connect display driver board to computer via HDMI/DisplayPort (display connects to PC, NOT to Arduino).

21. Connect Arduino Due to PC via USB.

22. Attach HTC Vive strap and foam facial interface.

  

### Phase 5 — Software

23. Install Steam and SteamVR on [[ATHELSTAN]].

24. Install Relativty SteamVR driver from `Relativty_Driver/Relativty/` folder.

25. Edit config: `Relativty_Driver/Relativty/resources/settings/default.vrsettings`

26. Launch SteamVR — headset should appear as connected device.

27. Test with any SteamVR compatible experience.

  

---

  

## HADESVR UPGRADE PATH

After Relativty is working — upgrade to HadesVR for 6-DoF.

Same display, same printer, same basic assembly.

Additional parts: second IMU array for positional tracking, controller hardware.

Full guide at: https://github.com/HadesVR/HadesVR

Community help: same Discord as Relativty — https://discord.gg/relativty

  

---

  

## FILAMENT RECOMMENDATION FOR SHELL

PETG — primary choice. Durable, slightly flexible, comfortable against face, good layer adhesion.

PCTG — better if you want more rigidity and heat resistance.

Avoid PLA — too brittle for wearable use, distorts with body heat over time.

CF variants not needed — no structural load, plain PETG sufficient.

  

---

  

## DISPLAY SOURCING NOTE

Display + driver board MUST be purchased as a matched bundle.

AliExpress vendors often sell matched pairs — look for "VR display module 2560x1440 with driver board."

If bought separately there is no guarantee of compatibility.

Test display on PC before final assembly — connect driver board to PC, confirm image output.

Refer to HadesVR documentation for current recommended display options:

https://github.com/HadesVR/HadesVR (displays section)

  

---

  

## JLCPCB PCB ORDER PROCESS

1. Download `Relativty_Electronics_build/GerberFiles.zip` from repo.

2. Go to https://jlcpcb.com

3. Upload Gerber zip file.

4. Default settings are fine — PCB qty 5 minimum, ~$4 total.

5. Shipping to Cheyenne WY ~2-3 weeks standard, 1 week express.

6. BOM for components: `Relativty_Electronics_build/Assembly/jlcpcb.com_motherboard_BOM.csv`

  

---

  

## COMMUNITY AND SUPPORT

Relativty Discord (build help, community): https://discord.gg/relativty

Relativty GitHub: https://github.com/relativty/Relativty

HadesVR GitHub: https://github.com/HadesVR/HadesVR

Hackster build guide: https://www.hackster.io/news/relativty-is-an-open-source-vr-headset-you-can-build-for-200-cfe0bd1ec522

  

---

  

## REFERENCE

[[02-TERRA/2026-03-13-2336-AR-VR-WEARABLE-LANDSCAPE]]

[[03-FOUNDRY/ATHELSTAN]]

[[08-LOGOS/_ARCHITECTURE-REGISTRY]]

VirtuClear prescription inserts: https://www.virtuclear.com

JLCPCB PCB fabrication: https://jlcpcb.com