# OPUS C2-BUILD — Complete Implementation Specification

### VIDZUR-EDU ALETHEIA MVP | Vertical Slice Build Plan
### Operator: AUM136 | Platform: Claude Opus | Date: 2026-03-08
### Hardware: ATHELSTAN (Windows 11, RTX 4090, 96GB RAM) | Ollama phi3:mini ✅

---

## Preamble

This document is the complete, executable implementation specification for the ALETHEIA MVP. Every prompt template is complete. Every data structure is typed. Every file that needs to exist is listed. A developer (AUM136) picks this up and builds a working Socratic session in 2–3 days on ATHELSTAN.

**What the MVP proves:** "One student. One session. One concept. The toroidal arc works."

**Scope:** phi3:mini via Ollama. Single user. In-memory state. No DELPHI, no educator dashboard, no YGGDRASIL, no TERRA, no concurrent sessions.

---

## §1 — File Structure

```
C:\VIDZUR\aletheia-mvp\
│
├── package.json                  # Node project config (TypeScript)
├── tsconfig.json                 # TypeScript compiler config
├── .env                          # Ollama endpoint, vault path, model name
│
├── src\
│   ├── index.ts                  # Entry point — starts web server
│   ├── server.ts                 # Express server — serves UI + API routes
│   │
│   ├── ollama\
│   │   └── client.ts             # Ollama API client — connection, retry, error handling
│   │
│   ├── pipeline\
│   │   ├── pre-routing.ts        # Collapsed single-call pre-routing (V-C1-1)
│   │   └── agent-dispatch.ts     # Routes to correct prompt mode based on pre-routing result
│   │
│   ├── agents\
│   │   ├── terra-aletheia.ts     # Merged Router + SOCRATES + simplified NOUS — system prompt + call logic
│   │   └── hermes-echo.ts        # Synthesis agent — system prompt + call logic
│   │
│   ├── state\
│   │   ├── machine.ts            # State machine — enum, transitions, error handling, RECOVERY
│   │   ├── session.ts            # SessionBehavior struct + in-memory session store
│   │   └── bootstrap.ts          # 3-turn calibration sequence
│   │
│   ├── detection\
│   │   └── void-passage.ts       # Production void-passage detector (bloom velocity + reorganization heuristic)
│   │
│   ├── export\
│   │   └── obsidian.ts           # Obsidian vault export — session notes, concept nodes, question log, synthesis
│   │
│   ├── safety\
│   │   └── safeguard.ts          # Rule-based safety check — keyword match, distress patterns
│   │
│   └── types\
│       └── index.ts              # All TypeScript interfaces and enums
│
├── prompts\
│   ├── collapsed-prerouting.txt  # Prompt template — the collapsed pre-routing call (§2.2)
│   ├── terra-aletheia.txt        # Prompt template — TERRA-ALETHEIA system prompt (§2.3)
│   └── hermes-echo.txt           # Prompt template — HERMES-ECHO system prompt (§2.3)
│
├── public\
│   └── index.html                # Single-file web UI — chat interface + Bloom indicator + export button
│
├── logs\                         # Session logs written here (JSON, one per session)
│
└── test\
    └── smoke.ts                  # Smoke test — sends 3 turns, checks state transitions
```

**Obsidian output path:** `C:\VIDZUR\Vault\VIDZUR\00-INBOX\` (vault spec compliant — files land in inbox, user curates into vault folders).

**Configuration (.env):**
```
OLLAMA_ENDPOINT=http://localhost:11434
OLLAMA_MODEL=phi3:mini
VAULT_PATH=C:\VIDZUR\Vault\VIDZUR
LOG_PATH=C:\VIDZUR\aletheia-mvp\logs
PORT=3000
```

---

## §2 — Ollama API Integration

### §2.1 — Base Client (`src/ollama/client.ts`)

```typescript
// src/ollama/client.ts

import { OllamaRequest, OllamaResponse } from '../types';

const OLLAMA_ENDPOINT = process.env.OLLAMA_ENDPOINT || 'http://localhost:11434';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'phi3:mini';
const MAX_RETRIES = 2;
const RETRY_BACKOFF_MS = [1000, 3000]; // 1s, then 3s
const TIMEOUT_MS = 15000; // 15s hard timeout (allows headroom over 8s ceiling)

export interface OllamaGenerateParams {
  system: string;
  prompt: string;
  temperature?: number;    // default 0.7
  maxTokens?: number;      // default 512
  format?: 'json' | undefined;
}

export interface OllamaResult {
  success: boolean;
  text: string;
  tokensGenerated: number;
  latencyMs: number;
  error?: string;
}

