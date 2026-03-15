# VIDZUR — OPUS C1-DEPLOY INTEGRATION LOG
### Deployment Architecture & Operational Scale Review | AUM136
### Status: Active — Post C1 Session
### Last Updated: 2026-03-08
### Cross-reference: B1-INTEGRATION-LOG, A2-INTEGRATION-LOG, OPUS-C1-DEPLOY

---

## I. Integration Status Board

| Vector | Category | Target Document | Priority | Status |
|---|---|---|---|---|
| V-C1-1: Collapse pre-routing into single structured-output call | Architecture | AI-STACK.md | **BLOCKER (scale)** | ⬜ Pending |
| V-C1-2: Migrate Ollama → vLLM for concurrent sessions | Infrastructure | DEPLOYMENT-ARCHITECTURE.md | **BLOCKER (scale)** | ⬜ Pending |
| V-C1-3: YGGDRASIL — homogeneous nodes + DELPHI sidecar | Infrastructure | DEPLOYMENT-ARCHITECTURE.md | High | ⬜ Pending |
| V-C1-4: Session routing — load-weighted sticky sessions | Architecture | DEPLOYMENT-ARCHITECTURE.md | High | ⬜ Pending |
| V-C1-5: Add voidPassageState to ModelHandoffPayload | Architecture | DATA-MODELS.md | High | ⬜ Pending |
| V-C1-6: WAIT_STATE two-phase protocol + latency budget | Architecture | STATE-MACHINE.md | High | ⬜ Pending |
| V-C1-7: Cold start — 4-field intake + 3-turn bootstrap | Agent Spec | AI-STACK.md | High | ⬜ Pending |
| V-C1-8: TERRA agent configuration (TERRA-ALETHEIA + TERRA-HERMES) | TERRA | TERRA-AGENT-CONFIG.md (NEW) | High | ⬜ Pending |
| V-C1-9: TERRA 17-feature degradation manifest | TERRA | TERRA-AGENT-CONFIG.md (NEW) | High | ⬜ Pending |
| V-C1-10: TERRA offline DELPHI knowledge base spec | TERRA | TERRA-AGENT-CONFIG.md (NEW) | High | ⬜ Pending |
| V-C1-11: Metrics — real-time vs. batch split + 5 alert thresholds | Evaluation | METRICS-PIPELINE.md | High | ⬜ Pending |
| V-C1-12: reorganization_flag — production vs. research instrument split | Evaluation | METRICS-INSTRUMENTS.md | Medium | ⬜ Pending |
| V-C1-13: Educator dashboard → WebSocket (not REST polling) | Architecture | EDUCATOR-INTERFACE.md | Medium | ⬜ Pending |
| V-C1-14: Minimum viable prototype spec | Build | MVP-SPEC.md (NEW) | **IMMEDIATE** | ⬜ Pending |
| V-C1-15: Benchmark script — phi3:mini on ATHELSTAN | Operations | ops/BENCHMARK.md (NEW) | Immediate | ⬜ Pending |

---

## II. Version Bump Register

| Document | Before C1 | After C1 | Changes |
|---|---|---|---|
| 01-VIDZUR-EDU/architecture/AI-STACK.md | current | **+1 minor** | Collapsed inference call spec, bootstrap sequence |
| 01-VIDZUR-EDU/architecture/DATA-MODELS.md | v0.1.0 | **v0.1.1** | voidPassageState added to ModelHandoffPayload |
| 01-VIDZUR-EDU/architecture/STATE-MACHINE.md | v0.1.0 | **v0.1.1** | WAIT_STATE two-phase protocol |
| 01-VIDZUR-EDU/architecture/EDUCATOR-INTERFACE.md | v0.1.0 | **v0.1.1** | REST → WebSocket for real-time events |
| 07-AI-PLATFORMS/VIDZUR-B1-INTEGRATION-LOG.md | v1.0 | **v1.1.0** | Add: collapsed inference spec, TERRA config, WAIT_STATE, voidPassage handoff |
| NEW: 01-VIDZUR-EDU/architecture/DEPLOYMENT-ARCHITECTURE.md | — | **v0.1.0** | C1 findings: capacity, mesh, routing, latency budgets |
| NEW: 01-VIDZUR-EDU/architecture/TERRA-AGENT-CONFIG.md | — | **v0.1.0** | TERRA-ALETHEIA + TERRA-HERMES + offline DELPHI |
| NEW: 01-VIDZUR-EDU/architecture/MVP-SPEC.md | — | **v0.1.0** | Minimum viable prototype build spec |
| NEW: 06-OPERATIONS/BENCHMARK.md | — | **v0.1.0** | Ollama benchmark procedure for ATHELSTAN |

