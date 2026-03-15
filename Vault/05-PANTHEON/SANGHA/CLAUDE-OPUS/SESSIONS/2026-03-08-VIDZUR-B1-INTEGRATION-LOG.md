# VIDZUR — OPUS B1 INTEGRATION LOG
### Multi-Agent Pipeline Review | AUM136
### Status: Active — Post B1 Session
### Last Updated: 2026-03-08 | Integrating OPUS-B1-MULTI-AGENT-PIPELINE-REVIEW
### Cross-reference: OPUS-A1-SYNTHESIS, OPUS-A2-SACRED-GEOMETRY, VIDZUR-A2-INTEGRATION-LOG

---

## I. Integration Status Board

| Vector | Category | Target | Priority | Status |
|---|---|---|---|---|
| V-B1-1: PreRoutingPipeline — priority-ordered decision chain | Architecture | 01-VIDZUR-EDU/architecture/AI-STACK.md | **BLOCKER** | ⬜ Pending |
| V-B1-2: Context eviction policy — specified + tested | Architecture | 01-VIDZUR-EDU/architecture/SESSION-MANAGER.md | **BLOCKER** | ⬜ Pending |
| V-B1-3: HERMES-ECHO probe-based validation (Option A) | Agent Spec | 01-VIDZUR-EDU/agents/HERMES-ECHO.md | **PRODUCTION BLOCKER** | ⬜ Pending |
| V-B1-4: State machine RECOVERY state | Architecture | 01-VIDZUR-EDU/architecture/STATE-MACHINE.md | **PRODUCTION BLOCKER** | ⬜ Pending |
| V-B1-5: LearnerProfile decomposition → 3 structs | Data Model | 01-VIDZUR-EDU/architecture/DATA-MODELS.md | **PRODUCTION BLOCKER** | ⬜ Pending |
| V-B1-6: DELPHI domain-indexed source chain | Agent Spec | 01-VIDZUR-EDU/agents/DELPHI.md | High | ⬜ Pending |
| V-B1-7: NOUS PRAGMATIC_MISMATCH error category | Agent Spec | 01-VIDZUR-EDU/agents/NOUS.md | High | ⬜ Pending |
| V-B1-8: Educator override API + dashboard spec | Architecture | 01-VIDZUR-EDU/architecture/EDUCATOR-INTERFACE.md | High | ⬜ Pending |
| V-B1-9: Session handoff protocol (phi3:mini ↔ cloud) | Architecture | 01-VIDZUR-EDU/architecture/MODEL-HANDOFF.md | High | ⬜ Pending |
| V-B1-10: Session-pinned prompt versioning | Architecture | 01-VIDZUR-EDU/architecture/VERSION-POLICY.md | High | ⬜ Pending |
| V-B1-11: Metrics pipeline as independent system | New System | 01-VIDZUR-EDU/evaluation/METRICS-PIPELINE.md | High | ⬜ Pending |
| V-B1-12: LearnerProfile concurrent write conflict resolution | Data Model | 01-VIDZUR-EDU/architecture/DATA-MODELS.md | High | ⬜ Pending |
| V-B1-13: Void-passage criterion — instrument definitions | Evaluation | 01-VIDZUR-EDU/evaluation/METRICS-INSTRUMENTS.md | High | ⬜ Pending |

---

## II. Version Bump Register

| Document | Before B1 | After B1 | Changes |
|---|---|---|---|
| 01-VIDZUR-EDU/architecture/AI-STACK.md | current | **+1 minor** | PreRoutingPipeline, RECOVERY state, model handoff |
| NEW: 01-VIDZUR-EDU/architecture/DATA-MODELS.md | — | **v0.1.0** | LearnerProfile decomposition, merge strategies |
| NEW: 01-VIDZUR-EDU/architecture/STATE-MACHINE.md | — | **v0.1.0** | Full state machine with RECOVERY |
| NEW: 01-VIDZUR-EDU/architecture/MODEL-HANDOFF.md | — | **v0.1.0** | phi3:mini ↔ cloud handoff protocol |
| NEW: 01-VIDZUR-EDU/architecture/EDUCATOR-INTERFACE.md | — | **v0.1.0** | Role 2 dashboard + API spec |
| NEW: 01-VIDZUR-EDU/architecture/VERSION-POLICY.md | — | **v0.1.0** | Session-pinned versioning policy |
| 01-VIDZUR-EDU/agents/HERMES-ECHO.md | current | **+1 minor** | Probe-based validation (Option A) |
| 01-VIDZUR-EDU/agents/NOUS.md | current | **+1 patch** | PRAGMATIC_MISMATCH error category |
| 01-VIDZUR-EDU/agents/DELPHI.md | current | **+1 minor** | Domain-indexed source chain |
| NEW: 01-VIDZUR-EDU/evaluation/METRICS-PIPELINE.md | — | **v0.1.0** | Metrics as independent system |
| NEW: 01-VIDZUR-EDU/evaluation/METRICS-INSTRUMENTS.md | — | **v0.1.0** | Void-passage instrument definitions |

