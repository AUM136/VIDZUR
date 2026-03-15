# MOD_VOCAB_REDIRECT
### Route: `01-VIDZUR-EDU/src/middleware/vocabulary-redirect.ts`
### Status: CONFIRMED CORRECT LOCATION — not an agent ✅

---

## Architecture Decision

VocabularyRedirect is **middleware**, not an agent. This distinction is non-trivial.

**Why it's middleware:**
- It fires *before* routing, not after
- It does not produce a pedagogical response
- It does not hold session state
- It does not have a BloomLevel or ConceptID
- It intercepts the message before the AgentMessage protocol is instantiated

If VocabularyRedirect were an agent, it would need to win the routing race and be scored by the Router — which would create a chicken-and-egg problem (you need to understand the student's vocabulary to route, but routing happens before vocabulary is assessed).

**File location:** `01-VIDZUR-EDU/src/middleware/vocabulary-redirect.ts`
**Called by:** `aletheia.ts` pipeline, before `router.ts`
**Triggers:** vocabulary confusion signals in raw student input

---

## What It Does

1. Intercepts raw student text before routing
2. Checks for vocabulary confusion signals:
   - "what does X mean"
   - "what is X" (when X is a domain term, not a subject question)
   - "I don't know what X means"
   - "never heard of X"
3. If triggered AND student is at Bloom Level 1 AND concept has zero mastery confidence:
   - Flags message as `requires_direct_instruction: true`
   - Routes to a brief direct explanation before Socratic mode resumes
4. If not triggered: passes message through unchanged

---

## Relation to Direct Instruction Escape Hatch

`01-VIDZUR-EDU/theory/TOROIDAL-MODEL.md` Section XI.1 documents the escape hatch logic. The `requiresDirectInstruction()` function in `router.ts` and VocabularyRedirect work together:

- VocabularyRedirect: fires first, intercepts at the input level
- `requiresDirectInstruction()`: fires at the routing level, confirms the flag
- SOCRATES: receives the flag and yields to a direct definition before resuming

---

## Cross-References
- `01-VIDZUR-EDU/src/middleware/vocabulary-redirect.ts` — implementation
- `01-VIDZUR-EDU/src/router/router.ts` — `requiresDirectInstruction()` function
- `01-VIDZUR-EDU/theory/TOROIDAL-MODEL.md` Section XI.1 — Direct instruction escape hatch documentation
