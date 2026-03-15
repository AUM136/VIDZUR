# 02-VIDZUR-TERRA
### Survival AI Device — Civilization's Clay Tablet
### Status: Concept Phase

---

## Core Concept

VIDZUR-TERRA is a hardened, offline-capable device running ALETHEIA locally, designed for communities with no reliable internet, no power grid, no institutional infrastructure. Named for the original clay tablet — the first information medium that could be reproduced, distributed, and survive disaster.

The clay tablet was civilization's data backup. VIDZUR-TERRA is its modern equivalent.

---

## Design Constraints

| Requirement | Rationale |
|---|---|
| **Zero internet dependency** | For communities Freire wrote about — rural, underserved, systematically excluded |
| **Zero technical prerequisite** | Illich's third convivial criterion: no specialist required to use it |
| **Hardened against catastrophe** | Climate events, infrastructure failure, conflict |
| **Community-owned** | No central authority holds the data or the device |
| **Oral-tradition mode** | Not all knowledge is textual — voice-first interface required |

---

## The Oral Tradition Mode (PENDING SPECIFICATION)

This is the most architecturally unusual requirement. Most of the world's pre-modern knowledge was oral — passed through story, song, performance, apprenticeship, not text.

VIDZUR-TERRA must honor this. A Socratic dialogue in an oral-first context is structurally different from a text interface:
- Response pacing changes
- The "silence" of WAIT_STATE must be auditory, not visual
- Vocabulary Redirect may trigger on unfamiliar technical terms in the AI's responses (not just the student's)
- Community elder knowledge (T5) is primarily oral

**Status:** Specification pending. Do not assume the dyadic text-based interface. This is a flag for architecture.

---

## NAMZU-CORE Connection

NAMZU-CORE (Ollama phi3:mini) on ATHELSTAN is the prototype for TERRA's local model layer. What works on ATHELSTAN at 96GB RAM will need to be compressed to a TERRA-viable size. phi3:mini was specifically chosen because of its small footprint.

---

## References

- 01-VIDZUR-EDU/theory/SPANDA-THEORY.md Section II — VIDZUR as the next information medium / clay tablet metaphor
- 01-VIDZUR-EDU/theory/TOROIDAL-MODEL.md Section VIII — Convivial tools architecture
- 01-VIDZUR-EDU/theory/WORLD-CULTURE.md — Oral tradition epistemic mode, T5 elder knowledge protocol
- Illich (1973) *Tools for Conviviality* — design criteria
- Freire (1970) *Pedagogy of the Oppressed* — the communities this device is for
