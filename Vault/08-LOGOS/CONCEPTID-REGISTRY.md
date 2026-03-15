# CONCEPTID REGISTRY
### Canonical registry of assigned ConceptIDs in VIDZUR
_Format: `domain.subdomain.concept` · Updated: 2026-03-11_

---

## Format Reference

```
domain.subdomain.concept

domain     = top-level knowledge area (lowercase, single word)
subdomain  = specific branch within domain
concept    = the specific idea or fact

Examples:
  physics.mechanics.newtons_first_law
  survival.water.filtration_methods
  history.rome.fall_476ce
```

**Rules:**
- All lowercase
- Underscores within segments, dots between segments
- No spaces, no hyphens
- Concept should be specific enough to be unambiguous
- One ConceptID per atomic idea — don't bundle two concepts into one ID

---

## REGISTERED CONCEPTIDS

### PHYSICS

| ConceptID | Name | Description |
|---|---|---|
| `physics.mechanics.newtons_first_law` | Newton's First Law | Objects in motion stay in motion unless acted upon by an external force |
| `physics.mechanics.newtons_second_law` | Newton's Second Law | F = ma — force equals mass times acceleration |
| `physics.mechanics.newtons_third_law` | Newton's Third Law | Every action has an equal and opposite reaction |
| `physics.thermodynamics.entropy` | Entropy | Tendency of systems toward disorder; second law of thermodynamics |
| `physics.electromagnetism.ohms_law` | Ohm's Law | V = IR — voltage equals current times resistance |

---

### MATHEMATICS

| ConceptID | Name | Description |
|---|---|---|
| `mathematics.geometry.pythagorean_theorem` | Pythagorean Theorem | a² + b² = c² for right triangles |
| `mathematics.calculus.derivative_definition` | Derivative | Rate of change of a function at a point |
| `mathematics.logic.modus_ponens` | Modus Ponens | If P→Q and P, then Q |
| `mathematics.statistics.normal_distribution` | Normal Distribution | Bell curve — symmetric distribution around mean |
| `mathematics.number_theory.prime_definition` | Prime Number | Integer greater than 1 divisible only by 1 and itself |

---

### BIOLOGY

| ConceptID | Name | Description |
|---|---|---|
| `biology.cell.cell_theory` | Cell Theory | All living things are made of cells; cells arise from existing cells |
| `biology.genetics.dna_structure` | DNA Structure | Double helix of nucleotide base pairs encoding genetic information |
| `biology.evolution.natural_selection` | Natural Selection | Differential survival and reproduction based on heritable traits |
| `biology.ecology.food_web` | Food Web | Network of feeding relationships in an ecosystem |
| `biology.physiology.homeostasis` | Homeostasis | Maintenance of stable internal conditions in an organism |

---

### HISTORY

| ConceptID | Name | Description |
|---|---|---|
| `history.rome.republic_to_empire` | Roman Republic → Empire | Transition from elected senate rule to autocratic imperial rule |
| `history.rome.fall_476ce` | Fall of Western Rome | Conventional date for end of Western Roman Empire |
| `history.greece.socratic_method` | Socratic Method | Dialectical inquiry through questioning to expose assumptions |
| `history.enlightenment.social_contract` | Social Contract | Political theory of mutual obligation between citizen and state |
| `history.industrial.first_revolution` | First Industrial Revolution | 1760–1840 shift to machine manufacturing, steam power |

---

### SURVIVAL

| ConceptID | Name | Description |
|---|---|---|
| `survival.water.rule_of_threes` | Rule of Threes | 3 min air, 3 hrs exposure, 3 days water, 3 weeks food |
| `survival.water.filtration_methods` | Water Filtration | Boiling, chemical treatment, mechanical filtration, solar disinfection |
| `survival.fire.fire_triangle` | Fire Triangle | Heat, fuel, oxygen — all three required for combustion |
| `survival.navigation.dead_reckoning` | Dead Reckoning | Estimating position from known start, direction, speed, and time |
| `survival.shelter.insulation_principle` | Insulation Principle | Dead air space traps heat; layering creates insulating pockets |

---

### PHILOSOPHY

| ConceptID | Name | Description |
|---|---|---|
| `philosophy.epistemology.justified_true_belief` | Justified True Belief | Classic definition of knowledge (Gettier problems noted) |
| `philosophy.ethics.categorical_imperative` | Categorical Imperative | Act only on maxims you could universalize (Kant) |
| `philosophy.logic.fallacy_ad_hominem` | Ad Hominem | Attacking the person rather than their argument |
| `philosophy.metaphysics.spanda` | SPANDA | Toroidal creative pulse — VIDZUR's philosophical spine |
| `philosophy.pedagogy.toroidal_learning` | Toroidal Learning | Knowledge acquisition as cyclical/spiral, not linear |

---

### LANGUAGE

| ConceptID | Name | Description |
|---|---|---|
| `language.linguistics.phoneme` | Phoneme | Smallest unit of sound that distinguishes meaning |
| `language.linguistics.morpheme` | Morpheme | Smallest unit of meaning in language |
| `language.rhetoric.ethos_pathos_logos` | Ethos/Pathos/Logos | Aristotle's three modes of persuasion |
| `language.writing.conceptid_format` | ConceptID Format | VIDZUR identifier schema: domain.subdomain.concept |

---

## RESERVED DOMAINS (not yet populated)

| Domain | Planned Scope |
|---|---|
| `engineering` | Civil, mechanical, electrical fundamentals |
| `agriculture` | Growing, soil, seasons, permaculture |
| `medicine` | First aid, anatomy, pharmacology basics |
| `astronomy` | Solar system, celestial mechanics, navigation |
| `economics` | Supply/demand, monetary systems, trade |
| `computing` | Algorithms, networking, hardware fundamentals |

---

## HOW TO ADD A NEW CONCEPTID

1. Check this registry for duplicates — search `domain.subdomain`
2. Ensure the concept is atomic (one idea, not a bundle)
3. Add a row to the correct domain table
4. If the domain doesn't exist, add it to Reserved Domains and create a new table
5. Commit the registry update to git with message: `2026-MM-DD add ConceptID [id]`

---

_Registry lives in 08-LOGOS. Schema documentation lives alongside it._