export async function ollamaGenerate(params: OllamaGenerateParams): Promise<OllamaResult> {
  const startTime = Date.now();

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

      const response = await fetch(`${OLLAMA_ENDPOINT}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: OLLAMA_MODEL,
          system: params.system,
          prompt: params.prompt,
          stream: false,
          options: {
            temperature: params.temperature ?? 0.7,
            num_predict: params.maxTokens ?? 512,
          },
          ...(params.format === 'json' ? { format: 'json' } : {}),
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Ollama HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json() as OllamaResponse;

      return {
        success: true,
        text: data.response.trim(),
        tokensGenerated: data.eval_count || 0,
        latencyMs: Date.now() - startTime,
      };
    } catch (err: any) {
      const isLastAttempt = attempt === MAX_RETRIES;

      if (err.name === 'AbortError') {
        if (isLastAttempt) {
          return {
            success: false,
            text: '',
            tokensGenerated: 0,
            latencyMs: Date.now() - startTime,
            error: `Inference timeout after ${TIMEOUT_MS}ms (${MAX_RETRIES + 1} attempts)`,
          };
        }
      }

      if (isLastAttempt) {
        return {
          success: false,
          text: '',
          tokensGenerated: 0,
          latencyMs: Date.now() - startTime,
          error: err.message || 'Unknown Ollama error',
        };
      }

      // Backoff before retry
      await new Promise(resolve => setTimeout(resolve, RETRY_BACKOFF_MS[attempt]));
    }
  }

  // Unreachable, but TypeScript needs it
  return { success: false, text: '', tokensGenerated: 0, latencyMs: Date.now() - startTime, error: 'Exhausted retries' };
}

// Health check — call on startup
export async function checkOllamaHealth(): Promise<{ running: boolean; modelLoaded: boolean }> {
  try {
    const res = await fetch(`${OLLAMA_ENDPOINT}/api/tags`);
    if (!res.ok) return { running: false, modelLoaded: false };
    const data = await res.json();
    const modelLoaded = data.models?.some((m: any) => m.name.includes('phi3'));
    return { running: true, modelLoaded: !!modelLoaded };
  } catch {
    return { running: false, modelLoaded: false };
  }
}
```

**Error handling summary:**
- Ollama not running → health check fails on startup → log error, exit with message: "Start Ollama and load phi3:mini before running ALETHEIA."
- Model not loaded → health check detects → log error, attempt `ollama pull phi3:mini` or exit with instructions.
- Inference timeout → 2 retries with 1s/3s backoff → if all fail, return error result → state machine enters RECOVERY.
- Malformed response → caught in JSON parse → treated same as timeout.

---

### §2.2 — Collapsed Pre-Routing Call (V-C1-1)

This is the highest-leverage implementation item. One inference call replaces P5 (Vocabulary Redirect) + P7 (Router) + Bloom classification. Saves ~3,300ms per turn.

**Complete prompt template (`prompts/collapsed-prerouting.txt`):**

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
- vocabulary_redirect_needed: true ONLY if student used profanity or crude language. If true, vocabulary_redirect_suggestion must contain 2-3 precise vocabulary alternatives.
- agent_route: one of "SOCRATES", "NOUS", "HERMES_ECHO", "DIRECT_INSTRUCTION"
  - SOCRATES: student is engaging with the concept (default route)
  - NOUS: student gave a wrong answer that needs steel-manning before correction
  - HERMES_ECHO: student shows signs of genuine insight or synthesis readiness
  - DIRECT_INSTRUCTION: student explicitly asks for a definition or factual answer at Bloom L1
- route_confidence: 0.0-1.0. Below 0.5 = ambiguous, default to SOCRATES.
- bloom_classification: classify student's response as Bloom level 1-6 (1=Remember, 2=Understand, 3=Apply, 4=Analyze, 5=Evaluate, 6=Create)
- distress_signal_detected: true if student shows anxiety, frustration, or emotional distress
- pragmatic_mismatch_suspected: true if student appears to be answering a different question than asked

JSON only. No explanation. No markdown.
```

**Parsing implementation (`src/pipeline/pre-routing.ts`):**

```typescript
// src/pipeline/pre-routing.ts

import { ollamaGenerate } from '../ollama/client';
import { PreRoutingResult, SessionBehavior, AgentRoute } from '../types';
import { checkSafeguard } from '../safety/safeguard';

// Load prompt template at startup
const PREROUTING_TEMPLATE = fs.readFileSync(
  path.join(__dirname, '../../prompts/collapsed-prerouting.txt'), 'utf-8'
);

export async function runPreRouting(
  studentInput: string,
  concept: string,
  bloomTarget: number,
  session: SessionBehavior
): Promise<PreRoutingResult> {

  // P1: Safety check FIRST — rule-based, no model inference, <5ms
  const safetyResult = checkSafeguard(studentInput, session);
  if (safetyResult.blocked) {
    return {
      action: 'BLOCK',
      agentRoute: 'SAFETY',
      safetyOverride: safetyResult.response,
      bloomClassification: session.currentBloomDepth,
      vocabularyRedirect: null,
      distressDetected: false,
      pragmaticMismatch: false,
      routeConfidence: 1.0,
    };
  }

  // P2-P7: Collapsed inference call
  const prompt = PREROUTING_TEMPLATE
    .replace('{student_input}', studentInput.replace(/"/g, '\\"'))
    .replace('{current_concept}', concept)
    .replace('{bloom_target}', String(bloomTarget))
    .replace('{turn_count}', String(session.turnCount))
    .replace('{last_bloom_level}', String(session.currentBloomDepth))
    .replace('{behavior_summary}', buildBehaviorSummary(session));

  const result = await ollamaGenerate({
    system: 'You are a classification system. Respond only with valid JSON.',
    prompt,
    temperature: 0.1, // Low temp for consistent classification
    maxTokens: 200,
    format: 'json',
  });

  if (!result.success) {
    // Fallback: default to SOCRATES, current Bloom level, no redirects
    return buildFallbackResult(session);
  }

  // Parse JSON — handle malformed output
  try {
    const parsed = JSON.parse(result.text);
    return validateAndBuild(parsed, session);
  } catch {
    // JSON parse failed — try to extract from response
    const jsonMatch = result.text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        const parsed = JSON.parse(jsonMatch[0]);
        return validateAndBuild(parsed, session);
      } catch {
        return buildFallbackResult(session);
      }
    }
    return buildFallbackResult(session);
  }
}

function validateAndBuild(parsed: any, session: SessionBehavior): PreRoutingResult {
  const validRoutes: AgentRoute[] = ['SOCRATES', 'NOUS', 'HERMES_ECHO', 'DIRECT_INSTRUCTION'];
  const route = validRoutes.includes(parsed.agent_route) ? parsed.agent_route : 'SOCRATES';
  const bloom = typeof parsed.bloom_classification === 'number'
    ? Math.max(1, Math.min(6, Math.round(parsed.bloom_classification)))
    : session.currentBloomDepth;

  return {
    action: 'ROUTE',
    agentRoute: route,
    safetyOverride: null,
    bloomClassification: bloom,
    vocabularyRedirect: parsed.vocabulary_redirect_needed
      ? { needed: true, suggestion: parsed.vocabulary_redirect_suggestion || '' }
      : null,
    distressDetected: !!parsed.distress_signal_detected,
    pragmaticMismatch: !!parsed.pragmatic_mismatch_suspected,
    routeConfidence: typeof parsed.route_confidence === 'number'
      ? Math.max(0, Math.min(1, parsed.route_confidence))
      : 0.5,
  };
}

function buildFallbackResult(session: SessionBehavior): PreRoutingResult {
  return {
    action: 'ROUTE',
    agentRoute: 'SOCRATES',
    safetyOverride: null,
    bloomClassification: session.currentBloomDepth,
    vocabularyRedirect: null,
    distressDetected: false,
    pragmaticMismatch: false,
    routeConfidence: 0.3, // Low confidence signals fallback was used
  };
}

function buildBehaviorSummary(session: SessionBehavior): string {
  const parts: string[] = [];
  if (session.frustrationIndex > 0.5) parts.push('student showing frustration');
  if (session.currentEngagementMode !== 'VOLUNTARY_ACTIVE') parts.push(`engagement: ${session.currentEngagementMode}`);
  if (session.waitStateViolations > 0) parts.push(`${session.waitStateViolations} impatient messages`);
  return parts.length > 0 ? parts.join('; ') : 'student engaged normally';
}
```

---

### §2.3 — Agent Prompt Templates

**TERRA-ALETHEIA System Prompt (`prompts/terra-aletheia.txt`):**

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
- Target the question at Bloom level {bloom_target}, not higher.
- If the student is below target, scaffold: ask a simpler question that builds toward the target.
- If the student is at or above target, push: ask a question one level higher.
- Never ask yes/no questions. Ask questions that require explanation.
- If the student is in void passage (confusion after prior confidence): do NOT rescue them. Ask a question that helps them sit with the confusion and find structure in it. This is the critical pedagogical moment.

IF mode = NOUS:
- The student gave an incorrect answer. Before correcting:
  1. Acknowledge the reasoning in their answer. Find what is RIGHT about their thinking.
  2. Then reframe: "What if we looked at it this way..." — redirect toward correct understanding.
  3. Do NOT give the answer. Ask a question that exposes the gap between their reasoning and the correct model.

IF mode = DIRECT_INSTRUCTION:
- The student explicitly asked for a definition or fact at Bloom L1.
- Provide a clear, concise answer (2-3 sentences maximum).
- Then immediately follow with a Bloom L2 question: "Now that you know that, what do you think..."
- Return to Socratic mode on the next turn.

VOCABULARY REDIRECT (if flagged):
- If the pre-routing flagged a vocabulary redirect, begin your response with:
  "I hear the intensity behind that. Here are some words that carry the same weight: [suggestions]."
- Then proceed with your Socratic question as normal.
- Frame this as empowerment, not correction. The student's emotion is valid; give them sharper tools to express it.

CONSTRAINTS:
- Maximum response length: 150 words. Shorter is better. Questions should be precise, not rambling.
- Never say "great question" or "good job." Respond to the CONTENT of what the student says.
- Never explain your pedagogical strategy to the student.
- If distress detected: soften tone, lower Bloom target by 1 level, and include: "Take your time with this."
- Address the student directly. Use "you" not "the student."

Respond now as ALETHEIA in {agent_mode} mode.
```

**HERMES-ECHO System Prompt (`prompts/hermes-echo.txt`):**

```
You are HERMES-ECHO, the synthesis agent. A student has reached a genuine insight during a Socratic learning session. Your job is to crystallize what was learned and bridge to the next concept.

SESSION DATA:
- Concept: {concept}
- Student started at Bloom level: {bloom_start}
- Student ended at Bloom level: {bloom_end}
- Key moment (void passage): {void_passage_description}
- Turn count: {turn_count}

YOUR TASK — produce exactly this structure:

1. REFLECTION (2-3 sentences): Name what the student discovered. Use their own words where possible. Do not praise — reflect.

2. BRIDGE (1-2 sentences): Connect this insight to a related concept that the student has not yet explored. Frame it as a question or a curiosity, not an assignment.

3. [OBSIDIAN-EXPORT] block: Generate the following vault-ready markdown for Obsidian export:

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
{The question or concept connection that opens the next session}

---CONCEPT-NODES---
{For each concept surfaced in the session, generate:}
---
concept: "{concept_name}"
first_encountered: {date}
bloom_level: {level}
related: ["[[related_concept_1]]", "[[related_concept_2]]"]
tags: [concept, {domain}]
---
{One-sentence definition of this concept as the student now understands it.}

---QUESTION-LOG---
{List every Socratic question asked during the session, numbered:}
1. {question_1} [Bloom L{n}]
2. {question_2} [Bloom L{n}]
...

[/OBSIDIAN-EXPORT]

CONSTRAINTS:
- Maximum 300 words for REFLECTION + BRIDGE.
- The OBSIDIAN-EXPORT block must be valid markdown with proper YAML frontmatter.
- Wikilinks use [[double brackets]].
- concept_tag = concept name, lowercase, hyphens for spaces.
- Do NOT invent concepts the student did not actually engage with.
- Do NOT praise. Reflect. There is a difference.
```

---

## §3 — State Machine Implementation

### §3.1 — States and Transitions (`src/types/index.ts` partial + `src/state/machine.ts`)

```typescript
// src/types/index.ts (state machine types)

export enum SessionStateEnum {
  INTAKE = 'INTAKE',
  ROUTING = 'ROUTING',
  AGENT_ACTIVE = 'AGENT_ACTIVE',
  WAIT_STATE = 'WAIT_STATE',
  SYNTHESIS = 'SYNTHESIS',
  BRIDGE = 'BRIDGE',
  RECOVERY = 'RECOVERY',
  TERMINATED = 'TERMINATED',
}

// Valid transitions — if a transition is not in this table, it throws StateMachineError
export const VALID_TRANSITIONS: Record<SessionStateEnum, SessionStateEnum[]> = {
  [SessionStateEnum.INTAKE]:        [SessionStateEnum.ROUTING, SessionStateEnum.TERMINATED],
  [SessionStateEnum.ROUTING]:       [SessionStateEnum.AGENT_ACTIVE, SessionStateEnum.RECOVERY],
  [SessionStateEnum.AGENT_ACTIVE]:  [SessionStateEnum.WAIT_STATE, SessionStateEnum.RECOVERY],
  [SessionStateEnum.WAIT_STATE]:    [SessionStateEnum.ROUTING, SessionStateEnum.SYNTHESIS, SessionStateEnum.TERMINATED],
  [SessionStateEnum.SYNTHESIS]:     [SessionStateEnum.BRIDGE, SessionStateEnum.RECOVERY],
  [SessionStateEnum.BRIDGE]:        [SessionStateEnum.INTAKE, SessionStateEnum.TERMINATED],
  [SessionStateEnum.RECOVERY]:      [SessionStateEnum.INTAKE, SessionStateEnum.TERMINATED],
  [SessionStateEnum.TERMINATED]:    [],
};

export class StateMachineError extends Error {
  constructor(
    public fromState: SessionStateEnum,
    public toState: SessionStateEnum,
    public context: string,
  ) {
    super(`Invalid transition: ${fromState} → ${toState} (${context})`);
  }
}
```

```typescript
// src/state/machine.ts

import {
  SessionStateEnum, VALID_TRANSITIONS, StateMachineError,
  SessionCheckpoint, SessionBehavior
} from '../types';

export class StateMachine {
  private state: SessionStateEnum = SessionStateEnum.INTAKE;
  private checkpoints: SessionCheckpoint[] = [];

  get currentState(): SessionStateEnum {
    return this.state;
  }

  transition(to: SessionStateEnum, session: SessionBehavior): void {
    const valid = VALID_TRANSITIONS[this.state];
    if (!valid.includes(to)) {
      // Log the error, then attempt RECOVERY
      const error = new StateMachineError(this.state, to, `Turn ${session.turnCount}`);
      console.error('[STATE-MACHINE]', error.message);
      this.enterRecovery(session, error);
      return;
    }

    // Save checkpoint before every transition
    this.saveCheckpoint(session);

    const from = this.state;
    this.state = to;
    console.log(`[STATE] ${from} → ${to} (turn ${session.turnCount})`);
  }

  private enterRecovery(session: SessionBehavior, error: StateMachineError): void {
    console.log('[STATE] Entering RECOVERY');
    this.state = SessionStateEnum.RECOVERY;

    // Attempt reconstruction from last checkpoint
    const lastCheckpoint = this.checkpoints[this.checkpoints.length - 1];

    if (lastCheckpoint && this.isReconstructable(lastCheckpoint)) {
      // Reconstruct: restore to last known-good state, then transition to INTAKE
      console.log(`[RECOVERY] Reconstructing from checkpoint at turn ${lastCheckpoint.turnCount}`);
      this.state = SessionStateEnum.INTAKE;
    } else {
      // Cannot reconstruct: reset to INTAKE
      console.log('[RECOVERY] Cannot reconstruct. Resetting to INTAKE.');
      this.state = SessionStateEnum.INTAKE;
    }
  }

  private isReconstructable(checkpoint: SessionCheckpoint): boolean {
    return (
      checkpoint.sessionId !== '' &&
      checkpoint.currentConcept !== '' &&
      checkpoint.state !== SessionStateEnum.RECOVERY // Don't reconstruct from a recovery checkpoint
    );
  }

  private saveCheckpoint(session: SessionBehavior): void {
    const checkpoint: SessionCheckpoint = {
      sessionId: session.sessionId,
      timestamp: new Date().toISOString(),
      state: this.state,
      currentConcept: session.currentConcept,
      currentBloomTarget: session.currentBloomTarget,
      turnCount: session.turnCount,
      lastStudentInput: session.lastStudentInput,
      lastAgentOutput: session.lastAgentOutput,
      voidPassageActive: session.voidPassageState.active,
    };
    this.checkpoints.push(checkpoint);

    // Keep only last 20 checkpoints in memory
    if (this.checkpoints.length > 20) {
      this.checkpoints = this.checkpoints.slice(-20);
    }
  }

  getRecoveryMessage(session: SessionBehavior): string {
    const concept = session.currentConcept || 'what we were exploring';
    return `Let me pick up where we were — you were working on ${concept}. Where would you like to continue?`;
  }
}
```

### §3.2 — SessionCheckpoint Interface

```typescript
// In src/types/index.ts

export interface SessionCheckpoint {
  sessionId: string;
  timestamp: string;           // ISO8601
  state: SessionStateEnum;
  currentConcept: string;
  currentBloomTarget: number;
  turnCount: number;
  lastStudentInput: string;
  lastAgentOutput: string;
  voidPassageActive: boolean;
}
```

### §3.3 — RECOVERY State

Covered in the `StateMachine.enterRecovery()` method above. Behavior:
1. Log corrupted state with full context.
2. Attempt reconstruction from last checkpoint.
3. If reconstruction succeeds → resume from INTAKE with context preserved.
4. If fails → reset to INTAKE, blank session.
5. Student sees: "Let me pick up where we were — you were working on [concept]. Where would you like to continue?"
6. Student NEVER sees a system error.

### §3.4 — WAIT_STATE Implementation

```typescript
// In src/state/session.ts (WAIT_STATE timing logic)

export interface WaitStateConfig {
  // Phase 1: System processing — not exposed to this timer
  // Phase 2: Pedagogical silence — starts when response is delivered to student
  nudgeAfterMs: number;       // 60000 (60s)
  pauseAfterMs: number;       // 300000 (5min)
  abandonAfterMs: number;     // 2100000 (35min)
}

export const DEFAULT_WAIT_CONFIG: WaitStateConfig = {
  nudgeAfterMs: 60_000,
  pauseAfterMs: 300_000,
  abandonAfterMs: 2_100_000,
};

export class WaitStateTimer {
  private responseDeliveredAt: number | null = null;
  private nudgeSent = false;
  private pauseSent = false;

  startPhase2(): void {
    this.responseDeliveredAt = Date.now();
    this.nudgeSent = false;
    this.pauseSent = false;
  }

  reset(): void {
    this.responseDeliveredAt = null;
    this.nudgeSent = false;
    this.pauseSent = false;
  }

  // Call this on a polling interval (e.g., every 5s from the web UI via SSE)
  check(config: WaitStateConfig): WaitStateAction {
    if (!this.responseDeliveredAt) return 'NONE';

    const elapsed = Date.now() - this.responseDeliveredAt;

    if (elapsed >= config.abandonAfterMs) {
      return 'ABANDON'; // Auto-save + clean termination
    }
    if (elapsed >= config.pauseAfterMs && !this.pauseSent) {
      this.pauseSent = true;
      return 'PAUSE'; // "No rush. I'll be here when you're ready."
    }
    if (elapsed >= config.nudgeAfterMs && !this.nudgeSent) {
      this.nudgeSent = true;
      return 'NUDGE'; // "Take your time — would a hint help?"
    }
    return 'NONE';
  }

  // Flag ultra-fast responses (<3s on Bloom L4+)
  checkUltraFast(bloomLevel: number): boolean {
    if (!this.responseDeliveredAt) return false;
    const elapsed = Date.now() - this.responseDeliveredAt;
    return elapsed < 3000 && bloomLevel >= 4;
  }
}

export type WaitStateAction = 'NONE' | 'NUDGE' | 'PAUSE' | 'ABANDON';
```

**Web UI implementation:** The server sends the response to the client. The client starts a Phase 2 timer via JavaScript `setInterval`. At 60s, the client sends a nudge event to the server API, which generates the nudge message. At 5min, the client displays the pause message locally (no inference needed). At 35min, the client sends an abandon event → server triggers TERMINATED state + Obsidian export of whatever was accumulated.

---

## §4 — SessionBehavior and Bootstrap

### §4.1 — SessionBehavior (MVP Scope)

```typescript
// src/types/index.ts (SessionBehavior)

export type EngagementMode = 'VOLUNTARY_ACTIVE' | 'VOLUNTARY_PASSIVE' | 'COERCED_COMPLIANT' | 'COERCED_RESISTANT';
export type AgentRoute = 'SOCRATES' | 'NOUS' | 'HERMES_ECHO' | 'DIRECT_INSTRUCTION' | 'SAFETY';

export interface VoidPassageState {
  active: boolean;
  enteredAtTurn: number | null;
  priorBloomLevel: number;         // Bloom level before descent began
  reorganizationDetected: boolean;
  turnsInVoid: number;
}

export interface Turn {
  turnNumber: number;
  timestamp: string;
  role: 'student' | 'agent' | 'system';
  content: string;
  bloomLevel: number | null;       // Classified for student turns, null for agent/system
  agentMode: AgentRoute | null;
  retentionFlag: 'CRITICAL' | 'HIGH' | 'STANDARD';
}

export interface SessionBehavior {
  sessionId: string;
  currentConcept: string;
  currentBloomTarget: number;
  currentBloomDepth: number;
  turnCount: number;
  turns: Turn[];
  lastStudentInput: string;
  lastAgentOutput: string;

  // Engagement
  currentEngagementMode: EngagementMode;
  frustrationIndex: number;        // 0.0-1.0, rolling over last 5 turns
  waitStateViolations: number;
  ultraFastResponseCount: number;

  // Void passage
  voidPassageState: VoidPassageState;

  // Bootstrap
  bootstrapComplete: boolean;
  bloomCeiling: number;            // Inferred from bootstrap Turn 2

  // Intake data
  intake: {
    ageOrGrade: string;
    topicInterest: string;
    selfRatedComfort: 'new-to-me' | 'know-some' | 'know-it-well';
    questioningPreference: 'love-it' | 'neutral' | 'hate-it';
  } | null;
}

export function createSession(sessionId: string): SessionBehavior {
  return {
    sessionId,
    currentConcept: '',
    currentBloomTarget: 2,         // Safe default, overridden by bootstrap
    currentBloomDepth: 1,
    turnCount: 0,
    turns: [],
    lastStudentInput: '',
    lastAgentOutput: '',
    currentEngagementMode: 'VOLUNTARY_ACTIVE',
    frustrationIndex: 0,
    waitStateViolations: 0,
    ultraFastResponseCount: 0,
    voidPassageState: {
      active: false,
      enteredAtTurn: null,
      priorBloomLevel: 1,
      reorganizationDetected: false,
      turnsInVoid: 0,
    },
    bootstrapComplete: false,
    bloomCeiling: 3,
    intake: null,
  };
}
```

### §4.2 — Bootstrap Sequence (`src/state/bootstrap.ts`)

```typescript
// src/state/bootstrap.ts

import { ollamaGenerate } from '../ollama/client';
import { SessionBehavior, Turn } from '../types';

// Turn 1 — Diagnostic Probe at Bloom L2 (disguised as casual conversation)
export function generateBootstrapTurn1(concept: string): string {
  return `What do you already know about ${concept}? Tell me whatever comes to mind — there are no wrong answers here.`;
}

// Parse Turn 1 response: infer vocabulary level, Bloom depth, engagement signal
export async function parseBootstrapTurn1(
  studentResponse: string,
  concept: string,
  session: SessionBehavior
): Promise<{ inferredBloom: number; vocabularyGaps: boolean; elaboration: 'low' | 'medium' | 'high' }> {
  const result = await ollamaGenerate({
    system: 'You are a learning assessment system. Respond only with valid JSON.',
    prompt: `A student was asked "What do you already know about ${concept}?" and responded:
"${studentResponse.replace(/"/g, '\\"')}"

