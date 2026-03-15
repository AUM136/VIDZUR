# PROJECT VIDZUR — MASTER OVERVIEW
**Created:** March 5, 2026 | **Last Updated:** March 6, 2026
**Callsign:** AUM136
**Philosophical Foundation:** SPANDA — the primordial toroidal creative pulse
**Core Frequency:** 7.83 Hz (Schumann) / 136.1 Hz (Earth OM)

> *"Knowing is seeing. Seeing is free."*
> *VID (to see/know) + ZUR (infinite toroidal time) = VIDZUR*

---

## THE THREE PROJECTS

| Project                      | Codename         | Status             | Purpose                                                 |
| ---------------------------- | ---------------- | ------------------ | ------------------------------------------------------- |
| Open Source Education System | **VIDZUR-EDU**   | Active Development | Teach humanity to think, question, and govern itself    |
| Survival AI Device           | **VIDZUR-TERRA** | Concept Phase      | If the grid fails, guide civilization back — and better |
| Book Series                  | **VIDZUR-LOGOS** | Concept Phase      | Seed these ideas into culture permanently               |

---

## HARDWARE ECOSYSTEM — CURRENT STATUS

| Device                                  | Name          | Tier     | Status              | Role                               |
| --------------------------------------- | ------------- | -------- | ------------------- | ---------------------------------- |
| Home PC (i9-14900KF/96GB/RTX 4090→5080) | **ATHELSTAN** | Medieval | ✅ FULLY OPERATIONAL | Primary dev node — full stack live |
| Previous machine                        | **PRAUS**     | Medieval | ⚠️ Migration source | Files need transfer to ATHELSTAN   |
| PortaPack H2 + HackRF                   | **HERMES**    | Greek    | Active              | Signal intelligence, radio         |
| Tempest 1101 Pro                        | **DAIMON**    | Greek    | Planned             | Field laptop                       |
| NAS (to acquire)                        | **ENKIDU**    | Sumerian | ⬜ Pending           | Mass storage, model hosting        |
| AI inference server                     | **NAMZU**     | Sumerian | ⬜ Pending           | Dedicated AI endpoint              |
| Meshtastic mesh                         | **YGGDRASIL** | Norse    | ⬜ In progress       | Distributed resilience network     |

---

## AI STACK — CURRENT STATUS

| Name | Model | Status | Role |
|------|-------|--------|------|
| **SOCRATES** | Claude Sonnet | ✅ Active | Daily dev, writing, curriculum — this session |
| **NOUS** | Claude Opus | ⬜ Ready | Architectural decisions only |
| **HERMES-ECHO** | Claude Haiku | ⬜ Ready | High-volume lightweight |
| **NAMZU-CORE** | phi3:mini via Ollama | ✅ LIVE ON ATHELSTAN | Local offline AI — first Socratic response confirmed |
| **GNOMON** | Custom layer | ⬜ Design phase | Learner cognitive mapping |

---

## ATHELSTAN — INSTALLED STACK (March 6, 2026)

```
✅ Windows 11 — dark theme active
✅ Git 2.53.0
✅ VS Code 1.110.0
✅ Python 3.14.3 + AI packages (anthropic, langchain, chromadb, fastapi, etc.)
✅ Node.js v24.14.0
✅ Ollama — phi3:mini pulled (NAMZU-CORE ALIVE)
✅ Obsidian — vault open at C:\VIDZUR\Vault\
✅ Ubuntu 22.04 LTS (WSL2)
✅ ShareX 19.0.2
✅ Notepad++ 8.9.2
✅ 7-Zip
✅ PowerToys
✅ Bitwarden (planned — Bastion setup)
✅ Norton exclusions needed: C:\VIDZUR\ and Ollama paths
```

---

## VIDZUR FOLDER STRUCTURE — ATHELSTAN

```
C:\VIDZUR\
├── dev\
│   ├── vidzur-edu\
│   ├── vidzur-terra\
│   ├── vidzur-logos\
│   ├── vidzur-core\
│   └── vidzur-ops\        ← VIDZUR_OPS.jsx lives here
├── Data\
├── GoBag\                 ← device-stamp.html, device-profiles.jsx
├── Models\
├── Vault\                 ← All .md files, Obsidian vault
├── assets\
│   ├── exports\
│   ├── media\
│   │   └── 3d-prints\
│   └── reference\
└── logs\
```

