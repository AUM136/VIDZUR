---
tags:
  - VIDZUR
  - SESSION
  - 03
type:
domain:
date: 2026-03-12
time: 10:55
---

---
tags: [vidzur, logos, 2026-03]
type: LOGOS
domain: 06-PRAXIS
device: PRAUS
date: 2026-03-12
time: 10:56
# 2026-03-12-1055-CONVIVIAL-TECH-REFERENCES
**Type:** LOGOS | **Domain:** [[06-PRAXIS]] | **Device:** PRAUS

---
## CONTENT

# CONVIVIAL-TECH-REFERENCES

**Date:** 2026-03-12-1008

**Domain:** 06-PRAXIS

**Status:** REFERENCE — living document

**Tags:** #REFERENCE #BUILD #ACTION

**Links:** [[08-LOGOS/CONVIVIAL-ARCHITECTURE-FLAGS]] | [[YGGDRASIL]] | [[TERRA]] | [[06-PRAXIS]]

  

---

  

## PURPOSE

  

Field-tested convivial technologies worth studying before finalizing [[YGGDRASIL]] mesh spec, [[TERRA]] storage architecture, and zero-specialist deployment protocol. Ranked by relevance to VIDZUR design problems.

  

---

  

#REFERENCE

  

## MESH NETWORKING + OFFLINE-FIRST INFRASTRUCTURE

  

**Meshtastic**

Relevance: CRITICAL — closest existing implementation to [[YGGDRASIL]]'s intent

What to study: Their flash-and-go firmware model. Open-source LoRa mesh, no infrastructure, no license, cheap hardware. They have mostly solved the "no specialist to deploy" problem — this directly addresses [[08-LOGOS/CONVIVIAL-ARCHITECTURE-FLAGS]] FLAG-03.

Study target: Firmware deployment UX. How a non-technical user gets from box to live node.

URL: https://meshtastic.org

  

**LibreRouter**

Relevance: HIGH — hardware design philosophy directly applicable to VIDZUR BOM decisions

What to study: Field-repairable, locally sourceable components. Designed in Argentina for rural communities telecom companies won't serve. Their hardware philosophy (not their software) is the lesson.

Study target: Component selection criteria. What makes hardware convivial at the part level.

URL: https://librerouter.org

  

**Scuttlebutt (SSB)**

Relevance: HIGH — CRDT-like log replication model worth studying before CRDT sync protocol is finalized

What to study: Gossip-protocol implementation for offline-first peer-to-peer sync. They have already hit and solved many of the sync problems [[YGGDRASIL]] will encounter.

Study target: Their replication protocol spec. Read before finalizing [[YGGDRASIL]] CRDT design — this is a Stage 1 priority.

URL: https://scuttlebutt.nz

  

---

  

#REFERENCE

  

## EDUCATION — OFFLINE-FIRST FIELD DEPLOYMENTS

  

**Kolibri (Learning Equality)**

Relevance: CRITICAL — most directly analogous field deployment to VIDZUR's target contexts

What to study: Deployment failure reports, not their code. They have done extensive field work on what "no specialist to use" actually means in practice — refugee camps, rural schools, low-resource environments. Their failure modes are more valuable than their successes.

Study target: Field deployment reports. What killed deployments that looked good on paper.

URL: https://learningequality.org/kolibri

  

**Kiwix**

Relevance: HIGH — directly relevant to [[TERRA]] storage budget problem

What to study: ZIM file format for compressed offline knowledge delivery. They have optimized aggressively for the exact storage constraint TERRA operates under (~3.5GB). Their compression pipeline is worth understanding before finalizing TERRA's storage architecture.

Study target: ZIM format spec and compression toolchain.

URL: https://www.kiwix.org

  

**Rumie**

Relevance: MEDIUM — philosophically less aligned but UX research is useful

What to study: Learner engagement without internet connectivity. Their UX research on low-resource environment learners is applicable to [[ALETHEIA]]'s interaction design even if their philosophy differs.

Study target: Published UX research, not their platform.

URL: https://rumie.org

  

---

  

#REFERENCE

  

## CAUTIONARY STUDIES

  

**FreedomBox**

Relevance: HIGH — study as a failure mode, not a model

What to study: Why they failed Criterion 3 (no specialist to use) despite genuine effort. They attempted to make server administration convivial — a personal server a non-technical person can operate. They largely failed. Understanding why is directly instructive for [[YGGDRASIL]] spec.

Study target: Community forums discussing deployment friction. What assumptions killed the "no specialist" goal.

URL: https://freedombox.org

  

---

  

#ACTION

  

## RECOMMENDED STUDY ORDER

  

1. Meshtastic deployment UX → apply to [[YGGDRASIL]] FLAG-03 resolution

2. Scuttlebutt replication protocol → apply before CRDT sync design is finalized (Stage 1 priority)

3. Kolibri failure reports → apply to [[06-PRAXIS]] field deployment planning

4. Kiwix ZIM format → apply to [[02-TERRA]] storage architecture

5. FreedomBox failure modes → embed as constraints in [[YGGDRASIL]] spec

6. LibreRouter hardware philosophy → apply to BOM decisions for Stage 2+

  

---

  

#REFERENCE

  

## RELATED DOCUMENTS

- [[08-LOGOS/CONVIVIAL-ARCHITECTURE-FLAGS]] — flags this list was derived from

- [[YGGDRASIL]] — mesh network layer

- [[02-TERRA]] — offline knowledge base

- [[ALETHEIA]] — education app

- [[06-PRAXIS]] — field deployment and testing

---
## DECISION

  **Decision:**

  **Reason:**

**Impact:**

---
## PROJECT PULSE

→ [[_FACERE-MAXIMUS]]

→ [[06-PRAXIS/_FACERE-MINOR]]

---
## NEXT OPUS

*Current [[OPUS-PROTOCOL]] prompt status — what's queued, what's waiting.*

---
## END OF SESSION
**PROMPT 4 — MNEMOSYNE** — copy the block below and paste into Claude:
```

Write a MNEMOSYNE for this session.

Date: 2026-03-12 | Device: PRAUS | Type: LOGOS

FORMAT:

SYNOPSIS: [one sentence — what we did and the key output]


MNEMOSYNE:

- decisions made and why

- files created, moved, or renamed

- key outputs

- what is still pending or next

Keep it dense. No padding.

```

  

---
**PROMPT 5 — NIKE** — fire this AFTER Prompt 4. Copy the block below and paste into Claude:
```

Write a NIKE handoff block for the next session.
Date: 2026-03-12 | Device: PRAUS
FORMAT:
════ NIKE ════
Session: [ID + 2026-03-12]
Device: PRAUS
AI: SOCRATES (Claude Sonnet)
Project: VIDZUR | AUM136
LAST SESSION SUMMARY:
[2-3 sentences]

#ACTIVE THREAD:

[what we were mid-way through]

# NEXT ACTION:
[first thing to do next session]
PENDING:
[unresolved items] 
VAULT STATE:
[current vault status]
══════════════

```

  

---
## MNEMOSYNE
*Paste Claude's response to Prompt 4 here.*
**SYNOPSIS:**

---
## NIKE
*Paste Claude's response to Prompt 5 here. Copy this entire block to open the next session.*
