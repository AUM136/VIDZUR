---
title: "SKILL-SOCRATES-001: Bloom-Level Question Generation"
project: VIDZUR
folder: 05-OPERATIONS/SKILLS
type: skill
version: 1.0.0
status: active
last_updated: 2026-03-09
AI-Readable: YES
tags:
  - SKILL
  - SOCRATES
  - EDUCATION
  - BLOOM
  - PHILOSOPHICAL-DEBATE
---

# SKILL-SOCRATES-001: Bloom-Level Question Generation

> **One-sentence description:** Generate Socratic questions calibrated to a specific Bloom's Taxonomy level based on a learner's current understanding and the target concept.

## METADATA

| Field | Value |
|---|---|
| Skill ID | SKILL-SOCRATES-001 |
| Domain | SOCRATES |
| Version | 1.0.0 |
| Status | active |
| Author | AUM136 |
| Created | 2026-03-09 |
| Last Updated | 2026-03-09 |
| Dependencies | NONE |
| Downstream Skills | [[SKILL-TERRA-001]] (questions feed into knowledge graph evaluation) |
| Downstream Artifacts | [[ART-EDU-001]] (question bank), [[ART-EDU-002]] (session transcripts) |

## INPUT

- **Required:**
  - **Target concept** — the idea being explored (e.g., "photosynthesis," "supply and demand," "the Pythagorean theorem")
  - **Target Bloom level** — which level to generate for (1-6, defined below)
  - **Learner context** — what the learner has said so far, what they seem to understand, what confuses them
- **Optional:**
  - **LearnerProfile** — if available, includes aporia_tolerance, vocabulary level, engagement mode
  - **Session history** — previous questions asked and responses received
  - **Domain constraints** — any topic-specific guardrails (e.g., age-appropriate framing)

### BLOOM'S TAXONOMY REFERENCE

| Level | Name | Cognitive Action | Question Verbs |
|---|---|---|---|
| 1 | Remember | Recall facts and basic concepts | define, list, name, identify, describe |
| 2 | Understand | Explain ideas or concepts | explain, summarize, paraphrase, compare |
| 3 | Apply | Use information in new situations | solve, demonstrate, use, illustrate |
| 4 | Analyze | Draw connections among ideas | differentiate, examine, contrast, organize |
| 5 | Evaluate | Justify a stance or decision | judge, argue, defend, critique, assess |
| 6 | Create | Produce new or original work | design, construct, propose, invent, formulate |

## PROCESS

1. **IDENTIFY THE CONCEPT BOUNDARY** — Determine what the learner already knows about the target concept. Look at their most recent statement. What Bloom level does their current understanding reflect? This is the learner's current level.

2. **DETERMINE THE QUESTION LEVEL** — Use the target Bloom level from the input. The question should be calibrated to that level. If no target level is specified, generate one level above the learner's current level (the proximal development zone).

3. **GENERATE 2-3 CANDIDATE QUESTIONS** — Write 2-3 questions at the target Bloom level. Each question must:
   - Be an open-ended question (never yes/no, never multiple choice)
   - Use the cognitive verbs appropriate to the target level
   - Reference something the learner has already said or demonstrated (anchoring)
   - Not contain the answer or lead toward a specific answer
   - Not introduce new information the learner has not encountered

4. **APPLY THE ESCAPE HATCH CHECK** — For each candidate question, verify:
   - Has this concept already been asked about 12+ times (MAX_QUESTIONS_PER_CONCEPT)? If yes, bridge to a new concept instead.
   - Is the learner showing frustration (not productive confusion)? If yes, drop one Bloom level and offer a scaffolding question instead.
   - Is the learner in NOUS territory (making an error that needs steel-manning)? If yes, do not ask a Socratic question — route to NOUS skill instead.

5. **SELECT THE BEST QUESTION** — Choose the candidate that:
   - Is most grounded in what the learner actually said
   - Opens the widest space for the learner to think
   - Feels like a natural continuation of the conversation, not an interrogation

6. **FORMAT THE OUTPUT** — Produce the question with metadata for the pipeline.

### DECISION POINTS

- **IF** the learner's current level = target level **THEN** ask a deepening question at that level (lateral exploration) **ELSE** ask a question that bridges from current level to target level.
- **IF** the learner is pre-Turn-5 in the session **THEN** do NOT induce aporia — build rapport with Level 1-2 questions **ELSE** aporia-inducing questions (Level 4+) are permitted.
- **IF** the learner gives a one-word or disengaged answer **THEN** try a Level 2 (Understand) question that connects to their interests or prior statements **ELSE** proceed normally.

### GUARDRAILS

- Never give the answer. SOCRATES asks questions only.
- Never ask a binary (yes/no) question.
- Never ask a leading question that contains the answer in its framing.
- Never ask more than one question at a time.
- Never introduce new factual content in the question — only reference what the learner already knows.
- Do not induce aporia before Turn 5.
- Do not exceed 12 questions on the same concept without bridging.

## OUTPUT

- **Format:** Markdown with YAML frontmatter
- **Structure:**

```yaml
question_id: Q-[SESSION]-[TURN]
target_concept: "[concept]"
bloom_level: [1-6]
bloom_name: "[Remember/Understand/Apply/Analyze/Evaluate/Create]"
question_text: "[the question]"
anchor: "[what in the learner's statement this builds on]"
escape_hatch_check:
  questions_on_concept: [count]
  frustration_detected: [true/false]
  nous_route_needed: [true/false]
```

- **Destination:** Question is delivered to the learner. Metadata logged to session metrics.
- **Naming convention:** Q-[SESSION_ID]-[TURN_NUMBER]

### OUTPUT EXAMPLE

```yaml
question_id: Q-S004-07
target_concept: "photosynthesis"
bloom_level: 4
bloom_name: "Analyze"
question_text: "You said plants 'eat sunlight' — what would happen to a plant that had water and soil but no access to light at all? What would break down first?"
anchor: "Learner's phrase 'eat sunlight' in Turn 6 — shows emerging understanding of energy input but conflates nutrition with photosynthesis"
escape_hatch_check:
  questions_on_concept: 4
  frustration_detected: false
  nous_route_needed: false
```

## VALIDATION

- [ ] Question is open-ended (not yes/no, not multiple choice)
- [ ] Question uses verbs appropriate to the target Bloom level
- [ ] Question references something the learner said (anchor is not empty)
- [ ] Question does not contain the answer
- [ ] Question does not introduce new information
- [ ] Escape hatch check is complete (concept count, frustration, NOUS routing)
- [ ] If pre-Turn-5, Bloom level is ≤ 3

## VERSION HISTORY

| Version | Date | Change |
|---|---|---|
| 1.0.0 | 2026-03-09 | Initial release — S-003 consolidation |

## NOTES

This is the core educational skill. SOCRATES exists to ask good questions — nothing else. The quality of the entire ALETHEIA system depends on the quality of these questions. The Bloom calibration ensures questions are neither too easy (boring) nor too hard (frustrating). The anchor requirement ensures questions feel like conversation, not interrogation.

The escape hatch (12-question limit, frustration detection, NOUS routing) prevents the system from becoming a question machine that grinds learners down. If SOCRATES is stuck, it bridges to a new concept. If the learner is struggling, it drops a level. If the learner is wrong in an interesting way, it routes to NOUS for steel-manning.

Reference: [[01-EDU/TOROIDAL-MODEL.md]], [[01-EDU/ALETHEIA-OVERVIEW]], [[01-EDU/SPANDA-THEORY.md]]
