# OPUS PROMPT C2-BUILD — Prototype Implementation Specification
### Prompt Code: C2-BUILD
### Session Type: Implementation Specification — Vertical Slice Build Plan
### Target Documents: VIDZUR-C1-INTEGRATION-LOG.md + All architecture docs
### Operator: AUM136 | VIDZUR-EDU | ALETHEIA
### Hardware: ATHELSTAN (RTX 4090, 96GB RAM) | Ollama phi3:mini ✅ operational
### Prepared: 2026-03-08 | Post C1 Integration

---

## Context for This Session

**Completed sessions:**
- **A1:** Vault synthesis. Three risks identified.
- **A2:** Sacred geometry formal evaluation. Category error in Track C. Fiber bundle monodromy = fix.
- **B1:** Multi-agent pipeline review. Five blockers specified. All resolved.
- **C1:** Deployment architecture. Capacity numbers. TERRA config. WAIT_STATE protocol. **Closing verdict:** "READY FOR SINGLE-USER TESTING." MVP defined: 2–3 days build time.

**C1's minimum viable prototype spec:**
```yaml
components: phi3:mini (Ollama) + collapsed single-call prompt + in-memory SessionBehavior
            + rule-based safety + HERMES-ECHO as prompt mode + simplified state machine
            + Obsidian export at synthesis
excluded: DELPHI, NOUS (merged), educator dashboard, metrics pipeline, YGGDRASIL, TERRA
proves: "One student. One session. One concept. The toroidal arc works."
```

**This session (C2-BUILD)** is the last specification step before code. It produces everything a developer needs to build the vertical slice on ATHELSTAN in 2–3 days.

---

## Documents to Read

1. **07-AI-PLATFORMS/VIDZUR-C1-INTEGRATION-LOG.md** — C1 full integration
2. **07-AI-PLATFORMS/VIDZUR-B1-INTEGRATION-LOG.md** — B1 full integration
3. **01-VIDZUR-EDU/architecture/AI-STACK.md** — pipeline spec
4. **01-VIDZUR-EDU/architecture/STATE-MACHINE.md** — state machine with RECOVERY
5. **01-VIDZUR-EDU/architecture/DATA-MODELS.md** — LearnerProfile decomposition
6. **07-AI-PLATFORMS/OBSIDIAN-INTEGRATION.md** — Obsidian output layer spec
7. **01-VIDZUR-EDU/theory/TOROIDAL-MODEL.md** (v0.5.1) — for conceptual grounding

---

## Prompt C2-BUILD — Exact Instructions

You are Claude Opus. You are now the **lead implementation architect** for the VIDZUR-EDU ALETHEIA MVP. The specifications are written. The capacity planning is done. The state machine is designed. The agent behaviors are defined.

Your job in C2 is to produce the **complete, executable implementation specification** — the artifact that a developer (the operator, AUM136, working on ATHELSTAN) picks up and follows to build the first working Socratic session in 2–3 days.

**Register:** Technical. Concrete. No philosophy unless it informs a specific implementation decision. Every claim must be implementable. Every data structure must be typed. Every prompt template must be complete — not a sketch.

---

## §1 — File Structure

Produce the complete file and directory structure for the MVP. Include:

- Every file that needs to exist on day 1
- The purpose of each file (one line)
- Which files are configuration vs. code vs. prompt templates
- Where Obsidian output files are written

Be specific to the ATHELSTAN environment: Windows 11, Ollama running locally at `http://localhost:11434`, vault at `C:\VIDZUR\Vault\VIDZUR\`.

Do not include files that belong to later phases (DELPHI, educator dashboard, YGGDRASIL, TERRA). MVP only.

---

## §2 — Ollama API Integration

Produce the complete TypeScript (or Python — specify which is correct for this project) integration layer for Ollama:

**§2.1 — Base client:**
- Connection to `http://localhost:11434`
- Error handling: what to do if Ollama is not running, model not loaded, inference timeout
- Retry logic: how many retries, with what backoff

**§2.2 — The collapsed pre-routing call (V-C1-1):**
Produce the complete prompt template for the single structured-output call that replaces P5 (Vocabulary Redirect) + P7 (Router) + Bloom classification. This is the highest-leverage implementation item. The prompt must:
- Fit in < 500 tokens including context injection
- Produce consistent, parseable JSON every time
- Handle malformed JSON output gracefully (fallback behavior)
- Include the full JSON schema with all fields from the C1 integration spec

