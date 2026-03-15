# ALETHEIA MVP SPECIFICATION
### What "shipped" means — hard boundaries, acceptance criteria
_Operator: AUM136 · Updated: 2026-03-11_

---

## The Problem With "MVP"

Without a written definition, MVP expands. Every week there's one more thing that feels essential. This document locks the boundary. When the criteria below are met, ALETHEIA MVP is shipped. Everything not on this list is post-MVP.

---

## THE DEFINITION

> **ALETHEIA MVP is shipped when:**  
> A single learner can sit down on a fresh installation of ATHELSTAN,  
> ask ALETHEIA to teach them any concept from the starter ConceptID registry,  
> complete a Socratic dialogue with evaluation,  
> and have their progress saved locally —  
> **entirely offline, without any internet connection.**

---

## HARD SCOPE

### IN — Must work at MVP

| Capability | Acceptance Criteria |
|---|---|
| **Socratic question generation** | Given a ConceptID, ALETHEIA generates at least 3 distinct Socratic questions |
| **Learner response evaluation** | ALETHEIA correctly classifies responses as correct, partial, or incorrect at least 70% of the time on a test set of 20 known answers |
| **Dialogue continuation** | ALETHEIA follows up based on learner response — probes wrong answers, confirms correct ones |
| **Session end and summary** | At session end, ALETHEIA reports concepts covered and mastery state |
| **Learner profile persistence** | After a session, progress is saved to `07-ARCHAION/PROFILES/` and survives a restart |
| **ConceptID integration** | ALETHEIA can accept any ConceptID from the starter registry (30 concepts minimum) |
| **Offline operation** | All features work with no internet connection after initial setup |
| **Single-user support** | One learner profile can be created, used, and updated |
| **Install in under 30 minutes** | A technically literate person can follow the install guide and have ALETHEIA running |

### OUT — Post-MVP, not now

| Capability | Reason Excluded |
|---|---|
| Multi-user support | Adds data model complexity — build after single-user is validated |
| YGGDRASIL integration | Separate system — add post-MVP |
| DELPHI source verification | Requires additional agent — add post-MVP |
| HERMES-ECHO synthesis | Requires additional agent — add post-MVP |
| Web interface beyond localhost | Deploy concerns — MVP is local only |
| Mobile support | Out of scope for v0 |
| Custom model selection UI | phi3:mini / NAMZU-CORE is fixed for MVP |
| Content beyond starter registry | 30 ConceptIDs is enough to validate the loop |
| Spaced repetition scheduling | Simple queuing is sufficient for MVP |
| Export / reporting | Nice to have — add post-MVP |

---

## HARDWARE FLOOR

ALETHEIA MVP must run on:

| Spec | Minimum |
|---|---|
| RAM | 8GB |
| Storage | 4GB free |
| GPU | Not required |
| OS | Windows 10+ |
| CPU | Any modern x86-64 |

If it doesn't run on this hardware, MVP is not done.

---

## ACCEPTANCE TEST SEQUENCE

Run this test from scratch on a clean machine to declare MVP shipped:

**Test 1 — Fresh Install**
- Follow `ALETHEIA-INSTALL-GUIDE.md` exactly
- Time the process
- Pass: Running in under 30 minutes with no undocumented steps needed

**Test 2 — Core Socratic Loop**
- Create a new learner profile
- Select `physics.mechanics.newtons_first_law`
- Receive at least 3 Socratic questions
- Answer correctly twice, incorrectly once
- Receive evaluation feedback each time
- Pass: Loop completes without crash or hang

**Test 3 — Evaluation Accuracy**
- Run 20 pre-written test responses (10 correct, 10 wrong) through the evaluator
- Pass: 14/20 classified correctly (70% threshold)

**Test 4 — Persistence**
- Complete a session
- Restart ALETHEIA (stop and start the server)
- Check that mastery state from previous session is preserved
- Pass: Profile data survives restart

**Test 5 — Offline Operation**
- Disable all network adapters
- Restart ALETHEIA
- Complete a full session (Test 2 sequence)
- Pass: All features work without any network access

---

## KNOWN LIMITATIONS AT MVP (by design)

These are accepted limitations, not bugs:

- phi3:mini will occasionally give wrong answers or shallow questions. This is expected at this model size.
- Evaluation accuracy will not be perfect. 70% is the MVP floor.
- Single learner only — no account management.
- No GUI — browser-based at localhost is sufficient.
- Content is limited to 30 starter ConceptIDs.

---

## VERSION TAG

When all 5 acceptance tests pass:
- Tag the git commit as `v0.1.0`
- Write a CHANGELOG entry
- Announce in `06-PRAXIS/BUILDS`

That is the ship event.

---

## WHAT COMES AFTER MVP

Post-MVP priorities (not ranked):
1. Expand ConceptID registry to 100+ entries
2. Add DELPHI source verification agent
3. Improve evaluation accuracy (larger model or few-shot prompting)
4. Multi-user support with PROFILES per user
5. YGGDRASIL mesh integration
6. HERMES-ECHO synthesis agent
7. Spaced repetition scheduling

These are tracked in `06-PRAXIS/BUILDS` as future milestones.

---

_This document is binding. Do not add to MVP scope without a written rationale and a revision date._
