# CONCEPTID-SCHEMA
**Date:** 2026-03-09
**Status:** ACTIVE
**Operator:** AUM136
**Session:** S-003
**Vault location:** 02-ARCHITECTURE/

---

## What Is a ConceptID?

A ConceptID is a dot-notation string that uniquely identifies a single learnable concept in the ALETHEIA knowledge graph. It is the spine of the student's `concept_map` — every learning interaction is tagged to one.

**Type definition (from `types.ts`):**
```typescript
export type ConceptID = string; // e.g., "physics.newton.first_law"
```

---

## Schema Format

```
[domain].[subdomain].[concept]
```

All segments are **lowercase**, **snake_case**, **no spaces**, separated by dots.

| Segment | Required | Description |
|---|---|---|
| `domain` | YES | Top-level subject area |
| `subdomain` | YES | Branch within the domain |
| `concept` | YES | The specific learnable idea |
| `[qualifier]` | optional | Disambiguates if needed (4th segment max) |

**Max depth:** 4 segments. If you need a 5th, your concept is too granular — split it.

---

## Canonical Domains

| Domain | Covers |
|---|---|
| `physics` | Classical mechanics, thermodynamics, electromagnetism, quantum |
| `chemistry` | Atomic structure, reactions, organic, biochemistry |
| `biology` | Cell biology, genetics, ecology, evolution, anatomy |
| `mathematics` | Arithmetic, algebra, geometry, calculus, statistics |
| `history` | World history, civilisations, events, figures |
| `philosophy` | Logic, ethics, epistemology, metaphysics |
| `linguistics` | Grammar, semantics, phonology, language families |
| `survival` | Fire, shelter, water, navigation, first aid, food |
| `meta` | Cross-domain concepts (reasoning, Bloom levels, learning itself) |

> New domains must be added here before use. Do not invent domains mid-session.

---

## MisconceptionID Format

Misconceptions follow the same schema but are prefixed with `mc.`:

```
mc.[domain].[subdomain].[misconception]
```

**Example:** `mc.physics.gravity.only_pulls_down`

---

## Examples

| ConceptID | Meaning |
|---|---|
| `physics.newton.first_law` | Newton's First Law of Motion |
| `physics.thermodynamics.entropy` | Entropy and disorder |
| `biology.genetics.dominant_recessive` | Dominant vs. recessive alleles |
| `mathematics.algebra.quadratic_formula` | The quadratic formula |
| `philosophy.logic.modus_ponens` | Modus ponens argument form |
| `survival.water.purification.boiling` | Water purification via boiling (4-segment) |
| `meta.bloom.apply` | Bloom's Apply level as a concept |

---

## Rules

1. **All lowercase.** `Physics.Newton.FirstLaw` is invalid.
2. **Snake_case within segments.** `first_law` not `firstlaw` or `first-law`.
3. **No abbreviations** unless universally understood (e.g., `dna` is acceptable).
4. **Atomic concepts only.** A ConceptID maps to one idea a student can either know or not know. "All of physics" is not a ConceptID.
5. **Stable once minted.** Do not rename a ConceptID after it appears in any StudentProfile's `concept_map` — you will break history.
6. **New concepts go in the CONCEPTID-SCHEMA folder in Drive** before being used in code or prompts.
7. **Misconceptions are separate IDs** — never tag a misconception as the active `concept_id`. Use `misconception_id` fields for those.

---

## Who Mints New ConceptIDs?

During MVP: AUM136 (you) manually, by adding to the examples list above.

Post-MVP: SKILL-LOGOS-001 (ConceptID mapping skill) handles automated proposal + human approval.

---

## Open Questions

- [ ] Should `survival` domain be split into `survival.wilderness` and `survival.urban`?
- [ ] Do we need a versioned concept ontology file (a full tree), or is the flat ID list sufficient for MVP?
- [ ] Cross-cultural concept bridging (LOGOS): does a ConceptID represent a universal concept or a culturally-situated one?

---

## Source

- `types.ts` — `ConceptID`, `MisconceptionID`, `ConceptNode`, `StudentProfile.concept_map`
- ARIADNE S-003 Gap Report — ConceptID listed as critical undocumented architecture
- OPUS-07 — SKILL-LOGOS-001 (ConceptID mapping and cross-cultural bridge building)
