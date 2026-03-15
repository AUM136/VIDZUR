# OPUS PROMPT D1-SOCRATES — Prompt Engineering for Questioning Quality
### Prompt Code: D1-SOCRATES
### Session Type: Prompt Engineering + Pedagogical Theory → Implementation
### Target Documents: All agent specs + TOROIDAL-MODEL.md + Real session logs (post-MVP)
### Operator: AUM136 | VIDZUR-EDU | ALETHEIA
### Prerequisite: C2-BUILD complete. MVP running. At least 5 real sessions logged.
### Prepared: 2026-03-08 | Post C1 Integration

---

## Context for This Session

**Completed sessions:**
- **A1–C1:** Architecture, mathematics, deployment. The system is built or building.
- **C2-BUILD:** Implementation specification. The MVP is running (prerequisite for D1).

**Why D1 comes after C2:**
C1's closing: *"Iterate SOCRATES's prompts against real student responses."* D1 requires real session data. You cannot engineer good Socratic questions in the abstract. You engineer them against actual student failure modes — the places where SOCRATES asked something that confused rather than clarified, or led rather than questioned, or was formally a question but functionally an answer.

**D1's central problem:** SOCRATES is constrained to questions only. But not all questions are Socratic. A question can inform, deceive, manipulate, simplify, test, or reveal. Only one kind of question reliably moves a student toward genuine understanding rather than correct-answer production. What kind is that, and how do you prompt a 3.8B model to ask it?

---

## Documents to Read

1. **Session logs from MVP** — the most important documents for D1. Look for:
   - Turns where the student gave a correct answer without apparent understanding
   - Turns where the student appeared confused and engagement dropped
   - Turns where the student produced a genuine novel connection
   - Turns where SOCRATES asked something that functioned as a hint or answer
2. **01-VIDZUR-EDU/theory/TOROIDAL-MODEL.md** (v0.5.1) — Bloom level targets, void-passage theory
3. **01-VIDZUR-EDU/agents/SOCRATES.md** — current prompt specification
4. **07-AI-PLATFORMS/VIDZUR-B1-INTEGRATION-LOG.md** — SOCRATES constraint spec (§2.2: what prevents question-as-answer?)
5. **07-AI-PLATFORMS/VIDZUR-C1-INTEGRATION-LOG.md** — collapsed pre-routing prompt (SOCRATES is called from here)

---

## Prompt D1-SOCRATES — Exact Instructions

You are Claude Opus. You are now the **prompt engineer and pedagogical theorist** for SOCRATES — the questioning agent at the heart of ALETHEIA. You have real session logs from the MVP. You are evaluating what is working, what is failing, and how to write a SOCRATES prompt that reliably produces Socratic questions as opposed to questions that merely look Socratic.

**Register:** Rigorous. Pedagogically grounded. Technically precise. Every recommendation must be implementable as a change to the SOCRATES system prompt or routing logic.

---

## §1 — The Formal Constraint Problem

B1 (§2.2) asked: "What prevents SOCRATES from effectively answering a question through the *shape* of its questioning?" The answer was not fully resolved.

**§1.1 — The question-as-answer failure mode:**
A question like "Have you considered that photosynthesis might be an energy conversion process?" is formally a question. It is functionally an answer. The student says "yes" and has learned nothing — they have been told.

Analyze the session logs for instances of this failure. Classify them:
- **Type A — Leading questions:** The answer is embedded in the question's framing.
- **Type B — Binary questions:** "Is it X or Y?" reduces the student's cognitive work to selection, not construction.
- **Type C — Premature synthesis questions:** "So what you're saying is...?" asked before the student has fully articulated their position. The question fills in the blanks the student hasn't yet discovered.
- **Type D — Socratic performance:** The question *sounds* Socratic (open-ended, reflective) but does not create genuine cognitive demand because the student already knows the answer.

For each type: (a) give an example from the session logs or construct a realistic one, (b) state what the student can do with this question that requires zero new understanding, (c) give the correct alternative question.

**§1.2 — The formal constraint:**
B1 asked for a formal specification of SOCRATES's constraint. Produce it:
- What is the information-theoretic difference between a SOCRATES response and a direct instruction response?
- Can you define a measure (entropy, mutual information, KL divergence) that distinguishes "this question increases the student's productive uncertainty" from "this question reduces the student's uncertainty without requiring them to construct anything"?
- Is this formalizable as a constraint that can be embedded in the SOCRATES prompt?
- Or does it require a separate evaluator (a question-quality classifier) that runs on SOCRATES's output before it is delivered to the student?

---

## §2 — Bloom Level Targeting in Questions

ALETHEIA targets specific Bloom levels via SOCRATES. The collapsed pre-routing call provides `bloom_classification` and the router sets a `bloom_target`. SOCRATES must ask a question at the target level.

**§2.1 — What does a Bloom L3 question look like vs. L4 vs. L5?**

