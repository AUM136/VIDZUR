---
title: "SKILL-LOGOS-001: ConceptID Mapping and Cross-Cultural Bridge Building"
project: VIDZUR
folder: 05-OPERATIONS/SKILLS
type: skill
version: 1.0.0
status: active
last_updated: 2026-03-09
AI-Readable: YES
tags:
  - SKILL
  - LOGOS
  - ROSETTA
  - CONCEPTID
  - WORLD-HERITAGE
  - LANGUAGE
---

# SKILL-LOGOS-001: ConceptID Mapping and Cross-Cultural Bridge Building

> **One-sentence description:** Take a knowledge graph node and map it across cultural and linguistic contexts, identifying where the concept is universal, where it has variants, and where it has no direct equivalent — building bridges instead of walls.

## METADATA

| Field | Value |
|---|---|
| Skill ID | SKILL-LOGOS-001 |
| Domain | LOGOS |
| Version | 1.0.0 |
| Status | active |
| Author | AUM136 |
| Created | 2026-03-09 |
| Last Updated | 2026-03-09 |
| Dependencies | [[SKILL-TERRA-001]] (requires a knowledge graph node with ConceptID) |
| Downstream Skills | NONE (terminal skill — produces Rosetta layer entries) |
| Downstream Artifacts | [[ART-LOGOS-001]] (Rosetta language layer entries) |

## INPUT

- **Required:**
  - **ConceptID** — the knowledge graph node to map (output from [[SKILL-TERRA-001]])
  - **Target cultures** — which cultural/linguistic contexts to map to (minimum 2, can be "all known")
- **Optional:**
  - **Source culture** — the culture of origin for the concept (defaults to "Western academic" if not specified)
  - **Learner context** — if this mapping is for a specific learner, their cultural background helps prioritize which bridges to build
  - **Depth** — SURFACE (name-level mapping only), STRUCTURAL (how the concept works differently), or DEEP (epistemological differences in how the concept is understood)

## PROCESS

1. **RETRIEVE THE NODE** — Load the knowledge graph node from [[SKILL-TERRA-001]] output. Read its definition, domain, and any existing cultural_variants field.

2. **CLASSIFY THE CONCEPT'S UNIVERSALITY** — Determine which category the concept falls into:

   | Category | Definition | Example |
   |---|---|---|
   | UNIVERSAL | The concept exists in all known cultural contexts with the same underlying structure | Gravity, counting, parent-child relationship |
   | VARIANT | The concept exists across cultures but with meaningfully different framing, emphasis, or scope | Education, justice, beauty, time |
   | UNIQUE | The concept exists primarily in one cultural context and has no direct equivalent elsewhere | Wabi-sabi (Japanese), Ubuntu (Zulu/Xhosa), Dharma (Sanskrit) |
   | CONSTRUCTED | The concept is a modern technical or academic construct | Algorithm, photosynthesis (as named process), GDP |

3. **MAP ACROSS TARGET CULTURES** — For each target culture, produce a bridge entry:

   **For UNIVERSAL concepts:**
   - Note the shared structure
   - Document naming differences (the Rosetta translation layer)
   - Note any emphasis differences (e.g., "gravity" is universal, but some cultures emphasize its role in cosmology more than physics)

   **For VARIANT concepts:**
   - Identify the core overlap (what is shared)
   - Identify the divergence (what differs)
   - Do NOT flatten the difference — the divergence is valuable, not a problem to solve
   - Write a "bridge sentence" that connects the two framings without privileging either

   **For UNIQUE concepts:**
   - Do NOT force an equivalence where none exists
   - Write an "approximation scaffold" — a series of familiar concepts that together approach the unique concept from the learner's own cultural context
   - Mark clearly that this is an approximation, not a translation

   **For CONSTRUCTED concepts:**
   - Note the construction context (who created this term, when, why)
   - Identify whether the underlying phenomenon exists cross-culturally even if the named construct does not
   - If yes, build bridges to the unnamed phenomenon in other contexts

