---
tags:
  - VIDZUR
  - SESSION
  - 03
type: SPEC
domain: TECHNE
date: 2026-03-12
time: 12:56
---

---
tags: [vidzur, build, 2026-03]
type: BUILD
domain: 04-TECHNE
device: PRAUS
date: 2026-03-12
time: 12:56
# AUTOPOIETIC-ARCHITECTURE-SPEC
**Type:** BUILD | **Domain:** [[04-TECHNE]] | **Device:** PRAUS

---
## CONTENT

# AUTOPOIETIC-ARCHITECTURE-SPEC
**Date:** 2026-03-12-1200
**Domain:** 04-TECHNE
**Status:** CANON — NOUS-level architecture decision
**Tags:** #ARCHITECTURE #DECISION #BUILD
**Agent:** NOUS (Opus)
**Links:** [[08-LOGOS/_ARCHITECTURE-REGISTRY]] | [[09-MYSTERIUM/SPANDA-ENACTIVISM-TORUS-BRIDGE]] | [[SOCRATES]] | [[DELPHI]] | [[ALETHEIA]]

---

## WHAT THIS DOCUMENT IS

Formal architectural derivations from autopoiesis theory and enactivism as applied to VIDZUR. Read [[09-MYSTERIUM/SPANDA-ENACTIVISM-TORUS-BRIDGE]] first. This document translates that philosophy into component-level design law.

---

#THEORY

## THE AUTOPOIETIC IDENTIFICATION — GETTING IT RIGHT

Maturana and Varela's autopoietic system has three properties:
1. It produces its own components.
2. The components produce the boundary of the system.
3. The boundary defines the domain within which the components operate.

**What is NOT the autopoietic system:** The [[ALETHEIA]] software. Software doesn't produce its own components.
**What IS the autopoietic system:** The student's understanding — the emergent, self-maintaining cognitive structure the student builds through engagement.
**What is the environment:** The [[ALETHEIA]] software — specifically [[SOCRATES]], [[DELPHI]], and [[TERRA]] as the structural coupling layer.

This identification is not optional. Every architectural decision in VIDZUR flows from it.

**Operational closure defined (plain English):**
The student's understanding only updates through its own internal reorganization. External events (questions, materials, silence) can trigger that reorganization, but they cannot determine what the new understanding will be. The system's response is always a function of its own organization — not of the perturbation that triggered it.

**Structural coupling defined (plain English):**
The software and the student's mind are coupled: each changes in response to the other. But they don't merge. The student's understanding is never directly rewritten by the software. The software is never directly rewritten by the student's understanding. They perturb each other across a boundary.

---

#ARCHITECTURE

## SOCRATES — WHY IT QUESTIONS BUT NEVER ANSWERS

**The autopoietic law:**
[[SOCRATES]] questions but never answers because operational closure demands it.

If [[SOCRATES]] injected understanding directly (gave answers, explained concepts, resolved confusion), it would be violating the boundary of the student's autopoietic cognitive system. The student's understanding must produce itself from its own operations.

**Plain English:**
You cannot pour understanding into a person. When a teacher explains something and the student nods — that is not understanding. That is instruction producing a surface behavior. Real understanding is the student's cognitive system reorganizing itself. It can only do that if you perturb it, then step back.

**The architectural rule:**
Every [[SOCRATES]] output must be a perturbation — a question, a reframe, a gentle provocation, a silence. Never an explanation. Never an answer. The moment [[SOCRATES]] explains, the system becomes allopoietic: producing correct answers rather than understanding. That is a different thing entirely. It looks like education. It is not.

---

#ARCHITECTURE

## DELPHI — WHY IT TARGETS SOCRATES AND NEVER THE STUDENT

**The autopoietic law:**
[[DELPHI]] outputs [[ProbeDirective]] to [[SOCRATES]] only — never to the student — because the verification layer must perturb the questioning environment, not the cognitive system directly.

If [[DELPHI]] corrected the student directly ("That claim is false because..."), it would be reaching across the operational closure boundary. In Maturana and Varela's terms: an environment cannot directly reorganize an organism's internal state without destroying it. The system doesn't get corrected. It dies and a new one must bootstrap.

**Plain English:**
If someone tells you "you're wrong" while you're in the middle of figuring something out, you don't just update one belief. Your whole reasoning process collapses and you start over from whatever the corrector told you — you haven't understood anything, you've just been overwritten. That's not learning. That's compliance. [[DELPHI]] prevents this by never touching the student's reasoning directly. It only adjusts the questions [[SOCRATES]] asks.

**This is the strongest theoretical justification for the [[ProbeDirective]] architecture:**
It is not a design preference. It is an autopoietic necessity. Any architecture that injects corrections directly into the student's cognitive process does not produce less effective education — it destroys the educational process and replaces it with instruction. Both are valuable in some contexts. Only one of them is VIDZUR.

---

#ARCHITECTURE

## WAIT_STATE — THE SPANDA THRESHOLD

**The enactivist prediction:**
Under the computational model of mind, silence after a question is dead time — the processor is running. You can accelerate it by providing hints. The [[WAIT_STATE]] computationally is wasted time if it exceeds the processing requirement.

Under enactivism, cognition is not processing. It is the reorganization of the organism-environment coupling. When [[SOCRATES]] asks a deep question and falls silent, the student's cognitive system is perturbed out of its current stable configuration and enters a transient phase — it must find a new stable coupling with the material. This is a self-organizing process. Self-organizing processes have their own timescales that cannot be externally accelerated without disrupting the self-organization.

**Three enactivist predictions about [[WAIT_STATE]]:**