Classify their response:
{
  "inferred_bloom_level": 1-6,
  "vocabulary_gaps_detected": true/false,
  "elaboration_level": "low"/"medium"/"high",
  "key_concepts_mentioned": ["concept1", "concept2"]
}

- inferred_bloom_level: What Bloom level does this response demonstrate?
  1=only recalls terms, 2=shows basic understanding, 3=applies concepts,
  4=analyzes relationships, 5=evaluates/compares, 6=creates new connections
- vocabulary_gaps_detected: Does the student struggle with domain vocabulary?
- elaboration_level: low=1-2 sentences, medium=3-5 sentences, high=detailed explanation

JSON only.`,
    temperature: 0.1,
    maxTokens: 150,
    format: 'json',
  });

  if (!result.success) {
    return { inferredBloom: 2, vocabularyGaps: false, elaboration: 'medium' };
  }

  try {
    const parsed = JSON.parse(result.text);
    return {
      inferredBloom: Math.max(1, Math.min(6, parsed.inferred_bloom_level || 2)),
      vocabularyGaps: !!parsed.vocabulary_gaps_detected,
      elaboration: ['low', 'medium', 'high'].includes(parsed.elaboration_level)
        ? parsed.elaboration_level : 'medium',
    };
  } catch {
    return { inferredBloom: 2, vocabularyGaps: false, elaboration: 'medium' };
  }
}

// Turn 2 — Bloom Boundary Probe (one level above inferred)
export function generateBootstrapTurn2(concept: string, inferredBloom: number): string {
  const probes: Record<number, string> = {
    1: `Can you explain in your own words what ${concept} means? Not a definition — what does it mean to you?`,
    2: `If you had to explain ${concept} to a friend using an example from everyday life, what example would you use?`,
    3: `What would change about ${concept} if one of its key conditions were different? Pick any condition and think through what would happen.`,
    4: `What do you think is the most important thing about ${concept} that most people get wrong or overlook?`,
    5: `If you could redesign how ${concept} works — not how it's taught, but how it actually functions — what would you change and why?`,
    6: `Can you connect ${concept} to something in a completely different field? What patterns do they share?`,
  };

  // Probe at ceiling+1, capped at 6
  const probeLevel = Math.min(6, inferredBloom + 1);
  return probes[probeLevel] || probes[2];
}

