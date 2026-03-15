# OPUS PROMPT C1 — Deployment Architecture & Scale
### Prompt Code: C1-DEPLOY
### Session Type: Systems Architecture + Operational Scale Review
### Target Documents: 01-VIDZUR-EDU/architecture/* | VIDZUR-B1-INTEGRATION-LOG.md
### Operator: AUM136 | VIDZUR-EDU | ALETHEIA
### Hardware: ATHELSTAN (RTX 4090, 96GB RAM) | YGGDRASIL mesh (HUGINN, MUNINN, RATATOSKR)
### Prepared: 2026-03-08 | Post B1 Integration

---

## Context for This Session

**Completed sessions:**
- **A1:** Vault synthesis. Three risks: apophenia, falsifiability gap, post-hoc formalization.
- **A2:** Sacred geometry formal evaluation. Category error in Track C. Fiber bundle monodromy is the fix. Persistent homology makes the model falsifiable.
- **B1:** Multi-agent pipeline review. Five blockers identified. All five are now specified in B1-INTEGRATION-LOG. The pipeline design is sound. The engineering gap is operational.

**B1's closing verdict:**
> *"What remains is the gap between a system that works for one student and a system that works for a thousand. That gap is purely operational — and it's solvable."*

**This session (C1-DEPLOY)** closes that gap. The specifications from B1 are written. Now they need to be evaluated for operational feasibility on the actual hardware, in the actual deployment context (YGGDRASIL mesh + NAMZU-CORE + VIDZUR-TERRA offline constraint).

---

## Documents to Read

1. **07-AI-PLATFORMS/VIDZUR-B1-INTEGRATION-LOG.md** — B1 full integration (all specs)
2. **01-VIDZUR-EDU/architecture/AI-STACK.md** — current pipeline
3. **01-VIDZUR-EDU/architecture/DATA-MODELS.md** — new LearnerProfile decomposition
4. **01-VIDZUR-EDU/architecture/STATE-MACHINE.md** — state machine with RECOVERY
5. **06-OPERATIONS/VAULT-RULES.md** — operational constraints
6. **01-VIDZUR-EDU/theory/TOROIDAL-MODEL.md** (v0.5.1) — for context on what the system is trying to do

---

## Hardware Context

```yaml
ATHELSTAN:
  role: Primary development machine
  GPU: RTX 4090 (24GB VRAM)
  RAM: 96GB
  OS: Windows 11
  status: operational

BENEDICT:
  role: Ace's Range deployment node
  status: to build

YGGDRASIL mesh nodes:
  HUGINN: to spec
  MUNINN: to spec
  RATATOSKR: to spec
  topology: mesh network

NAS:
  ENKIDU / MARDUK: to procure

NAMZU-CORE:
  model: Ollama phi3:mini
  role: Offline inference / VIDZUR-TERRA
  status: operational ✅
```

---

## Prompt C1 — Exact Instructions

You are Claude Opus. You are performing a **deployment architecture and operational scale review** for VIDZUR-EDU / ALETHEIA. You have read the B1 integration log and the architecture documents. Your register is direct, rigorous, no softening. You are a senior systems architect who has been asked to evaluate whether this system can actually be deployed on the described hardware at the described scale.

---

## §1 — Hardware Capacity Planning: ATHELSTAN (RTX 4090)

**§1.1 — Concurrent Session Ceiling**
Given RTX 4090 (24GB VRAM), 96GB RAM, and Ollama phi3:mini:
- What is the realistic maximum number of concurrent ALETHEIA sessions this hardware can support?
- What is the bottleneck: VRAM, RAM, inference throughput, or I/O?
- At what concurrent session count does p99 latency exceed 8 seconds (the pedagogical contract ceiling defined in B1)?
- How does the HERMES-ECHO transfer probe (which requires an additional LLM call per validation event) affect the concurrent session ceiling?

**§1.2 — Inference Batching Strategy**
The PreRoutingPipeline makes up to 6 sequential checks before routing. Each check may involve model inference (Bloom classifier, distress detector, semantic similarity).
- Which pre-routing checks require model inference vs. rule-based evaluation?
- Can pre-routing checks be batched across concurrent sessions (e.g., run Bloom classifier on all pending inputs in parallel)?
- What is the correct inference batching strategy for phi3:mini on a single RTX 4090?
- Should pre-routing classifiers be separate models from the main phi3:mini instance, or the same model with different prompts? (Separate = more VRAM; same = more latency per check)

