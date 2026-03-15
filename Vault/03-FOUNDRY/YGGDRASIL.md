{FOUNDRY = hardware (radios, nodes, antennas), TECHNE = protocol and software design. Both locations are correct.}

# 08-INFRASTRUCTURE
### YGGDRASIL Mesh Network Architecture
### AUM136 | Concept → Build Phase

---

## YGGDRASIL — The Network

Named for the World Tree of Norse cosmology: a structure that connects all worlds, has no single center of control, and carries knowledge (via the ravens HUGINN and MUNINN) between nodes.

YGGDRASIL is the mesh networking infrastructure that makes VIDZUR convivial rather than merely useful.

---

## Node Inventory

| Node Name | Machine | Status | Function |
|---|---|---|---|
| **HUGINN** | TBD | Concept | Primary mesh node — knowledge distribution |
| **MUNINN** | TBD | Concept | Secondary mesh node — session archive |
| **RATATOSKR** | TBD | Concept | Message relay — inter-node communication |
| **ENKIDU** | NAS (to procure) | Procurement | Primary NAS — vault backup, model weights |
| **MARDUK** | NAS (to procure) | Procurement | Secondary NAS — redundant storage |

**Active hardware:**
- ATHELSTAN (home dev, NAMZU-CORE running) → not a mesh node yet, source of truth

---

## Architecture Principles

**1. No single point of failure**
No node is the "server." Any node can be taken offline without losing the network. This is the philosophical center: an architecture that mirrors the torus — the center is empty, the flow is distributed.

**2. Local-first computation**
AI inference happens on the node where the student is. No request leaves the local mesh unless the student explicitly asks for cross-network queries. This is the convivial guarantee.

**3. Community-sovereign storage**
Session data and community elder knowledge (T5) are stored on community-owned nodes. No Anthropic server. No Google server. The community's sessions are the community's property.

**4. Sync when possible, operate when not**
Nodes sync with each other opportunistically. A node that loses mesh contact continues operating locally. When contact is restored, sessions sync. This is the clay tablet guarantee — VIDZUR-TERRA works without infrastructure.

---

## Technical Stack (Target)

| Layer | Technology | Status |
|---|---|---|
| Inference | Ollama + phi3:mini | ✅ Running on ATHELSTAN |
| Mesh networking | Tailscale (development) / LoRa (field) | Concept |
| Node storage | ZFS on ENKIDU/MARDUK | Procurement |
| Inter-node communication | RATATOSKR message relay | Not built |
| Sync protocol | CRDTs (conflict-free replicated data types) | Not designed |

---

## The Convivial Argument for This Architecture

Every EdTech platform ever built has a central server. The central server is the point of control:
- The company can shut it down (Classroom tools killed when pivot happens)
- The government can subpoena it
- The company can sell the data
- The company can change what questions are "allowed"
- The company can go bankrupt

YGGDRASIL has no central server. The company that makes the model (Anthropic) has no access to session data. The government that wants to surveil what students are learning needs to physically seize every node. The company can go bankrupt — the network is already distributed.

*This knowledge is yours. We cannot take it away. No one can.*

---

## NAS Procurement Notes

**ENKIDU** (primary NAS target):
- Synology DS923+ or equivalent (4-bay)
- 2x 4TB NAS drives minimum
- Function: Vault backup, model weight storage, session archive
- Budget: ~$600-800

**MARDUK** (secondary NAS target):
- Smaller form factor (2-bay)
- Function: Redundant backup, HUGINN/MUNINN sync
- Budget: ~$300-400

---

*Cross-reference: 02-VIDZUR-TERRA/TERRA-OVERVIEW.md, 05-HARDWARE/HARDWARE-INVENTORY.md, 01-VIDZUR-EDU/theory/TOROIDAL-MODEL.md §VIII*