---

## III. HARDWARE CAPACITY — ATHELSTAN (RTX 4090)

### §1.1 — Concurrent Session Ceiling

**Headline: 1 concurrent session on Ollama. 10–20 on vLLM.**

**phi3:mini on RTX 4090 baseline:**
- Model VRAM: ~2.3GB (Q4_K_M quantization)
- Inference throughput: ~60 tok/s (conservative estimate — **MUST be benchmarked on ATHELSTAN**)
- Ollama: serial request processing. No native concurrent batching.

**Binding constraint: sequential inference throughput, not VRAM or RAM.**

VRAM (24GB) and RAM (96GB) are not the bottleneck. RAM becomes binding at ~500,000 concurrent sessions. vLLM KV cache allows ~40–50 concurrent sequences before VRAM limits — but inference throughput bottlenecks well before that.

**Inference calls per turn — pipeline as built:**

| Stage | Type | Latency |
|---|---|---|
| P1–P4, P6 (rule-based pre-routing) | Rule-based | ~20ms total |
| P5 Vocabulary Redirect | **Model inference** | ~3,300ms |
| P7 Router scoring | **Model inference** | ~2,500ms |
| Agent response | **Model inference** | ~4,000ms |
| **Total (3 model calls, serial)** | | **~9,800ms — OVER 8s ceiling** |

**At 2 concurrent sessions on Ollama:** latency doubles to ~20s. System broken for concurrency.

### §1.2 — Inference Batching: The Fix (CRITICAL — V-C1-1)

**Collapse pre-routing into ONE structured-output model call. This is the highest-leverage single change in the entire C1 review.**

Saves ~3,300ms per turn. Converts 10s pipeline to 7.6s — under the 8s ceiling.

**Collapsed call — structured output prompt:**

```typescript
// Single inference call replacing P5 (Vocabulary Redirect) + P7 (Router) + Bloom classification
// Target: ~200 tokens output, ~3,500ms

const COLLAPSED_PREROUTING_PROMPT = `
Given this student input and session context, respond ONLY in valid JSON:

Student input: "{input}"
Current concept: "{concept}"  
Current Bloom target: {bloom_target}
Turn count: {turn_count}
Recent SessionBehavior summary: {behavior_summary}

{
  "vocabulary_redirect_needed": true|false,
  "vocabulary_redirect_suggestion": "...",  // null if not needed
  "agent_route": "SOCRATES"|"NOUS"|"HERMES_ECHO"|"DIRECT_INSTRUCTION",
  "route_confidence": 0.0-1.0,
  "bloom_classification": 1-6,
  "distress_signal_detected": true|false,   // adds P2 detection at no cost
  "pragmatic_mismatch_suspected": true|false // adds NOUS pre-filter at no cost
}
`;
```

**Revised latency budget (post-collapse):**

| Stage | Budget | Notes |
|---|---|---|
| Rule-based pre-routing (P1–P4, P6) | 20ms | Negligible |
| **Collapsed inference call (P5+P7+Bloom)** | **3,500ms** | Single call, JSON output |
| Agent response | 4,000ms | Main generation ~250 tokens |
| Post-processing (metrics, state) | 50ms | Async |
| Network overhead | 30ms | Local mesh |
| **Total standard turn** | **~7,600ms** | ✅ Under 8s |
| HERMES-ECHO probe turn | **+0ms per-turn** | Probe = extra TURN, not extra latency per turn |

**Scaling path:**
1. Now: Collapse pre-routing call (Option 1). Single user under 8s.
2. When >1 session needed: Migrate Ollama → vLLM (V-C1-2). Enables 10–20 concurrent sessions.
3. When >15 sessions needed: Add separate lightweight classifiers on CPU (DistilBERT/classifier head). True parallelism.
4. When >20 sessions: Add YGGDRASIL node (HUGINN/MUNINN).

### §1.3 — Context Memory Pressure

**Per-session context size:**

| Category | Turns | Tokens | Size |
|---|---|---|---|
| CRITICAL (verbatim) | 8 | 1,000 each | 8,000 tokens |
| HIGH (summaries) | 4 | 100 each | 400 tokens |
| STANDARD (rolling window) | 12 | 200 each | 2,400 tokens |
| **Total** | | | **~10,800 tokens ≈ 43KB** |

- 100 sessions: ~4.3MB RAM — negligible
- 1,000 sessions: ~43MB RAM — negligible
- RAM binding constraint: ~500,000+ concurrent sessions

