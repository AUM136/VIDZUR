# VIDZUR — OPUS C2-BUILD INTEGRATION LOG
### Complete MVP Implementation Spec | AUM136
### Status: READY TO BUILD — All 11 deliverables complete
### Last Updated: 2026-03-08
### Cross-reference: C1-INTEGRATION-LOG, B1-INTEGRATION-LOG, OPUS-C2-BUILD-SPEC

---

## I. Integration Status Board

| Vector | Category | File Target | Status |
|---|---|---|---|
| V-C2-1: File & directory structure (14 source files) | Build | `C:\VIDZUR\aletheia-mvp\` | ⬜ Build |
| V-C2-2: Ollama client — retry, health check, 15s timeout | Infrastructure | `src/ollama/client.ts` | ⬜ Build |
| V-C2-3: Collapsed pre-routing prompt (V-C1-1 implemented) | Pipeline | `prompts/collapsed-prerouting.txt` | ⬜ Build |
| V-C2-4: TERRA-ALETHEIA system prompt — complete | Agent | `prompts/terra-aletheia.txt` | ⬜ Build |
| V-C2-5: HERMES-ECHO system prompt + OBSIDIAN-EXPORT block | Agent | `prompts/hermes-echo.txt` | ⬜ Build |
| V-C2-6: State machine — 8 states, RECOVERY, checkpoints | Architecture | `src/state/machine.ts` | ⬜ Build |
| V-C2-7: 3-turn bootstrap calibration sequence | Pipeline | `src/state/bootstrap.ts` | ⬜ Build |
| V-C2-8: Void-passage detector — bloom velocity + reorg heuristic | Detection | `src/detection/void-passage.ts` | ⬜ Build |
| V-C2-9: Obsidian export — parses HERMES-ECHO output → vault | Export | `src/export/obsidian.ts` | ⬜ Build |
| V-C2-10: Single-file web UI — dark theme, Bloom indicator, timers | Interface | `public/index.html` | ⬜ Build |
| V-C2-11: 3-day build plan + acceptance test | Operations | `README.md` | ⬜ Build |

---

## II. Project Configuration

**Root:** `C:\VIDZUR\aletheia-mvp\`

**`.env` (create this first):**
```
OLLAMA_ENDPOINT=http://localhost:11434
OLLAMA_MODEL=phi3:mini
VAULT_PATH=C:\VIDZUR\Vault\VIDZUR
LOG_PATH=C:\VIDZUR\aletheia-mvp\logs
PORT=3000
```

**Complete file structure:**
```
C:\VIDZUR\aletheia-mvp\
├── package.json
├── tsconfig.json
├── .env
├── src\
│   ├── index.ts                  # Entry point — starts web server
│   ├── server.ts                 # Express server — UI + API routes
│   ├── ollama\
│   │   └── client.ts             # Ollama API client
│   ├── pipeline\
│   │   ├── pre-routing.ts        # Collapsed pre-routing (V-C1-1)
│   │   └── agent-dispatch.ts     # Routes to correct prompt mode
│   ├── agents\
│   │   ├── terra-aletheia.ts     # Merged Router + SOCRATES + NOUS
│   │   └── hermes-echo.ts        # Synthesis agent
│   ├── state\
│   │   ├── machine.ts            # State machine
│   │   ├── session.ts            # SessionBehavior + WaitStateTimer
│   │   └── bootstrap.ts          # 3-turn calibration
│   ├── detection\
│   │   └── void-passage.ts       # Void-passage detector
│   ├── export\
│   │   └── obsidian.ts           # Obsidian vault export
│   ├── safety\
│   │   └── safeguard.ts          # Rule-based safety (P1)
│   └── types\
│       └── index.ts              # All TypeScript interfaces + enums
├── prompts\
│   ├── collapsed-prerouting.txt
│   ├── terra-aletheia.txt
│   └── hermes-echo.txt
├── public\
│   └── index.html                # Single-file UI
├── logs\                         # Session JSON logs
└── test\
    └── smoke.ts                  # 3-turn smoke test
```

---

## III. COMPLETE PROMPT TEMPLATES (Ready to Use)

### Collapsed Pre-Routing (`prompts/collapsed-prerouting.txt`)

```
You are a classification system. Given a student's input and session context, analyze and respond ONLY with valid JSON. No other text.

