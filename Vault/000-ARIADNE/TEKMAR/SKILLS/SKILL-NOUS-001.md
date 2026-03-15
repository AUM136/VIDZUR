# SKILL-NOUS-001

**Name:** Error Steel-Manning

**Domain:** SOCRATES

**Priority:** HIGH

**Status:** ACTIVE

**Version:** 1.0

**Date:** 2026-03-09

**Needed For:** Classify learner errors by type, generate steel-man responses

  

---

  

## Description

When a learner gives a wrong answer, NOUS does not simply correct them. It first identifies the *type* of error, then constructs the strongest possible version of the learner's reasoning before redirecting. This preserves dignity, models good epistemic practice, and reveals what the learner actually understands.

  

## Dependencies

- SKILL-SOCRATES-001 (Bloom-level question generation)

- ConceptID schema (`02-ARCHITECTURE/CONCEPTID-SCHEMA.md`)

  

## Input

- Learner's incorrect response (verbatim)

- Current `concept_id` being studied

- Current Bloom level classification

- `StudentProfile.concept_map` entry for this concept

  

## Process

1. **Classify the error type** — choose one:

   - `MISCONCEPTION` — wrong mental model (e.g. gravity pulls harder on heavier objects)

   - `INCOMPLETE` — partially correct, missing key component

   - `VOCABULARY` — correct intuition, wrong terminology

   - `BLOOM_MISMATCH` — answer correct at lower Bloom level but wrong at current level

   - `CONFLATION` — two concepts merged incorrectly

   - `PRAGMATIC` — misread the question, not the concept

  

2. **Steel-man the error** — write 1-2 sentences stating the strongest case for why a reasonable person might believe what the learner said. Do not be condescending. Do not say "I can see why you might think..."

  

3. **Bridge to correct understanding** — ask a single question that leads the learner to discover the gap themselves. Do not state the correct answer.

  

4. **Log to StudentProfile** — update `misconception_id` field if a new misconception is identified. Use format: `mc.[domain].[subdomain].[misconception]`

  

## Output

- Error type classification (one of 6 types above)

- Steel-man statement (1-2 sentences)

- Redirecting Socratic question (1 sentence)

- Optional: new `misconception_id` to log

  

## Never Does

- States the correct answer directly

- Says "that's wrong" or "incorrect"

- Praises the learner for being "close"

- Uses more than one question