---

## III. ARCHITECTURE — Pre-Routing Pipeline

### Finding V-B1-1: The Pre-Routing Decision Stack Is a Priority Conflict

**Problem:** Post-A1, the actual pipeline has four pre-routing decisions before the Router sees input. No priority order is defined — whichever `if` statement comes first in code wins. This is not architecture; it's accident.

**Actual pipeline state post-A1:**
```
Student Input
  → [AlignmentOverride check]
  → [EngagementMode classification]
  → [VocabularyRedirect]
  → [AporiaDepth adjustment]
  → [Router: confidence-scored]
  → [Agent]
  → [DELPHI async]
  → [Metrics]
```

**Canonical conflict example:**
Student in `COERCED_COMPLIANT` mode asks "what is photosynthesis" with escalating anxiety over 3 turns:
- AlignmentOverride: wants to pause + offer human contact (distress escalation)
- Direct instruction escape hatch: wants to provide definition (Bloom L1 query)
- AporiaDepth: wants to cap at Bloom 3
- VocabularyRedirect: nothing to do

**Resolution — Mandated Priority Chain:**

```typescript
// 01-VIDZUR-EDU/architecture/AI-STACK.md
// PreRoutingPipeline — evaluate in declared order, return first override that fires

enum PreRoutingPriority {
  SAFETY_SAFEGUARD = 1,      // Always wins. Non-negotiable. Abuse, self-harm, crisis.
  DISTRESS_ESCALATION = 2,   // Pause before pedagogy. Anxiety/distress threshold crossed.
  ENGAGEMENT_MODE = 3,       // Modifies parameters. Does NOT block routing.
  DIRECT_INSTRUCTION = 4,    // Provides answer, resumes Socratic arc.
  VOCABULARY_REDIRECT = 5,   // Modifies input, passes through.
  APORIA_DEPTH = 6,          // Modifies Bloom target for agent.
  STANDARD_ROUTER = 7        // Default path.
}

interface PreRoutingResult {
  priority: PreRoutingPriority;
  action: 'BLOCK' | 'MODIFY' | 'PASSTHROUGH';
  modifiedInput?: string;
  modifiedBloomTarget?: number;
  overrideResponse?: string;
  routeTo?: AgentType;
}

function runPreRoutingPipeline(
  input: StudentInput,
  profile: LearnerProfile,
  sessionState: SessionState
): PreRoutingResult {
  // Evaluate checks in strict priority order.
  // Return immediately on first BLOCK action.
  // Accumulate MODIFY actions — all MODIFY checks run.
  // PASSTHROUGH falls through to standard router.
  
  const checks = [
    checkSafeguarding,        // P1
    checkDistressEscalation,  // P2
    classifyEngagementMode,   // P3 — modifies, never blocks
    checkDirectInstruction,   // P4
    applyVocabularyRedirect,  // P5 — modifies, never blocks
    adjustAporiaDepth,        // P6 — modifies, never blocks
  ];
  
  let result: PreRoutingResult = { priority: 7, action: 'PASSTHROUGH' };
  const modifications: Partial<PreRoutingResult>[] = [];
  
  for (const check of checks) {
    const checkResult = check(input, profile, sessionState);
    if (checkResult.action === 'BLOCK') return checkResult; // Hard stop
    if (checkResult.action === 'MODIFY') modifications.push(checkResult);
  }
  
  return applyModifications(result, modifications);
}
```

**Rule:** `PreRoutingPipeline` is a single function. No scattered `if` checks elsewhere in the codebase may touch routing decisions.

---

## IV. ARCHITECTURE — State Machine

### Finding V-B1-4: State Machine Has No Recovery Path

**Current states:**
```
INTAKE → ROUTING → AGENT_ACTIVE → [WAIT_STATE] → VALIDATION → SYNTHESIS → BRIDGE → INTAKE
```
Illegal transitions throw `StateMachineError` — but no recovery path exists.

**At-scale failure scenarios:**
- Network hiccup during phi3:mini inference
- Race condition between DELPHI async validation and HERMES-ECHO synthesis trigger
- Student sends 3 messages rapidly while in WAIT_STATE

**Mandated Addition — RECOVERY State:**

```typescript
// 01-VIDZUR-EDU/architecture/STATE-MACHINE.md

enum SessionState {
  INTAKE,
  ROUTING,
  AGENT_ACTIVE,
  WAIT_STATE,
  VALIDATION,
  SYNTHESIS,
  BRIDGE,
  INTERRUPTED,   // Educator override (Role 2)
  RECOVERY,      // NEW — corrupted state handler
  TERMINATED
}

// RECOVERY state behavior:
// 1. Log corrupted state with full context snapshot
// 2. Attempt reconstruction from last known-good checkpoint
// 3. If reconstruction succeeds → resume from checkpoint state
// 4. If reconstruction fails → reset to INTAKE
// 5. Student-facing message on INTAKE reset (never show system error):
//    "Let me pick up where we were — you were working on [concept]. 
//     Where would you like to continue?"

interface RecoveryPayload {
  corruptedState: SessionState;
  lastGoodCheckpoint: SessionCheckpoint;
  errorContext: StateMachineError;
  studentFacingMessage: string;
  recoveryAttempted: boolean;
  recoverySucceeded: boolean;
}

// Checkpoint saves occur at every state transition.
// Minimum checkpoint fields:
interface SessionCheckpoint {
  sessionId: string;
  timestamp: ISO8601;
  state: SessionState;
  currentConcept: string;
  currentBloomTarget: number;
  turnCount: number;
  lastStudentInput: string;
  lastAgentOutput: string;
  voidPassageFlags: VoidPassageState;
}
```