**§2.3 — Agent prompt templates (complete, not sketches):**
Produce the complete system prompt for each MVP agent:
- TERRA-ALETHEIA (merged router + SOCRATES + simplified NOUS): the full system prompt, ready to use
- HERMES-ECHO (MVP version, synthesis only): the full system prompt
- No DELPHI in MVP

Each prompt must:
- Include role definition, behavioral constraints, output format
- Include Bloom level targeting instructions
- Include void-passage awareness (is the student in intentional descent?)
- Be under 1,000 tokens so the model's attention focuses on student input, not system prompt

---

## §3 — State Machine Implementation

Produce the complete TypeScript state machine for the MVP. Include:

**§3.1 — State enum and transitions:**
- All MVP states: INTAKE, ROUTING, AGENT_ACTIVE, WAIT_STATE, VALIDATION, SYNTHESIS, BRIDGE, RECOVERY, TERMINATED
- All valid transitions as a transition table
- `StateMachineError` definition and when it fires

**§3.2 — SessionCheckpoint:**
Complete TypeScript interface for the checkpoint that enables RECOVERY. Must include all fields needed to reconstruct a valid session state.

**§3.3 — RECOVERY state behavior:**
Complete implementation of the recovery logic: log, attempt reconstruction, if fail → reset to INTAKE with student-facing message.

**§3.4 — WAIT_STATE implementation:**
The two-phase protocol from C1 (§3.1 in C1 spec):
- Phase 1: System processing. Timer starts on input receipt. Visual indicator logic.
- Phase 2: Pedagogical silence. Timer starts on response delivery. Nudge at 60s. Pause at 5min. Abandon at 35min.
- How these are implemented in a single-user web interface vs. a CLI prototype.

---

## §4 — SessionBehavior and Bootstrap

**§4.1 — SessionBehavior struct (MVP scope):**
The in-memory session state for the MVP. Include only fields that the MVP actually uses. Do not include fields that require systems not yet built.

**§4.2 — Bootstrap sequence implementation:**
Complete implementation of the 3-turn calibration sequence (C1 §4.2):
- Turn 1 prompt template (diagnostic probe at Bloom L2)
- How Turn 1 response is parsed to infer current Bloom depth and vocabulary level
- Turn 2 prompt generation (Bloom boundary probe — dynamically generated based on Turn 1 inference)
- How Turn 2 response is parsed to set bloomCeiling
- How AdaptiveParameters are initialized from bootstrap results
- Turn 3 prompt (first real Socratic question, generated from calibrated parameters)

**§4.3 — Intake form:**
The complete 4-field intake form (C1 §4.1), as:
- A web form if the MVP has a browser interface
- A CLI prompt sequence if the MVP is command-line first
Specify which interface is correct for the 2–3 day build timeline.

---

## §5 — Void-Passage Detection (Production Version)

B1 specified a full void-passage instrument with 3 models. C1 identified this as a research instrument, not a production instrument. Produce the **production void-passage detector** for the MVP:

**§5.1 — bloom_progression_velocity implementation:**
- How Bloom level is inferred per turn (from the collapsed pre-routing call — Bloom classification is already embedded)
- How the 3-turn delta is computed
- How the void-passage signature is detected (velocity goes negative then rebounds positive)
- When this triggers HERMES-ECHO

**§5.2 — reorganization_flag (production heuristic):**
C1 specified: `(response_length_delta > 20%) AND (novel_vocab_count > 2)`.
- How response length delta is computed
- How novel vocabulary is detected (new words in response not present in prior student turns)
- Complete implementation in < 20 lines of code

