# CAROLINGIAN — Build List & Market Analysis
### VIDZUR Hardware | March 2026
### Role: Ace's Range Deployment — Primary Workhorse

---

## NAMING CONVENTION — LOCKED

| Context | Spelling |
|---|---|
| Windows hostname / file paths | `CAROLINGIAN` |
| All .md docs, VIDZUR prose references | `Carolingian` |
| Sister machine — Windows hostname / file paths | `AETHELSTAN` |
| Sister machine — All .md docs, VIDZUR prose references | `Æthelstan` |

---

## REFERENCE ASSETS

| Asset | Description | File |
|---|---|---|
| Carolingian Royal Monogram | Interlocked letter sigil — Carolingian chancery authentication mark. Use for: case badge, RYUJIN III LCD display art, stained glass panel design | `Carolingian_Monogram.png` |
| Æthelstan Illuminated Manuscript | Early 10th century — crowned king presenting gospel book. Gothic cathedral aesthetic reference for Æthelstan build | `Æthelstan_Pic.webp` |

---

## DESIGN PHILOSOPHY

Carolingian is not one figure — it is the **propagation system itself.** The Carolingian dynasty built the administrative infrastructure, standardized script (Carolingian minuscule), palatine schools, and networked monasteries that became the operating system of Western civilization. This machine is the deployment and propagation engine of VIDZUR. The name is exact.

Gothic cathedral aesthetic. Range deployment. Local AI inference. 3D print workstation. Maximum throughput.

---

## MEMORY MARKET OUTLOOK — Will 2027 Be "Normal"?

**Short answer: No. Not fully. And 2028 is at risk too.**

### The Timeline

- **Q1-Q2 2026 (NOW):** Peak pain. DRAM contract prices surged 55-60% in Q1 alone. DDR5 kits running 300-500% above mid-2025 levels. Stock is thin — scalpers and bots clearing inventory fast.
- **H2 2026:** Possible plateau as SK Hynix M16 fab ramps and some reallocation from HBM begins. Don't expect price drops — just slower increases.
- **2027:** Base case (60% probability) — gradual relief begins as Micron's Singapore and Taiwan fabs come online. Prices start trending down but remain well above 2024-2025 norms.
- **2028:** Full normalization IF AI buildout moderates. Intel CEO Lip-Bu Tan: "There's no relief until 2028." New fabs from Samsung (Pyeongtaek), SK Hynix (West Lafayette), and Micron (New York) reach volume production.
- **2028-2029 RISK:** If AI demand doesn't moderate, shortages extend. If it does moderate, possible oversupply crash.

### The Nvidia Problem

Nvidia has confirmed GPU supply will be "very tight for a couple of quarters" through fiscal 2027. They've reportedly cut RTX 50-series production 30-40% for H1 2026. No new gaming GPUs planned for 2026 — RTX 60-series pushed to 2028. They're prioritizing data center chips (Blackwell/Vera Rubin) where margins are 5-10x consumer.

**Strategy:** Buy components when you find them at reasonable markup. Waiting for "normal" could mean waiting 2+ years.

---

## CAROLINGIAN BUILD LIST

### FINAL CONFIRMED PARTS — ORDERED MARCH 2026

| # | Component | Part | Price Paid | Source |
|---|-----------|------|-----------|--------|
| 1 | **CPU** | AMD Ryzen 9 9950X3D 16-Core | $675.49 | Amazon |
| 2 | **Motherboard** | MSI MAG X870E Tomahawk WiFi | $248.44 | Amazon |
| 3 | **GPU** | Sapphire Pulse AMD Radeon RX 9070 XT 16GB | $769.99 | Amazon (Prime) |
| 4 | **RAM** | G.SKILL Trident Z5 Neo RGB 128GB (2x64GB) DDR5-6000 AMD EXPO | $2,138.99 | Amazon |
| 5 | **CPU Cooler** | ASUS ROG RYUJIN III 360 ARGB Extreme AIO | $397.00 | Amazon |
| 6 | **PSU** | Corsair HX1000 1000W 80+ Platinum Fully Modular | ~$190.00 | Amazon (buy direct — avoid 3rd party markup) |
| 7 | **NVMe SSD** | Samsung 990 Pro 4TB w/ Heatsink (Gen4 NVMe) | $689.99 | Amazon |
| 8 | **Case** | HYTE Y70 Touch Infinite Dual Chamber | $388.99 | Amazon |
| 9 | **Case Fans** | be quiet! Silent Wings 4 120mm PWM x7 | $24.15/ea | Amazon |
| 10 | **Thermal Paste** | Thermal Grizzly Kryonaut Extreme 2g | $24.99 | Amazon |
| 11 | **Portable SSD** | Samsung T7 Shield 1TB USB 3.2 | $224.99 | Amazon |
| 12 | **T7 Case** | Encased Magnetic Case for Samsung T7 | $19.79 | Amazon |
| 13 | **SD Reader** | uni USB-C to Micro SD Card Reader USB 3.0 | $9.95 | Amazon |

**TOTAL SPENT: ~$5,974**

---

## WHY THESE PARTS

**CPU — Ryzen 9 9950X3D**
- 16C/32T — handles AI inference, 3D print slicing (PrusaSlicer, Bambu, Chitubox), and VIDZUR workloads simultaneously
- 3D V-Cache dramatically accelerates complex multi-part slicing jobs
- AM5 platform — support runway through 2027+
- DDR5-6000 is AMD's sweet spot — matches the G.SKILL EXPO kit perfectly