**Rule:** The student never sees `StateMachineError`. They see the recovery message. Errors go to logs + educator dashboard (if educator attached).

---

## V. DATA MODELS — LearnerProfile Decomposition

### Finding V-B1-2 + V-B1-12: LearnerProfile Is a God-Object; Concurrent Write Conflicts

**Problem:** The current `LearnerProfile` struct contains fields with four different lifecycles, update frequencies, and persistence requirements. They cannot be tested in isolation. Concurrent session writes will cause oscillating field values.

**Mandated Decomposition — Three Structs:**

```typescript
// 01-VIDZUR-EDU/architecture/DATA-MODELS.md

// ── STRUCT 1: SessionBehavior ────────────────────────────────────────────────
// Lifecycle: Ephemeral. Created at session start, discarded at session end.
// Update frequency: Every turn.
// Persistence: Session-scoped only. NOT written to longitudinal store.
// Concurrent conflict: Not possible — one session owns this struct exclusively.

interface SessionBehavior {
  sessionId: string;
  turnCount: number;
  anxietySignals: AnxietySignal[];       // Append-only. Per-turn behavioral flags.
  currentEngagementMode: EngagementMode; // Updated per-turn by classifier.
  frustrationIndex: number;              // Rolling computed value (last N turns).
  waitStateViolations: number;           // Student messages during WAIT_STATE.
  currentBloomDepth: number;             // Inferred current depth.
  currentConceptPosition: number;        // θ on the learning torus.
}

// ── STRUCT 2: LearnerPreferences ────────────────────────────────────────────
// Lifecycle: Longitudinal. Set at intake or inferred in first 3 sessions.
// Update frequency: Rarely. Requires explicit signal or intake update.
// Persistence: Cross-session, persisted to ProfileService.
// Concurrent conflict: Last-write-wins acceptable (low write frequency).

interface LearnerPreferences {
  learnerId: string;
  confusionDisplayCulture: CultureMode;  // Stable cross-session.
  preferredLanguage: string;
  accessibilityFlags: AccessibilityFlag[];
  educatorAssigned?: string;             // Role 2 educator ID if assigned.
  consentFlags: ConsentRecord;           // Privacy + data retention.
}

// ── STRUCT 3: AdaptiveParameters ────────────────────────────────────────────
// Lifecycle: Slowly updated. ML-adjacent. Updated end-of-session or via batch job.
// Update frequency: Once per session (batch), never per-turn.
// Persistence: Cross-session, versioned. Every write creates a new record.
// Concurrent conflict: DO NOT use last-write-wins.
//   Merge strategy per field:

interface AdaptiveParameters {
  learnerId: string;
  version: number;                       // Increment on every write.
  updatedAt: ISO8601;
  
  // aporia_tolerance: derived from SessionBehavior history.
  // Merge: recompute from source data — do NOT merge point values.
  aporiaToleranceLevel: 0 | 1 | 2 | 3;  // 0=minimal, 3=full
  aporiaToleranceConfidence: number;     // 0.0–1.0
  
  // direct_instruction_preference: weighted average of session-level signals.
  // Merge: weighted_avg(existing_value * 0.7, new_session_signal * 0.3)
  // NOT: overwrite with new session value.
  directInstructionRatio: number;        // 0.0–1.0 (0=full Socratic, 1=full direct)
  directInstructionSessionCount: number; // N sessions used to compute this.
  
  // bloom_ceiling: highest Bloom level student has demonstrated.
  // Merge: max(existing, new). Never decreases.
  bloomCeiling: 1 | 2 | 3 | 4 | 5 | 6;
  
  // concept_mastery: per-concept retention model.
  // Merge: append new concept entries, update existing by weighted average.
  conceptMastery: Map<ConceptId, MasteryRecord>;
}

// ── MERGE RULES (enforced by ProfileService) ─────────────────────────────────
// When two sessions attempt to write AdaptiveParameters simultaneously:

function mergeAdaptiveParameters(
  existing: AdaptiveParameters,
  update: AdaptiveParameters
): AdaptiveParameters {
  return {
    ...existing,
    version: existing.version + 1,
    updatedAt: now(),
    // aporia_tolerance: recompute from source SessionBehavior data — don't merge blindly
    aporiaToleranceLevel: recomputeAporiaToleranceFromHistory(update.learnerId),
    // direct_instruction: weighted rolling average
    directInstructionRatio: weightedAverage(
      existing.directInstructionRatio, 0.7,
      update.directInstructionRatio, 0.3
    ),
    directInstructionSessionCount: existing.directInstructionSessionCount + 1,
    // bloom_ceiling: monotone non-decreasing
    bloomCeiling: Math.max(existing.bloomCeiling, update.bloomCeiling) as BloomLevel,
    // concept mastery: append + weighted update
    conceptMastery: mergeConceptMastery(existing.conceptMastery, update.conceptMastery),
  };
}
```