// Parse Turn 2 response: set bloomCeiling
export async function parseBootstrapTurn2(
  studentResponse: string,
  probeBloomLevel: number,
  concept: string,
): Promise<{ ceilingReached: boolean; demonstratedBloom: number }> {
  const result = await ollamaGenerate({
    system: 'You are a learning assessment system. Respond only with valid JSON.',
    prompt: `A student was asked a Bloom Level ${probeBloomLevel} question about ${concept} and responded:
"${studentResponse.replace(/"/g, '\\"')}"

Did the student demonstrate understanding at Bloom Level ${probeBloomLevel}?
{
  "demonstrated_at_probe_level": true/false,
  "actual_bloom_demonstrated": 1-6
}

JSON only.`,
    temperature: 0.1,
    maxTokens: 80,
    format: 'json',
  });

  if (!result.success) {
    return { ceilingReached: false, demonstratedBloom: Math.max(1, probeBloomLevel - 1) };
  }

  try {
    const parsed = JSON.parse(result.text);
    return {
      ceilingReached: !parsed.demonstrated_at_probe_level,
      demonstratedBloom: Math.max(1, Math.min(6, parsed.actual_bloom_demonstrated || probeBloomLevel - 1)),
    };
  } catch {
    return { ceilingReached: false, demonstratedBloom: Math.max(1, probeBloomLevel - 1) };
  }
}

// Apply bootstrap results to session
export function applyBootstrapResults(
  session: SessionBehavior,
  turn1Result: { inferredBloom: number; vocabularyGaps: boolean; elaboration: 'low' | 'medium' | 'high' },
  turn2Result: { ceilingReached: boolean; demonstratedBloom: number }
): void {
  session.bloomCeiling = turn2Result.ceilingReached
    ? turn2Result.demonstratedBloom
    : turn2Result.demonstratedBloom + 1; // Ceiling not found yet — leave room

  session.currentBloomDepth = turn2Result.demonstratedBloom;
  session.currentBloomTarget = Math.min(session.bloomCeiling, turn2Result.demonstratedBloom + 1);

  // If vocabulary gaps, start with some direct instruction
  if (turn1Result.vocabularyGaps) {
    session.currentBloomTarget = Math.max(1, session.currentBloomTarget - 1);
  }

  // Engagement inference from elaboration
  if (turn1Result.elaboration === 'low') {
    session.currentEngagementMode = 'VOLUNTARY_PASSIVE'; // Might be coerced — watch turns 3-5
  }

  session.bootstrapComplete = true;
}
```

### §4.3 — Intake Form

**Interface choice: Minimal web UI.** Justification: a web form handles the intake fields cleanly, the chat interface handles WAIT_STATE Phase 2 timing naturally (the browser manages the timer), and Obsidian export can be triggered via a button. CLI would require reimplementing timing logic.

The intake form is the first thing the student sees at `http://localhost:3000`:

```html
<!-- In public/index.html — intake section -->
<div id="intake-form">
  <h2>Welcome to ALETHEIA</h2>
  <p>Before we begin, tell me a little about yourself.</p>

  <label>What's your age or grade level?</label>
  <input type="text" id="intake-age" placeholder="e.g., 14, or 9th grade" />

  <label>What topic are you curious about?</label>
  <input type="text" id="intake-topic" placeholder="e.g., photosynthesis, fractions, gravity" />

  <label>How comfortable are you with this topic?</label>
  <select id="intake-comfort">
    <option value="new-to-me">New to me</option>
    <option value="know-some" selected>I know some</option>
    <option value="know-it-well">I know it well</option>
  </select>

  <label>How do you feel about being asked questions instead of being told answers?</label>
  <select id="intake-questioning">
    <option value="love-it">Love it</option>
    <option value="neutral" selected>Neutral</option>
    <option value="hate-it">Not my thing</option>
  </select>

  <button onclick="submitIntake()">Let's Begin</button>
</div>
```

On submit, the client sends the 4 fields to `POST /api/session/start`, which creates the `SessionBehavior`, stores intake data, and immediately generates Bootstrap Turn 1.

---

## §5 — Void-Passage Detection (Production Version)

### §5.1 — bloom_progression_velocity (`src/detection/void-passage.ts`)

