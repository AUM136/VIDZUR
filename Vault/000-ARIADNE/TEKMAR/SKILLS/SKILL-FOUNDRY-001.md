---
title: "SKILL-FOUNDRY-001: Hardware Specification and Thermal Monitoring"
project: VIDZUR
folder: 05-OPERATIONS/SKILLS
type: skill
version: 1.0.0
status: active
last_updated: 2026-03-09
AI-Readable: YES
tags:
  - SKILL
  - FOUNDRY
  - HARDWARE
  - THERMAL
  - INFRASTRUCTURE
---

# SKILL-FOUNDRY-001: Hardware Specification and Thermal Monitoring

> **One-sentence description:** Evaluate a hardware device for VIDZUR deployment, assign it a codename following the naming convention, document its specifications, and configure thermal monitoring.

## METADATA

| Field | Value |
|---|---|
| Skill ID | SKILL-FOUNDRY-001 |
| Domain | FOUNDRY |
| Version | 1.0.0 |
| Status | active |
| Author | AUM136 |
| Created | 2026-03-09 |
| Last Updated | 2026-03-09 |
| Dependencies | NONE |
| Downstream Skills | NONE |
| Downstream Artifacts | [[ART-FOUNDRY-001]] (hardware registry entry), [[ART-ARIADNE-003]] (names registry update) |

## INPUT

- **Required:**
  - **Device type** — desktop workstation, laptop, server, NAS, mesh node, portable, field device
  - **Hardware specifications** — CPU, GPU, RAM, storage, network interfaces (as much as known)
  - **Intended role** — what this device will do in the VIDZUR ecosystem (primary dev, inference server, mesh node, TERRA device, etc.)
- **Optional:**
  - **Existing codename** — if the device already has a VIDZUR codename
  - **Operating system** — what OS is installed or planned
  - **Thermal history** — any known thermal issues or constraints
  - **Budget** — if hardware upgrades are being considered

## PROCESS

1. **CLASSIFY THE DEVICE** — Determine which naming tier the device belongs to:

   | Device Type | Naming Tier | Source Culture | Examples |
   |---|---|---|---|
   | Desktop workstation | Medieval | European medieval | ATHELSTAN, PRAUS |
   | AI inference server | Sumerian | Mesopotamian | NAMZU, ENKIDU |
   | NAS / storage | Sumerian | Mesopotamian | ENKIDU |
   | Field laptop / mobile | Greek | Ancient Greek | DAIMON |
   | Signal / comms device | Greek | Ancient Greek | HERMES |
   | Mesh network node | Norse | Scandinavian | HUGINN, MUNINN, RATATOSKR |
   | Core philosophy / software | Sanskrit/Vedic | Indian | SPANDA, ALETHEIA |

2. **ASSIGN OR CONFIRM CODENAME** — If the device does not have a codename:
   - Select a name from the appropriate cultural tradition
   - The name should reflect the device's role or character (e.g., HUGINN = "thought" for a data-gathering mesh node)
   - Check the Names Registry ([[_NAME-CANDIDATE-LIST]]) for conflicts
   - Register the new name

3. **DOCUMENT SPECIFICATIONS** — Create a hardware specification record with:
   - Codename, device type, naming tier
   - Full hardware specs (CPU model, core count, clock speed, RAM size and type, GPU model and VRAM, storage devices and capacities, network interfaces)
   - Operating system and version
   - Role in VIDZUR ecosystem
   - Software stack installed (or planned)
   - Capacity estimates for VIDZUR workloads (if applicable — e.g., tokens/second for inference)
   - Known limitations or constraints

4. **CONFIGURE THERMAL MONITORING** — For any device that runs AI inference:
   - **Required software:** HWiNFO64 (Windows) or lm-sensors (Linux) for monitoring, MSI Afterburner for GPU (Windows)
   - **Alert thresholds:**
     - GPU: 83°C = WARNING, 90°C = DANGER (throttling imminent)
     - CPU: 85°C = WARNING, 95°C = DANGER
   - **Monitoring interval:** Every 5 seconds during inference, every 60 seconds idle
   - **Logging:** Thermal logs saved to `[device_name]/logs/thermal/` directory
   - **Norton/antivirus exclusions:** Add VIDZUR working directory and Ollama/vLLM paths to exclusion list to prevent interference with inference

5. **CAPACITY PLANNING** — Estimate what the device can handle:
   - Can it run phi3:mini locally? At what speed (tokens/second)?
   - Can it run larger models? Which ones?
   - How many concurrent ALETHEIA sessions can it support?
   - What is the storage budget? (Model files, knowledge base, session logs)
   - Is the device suitable for TERRA deployment (offline, low power)?

6. **PRODUCE THE SPECIFICATION DOCUMENT** — Output a complete hardware registry entry.

### DECISION POINTS

- **IF** the device has a GPU with ≥8GB VRAM **THEN** it can run phi3:mini (Q4 quantization). Estimate ~15-60 tok/s depending on GPU.
- **IF** the device is CPU-only **THEN** it can still run phi3:mini but at degraded speed (~2-5 tok/s). The 8-second latency ceiling from ALETHEIA must be relaxed to 45 seconds for TERRA deployment.
- **IF** the device will run concurrent sessions **THEN** Ollama is insufficient — recommend vLLM migration. Estimate: RTX 4090 supports 10-20 concurrent sessions with phi3:mini on vLLM.
- **IF** the device is a mesh node **THEN** it does not need GPU. It needs reliable network interface (LoRa for Meshtastic, WiFi for local sync) and low power draw.