---

## VIDZUR-KIT DEPLOYMENT DRIVE — COMPLETE

**Drive:** 256GB micro SD (formerly Elektron library) — formatted exFAT, labeled VIDZUR-KIT

```
F:\VIDZUR-KIT\
├── 00_START_HERE\    ✅ device-stamp.html, device-profiles.jsx, VIDZUR_GOBAG_MANIFEST.md
├── 01_installers\
│   ├── TYPE_A\       ✅ Git, VSCode, Ollama, Obsidian, Python, Node, ShareX, Notepad++, 7-Zip
│   ├── TYPE_B\       ⬜ Office productivity subset (pending)
│   └── TYPE_C\       ⬜ 3D printing subset (pending)
├── 02_models\        ⬜ Empty — phi3:mini too large for 256GB (lives on ATHELSTAN/ENKIDU)
├── 03_vault\         ✅ All VIDZUR .md files + Obsidian config
├── 04_dev\           ✅ Code files
└── 05_scripts\       ✅ setup.bat one-click installer
```

**Deployment Types:**
- TYPE_A: Full dev node (Bastion dev machine)
- TYPE_B: Office productivity (Ace office, employee machines)
- TYPE_C: 3D printing nodes

---

## CONNECTED TOOLS (Claude)

| Tool | Status | Notes |
|------|--------|-------|
| Google Drive | ✅ Connected | Direct file access |
| GitHub | ✅ Connected | Repo management |
| Gmail | ✅ Connected | AUM136 outreach |
| Google Calendar | ✅ Connected | Sessions scheduled |
| Canva | ✅ Connected | Brand assets |

---

## CALENDAR EVENTS SCHEDULED

| Event | Date | Recurring |
|-------|------|-----------|
| VIDZUR — ATHELSTAN Setup Session | March 6, 10am-1pm MT | No |
| VIDZUR — AI Skills Study Block | March 7, 9-11am MT | Weekly Saturdays |
| VIDZUR — Master Drive Build Session | March 8, 10am-1pm MT | No |

---

## STORAGE ASSETS

| Device | Size | Purpose | Status |
|--------|------|---------|--------|
| 256GB micro SD | 230.9GB usable | VIDZUR-KIT deployment drive | ✅ Built |
| 1TB Hunyeiz micro SD | 1TB | Video/media storage (VIDZUR-TERRA trade skills) | Available |
| Kasa camera SD | Small | Security camera | Return to camera |
| ATHELSTAN C: | 3.58TB | Primary dev | Active |
| ATHELSTAN D: | 3.72TB | Overflow/large storage | Available |
| ATHELSTAN E: | 3.72TB | Models/backups | Available |

---

## NEXT ACTIONS

### Immediate
- [x] Add Norton exclusions: `C:\VIDZUR\` and `C:\Users\jbren\AppData\Local\Programs\Ollama\`
- [ ] Set up Bitwarden on Bastion machine → create credential vault
- [x] Transfer PRAUS files via Nearby Sharing (Settings → System → Nearby Sharing)
- [x] Populate VIDZUR-KIT TYPE_B and TYPE_C installer folders
- [x] Test VIDZUR-KIT deployment on Bastion machine

### This Week
- [x] GitHub org setup: vidzur-project → repos: vidzur-edu, vidzur-terra, vidzur-logos
- [ ] First NOUS architectural session: "How do we track cognitive development without grades?"
- [ ] RTX 5080 swap when it arrives (ATHELSTAN specs update pending)
- [ ] Set up Anthropic API account → get API key → test SOCRATES engine

### Writing (VIDZUR-LOGOS)
- [ ] Book 1 Chapter 1 — "The Indifferent Room" — McGinnis moment as opening
- [ ] First SOCRATES writing session — run chapter through Socratic process
- [ ] Author platform concept as AUM136

---

## OPERATING PRINCIPLES
1. Open source everything — GPL v3
2. Trademark the name, not the idea
3. No advertising, no data selling, no engagement optimization
4. AI is a bridge to human connection, not a replacement
5. Steel-man all opposing views before dismantling them
6. Concrete before abstract — always
7. The learner's curiosity is the curriculum
8. A content populace is harder to send to war — this is a feature