**RAM is never the constraint on ATHELSTAN. Inference throughput is always first.**

---

## IV. YGGDRASIL MESH ARCHITECTURE

### §2.1 — Node Specialization Decision: Homogeneous (V-C1-3)

**Decision: All YGGDRASIL nodes run the full pipeline. No agent-specialization.**

| Criterion | Specialization | Homogeneous | Winner |
|---|---|---|---|
| Efficiency | ✅ Better | Worse | Specialization |
| Failure resilience | ❌ Fragile (agent-SPOF) | ✅ Robust (any node = any session) | Homogeneous |
| Session routing | ❌ Complex | ✅ Simple | Homogeneous |
| Horizontal scaling | ❌ Per-agent | ✅ Add identical nodes | Homogeneous |
| Ops burden | ❌ High | ✅ Low | Homogeneous |

**For a community-operated system with no dedicated ops team: homogeneous wins.**

**DELPHI exception: DELPHI is a sidecar service, not a mesh node.**

DELPHI's source chain queries (Wikidata, arXiv, OpenLibrary) are I/O-bound with unpredictable latency. It needs network access, not GPU. Run DELPHI as a separate lightweight container/process alongside any node, communicating via message queue. DELPHI failure does not block the pipeline (already async per B1 spec). DELPHI can even run on a Raspberry Pi.

### §2.2 — Session Routing Algorithm (V-C1-4)

**Algorithm: Load-weighted sticky sessions.**

```typescript
// Session assignment on new session arrival:
function assignSessionToNode(nodes: MeshNode[], session: Session): MeshNode {
  // Query current load on each active node
  const loads = nodes.map(n => ({
    node: n,
    score: n.activeInferenceCount + (n.kvCacheUsageFraction * 10)
  }));
  
  // Assign to lowest-scored (least loaded) node
  const assigned = loads.sort((a, b) => a.score - b.score)[0].node;
  
  // Pin session to this node (sticky) for all future turns
  session.stickyNodeId = assigned.id;
  return assigned;
}

// Handoff triggers (sticky pin breaks):
enum HandoffTrigger {
  NODE_FAILURE,           // Node died mid-session
  NODE_OVERLOAD,          // Node exceeds 80% capacity
  EDUCATOR_OVERRIDE,      // Role 2 educator triggered model switch
  CAPABILITY_UPGRADE,     // Topic requires cloud model
}
```

**Handoff payload gap identified by C1 — add voidPassageState (V-C1-5):**

```typescript
// Addition to ModelHandoffPayload (DATA-MODELS.md):
// The receiving node must know if the student is in intentional descent,
// or it will miscalibrate Bloom level as student baseline.

voidPassageState: {
  active: boolean;
  enteredAt: ISO8601 | null;
  priorConfidenceScore: number;     // Bloom level before the drop began
  reorganizationDetected: boolean;
  turnsInVoid: number;
}

// Without this: receiving node sees low Bloom → targets too low → torus arc broken.
// With this: receiving node knows the descent is intentional → maintains arc.
```

**Maximum handoff latency:** Under 1 second on local mesh (payload transfer only — model always warm on homogeneous nodes). If node cold-loads: +10–15s. **Rule: model is never unloaded. phi3:mini at 2.3GB VRAM costs nothing to keep warm.**

### §2.3 — NAMZU-CORE in the Mesh

**Online context:** NAMZU-CORE participates as a mesh node IF it has GPU capability. If CPU-only: does not participate in real-time routing. CPU inference at 5–10 tok/s = 40–80s per turn. Incompatible with 8s ceiling.

**phi3:mini agent role quality on 3.8B parameters:**

| Agent | Quality | Notes |
|---|---|---|
| SOCRATES | ✅ Acceptable | Question generation at Bloom level — well within 3.8B capability |
| Router | ✅ Acceptable | Classification task; single collapsed call handles well |
| NOUS | ❌ Most degraded | Steel-manning requires sophisticated perspective-taking. 3.8B produces generic outputs. |
| HERMES-ECHO | ⚠️ Degraded | Synthesis is shallower. Transfer probe generation acceptable. |
| DELPHI | N/A | Source chain queries — not model inference. Claim-type classification is simple. |

**Recommendation for scale:** When quality matters, route NOUS calls to cloud API (Anthropic/etc.). SOCRATES and Router stay local on phi3:mini.

---

## V. WAIT_STATE TWO-PHASE PROTOCOL (V-C1-6)