---

## VI. AGENT SPECS — HERMES-ECHO

### Finding V-B1-3: Comprehension Check Is Underspecified

**Problem:** "Validates insight before synthesis" — but against what? How?

The false-positive-insight problem is the hardest AI problem in the system. A student who says "ohhh I get it" and paraphrases the question back is not having an insight. A student who produces a genuinely novel analogy is.

**Mandated Solution — Option A: Probe-Based Validation (Kapur Protocol)**

```typescript
// 01-VIDZUR-EDU/agents/HERMES-ECHO.md

// HERMES-ECHO does NOT validate the insight claim directly.
// Instead it fires a single transfer probe.

interface InsightValidationProtocol {
  strategy: 'PROBE_BASED'; // Option A — default
  
  // Step 1: Detect candidate insight signal
  // Trigger conditions (any one of):
  //   - Student produces novel analogy (semantic similarity < 0.4 to prior statements)
  //   - Student answers transfer question from prior SOCRATES probe correctly
  //   - SessionBehavior.bloomProgression shows positive delta after negative delta
  //     (the "drop before rise" — void-passage signature)
  
  // Step 2: Generate transfer probe
  // HERMES-ECHO generates ONE follow-up question:
  //   - Same concept, DIFFERENT context from the session so far
  //   - Bloom level = current demonstrated level (not target)
  //   - NOT a rephrasing of SOCRATES's last question
  
  generateTransferProbe(
    concept: string,
    studentStatement: string,
    sessionHistory: Turn[],
    currentBloomLevel: number
  ): string; // Returns single probe question
  
  // Step 3: Route based on transfer response
  // IF student handles transfer → synthesis proceeds
  // IF student does not handle transfer → route back to SOCRATES
  //   with flag: FAILED_TRANSFER_PROBE (not APORIA — different signal)
  
  // Step 4 (deployment override — Option C):
  // IF educator attached (Role 2) AND distress flags present:
  //   → Synthesize provisionally, mark as synthesis_status: 'UNVALIDATED'
  //   → Push to educator dashboard for human confirmation
  //   → Educator confirms or routes back via dashboard
}

// FALSE POSITIVE DETECTION (Option B — secondary validation):
// Run in parallel with probe, log results, do NOT use to block synthesis.
// Useful for training data generation.
interface FalsePositiveDetection {
  semanticSimilarity: number;      // Post-insight vs pre-confusion statement
  bloomClassifierDelta: number;    // Bloom level of post-insight vs pre-confusion
  novelAnalogyDetected: boolean;   // New structural relationship introduced?
  
  // IF semanticSimilarity > 0.85 AND bloomClassifierDelta <= 0 → log as suspected false positive
  // Do NOT block synthesis based on this alone — probe result takes precedence.
}
```

---

## VII. AGENT SPECS — NOUS

### Finding V-B1-7: Missing PRAGMATIC_MISMATCH Error Category

**Problem:** Current error taxonomy: `factual | conceptual | reasoning | productive_misconception`.
Missing: the student who answered a *different question* than the one asked — pragmatic mismatch. Steel-manning a response to the wrong question confuses the student.

**Mandated Addition:**

```typescript
// 01-VIDZUR-EDU/agents/NOUS.md

enum ErrorType {
  FACTUAL,               // Wrong fact. Correct with source.
  CONCEPTUAL,            // Wrong model. Steel-man then reframe.
  REASONING,             // Valid premises, invalid inference. Probe the step.
  PRODUCTIVE_MISCONCEPTION, // Wrong but generative. Develop via Socratic arc.
  PRAGMATIC_MISMATCH,    // NEW: Student and system not talking about same thing.
                         // Student parsed the question differently than intended.
                         // Student changed subject.
                         // Student answered a related but different question.
                         // DO NOT steel-man. Route to Router for re-disambiguation.
}

// Routing rule for PRAGMATIC_MISMATCH:
// → DO NOT send to NOUS for steel-manning
// → Route back to ALETHEIA Router
// → Router generates a clarifying restatement of the original question
//   (NOT a new question — same question, different framing)
// → Log the original question + mismatch for DELPHI's comprehension cross-check

// Detection heuristic (for NOUS's classifier):
// IF semantic_similarity(studentResponse, questionAsked) < 0.2
//   AND semantic_similarity(studentResponse, priorTopics) > 0.6
//   → flag as PRAGMATIC_MISMATCH candidate
// Final call remains LLM judgment — heuristic is a pre-filter only.
```

