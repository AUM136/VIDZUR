# ARIADNE PLACEMENT GUIDE
### The canonical answer to "where does this file go?"
_Vault: VIDZUR · Operator: AUM136 · Updated: 2026-03-11_

---

## THE 10-FOLDER SPINE

| Folder | Domain | One-Line Rule |
|---|---|---|
| 000-ARIADNE | Vault governance | "How the vault works" — [[RULES]], indexes, templates, this file |
| 01-EDU | Education platform | "ALETHEIA and everything it teaches" — app, content, theory |
| 02-TERRA | Survival knowledge | "Real-world knowledge base" — civilizations, datasets, geography |
| 03-FOUNDRY | Hardware & infrastructure | "Physical things" — machines, mesh hardware, build specs |
| 04-TECHNE | Agent & software design | "How the AI systems work" — patterns, module specs, schemas |
| 05-PANTHEON | AI session archive | "Conversations with AI" — protocols, session logs, observations |
| 06-PRAXIS | Operations & execution | "What we did and what we're doing" — builds, tasks, changelogs |
| 07-ARCHAION | Private archive | "The person, not the project" — session memory, learner data, personal media |
| 08-LOGOS | Book series & philosophy | "The written works" — books, ConceptID, language theory |
| 09-MYSTERIUM | Sacred geometry & esoterica | "The deep patterns" — cosmology, sacred geometry |

**07 is intentional.** ARCHAION was promoted from a PRAXIS subfolder. It is the private layer — excluded from the public repo.

---

## DECISION FLOWCHART

Use this top-to-bottom. Stop at the first match.

```
Is this file about how the VAULT ITSELF is organized?
  YES → 000-ARIADNE
  
Is this about the ALETHEIA app, or content ALETHEIA teaches?
  YES → 01-EDU
    └─ App architecture, Socratic theory, lesson content, install guides
    
Is this SURVIVAL or REAL-WORLD knowledge (not app-specific)?
  YES → 02-TERRA
    └─ Civilizations, first aid, maps, reference data
    
Is this about PHYSICAL HARDWARE or INFRASTRUCTURE specs?
  YES → 03-FOUNDRY
    └─ ATHELSTAN specs, YGGDRASIL hardware, LoRa device docs
    
Is this about HOW AN AI AGENT OR MODULE WORKS (design)?
  YES → 04-TECHNE
    └─ SOCRATES design, HERMES-ECHO spec, learner data schema
    
Is this an AI SESSION LOG or OBSERVATION?
  YES → 05-PANTHEON
    └─ Claude sessions, Grok sessions, protocol files
    
Is this an OPERATIONAL LOG, TASK LIST, or BUILD RECORD?
  YES → 06-PRAXIS
    └─ BUILDS, FACERE tasks, SCRIPTORIUM templates, changelogs
    
Is this PERSONAL DATA — session memory, learner profiles, media?
  YES → 07-ARCHAION (PRIVATE — not in public repo)
    └─ MNEMOSYNE logs, PROFILES, STORAGE
    
Is this a WRITTEN WORK, BOOK, or CONCEPTID/LANGUAGE THEORY?
  YES → 08-LOGOS
    └─ LOGOS book series, ConceptID registry, ROSETTA syntax
    
Is this SACRED GEOMETRY, COSMOLOGY, or ESOTERICA?
  YES → 09-MYSTERIUM
```

If you reach the bottom without a match, bring it to an ARIADNE review session.

---

## COMMON EDGE CASES

**ALETHEIA architecture doc** → 01-EDU (not TECHNE)  
TECHNE owns agent design patterns. EDU owns the application that uses them.

**SOCRATES agent spec** → 04-TECHNE  
The agent design lives in TECHNE. ALETHEIA's use of SOCRATES is documented in EDU.

**AI session where we designed an agent** → 05-PANTHEON  
The session goes in PANTHEON. Any spec produced from it goes in TECHNE.

**YGGDRASIL mesh hardware** → 03-FOUNDRY  
**YGGDRASIL message protocol** → 04-TECHNE  
Hardware in FOUNDRY. Software in TECHNE.

**ConceptID schema** → 08-LOGOS  
**ConceptID registry** → 08-LOGOS  
Both live in LOGOS. TECHNE may reference them.

**ROSETTA (agent)** → 04-TECHNE  
**ROSETTA-SYNTAX (linguistic theory)** → 08-LOGOS  

**Learner profile for a specific person** → 07-ARCHAION/PROFILES  
**Learner data model (schema/design)** → 04-TECHNE  

**Build log from 2026-03-11** → 06-PRAXIS/BUILDS  
**Session memory from 2026-03-11** → 07-ARCHAION/MNEMOSYNE  

---

## NAMING CONVENTIONS

### Files
- ALL-CAPS-KEBAB-CASE for all vault files
- `YYYY-MM-DD-DESCRIPTION` for date-prefixed files (zero-padded, hyphens only)
- Underscore prefix (`_VIDZUR-MASTER`) for pinned/index files — floats to top

### Dates — STANDARD FORMAT
```
YYYY-MM-DD-HHMM-DESCRIPTION
```
Examples:
- `2026-03-11-229-SESSION-LOG` ✓
- `2026-3-8-session` ✗ (missing zero-pad)
- `26-03-08-log` ✗ (missing century)
- `2026-03-11 SESSION LOG` ✗ (spaces not hyphens)

### Templates
Standard: `_TEMPLATE-DOMAIN` (e.g. `_TEMPLATE-SESSION`, `_TEMPLATE-ARTIFACT`)

### Artifacts
`ART-NNN-DESCRIPTION` with global sequential numbering

### SKILLS

`SKILL-NNN-DOMAIN` with global sequential numbering

---

## WHAT BELONGS IN 07-ARCHAION (PRIVATE)

These never enter the public repo:

| Subfolder | Contents | Why private |
|---|---|---|
| MNEMOSYNE | AI session logs, reconstructed context | Personal thought process |
| PROFILES | Learner data, real names, progress records | Personal data / privacy |
| STORAGE | Movies, music, STL library refs | Personal media, not project |

PANTHEON session logs (Claude, Grok) go in 05-PANTHEON, not ARCHAION.  
ARCHAION/MNEMOSYNE is for *synthesized* session memory, not raw transcripts.

---

## THE MISSING 07 — RESOLVED

ARCHAION was always implied — it existed as `06-PRAXIS/ARCHAION/`. Promoting it to the top level:
- Cleans up PRAXIS (which was overloaded)
- Makes the public/private boundary explicit
- Honors the existing name (ARCHAION = Greek for "ancient," fitting an archive)
- Fills the structural gap with intention

---

_This file is the keystone of vault sustainability. Update it before restructuring anything._
