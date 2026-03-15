# 04-AI-STACK
### VIDZUR AI Architecture Overview

---

## The Pipeline

```
ALETHEIA (router/orchestrator)
    │
    ├── SOCRATES     → Questions only, Bloom-leveled, escape-hatch aware
    ├── NOUS         → Error classifier + steel-man by error type
    ├── HERMES-ECHO  → Insight validator + synthesis + bridge
    └── DELPHI       → Oracle/cross-reference (async, post-response)
```

**Middleware (pre-routing):**
- `VocabularyRedirect` → fires before agents, not an agent

## Agent Roles

| Agent | Function | Never Does |
|---|---|---|
| SOCRATES | Questions only — all Bloom levels | Gives answers |
| NOUS | Steel-mans errors by type | Creates humiliation |
| HERMES-ECHO | Synthesizes insight at threshold | Introduces new information |
| DELPHI | Cross-references post-response | Blocks pipeline (async only) |

## NOUS Error Taxonomy

| Error Type | Steel-Man Strategy |
|---|---|
| `factual` | Affirm reasoning, question the specific fact |
| `conceptual` | Find partial truth, create productive dissonance |
| `reasoning` | Affirm premises, question inference step |
| `productive_misconception` | Validate intelligence, introduce counterexample |

## Model Adapters

| Adapter | Model | Context | Use |
|---|---|---|---|
| OllamaAdapter | phi3:mini | ~4k tokens | Local dev (NAMZU-CORE) |
| AnthropicAdapter | claude-sonnet | 200k tokens | Cloud fallback |

## NAMZU-CORE

Ollama phi3:mini running on ATHELSTAN. Operational ✅

---

## Key Configuration Constants

```typescript
ROUTING_CONFIDENCE_THRESHOLD = 0.6   // below → fallback to SOCRATES
MAX_QUESTIONS_PER_CONCEPT = 12        // Socratic loop escape hatch
CONTEXT_WINDOW_TURNS = 12             // sliding window for phi3:mini
WAIT_STATE_BLOOM_THRESHOLD = 4        // fires after Bloom 4+ questions
```

---

## State Machine

```
INTAKE → ROUTING → AGENT_ACTIVE → VALIDATION → SYNTHESIS → BRIDGE → INTAKE
                                ↘ WAIT (silence state) ↗
                         (any state) → INTERRUPTED → ROUTING
                         (any state) → TERMINATED
```

Illegal transitions throw `StateMachineError`.

---

*Implementation: `01-VIDZUR-EDU/src/`*
*See also: 06-OPERATIONS/Improvements.md (pending items), 01-VIDZUR-EDU/mods/MOD_DELPHI_SOURCES.md, 01-VIDZUR-EDU/mods/MOD_VOCAB_REDIRECT.md*
