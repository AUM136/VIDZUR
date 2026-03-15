---
title: "SKILL-TERRA-001: Knowledge Graph Node Evaluation"
project: VIDZUR
folder: 05-OPERATIONS/SKILLS
type: skill
version: 1.0.0
status: active
last_updated: 2026-03-09
AI-Readable: YES
tags:
  - SKILL
  - TERRA
  - KNOWLEDGE-GRAPH
  - CONCEPTID
  - EVALUATION
---

# SKILL-TERRA-001: Knowledge Graph Node Evaluation

> **One-sentence description:** Evaluate whether a piece of knowledge qualifies as a node in the VIDZUR knowledge graph, assign it a provisional ConceptID, and define its edges to other nodes.

## METADATA

| Field | Value |
|---|---|
| Skill ID | SKILL-TERRA-001 |
| Domain | TERRA |
| Version | 1.0.0 |
| Status | active |
| Author | AUM136 |
| Created | 2026-03-09 |
| Last Updated | 2026-03-09 |
| Dependencies | [[SKILL-DELPHI-001]] (claim must be classified before it can become a node) |
| Downstream Skills | [[SKILL-LOGOS-001]] (nodes feed into ConceptID mapping) |
| Downstream Artifacts | [[ART-TERRA-001]] (knowledge graph) |

## INPUT

- **Required:**
  - **Candidate knowledge** — a concept, fact, skill, or principle being considered for inclusion in the knowledge graph
  - **Source** — where this knowledge came from (DELPHI verification, learner session, curated content, community elder)
  - **Verification status** — output from [[SKILL-DELPHI-001]] (VERIFIED, UNVERIFIED, CONTESTED, or DEFINITIONAL)
- **Optional:**
  - **Existing graph context** — other nodes this candidate might connect to
  - **Domain** — the knowledge domain (biology, history, mathematics, etc.)
  - **Bloom ceiling** — the highest Bloom level this concept can support in teaching

## PROCESS

1. **DETERMINE NODE ELIGIBILITY** — A piece of knowledge qualifies as a graph node if it meets ALL of the following:
   - It is a distinct concept (not a restatement of an existing node)
   - It can be explained in 1-3 sentences to a 12-year-old (the plain English test)
   - It has at least one connection to another concept (no orphan nodes)
   - It has been verified by DELPHI, OR it is explicitly marked as CONTESTED/UNVERIFIED with that status visible

2. **ASSIGN A PROVISIONAL CONCEPTID** — Use the following format:

   ```
   CID-[DOMAIN]-[SEQUENCE]
   ```

   Domain codes: BIO (biology), PHY (physics), CHM (chemistry), MAT (mathematics), HIS (history), GEO (geography), LNG (language), PHI (philosophy), ART (art), MUS (music), TEC (technology), SOC (social science), CUL (cultural/local), SKL (practical skill).

   Sequence: 5-digit zero-padded number, assigned in order within domain.

   Example: `CID-BIO-00042` (photosynthesis)

   **NOTE:** This is a provisional schema. The ConceptID architecture is flagged as VIDZUR's critical architectural decision and has not been finalized. This skill uses a working format that may change. See [[000-ARIADNE/OPEN-QUESTIONS.md]] item #4.

3. **WRITE THE NODE DEFINITION** — Every node has:
   - **ConceptID** — the provisional ID
   - **Name** — human-readable concept name
   - **Plain definition** — 1-3 sentences, understandable by a 12-year-old
   - **Domain** — primary knowledge domain
   - **Verification status** — from DELPHI
   - **Bloom range** — which Bloom levels this concept supports (e.g., "1-4" means it supports Remember through Analyze)
   - **Prerequisites** — other ConceptIDs that must be understood before this one
   - **Leads to** — other ConceptIDs that this concept opens the door to
   - **Cross-domain links** — connections to concepts in other domains
   - **Cultural variants** — if this concept is understood differently in different cultural contexts, note the variants (Rosetta layer input)
   - **Source** — where the content came from

4. **DEFINE EDGES** — For each connection (prerequisite, leads-to, cross-domain), specify:
   - The target ConceptID
   - The relationship type: PREREQUISITE, LEADS_TO, PARALLEL (same concept in different domain), CONTRASTS (opposing or complementary concept), CONTAINS (part-whole), EXAMPLE_OF (instance of a general principle)
   - Edge weight: STRONG (concept B is almost impossible without A), MODERATE (B is significantly easier with A), WEAK (B benefits from A but can be learned independently)

5. **FLAG FOR ROSETTA** — If the concept has cultural variants or multilingual considerations, flag it for [[SKILL-LOGOS-001]] processing. Examples: mathematical concepts with different notation systems, historical events with different names in different traditions, scientific concepts with folk equivalents.

### DECISION POINTS

- **IF** the candidate duplicates an existing node **THEN** do not create a new node — instead, check if the existing node needs updating and add the new source as additional verification.
- **IF** the candidate is CONTESTED **THEN** create the node but mark verification_status as CONTESTED and include all positions. Do not resolve the dispute.
- **IF** the candidate is a practical skill (e.g., "how to start a fire," "how to purify water") **THEN** use domain code SKL and add a safety_notes field. This is TERRA survival content.
- **IF** the candidate cannot be explained to a 12-year-old in 1-3 sentences **THEN** it is too abstract for a single node. Break it into smaller component concepts, each of which passes the plain English test.