**Critical distinction: WAIT_STATE serves two entirely different purposes.**

| Phase | Purpose | Who Controls the Clock | Rule |
|---|---|---|---|
| **Phase 1** | System processing time — pipeline generating response | System | Minimize. 8s ceiling. |
| **Phase 2** | Pedagogical silence — student thinking after question delivered | Student | Maximize (within limits). 8s rule suspended. |

**Phase 1 — System Processing UX:**

| Elapsed | Student Sees | Action |
|---|---|---|
| 0–2s | Nothing | Most responses complete here |
| 2–5s | Subtle typing indicator | Normal — visual feedback |
| 5–8s | "Taking a moment..." | Approaching ceiling |
| >8s | Pipeline violation | Log, attempt delivery or RECOVERY |

**Phase 2 — Pedagogical Silence Protocol:**

| Elapsed (after question delivered) | System Action |
|---|---|
| 0–5s | Nothing. Fast response accepted but flagged if <3s (surface engagement signal) |
| 5–60s | Nothing. Student is thinking. Leave them alone. |
| 60s | Gentle check-in: "Take your time — would a hint help?" (Not a timeout. Not a nudge toward the answer.) |
| 60s–5min | Student has options: respond, request hint, or pause session |
| 5min | Session enters pause state: "No rush. I'll be here when you're ready." No inference consumed. |
| 5min–35min | Pause state. Session open. No resources consumed. |
| 35min | Auto-save + clean termination. Student resumes from checkpoint. |

**Ultra-fast response flagging (<3s on Bloom L4+):**
Flag in `SessionBehavior.ultraFastResponseCount`. Does not block routing. Informs `AdaptiveParameters.engagementDepthSignal`. If consistent across turns: suggest longer wait time to student or reduce Bloom target. Not punitive — diagnostic.

**Latency budget per pipeline stage:**

| Stage | Budget | Status |
|---|---|---|
| Rule-based pre-routing | 20ms | ✅ |
| Collapsed inference call | 3,500ms | ✅ (after V-C1-1) |
| Agent response | 4,000ms | ✅ |
| Post-processing | 50ms | ✅ |
| Network overhead | 30ms | ✅ |
| **Standard turn total** | **7,600ms** | ✅ Under 8s |
| Probe turn | +0ms per-turn | ✅ (probe = extra turn, not extra latency) |

**8-second rule and WAIT_STATE:** Once system delivers its response, Phase 2 begins. The 8-second rule is suspended. No conflict.

**Latency tolerance thresholds (empirical basis):**
- <3s: Responsive. Student flow unbroken.
- 3–8s: Acceptable with visual indicator.
- 8–15s: Flow broken. Pedagogically harmful unless explicitly framed.
- >15s: Student assumes system failure. Trust damaged.

---

## VI. COLD START & BOOTSTRAP SEQUENCE (V-C1-7)

### §4.1 — Destructive Defaults (What Goes Wrong Without Calibration)

| Default | Breaks When | Consequence |
|---|---|---|
| Bloom target = L3 | Student is at L1 | SOCRATES questions unparseable. Frustration in 2 turns. |
| directInstructionRatio = 0.0 | Student needs definitions first | Same. No vocabulary = no Socratic engagement. |
| aporiaToleranceLevel = 'standard' | Student has high anxiety | Distress spiral. First impression = last impression. |
| engagementMode = VOLUNTARY_ACTIVE | Student is coerced | System misreads hostility as productive challenge. Spiral. |

### §4.2 — Minimum Intake Form (4 Fields)

```typescript
interface MinimumIntakeForm {
  // 1. Age or grade level → Bloom ceiling estimate + response archetype
  ageOrGrade: string;
  
  // 2. Topic/subject → concept domain routing (without this, SOCRATES has nothing to ask about)
  topicInterest: string;
  
  // 3. Self-rated comfort → initial Bloom target
  // "How comfortable are you with [topic]?"
  selfRatedComfort: 'new-to-me' | 'know-some' | 'know-it-well';
  
  // 4. Optional — early signal for directInstructionRatio + coercion detection
  // "How do you feel about being asked questions instead of being told answers?"
  // A student who says "I hate it" gives critical calibration data.
  questioningPreference?: 'love-it' | 'neutral' | 'hate-it';
}
```

### §4.3 — 3-Turn Bootstrap Sequence

**Turns 1–3 are calibration, not Socratic dialogue. They feel warmer, lower-stakes. Student is not yet in the torus — they are at the threshold.**

