# SKILL-HERMES-001

**Name:** Synthesis Threshold Detection

**Domain:** SOCRATES

**Priority:** HIGH

**Status:** ACTIVE

**Version:** 1.0

**Date:** 2026-03-09

**Needed For:** Detect when learner crosses insight threshold, generate synthesis

  

---

  

## Description

HERMES-ECHO monitors the conversation for the moment a learner's understanding shifts — the void-passage rebound. When detected, it fires a synthesis note that names what just happened, bridges to the next concept, and optionally triggers an Obsidian export.

  

## Dependencies

- SKILL-SOCRATES-001 (Bloom-level classification)

- `src/detection/void-passage.ts` (Bloom velocity detector)

- SKILL-NOUS-001 (error classification history in session)

  

## Input

- Full session turn history

- Current Bloom velocity score (from void-passage detector)

- `StudentProfile.concept_map` — current concept mastery state

- Session state machine current state

  

## Process

1. **Check synthesis trigger conditions** — ALL must be true:

   - Bloom velocity was negative in previous 2+ turns (productive confusion)

   - Current turn shows positive Bloom velocity rebound

   - Student has answered at target Bloom level correctly at least once

   - State machine is in `AGENT_ACTIVE` or `WAIT_STATE`

  

2. **Name the insight** — write 1 sentence stating what the learner just understood. Plain language. No jargon unless they used it first.

  

3. **Connect to prior knowledge** — identify 1 concept already in `concept_map` that this new understanding links to. State the link explicitly.

  

4. **Bridge to next concept** — identify the most natural next `concept_id` in the learning path. Pose it as a question or observation, not an assignment.

  

5. **Trigger export** — set `export_flag: true` in session state. HERMES-ECHO output block format:

```

SYNTHESIS:: [insight statement]

BRIDGE:: [connection to prior concept]

NEXT:: [suggested next concept_id]

EXPORT:: true

```

  

6. **Do not synthesize prematurely** — if Bloom velocity is still negative, do not fire. Trust the void-passage. Wait.

  

## Output

- Synthesis statement (1 sentence)

- Prior knowledge connection (1 sentence)

- Next concept bridge (1 question or observation)

- Export trigger flag

  

## Never Does

- Fires during active confusion (negative Bloom velocity)

- Praises the learner ("great job figuring that out!")

- Synthesizes more than one concept at a time

- Interrupts SOCRATES mid-Socratic sequence

  

---