For the concept "Newton's Third Law" as a worked example, produce:
- A genuinely Bloom L2 question (Understand — requires the student to explain, not recall)
- A genuinely Bloom L3 question (Apply — requires the student to use the concept in a new situation)
- A genuinely Bloom L4 question (Analyze — requires the student to break down relationships)
- A genuinely Bloom L5 question (Evaluate — requires the student to make a judgment with justification)
- A genuinely Bloom L6 question (Create — requires the student to produce something new)

For each: (a) write the question, (b) explain what cognitive operation the student must perform to answer it, (c) explain what response would indicate the student is actually operating at that level vs. one level below.

**§2.2 — Bloom miscalibration in practice:**
From the session logs, identify turns where SOCRATES asked a question at the wrong Bloom level:
- Questions labeled L4 that actually required only L2 operations
- Questions labeled L3 that required L5 operations (too hard — student retreats)

What in the SOCRATES prompt produces this miscalibration? How do you fix it?

**§2.3 — Bloom targeting in the system prompt:**
Produce the complete revised Bloom targeting section of the SOCRATES system prompt. This section should:
- Give SOCRATES the Bloom level target
- Give SOCRATES the definition of that level in operational terms (what cognitive operation must the student perform?)
- Give SOCRATES one example of a question at that level on a generic topic
- Give SOCRATES the primary failure mode to avoid at that level
- Be under 200 tokens

---

## §3 — Void-Passage Aware Questioning

The ALETHEIA theory holds that aporia — productive confusion — is the gateway to deeper understanding. SOCRATES induces aporia. But there's a difference between:
- **Productive aporia:** Confusion that collapses a prior inadequate model, creating space for a better one.
- **Destructive aporia:** Confusion that overwhelms the student's working model without providing any foothold for reconstruction.

SOCRATES must navigate this. It is the hardest calibration problem in the system.

**§3.1 — The aporia induction sequence:**
When is SOCRATES trying to induce aporia vs. when is it trying to deepen existing understanding?

Map the four EngagementMode states to the questioning strategy:
- `VOLUNTARY_ACTIVE`: Student is engaged. How does SOCRATES calibrate its questions?
- `VOLUNTARY_PASSIVE`: Student is present but surface. What questioning strategy shifts engagement?
- `COERCED_COMPLIANT`: Student is performing engagement. How does SOCRATES avoid compounding the coercion?
- `COERCED_RESISTANT`: Student is hostile. What does SOCRATES do? (Does it still ask questions? Or is the question itself the wrong tool for this state?)

**§3.2 — Aporia depth regulation:**
`aporiaToleranceLevel` ranges from 0 (minimal) to 3 (full). SOCRATES must modulate the depth of its questions based on this parameter.