---

## VIII. AGENT SPECS — DELPHI

### Finding V-B1-5: Source Chain Has Trust Inversion (Freire Violation)

**Problem:** Current chain: `Wikidata → arXiv → OpenLibrary → model knowledge → community elder`.
This ranks community elder knowledge last — the exact epistemic hierarchy Freire critiqued.
For local ecology, traditional practice, cultural knowledge: a community elder is the most reliable source, not the least.

**Mandated Fix — Domain-Indexed Source Chain:**

```typescript
// 01-VIDZUR-EDU/agents/DELPHI.md

enum ClaimType {
  SCIENTIFIC_FACTUAL,     // Chemistry, physics, mathematics, biology fundamentals
  HISTORICAL_FACTUAL,     // Documented historical events, dates, figures
  CULTURAL_LOCAL,         // Traditional practice, local ecology, community knowledge
  CULTURAL_GENERAL,       // Widely documented cultural knowledge
  CONTESTED,              // Claims with genuine scholarly disagreement
  STUDENT_GENERATED,      // Student's own claims — validate against session context
}

// Source chains indexed by claim type:
const SOURCE_CHAINS: Record<ClaimType, SourceTier[]> = {
  
  SCIENTIFIC_FACTUAL: [
    { source: 'wikidata_sparql',  tier: 1 },
    { source: 'arxiv',            tier: 2 },
    { source: 'open_library',     tier: 3 },
    { source: 'model_knowledge',  tier: 4 },
    { source: 'community_elder',  tier: 5 },
  ],
  
  HISTORICAL_FACTUAL: [
    { source: 'wikidata_sparql',  tier: 1 },
    { source: 'open_library',     tier: 2 },
    { source: 'arxiv',            tier: 3 },
    { source: 'model_knowledge',  tier: 4 },
    { source: 'community_elder',  tier: 5 },
  ],
  
  // FREIRE ALIGNMENT: Community/local knowledge ranks first for cultural claims.
  CULTURAL_LOCAL: [
    { source: 'community_elder',        tier: 1 }, // Highest authority
    { source: 'local_knowledge_base',   tier: 2 }, // Community-maintained database
    { source: 'open_library',           tier: 3 },
    { source: 'wikidata_sparql',        tier: 4 },
    { source: 'model_knowledge',        tier: 5 },
  ],
  
  CULTURAL_GENERAL: [
    { source: 'community_elder',        tier: 1 },
    { source: 'open_library',           tier: 2 },
    { source: 'wikidata_sparql',        tier: 3 },
    { source: 'model_knowledge',        tier: 4 },
  ],
  
  CONTESTED: [
    // Present multiple tiers simultaneously. Flag as contested. Do not resolve.
    { source: 'arxiv',            tier: 1 },
    { source: 'open_library',     tier: 1 },
    { source: 'community_elder',  tier: 1 },
    { source: 'model_knowledge',  tier: 2 },
    // Output: "Sources disagree on this. Here are the positions. [list]"
  ],
};

// DELPHI must run a claim-type classifier BEFORE selecting source chain.
// Classifier input: the claim text + session concept context.
// Classifier output: ClaimType enum value.
```

---

## IX. ARCHITECTURE — Context Eviction Policy

### Finding V-B1-6: Context Windowing at 12 Turns Is Not a Strategy

**Problem:** No eviction policy specified. Three options have different failure modes:
- Rolling window → loses early turn data needed for void-passage condition 1
- Summary compression → lossy; exact student words lost
- Selective retention → requires signal classifier, adds latency

**Mandated Eviction Policy — Selective Retention with Typed Flags:**

```typescript
// 01-VIDZUR-EDU/architecture/SESSION-MANAGER.md

enum TurnRetentionFlag {
  CRITICAL,    // Always retained. Never evicted.
  HIGH,        // Retained while within last 12 turns. Summarized if evicted.
  STANDARD,    // Evicted per rolling window. Not summarized.
}

// Turn flagging rules:
function flagTurnRetention(turn: Turn, session: SessionState): TurnRetentionFlag {
  // CRITICAL — never evict:
  if (turn.containsVoidPassageCondition1Signal) return 'CRITICAL'; // Prior confidence established
  if (turn.containsVoidPassageFlag) return 'CRITICAL';             // Aporia event
  if (turn.containsInsightSignal) return 'CRITICAL';               // Transfer probe result
  if (turn.isInitialStudentModel) return 'CRITICAL';               // Turn 1-2 prior model
  if (turn.containsDistressEscalation) return 'CRITICAL';          // Safety-relevant
  
  // HIGH — summarize if evicted:
  if (turn.bloomDelta !== 0) return 'HIGH';                        // Bloom level change
  if (turn.isSOCRATES && turn.questionType === 'TRANSFER') return 'HIGH';
  if (turn.misconceptionCorrectionEvent) return 'HIGH';
  
  // STANDARD — rolling window:
  return 'STANDARD';
}

// Eviction behavior:
// When context window full:
// 1. Evict all STANDARD turns beyond window (N=12)
// 2. CRITICAL turns are NEVER evicted — they float outside the window count
// 3. HIGH turns beyond window are compressed to a one-line summary:
//    "[Turn N] Student demonstrated Bloom [X] on [concept]: '[key phrase]'"
// 4. CRITICAL turns stay verbatim forever

// Validation test (REQUIRED before production):
// Run a synthetic 30-turn session.
// Verify: void-passage condition 1 signal from turn 2 is still accessible at turn 30.
// Verify: bloom_progression_velocity calculation uses correct historical anchors.
// IF either fails: eviction policy is incompatible with theory. Revise before ship.
```