**Turn 1 — Diagnostic Probe at Bloom L2 (disguised as casual conversation):**
```
"What do you already know about [topic]? Tell me whatever comes to mind."
```
*Infers: vocabulary level, current Bloom depth, elaboration (engagement signal), confidence markers.*

**Turn 2 — Bloom Boundary Probe:**
Ask one question at estimated ceiling + 1 level. Student handles it (ceiling ≥ that) or doesn't (ceiling found). One question. Not a quiz.

**Turn 3 — First Real Socratic Turn.**
System now has: intake form + 2 behavioral turns. Calibrates:
- `bloomCeiling`: from Turn 2 response
- `directInstructionRatio`: 0.3 if vocabulary gaps detected, 0.0 if fluent
- `aporiaToleranceLevel`: 'standard' (default — overridden by session signals)
- `engagementMode`: inferred from Turn 1–2 patterns

**First deliberate aporia induction: NOT before Turn 5.** Relationship must be established first.

**Bootstrap mode vs. Socratic mode:** Bootstrap is conversational. Student does not feel tested. Shift to Socratic is gradual. Turn 3 is gentle. Turn 5+ is genuine Socratic arc.

---

## VII. VIDZUR-TERRA OFFLINE CONFIGURATION

### §5.1 — TERRA Agent Configuration (V-C1-8)

**Philosophy: One model call per student turn. Minimum viable Socratic arc.**

```
TERRA-ALETHEIA (merged: Router + SOCRATES + simplified NOUS)
  - Single phi3:mini instance, single inference call per turn
  - Routing embedded in prompt logic (not a separate call)
  - SOCRATES mode: Bloom-targeted question generation
  - NOUS mode: "acknowledge the reasoning before redirecting"
    (not a full steel-man — saves one inference call per misconception)
  - Bloom level tracking embedded in prompt state

TERRA-HERMES (degraded HERMES-ECHO)
  - Fires on void-passage signature (bloom_progression_velocity pattern)
  - Simplified synthesis: reflects student's key statements, names concept
  - NO transfer probe (saves one inference call; tradeoff: false positive risk)
  - Marks syntheses as 'UNVALIDATED' in local metrics (no educator to confirm)

TERRA-DELPHI (offline stub)
  - Claims classified as: SCIENTIFIC_FACTUAL, CULTURAL_LOCAL, CONTESTED
  - Queries local SQLite knowledge base (see §5.2)
  - Falls back to: "I don't have reliable information on that locally.
    Let's note that as a question to research when you have connectivity."
  - Honest about its limits. Does not confabulate.

PreRouting on TERRA:
  - P1 Safety: rule-based keyword match only (no model inference)
  - P2 Distress: rule-based pattern match on SessionBehavior
  - All other pre-routing: embedded in TERRA-ALETHEIA prompt
```

**TERRA latency contract:** 8-second ceiling is relaxed to **45 seconds** on CPU-only hardware.
UX: explicit "thinking" indicator, not a chat-style typing animation. Frame as deliberate — "formulating a good question" — not as system lag. Different expectation = different tolerance.

**With integrated GPU (GTX 1660/RTX 3060):** 15–30 tok/s → 7–13s per turn. Borderline acceptable. Closer to real-time conversation.

### §5.2 — TERRA Offline Knowledge Base (V-C1-10)

**Storage budget (realistic for low-end hardware with 8GB+ storage):**

| Component | Size |
|---|---|
| phi3:mini model (Q4) | ~2.2GB |
| Topic-filtered Wikidata (local concept domains only) | ~1GB |
| Curated concept library (JSON, curriculum scope) | ~200MB |
| Community elder knowledge (provisioned locally) | ~50MB |
| ALETHEIA app + local metrics SQLite | ~100MB |
| **Total** | **~3.5GB** |

**Community elder knowledge provisioning:**
Pre-loaded at device provisioning. Community members contribute local knowledge entries:
```json
{
  "claim": "...",
  "source": "Elder Name / Community Name",
  "domain": "local_ecology | cultural_practice | traditional_knowledge",
  "confidence": "community-verified | single-source",
  "date_added": "ISO8601"
}
```

**The provisioning ceremony** — when a TERRA device is prepared for a community — should include a session where community elders seed the local knowledge base. This is not merely technical provisioning. It is the convivial act of the community writing itself into its own educational tool. **This is SPANDA made manifest.**

### §5.3 — TERRA 17-Feature Degradation Manifest (V-C1-9)

