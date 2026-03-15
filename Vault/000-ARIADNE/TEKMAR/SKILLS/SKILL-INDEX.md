---
title: SKILL INDEX
project: VIDZUR
folder: 05-OPERATIONS/SKILLS
type: index
version: 1.0.0
status: active
last_updated: 2026-03-09
AI-Readable: YES
tags:
  - INDEX
  - SKILL
  - TRIARII
  - FACERE-MINOR
---

# SKILL INDEX — VIDZUR Skills Library

> Master index of all reusable instruction blocks. Each skill can be loaded into any AI session to give it specific capabilities. Skills are model-agnostic — they work with Claude, Grok, Llama, phi3, or any future model.

## HOW TO USE

1. At the start of any AI session, load [[SKILL-ARIADNE-001]] first (session continuity).
2. Then load whatever domain-specific skills the session requires.
3. Paste the skill file contents into the AI's context window (or reference it if the AI has file access).
4. The AI follows the PROCESS section step by step.

## SKILLS BY DOMAIN

### 🧭 ARIADNE — Navigation & Continuity

| Skill ID | Name | Status | Description |
|---|---|---|---|
| [[SKILL-ARIADNE-001]] | Session Continuity | ✅ active | How to pick up a project mid-conversation — read session log, rules, open questions, establish context frame |

### 🏛️ SOCRATES — Questioning & Education

| Skill ID | Name | Status | Description |
|---|---|---|---|
| [[SKILL-SOCRATES-001]] | Bloom-Level Question Generation | ✅ active | Generate Socratic questions calibrated to Bloom's Taxonomy level based on learner context |

### 🔮 DELPHI — Verification & Sources

| Skill ID | Name | Status | Description |
|---|---|---|---|
| [[SKILL-DELPHI-001]] | Claim Classification and Routing | ✅ active | Classify claims by domain type, route through source chain, verify or flag — never confabulate |

### 🌍 TERRA — Knowledge Graph & Survival

| Skill ID | Name | Status | Description |
|---|---|---|---|
| [[SKILL-TERRA-001]] | Knowledge Graph Node Evaluation | ✅ active | Evaluate knowledge for graph inclusion, assign provisional ConceptID, define edges |

### ⚒️ FOUNDRY — Hardware & Infrastructure

| Skill ID | Name | Status | Description |
|---|---|---|---|
| [[SKILL-FOUNDRY-001]] | Hardware Specification & Thermal Monitoring | ✅ active | Evaluate hardware for VIDZUR deployment, assign codename, configure monitoring |

### 📜 LOGOS — Language & Culture

| Skill ID | Name | Status | Description |
|---|---|---|---|
| [[SKILL-LOGOS-001]] | ConceptID Mapping & Cross-Cultural Bridge Building | ✅ active | Map knowledge graph nodes across cultural and linguistic contexts — build bridges, not walls |

---

## SKILLS NOT YET WRITTEN (PLANNED)

| Skill ID | Name | Domain | Priority | Needed For |
|---|---|---|---|---|
| SKILL-NOUS-001 | Error Steel-Manning | SOCRATES | HIGH | Classify learner errors by type, generate steel-man responses |
| SKILL-HERMES-001 | Synthesis Threshold Detection | SOCRATES | HIGH | Detect when learner crosses insight threshold, generate synthesis |
| SKILL-ARIADNE-002 | Vault Consistency Check | ARIADNE | MEDIUM | Verify cross-references, detect stale links, flag version conflicts |
| SKILL-SOCRATES-002 | Aporia Induction | SOCRATES | MEDIUM | Engineer productive confusion at the right moment |
| SKILL-DELPHI-002 | Source Chain Update | DELPHI | MEDIUM | Add new sources, reorder chains, integrate community elder input |
| SKILL-TERRA-002 | Provisioning Ceremony | TERRA | LOW | Guide community elder knowledge seeding process |
| SKILL-FOUNDRY-002 | Mesh Network Configuration | FOUNDRY | MEDIUM | Set up Meshtastic nodes, configure YGGDRASIL protocol |
| SKILL-LOGOS-002 | Book Chapter Scaffolding | LOGOS | LOW | Generate VIDZUR-LOGOS chapter outlines from vault content |
| SKILL-OPS-001 | Obsidian Export Pipeline | OPS | MEDIUM | Convert vault to Google Drive format, manage sync |

---

## DEPENDENCY GRAPH

```
SKILL-ARIADNE-001 (Session Continuity)
    ↓ (establishes context for all other skills)
    ├── SKILL-SOCRATES-001 (Bloom Questions)
    │       ↓ (questions may surface claims)
    │       └── SKILL-DELPHI-001 (Claim Verification)
    │               ↓ (verified claims become nodes)
    │               └── SKILL-TERRA-001 (Knowledge Graph Node)
    │                       ↓ (nodes with cultural variants)
    │                       └── SKILL-LOGOS-001 (Cross-Cultural Mapping)
    │
    └── SKILL-FOUNDRY-001 (Hardware Specification)
            [independent — no downstream skills]
```

---

## TEMPLATE

New skills should follow [[SKILL-TEMPLATE]].

## VERSION HISTORY

| Version | Date | Change |
|---|---|---|
| 1.0.0 | 2026-03-09 | Initial release — 6 skills, S-003 consolidation |
