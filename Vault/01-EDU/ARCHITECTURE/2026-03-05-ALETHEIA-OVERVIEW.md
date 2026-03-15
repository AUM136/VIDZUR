# JB Session Log — March 5, 2026
*Full day session — ROG Flow Z13 setup and organization*

---

## SESSION SUMMARY

### What We Accomplished

**Windows Setup Script (JB_Setup.ps1)**
- Built a master PowerShell setup script from scratch
- Fixed multiple syntax errors across 3 iterations
- Successfully ran on ROG — installed 14 of 17 packages
- Script creates full C:\Software\ folder structure automatically
- Bakes in GodMode, dark mode, clipboard history, file extensions visible

**Folder Structure — COMPLETE ✅**
```
C:\Software\
├── Portables\
├── Installers\
├── Scripts\         ← JB_Setup.ps1, Snooty.theme, JB_Master_Reference.md
├── Tools\           ← GodMode folder lives here
├── RF\
├── Fabrication\     ← OrcaSlicer installed here
├── Security\
├── Dev\
└── AI_Workspace\    ← All key docs live here
```

**Files in AI_Workspace:**
- JB_Learning_Profile_v2.pdf
- JB_Master_Reference.md
- JB_Shopping_and_Projects.md
- AcesRange_Architecture_v1.2

**Software Installed This Session**
- Python 3.12 ✅
- Git ✅
- VS Code ✅
- VLC ✅
- HandBrake ✅
- Rufus ✅
- 7-Zip ✅
- Wireshark ✅
- PuTTY ✅
- WinSCP ✅
- CPU-Z ✅
- GPU-Z ✅
- CrystalDiskInfo ✅
- Angry IP Scanner ✅
- WSL2 (installed, reboot completed) ✅
- OrcaSlicer (manual, C:\Software\Fabrication\) ✅
- Python packages: meshtastic, flask, requests, pyserial, rich ✅

**OneDrive**
- Confirmed OneDrive was silently backing up Desktop/Docs/Pictures
- Moved all working files from OneDrive path to C:\Software\
- OneDrive was not running at session end

**Browser**
- Identified Snooty contrast theme was controlling toolbar colors
- Switched Brave to Dark Mode Red theme from Chrome Web Store
- Resolved bookmarks bar readability issue

**Node Naming — Norse Framework Established**
| Device | Name | Meaning |
|--------|------|---------|
| ROG Flow Z13 | Praus | Disciplined warrior |
| Alienware i9 | Mjolnir | Raw power |
| Pi 5 field computer | Loki | Shape-shifter |
| T-Beam #1 — Ace's Range | Yggdrasil | World tree, central hub |
| T-Beam #2 — Keystone | Asgard | Home base |
| T-Embed CC1101 | Huginn | Odin's raven, field eyes |
| Ammo can solar — Ace's Range | Heimdall | The watchman |
| Ammo can solar — Keystone | Muninn | Odin's memory raven |

**Dashcam (Terunsoul)**
- Confirmed supports up to 512GB microSD
- Comes with 128GB card included
- Needs U3/Class 10 endurance card if replacement needed
- Samsung PRO Endurance recommended
- Format monthly for optimal performance

**SD Card Reference**
- Standard microSD — Pi, T-Beam, T-Embed, general use
- V30+ — 4K video recording only
- Endurance/SLC — dashcams, security cameras, constant write
- 1TB USB — fine for bulk transfer, NOT for booting/flashing

---

## REMAINING SOFTWARE TO INSTALL

### Run JB_Setup.ps1 on Alienware (Mjolnir) next
Same script, same result.

### Bookmarks to add in Brave
- itslitho.com — lithophane generator
- wiki.bruce.computer — T-Embed Bruce firmware reference
- openscad.org/documentation — OpenSCAD reference


---

## NOTES
- Weekly usage limit at 75% at end of session — resets check Settings → Usage
- Long sessions burn usage faster due to context window accumulation
- Consider Claude Max 5x ($100/mo) given usage pattern
- Snooty.theme stored in C:\Software\Scripts\ — double-click to reapply if needed
- GodMode at C:\Software\Tools\GodMode.{ED7BA470-8E54-465E-825C-99712043E01C}