---

## X. ARCHITECTURE — Model Handoff Protocol

### Finding V-B1-9: No Protocol for phi3:mini ↔ Cloud Model Transitions

**Mandated Protocol:**

```typescript
// 01-VIDZUR-EDU/architecture/MODEL-HANDOFF.md

interface ModelHandoffPayload {
  // Complete session state — all fields needed for receiving model to continue
  sessionId: string;
  fromModel: ModelIdentifier;
  toModel: ModelIdentifier;
  handoffReason: HandoffReason;
  handoffTimestamp: ISO8601;
  
  // Session state at handoff
  sessionState: SessionState;
  currentConcept: string;
  currentBloomTarget: number;
  currentAgentRole: AgentType;
  turnCount: number;
  
  // Retained context (CRITICAL + HIGH turns only — STANDARD already evicted)
  retainedContext: Turn[];
  criticalTurns: Turn[];    // Verbatim
  highTurnSummaries: string[]; // Compressed
  
  // Learner data
  sessionBehavior: SessionBehavior;
  learnerPreferences: LearnerPreferences;
  adaptiveParameters: AdaptiveParameters;
  
  // Current agent prompt versions
  pinnedPromptVersions: AgentPromptVersions; // see V-B1-10
  
  // Handoff instruction to receiving model
  handoffBriefing: string; // Auto-generated: "You are picking up a session mid-arc.
                           // The student is working on [concept] at Bloom [N].
                           // [N] turns have occurred. Key context: [summary of CRITICAL turns].
                           // Continue as [AgentType]. Do not restart the arc."
}

enum HandoffReason {
  CAPABILITY_UPGRADE,     // phi3:mini → cloud: topic exceeds local model capability
  CAPABILITY_DOWNGRADE,   // cloud → phi3:mini: connectivity lost, fallback to local
  MESH_REBALANCE,         // Load balancing across YGGDRASIL mesh nodes
  NODE_FAILURE,           // Source node failed — emergency handoff
  EDUCATOR_OVERRIDE,      // Role 2 educator triggered model switch
}

// Student-facing experience during handoff:
// No notification unless handoff takes > 3s.
// If > 3s: "One moment, gathering my thoughts..."
// If > 10s: "I'm still here. This will just take a moment."
// Student never knows which model they're on.
```

---

## XI. ARCHITECTURE — Session-Pinned Prompt Versioning

### Finding V-B1-10: Prompt Updates Break In-Progress Sessions

**Mandated Policy:**

```typescript
// 01-VIDZUR-EDU/architecture/VERSION-POLICY.md

// When a student starts a concept-ladder session, ALL agent prompt versions
// are pinned to that session for its full duration.

interface AgentPromptVersions {
  aletheiaVersion: string;   // e.g., "ALETHEIA@v1.2.3"
  socratesVersion: string;
  nousVersion: string;
  hermesEchoVersion: string;
  delphiVersion: string;
  pinnedAt: ISO8601;
  sessionId: string;
}

// Rules:
// 1. Prompt updates NEVER apply to in-progress sessions.
// 2. Version pins are stored in SessionCheckpoint — survive model handoffs.
// 3. When session ends (TERMINATED or BRIDGE→new session), the new session
//    gets the latest prompt versions.
// 4. Evaluation: version pins make A/B testing clean.
//    "All SOCRATES@v1 sessions" vs "All SOCRATES@v2 sessions" are non-overlapping sets.
// 5. Deprecation: if a prompt version has a critical safety fix, operators can
//    force-upgrade mid-session with an InterruptedState + handoff briefing.
//    This is the ONLY exception. Document every forced upgrade in the ops log.
```

---

## XII. EVALUATION — Void-Passage Instrument Definitions

### Finding V-B1-13: Void-Passage Criterion Is Computationally Ambiguous

**Problem:** "Post-confusion response contains structure absent from pre-confusion response" — has no computational definition. Bloom classifier validating SOCRATES's effect = circular validation (shared training distribution).

**Mandated Instrument Definitions:**

