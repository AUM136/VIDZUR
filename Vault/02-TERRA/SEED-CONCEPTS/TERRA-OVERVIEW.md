# VIDZUR-TERRA
### Civilization's Clay Tablet — Survival AI Education Device
### AUM136 | Concept Phase | Hardware: BENEDICT (to build)

---

## The Core Claim

The first form of writing that could be reproduced, distributed, and survived disaster was the clay tablet. VIDZUR-TERRA is its modern equivalent: a hardened, offline-capable, community-sovereign AI education device designed to function when infrastructure fails.

Not a backup. A primary architecture for the billions who never had the infrastructure to back up from.

---

## What TERRA Is

A physical device running ALETHEIA locally (phi3:mini via Ollama or equivalent) with:
- Zero internet dependency
- Zero central server dependency
- Community mesh networking (YGGDRASIL architecture)
- Non-specialist operation (Illich's third criterion: no specialist required)
- Long-duration battery or solar power tolerance
- Rugged enclosure (field deployment, not office deployment)

**The NAMZU-CORE stack** (phi3:mini on Ollama) is the proof of concept that TERRA is feasible now, on existing hardware, at a cost that approaches convivial.

---

## Illich Test — Does TERRA Pass?

| Criterion | Assessment |
|---|---|
| Greatest opportunity to enrich the environment | ✅ Fully local — student generates understanding, not receives it |
| User expresses meaning through action | ✅ Socratic dialogue = student voice drives the session |
| No specialist required | 🔲 Target — UX work required; currently needs technical setup |
| Cannot be weaponized against users | ✅ No central server, no data exfiltration point |

**Outstanding work:** UX for zero-technical-prerequisite operation. This is the hardest problem in TERRA — harder than the engineering.

---

## Oral Tradition Mode

TERRA requires a mode not present in the standard ALETHEIA stack:

**Oral tradition mode** — for communities where literacy is not the primary knowledge transmission medium. This means:
- Audio-first interaction (speech in, speech out)
- SOCRATES generates spoken questions, not text prompts
- HERMES-ECHO synthesizes in spoken form
- DELPHI T5 (community elder knowledge) is recorded and preserved, not just referenced
- Session transcripts are optional/secondary to the audio record

**Status:** Not yet specified. This is the next required design document for TERRA.

---

## The Framing Argument (for Book 4 and general audience)

Every civilization's clay tablet carried forward the knowledge that survived. Sumer's accounting records. Egypt's agricultural calendars. The Vedic oral tradition encoded in strict metrical rules that made it memorizable with total fidelity across 3,000 years without writing.

The question is not "can AI replace the teacher?" The question is: **what happens to knowledge when the infrastructure fails?**

Schools close. Servers go dark. Textbooks rot. The internet depends on a power grid that can be disrupted.

TERRA's answer: the knowledge lives in the community, on devices the community owns, running software the community can read and modify. When the infrastructure fails, TERRA keeps asking questions.

---

## BENEDICT Hardware Target

BENEDICT is the planned second machine (after ATHELSTAN) — designated as the TERRA development and testing hardware at Ace's Range.

**Target spec for TERRA device:**
- Raspberry Pi 5 or equivalent (sub-$100 compute)
- phi3:mini via Ollama (4GB VRAM minimum)
- Rugged case, 12V DC power input (solar compatible)
- Mesh networking via LoRa or WiFi mesh
- 128GB storage (local knowledge graph + model weights)
- Target BOM: under $200 per unit

---

## Cross-References
- `01-VIDZUR-EDU/` — ALETHEIA codebase (TERRA runs the same stack)
- `08-INFRASTRUCTURE/YGGDRASIL.md` — mesh network architecture
- `05-HARDWARE/HARDWARE-INVENTORY.md` — BENEDICT build status
- `03-VIDZUR-LOGOS/BOOK-4-THE-INVITATION.md` — deployment scenarios
- `01-VIDZUR-EDU/theory/TOROIDAL-MODEL.md §VIII` — Convivial tools (Illich criteria)