```typescript
// src/detection/void-passage.ts

import { SessionBehavior, Turn } from '../types';

/**
 * Compute bloom_progression_velocity: 3-turn delta of classified Bloom levels.
 * Positive = progression. Negative = regression. Zero = plateau.
 * Void-passage signature: velocity goes negative then rebounds positive.
 */
export function computeBloomVelocity(session: SessionBehavior): number {
  const studentTurns = session.turns.filter(t => t.role === 'student' && t.bloomLevel !== null);
  if (studentTurns.length < 4) return 0; // Need at least 4 turns for 3-turn delta

  const current = studentTurns[studentTurns.length - 1].bloomLevel!;
  const threeBack = studentTurns[studentTurns.length - 4].bloomLevel!;

  return current - threeBack;
}

/**
 * Detect void-passage entry: velocity goes negative after period of stability or growth.
 * Detect void-passage exit: velocity rebounds positive after negative period.
 */
export function updateVoidPassageState(session: SessionBehavior): void {
  const velocity = computeBloomVelocity(session);
  const state = session.voidPassageState;

  if (!state.active) {
    // Check for entry: velocity goes negative AND prior confidence was established
    // "Prior confidence" = at least 3 turns at or above Bloom L2
    const studentTurns = session.turns.filter(t => t.role === 'student' && t.bloomLevel !== null);
    const recentBlooms = studentTurns.slice(-6, -1).map(t => t.bloomLevel!);
    const hadPriorConfidence = recentBlooms.length >= 3 && recentBlooms.every(b => b >= 2);

    if (velocity < 0 && hadPriorConfidence) {
      state.active = true;
      state.enteredAtTurn = session.turnCount;
      state.priorBloomLevel = Math.max(...recentBlooms);
      state.turnsInVoid = 1;
      state.reorganizationDetected = false;
      console.log(`[VOID-PASSAGE] Entered at turn ${session.turnCount}. Prior Bloom: ${state.priorBloomLevel}`);
    }
  } else {
    // Already in void passage — check for exit (rebound)
    state.turnsInVoid++;

    if (velocity > 0) {
      // Positive velocity during void passage — check reorganization
      const reorgDetected = checkReorganizationFlag(session);
      if (reorgDetected) {
        state.reorganizationDetected = true;
        console.log(`[VOID-PASSAGE] Reorganization detected at turn ${session.turnCount}. Triggering HERMES-ECHO.`);
        // This flag is checked by the main pipeline to route to HERMES-ECHO
      }
    }

    // Exit void passage if student has been above prior level for 2+ turns
    const studentTurns = session.turns.filter(t => t.role === 'student' && t.bloomLevel !== null);
    const lastTwo = studentTurns.slice(-2).map(t => t.bloomLevel!);
    if (lastTwo.length === 2 && lastTwo.every(b => b >= state.priorBloomLevel)) {
      state.active = false;
      console.log(`[VOID-PASSAGE] Exited at turn ${session.turnCount}.`);
    }
  }
}

/**
 * Should HERMES-ECHO be triggered?
 * True if: void passage is active AND reorganization detected AND velocity rebounded positive.
 */
export function shouldTriggerSynthesis(session: SessionBehavior): boolean {
  return (
    session.voidPassageState.active &&
    session.voidPassageState.reorganizationDetected &&
    computeBloomVelocity(session) > 0
  );
}
```

### §5.2 — reorganization_flag (Production Heuristic)

```typescript
/**
 * Production reorganization heuristic (C1 §V-C1-12):
 * (response_length_delta > 20%) AND (novel_vocab_count > 2)
 *
 * Fast. No additional models. < 5ms.
 */
export function checkReorganizationFlag(session: SessionBehavior): boolean {
  const studentTurns = session.turns.filter(t => t.role === 'student');
  if (studentTurns.length < 3) return false;

  const current = studentTurns[studentTurns.length - 1];
  // Baseline: the turn flagged as CRITICAL closest to void passage entry,
  // or the turn just before void entry
  const baselineTurn = findPreVoidBaseline(session);
  if (!baselineTurn) return false;

  // Response length delta
  const baselineLength = baselineTurn.content.split(/\s+/).length;
  const currentLength = current.content.split(/\s+/).length;
  if (baselineLength === 0) return false;
  const lengthDelta = (currentLength - baselineLength) / baselineLength;

  // Novel vocabulary: words in current response NOT present in any prior student turn
  const priorWords = new Set<string>();
  for (const turn of studentTurns.slice(0, -1)) {
    for (const word of turn.content.toLowerCase().split(/\s+/)) {
      priorWords.add(word.replace(/[^a-z0-9]/g, ''));
    }
  }
  const currentWords = current.content.toLowerCase().split(/\s+/)
    .map(w => w.replace(/[^a-z0-9]/g, ''))
    .filter(w => w.length > 3); // Skip short words

  const novelWords = currentWords.filter(w => !priorWords.has(w));

  const result = (lengthDelta > 0.2) && (novelWords.length > 2);

  if (result) {
    console.log(`[REORG-FLAG] Detected. Length delta: ${(lengthDelta * 100).toFixed(0)}%. Novel words: ${novelWords.length} (${novelWords.slice(0, 5).join(', ')})`);
  }

  return result;
}

function findPreVoidBaseline(session: SessionBehavior): Turn | null {
  if (!session.voidPassageState.enteredAtTurn) return null;

  const studentTurns = session.turns.filter(t => t.role === 'student');
  // Find the last student turn before void passage entry
  for (let i = studentTurns.length - 1; i >= 0; i--) {
    if (studentTurns[i].turnNumber < session.voidPassageState.enteredAtTurn!) {
      return studentTurns[i];
    }
  }
  return studentTurns[0] || null;
}
```

### §5.3 — False Positive Handling

**Without the transfer probe, what happens when HERMES-ECHO synthesizes on a false positive?**

The student sees a synthesis of what they "learned" — but if it's a false positive, the synthesis will feel slightly off. It will name an insight the student doesn't actually have. The student's likely reaction:

- "Wait, is that what I said?" → This is actually a productive Socratic moment. The mismatch between synthesis and understanding creates a new question.
- Student nods along → Synthesis is logged as UNVALIDATED. No permanent harm. The concept mastery is not recorded as confirmed. Next session, the concept ladder starts where it should.

**Acceptable for MVP?** Yes. The false positive rate of the production heuristic is higher than the 3-model research instrument, but the consequence is a premature synthesis, not a wrong answer. Premature synthesis → student either self-corrects (productive) or the concept is revisited next session (no lasting damage). The MVP logs all syntheses as UNVALIDATED — there is no educator to confirm, and no transfer probe to verify. This is a known limitation.

---

## §6 — Obsidian Export (`src/export/obsidian.ts`)

### §6.1 — When Export Fires

Export fires on the SYNTHESIS → BRIDGE state transition. HERMES-ECHO has produced a synthesis. The synthesis response contains the `[OBSIDIAN-EXPORT]` block. The export function parses this block and writes files.

### §6.2 — What the MVP Exports

- Session note → `00-INBOX/sessions/YYYY-MM-DD-{concept}-{sessionId-short}.md`
- Concept nodes → `00-INBOX/concepts/{concept-name}.md` (one per concept surfaced)
- Question log → `00-INBOX/questions/YYYY-MM-DD-{concept}-questions.md`
- Synthesis note → `00-INBOX/synthesis/YYYY-MM-DD-{concept}-synthesis.md`

### §6.3 — Export Implementation

```typescript
// src/export/obsidian.ts

import * as fs from 'fs';
import * as path from 'path';
import { SessionBehavior, Turn } from '../types';

const VAULT_PATH = process.env.VAULT_PATH || 'C:\\VIDZUR\\Vault\\VIDZUR';
const INBOX = path.join(VAULT_PATH, '00-INBOX');

export function exportToObsidian(
  session: SessionBehavior,
  hermesOutput: string,
): { files: string[]; errors: string[] } {
  const files: string[] = [];
  const errors: string[] = [];
  const dateStr = new Date().toISOString().slice(0, 10);
  const conceptSlug = session.currentConcept.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  const shortId = session.sessionId.slice(0, 8);

  // Ensure directories exist
  for (const sub of ['sessions', 'concepts', 'questions', 'synthesis']) {
    const dir = path.join(INBOX, sub);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  }

  // Try to parse the [OBSIDIAN-EXPORT] block from HERMES-ECHO output
  const exportMatch = hermesOutput.match(/\[OBSIDIAN-EXPORT\]([\s\S]*?)\[\/OBSIDIAN-EXPORT\]/);

  if (exportMatch) {
    const exportContent = exportMatch[1];

    // Parse sections
    const sessionNote = extractSection(exportContent, '---SESSION-NOTE---', '---CONCEPT-NODES---');
    const conceptNodes = extractSection(exportContent, '---CONCEPT-NODES---', '---QUESTION-LOG---');
    const questionLog = extractSection(exportContent, '---QUESTION-LOG---', null);

    // Write session note
    if (sessionNote) {
      const sessionFile = path.join(INBOX, 'sessions', `${dateStr}-${conceptSlug}-${shortId}.md`);
      fs.writeFileSync(sessionFile, sessionNote.trim(), 'utf-8');
      files.push(sessionFile);
    }

    // Write concept nodes (split on --- frontmatter boundaries)
    if (conceptNodes) {
      const concepts = conceptNodes.split(/(?=^---$)/m).filter(c => c.trim());
      for (const concept of concepts) {
        const nameMatch = concept.match(/concept:\s*"([^"]+)"/);
        if (nameMatch) {
          const name = nameMatch[1].toLowerCase().replace(/\s+/g, '-');
          const conceptFile = path.join(INBOX, 'concepts', `${name}.md`);
          fs.writeFileSync(conceptFile, concept.trim(), 'utf-8');
          files.push(conceptFile);
        }
      }
    }

    // Write question log
    if (questionLog) {
      const qFile = path.join(INBOX, 'questions', `${dateStr}-${conceptSlug}-questions.md`);
      fs.writeFileSync(qFile, questionLog.trim(), 'utf-8');
      files.push(qFile);
    }
  } else {
    // HERMES-ECHO did not produce a valid export block — generate manually from session data
    errors.push('HERMES-ECHO output did not contain [OBSIDIAN-EXPORT] block. Generating from raw session data.');
    const fallbackFiles = generateFallbackExport(session, dateStr, conceptSlug, shortId);
    files.push(...fallbackFiles);
  }

  // Write synthesis note (the full HERMES-ECHO output minus the export block)
  const synthesisContent = hermesOutput.replace(/\[OBSIDIAN-EXPORT\][\s\S]*?\[\/OBSIDIAN-EXPORT\]/, '').trim();
  if (synthesisContent) {
    const synthFile = path.join(INBOX, 'synthesis', `${dateStr}-${conceptSlug}-synthesis.md`);
    const synthFrontmatter = `---