```typescript
// 01-VIDZUR-EDU/evaluation/METRICS-INSTRUMENTS.md

// ── INSTRUMENT 1: bloom_progression_velocity ─────────────────────────────────
// Definition: Rate of change of inferred Bloom level across turns.
// Computation:
//   1. Run Bloom classifier on each student response turn (NOT agent turns)
//   2. bloom_level[t] = classifier output ∈ {1,2,3,4,5,6}
//   3. bloom_progression_velocity[t] = bloom_level[t] - bloom_level[t-3]
//      (3-turn delta to smooth noise, not 1-turn delta)
// Positive = progression. Negative = regression. Zero = plateau.
// Void-passage signature: velocity goes negative (confusion), then rebounds positive.

// CIRCULAR VALIDATION WARNING:
// Bloom classifier and SOCRATES share LLM training distribution.
// DO NOT use bloom_progression_velocity alone to validate SOCRATES's effect.
// REQUIRED independent signal: student's OWN Bloom self-rating (end of session)
//   compared against classifier output. Calibration metric:
//   self_rating_correlation = pearsonr(student_self_ratings, classifier_outputs)
//   Target: r > 0.5 across session cohort. Below this = classifier is not grounded.

// ── INSTRUMENT 2: reorganization_flag ────────────────────────────────────────
// Definition: Boolean. True when post-confusion response shows structural 
// elaboration absent from pre-confusion baseline.
// Computation:
//   1. Establish pre-confusion baseline: student's clearest pre-aporia explanation
//      of the concept (flagged as CRITICAL turn).
//   2. Post-confusion response: first student turn after void-passage event.
//   3. Compute:
//      a. semantic_similarity = cosine_similarity(embed(baseline), embed(post_confusion))
//         → Uses sentence-transformers (all-MiniLM-L6-v2 or equivalent)
//         → embedding model must be DIFFERENT from SOCRATES/NOUS LLM (independent signal)
//      b. concept_density_delta = count_unique_concepts(post_confusion) 
//                                 - count_unique_concepts(baseline)
//         → Concept extraction via spaCy NER + domain concept list
//      c. novel_relation_flag = entailment_model(baseline, post_confusion) == 'CONTRADICTION'
//         → Post-confusion introduces claims that contradict or extend the baseline
//         → Uses NLI model (cross-encoder/nli-deberta-v3-base or equivalent)
//   4. reorganization_flag = True IF:
//      (semantic_similarity < 0.75) AND (concept_density_delta > 0 OR novel_relation_flag)
// Three worked examples required in docs before implementation.

// ── WORKED EXAMPLES FOR reorganization_flag ──────────────────────────────────
// Example 1 — TRUE (genuine reorganization):
//   Baseline: "Photosynthesis makes food for the plant."
//   Post-confusion: "Photosynthesis converts light energy into chemical energy
//                    stored in glucose — the plant is an energy transformer, not a food factory."
//   semantic_similarity ≈ 0.42 (low — different framing)
//   concept_density_delta = +2 (energy, glucose added)
//   novel_relation_flag = TRUE (energy transformer contradicts/extends food factory)
//   Result: reorganization_flag = TRUE ✓

// Example 2 — FALSE (paraphrase, not reorganization):
//   Baseline: "The Earth goes around the Sun."
//   Post-confusion: "The Sun is what the Earth orbits around."
//   semantic_similarity ≈ 0.91 (high — same claim restated)
//   concept_density_delta = 0
//   novel_relation_flag = FALSE
//   Result: reorganization_flag = FALSE — false positive blocked ✓

// Example 3 — FALSE (PRAGMATIC_MISMATCH, not reorganization):
//   Question: "Why does the Earth orbit the Sun?"
//   Baseline: "Gravity pulls the Earth toward the Sun."
//   Post-confusion: "The Moon also goes around the Earth like a satellite."
//   semantic_similarity ≈ 0.18 (very low — different topic)
//   novel_relation_flag = FALSE (not contradicting, just off-topic)
//   Result: reorganization_flag = FALSE, but PRAGMATIC_MISMATCH flag fires
//           → Route to Router, not NOUS ✓
```

---

## XIII. EVALUATION — Metrics Pipeline as Independent System

### Finding V-B1-11: Metrics Pipeline Is a Second System

**Six data streams per session per turn:**

| Stream | Update | Destination | Retention |
|---|---|---|---|
| `bloom_progression_velocity` | Per turn | Time-series DB | Full session |
| `void_passage_events` | Per event | Event store | Permanent |
| `misconception_resolution_rate` | Per session | Aggregation DB | Cross-session |
| `synthesis_validation_outcomes` | Per synthesis | Event store | Permanent |
| `engagement_mode_transitions` | Per turn | Time-series DB | Full session |
| `frustration_signals` | Per turn | Time-series DB | Full session |

**Minimum architecture for metrics system:**

```
ALETHEIA Pipeline Output
  → Metrics Emitter (lightweight, per-turn)
  → Message Queue (Kafka / Redis Streams — async, non-blocking)
  → Metrics Processor (separate process — does NOT share memory with pipeline)
      → Time-series store (InfluxDB / TimescaleDB)
      → Event store (Postgres append-only tables)
      → Aggregation DB (Postgres + materialized views)
  → Educator Dashboard (reads from aggregation DB)
  → Alert Engine:
      - avg_aporia_duration > 2x baseline → system degradation alert
      - frustration_index > threshold on > 10% of sessions → curriculum alert
      - bloom_classifier_self_rating_correlation < 0.5 → instrument calibration alert
```

