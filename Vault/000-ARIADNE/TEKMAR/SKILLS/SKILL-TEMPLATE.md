---
title: SKILL TEMPLATE
project: VIDZUR
folder: 05-OPERATIONS/SKILLS
type: template
version: 1.0.0
status: active
last_updated: 2026-03-09
AI-Readable: YES
tags:
  - TEMPLATE
  - SKILL
  - TRIARII
---

# SKILL-[DOMAIN]-[NUMBER]: [Skill Name]

> **One-sentence description:** [What this skill does in plain English.]

## METADATA

| Field | Value |
|---|---|
| Skill ID | SKILL-[DOMAIN]-[NUMBER] |
| Domain | [ARIADNE / SOCRATES / NOUS / HERMES / DELPHI / TERRA / FOUNDRY / LOGOS / OPS] |
| Version | 0.1.0 |
| Status | draft / active / deprecated |
| Author | AUM136 |
| Created | YYYY-MM-DD |
| Last Updated | YYYY-MM-DD |
| Dependencies | [[SKILL-XXX-NNN]] or NONE |
| Downstream Skills | [[SKILL-XXX-NNN]] or NONE |
| Downstream Artifacts | [[ART-XXX-NNN]] or NONE |

## INPUT

What the AI needs to know before it can apply this skill. List every piece of context, data, or prior output required.

- **Required:**
  - [Input 1 — what it is and where to find it]
  - [Input 2]
- **Optional:**
  - [Input 3 — what it adds if present]

## PROCESS

Step-by-step instructions for the AI. Written so any model (Claude, Grok, Llama, phi3, future models) can execute them. No jargon without inline definition.

1. **[Step Name]** — [What to do. Be explicit about format, tone, and scope.]
2. **[Step Name]** — [Next action. Reference inputs by name.]
3. **[Step Name]** — [Continue until output is produced.]

### DECISION POINTS

If the skill requires judgment calls, list them here with clear criteria:

- **IF** [condition] **THEN** [action A] **ELSE** [action B]

### GUARDRAILS

Things the AI must NOT do while executing this skill:

- Do not [prohibited action]
- Never [prohibited action]

## OUTPUT

What this skill produces. Be specific about format, structure, and where the output goes.

- **Format:** [markdown / JSON / YAML / plain text / config file]
- **Structure:** [describe sections, fields, or schema]
- **Destination:** [vault path where output is saved]
- **Naming convention:** [filename pattern]

### OUTPUT EXAMPLE

```
[Provide a minimal but complete example of what a successful output looks like]
```

## VALIDATION

How to verify the output is correct:

- [ ] [Checkable criterion 1]
- [ ] [Checkable criterion 2]
- [ ] [Checkable criterion 3]

## VERSION HISTORY

| Version | Date | Change |
|---|---|---|
| 0.1.0 | YYYY-MM-DD | Initial draft |

## NOTES

[Any context, gotchas, or design rationale that helps future sessions understand why this skill works the way it does.]
