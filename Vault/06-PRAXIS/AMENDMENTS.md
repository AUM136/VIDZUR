# Improvements
### Accumulated from all sessions — v1 through v4
### Living document — add as items emerge

---

## Completed (V1 → V4)

- [x] Decompose ALETHEIA god-object → Router + SessionManager + ProfileService
- [x] Enforce state machine (StateMachineError on illegal transitions)
- [x] AgentMessage typed protocol
- [x] NOUS error taxonomy (factual / conceptual / reasoning / productive_misconception)
- [x] DELPHI made async (never blocks pipeline)
- [x] ModelAdapter abstraction (swap Ollama/Anthropic without rewriting agents)
- [x] VocabularyRedirect as middleware (not agent, fires pre-routing)
- [x] WAIT_STATE added to state machine (Rowe wait-time research, Bloom 4+ trigger)
- [x] Direct instruction escape hatch (router.ts + SOCRATES)
- [x] Adversarial testing framework (table in 01-VIDZUR-EDU/theory/TOROIDAL-MODEL.md)
- [x] DELPHI source chain → Wikidata SPARQL / arXiv / OpenLibrary / model / community elder
- [x] Khan Academy API documented as deprecated, CK-12 noted as replacement
- [x] SACRED-GEOMETRY three-track structure (A=extracted, B=speculative, C=mathematical)
- [x] ℤ₂ topological invariant for learning paths defined and computable
- [x] SPANDA-THEORY at primary source level (Vasugupta, Kṣemarāja)
- [x] TOROIDAL-MODEL: Freire foundational, McLuhan/Eisenstein, convivial emphasis, double-slit corrected, Gollwitzer implementation intentions
- [x] WORLD-CULTURE: 6 traditions, cultural modes neutral by default, Tier 5 protocol
- [x] Varela/Thompson/Rosch enactivism added to citations
- [x] LOGOS series structure (4 books, Opus proposal)
- [x] SACRED-GEOMETRY-STEELMAN: NOUS applied to framework, 3 falsifiable predictions
- [x] AI-CONSULTATION-PROMPTS file (10 prompts, 4 sets, separate from vault)
- [x] V4 Obsidian-mirrored vault structure (01-08 folders + root theory notes)

---

## Pending — Engineering

- [ ] **Vertical slice prototype:** Router → SOCRATES → SessionManager → one concept → phi3:mini (NAMZU-CORE)
- [ ] Pre-register evaluation metrics *before* first session data is collected
- [ ] HERMES-ECHO pratyabhijñā confirmation: check if student insight traces to their own earlier language
- [ ] Frustration detection: distinguish aporia signals from unproductive confusion (`aporia_signals` struct)
- [ ] Behavioral consistency check for adversarial input (systematic vs. escalating patterns)
- [ ] Community elder T5 submission interface (what does the mesh node operator workflow look like?)
- [ ] CK-12 API integration for concept domain scaffolding (replaces Khan)

---

## Pending — Theory

- [ ] Sacred geometry Track C continued: define charge-conjugation analog for learning (does NOUS perform CPT?)
- [ ] Pre-register three falsifiable predictions (09-SACRED-GEOMETRY/SACRED-GEOMETRY-STEELMAN.md Section II) before session data
- [ ] Enactivism bridge: does Varela's autopoiesis model the Socratic AI formally? (SPANDA-THEORY + Varela)
- [ ] Bloom's 6 levels and combinatorial structure: is 6 load-bearing or coincidental?
- [ ] Oral-tradition mode specification for VIDZUR-TERRA
- [ ] Intersubjectivity/group learning architecture (flag: dyadic assumption not permanent)
- [ ] LOGOS Book 1 sample chapter: Ch 2 SPANDA-as-experience, 5,000 words

---

## Pending — LOGOS

- [ ] Conversation log tagging system (concept / book / layer)
- [ ] Book 1 sample chapter (Ch 2 recommended)
- [ ] Book 1 full outline with one-paragraph chapter summaries
- [ ] First real ALETHEIA session transcript (feeds Book 1 Ch 9 and Book 2 primary material)

---

## Read Queue

- [ ] Varela, Thompson & Rosch (1991) *The Embodied Mind* — enactivism, autopoiesis
- [ ] Thompson (2007) *Mind in Life* — extended enactivism
- [ ] Nishida (1990) *An Inquiry into the Good* — Zen/Buddhist philosophical tradition
- [ ] Anzaldúa (1987) *Borderlands / La Frontera* — threshold theory, nepantla
- [ ] Goff (2019) *Galileo's Error* — panpsychism rigorously argued
- [ ] Tononi (2008) IIT paper — mathematical framework for consciousness
- [ ] Alicea (2012) arXiv:1202.1293 — Majorana in condensed matter (Track C)
- [ ] Kitaev (2009) arXiv:0901.2686 — topological classification (Track C)
- [ ] Meadows (2008) *Thinking in Systems* — for Book 4 modeling