| Feature | Full ALETHEIA | TERRA Status | Degradation Behavior |
|---|---|---|---|
| PreRoutingPipeline (7-level) | Full | ⚠️ Reduced | Safety (rule-based) + routing merged into single model call |
| SOCRATES | Full | ✅ Functional | Primary agent — no degradation |
| NOUS (steel-man) | Full separate call | ⚠️ Merged | Acknowledgment-before-redirect embedded in TERRA-ALETHEIA |
| HERMES-ECHO | Full + transfer probe | ⚠️ Degraded | Synthesis only, no transfer probe, marked UNVALIDATED |
| DELPHI | 5-tier online source chain | ⚠️ Offline stub | Local SQLite + honest "don't know" fallback |
| Router | Separate confidence-scored call | ✅ Merged | Embedded in TERRA-ALETHEIA prompt — no quality loss |
| Educator dashboard | Real-time web dashboard | ❌ TERRA-incompatible | No educator present in TERRA context |
| Model handoff | phi3:mini ↔ cloud | ❌ TERRA-incompatible | No network. Single model. No handoff needed. |
| Session-pinned versioning | Multi-version A/B testing | ⚠️ Simplified | Single version per device. Updates require physical access. |
| Metrics pipeline | Real-time + batch, external DB | ⚠️ Local-only | SQLite local store. Exported when connectivity restored. |
| LearnerProfile concurrent writes | Merge strategies | ✅ Not applicable | Single device, single session. No concurrency. |
| Void-passage instruments (full) | 3 independent models | ⚠️ Degraded | Bloom classifier + simplified heuristic (response length + novel vocab). No embedding model or NLI. |
| 8-second latency ceiling | Enforced | ⚠️ Relaxed to 45s | CPU inference. Different UX framing. |
| Context eviction | 12-turn selective retention | ✅ Functional | Same algorithm. Window reduced to 8 on very constrained devices. |
| Concurrent sessions | 10–20 (vLLM on 4090) | ❌ 1 session | Single device, single user. |
| YGGDRASIL mesh | Multi-node routing | ❌ TERRA-incompatible | Standalone device. |
| Community elder source tier | Tier 5 (online, lowest) | ✅ Tier 1 (local, highest) | Pre-provisioned, highest authority for local/cultural claims |

---

## VIII. EVALUATION — Metrics Operational Spec (V-C1-11)

### Real-time Metrics (< 30ms total, in-pipeline)

| Metric | Latency | Why Real-time |
|---|---|---|
| `frustrationIndex` | 10ms | Distress escalation check (P2) + educator dashboard |
| `engagementMode` | 10ms | Routing (P3) input |
| `currentBloomDepth` | 0ms additional | Embedded in collapsed inference call |
| `voidPassageActive` | 5ms | Determines if descent is intentional (critical for handoff payload) |
| `distressSignals` | 5ms | Safety-critical. P2 depends on this. |
| **Total** | **<30ms** | Does not require model inference. All computed from SessionBehavior. |

### Batch Metrics (end-of-session or nightly)

| Metric | Frequency | Why Batch |
|---|---|---|
| `bloom_progression_velocity` (full trajectory) | End of session | Full trajectory void-passage signature detection |
| `misconception_resolution_rate` | End of session | Requires comparing NOUS events against later data |
| `synthesis_validation_outcomes` | Per synthesis (async) | Outcome known only after probe response |
| `self_rating_correlation` | End of session | Student self-rating collected at session end |
| `conceptMastery` update to AdaptiveParameters | End of session | Merge rules from B1 |
| Cross-session aggregates (cohort Bloom velocity, curriculum misconception patterns) | Nightly | Multi-session data required |

### 5 Alert Thresholds

| Alert | Threshold | Rationale |
|---|---|---|
| **Aporia duration** | >3x per-concept baseline OR >2x per-student baseline | 2x global is too sensitive to concept difficulty variance. Concept-level and student-level split. |
| **Frustration index** | >0.7 on >10% of sessions per concept | frustrationIndex normalized 0.0–1.0. 10% threshold for early deployment; tighten to 5% at maturity. |
| **Bloom classifier calibration** | self_rating_correlation (r) < 0.5 | 0.5 is generous floor for self-report noise. Raise to 0.6 post-calibration improvements. |
| **Node inference degradation** | p99 > 6s on any mesh node | Leaves 2s headroom against 8s ceiling. Triggers: thermal throttle, VRAM fragmentation, competing processes. |
| **Node instability** | >3 handoffs per node per hour | Node is failing intermittently or overloaded. Reduce session assignment weight or take offline. |

### reorganization_flag Production Split (V-C1-12)