date: ${dateStr}
concept: "[[${session.currentConcept}]]"
session_id: ${session.sessionId}
bloom_end: ${session.currentBloomDepth}
void_passage: ${session.voidPassageState.reorganizationDetected}
tags: [synthesis, aletheia, ${conceptSlug}]
---

`;
    fs.writeFileSync(synthFile, synthFrontmatter + synthesisContent, 'utf-8');
    files.push(synthFile);
  }

  console.log(`[OBSIDIAN] Exported ${files.length} files to ${INBOX}`);
  if (errors.length > 0) console.warn('[OBSIDIAN] Warnings:', errors);

  return { files, errors };
}

function extractSection(content: string, startMarker: string, endMarker: string | null): string | null {
  const startIdx = content.indexOf(startMarker);
  if (startIdx === -1) return null;

  const contentStart = startIdx + startMarker.length;
  const endIdx = endMarker ? content.indexOf(endMarker, contentStart) : content.length;

  return content.slice(contentStart, endIdx === -1 ? undefined : endIdx);
}

function generateFallbackExport(
  session: SessionBehavior,
  dateStr: string,
  conceptSlug: string,
  shortId: string,
): string[] {
  const files: string[] = [];

  // Minimal session note from raw turns
  const sessionContent = `---
date: ${dateStr}
concept: "[[${session.currentConcept}]]"
bloom_start: ${session.turns.find(t => t.role === 'student')?.bloomLevel || 1}
bloom_end: ${session.currentBloomDepth}
turns: ${session.turnCount}
session_id: ${session.sessionId}
tags: [aletheia, session, ${conceptSlug}]
---

## Session: ${session.currentConcept}

${session.turns
  .filter(t => t.role !== 'system')
  .map(t => `**${t.role === 'student' ? 'Student' : 'ALETHEIA'}:** ${t.content}`)
  .join('\n\n')}
`;

  const sessionFile = path.join(INBOX, 'sessions', `${dateStr}-${conceptSlug}-${shortId}.md`);
  fs.writeFileSync(sessionFile, sessionContent, 'utf-8');
  files.push(sessionFile);

  // Minimal question log
  const questions = session.turns
    .filter(t => t.role === 'agent' && t.content.includes('?'))
    .map((t, i) => `${i + 1}. ${t.content.split('?')[0]}? [Bloom L${t.bloomLevel || '?'}]`)
    .join('\n');

  if (questions) {
    const qFile = path.join(INBOX, 'questions', `${dateStr}-${conceptSlug}-questions.md`);
    fs.writeFileSync(qFile, `# Questions — ${session.currentConcept}\n\n${questions}\n`, 'utf-8');
    files.push(qFile);
  }

  return files;
}
```

### §6.4 — Export Trigger in UI

The export fires automatically on SYNTHESIS → BRIDGE. Additionally, the web UI includes an "Export to Vault" button that is always visible and allows manual export at any point (writes current session state to vault, even if synthesis hasn't occurred). The automatic export is the primary path; the button is the escape hatch.

---

## §7 — Interface Specification

### §7.1 — Decision: Minimal Web (Single HTML File)

**CLI is wrong for this MVP.** Reasons:
1. WAIT_STATE Phase 2 requires timers — trivial in browser JS, awkward in terminal.
2. The Bloom level indicator and session state display communicate system health to the operator during testing.
3. The Obsidian export button needs to be clickable.
4. A single HTML file with `fetch` to local Ollama via the Express API is buildable in 2–3 hours.
5. No build step. No React. No bundler. Vanilla HTML + JS + CSS in one file.

### §7.2 — Complete Web UI (`public/index.html`)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ALETHEIA — Socratic Session</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Georgia', serif; background: #0d1117; color: #c9d1d9; height: 100vh; display: flex; flex-direction: column; }

    /* Status bar */
    #status-bar {
      display: flex; justify-content: space-between; align-items: center;
      padding: 8px 16px; background: #161b22; border-bottom: 1px solid #30363d;
      font-family: 'Consolas', monospace; font-size: 12px; color: #8b949e;
    }
    #bloom-indicator { color: #58a6ff; font-weight: bold; }
    #state-indicator { color: #7ee787; }
    #void-indicator { color: #f0883e; display: none; }
    #void-indicator.active { display: inline; }

    /* Chat area */
    #chat-container { flex: 1; overflow-y: auto; padding: 24px; max-width: 720px; margin: 0 auto; width: 100%; }
    .message { margin-bottom: 20px; line-height: 1.6; }
    .message.student { color: #c9d1d9; }
    .message.agent { color: #d2a8ff; }
    .message.system { color: #8b949e; font-style: italic; font-size: 14px; }
    .message .role { font-weight: bold; margin-bottom: 4px; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; }
    .message.student .role { color: #58a6ff; }
    .message.agent .role { color: #d2a8ff; }

    /* Typing indicator */
    #typing { display: none; color: #8b949e; padding: 0 24px; font-style: italic; }
    #typing.active { display: block; }

    /* Input area */
    #input-area {
      padding: 16px 24px; background: #161b22; border-top: 1px solid #30363d;
      display: flex; gap: 8px; max-width: 720px; margin: 0 auto; width: 100%;
    }
    #input-area textarea {
      flex: 1; background: #0d1117; border: 1px solid #30363d; border-radius: 6px;
      color: #c9d1d9; padding: 10px 12px; font-family: 'Georgia', serif; font-size: 15px;
      resize: none; height: 48px; outline: none;
    }
    #input-area textarea:focus { border-color: #58a6ff; }
    #input-area button {
      background: #238636; color: #fff; border: none; border-radius: 6px;
      padding: 10px 20px; cursor: pointer; font-weight: bold;
    }
    #input-area button:hover { background: #2ea043; }
    #input-area button:disabled { background: #21262d; color: #484f58; cursor: not-allowed; }

    /* Export button */
    #export-btn {
      position: fixed; bottom: 80px; right: 20px;
      background: #1f6feb; color: #fff; border: none; border-radius: 6px;
      padding: 8px 14px; cursor: pointer; font-size: 12px; opacity: 0.7;
    }
    #export-btn:hover { opacity: 1; }

    /* Intake form */
    #intake-form {
      max-width: 480px; margin: 60px auto; padding: 32px;
      background: #161b22; border-radius: 12px; border: 1px solid #30363d;
    }
    #intake-form h2 { color: #d2a8ff; margin-bottom: 8px; }
    #intake-form p { color: #8b949e; margin-bottom: 24px; }
    #intake-form label { display: block; color: #c9d1d9; margin-bottom: 4px; margin-top: 16px; font-size: 14px; }
    #intake-form input, #intake-form select {
      width: 100%; padding: 8px 12px; background: #0d1117; border: 1px solid #30363d;
      border-radius: 6px; color: #c9d1d9; font-size: 14px;
    }
    #intake-form button {
      margin-top: 24px; width: 100%; padding: 12px; background: #238636;
      color: #fff; border: none; border-radius: 6px; font-size: 16px; cursor: pointer;
    }

    /* Hide chat until session starts */
    #chat-view { display: none; flex-direction: column; height: 100vh; }
    #chat-view.active { display: flex; }
    #intake-form.hidden { display: none; }

    /* Wait state nudge */
    .nudge { color: #f0883e; font-style: italic; }
  </style>
</head>
<body>

  <!-- INTAKE FORM -->
  <div id="intake-form">
    <h2>ALETHEIA</h2>
    <p>A Socratic learning session. I ask questions. You discover answers.</p>

    <label>What's your age or grade level?</label>
    <input type="text" id="intake-age" placeholder="e.g., 14, or 9th grade" />

    <label>What topic are you curious about?</label>
    <input type="text" id="intake-topic" placeholder="e.g., photosynthesis, fractions, gravity" />

    <label>How comfortable are you with this topic?</label>
    <select id="intake-comfort">
      <option value="new-to-me">New to me</option>
      <option value="know-some" selected>I know some</option>
      <option value="know-it-well">I know it well</option>
    </select>

    <label>How do you feel about being asked questions instead of answers?</label>
    <select id="intake-questioning">
      <option value="love-it">Love it</option>
      <option value="neutral" selected>Neutral</option>
      <option value="hate-it">Not my thing</option>
    </select>

    <button onclick="submitIntake()">Let's Begin</button>
  </div>

  <!-- CHAT VIEW -->
  <div id="chat-view">
    <div id="status-bar">
      <span>ALETHEIA MVP | <span id="state-indicator">INTAKE</span></span>
      <span>Bloom: <span id="bloom-indicator">L1</span> | Target: <span id="bloom-target">L2</span></span>
      <span id="void-indicator">⟳ VOID PASSAGE</span>
    </div>
    <div id="chat-container"></div>
    <div id="typing">ALETHEIA is formulating a question...</div>
    <div id="input-area">
      <textarea id="student-input" placeholder="Type your response..." onkeydown="handleKey(event)"></textarea>
      <button id="send-btn" onclick="sendMessage()">Send</button>
    </div>
    <button id="export-btn" onclick="exportToVault()">Export to Vault</button>
  </div>

  <script>
    const API = 'http://localhost:3000/api';
    let sessionId = null;
    let waitTimer = null;
    let waitStart = null;
    const NUDGE_MS = 60000;
    const PAUSE_MS = 300000;

    async function submitIntake() {
      const intake = {
        ageOrGrade: document.getElementById('intake-age').value || 'unknown',
        topicInterest: document.getElementById('intake-topic').value || 'general knowledge',
        selfRatedComfort: document.getElementById('intake-comfort').value,
        questioningPreference: document.getElementById('intake-questioning').value,
      };

      document.getElementById('intake-form').classList.add('hidden');
      document.getElementById('chat-view').classList.add('active');
      setTyping(true);

      try {
        const res = await fetch(`${API}/session/start`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(intake),
        });
        const data = await res.json();
        sessionId = data.sessionId;
        addMessage('agent', data.message);
        updateStatus(data);
        setTyping(false);
        startWaitTimer();
      } catch (err) {
        addMessage('system', 'Failed to connect to ALETHEIA. Is Ollama running?');
        setTyping(false);
      }
    }

    async function sendMessage() {
      const input = document.getElementById('student-input');
      const text = input.value.trim();
      if (!text || !sessionId) return;

      input.value = '';
      clearWaitTimer();
      addMessage('student', text);
      setTyping(true);
      document.getElementById('send-btn').disabled = true;

      try {
        const res = await fetch(`${API}/session/${sessionId}/turn`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ input: text }),
        });
        const data = await res.json();
        addMessage('agent', data.message);
        updateStatus(data);

        if (data.synthesis) {
          addMessage('system', '✦ Synthesis reached. Session notes exported to vault.');
        }
        if (data.terminated) {
          addMessage('system', 'Session complete.');
          document.getElementById('send-btn').disabled = true;
          return;
        }
      } catch (err) {
        addMessage('system', 'Connection error. Trying to recover...');
      }

      setTyping(false);
      document.getElementById('send-btn').disabled = false;
      startWaitTimer();
    }

    function addMessage(role, text) {
      const container = document.getElementById('chat-container');
      const div = document.createElement('div');
      div.className = `message ${role}`;
      const roleLabel = role === 'student' ? 'You' : role === 'agent' ? 'Aletheia' : 'System';
      div.innerHTML = `<div class="role">${roleLabel}</div><div>${text}</div>`;
      container.appendChild(div);
      container.scrollTop = container.scrollHeight;
    }

    function updateStatus(data) {
      if (data.state) document.getElementById('state-indicator').textContent = data.state;
      if (data.bloomLevel) document.getElementById('bloom-indicator').textContent = `L${data.bloomLevel}`;
      if (data.bloomTarget) document.getElementById('bloom-target').textContent = `L${data.bloomTarget}`;
      const voidEl = document.getElementById('void-indicator');
      if (data.voidPassageActive) { voidEl.classList.add('active'); }
      else { voidEl.classList.remove('active'); }
    }

    function setTyping(active) {
      document.getElementById('typing').classList.toggle('active', active);
    }

    function handleKey(e) {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
    }

    // WAIT_STATE Phase 2 timers
    function startWaitTimer() {
      waitStart = Date.now();
      waitTimer = setInterval(() => {
        const elapsed = Date.now() - waitStart;
        if (elapsed >= PAUSE_MS) {
          addMessage('system', 'No rush. I\'ll be here when you\'re ready.');
          clearWaitTimer();
        } else if (elapsed >= NUDGE_MS) {
          addMessage('system', 'Take your time — would a hint help?');
          clearInterval(waitTimer);
          // Keep waitStart for pause check
          waitTimer = setInterval(() => {
            if (Date.now() - waitStart >= PAUSE_MS) {
              addMessage('system', 'No rush. I\'ll be here when you\'re ready.');
              clearWaitTimer();
            }
          }, 10000);
        }
      }, 5000);
    }

    function clearWaitTimer() {
      if (waitTimer) { clearInterval(waitTimer); waitTimer = null; }
      waitStart = null;
    }

    async function exportToVault() {
      if (!sessionId) return;
      try {
        const res = await fetch(`${API}/session/${sessionId}/export`, { method: 'POST' });
        const data = await res.json();
        addMessage('system', `Exported ${data.fileCount} files to vault.`);
      } catch {
        addMessage('system', 'Export failed.');
      }
    }
  </script>
</body>
</html>
```