---

## 2026-03-07 — V5 Session Log

### COMPLETED THIS SESSION

**Vault restructure (V4 → V5):**
- [x] 9 clean numbered folders — no loose files at root
- [x] Theory docs moved to `01-VIDZUR-EDU/theory/`
- [x] MOD notes moved to `01-VIDZUR-EDU/mods/`
- [x] Sacred geometry elevated to `09-SACRED-GEOMETRY/` (its own folder)
- [x] All cross-references updated to new vault-relative paths
- [x] `06-OPERATIONS/VAULT-RULES.md` created — 10 rules, AI platform guide, version protocol

**Opus A1 critique fully integrated:**
- [x] `TOROIDAL-MODEL.md` v0.4.0 → v0.5.0 (+246 lines, §XIII–XX)
  - §XIII: Void-passage 3-condition criterion + Kapur bridge
  - §XIV: Individual differences — LearnerProfile struct, aporia_tolerance, affect literature
  - §XV: Three educator roles — context setter, torus monitor, bridge builder
  - §XVI: Theory of refusal — EngagementMode enum, coercion handling
  - §XVII: System limits table — physical skills, tacit knowledge, affect, emergencies
  - §XVIII: Alignment override protocol — `checkAlignmentOverride()`, 5 override conditions
  - §XIX: Schema theory bridge — pratyabhijñā ↔ Rumelhart, testable
  - §XX: Full updated pre-emptions table (supersedes §XII)
- [x] `WORLD-CULTURE.md` v0.4.0 → v0.4.1
  - Co-theorist model vs consultant acknowledgment
  - Illich tension named explicitly (3 responses)
  - Universalism delimited to one powerful mode among many
- [x] `CITATIONS.md` v0.3.0 → v0.4.0
  - Affect in learning: Beilock, Pekrun, Immordino-Yang & Damasio
  - Schema theory: Rumelhart, Chi et al.
  - Alignment: Krakovna et al. (specification gaming)
  - Updated read queue

**AI readability fix:**
- [x] `06-OPERATIONS/build/convert_to_gdocs.py` — converts all .md + .ts → .docx
- [x] `06-OPERATIONS/build/gdocs_export/` — 43 .docx files, Drive-ready
- [x] Google Drive setup instructions in VAULT-RULES.md Rule 9
- [x] `07-AI-PLATFORMS/OPUS-A1-SYNTHESIS-2026-03-07.md` — session log + next-Opus orientation block

### PENDING — NEXT SESSION

**Immediate:**
- [x] Upload `gdocs_export/` to Google Drive (manual step on ATHELSTAN)
- [x] Enable "Convert uploads" in Google Drive settings
- [x] Run Opus A2 or next prompt code using `07-AI-PLATFORMS/prompts/AI-CONSULTATION-PROMPTS.md`

**Short-term:**
- [ ] Build vertical slice: Router → SOCRATES → SessionManager against one concept in phi3:mini
- [x] Pre-register evaluation metrics before first session data
- [ ] Add `LearnerProfile` struct to `src/core/types.ts` (TOROIDAL-MODEL §XIV)
- [ ] Add `checkAlignmentOverride()` to `src/router/router.ts` (TOROIDAL-MODEL §XVIII)
- [ ] Add `EngagementMode` enum to `src/core/types.ts` (TOROIDAL-MODEL §XVI)

**Medium-term:**
- [ ] LOGOS Book 1 sample chapter: Ch 2 SPANDA-as-experience, 5,000 words
- [ ] Sacred geometry Track C continued: define charge-conjugation analog for learning
- [ ] Pre-register three falsifiable predictions (SACRED-GEOMETRY-STEELMAN.md)
- [ ] Oral-tradition mode specification for VIDZUR-TERRA
- [ ] Kashmir Shaivism co-theorist outreach (Sanderson, Muller-Ortega, Muktabodha)
- [ ] Conversation log tagging system for Book 2 primary material

**Read queue (priority order):**
1. Pekrun (2006) — Affect theory, control-value
2. Immordino-Yang & Damasio (2007) — Emotion + cognition
3. Beilock (2011) — Anxiety, choking
4. Varela, Thompson, Rosch (1991) — Embodied Mind
5. Alicea (2012) arXiv:1202.1293 — Track C math
6. Kitaev (2009) arXiv:0901.2686 — Track C math