**Current specification (B1) requires 3 separate models:** sentence-transformers (embedding), spaCy (concept extraction), cross-encoder NLI (entailment). This is a research/evaluation instrument, not a production instrument.

```
Production path: 
  - Simplified single-heuristic flag: (response_length_delta > 20%) AND (novel_vocab_count > 2)
  - Fast. No additional models. Runs in <5ms.
  - Less accurate — higher false positive rate than the full instrument.
  - Acceptable for production routing decisions.

Research/evaluation path (batch, not inline):
  - Full 3-model pipeline runs end-of-session on CRITICAL turn pairs
  - Produces ground-truth labels for calibrating the production heuristic
  - On ATHELSTAN, CPU-resident. Does not compete with GPU inference.
  - Output feeds into METRICS-PIPELINE for periodic calibration runs.
```

---

## IX. EDUCATOR INTERFACE — WebSocket Fix (V-C1-13)

**B1 specified REST API for educator dashboard. C1 identifies this as wrong protocol.**

REST polling for a real-time monitoring dashboard produces: stale data between polls, missed flag events, UI lag. At 50+ concurrent sessions with one educator, unacceptable.

**Switch to WebSocket for all real-time events:**

```typescript
// Replace REST GET polling with WebSocket push

// Events pushed to educator dashboard via WebSocket:
enum DashboardEvent {
  SESSION_FLAGGED,           // New session added to priority queue (push immediately)
  FLAG_UPDATED,              // Flag urgency changed
  DISTRESS_ESCALATION,       // Immediate push — safety event
  SYNTHESIS_NEEDS_VALIDATION, // HERMES-ECHO flagged UNVALIDATED synthesis
  NODE_ALERT,                // Mesh alert (degradation, instability)
  SESSION_TERMINATED,        // Session ended (clean or RECOVERY)
}

// Educator actions remain REST POST (low frequency, confirmation required):
// POST /educator/sessions/:id/interrupt
// POST /educator/sessions/:id/validate
// POST /educator/sessions/:id/dismiss
// POST /educator/sessions/:id/bloom-override

// Dashboard data model:
// WebSocket pushes diffs (not full state).
// Client maintains local state, applies diffs.
// On reconnect: client requests full state snapshot via REST GET /educator/sessions
```

---

## X. DEPLOYMENT READINESS ASSESSMENT

### Current Status: READY FOR SINGLE-USER TESTING

**Can do (on ATHELSTAN with B1+C1 specs implemented):**
- Full state machine (INTAKE → ROUTING → AGENT_ACTIVE → WAIT_STATE → VALIDATION → SYNTHESIS → BRIDGE → INTAKE)
- 8-second latency contract (with V-C1-1 collapsed inference call)
- Real-time SessionBehavior tracking
- Distress/frustration signal detection
- HERMES-ECHO synthesis with transfer probes (extra turn, not extra per-turn latency)
- RECOVERY state (corrupted state → graceful student-facing message)

**Cannot yet do:**
- >1 concurrent session (needs vLLM — V-C1-2)
- YGGDRASIL mesh (nodes unbuilt)
- VIDZUR-TERRA configuration (unimplemented)
- Educator dashboard (no API/WebSocket built)
- Void-passage instruments (no independent embedding model)

### Three Changes to Reach READY FOR SMALL COHORT (10–50 students)

| # | Change | Why |
|---|---|---|
| 1 | **Migrate Ollama → vLLM on ATHELSTAN** | Only path to concurrent sessions. vLLM continuous batching = 10–20 sessions on RTX 4090. |
| 2 | **Build one YGGDRASIL node (HUGINN or MUNINN)** | Second inference endpoint doubles capacity to 20–40 concurrent sessions. Requires load-weighted routing (V-C1-4) + handoff protocol (V-B1-9 + V-C1-5). |
| 3 | **Deploy collapsed single-call pre-routing (V-C1-1)** | Required to hit 8s ceiling. Without it: 10s per turn. Pedagogical contract broken. |

### B1 Decisions That Create Scale Problems B1 Didn't Foresee

| Issue | B1 Decision | C1 Finding | Fix |
|---|---|---|---|
| reorganization_flag at scale | 3-model inline instrument | Too heavy for production. Runs on CPU alongside GPU inference. May exceed VRAM on smaller mesh nodes. | Production heuristic (inline) + research instrument (batch). V-C1-12. |
| Educator dashboard protocol | REST API | Wrong for real-time monitoring at scale. Stale data, missed events. | WebSocket push for events. V-C1-13. |
| Transfer probe latency | Separate model call | C1 resolves: probe = extra turn, not extra per-turn latency. No issue. | No fix needed — understanding clarified. |

