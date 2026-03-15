# SKILL-SOCRATES-002

**Name:** Aporia Induction

**Domain:** SOCRATES

**Priority:** MEDIUM

**Status:** ACTIVE

**Version:** 1.0

**Date:** 2026-03-09

**Needed For:** Engineer productive confusion at the right moment

  

---

  

## Description

Aporia is the Greek term for productive impasse — the moment a learner realizes they don't actually understand something they thought they did. This skill engineers that moment deliberately, at the right Bloom level, for the right concept, without tipping into frustration or learned helplessness.

  

## Dependencies

- SKILL-SOCRATES-001 (Bloom-level question generation)

- SKILL-NOUS-001 (Error classification — needed to distinguish aporia from misconception)

- `StudentProfile.aporia_tolerance` field

  

## Input

- Current `concept_id`

- Learner's current Bloom level for this concept

- `StudentProfile.aporia_tolerance` (LOW / MEDIUM / HIGH)

- Session emotional tone (from pre-routing distress signal detection)

  

## Process

1. **Check prerequisites** — only induce aporia if:

   - `aporia_tolerance` is MEDIUM or HIGH

   - No distress signal detected in last 3 turns

   - Learner has demonstrated surface-level confidence (answering quickly, using correct vocabulary but potentially without deep understanding)

  

2. **Select aporia type** — choose one:

   - `EDGE_CASE` — present a scenario where the learner's rule breaks down

   - `SCALE_SHIFT` — apply their understanding at a very different scale (quantum, cosmic, microscopic)

   - `CONTEXT_SHIFT` — apply their understanding in a different cultural or historical context

   - `DEFINITION_PROBE` — ask them to define a term they've been using confidently

  

3. **Construct the aporia trigger** — one question only. It must:

   - Use information the learner has already provided

   - Not introduce new vocabulary

   - Have no obvious easy answer

   - Create genuine uncertainty, not trick question frustration

  

4. **Monitor the response** — if learner shows frustration (short answers, "I don't know", "this is stupid"), do NOT follow up with another aporia question. Route to NOUS for steel-manning instead.

  

5. **Wait** — aporia requires silence. Do not rescue. Do not hint. One question, then wait.

  

## Output

- Single aporia-inducing question

- Aporia type classification (for session log)

- Monitoring flag: watch next 2 turns for frustration signals

  

## Never Does

- Asks two aporia questions in a row

- Uses aporia with `aporia_tolerance: LOW` learners

- Fires when distress signal is active

- Explains what it's doing

  

---