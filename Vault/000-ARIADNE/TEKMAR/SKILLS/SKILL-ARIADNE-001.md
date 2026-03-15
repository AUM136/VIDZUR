---
title: "SKILL-ARIADNE-001: Session Continuity"
project: VIDZUR
folder: 05-OPERATIONS/SKILLS
type: skill
version: 1.0.0
status: active
last_updated: 2026-03-09
AI-Readable: YES
tags:
  - SKILL
  - ARIADNE
  - CONTINUITY
  - SACRED-GEOMETRY
---

# SKILL-ARIADNE-001: Session Continuity

> **One-sentence description:** How to pick up a VIDZUR project mid-conversation so no context is lost and no work is repeated.

## METADATA

| Field | Value |
|---|---|
| Skill ID | SKILL-ARIADNE-001 |
| Domain | ARIADNE |
| Version | 1.0.0 |
| Status | active |
| Author | AUM136 |
| Created | 2026-03-09 |
| Last Updated | 2026-03-09 |
| Dependencies | NONE — this is a root skill |
| Downstream Skills | All other skills (this establishes context for everything) |
| Downstream Artifacts | [[ART-ARIADNE-001]], [[ART-ARIADNE-002]] |

## INPUT

- **Required:**
  - The ARIADNE session log ([[000-ARIADNE/SESSION-LOG.md]]) — read the most recent entry to know where we left off
  - The ARIADNE rules file ([[RULES]]) — know what decisions are locked
  - The ARIADNE open questions file ([[000-ARIADNE/OPEN-QUESTIONS.md]]) — know what is unresolved
  - The operator's current message — what they want to work on right now
- **Optional:**
  - Any documents the operator pastes or references — these are the active working set
  - The VIDZUR Names Registry ([[_NAME-CANDIDATE-LIST]]) — for codename consistency

## PROCESS

1. **READ THE SESSION LOG** — Find the most recent session entry. Identify: what was done, what was decided, what was left unfinished, and what the next recommended action was.

2. **READ THE RULES** — Scan all locked rules. These are non-negotiable constraints. Do not propose anything that violates a locked rule unless the operator explicitly asks to unfreeze it.

3. **READ OPEN QUESTIONS** — Identify which open questions are relevant to the operator's current request. If the operator's request touches an open question, flag it.

4. **ESTABLISH CONTEXT FRAME** — Before doing any work, state back to the operator in 2-4 sentences:
   - What the project state is (based on session log)
   - What the current task is (based on their message)
   - Any relevant open questions or rules that apply
   - What you plan to do next

5. **CONFIRM OR PROCEED** — If the context frame is straightforward, proceed to the task. If there is ambiguity (for example, the operator references something not in the session log, or two rules appear to conflict), ask for clarification before proceeding.

6. **MAINTAIN SESSION AWARENESS** — Throughout the conversation, track:
   - New decisions made (these become rule candidates)
   - New questions raised (these go to OPEN-QUESTIONS.md)
   - Work completed (this becomes the next session log entry)

7. **CLOSE THE SESSION** — At the end of the conversation (or when the operator signals completion), produce:
   - A SESSION-LOG entry (append to [[000-ARIADNE/SESSION-LOG.md]])
   - Any new rules (append to [[RULES]])
   - Any new open questions (append to [[000-ARIADNE/OPEN-QUESTIONS.md]])

### DECISION POINTS

- **IF** the operator's request contradicts a locked rule **THEN** flag the conflict and ask whether to unfreeze the rule **ELSE** proceed normally.
- **IF** the session log references work that the operator says was never completed **THEN** treat the session log as aspirational and ask the operator what actually happened **ELSE** trust the session log.
- **IF** the operator pastes a new document not in the vault **THEN** identify where it belongs in the 9-folder structure and treat it as new input.

### GUARDRAILS

- Do not silently overwrite locked rules. Always flag the conflict first.
- Do not assume context that is not in the session log or the operator's message. If you are guessing, say so.
- Do not produce a session log entry that claims work was done if it was only discussed.
- Never fabricate file paths, version numbers, or document contents that you have not seen.

## OUTPUT

- **Format:** Markdown
- **Structure:** Context frame (2-4 sentences), then proceed to task work, then session close artifacts
- **Destination:** Session log entries go to [[000-ARIADNE/SESSION-LOG.md]]. Rules go to [[RULES]]. Open questions go to [[000-ARIADNE/OPEN-QUESTIONS.md]].
- **Naming convention:** Session entries use format `S-NNN` (e.g., S-003, S-004).

### OUTPUT EXAMPLE

```markdown
## Context Frame

Last session (S-003) completed full vault consolidation across 37 documents. 12 contradictions
resolved. Three new rules locked (S003-01 through S003-03). The recommended next action was
to run the C2-BUILD prompt with Opus if not already done.

Your current request is to design the Skills and Artifacts frameworks for 05-OPERATIONS/.
This touches OPEN-QUESTION #22 (operational tooling) and follows RULE-005 (SCRIPTORIUM as
staging area). Proceeding.

[... task work follows ...]

## Session Close — S-004

| Field | Value |
|---|---|
| Session ID | S-004 |
| Date | 2026-03-09 |
| Platform | Claude Opus 4.6 |
| Task | Skills and Artifacts framework design |
| Documents produced | 12 |
| Rules added | 0 |
| Status | COMPLETE |
| Next | Populate additional skills as needed |
```

## VALIDATION

- [ ] Context frame references the most recent session log entry
- [ ] No locked rules were violated without explicit operator approval
- [ ] Session close entry is complete with all fields filled
- [ ] New rules and open questions are identified and formatted for append

## VERSION HISTORY

| Version | Date | Change |
|---|---|---|
| 1.0.0 | 2026-03-09 | Initial release — S-003 consolidation |

## NOTES

This is the root skill. Every VIDZUR AI session should begin by executing SKILL-ARIADNE-001 (or a condensed version of it). The goal is to make AI sessions feel like picking up a notebook where you left off — not starting from scratch every time. The ARIADNE thread is what makes that possible.