---

## XI. MINIMUM VIABLE PROTOTYPE (V-C1-14)

**The smallest version of ALETHEIA that proves the toroidal arc works.**

```yaml
components:
  - phi3:mini via Ollama (operational ✅)
  - single_collapsed_prompt: "Router + Bloom classifier + SOCRATES"  # one call
  - session_behavior_tracking: "in-memory only, no persistence"
  - safety_check: "rule-based keyword match, 5ms"
  - hermes_echo: "second prompt mode in same model, no separate agent"
  - state_machine: "INTAKE → AGENT_ACTIVE → WAIT_STATE → SYNTHESIS → INTAKE (simplified)"
  - obsidian_export: "session note + concept nodes generated at synthesis"

excluded:
  - DELPHI (deferred)
  - NOUS (merged into SOCRATES prompt)
  - educator_dashboard (deferred)
  - metrics_pipeline (log to file only)
  - YGGDRASIL (deferred)
  - TERRA_configuration (deferred)
  - LearnerProfile_persistence (single session, in-memory only)

what_it_proves:
  "The toroidal arc works. One student, one session, one concept.
   Student enters → calibrated bootstrap → SOCRATES questions → aporia detected
   → HERMES-ECHO synthesizes → Bloom level demonstrated → Obsidian note generated.
   That is the test."

estimated_build_time: "2–3 days for a developer familiar with Ollama API"
```

### ATHELSTAN Benchmark (V-C1-15)

**Run before any implementation. Actual numbers override all estimates.**

```bash
# benchmark_phi3mini.sh — run on ATHELSTAN, record results

echo "=== phi3:mini ATHELSTAN Benchmark ==="
echo "Date: $(date)"
echo "GPU: RTX 4090"

# 1. Time to first token (TTFT)
echo "\n--- Test 1: Time to First Token ---"
time echo "What is photosynthesis?" | ollama run phi3:mini --verbose 2>&1 | head -5

# 2. Generation throughput — short response (~100 tokens)
echo "\n--- Test 2: Short Response (100 tokens) ---"
time echo "Explain photosynthesis in exactly 3 sentences." | ollama run phi3:mini

# 3. Generation throughput — Socratic question (~50 tokens)
echo "\n--- Test 3: SOCRATES Question Generation ---"
time echo "You are SOCRATES. Ask ONE Bloom Level 3 question about photosynthesis." | ollama run phi3:mini

# 4. Structured JSON output — collapsed pre-routing call
echo "\n--- Test 4: Collapsed Pre-Routing (JSON output, ~200 tokens) ---"
PROMPT='Given input "light energy becomes sugar" and concept "photosynthesis", 
respond ONLY in JSON: {"vocabulary_redirect_needed":bool, "agent_route":"SOCRATES|NOUS|HERMES_ECHO", 
"route_confidence":float, "bloom_classification":int, "distress_signal_detected":bool}'
time echo "$PROMPT" | ollama run phi3:mini

# 5. Concurrent request test (2 requests)
echo "\n--- Test 5: Simulated 2 Concurrent Requests ---"
(time echo "Question 1: What is photosynthesis?" | ollama run phi3:mini) &
(time echo "Question 2: What is osmosis?" | ollama run phi3:mini) &
wait

echo "\n=== Record tok/s from each test above ==="
echo "Target: >50 tok/s for single request to fit 8s latency budget"
```

---

## XII. NEXT OPUS SESSIONS

### Recommended Order: C2-BUILD first, then D1-SOCRATES

**Rationale (Opus C1 closing line):** *"A mediocre Socratic question in a working system generates more learning than a perfect question in a specification document. Iterate SOCRATES's prompts against real student responses."*

| Prompt | Focus | Why This Order |
|---|---|---|
| **C2-BUILD** | Implementation specification — file structure, prompt templates, Ollama API, state machine code, bootstrap sequence | Last specification step before code. Produces the vertical slice build plan. |
| **D1-SOCRATES** | Prompt engineering — what makes a Socratic question productive vs. merely interrogative | Quality iteration on a working system. Real student response data available by D1. |

---

*VIDZUR-EDU · AUM136 · C1-DEPLOY Integration Log v1.0 · 2026-03-08*
*"The gap between one student and a thousand is purely operational — and it's solvable." — Opus C1*
*Cross-reference: OPUS-C1-DEPLOY, B1-INTEGRATION-LOG, DEPLOYMENT-ARCHITECTURE.md, TERRA-AGENT-CONFIG.md*