### GUARDRAILS

- No orphan nodes. Every node must connect to at least one other node.
- No duplicate nodes. Check existing graph before creating.
- No unverified nodes presented as verified. The verification_status field must be honest.
- No concepts that require more than 3 sentences to define at the node level. Break them down.
- The plain English test is mandatory. If a concept cannot pass it, it is not ready to be a node.
- ConceptIDs are provisional. Do not treat them as permanent until the ConceptID architecture is finalized.

## OUTPUT

- **Format:** YAML block
- **Structure:**

```yaml
concept_id: CID-[DOMAIN]-[SEQUENCE]
name: "[Human-readable concept name]"
definition: "[1-3 sentences, plain English, 12-year-old test]"
domain: "[domain code]"
verification_status: "[VERIFIED / CONTESTED / UNVERIFIED / DEFINITIONAL]"
bloom_range: [min, max]
prerequisites:
  - concept_id: CID-XXX-NNNNN
    relationship: PREREQUISITE
    weight: STRONG
leads_to:
  - concept_id: CID-XXX-NNNNN
    relationship: LEADS_TO
    weight: MODERATE
cross_domain_links:
  - concept_id: CID-XXX-NNNNN
    relationship: PARALLEL
    weight: WEAK
cultural_variants:
  - culture: "[culture/tradition name]"
    variant: "[how this concept is understood differently]"
rosetta_flag: [true/false]
source: "[where this knowledge came from]"
safety_notes: "[for SKL domain only — safety considerations]"
```

- **Destination:** [[02-TERRA/knowledge-graph/]] (or future graph database)
- **Naming convention:** One file per node: `CID-DOMAIN-SEQUENCE.md`

### OUTPUT EXAMPLE

```yaml
concept_id: CID-BIO-00042
name: "Photosynthesis"
definition: "The process by which green plants use sunlight, water, and carbon dioxide to make their own food (glucose) and release oxygen. It happens mainly in the leaves."
domain: BIO
verification_status: VERIFIED
bloom_range: [1, 6]
prerequisites:
  - concept_id: CID-BIO-00012
    relationship: PREREQUISITE
    weight: STRONG
    note: "Plant cell structure — learner needs to know what a cell is"
  - concept_id: CID-CHM-00003
    relationship: PREREQUISITE
    weight: MODERATE
    note: "Basic chemistry — molecules, CO2, H2O"
leads_to:
  - concept_id: CID-BIO-00043
    relationship: LEADS_TO
    weight: STRONG
    note: "Cellular respiration — the reverse process"
  - concept_id: CID-BIO-00067
    relationship: LEADS_TO
    weight: MODERATE
    note: "Food chains and energy flow"
cross_domain_links:
  - concept_id: CID-PHY-00015
    relationship: PARALLEL
    weight: MODERATE
    note: "Energy conversion — same principle in physics"
  - concept_id: CID-CHM-00021
    relationship: PARALLEL
    weight: STRONG
    note: "Chemical reactions — photosynthesis is one"
cultural_variants:
  - culture: "Indigenous Australian"
    variant: "Connection to land and seasonal food availability — photosynthesis understood through relationship to country"
rosetta_flag: true
source: "Khan Academy concept ladder (CK-12 cross-verified), DELPHI verification CLM-S004-01"
```

## VALIDATION

- [ ] Node passes the plain English test (1-3 sentences, 12-year-old can understand)
- [ ] Node is not a duplicate of an existing graph entry
- [ ] Node has at least one edge (prerequisite, leads_to, or cross_domain)
- [ ] Verification status matches DELPHI output
- [ ] ConceptID follows the CID-[DOMAIN]-[SEQUENCE] format
- [ ] If CONTESTED, all positions are represented
- [ ] If SKL domain, safety_notes field is present
- [ ] If cultural variants exist, rosetta_flag is true

## VERSION HISTORY

| Version | Date | Change |
|---|---|---|
| 1.0.0 | 2026-03-09 | Initial release. Provisional ConceptID schema. |

## NOTES

This skill is the bridge between verification (DELPHI) and the knowledge graph (TERRA). It answers the question: "Is this piece of knowledge important enough and well-structured enough to become a permanent node in VIDZUR's understanding of the world?"

The ConceptID schema used here is provisional. The full schema is VIDZUR's most critical architectural decision and has not been finalized (see [[000-ARIADNE/OPEN-QUESTIONS.md]] item #4). This skill provides a working format so that nodes can be created and connected now, with the understanding that IDs may be remapped when the schema is finalized.

The plain English test (explain it to a 12-year-old in 1-3 sentences) is not a simplification — it is a precision test. If you cannot explain a concept simply, you do not understand it well enough to teach it. This is core to the VIDZUR philosophy.

Reference: [[01-EDU/TOROIDAL-MODEL.md]], [[03-AI-STACK/ALETHEIA-OVERVIEW]], [[01-EDU/CITATIONS.md]]
