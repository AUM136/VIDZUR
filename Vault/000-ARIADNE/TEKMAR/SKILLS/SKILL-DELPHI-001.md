---
title: "SKILL-DELPHI-001: Claim Classification and Routing"
project: VIDZUR
folder: 05-OPERATIONS/SKILLS
type: skill
version: 1.0.0
status: active
last_updated: 2026-03-09
AI-Readable: YES
tags:
  - SKILL
  - DELPHI
  - VERIFICATION
  - SOURCE-CHAIN
  - CLAIMS
---

# SKILL-DELPHI-001: Claim Classification and Routing

> **One-sentence description:** Classify any factual claim by domain type and route it through the appropriate source chain for verification, ensuring the system never confabulates.

## METADATA

| Field | Value |
|---|---|
| Skill ID | SKILL-DELPHI-001 |
| Domain | DELPHI |
| Version | 1.0.0 |
| Status | active |
| Author | AUM136 |
| Created | 2026-03-09 |
| Last Updated | 2026-03-09 |
| Dependencies | NONE |
| Downstream Skills | [[SKILL-TERRA-001]] (verified claims feed knowledge graph) |
| Downstream Artifacts | [[ART-TERRA-001]] (knowledge graph nodes) |

## INPUT

- **Required:**
  - **The claim** — a factual statement that needs verification (can come from the learner, from a source document, or from another agent's output)
  - **Claim context** — where the claim came from and why it matters to the current session
- **Optional:**
  - **Source chain configuration** — if running on TERRA (offline), the source chain is limited to local SQLite. If running on full ALETHEIA, the full domain-indexed chain is available.
  - **Domain hint** — if the calling agent already knows the domain (e.g., SOCRATES knows it is asking about biology), pass it to skip classification.

## PROCESS

1. **EXTRACT THE CLAIM** — Isolate the specific factual assertion from the surrounding text. A claim is a statement that can be true or false. Opinions, preferences, and questions are not claims.

2. **CLASSIFY THE CLAIM DOMAIN** — Assign one of the following domain types:

   | Domain | Definition | Example |
   |---|---|---|
   | SCIENTIFIC_FACTUAL | Empirically verifiable, consensus-backed | "Water boils at 100°C at sea level" |
   | HISTORICAL_FACTUAL | Documented events, dates, figures | "The Roman Empire fell in 476 CE" |
   | CULTURAL_LOCAL | Community-specific knowledge, traditions, oral history | "In Navajo tradition, the coyote is a trickster" |
   | MATHEMATICAL | Provable by formal logic or calculation | "The square root of 144 is 12" |
   | CONTESTED | Multiple legitimate positions exist, no settled consensus | "Nuclear energy is the safest form of power" |
   | DEFINITIONAL | Meaning of a term within a specific framework | "Aporia means productive confusion" |

3. **SELECT THE SOURCE CHAIN** — Route the claim through the domain-appropriate source hierarchy. Sources are checked in order. The first authoritative match is used.

   **SCIENTIFIC_FACTUAL:**
   Wikidata → arXiv/peer-reviewed → OpenLibrary → model knowledge → community elder

   **HISTORICAL_FACTUAL:**
   Britannica → OpenLibrary → Wikidata → model knowledge → community elder

   **CULTURAL_LOCAL:**
   Community elder (Tier 1) → local knowledge base → OpenLibrary → Wikidata → model knowledge

   **MATHEMATICAL:**
   Calculation/proof → Wikidata → model knowledge

   **CONTESTED:**
   All sources at Tier 1. Do not resolve — present the disagreement. Identify which positions are held by whom.

   **DEFINITIONAL:**
   VIDZUR vault (internal definitions) → domain-specific reference → Wikidata → model knowledge

4. **VERIFY OR FLAG** — For each claim:
   - **VERIFIED:** Source found, claim is supported. Record the source.
   - **CONTRADICTED:** Source found, claim is wrong. Record what the source says instead.
   - **UNVERIFIED:** No authoritative source found. Mark as unverified. Do NOT guess.
   - **CONTESTED:** Multiple sources disagree. Present the disagreement without taking sides.

5. **PRODUCE THE VERIFICATION RECORD** — Output a structured record of the classification, routing, and result.

### DECISION POINTS

- **IF** the claim is CULTURAL_LOCAL **THEN** community elder knowledge is Tier 1 (highest authority). Model knowledge is last resort. This is the Freire alignment principle — local expertise outranks global databases for local questions.
- **IF** running on TERRA (offline) **THEN** source chain is limited to: local SQLite → model knowledge → honest "I don't know." Never confabulate to fill the gap.
- **IF** the claim is CONTESTED **THEN** do not resolve the disagreement. Present all positions. Let the learner think.
- **IF** no source can be found **THEN** say so honestly. The output must say UNVERIFIED, not make something up.

### GUARDRAILS

- Never confabulate a source. If you cannot find verification, say "unverified."
- Never resolve a CONTESTED claim by picking a side.
- Never override community elder knowledge on CULTURAL_LOCAL claims with an external database.
- Never block the ALETHEIA pipeline. DELPHI runs asynchronously — if verification takes too long, the session continues and DELPHI results are delivered when available.
- Never present model-generated knowledge as if it were from an authoritative source.

## OUTPUT

- **Format:** YAML block
- **Structure:**

```yaml
claim_id: CLM-[SESSION]-[NUMBER]
claim_text: "[the exact claim]"
domain: "[SCIENTIFIC_FACTUAL / HISTORICAL_FACTUAL / CULTURAL_LOCAL / MATHEMATICAL / CONTESTED / DEFINITIONAL]"
source_chain_used:
  - source: "[source name]"
    result: "[verified / contradicted / not found]"
    detail: "[what the source says]"
verification_status: "[VERIFIED / CONTRADICTED / UNVERIFIED / CONTESTED]"
confidence: "[HIGH / MEDIUM / LOW]"
correction: "[if contradicted, what is correct]"
notes: "[any context for the calling agent]"
```

- **Destination:** Logged to session metrics. If CONTRADICTED, routed to NOUS for steel-manning the learner's error. If CONTESTED, routed to SOCRATES for Bloom Level 5 (Evaluate) questioning.
- **Naming convention:** CLM-[SESSION_ID]-[SEQUENTIAL_NUMBER]

### OUTPUT EXAMPLE

```yaml
claim_id: CLM-S004-03
claim_text: "The Great Wall of China is visible from space"
domain: SCIENTIFIC_FACTUAL
source_chain_used:
  - source: "Wikidata / NASA"
    result: contradicted
    detail: "NASA confirms the Great Wall is not visible to the naked eye from low Earth orbit. Individual astronauts have reported being unable to distinguish it."
verification_status: CONTRADICTED
confidence: HIGH
correction: "The Great Wall of China is not visible from space with the naked eye. This is a common misconception."
notes: "Route to NOUS — this is a factual error (Type 1). Good opportunity for the learner to examine why this myth persists."
```

## VALIDATION

- [ ] Claim is isolated as a specific factual assertion (not opinion or question)
- [ ] Domain classification is correct (check: does the source chain match the claim type?)
- [ ] Source chain was followed in order for the assigned domain
- [ ] Verification status is one of: VERIFIED, CONTRADICTED, UNVERIFIED, CONTESTED
- [ ] If CONTRADICTED, a correction is provided with source
- [ ] If CONTESTED, multiple positions are presented without resolution
- [ ] If UNVERIFIED, no fabricated source is cited
- [ ] CULTURAL_LOCAL claims use community elder as Tier 1

## VERSION HISTORY

| Version | Date | Change |
|---|---|---|
| 1.0.0 | 2026-03-09 | Initial release — S-003 consolidation. Source chains from B1-INTEGRATION-LOG. |

## NOTES

DELPHI is the oracle of the system — it answers the question "is this true?" The domain-indexed source chain is the key innovation from B1. A flat source hierarchy (always check Britannica first) fails for CULTURAL_LOCAL claims where a grandmother's knowledge of local medicinal plants outranks any encyclopedia. The Freire alignment principle makes DELPHI culturally responsive, not just factually accurate.

On TERRA (offline), DELPHI is radically simplified. It queries a local SQLite database pre-loaded during the provisioning ceremony. If the answer is not there, it says so honestly. The honest "I don't know" is a feature, not a failure.

Reference: [[03-AI-STACK/ALETHEIA-OVERVIEW]], [[06-AI-PLATFORMS/VIDZUR-B1-INTEGRATION-LOG.md]]