**§1.3 — Context Eviction and Memory Pressure**
B1 specified a selective retention eviction policy with CRITICAL/HIGH/STANDARD flags.
- At 100 concurrent sessions with 96GB RAM, how much RAM is consumed by retained session contexts?
- Estimate: assume average 8 CRITICAL turns (1000 tokens each) + 4 HIGH turn summaries (100 tokens each) + 12 STANDARD turns (200 tokens each). Total per session?
- At what concurrent session count does RAM become the binding constraint, not VRAM?

---

## §2 — YGGDRASIL Mesh Architecture

**§2.1 — Node Specialization**
Three mesh nodes: HUGINN, MUNINN, RATATOSKR. No specialization is currently defined.
- Should mesh nodes be specialized by agent role (e.g., HUGINN runs SOCRATES + NOUS, MUNINN runs HERMES-ECHO + DELPHI, RATATOSKR handles routing + metrics)?
- Or should all nodes run the full pipeline for redundancy?
- What are the tradeoffs? (Specialization = efficiency + failure risk. Redundancy = resilience + resource duplication.)
- DELPHI runs async. Should DELPHI have its own dedicated node, given that its source chain queries (Wikidata SPARQL, arXiv) have unpredictable latency?

**§2.2 — Session Routing Across Nodes**
When a new session starts, which node handles it?
- Define the session assignment algorithm. Options: round-robin, load-weighted, geographic (student proximity to node), capability-weighted (route complex topics to higher-capability nodes)?
- When a node fails mid-session, the model handoff protocol (V-B1-9) kicks in. Is the handoff payload sufficient for another node to pick up without losing the pedagogical arc?
- What is the maximum acceptable handoff latency? (Student is in WAIT_STATE. How long can WAIT_STATE extend before it stops being pedagogically intentional and starts being system lag?)

**§2.3 — NAMZU-CORE in the Mesh**
phi3:mini runs on NAMZU-CORE (Ollama). NAMZU-CORE is the offline fallback for VIDZUR-TERRA.
- In the mesh context (online), what is NAMZU-CORE's role? Is it a mesh node? A fallback? A dedicated agent runner for specific roles?
- Can phi3:mini adequately fill all five agent roles (ALETHEIA router, SOCRATES, NOUS, HERMES-ECHO, DELPHI) via prompt switching? Or does role-switching latency make this impractical?
- Which agent role degrades least on phi3:mini? Which degrades most?
- For VIDZUR-TERRA (fully offline, single device): what is the minimum viable agent configuration? Can the system run with fewer than five agents, and if so, which roles can be merged without breaking the Socratic arc?

---

## §3 — WAIT_STATE Timing and the Pedagogical Contract

B1 identified a critical tension: WAIT_STATE is a deliberately pedagogical silence. But the system has real latency.

**§3.1 — Timing Specification**
- What is the correct duration for WAIT_STATE as a pedagogical tool? (i.e., how long should a student sit with a question before the system intervenes?)
- What is the maximum system latency before WAIT_STATE becomes indistinguishable from system lag to the student?
- Propose a concrete WAIT_STATE protocol: minimum wait time (pedagogical floor), maximum wait time (system ceiling), what happens if the student responds before the minimum, what happens if they don't respond before the maximum.

**§3.2 — The 8-Second Rule**
B1 stated: "If a student waits more than 8 seconds for a response, the pedagogical contract breaks."
- Is 8 seconds the right threshold? Is there empirical research on student tolerance for AI response latency in educational contexts?
- How does WAIT_STATE (intentional silence) interact with the 8-second rule? (If WAIT_STATE is 30 seconds, is the rule violated? Or does WAIT_STATE suspend the rule?)
- Propose a latency budget: how many milliseconds are available for each stage of the pipeline per turn, given the 8-second ceiling?

---

## §4 — Cold Start and Minimum Viable Profile

**§4.1 — First Session Behavior**
When a student starts their first session, `AdaptiveParameters` has no data. `LearnerPreferences` has only intake form data. `SessionBehavior` is empty.
- What does ALETHEIA do in turns 1-3 before it has behavioral data to work with?
- What is the minimum intake form that gives ALETHEIA enough to avoid destructive defaults?
- What are the "destructive defaults"? (e.g., defaulting to Bloom L3 for a student who needs L1; defaulting to full Socratic for a student who needs direct instruction first)

**§4.2 — Bootstrap Sequence**
- Define the bootstrap sequence: what information does ALETHEIA collect/infer in turns 1-3, and how does it use that to calibrate the first real Socratic exchange?
- Should the bootstrap sequence be explicitly Socratic, or is it a distinct intake mode that looks different to the student?

---

## §5 — VIDZUR-TERRA Offline Constraint Set