**Motherboard — MSI MAG X870E Tomahawk WiFi**
- X870E chipset: PCIe 5.0 on both GPU slot AND M.2 — top tier
- 80A SPS VRM — handles the 9950X3D's 170W TDP properly
- Wi-Fi 7 + 5G LAN
- Stays in the Tomahawk line consistent across VIDZUR hardware fleet

**GPU — Sapphire RX 9070 XT 16GB**
- 16GB VRAM for local model inference via ROCm/Ollama
- AMD RDNA 4 — ROCm support mature for PyTorch inference
- Less affected by GDDR shortage than Nvidia (Nvidia prioritizing AI datacenter)
- Significantly cheaper than RTX 5070 Ti / 5080 at current markup

**RAM — G.SKILL Trident Z5 Neo RGB 128GB (2x64GB) DDR5-6000**
- 2-stick config runs faster and more stable than 4-stick on AM5
- AMD EXPO + Intel XMP 3.0 dual certified
- 2 slots still open for future expansion to 256GB
- CL34 at 6000MHz — AM5 sweet spot

**CPU Cooler — ASUS ROG RYUJIN III 360 ARGB Extreme**
- Full self-contained AIO — NOT the water block only variant
- Asetek Gen8 V2 pump — best generation available
- Ryzen 9000-series ready, AM5 compatible
- 3.5" LCD display — customizable with Carolingian monogram sigil
- 360mm radiator mounts in HYTE Y70 top chamber

**PSU — Corsair HX1000 1000W Platinum**
- 9950X3D (170W) + RX 9070 XT (250W) + system = ~500W peak draw
- 1000W gives full headroom for sustained AI + slicing workloads
- 80+ Platinum — clean power, less heat, longer component life
- Fully modular — clean cable routing in Y70's dual chamber layout
- **Buy from Amazon direct only — third party sellers price-gouging to $398+**

**SSD — Samsung 990 Pro 4TB w/ Heatsink**
- 7,450MB/s read — handles large slicing files and LLM model loading
- Heatsink version preferred: sustained AI/3D workloads cause thermal throttling without it
- **Install note:** Remove X870E's M.2 cover, use Samsung heatsink in its place — do not stack both

**Case — HYTE Y70 Touch Infinite**
- Panoramic tempered glass — maximum stained glass panel real estate
- Dual chamber layout — clean cable management
- Touchscreen integrated display
- Cathedral mod kits available — Etsy or DM @ZombieTechGaming

**Fans — be quiet! Silent Wings 4 120mm x7**
- Fan layout: 3 front intake + 3 top exhaust + 1 rear exhaust
- Among the quietest high-static-pressure 120mm fans available
- Critical for sustained quiet operation during AI inference runs at range

---

## SSD INSTALLATION — STEP BY STEP

1. Remove the X870E Tomahawk's M.2 slot cover (two screws)
2. Slide Samsung 990 Pro into the M.2_1 slot (top slot, Gen5 capable — future-proof)
3. The Samsung heatsink replaces the board's M.2 cover — do not reinstall the board's cover
4. Secure the drive with the single retention screw

---

## THERMAL PASTE — RYUJIN III NOTE

The RYUJIN III ships with thermal paste pre-applied to the pump head. The Kryonaut Extreme is optional but recommended for max thermals on the 9950X3D at 170W TDP. If applying:
1. Clean the pre-applied paste from the pump head with isopropyl alcohol
2. Apply a pea-sized amount of Kryonaut Extreme to the CPU IHS center
3. The pump head spreads it on mount — do not pre-spread

---

## BIOS FLASH WARNING — READ BEFORE BUILD

The X870E Tomahawk **may ship with a BIOS version that does not support the 9950X3D.**

**Before installing CPU:**
1. Go to: `msi.com → Support → Motherboard → MAG X870E TOMAHAWK WIFI → CPU Support List`
2. Confirm 9950X3D is listed for your shipped BIOS version
3. If not: use MSI BIOS Flashback (no CPU required) to update before installing the 9950X3D
4. Flashback button is on the rear I/O panel — hold 3 seconds with USB drive in the Flashback port

---

## BUILD ORDER

1. Flash BIOS if needed — before CPU goes in
2. Install CPU in socket — ZIF, no force required
3. Install RAM — slots A2 and B2 (check X870E manual — not always the obvious slots)
4. Mount RYUJIN III pump head to CPU
5. Install motherboard into case
6. Mount RYUJIN III radiator to top of case (3x120mm exhaust)
7. Install GPU in PCIe x16 slot
8. Install Samsung 990 Pro in M.2_1 slot
9. Connect PSU cables — modular, only connect what you need
10. Install 7x be quiet! Silent Wings 4 (3 front intake, 3 top with radiator, 1 rear exhaust)
11. Cable manage through dual chamber
12. Bare POST test before closing — 1 RAM stick, confirm boot into BIOS
13. Install both RAM sticks, enable EXPO profile in BIOS → DDR5-6000
14. Close case, full boot to OS

---

## ÆTHELSTAN RAM SITUATION

The Kingston FURY 2x48GB DDR5-6000 (96GB) stays in Æthelstan. Do NOT pull it for Carolingian — Carolingian has its own 128GB G.SKILL kit.

Æthelstan's config remains:
- 2x48GB DDR5-6000 (96GB total)
- 2 slots still open for future 2x48GB expansion to 192GB
- Revisit expansion in late 2027 when prices normalize

---

## FILE PATH

`C:\VIDZUR\Vault\05-HARDWARE\CAROLINGIAN-BUILD.md`
*Renamed from: BENEDICT-BUILD.md — March 2026*
*See also: HARDWARE-INVENTORY.md (Æthelstan specs)*
