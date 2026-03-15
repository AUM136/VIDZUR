# ARIADNE — VAULT RESTRUCTURE DOCUMENT
**DATE:** 2026-03-09  
**SESSION:** S-003  
**STATUS:** Active — paste into Obsidian 000-ARIADNE/

---

## ANSWERS TO OPEN QUESTIONS

### MOD_KHAN_SYSTEM — WHERE DOES IT BELONG?
Move it. It belongs under **01-VIDZUR-EDU**.  
It is a pedagogical module reference — Khan Academy inspired curriculum mapping.  
It is not a system module. It is educational content architecture.  
Rename to: `EDU-MOD-KHAN` to stay consistent with naming convention.

---

### YGGDRASIL — WHY IS IT IN TWO PLACES?
You are not confused. There are genuinely two different things:

| Layer | What it is | Where it lives |
|-------|-----------|----------------|
| YGGDRASIL (software) | Mesh sync protocol, CRDT logic, node communication rules | 04-AI-STACK |
| Hardware Inventory | Physical machines, SSDs, GPUs, cables | 05-HARDWARE |

They reference each other but are not the same thing.  
YGGDRASIL is the *protocol*. The machines are the *substrate* it runs on.  
Think of it like: TCP/IP is not your router. One is software logic, one is metal.

**Fix:** In 04-AI-STACK/YGGDRASIL.md, add a link to 05-HARDWARE/MESH-NETWORK.md.  
That cross-link is what ARIADNE uses to navigate between them.

---

### INBOX — WHAT TO CALL IT
Current name `_inbox` is functional but generic.

**Recommended name: SCRIPTORIUM**

Medieval scriptoriums were where raw manuscripts were received, sorted, and copied into the permanent archive. That is exactly what you are doing — raw thoughts arrive, get processed, go to their permanent home.

- **SCRIPTORIUM** = staging area, raw input, copy-paste from chats
- **CODEX** = the permanent, organized version (your main folders)

The line separators you use in chats to divide topics — keep doing that. When you paste into SCRIPTORIUM, use `---` as the divider. ARIADNE reads `---` as a topic boundary.

---

### IMPROVEMENTS — WHAT TO CALL IT
**Recommended name: AMENDMENTS**

Fits the medieval/legal register. Amendments are formal changes to established structure. When something in the vault needs updating, it goes in AMENDMENTS first, then gets applied.

---

## COMPLETE VAULT STRUCTURE — 8 TOP-LEVEL FOLDERS

```
VIDZUR/
│
├── 000-ARIADNE/                        ← AI reads this first, always
│   ├── SESSION-LOG.md                  ← master index table
│   ├── RULES.md                        ← all locked decisions
│   ├── OPERATOR-PROFILE.md             ← OPUS-05 target
│   └── OPEN-QUESTIONS.md               ← active unresolved threads
│
├── 01-EDU/                             ← was VIDZUR-EDU
│   ├── EDU-MOD-KHAN.md                 ← moved from MODULES
│   ├── ALETHEIA-SESSION-PROTOCOL.md
│   └── BLOOM-FRAMEWORK.md
│
├── 02-TERRA/                           ← was VIDZUR-TERRA
│   ├── DATASETS.md
│   ├── SEED-CONCEPTS.md
│   ├── DELPHI-DATA-4TB.md              ← compile DELPHI output here
│   └── CIVILIZATIONS/                  ← world culture mapping, placeholder
│
├── 03-AI-STACK/                        ← was 04-AI-STACK
│   ├── ALETHEIA.md
│   ├── DELPHI.md
│   ├── TERRA.md
│   ├── SOCRATES.md
│   ├── YGGDRASIL.md                    ← protocol only, links to hardware
│   ├── ROSETTA.md
│   └── LOGOS/                          ← was VIDZUR-LOGOS
│
├── 04-HARDWARE/                        ← was 05-HARDWARE
│   ├── ATHELSTAN.md
│   ├── OFFICE-PC-PROTOTYPE.md          ← BENEDICT until Carolingian arrives
│   ├── CAROLINGIAN.md                  ← placeholder
│   ├── MESH-NETWORK.md                 ← physical node map
│   └── THERMAL-MONITORING.md           ← HWiNFO64 + MSI Afterburner setup
│
├── 05-OPERATIONS/                      ← was 06-OPERATIONS
│   ├── SCRIPTORIUM/                    ← was _inbox, raw input staging
│   │   └── INBOX.md                    ← paste raw chat content here
│   ├── AMENDMENTS/                     ← was Improvements
│   ├── BUILD/                          ← was build
│   ├── DEV/                            ← was dev
│   ├── CHAT-REGISTRY/                  ← current active chat links per AI
│   └── VAULT-RULES.md
│
├── 06-AI-PLATFORMS/                    ← was 07-AI-PLATFORMS, fully restructured
│   ├── CLAUDE-SONNET/
│   │   ├── PROMPTS/
│   │   ├── OBSERVATIONS/
│   │   ├── PHILOSOPHICAL-DEBATES/
│   │   ├── CODE/
│   │   └── SESSION-LOG.md
│   ├── CLAUDE-OPUS/
│   │   ├── OPERATOR-PROFILE/
│   │   ├── OBSERVATIONS/
│   │   └── SESSION-LOG.md
│   ├── GROK/
│   │   ├── OBSERVATIONS/
│   │   └── SESSION-LOG.md
│   └── [ADD-AI-HERE]/                  ← template, clone for each new AI
│
└── 07-STL-LIBRARY/                     ← was 600-STL-LIBRARY
    ├── MEDICAL/
    ├── WATER/
    ├── AGRICULTURE/
    ├── SHELTER/
    ├── ELECTRICAL/
    └── COMMUNICATION/
```