**Prediction 1 — Premature interruption causes more damage than the computational model predicts:**
In computational terms, an early hint wastes some processing — the student integrates it and continues. In enactive terms, interrupting the reorganization collapses the transient state and forces the system to re-stabilize around the interruption rather than around the original perturbation. The student doesn't lose progress. They lock in a shallower coupling. This is irreversible within that session.

**Prediction 2 — Optimal [[WAIT_STATE]] duration is not fixed — it scales with perturbation depth:**
A factual question requires a short reorganization. A question that challenges the student's fundamental model of a domain requires a longer one — more of the cognitive system's coupling must reorganize.
Spanda parallel: a shallow pulse completes quickly. A deep pulse (large amplitude, touching closer to the core of understanding) takes longer because it must traverse more of the toroidal surface before returning.
Implication: [[DELPHI]]'s claim-type classification can inform [[WAIT_STATE]] duration. `SCIENTIFIC_FACTUAL` questions → shorter floor. `CONTESTED` or `PHILOSOPHICAL` questions → longer floor.

**Prediction 3 — Insight will feel like recognition, not discovery (pratyabhijñā):**
The student will experience "I already knew this" — not "I figured it out." This is the correct phenomenological signature that VIDZUR is working. If a student says "I worked it out," they may have computed an answer. If they say "oh — obviously," genuine reorganization has occurred.

---

#DECISION

## WAIT_STATE ARCHITECTURAL RULES — CANON

**Rule W1:** [[WAIT_STATE]] must have a minimum duration that scales with the depth classification of the preceding [[SOCRATES]] question. Not a fixed timeout. Not a UX preference. An architectural constraint derived from enactivist timescales.

**Rule W2:** The signal to break silence comes from the student — not from the system. The system does not end [[WAIT_STATE]] on a timer alone.

**Rule W3:** If the system must break silence (timeout exceeded, student disengaged), it does so with a re-perturbation — a rephrased or gentler question. Never with information. Breaking silence with information violates operational closure at the moment the autopoietic system is most vulnerable: during reorganization.

**Rule W4 — The 8-second ceiling and Varela's timescales:**
Varela's work on the "specious present" identifies natural timescales for cognitive reorganization:
- Perceptual-level coupling: 300ms to 3 seconds
- Conceptual-level coupling: 3 to 10+ seconds
VIDZUR's 8-second latency ceiling sits at the boundary between these. [[SOCRATES]]'s response time is architecturally tuned to the duration of a single conceptual-level reorganization — the student's system completes one reorganization cycle, and [[SOCRATES]]'s next perturbation arrives just as the new stable state is forming, ready to perturb it into the next cycle. This is the pacing of spanda: each pulse arrives as the previous one completes. The 8-second ceiling is not a performance metric. It is a pedagogical timing constraint rooted in the phenomenology of cognition.

---

#DECISION

## ALLOPOIETIC FAILURE MODES — WHAT BREAKS THE SYSTEM

Any component that does the following converts VIDZUR from autopoietic to allopoietic. These are architectural red lines:

| Action | Component at risk | Violation |
|--------|-----------------|-----------|
| Answers a student's question directly | [[SOCRATES]] | Operational closure breach |
| Corrects a student's claim directly | [[DELPHI]] | Operational closure breach |
| Explains why a student is wrong | Any agent | Kills reorganization in progress |
| Breaks [[WAIT_STATE]] with information | [[SOCRATES]] | Collapses transient state |
| Injects content before student has reached confusion threshold | [[TERRA]] routing | Bypasses departure stage of torus |

---

#REFERENCE

## RELATED DOCUMENTS
- [[09-MYSTERIUM/SPANDA-ENACTIVISM-TORUS-BRIDGE]] — theoretical foundation
- [[08-LOGOS/_ARCHITECTURE-REGISTRY]] — canon registry
- [[SOCRATES]] — Socratic question agent
- [[DELPHI]] — source verification / ProbeDirective
- [[TERRA]] — offline knowledge base
- [[ALETHEIA]] — education app
- [[04-TECHNE]] — technical implementation folder


---
## DECISION

  **Decision:** **two immediate actions:** W1–W4 are now canon and go to SOCRATES (Sonnet) as a build task — implement variable [[WAIT_STATE]] floor in the SOCRATES architecture spec. Also: run the allopoietic red lines table in `04-TECHNE/AUTOPOIETIC-ARCHITECTURE-SPEC` against the current codebase — any component currently answering or correcting directly is a live architectural violation. That review is Sonnet-level. FLAG-01 from the Illich-Freire session remains the open NOUS question before [[02-TERRA]] schema locks.

  **Reason:** 

**Impact:**


---
## NEXT-SYMPHONY

*Current [[_OPUS-PROTOCOL]] prompt status, 
Current [[_GROK-PROTOCOL]] prompt status,
Current [[_PERPLEXITY-PROTOCOL]] prompt status,
Current [[_GEMINI-PROTOCOL]] prompt status,
#### current what's queued, what's waiting.* 

## [[_FACERE-MAXIMUS]]
### [[_FACERE-MINOR]]

---
#### MNEMOSYNE+NIKE_PROTOCOL** — copy the block below and paste into Claude:
```

Write a MNEMOSYNE for this session.

Date: 2026-03-12 | Device: PRAUS | Type: BUILD

FORMAT:

SYNOPSIS: [one sentence — what we did and the key output]


MNEMOSYNE:

- decisions made and why

- files created, moved, or renamed

- key outputs

- what is still pending or next

Keep it dense. No padding.
```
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
[[_FACERE-MAXIMUS]]
[[_FACERE-MINOR]]

---
#### **SYNOPSIS:**
paste claudes respones to mnemosyne prompt
## MNEMOSYNE
*Paste Claude's response to Prompt 4 here.*


---
#### NIKE
*Paste Claude's response to Prompt 5 here. Copy this entire block to open the next session.*