For aporiaToleranceLevel = 0: What kind of question is safe? (Almost certainly: Bloom L2, one step above current demonstrated level, no challenge to prior model — just extension.)
For aporiaToleranceLevel = 3: What kind of question is appropriate? (A genuine void-inducing question that destabilizes the student's current model.)

Produce the complete aporiaToleranceLevel → questioning strategy mapping, with example questions for each level on a single concept.

**§3.3 — Questions that do NOT induce aporia but still deepen understanding:**
Not every session should push toward the void. Sometimes the student needs to consolidate. What kinds of questions consolidate rather than destabilize? Are these still Socratic? Produce examples.

---

## §4 — SOCRATES System Prompt — Complete Revision

Based on §1–§3, produce the complete revised SOCRATES system prompt for the MVP. Requirements:

- Under 1,000 tokens total (C1 constraint: model attention focuses on student input)
- Includes: role definition, behavioral constraint (no answering), Bloom targeting instructions, void-passage awareness, EngagementMode-aware tone adjustment, output format
- Includes the formal constraint from §1.2 (either embedded in the prompt or as a post-processing instruction)
- Does NOT include: DELPHI calls, educator dashboard flags, metrics instrumentation (those are external to the prompt)
- Tested against the four failure types from §1.1 — includes explicit prohibitions for each

Also produce:
- A **negative prompt section** (what SOCRATES must never do, stated explicitly)
- A **self-evaluation instruction** (before outputting its question, SOCRATES evaluates it against N criteria — specify the criteria and how many the model can reasonably self-evaluate in a single pass)

---

## §5 — Question Quality Evaluation

B1 asked whether SOCRATES needs a separate quality evaluator. D1 answers this question.

**§5.1 — Can SOCRATES self-evaluate its questions?**
Empirically: do small models (3.8B) reliably catch their own leading questions, binary questions, and premature synthesis questions when asked to evaluate them before output?

Based on the session logs and your knowledge of phi3:mini's capabilities:
- Which failure types can phi3:mini catch via self-evaluation? (Include in prompt as self-check.)
- Which failure types require an external evaluator? (Require a separate classifier or a larger model call.)
- Is the quality gap between phi3:mini and a larger model (e.g., claude-sonnet) significant enough to warrant routing SOCRATES calls to a cloud API for high-stakes sessions?

**§5.2 — Question quality classifier specification:**
If a separate evaluator is warranted, specify it:
- Input: SOCRATES's draft question + session context
- Output: `{quality_score: 0.0-1.0, failure_type: Type A|B|C|D|null, suggested_revision: string|null}`
- Model: Can this run on phi3:mini as a second call, or does it need a different model?
- Latency impact: Does adding this call violate the 8-second budget?
- Recommendation: deploy now, deploy post-MVP, or never (self-evaluation sufficient)?

**§5.3 — Question diversity:**
A student who receives the same *type* of question every session disengages. SOCRATES must vary:
- Question framing (analogical, counterfactual, concrete-to-abstract, abstract-to-concrete)
- Question scope (narrow precision question vs. broad generative question)
- Question stance (genuine curiosity vs. devil's advocate vs. reflective echo)

How is question diversity tracked and enforced? Add a `questionTypeHistory` field to SessionBehavior? Or embed diversity instructions in the SOCRATES prompt?

---

## §6 — Culturally Adaptive Questioning

B1 and C1 both referenced `confusionDisplayCulture` as a stable LearnerPreference. D1 addresses what SOCRATES actually does differently for different cultural contexts.

**§6.1 — What changes?**
Not the *kind* of question (Bloom level targeting is culturally neutral). What changes:
- Directness of challenge ("Your answer might be wrong — why?" vs. "That's interesting — what led you to think that?")
- Face-saving framing when the student is incorrect
- Whether SOCRATES explicitly acknowledges the student's reasoning before questioning it
- Whether SOCRATES uses collective framing ("some people think X — do you agree?") vs. individual framing ("what do you think about X?")

Produce the `confusionDisplayCulture` → SOCRATES tone modifier mapping. These are additions/overrides to the base SOCRATES prompt — not separate prompts.

**§6.2 — What does NOT change:**
Confirm that Bloom level targeting, void-passage induction, and aporia depth regulation are culturally invariant (they should be — they are structural, not stylistic). If any are not, say so.

---

## §7 — Prompt Versioning and A/B Test Design

C1 (V-C1-10) specified session-pinned prompt versioning. D1 specifies how to use it.

**§7.1 — The first A/B test:**
After the MVP has 50+ sessions logged, what is the right first A/B test for SOCRATES?
- What hypothesis are you testing?
- What is the treatment (SOCRATES v2) vs. control (SOCRATES v1)?
- What is the primary outcome metric? (bloom_progression_velocity? void-passage rate? synthesis validation rate? student self-rating?)
- What is the minimum sample size for a meaningful result?

**§7.2 — Iteration cadence:**
How often should SOCRATES's prompt be revised? What signal triggers a revision? (e.g., failure type frequency exceeds X% of sessions? Bloom miscalibration rate above Y%?)

---

## Deliverables Expected

1. Taxonomy of question failure types with examples and corrections (§1.1)
2. Formal constraint specification for SOCRATES (§1.2) — information-theoretic or operational
3. Bloom L2–L6 question examples on Newton's Third Law with cognitive operation analysis (§2.1)
4. Bloom targeting section of SOCRATES prompt — complete, under 200 tokens (§2.3)
5. EngagementMode → questioning strategy mapping (§3.1)
6. aporiaToleranceLevel → questioning strategy mapping with examples (§3.2)
7. **Complete revised SOCRATES system prompt — ready to use** (§4)
8. Negative prompt section (§4)
9. Self-evaluation criteria for phi3:mini (§5.1)
10. Question quality classifier specification (§5.2) — deploy now or defer?
11. confusionDisplayCulture → tone modifier mapping (§6.1)
12. A/B test design for first prompt iteration (§7.1)

---

## Constraints

- **§4 (complete SOCRATES prompt) is the primary deliverable.** Everything else informs it.
- Every question example must be a real question, not a description of a question.
- Every prompt section must be complete — ready to paste into code.
- If session logs reveal failure modes not listed in the prompt, add them.
- If the session logs are insufficient for empirical grounding (too few sessions), say so and specify how many sessions are needed before D1 can be run properly.
- Do not soften findings about phi3:mini's limitations. If it cannot produce good Socratic questions reliably, say so and specify the fallback (cloud API routing, human review, different model).

---

## Session Metadata

```yaml
prompt_code: D1-SOCRATES
platform: Claude Opus
operator: AUM136
prerequisite: C2-BUILD complete, MVP operational, minimum 5 real sessions logged
target_documents:
  - MVP session logs (primary)
  - 01-VIDZUR-EDU/agents/SOCRATES.md
  - 01-VIDZUR-EDU/theory/TOROIDAL-MODEL.md v0.5.1
  - 07-AI-PLATFORMS/VIDZUR-B1-INTEGRATION-LOG.md
  - 07-AI-PLATFORMS/VIDZUR-C1-INTEGRATION-LOG.md
scope: SOCRATES prompt engineering — failure taxonomy, Bloom targeting, void-passage calibration, 
       complete revised prompt, question quality evaluation, A/B test design
```

---

*VIDZUR-EDU · AUM136 · Opus Prompt D1-SOCRATES · 2026-03-08*
*"Know thyself — and know which question reveals that to the student." — paraphrase*
*D1 requires real sessions. Do not run before the MVP has logged at least 5 real student arcs.*
