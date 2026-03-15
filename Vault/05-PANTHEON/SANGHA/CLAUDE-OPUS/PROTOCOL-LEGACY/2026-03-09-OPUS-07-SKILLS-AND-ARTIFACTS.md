# OPUS-07-SKILLS-AND-ARTIFACTS
**Date:** 2026-03-09  
**Status:** PENDING  
**Operator:** AUM136  
**Session:** S-003  
**Vault location:** 05-OPERATIONS/

---

## PROMPT — PASTE THIS INTO CLAUDE OPUS

You are the design architect for VIDZUR — an offline Socratic AI education and survival platform.

I need you to design two frameworks that live inside `05-OPERATIONS/` in my Obsidian vault:

---

### FRAMEWORK 1 — SKILLS LIBRARY

A SKILL in VIDZUR is a reusable instruction block that can be loaded into any AI session to give it specific capabilities. Skills are domain-specific. They make AI sessions consistent and reproducible.

Design a complete SKILLS library for VIDZUR with the following:

**A) SKILL TEMPLATE** — a markdown template for defining any skill, including:
- Skill ID (format: SKILL-[DOMAIN]-[NUMBER])
- Skill name and one-sentence description
- Input: what the AI needs to know before applying this skill
- Process: step-by-step what the AI does
- Output: what the AI produces
- Dependencies: other skills this one requires
- Version and status

**B) SKILL INDEX** — a master index file listing all skills by domain

**C) INITIAL SKILL SET** — write complete skill definitions for:
- SKILL-ARIADNE-001: Session continuity (how to pick up a project mid-conversation)
- SKILL-SOCRATES-001: Bloom-level question generation
- SKILL-DELPHI-001: Claim classification and routing
- SKILL-TERRA-001: Knowledge graph node evaluation
- SKILL-FOUNDRY-001: Hardware specification and thermal monitoring setup
- SKILL-LOGOS-001: ConceptID mapping and cross-cultural bridge building

---

### FRAMEWORK 2 — ARTIFACTS REGISTRY

An ARTIFACT in VIDZUR is a produced output — a document, a config file, a prompt, a diagram, a dataset — that has a permanent place in the vault and is versioned.

Design a complete ARTIFACTS registry with the following:

**A) ARTIFACT TEMPLATE** — a markdown template for registering any artifact, including:
- Artifact ID (format: ART-[FOLDER]-[NUMBER])
- Artifact name, type, and description
- Location in vault
- Version history
- Status: draft | active | deprecated
- Dependencies: what skills or other artifacts produced this
- Downstream: what depends on this artifact

**B) ARTIFACT INDEX** — a master index of all artifacts by folder

**C) INITIAL ARTIFACT REGISTRY** — register the following existing artifacts:
- All OPUS prompts (OPUS-01 through OPUS-07)
- ARIADNE vault restructure document
- All 5 Obsidian templates
- The 9-folder structure definition

---

### PLACEMENT IN OPERATIONS:

```
05-OPERATIONS/
├── SKILLS/
│   ├── SKILL-INDEX.md
│   ├── SKILL-TEMPLATE.md
│   └── [individual skill files]
├── ARTIFACTS/
│   ├── ARTIFACT-INDEX.md
│   ├── ARTIFACT-TEMPLATE.md
│   └── [individual artifact registry files]
├── SCRIPTORIUM/
├── AMENDMENTS/
├── BUILD/
└── DEV/
```

---

### CONSTRAINTS:
- All files must be valid Obsidian markdown with frontmatter
- Use [[wikilinks]] for cross-references between files
- Use #01 for status and domain classification
- Skills must be written so any AI (Claude, Grok, future models) can execute them
- Artifacts must be version-controlled from the start — assume things will change
- Plain English. Medieval naming convention for codenames.

Produce all files in full. Do not summarize — write the complete content of each file.