---

## SESSION LOG — CURRENT STATE

| ID | DATE | PLATFORM | ACTIVE | CLOSED | NEXT |
|----|------|----------|--------|--------|------|
| S-001 | 2026-03-09 | Sonnet 4.6 | ROSETTA syntax, OPUS-04 | Federated RAG, boot screen | OPUS-05 |
| S-002 | 2026-03-09 | Sonnet 4.6 | Obsidian structure | — | Build vault skeleton |
| S-003 | 2026-03-09 | Sonnet 4.6 | Vault restructure, MOD_KHAN, YGGDRASIL clarity | — | Apply structure, compile DELPHI-4TB |

---

## RULES — CURRENT SET

```
RULE-001: All project work originates in Obsidian.
          Drive = backup only. Claude = working session.
          Nothing is real until it is in the vault.

RULE-002: VIDZUR target is 2-3 node personal mesh.
          No school deployment pressure.
          Roadmap docs are reference only.

RULE-003: Medieval naming convention.
          World culture sourcing. English surface rendering.

RULE-004: Prompts and chat logs = one vault location (06-AI-PLATFORMS).
          AI-PLATFORMS = session observations and documentation only.

RULE-005: SCRIPTORIUM is the staging area.
          Raw content goes there first.
          ARIADNE routes it to permanent home.

RULE-006: HWiNFO64 + MSI Afterburner required on all inference machines.
          Thermal alerts: GPU 83°C warning / 90°C danger.
          Add to TODO for each node build.

RULE-007: MOD_KHAN_SYSTEM = EDU-MOD-KHAN under 01-EDU.
          MODULES folder is dissolved.

RULE-008: YGGDRASIL.md (AI-STACK) = protocol only.
          MESH-NETWORK.md (HARDWARE) = physical nodes only.
          Cross-link both files. Do not merge them.
```

---

## THREE OPTIONS FOR RUNNING THE MESH SYSTEM

### OPTION A — MESHTASTIC ONLY (Recommended for now)
LoRa radio mesh. No internet. No ISP. No attack surface.  
ATHELSTAN + Office PC communicate via Meshtastic nodes.  
Text queries only — low bandwidth but zero dependency.  
**Start here. Prove the mesh works before adding complexity.**

### OPTION B — LOCAL WIFI ONLY
Both machines on same router. No internet required.  
Higher bandwidth than Meshtastic — can sync model weights.  
Still fully offline. Tailscale not needed at 2-node local scale.  
**Use this for model weight sync alongside Meshtastic for queries.**

### OPTION C — TAILSCALE OVERLAY (Later)
Software mesh over internet. Useful when nodes are physically separated.  
Aces Range + your office on same virtual network.  
**Hold this until you have a reason to separate the nodes geographically.**

**Recommended path: A + B together. Meshtastic for queries, local WiFi for heavy sync.**

---

## DELPHI-DATA-4TB — COMPILE NOTE

The DELPHI data from OPUS-03 needs its own file.  
Create: `02-TERRA/DELPHI-DATA-4TB.md`  
Contents: all claim classifications, routing logic outputs, and reasoning graphs  
from the 4TB knowledge prompt response.  
This feeds TERRA directly — it is Socratic ammunition, not a fact store.

---

## OPEN QUESTIONS — CURRENT

- [ ] ROSETTA encoding syntax — what does it actually look like?
- [ ] Cross-domain federated RAG query handling
- [ ] First five minutes — stranger encounters device post-disaster
- [ ] CRDT schema design for YGGDRASIL sync
- [ ] ConceptID schema — THE critical architectural decision
- [ ] OPUS-05 operator profile prompt
- [ ] Two-node Meshtastic test network physical setup
- [ ] Compile DELPHI-DATA-4TB from OPUS-03 response
- [ ] HWiNFO64 thermal monitoring — install on ATHELSTAN

---

*ARIADNE — the thread through the labyrinth.*  
*Paste this file into 000-ARIADNE/ and update SESSION-LOG after each chat.*