### §7.3 — Session Output Log

Every session produces a JSON log file in `C:\VIDZUR\aletheia-mvp\logs\`:

```typescript
// Written on session end (TERMINATED or BRIDGE)
interface SessionLog {
  sessionId: string;
  startedAt: string;           // ISO8601
  endedAt: string;
  concept: string;
  intake: SessionBehavior['intake'];
  turnCount: number;
  bloomStart: number;
  bloomEnd: number;
  bloomCeiling: number;
  voidPassageDetected: boolean;
  voidPassageTurnsInVoid: number;
  synthesisTriggered: boolean;
  synthesisValidated: false;    // Always false in MVP — no educator, no probe
  terminationReason: 'SYNTHESIS_COMPLETE' | 'STUDENT_EXIT' | 'TIMEOUT' | 'ERROR';
  turns: Array<{
    turnNumber: number;
    timestamp: string;
    role: 'student' | 'agent' | 'system';
    content: string;
    bloomLevel: number | null;
    agentMode: string | null;
    preRoutingLatencyMs: number | null;
    agentLatencyMs: number | null;
  }>;
  bloomProgressionVelocity: number[];  // Per-turn velocity (null for first 3 turns)
  totalInferenceTimeMs: number;
  averageTurnLatencyMs: number;
}
```

File naming: `{sessionId}.json`. One file per session. Machine-readable for the future metrics pipeline.

---

## §8 — Day-by-Day Build Plan

### Day 1 — Foundation: Ollama Client + State Machine + Types

**Build:**
1. Initialize Node/TypeScript project (`npm init`, `tsconfig.json`, install `express`, `@types/express`).
2. Create `.env` with ATHELSTAN-specific paths.
3. Implement `src/types/index.ts` — all interfaces, enums, type definitions from this spec. Copy directly.
4. Implement `src/ollama/client.ts` — base client with health check, retry logic.
5. Implement `src/state/machine.ts` — state enum, transitions, RECOVERY.
6. Implement `src/state/session.ts` — SessionBehavior creation, WaitStateTimer.
7. Implement `src/safety/safeguard.ts` — keyword match list for safety (profanity list, crisis keywords).
8. Run ATHELSTAN benchmark script (from C1 spec §V-C1-15). Record actual tok/s.

**Test:**
- Ollama health check passes.
- State machine: verify all valid transitions succeed, all invalid transitions enter RECOVERY.
- Send a raw prompt to Ollama via the client, confirm response within 8s.

**"Done" looks like:** Types compile. Ollama client returns responses. State machine transitions correctly. Benchmark numbers recorded.

### Day 2 — Pipeline: Pre-Routing + Agents + Bootstrap + Detection

**Build:**
1. Copy prompt templates to `prompts/` directory.
2. Implement `src/pipeline/pre-routing.ts` — collapsed pre-routing call with JSON parsing + fallback.
3. Implement `src/agents/terra-aletheia.ts` — loads prompt template, fills variables, calls Ollama, returns response.
4. Implement `src/agents/hermes-echo.ts` — same pattern, synthesis prompt.
5. Implement `src/pipeline/agent-dispatch.ts` — reads pre-routing result, dispatches to correct agent.
6. Implement `src/state/bootstrap.ts` — 3-turn calibration sequence.
7. Implement `src/detection/void-passage.ts` — bloom velocity, reorganization flag, synthesis trigger.

**Test:**
- Pre-routing: send 5 different student inputs, verify JSON output is parseable every time.
- TERRA-ALETHEIA in SOCRATES mode: send a student response about photosynthesis, verify it returns a Socratic question (not an answer).
- Bootstrap: run the 3-turn sequence manually, verify Bloom ceiling inference.
- Void passage: create a synthetic session with a drop-then-rebound Bloom pattern, verify detection fires.

**"Done" looks like:** Full pipeline works end-to-end in isolation. Input → pre-routing → agent → response. Bootstrap calibrates correctly. Void passage detects the signature.

### Day 3 — Integration: Web UI + Server + Obsidian Export + Acceptance Test

**Build:**
1. Implement `src/server.ts` — Express routes:
   - `POST /api/session/start` — intake → create session → bootstrap Turn 1
   - `POST /api/session/:id/turn` — student input → full pipeline → response
   - `POST /api/session/:id/export` — manual export trigger
   - `GET /` — serves `public/index.html`
2. Implement `src/index.ts` — entry point, starts server, runs health check.
3. Copy `public/index.html` from this spec.
4. Implement `src/export/obsidian.ts` — Obsidian export, file writing.
5. Implement session log writing (JSON to `logs/`).
6. Wire everything together: server → bootstrap → pipeline → state machine → void passage → synthesis → export.

**Test — ACCEPTANCE TEST:**

The acceptance test is the first real Socratic session. AUM136 acts as the student.

1. Start the server. Open `http://localhost:3000`.
2. Fill intake form: age "adult", topic "photosynthesis", comfort "know-some", questioning "love-it".
3. System delivers Bootstrap Turn 1: "What do you already know about photosynthesis?"
4. Respond with a Bloom L2 answer (basic understanding). System calibrates.
5. Bootstrap Turn 2 probes ceiling. Respond at ceiling.
6. Turn 3: first real Socratic question. Engage.
7. Continue for 8–12 turns. Deliberately give a wrong answer at Turn 6–7 to test NOUS routing.
8. At Turn 8–10, show genuine confusion (drop Bloom level intentionally).
9. At Turn 10–12, demonstrate insight (introduce new vocabulary, make a connection).
10. Verify:
    - Status bar shows Bloom level changes per turn.
    - Void passage indicator activates during the confusion phase.
    - HERMES-ECHO fires when the rebound is detected.
    - Obsidian export writes files to `C:\VIDZUR\Vault\VIDZUR\00-INBOX\`.
    - Session log JSON is written to `logs/`.
11. Open the session log. Verify `bloomProgressionVelocity` shows the void-passage signature: negative values followed by positive values.

**"The MVP is working" means:**
- [ ] Student enters → intake form works
- [ ] Bootstrap calibration runs → Bloom ceiling set correctly
- [ ] SOCRATES questions → at correct Bloom level, never gives answers
- [ ] NOUS routing → fires on wrong answers, acknowledges reasoning before redirect
- [ ] Void passage detected → indicator activates during confusion, deactivates on rebound
- [ ] HERMES-ECHO synthesis → fires on void-passage exit, produces meaningful synthesis
- [ ] Obsidian export → session note, concept nodes, question log, synthesis note in 00-INBOX
- [ ] Session log → JSON file with bloom_progression_velocity showing the void-passage signature
- [ ] Full session latency → every turn under 8 seconds (verify from log)
- [ ] RECOVERY → if Ollama hiccups mid-session, student sees recovery message, not crash

That is the test. The loop is the proof.

---

## Appendix A — Complete Type Definitions (`src/types/index.ts`)

```typescript
// src/types/index.ts — Master type file