4. **BUILD THE BRIDGE ENTRY** — For each culture mapping, write:
   - The concept name in the target language/tradition (if one exists)
   - The relationship type: EQUIVALENT, OVERLAPPING, APPROXIMATE, NO_EQUIVALENT
   - A bridge sentence (1-2 sentences connecting the two framings)
   - Epistemological notes (how the culture's way of knowing affects how this concept is understood)

5. **FLAG TEACHING IMPLICATIONS** — Note how this cross-cultural mapping affects Socratic questioning:
   - Should SOCRATES adjust its questions for learners from this cultural background?
   - Are there analogies from this culture that would make the concept more accessible?
   - Are there cultural assumptions that might make the standard framing confusing or offensive?

6. **PRODUCE THE ROSETTA ENTRY** — Output a structured record for the Rosetta language layer.

### DECISION POINTS

- **IF** the concept is UNIQUE and has no equivalent **THEN** write an approximation scaffold, not a forced translation. Mark it clearly as approximation.
- **IF** the concept is VARIANT **THEN** present both framings side by side. Never flatten the difference or declare one version "correct."
- **IF** a culture treats the concept as sacred or sensitive **THEN** flag this in the entry. SOCRATES must handle sacred concepts with care — the questioning method must not feel like interrogation of belief.
- **IF** the learner's culture sees the concept fundamentally differently from the "standard" framing **THEN** start from the learner's framing and build the bridge toward the academic framing, not the other way around.

### GUARDRAILS

- Never declare one cultural framing "correct" and another "wrong." Different epistemologies are legitimate.
- Never flatten cultural differences into false equivalences. If two cultures mean different things by "education," say so.
- Never force a translation where none exists. "No direct equivalent" is a valid and important mapping.
- Never present Western academic framing as the default or unmarked category. It is one framing among many.
- Never treat sacred or ceremonial knowledge as merely "another data point." Flag it and handle with respect.
- Never use this skill to produce tourist-level cultural summaries. The mapping must be structurally substantive.
- When uncertain about a cultural mapping, say "I am uncertain about this mapping" and flag it for review by a knowledgeable person. Do not guess.

## OUTPUT

- **Format:** YAML block
- **Structure:**

```yaml
concept_id: CID-[DOMAIN]-[SEQUENCE]
concept_name: "[name]"
universality: "[UNIVERSAL / VARIANT / UNIQUE / CONSTRUCTED]"
source_culture: "[culture of origin or primary framing]"
mappings:
  - target_culture: "[culture name]"
    target_name: "[concept name in target tradition, or 'NO EQUIVALENT']"
    target_script: "[original script if applicable]"
    relationship: "[EQUIVALENT / OVERLAPPING / APPROXIMATE / NO_EQUIVALENT]"
    bridge_sentence: "[1-2 sentences connecting the framings]"
    divergence: "[where the two framings differ, if applicable]"
    epistemological_notes: "[how the culture's way of knowing shapes this concept]"
    sacred_flag: [true/false]
    teaching_implications: "[how SOCRATES should adjust for learners from this culture]"
    confidence: "[HIGH / MEDIUM / LOW / UNCERTAIN]"
```

- **Destination:** [[08-LOGOS/rosetta/CID-DOMAIN-SEQUENCE-rosetta.md]]
- **Naming convention:** Same ConceptID as the node, with `-rosetta` suffix.

### OUTPUT EXAMPLE

```yaml
concept_id: CID-PHI-00008
concept_name: "Justice"
universality: VARIANT
source_culture: "Western academic (Rawlsian/liberal tradition)"
mappings:
  - target_culture: "Classical Greek"
    target_name: "Dikaiosyne (δικαιοσύνη)"
    target_script: "δικαιοσύνη"
    relationship: OVERLAPPING
    bridge_sentence: "Both Western and Classical Greek traditions see justice as a foundational virtue, but the Greek version is more tightly bound to the harmony of the whole — a just person has a well-ordered soul, not just fair outcomes."
    divergence: "Greek dikaiosyne includes internal harmony (soul-ordering) that modern Western justice typically excludes."
    epistemological_notes: "Greek epistemology ties knowledge to virtue. Justice is not just a social arrangement but a personal achievement."
    sacred_flag: false
    teaching_implications: "For learners with Greek cultural background, frame justice as balance/harmony first, then introduce the social contract dimension."
    confidence: HIGH
  - target_culture: "Ubuntu (Southern African)"
    target_name: "Ubuntu"
    target_script: null
    relationship: OVERLAPPING
    bridge_sentence: "Ubuntu and Western justice both address how people should treat each other, but Ubuntu grounds fairness in communal identity — 'I am because we are' — where Western justice grounds it in individual rights."
    divergence: "Ubuntu is fundamentally relational. Western justice is fundamentally rights-based. The starting point is different even when the outcomes overlap."
    epistemological_notes: "Ubuntu epistemology centers community. Knowledge is collective. Justice is relational wholeness, not individual entitlement."
    sacred_flag: false
    teaching_implications: "For learners from Ubuntu-influenced cultures, start with the community dimension of justice. Individual rights framing may feel alien or incomplete."
    confidence: MEDIUM
  - target_culture: "Classical Sanskrit"
    target_name: "Dharma (धर्म)"
    target_script: "धर्म"
    relationship: APPROXIMATE
    bridge_sentence: "Dharma encompasses justice but is far broader — it includes cosmic order, duty, righteousness, and the natural law that sustains the universe. Western 'justice' maps to only a slice of Dharma."
    divergence: "Dharma is cosmological. Western justice is social. Dharma is not merely about fairness between people — it is about alignment with the order of reality itself."
    epistemological_notes: "Dharmic epistemology sees knowledge and duty as inseparable. To know the right thing is to be obligated to do it."
    sacred_flag: true
    teaching_implications: "Dharma is sacred in Hindu, Buddhist, Jain, and Sikh traditions. Do not treat it as merely 'the Indian word for justice.' Approach with respect. Start from the learner's understanding of Dharma and build outward."
    confidence: MEDIUM
```

## VALIDATION

- [ ] ConceptID matches an existing knowledge graph node
- [ ] Universality classification is justified
- [ ] Each mapping has a relationship type and bridge sentence
- [ ] No cultural framing is presented as default/unmarked
- [ ] No false equivalences (differences are preserved, not flattened)
- [ ] Sacred concepts are flagged
- [ ] Confidence is stated for each mapping
- [ ] Uncertain mappings are honestly marked as UNCERTAIN

## VERSION HISTORY

| Version | Date | Change |
|---|---|---|
| 1.0.0 | 2026-03-09 | Initial release — S-003 consolidation |

## NOTES

This is the Rosetta layer made operational. The Rosetta language layer is not a translation service — it is a bridge-building service. Its job is to make concepts accessible across cultural boundaries without destroying what makes each culture's framing distinctive.

The key insight: VIDZUR aims to be a global education platform. That means it cannot assume any single cultural framing is "normal." Western academic framing is one tradition among many, not the default. When SOCRATES teaches photosynthesis to a student in Nairobi, the concept is the same, but the analogies, the cultural resonances, and the way the concept connects to lived experience may be very different than for a student in Chicago.

The LOGOS book series draws directly from this skill. Every bridge sentence in the Rosetta layer is potential material for the books — showing readers how ideas connect across cultures, not as curiosities, but as evidence that human understanding is both more diverse and more unified than we usually imagine.

This is also where the ConceptID schema matters most. If two cultures understand the same phenomenon differently, they need different ConceptIDs linked by a VARIANT relationship — not the same ConceptID with a footnote. The schema must support this.

Reference: [[08-LOGOS/]], [[01-EDU/SPANDA-THEORY.md]], [[01-EDU/CITATIONS.md]], [[000-ARIADNE/OPEN-QUESTIONS.md]] item #4