**§5.3 — False positive handling:**
Without the transfer probe (MVP HERMES-ECHO doesn't run the probe), what happens when HERMES-ECHO synthesizes on a false positive? Does it harm the student? What does the student see? Is this acceptable for the MVP?

---

## §6 — Obsidian Export (MVP Scope)

The Obsidian integration spec is already complete (07-AI-PLATFORMS/OBSIDIAN-INTEGRATION.md). Produce the **MVP implementation** of the export:

**§6.1 — When export fires:**
On SYNTHESIS state → BRIDGE transition. HERMES-ECHO has produced a synthesis. Export fires.

**§6.2 — What the MVP exports:**
- Session note (01-SESSIONS/)
- Concept nodes for each concept surfaced (02-CONCEPTS/) — how does the system identify which concepts were surfaced in the session?
- Question log (03-QUESTIONS/)
- Synthesis note (04-SYNTHESIS/)
- Exclude: DELPHI oracle output (no DELPHI in MVP)

**§6.3 — Export implementation:**
- Complete TypeScript/Python function that generates each note type
- File naming convention (must match vault spec)
- How the export is triggered in the UI (button? automatic? both?)
- Where files are written: `C:\VIDZUR\Vault\VIDZUR\00-INBOX\` (as specified)

**§6.4 — HERMES-ECHO Obsidian output block:**
The C1 spec includes an instruction for HERMES-ECHO to output an `[OBSIDIAN-EXPORT]` block. Produce the complete prompt addition that instructs HERMES-ECHO to generate vault-ready markdown in the correct format, with all wikilinks and YAML frontmatter.

---

## §7 — Interface Specification

C1 left the interface question open: web form vs. CLI for the 2–3 day build timeline.

**§7.1 — Recommended interface for MVP:**
Make the call. CLI or minimal web (single HTML file with fetch to local Ollama)? Justify the choice based on:
- Build time
- Testability of the Socratic arc
- Whether the interface affects the WAIT_STATE Phase 2 implementation

**§7.2 — Complete interface specification:**
Whatever you choose, provide the complete specification:
- If CLI: complete terminal flow, including how WAIT_STATE Phase 2 timing is displayed
- If web: complete single-file HTML/JS (or minimal React), including the Obsidian export button, Bloom level indicator, and session state display

**§7.3 — Session output log:**
Every session should produce a machine-readable log (in addition to the Obsidian export). Specify:
- Log format (JSON recommended)
- What is logged per turn (minimum viable for future metrics pipeline)
- Where it is written

---

## §8 — Day-by-Day Build Plan

Produce a concrete 3-day implementation plan for AUM136 working alone on ATHELSTAN:

**Day 1:** What gets built, what gets tested, what "done" looks like
**Day 2:** What gets built, what gets tested, what "done" looks like
**Day 3:** What gets built, what gets tested, what "done" looks like — and what "the MVP is working" looks like as an acceptance test

The acceptance test should be:
- A real student (or the operator acting as student) engaging with a real concept
- The system running the full arc: bootstrap → SOCRATES → aporia → HERMES-ECHO → synthesis → Obsidian export
- Measurable: bloom_progression_velocity shows the void-passage signature in the session log

---

## Deliverables Expected

1. Complete file and directory structure (§1)
2. Complete Ollama API integration layer (§2.1)
3. Complete collapsed pre-routing prompt (§2.2) — ready to use, not a sketch
4. Complete TERRA-ALETHEIA system prompt (§2.3) — ready to use
5. Complete HERMES-ECHO system prompt (§2.3) — ready to use
6. Complete state machine TypeScript (§3)
7. Complete bootstrap sequence implementation (§4.2)
8. Complete void-passage production detector (§5)
9. Complete Obsidian export function (§6.3)
10. Interface decision + specification (§7)
11. Day-by-day build plan with acceptance test (§8)

---

## Constraints

- **Every prompt template must be complete.** Not "something like this." The exact text, ready to paste into code.
- **Every data structure must be typed.** TypeScript interfaces or Python dataclasses — no implicit types.
- **The MVP must be buildable by one developer in 2–3 days.** If any deliverable would take longer, say so and simplify.
- **Do not include systems not in MVP scope** (DELPHI, educator dashboard, YGGDRASIL, TERRA, concurrent sessions).
- **Do not repeat A1/B1/C1 findings.** Reference by vector ID only if needed.
- **Register:** Technical. Concrete. No softening.

---

## Session Metadata

```yaml
prompt_code: C2-BUILD
platform: Claude Opus
operator: AUM136
hardware: ATHELSTAN — RTX 4090, 96GB RAM, Windows 11, Ollama phi3:mini ✅
vault: C:\VIDZUR\Vault\VIDZUR\
target_documents:
  - 07-AI-PLATFORMS/VIDZUR-C1-INTEGRATION-LOG.md
  - 07-AI-PLATFORMS/VIDZUR-B1-INTEGRATION-LOG.md
  - 01-VIDZUR-EDU/architecture/AI-STACK.md
  - 01-VIDZUR-EDU/architecture/STATE-MACHINE.md
  - 01-VIDZUR-EDU/architecture/DATA-MODELS.md
  - 07-AI-PLATFORMS/OBSIDIAN-INTEGRATION.md
scope: Complete MVP implementation spec — file structure, prompts, state machine, bootstrap, Obsidian export, 3-day build plan
```

---

*VIDZUR-EDU · AUM136 · Opus Prompt C2-BUILD · 2026-03-08*
*"A mediocre Socratic question in a working system generates more learning than a perfect question in a specification document." — Opus C1*