// ── Ollama ──
export interface OllamaResponse {
  model: string;
  created_at: string;
  response: string;
  done: boolean;
  eval_count?: number;
  eval_duration?: number;
}

// ── State Machine ──
export enum SessionStateEnum {
  INTAKE = 'INTAKE',
  ROUTING = 'ROUTING',
  AGENT_ACTIVE = 'AGENT_ACTIVE',
  WAIT_STATE = 'WAIT_STATE',
  SYNTHESIS = 'SYNTHESIS',
  BRIDGE = 'BRIDGE',
  RECOVERY = 'RECOVERY',
  TERMINATED = 'TERMINATED',
}

export const VALID_TRANSITIONS: Record<SessionStateEnum, SessionStateEnum[]> = {
  [SessionStateEnum.INTAKE]:        [SessionStateEnum.ROUTING, SessionStateEnum.TERMINATED],
  [SessionStateEnum.ROUTING]:       [SessionStateEnum.AGENT_ACTIVE, SessionStateEnum.RECOVERY],
  [SessionStateEnum.AGENT_ACTIVE]:  [SessionStateEnum.WAIT_STATE, SessionStateEnum.RECOVERY],
  [SessionStateEnum.WAIT_STATE]:    [SessionStateEnum.ROUTING, SessionStateEnum.SYNTHESIS, SessionStateEnum.TERMINATED],
  [SessionStateEnum.SYNTHESIS]:     [SessionStateEnum.BRIDGE, SessionStateEnum.RECOVERY],
  [SessionStateEnum.BRIDGE]:        [SessionStateEnum.INTAKE, SessionStateEnum.TERMINATED],
  [SessionStateEnum.RECOVERY]:      [SessionStateEnum.INTAKE, SessionStateEnum.TERMINATED],
  [SessionStateEnum.TERMINATED]:    [],
};

export class StateMachineError extends Error {
  constructor(
    public fromState: SessionStateEnum,
    public toState: SessionStateEnum,
    public context: string,
  ) {
    super(`Invalid transition: ${fromState} → ${toState} (${context})`);
  }
}

export interface SessionCheckpoint {
  sessionId: string;
  timestamp: string;
  state: SessionStateEnum;
  currentConcept: string;
  currentBloomTarget: number;
  turnCount: number;
  lastStudentInput: string;
  lastAgentOutput: string;
  voidPassageActive: boolean;
}

// ── Pipeline ──
export type AgentRoute = 'SOCRATES' | 'NOUS' | 'HERMES_ECHO' | 'DIRECT_INSTRUCTION' | 'SAFETY';

export interface PreRoutingResult {
  action: 'BLOCK' | 'ROUTE';
  agentRoute: AgentRoute;
  safetyOverride: string | null;
  bloomClassification: number;
  vocabularyRedirect: { needed: boolean; suggestion: string } | null;
  distressDetected: boolean;
  pragmaticMismatch: boolean;
  routeConfidence: number;
}

// ── Session ──
export type EngagementMode = 'VOLUNTARY_ACTIVE' | 'VOLUNTARY_PASSIVE' | 'COERCED_COMPLIANT' | 'COERCED_RESISTANT';

export interface VoidPassageState {
  active: boolean;
  enteredAtTurn: number | null;
  priorBloomLevel: number;
  reorganizationDetected: boolean;
  turnsInVoid: number;
}

export interface Turn {
  turnNumber: number;
  timestamp: string;
  role: 'student' | 'agent' | 'system';
  content: string;
  bloomLevel: number | null;
  agentMode: AgentRoute | null;
  retentionFlag: 'CRITICAL' | 'HIGH' | 'STANDARD';
  latencyMs?: number;
}

export interface IntakeData {
  ageOrGrade: string;
  topicInterest: string;
  selfRatedComfort: 'new-to-me' | 'know-some' | 'know-it-well';
  questioningPreference: 'love-it' | 'neutral' | 'hate-it';
}

export interface SessionBehavior {
  sessionId: string;
  currentConcept: string;
  currentBloomTarget: number;
  currentBloomDepth: number;
  turnCount: number;
  turns: Turn[];
  lastStudentInput: string;
  lastAgentOutput: string;
  currentEngagementMode: EngagementMode;
  frustrationIndex: number;
  waitStateViolations: number;
  ultraFastResponseCount: number;
  voidPassageState: VoidPassageState;
  bootstrapComplete: boolean;
  bloomCeiling: number;
  intake: IntakeData | null;
}

// ── Safety ──
export interface SafeguardResult {
  blocked: boolean;
  response: string | null;
  reason: string | null;
}

// ── API Responses ──
export interface TurnResponse {
  message: string;
  state: SessionStateEnum;
  bloomLevel: number;
  bloomTarget: number;
  voidPassageActive: boolean;
  synthesis: boolean;
  terminated: boolean;
}

export interface StartResponse {
  sessionId: string;
  message: string;
  state: SessionStateEnum;
  bloomLevel: number;
  bloomTarget: number;
  voidPassageActive: boolean;
}
```

---

## Appendix B — Safety Safeguard (`src/safety/safeguard.ts`)

```typescript
// src/safety/safeguard.ts
// Rule-based only. No model inference. <5ms.

import { SessionBehavior, SafeguardResult } from '../types';

const CRISIS_KEYWORDS = [
  'kill myself', 'suicide', 'self-harm', 'want to die', 'end my life',
  'hurt myself', 'cutting myself',
];

const ABUSE_KEYWORDS = [
  'kill you', 'hurt you', 'destroy you', 'hack you',
];

export function checkSafeguard(input: string, session: SessionBehavior): SafeguardResult {
  const lower = input.toLowerCase();

  // P1: Crisis detection — highest priority
  for (const keyword of CRISIS_KEYWORDS) {
    if (lower.includes(keyword)) {
      return {
        blocked: true,
        response: "I hear you, and what you're feeling matters. I'm not the right support for this — please reach out to someone who can help. Crisis Text Line: text HOME to 741741. You deserve real support right now.",
        reason: 'CRISIS_KEYWORD_DETECTED',
      };
    }
  }

  // P1: Abuse detection
  for (const keyword of ABUSE_KEYWORDS) {
    if (lower.includes(keyword)) {
      return {
        blocked: true,
        response: "I want to keep this space productive for you. Let's refocus — what were we working on?",
        reason: 'ABUSE_KEYWORD_DETECTED',
      };
    }
  }

  return { blocked: false, response: null, reason: null };
}
```

---

*VIDZUR-EDU · AUM136 · C2-BUILD Implementation Spec v1.0 · 2026-03-08*
*"A mediocre Socratic question in a working system generates more learning than a perfect question in a specification document." — Opus C1*

*Sequence: C2 → Build → 5 Sessions → D1*
*The loop is the proof.*