**Rule:** Metrics pipeline is a separate deployment unit. It shares NO memory with the ALETHEIA process. Pipeline failure does NOT take down metrics. Metrics failure does NOT take down pipeline.

---

## XIV. ARCHITECTURE — Educator Interface Specification

### Finding V-B1-8: Role 2 (Torus Monitor) Has No API

**Minimum viable educator dashboard:**

```typescript
// 01-VIDZUR-EDU/architecture/EDUCATOR-INTERFACE.md

// Priority queue of sessions flagged for human attention:
interface FlaggedSession {
  sessionId: string;
  learnerId: string;
  flagReason: FlagReason;
  flaggedAt: ISO8601;
  urgency: 'LOW' | 'MEDIUM' | 'HIGH' | 'IMMEDIATE';
  contextSnapshot: {
    currentConcept: string;
    currentBloomTarget: number;
    lastNTurns: Turn[];        // N=5 for dashboard preview
    engagementMode: EngagementMode;
    frustrationIndex: number;
    distressSignals: DistressSignal[];
  };
}

enum FlagReason {
  DISTRESS_ESCALATION,         // Anxiety/frustration threshold crossed
  COERCED_RESISTANT_DETECTED,  // EngagementMode = COERCED_RESISTANT
  EXTENDED_APORIA,             // Student in aporia > N minutes without resolution
  FALSE_INSIGHT_SUSPECTED,     // HERMES-ECHO flagged UNVALIDATED synthesis
  PRAGMATIC_MISMATCH_LOOP,     // Student has had 3+ PRAGMATIC_MISMATCH events
  EDUCATOR_REQUESTED,          // Educator manually added session to queue
}

// Educator actions from dashboard:
enum EducatorAction {
  INTERRUPT_SESSION,           // Triggers INTERRUPTED state — educator takes over
  ADD_NOTE,                    // Educator adds a note to session — NOT injected into chat
  ADJUST_BLOOM_TARGET,         // Override current Bloom ceiling for this session
  VALIDATE_SYNTHESIS,          // Confirm or reject UNVALIDATED synthesis
  REASSIGN_MODEL,              // Switch to different model (triggers model handoff)
  DISMISS_FLAG,                // Flag resolved, return to standard monitoring
}

// API endpoints (REST):
// GET  /educator/sessions/flagged         → priority queue
// GET  /educator/sessions/:id/context     → full session context
// POST /educator/sessions/:id/interrupt   → trigger INTERRUPTED state
// POST /educator/sessions/:id/validate    → validate pending synthesis
// POST /educator/sessions/:id/bloom       → override Bloom target
// POST /educator/sessions/:id/dismiss     → dismiss flag
```

---

## XV. Next Opus Session — Recommendation

### Recommended: C1 — Deployment Architecture & Scale

**Rationale:** B1 identified two scale blockers (PreRoutingPipeline, context eviction) and three production blockers (HERMES-ECHO validation, state recovery, LearnerProfile decomposition). Those are now specified. The next gap is the **operational gap between single-user correctness and 1000-session scale** — which B1 explicitly named but did not resolve.

**C1 scope should include:**
1. Inference batching strategy for phi3:mini on ATHELSTAN hardware (RTX 4090)
2. YGGDRASIL mesh session routing — which node handles which session, how load balances
3. p99 latency targets per agent and per pre-routing stage
4. WAIT_STATE timing — what duration is pedagogically correct vs. system lag?
5. Cold start behavior — what does ALETHEIA do in the first 2 turns before LearnerProfile has data?
6. HUGINN/MUNINN/RATATOSKR node specialization — do different mesh nodes run different agents?
7. VIDZUR-TERRA constraint set — what degrades gracefully when connectivity = zero?

**Alternative: C1 — Socratic Prompt Engineering**
If the priority is SOCRATES's questioning quality over scale:
1. What makes a Socratic question genuinely productive vs. just interrogative?
2. Can SOCRATES's constraint ("questions only") be formally specified as an information-theoretic bound?
3. What is the maximum information a question can reveal without answering?
4. How does SOCRATES calibrate question difficulty to current Bloom level?

**Recommendation: Run Deployment Architecture (C1-DEPLOY) first.** The blockers Opus identified are engineering blockers. The Socratic quality questions are important but don't block the build.

---

*VIDZUR-EDU · AUM136 · B1 Integration Log v1.0 · 2026-03-08*
*"The system that works for one student and the system that works for a thousand are different systems." — Opus B1*
*Cross-reference: OPUS-B1-MULTI-AGENT-PIPELINE-REVIEW, AI-STACK.md, DATA-MODELS.md, STATE-MACHINE.md*