### GUARDRAILS

- Never recommend overclocking for inference workloads. Stability is more important than speed.
- Never skip thermal monitoring setup on inference devices. This is RULE-006.
- Never assign a codename that conflicts with an existing name in the registry.
- Never estimate capacity without stating the assumptions (model, quantization level, batch size).
- All capacity estimates are provisional until benchmarked. Always recommend running the benchmark script.

## OUTPUT

- **Format:** Markdown with YAML frontmatter
- **Structure:**

```yaml
device_codename: "[NAME]"
device_type: "[workstation / server / NAS / mesh node / field device / portable]"
naming_tier: "[Medieval / Sumerian / Greek / Norse / Sanskrit]"
role: "[primary dev / inference server / mesh node / TERRA device / storage / field]"
hardware:
  cpu: "[model, cores, clock]"
  gpu: "[model, VRAM]"
  ram: "[size, type]"
  storage:
    - device: "[type]"
      size: "[capacity]"
      purpose: "[what it stores]"
  network:
    - interface: "[type]"
      purpose: "[what it connects to]"
os: "[operating system and version]"
software_stack:
  - "[software 1]"
  - "[software 2]"
thermal_monitoring:
  software: "[HWiNFO64 / lm-sensors / etc.]"
  gpu_warning: 83
  gpu_danger: 90
  cpu_warning: 85
  cpu_danger: 95
  log_path: "[path]"
capacity:
  phi3_mini_speed: "[est. tok/s]"
  concurrent_sessions: "[est. count]"
  storage_budget: "[breakdown]"
  terra_compatible: [true/false]
status: "[operational / planned / pending / decommissioned]"
notes: "[any known issues, planned upgrades, etc.]"
```

- **Destination:** [[04-FOUNDRY/hardware/[CODENAME].md]]
- **Naming convention:** File named after device codename, e.g., `ATHELSTAN.md`

### OUTPUT EXAMPLE

```yaml
device_codename: ATHELSTAN
device_type: workstation
naming_tier: Medieval
role: primary dev
hardware:
  cpu: "Intel i9-14900KF, 24 cores (8P+16E), 6.0GHz boost"
  gpu: "NVIDIA RTX 4090, 24GB VRAM"
  ram: "96GB DDR5"
  storage:
    - device: "NVMe SSD"
      size: "3.58TB"
      purpose: "Primary dev (C:)"
    - device: "NVMe SSD"
      size: "3.72TB"
      purpose: "Overflow/large storage (D:)"
    - device: "NVMe SSD"
      size: "3.72TB"
      purpose: "Models/backups (E:)"
  network:
    - interface: "Ethernet 2.5GbE"
      purpose: "LAN / future mesh"
    - interface: "WiFi 6E"
      purpose: "Backup connectivity"
os: "Windows 11 Pro"
software_stack:
  - "Git 2.53.0"
  - "VS Code 1.110.0"
  - "Python 3.14.3"
  - "Node.js v24.14.0"
  - "Ollama (phi3:mini live)"
  - "Obsidian"
  - "WSL2 (Ubuntu 22.04 LTS)"
thermal_monitoring:
  software: "HWiNFO64 + MSI Afterburner"
  gpu_warning: 83
  gpu_danger: 90
  cpu_warning: 85
  cpu_danger: 95
  log_path: "C:\\VIDZUR\\logs\\thermal\\"
capacity:
  phi3_mini_speed: "~60 tok/s (estimated, needs benchmarking)"
  concurrent_sessions: "1 (Ollama), 10-20 (vLLM after migration)"
  storage_budget: "phi3:mini Q4 ~2.2GB, knowledge base ~1GB, logs/sessions ~500MB"
  terra_compatible: false
status: operational
notes: "RTX 5080 upgrade planned. Norton exclusions needed for C:\\VIDZUR\\ and Ollama paths."
```

## VALIDATION

- [ ] Codename follows the naming tier convention
- [ ] Codename does not conflict with existing names in registry
- [ ] All known hardware specs are documented
- [ ] Thermal monitoring thresholds match RULE-006 (GPU 83/90, CPU 85/95)
- [ ] Capacity estimates state their assumptions
- [ ] If inference device, thermal monitoring software is specified
- [ ] Status field is one of: operational / planned / pending / decommissioned

## VERSION HISTORY

| Version | Date | Change |
|---|---|---|
| 1.0.0 | 2026-03-09 | Initial release — S-003 consolidation |

## NOTES

The medieval naming convention is not decoration — it is a mnemonic system. Every device name tells you something about its role and character. ATHELSTAN was a unifying king — the primary dev machine that brings everything together. ENKIDU was Gilgamesh's companion — the NAS that serves the main system. HUGINN and MUNINN were Odin's ravens ("thought" and "memory") — mesh nodes that gather and store.

Thermal monitoring is non-negotiable because AI inference is thermally intense. A 4090 under sustained load can hit thermal throttling quickly in a case with poor airflow. The 83°C warning gives you time to react before performance degrades.

Reference: [[04-FOUNDRY/]], [[_NAME-CANDIDATE-LIST]], [[06-AI-PLATFORMS/VIDZUR-C1-INTEGRATION-LOG.md]]