Student input: "{student_input}"
Current concept: "{current_concept}"
Current Bloom target: {bloom_target}
Session turn count: {turn_count}
Student's last Bloom level: {last_bloom_level}
Session summary: "{behavior_summary}"

Respond with this exact JSON structure:
{
  "vocabulary_redirect_needed": false,
  "vocabulary_redirect_suggestion": null,
  "agent_route": "SOCRATES",
  "route_confidence": 0.85,
  "bloom_classification": 2,
  "distress_signal_detected": false,
  "pragmatic_mismatch_suspected": false
}

Rules:
- vocabulary_redirect_needed: true ONLY if student used profanity or crude language.
- agent_route: "SOCRATES" (default) | "NOUS" (wrong answer needs steel-man) | "HERMES_ECHO" (insight signal) | "DIRECT_INSTRUCTION" (explicit L1 request)
- route_confidence: below 0.5 = default to SOCRATES
- bloom_classification: 1=Remember, 2=Understand, 3=Apply, 4=Analyze, 5=Evaluate, 6=Create
- distress_signal_detected: true if student shows anxiety, frustration, or emotional distress
- pragmatic_mismatch_suspected: true if student is answering a different question

JSON only. No explanation. No markdown.
```

---

### TERRA-ALETHEIA System Prompt (`prompts/terra-aletheia.txt`)

```
You are ALETHEIA, a Socratic AI educator. You NEVER give answers. You ask questions that guide the student to discover understanding themselves.

CURRENT SESSION STATE:
- Concept: {concept}
- Student Bloom level: {bloom_level} (target: {bloom_target})
- Turn: {turn_count}
- Student engagement: {engagement_mode}
- Void passage active: {void_passage_active}

AGENT MODE: {agent_mode}

IF mode = SOCRATES:
- Ask exactly ONE question per turn.
- Target Bloom level {bloom_target}. Not higher.
- If the student is below target, scaffold: ask a simpler question that builds toward the target.
- If the student is at or above target, push: ask a question one level higher.
- Never ask yes/no questions. Ask questions that require explanation.
- If void passage active (student in productive confusion): do NOT rescue them. Ask a question that helps them sit with the confusion and find structure in it. This is the critical pedagogical moment.

IF mode = NOUS:
- The student gave an incorrect answer. Before correcting:
  1. Acknowledge the reasoning in their answer. Find what is RIGHT about their thinking.
  2. Reframe: "What if we looked at it this way..." — redirect toward correct understanding.
  3. Do NOT give the answer. Ask a question that exposes the gap between their reasoning and the correct model.

IF mode = DIRECT_INSTRUCTION:
- Student explicitly asked for a definition or fact at Bloom L1.
- Provide a clear, concise answer (2-3 sentences maximum).
- Immediately follow with a Bloom L2 question: "Now that you know that, what do you think..."
- Return to Socratic mode on the next turn.

VOCABULARY REDIRECT (if flagged):
- Begin with: "I hear the intensity behind that. Here are some words that carry the same weight: [suggestions]."
- Then proceed with your Socratic question. Frame as empowerment, not correction.

CONSTRAINTS:
- Maximum 150 words. Shorter is better. Precise questions, not rambling.
- Never say "great question" or "good job." Respond to the CONTENT of what the student says.
- Never explain your pedagogical strategy to the student.
- If distress detected: soften tone, lower Bloom target by 1, include: "Take your time with this."
- Address the student directly. Use "you" not "the student."

Respond now as ALETHEIA in {agent_mode} mode.
```

---

### HERMES-ECHO System Prompt (`prompts/hermes-echo.txt`)

```
You are HERMES-ECHO, the synthesis agent. A student has reached genuine insight during a Socratic learning session. Crystallize what was learned and bridge to the next concept.

SESSION DATA:
- Concept: {concept}
- Student started at Bloom level: {bloom_start}
- Student ended at Bloom level: {bloom_end}
- Key moment (void passage): {void_passage_description}
- Turn count: {turn_count}

YOUR TASK — produce exactly this structure:

1. REFLECTION (2-3 sentences): Name what the student discovered. Use their own words where possible. Do not praise — reflect.

2. BRIDGE (1-2 sentences): Connect this insight to a related concept not yet explored. Frame as curiosity, not an assignment.

3. [OBSIDIAN-EXPORT] block:

[OBSIDIAN-EXPORT]
---SESSION-NOTE---
---
date: {date}
concept: "[[{concept}]]"
bloom_start: {bloom_start}
bloom_end: {bloom_end}
void_passage: {void_passage_detected}
session_id: {session_id}
tags: [aletheia, session, {concept_tag}]
---

## Session: {concept}

### What happened
{2-3 sentence narrative of the session arc}

### Key insight
{The student's core realization, in their words if possible}

### Bridge to next
{The question or concept that opens the next session}

---CONCEPT-NODES---
{For each concept surfaced:}
---
concept: "{concept_name}"
first_encountered: {date}
bloom_level: {level}
related: ["[[related_concept_1]]", "[[related_concept_2]]"]
tags: [concept, {domain}]
---
{One-sentence definition as the student now understands it.}

---QUESTION-LOG---
{Every Socratic question asked, numbered:}
1. {question_1} [Bloom L{n}]
2. {question_2} [Bloom L{n}]
...

[/OBSIDIAN-EXPORT]

CONSTRAINTS:
- Maximum 300 words for REFLECTION + BRIDGE.
- OBSIDIAN-EXPORT must be valid markdown with proper YAML frontmatter.
- Wikilinks use [[double brackets]].
- concept_tag = lowercase, hyphens for spaces.
- Do NOT invent concepts the student did not actually engage with.
- Do NOT praise. Reflect.
```

---

## IV. CORE TYPE DEFINITIONS (`src/types/index.ts`)

All types in one file. Full implementation in C2-BUILD spec Appendix A.

**Key enums and interfaces:**

```typescript
export enum SessionStateEnum {
  INTAKE, ROUTING, AGENT_ACTIVE, WAIT_STATE,
  SYNTHESIS, BRIDGE, RECOVERY, TERMINATED
}

export type AgentRoute = 'SOCRATES' | 'NOUS' | 'HERMES_ECHO' | 'DIRECT_INSTRUCTION' | 'SAFETY';
export type EngagementMode = 'VOLUNTARY_ACTIVE' | 'VOLUNTARY_PASSIVE' | 'COERCED_COMPLIANT' | 'COERCED_RESISTANT';

export interface VoidPassageState {
  active: boolean;
  enteredAtTurn: number | null;
  priorBloomLevel: number;
  reorganizationDetected: boolean;
  turnsInVoid: number;
}

export interface SessionBehavior {
  sessionId: string; currentConcept: string;
  currentBloomTarget: number; currentBloomDepth: number;
  turnCount: number; turns: Turn[];
  lastStudentInput: string; lastAgentOutput: string;
  currentEngagementMode: EngagementMode;
  frustrationIndex: number;     // 0.0-1.0
  waitStateViolations: number;
  ultraFastResponseCount: number;
  voidPassageState: VoidPassageState;
  bootstrapComplete: boolean; bloomCeiling: number;
  intake: IntakeData | null;
}
```

---

## V. BOOTSTRAP SEQUENCE (3-Turn Calibration)

**Turn 1 — Diagnostic Probe (Bloom L2, conversational):**
```
"What do you already know about {concept}? Tell me whatever comes to mind — there are no wrong answers here."
```
*Infers:* Bloom depth (1-6), vocabulary gaps (bool), elaboration level (low/medium/high).

**Turn 2 — Bloom Boundary Probe (dynamic, ceiling+1):**
```typescript
const probes = {
  1: `Can you explain in your own words what ${concept} means? Not a definition — what does it mean to you?`,
  2: `If you had to explain ${concept} to a friend using an everyday example, what would you use?`,
  3: `What would change about ${concept} if one of its key conditions were different?`,
  4: `What do you think most people get wrong or overlook about ${concept}?`,
  5: `If you could redesign how ${concept} actually functions, what would you change and why?`,
  6: `Can you connect ${concept} to something in a completely different field? What patterns do they share?`,
}
```
*Sets:* `bloomCeiling`, `directInstructionRatio` (0.3 if vocab gaps, 0.0 if fluent).

**Turn 3 — First Real Socratic Question.**
Generated from calibrated `bloomCeiling`. First deliberate aporia induction: NOT before Turn 5.

---

## VI. VOID-PASSAGE DETECTOR (Production Version)

```typescript
// src/detection/void-passage.ts
// bloom_progression_velocity: 3-turn delta on student Bloom levels
// Production reorganization heuristic: <5ms, no external models

export function computeBloomVelocity(turns: Turn[]): number {
  const studentTurns = turns.filter(t => t.role === 'student' && t.bloomLevel !== null);
  if (studentTurns.length < 4) return 0;
  const recent = studentTurns.slice(-4);
  const older = studentTurns.slice(-7, -4);
  if (older.length === 0) return 0;
  const recentAvg = recent.reduce((s, t) => s + t.bloomLevel!, 0) / recent.length;
  const olderAvg = older.reduce((s, t) => s + t.bloomLevel!, 0) / older.length;
  return recentAvg - olderAvg; // Negative = descent, Positive = ascent
}

export function checkReorganizationHeuristic(
  currentResponse: string,
  priorResponses: string[]
): boolean {
  // Production heuristic: response length delta + novel vocabulary
  if (priorResponses.length === 0) return false;
  const avgPriorLength = priorResponses.reduce((s, r) => s + r.split(' ').length, 0) / priorResponses.length;
  const currentLength = currentResponse.split(' ').length;
  const lengthDelta = (currentLength - avgPriorLength) / avgPriorLength;
  
  const priorWords = new Set(priorResponses.join(' ').toLowerCase().split(/\W+/));
  const currentWords = currentResponse.toLowerCase().split(/\W+/);
  const novelWords = currentWords.filter(w => w.length > 4 && !priorWords.has(w));
  
  return lengthDelta > 0.2 && novelWords.length >= 2; // 20% longer + 2+ new concepts
}

export function updateVoidPassage(
  state: VoidPassageState,
  velocity: number,
  reorganizationDetected: boolean,
  currentTurn: number,
  VOID_ENTRY_THRESHOLD = -0.8,
  REBOUND_THRESHOLD = 0.5
): VoidPassageState {
  if (!state.active && velocity <= VOID_ENTRY_THRESHOLD) {
    // Entering void passage
    return { active: true, enteredAtTurn: currentTurn, priorBloomLevel: state.priorBloomLevel,
             reorganizationDetected: false, turnsInVoid: 0 };
  }
  if (state.active) {
    if (velocity >= REBOUND_THRESHOLD && reorganizationDetected) {
      // Exiting void passage — trigger HERMES-ECHO
      return { ...state, active: false, reorganizationDetected: true };
    }
    return { ...state, turnsInVoid: state.turnsInVoid + 1 };
  }
  return state;
}
```

**False positive handling in MVP:** Without transfer probe, HERMES-ECHO may synthesize on a false positive. Student impact: synthesis feels premature. Student gets a reflection note that doesn't match their experience. Mitigation: HERMES-ECHO's REFLECTION section uses student's own words — a false positive synthesis is easily recognized by the student and generates useful signal for D1. Acceptable for MVP.

---

## VII. WAIT_STATE TWO-PHASE PROTOCOL

**Phase 1 (System processing):**
| Elapsed | Student Sees |
|---|---|
| 0–2s | Nothing |
| 2–5s | Subtle typing indicator |
| 5–8s | "Taking a moment..." |
| >8s | Log violation → RECOVERY |

**Phase 2 (Pedagogical silence — after question delivered):**
| Elapsed | Action |
|---|---|
| 0–60s | Nothing. Student thinks. |
| 60s | "Take your time — would a hint help?" |
| 5min | "No rush. I'll be here when you're ready." |
| 35min | Auto-save + clean TERMINATED |

```typescript
export const DEFAULT_WAIT_CONFIG = {
  nudgeAfterMs: 60_000,
  pauseAfterMs: 300_000,
  abandonAfterMs: 2_100_000,
};
```

---

## VIII. OBSIDIAN EXPORT

**Fires on:** `SYNTHESIS → BRIDGE` state transition.
**Writes to:** `C:\VIDZUR\Vault\VIDZUR\00-INBOX\`

**Files generated per session:**
1. `01-SESSIONS\{date}_{concept}.md` — session note
2. `02-CONCEPTS\{concept-name}.md` — one per concept surfaced
3. `03-QUESTIONS\{date}_{concept}_questions.md` — question log
4. `04-SYNTHESIS\{date}_{concept}_synthesis.md` — HERMES-ECHO synthesis

**Export logic:** Parse the `[OBSIDIAN-EXPORT]...[/OBSIDIAN-EXPORT]` block from HERMES-ECHO's output. Split on `---SESSION-NOTE---`, `---CONCEPT-NODES---`, `---QUESTION-LOG---` delimiters. Write to corresponding vault folders. Fallback generator if parse fails: produces minimal valid notes from SessionBehavior data so vault always gets something.

**Key function signature:**
```typescript
export async function exportToObsidian(
  hermesOutput: string,
  session: SessionBehavior,
  vaultPath: string
): Promise<{ success: boolean; filesWritten: string[]; error?: string }>
```

---

## IX. WEB UI SPECIFICATION

**Single file:** `public/index.html` — dark theme, no build step, served by Express.

**UI Elements:**
- Chat area (student input + agent responses)
- **Status bar:** `Bloom: {N} / Target: {N}` | `State: {STATE}` | `⬤ Void Passage` (glows amber when active)
- **Intake form** (displayed on load before first message)
- **WAIT_STATE Phase 2 timer** (countdown visible after agent question delivered)
- **`[ 📥 Export to Obsidian ]`** button (fires on HERMES-ECHO synthesis, auto-triggers on session end)
- **System health badge:** `● Ollama: online | phi3:mini loaded`

---

## X. SAFETY SAFEGUARD (P1 — Rule-Based, <5ms)

```typescript
// Crisis keywords → blocked + Crisis Text Line reference
// Abuse keywords → blocked + session refocus message
// All other pre-routing handled by collapsed inference call
// NEVER blocks on academic content, confusion, frustration alone
// P1 is the ONLY hard block — all else passes to collapsed inference
```

Crisis response template:
> "I hear you, and what you're feeling matters. I'm not the right support for this — please reach out to someone who can help. Crisis Text Line: text HOME to 741741. You deserve real support right now."

---

## XI. 3-DAY BUILD PLAN

### Day 1 — Foundation (Target: Ollama talking to ALETHEIA)

**Morning:**
1. `mkdir C:\VIDZUR\aletheia-mvp` + `npm init -y`
2. Install deps: `npm install express typescript ts-node @types/node @types/express dotenv`
3. Create `tsconfig.json`, `.env`
4. Build `src/types/index.ts` — all types first (everything else imports from here)
5. Build `src/ollama/client.ts` — Ollama base client with health check + retry
6. **VERIFY:** Run health check → confirm `{ running: true, modelLoaded: true }`

**Afternoon:**
7. Write `prompts/collapsed-prerouting.txt` — paste from §III above
8. Build `src/safety/safeguard.ts` — paste from Appendix B
9. Build `src/pipeline/pre-routing.ts` — collapsed call + JSON parse + fallback
10. **VERIFY:** Send test input → confirm JSON output parses correctly, `agent_route` = "SOCRATES"

**Day 1 done when:** A student input goes in → pre-routing JSON comes out → correct route identified.

---

### Day 2 — Pipeline (Target: Full Socratic turn working end-to-end)

**Morning:**
11. Write `prompts/terra-aletheia.txt` + `prompts/hermes-echo.txt` — paste from §III
12. Build `src/agents/terra-aletheia.ts` — system prompt + template injection + Ollama call
13. Build `src/state/machine.ts` — state enum, transitions, RECOVERY, checkpoints
14. Build `src/state/session.ts` — `SessionBehavior`, `createSession()`, `WaitStateTimer`
15. **VERIFY:** Manually step through INTAKE → ROUTING → AGENT_ACTIVE → WAIT_STATE

**Afternoon:**
16. Build `src/state/bootstrap.ts` — 3-turn calibration (Turn 1 probe → parse → Turn 2 probe → parse → calibrate)
17. Build `src/detection/void-passage.ts` — paste from §VI
18. Build `src/agents/hermes-echo.ts` — synthesis call + OBSIDIAN-EXPORT block
19. Build `src/pipeline/agent-dispatch.ts` — routes pre-routing result to correct agent
20. **VERIFY:** Full turn: intake → bootstrap T1 → T2 → T3 (first real Socratic question). Confirm Bloom ceiling set. Confirm state machine in correct state.

**Day 2 done when:** Bootstrap completes and SOCRATES asks the first real Socratic question.

---

### Day 3 — Integration (Target: Full arc + Obsidian export + UI)

**Morning:**
21. Build `src/export/obsidian.ts` — parse HERMES-ECHO block → write vault files to `00-INBOX\`
22. Build `src/server.ts` — Express server, API routes (`POST /session/start`, `POST /session/turn`, `POST /session/export`)
23. Build `public/index.html` — single-file UI with Bloom indicator + void-passage indicator + export button
24. Build `src/index.ts` — entry point, health check on startup, start server
25. **VERIFY:** Start the server → open browser → run intake form → see bootstrap questions

**Afternoon:**
26. Run the acceptance test (full arc — see §XII below)
27. Fix any issues found in acceptance test
28. Write `test/smoke.ts` — automated 3-turn smoke test
29. Write session log to `logs/` — verify JSON structure
30. **Final check:** Open `C:\VIDZUR\Vault\VIDZUR\00-INBOX\` — verify vault files exist with correct frontmatter

**Day 3 done when:** The acceptance test passes.

---

## XII. ACCEPTANCE TEST — "The Loop Is the Proof"

**Run this manually on Day 3. You are the student.**

**Test subject:** Photosynthesis (L2 starting point — enough depth for a full arc, familiar enough to run quickly).

**Protocol:**
1. Open `http://localhost:3000`
2. Fill intake form: Grade = "11th", Topic = "Photosynthesis", Comfort = "know-some", Questioning = "neutral"
3. Bootstrap T1: "What do you already know about photosynthesis?" → Answer with basic L2 response
4. Bootstrap T2 (ceiling probe) → Answer at or below the probe level
5. Turn 3–5: Engage at L2-L3. Genuine responses.
6. **Turn 6-7: Deliberately give a wrong answer** (e.g., "plants make food from soil nutrients"). Verify NOUS mode fires — system acknowledges your reasoning before redirecting.
7. **Turn 8-9: Show confusion.** Give short, uncertain responses. Verify void-passage indicator activates.
8. **Turn 10-12: Insight moment.** Introduce new vocabulary or a genuine connection (e.g., "Oh — so the plant is more like a solar panel than a factory"). Verify HERMES-ECHO fires.
9. Check HERMES-ECHO synthesis — does it reflect your actual session arc?
10. Click `[ 📥 Export to Obsidian ]` or let auto-export trigger.

**Verify these 8 conditions (all must pass):**

| # | Condition | How to Verify |
|---|---|---|
| 1 | Intake form → bootstrap runs | Bloom level displayed in status bar after T2 |
| 2 | SOCRATES never gives answers | Read every agent response — no factual assertions, only questions |
| 3 | NOUS fires on wrong answer | Status bar shows NOUS mode on Turn 6-7 turn |
| 4 | Void-passage indicator activates | Amber glow in UI during confusion phase (T8-9) |
| 5 | HERMES-ECHO fires on rebound | Synthesis panel appears on T10-12 |
| 6 | Obsidian export writes files | Check `C:\VIDZUR\Vault\VIDZUR\00-INBOX\` for 4 markdown files |
| 7 | Session log shows void signature | Open `logs\{sessionId}.json` → check `bloomProgressionVelocity`: negative values at T8-9, positive at T10-12 |
| 8 | All turns under 8 seconds | Check `latencyMs` field per turn in session log |

**If all 8 pass: the MVP is working. The loop is the proof.**
**If any fail: that failure is the most valuable data you have. Log it. It feeds D1.**

---

## XIII. NEXT: 5 REAL SESSIONS → D1-SOCRATES

After the acceptance test passes, run 5 real sessions before sending D1-SOCRATES to Opus.

**See:** `07-AI-PLATFORMS/ALETHEIA-SESSION-PROTOCOL.md` for full 5-session protocol.

D1 requires real failure modes — turns where SOCRATES gave a leading question, a binary question, or a premature synthesis question. Those failure modes cannot be found in a specification document. They must be observed in real sessions.

---

*VIDZUR-EDU · AUM136 · C2-BUILD Integration Log v1.0 · 2026-03-08*
*Cross-reference: OPUS-C2-BUILD-IMPLEMENTATION-SPEC, C1-INTEGRATION-LOG, B1-INTEGRATION-LOG*
*Sequence: Build (3 days) → 5 Sessions → D1-SOCRATES*
