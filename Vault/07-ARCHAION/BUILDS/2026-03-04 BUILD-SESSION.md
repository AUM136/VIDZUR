# Ace's Range — Architecture Build Session | March 4, 2026

> **One-line summary:** First full inventory and architecture documentation session for Ace's Range (Cheyenne WY) — produced master infrastructure blueprint v1.1 covering network, AV, computing, power, lighting, security, fabrication, and RF lab across 40+ photo scans.

---

## Session Overview

**Date:** Wednesday, March 4, 2026  
**Duration:** Extended single session (hit photo upload limit)  
**Output:** AcesRange_Architecture_v1.1.docx  
**Next session:** Continue photo inventory in new chat thread — Claude will retrieve this context via past chats tool

---

## What Was Accomplished

### Document Produced
- **AcesRange_Architecture_v1.0** — initial build from prior session context
- **AcesRange_Architecture_v1.1** — updated after this session's photo inventory
- 7 sections: Executive Summary, Full Inventory (10 subsections), Target Architecture, RF Awareness, Vendor Contacts, Implementation Roadmap (6 phases), Known Issues tracker

### Equipment Cataloged This Session
Photo inventory across ~30 images covering:

**Computing**
- Alienware m15/m16 laptop (Core i9) — designated field operations machine
- Dell XPS 8960 tower — Service Tag: HMLZDZ3 — primary workstation candidate
- Microsoft Surface — S/N: R9PT80SX18D — tablet/control panel candidate
- INIU BI-B64 power bank (27000mAh / 140W C1 / 45W C2 / 18W A) — field kit for Alienware

**Security & RF Lab**
- HackRF One + PortaPack H2 — 1MHz-6GHz SDR (receive-only near Warren AFB)
- NanoVNA — vector network analyzer
- Proxmark3 Easy 512k — RFID/NFC research tool
- IF ANT 500UH — 125kHz LF antenna for Proxmark3
- Flipper Zero — multi-tool RF/IR/NFC/sub-GHz
- Alfa AWUS036ACHM — high-gain WiFi adapter, monitor mode + packet injection
- Kali Linux USB drive — bootable penetration testing OS
- Thetis Nano-A FIDO2 key — hardware 2FA
- Apricorn Aegis Padlock DT (4TB, 256-bit encrypted) + additional Apricorn drives
- Safewave ODIN — hardware crypto wallet

**Electronics Lab**
- Hakko FX-888D soldering station (ESD safe)
- Elegoo Arduino Mega 2560 "Most Complete Starter Kit"
- SunFounder Arduino UNO R3 Inventor Lab Kit
- Inventr "30 Days Lost in Space" Arduino kit
- Atomic Bear breadboard prototyping kit
- JST connector assortment with pre-wired pigtails
- Tuofeng solid single-core tinned copper wire
- Besitu 1760pc M2-M5 metric bolt/nut kit
- 1080pc stainless hex socket screw set
- Helipounder washer kit
- Bojack 840pc electronics component assortment
- Resistor/LED/transistor/capacitor assortments
- Perfboard and PCB blanks
- GoodWorks helping hands / PCB vise
- Moread ESD anti-static bags
- Small DC gear motors
- Urgenex RC NiMH battery pack

**Fabrication**
- 3D scanner (Revopoint-style) — hard case with turntable and calibration bust
- 3DZWMAN vertical heat press machine
- Milwaukee PACKOUT modular tool storage system
- E99 folding camera drone (boxed)
- Triple monitor mount (gas spring, USB ports, boxed)

**Venue Hardware Confirmed**
- TrackMan Doppler golf radar units — one per golf bay (qty TBD, ~$15-25k each)
- Multiple Gosmart/Govee LED strip stock (uninstalled)
- Copper foil tape rolls

---

## Key Decisions Made

- **Alienware laptop battery life:** Set power mode to Best Efficiency, disable NVIDIA GPU in Device Manager for field work, use INIU bank C1 (140W) for laptop + C2 (45W) for iPad simultaneously
- **Flipper Zero** designated as first tool for identifying rock wall LED controller protocol before ESP32/WLED migration
- **Proxmark3 + 125kHz antenna** — designated for access control security audit in Phase 6
- **Dell XPS 8960** — better primary workstation than Alienware laptops for build/admin work
- **3D scanner** — use for scanning physical venue assets to create printable replacement parts

---

## Active Issues (Unchanged from v1.0)


```
| Issue | Priority | Action |
| ------------------------------------- | -------- | --------------------------------- |
| Q-SYS Core Nano offline               | CRITICAL | CALL CAP-COM                      |
| LVS battery warranty unvalidated      | CRITICAL | Call LVS (610) 868-5400           |
| All device IPs on DHCP                | HIGH     | Phase 1: pfSense static leases    |
| Capital Comms VPN blocks local access | HIGH     | Phase 1: pfSense transition       |
| Force Dynamics 401cr protocol unknown | MEDIUM   | Phase 5 research                  |
| Rock wall LEDs cloud-dependent        | MEDIUM   | Phase 4: Flipper → WLED migration |

---

## Architecture Document Status

| Version | Date | Changes |
|---------|------|---------|
| v1.0 | March 4, 2026 | Initial document — prior session inventory |
| v1.1 | March 4, 2026 | Added: field kit, security toolkit, electronics lab, fabrication, TrackMan, Surface, XPS 8960 |
| v1.2 | TBD | Next photo batch — continue in new chat thread |

---

## Notes on Claude Interaction

- Claude retrieved prior session context using past chats tool at session start
- Photo upload limit reached — continue in new chat, Claude will search for this session
- Documents generated programmatically via Node.js + docx library in Claude's Linux container
- All service tags, serial numbers, and vendor contacts captured in the doc

---

## Vendor Quick Reference

| Vendor | Phone | Priority |
|--------|-------|----------|
| CAV Front Range (Ian Catellier) | (307) 638-8263 | CALL NOW — Q-SYS fix |
| Capital Communications | (307) 635-9295 | Static IPs interim |
| LVS Emergency Power | (610) 868-5400 | CALL NOW — warranty |
| Blue Peak Business | 866-991-7490 | ISP |
| APi Systems (fire) | 1-866-866-5222 | Fire alarm maintenance |
```


---

*Session log generated by Claude (claude.ai) — March 4, 2026*