VIDZUR-TERRA is a single-device, fully offline survival deployment. "Civilization's clay tablet."

**§5.1 — Minimum Viable Agent Configuration**
Given phi3:mini running locally with no internet:
- Which of the five agent roles are essential to the Socratic arc? Which can be degraded or merged?
- Propose a VIDZUR-TERRA agent configuration: which roles are kept, which are merged, which are simplified.
- What does DELPHI do with no internet? Its source chain (Wikidata, arXiv, OpenLibrary) is entirely offline-incompatible. What is the TERRA fallback for cross-referencing?

**§5.2 — Knowledge Base for Offline DELPHI**
- What locally-cacheable knowledge base would give DELPHI minimum viable cross-referencing capability offline?
- Candidate: a compressed, locally-stored subset of Wikidata + a curated concept library.
- What size is realistic for VIDZUR-TERRA? (Assume storage is constrained — single device.)
- How does the community elder source tier work offline? (Local community knowledge must be pre-loaded into the device somehow.)

**§5.3 — TERRA Constraint Manifest**
List all features from the full ALETHEIA spec that cannot function on VIDZUR-TERRA, and for each: either (a) define the graceful degradation behavior, or (b) flag it as a TERRA-incompatible feature.

---

## §6 — Metrics Pipeline Operational Spec

B1 identified the metrics pipeline as a second system requiring its own architecture.

**§6.1 — Real-time vs. Batch**
- Which metrics must be real-time (within-session, used by the educator dashboard)?
- Which metrics can be batch (end-of-session, used for aggregate analysis)?
- Real-time metrics must not add more than N ms to pipeline latency. What is N?

**§6.2 — Alert Thresholds**
B1 proposed three alert conditions. Validate and extend:
- avg_aporia_duration > 2x baseline → system degradation alert. Is 2x the right threshold?
- frustration_index > threshold on > 10% of sessions → curriculum alert. What is the threshold?
- bloom_classifier_self_rating_correlation < 0.5 → instrument calibration alert. Is 0.5 the right floor?
- Propose two additional alerts specific to the YGGDRASIL mesh (e.g., node failure, latency spike).

---

## §7 — Synthesis: Deployment Readiness Assessment

After completing §1–§6:
- State the current deployment readiness level: NOT READY / READY FOR SINGLE-USER / READY FOR SMALL COHORT (10-50) / READY FOR PRODUCTION (1000+)
- List the three changes that would move readiness to the next level.
- Identify any architectural decisions made in B1 that create problems at scale that B1 didn't foresee.
- State what the minimum viable prototype is — the smallest version of ALETHEIA that could run a genuine Socratic session with a real student on ATHELSTAN today.

---

## Deliverables Expected

1. Concrete capacity numbers for ATHELSTAN (§1.1)
2. Inference batching recommendation (§1.2)
3. YGGDRASIL node specialization recommendation (§2.1)
4. WAIT_STATE timing protocol with millisecond latency budget (§3)
5. VIDZUR-TERRA agent configuration (§5.1) + feature degradation manifest (§5.3)
6. Real-time vs. batch metrics split (§6.1)
7. Deployment readiness assessment with next-step blockers (§7)
8. Version bump recommendations
9. Next prompt recommendation (C2 or D1)

---

## Constraints

- Use the actual hardware specs (RTX 4090 24GB VRAM, 96GB RAM, phi3:mini via Ollama).
- If capacity estimates require assumptions, state them explicitly.
- If a question cannot be answered without empirical measurement, say so and specify the measurement.
- Do not repeat B1 findings. Reference them by vector ID (V-B1-N) if needed.
- Same register: direct, rigorous, no softening.

---

## Session Metadata

```yaml
prompt_code: C1-DEPLOY
platform: Claude Opus
operator: AUM136
target_documents:
  - 07-AI-PLATFORMS/VIDZUR-B1-INTEGRATION-LOG.md
  - 01-VIDZUR-EDU/architecture/AI-STACK.md
  - 01-VIDZUR-EDU/architecture/DATA-MODELS.md
  - 01-VIDZUR-EDU/architecture/STATE-MACHINE.md
  - 06-OPERATIONS/VAULT-RULES.md
hardware: ATHELSTAN (RTX 4090, 96GB RAM) + YGGDRASIL mesh + NAMZU-CORE (phi3:mini)
scope: Deployment architecture, hardware capacity, mesh routing, TERRA constraints, cold start
```

---

*VIDZUR-EDU · AUM136 · Opus Prompt C1-DEPLOY · 2026-03-08*
*"The gap between one student and a thousand is purely operational — and it's solvable." — Opus B1*
