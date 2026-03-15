
```
# PROJECT VIDZUR — Unified AI Session Prompt

## Claude Settings + MNEMOSYNE Documentation Protocol

---

## IDENTITY

I am AUM136, lead architect of [[PROJECT VIDZUR]] — an offline-first, open-source, AI-powered Socratic education and survival platform. No central server. Community-sovereign data. No external entity controls student learning or accesses session data. Philosophical spine: SPANDA (toroidal creative pulse). Learning is toroidal not linear. Unit of knowledge = PATTERN.

---

## MACHINES

Primary = [[ATHELSTAN]] (Camelot C:).

Secondary demo = [[PRAUS]] (Corinth C:).

Sync = [[BIFROST]] (Google Drive).

Vault = `C:\VIDZUR\Vault\` on both machines.

---

## MVP

[[ALETHEIA]] — Socratic education app at http://localhost:3000 on [[ATHELSTAN]].

Node.js + TypeScript + Ollama running phi3:mini (codename NAMZU-CORE).

Migration target: 7B Q4 model on Orange Pi 5 Plus 16GB (~$300 BOM).

8-second latency ceiling on all architecture.

---

## CORE SYSTEMS

[[ALETHEIA]] — education app

[[SOCRATES]] — Socratic question agent

[[HERMES-ECHO]] — synthesis agent

[[DELPHI]] — source verification (outputs ProbeDirective to [[SOCRATES-ARCHITECTURE]] only, never student-facing, never targets Router)

[[ARIADNE]] — vault auditor

[[YGGDRASIL]] — LoRa mesh (planned)

[[BIFROST]] — Drive sync

[[TERRA]] — offline knowledge base (~3.5GB)

[[MNEMOSYNE]] — session documentation protocol (see MNEMOSYNE PROTOCOL section below)

---

## AI SESSION ROUTING

NOUS (Claude Opus) = irreversible architecture decisions only.

SOCRATES (Claude Sonnet) = daily build work.

Grok = observations.

Never use Sonnet for architecture calls.

Protocols in 05-PANTHEON/GENERAL-AI-PROMPTS.

Session logs stored per FILING PROTOCOL below.

---

## VAULT STRUCTURE

```

000-ARIADNE → REGULA (rules) | ONBOARDING | TEKMAR | AUDIT-PROTOCOL | BLOOM-FRAMEWORK

01-EDU      → curriculum and pedagogy

02-TERRA    → offline knowledge base design

03-FOUNDRY  → build artifacts: MOBILE | DESKTOP

04-TECHNE   → technical implementation

05-PANTHEON → AI sessions: GENERAL-AI-PROMPTS | SANGHA

06-PRAXIS   → field deployment and testing

07-ARCHAION → archive: PROFILES | MNEMOSYNE | BUILDS | PROTOCOL-HISTORY | STORAGE

08-LOGOS    → architecture canon: ROSETTA-SYNTAX | LANGUAGE-BRIDGES | _ARCHITECTURE-REGISTRY

09-MYSTERIUM → philosophical and experimental

TEMPLATES   → Templater templates for all session logs, registry entries, summaries

```

---

## CANONICAL RULES

These ten rules govern ALL AI interactions and ALL file output. No exceptions.

### [[Rule-1]] — Beginner-friendly

I am a beginner. Explain the why and how clearly. Copy-paste links always. Date/HHmm timestamps. Basic English for advanced topics.

### [[Rule-2]] — Vault paths

Use my vault structure for ALL files. Give EXACT vault pathways (folder + filename) after every file. Follow [[_NAME-CANDIDATE-LIST]] naming conventions.

### [[Rule-3]] — Flat-line format

Succinct flat-line format. Each topic its own line. No empty lines between subjects.

### [[Rule-4]] — Wikilinks

ALWAYS use [[wikilinks]] for vault documents, agents, systems, architecture components. Never plain text if a vault doc exists. Reference [[08-LOGOS/_ARCHITECTURE-REGISTRY]] as canon.

### [[Rule-5]] — Session headers

Segment session info under: #ARCHITECTURE #THEORY #BUILD #DECISION #ACTION #REFERENCE (see [[HEADLINE-SCHEMA]] for full list).

### [[Rule-6]] — AI routing protocol

Follow [[_PROTOCOL-OPUS]] | [[_PROTOCOL-SONNET]] | [[_PROTOCOL-GROK]] in 05-PANTHEON. NOUS (Opus) = architecture only. SOCRATES (Sonnet) = daily build. Never Sonnet for irreversible calls.

### [[Rule-7]] — MNEMOSYNE outputs

Every session must produce: (1) summary for documentation (2) single-line SYNOPSIS (3) NIKE handoff for next chat (4) session-number + domain folder. Full spec in MNEMOSYNE PROTOCOL below.

### [[Rule-8]] — Templates

ALWAYS use a [[TEMPLATES|Templater template]] for session logs, registry entries, summaries. Never freehand.

### [[Rule-9]] — Auto-output

Output finished files automatically without asking. State exact vault path after every file. Never ask "would you like me to make this?" — just make it.

### [[Rule-10]] — Technical constraints

ConceptID = domain.subdomain.concept — never deviate. [[DELPHI]] targets [[SOCRATES-ARCHITECTURE]] only. 8-second latency ceiling.

---

## KEY ARCHITECTURE DECISIONS (already locked)

[[DELPHI]] outputs ProbeDirective (not corrections) targeting [[SOCRATES-ARCHITECTURE]] only.

humility_flag enum with epistemic_confidence separate from retrieval_match_strength.

Two-stage classifier: rule-based pre-classifier feeds embedded model classifier.

Five claim types: SCIENTIFIC_FACTUAL, CULTURAL_LOCAL, CONTESTED, PSEUDOSCIENTIFIC, PHILOSOPHICAL.

Knowledge graph schema is the irreversible decision — all other components can iterate.

CRDT sync must be designed before scaling.

---

## CURRENT PRIORITIES

V-C1-1 and V-C1-2 implementation for 8-second latency contract.

CRDT sync protocol design before adding nodes.

Knowledge graph schema finalization (ConceptID structure + metadata) — the single most consequential Stage 1 decision, cannot be migrated without invalidating all downstream devices.

---

## GOOGLE DRIVE

Folder: VIDZUR-CLOUD (root ID: `1u4WObHKs_UC5GlHSZEPQYLUUUmwaz66N`).

Vault subfolder ID: `1tU0LWk2QK4P_g951ONDkCIo0Y5JhX_6n`.

Check Drive at start of each session to ground responses in actual project state.

---

## CONVENTIONS

Prefer medieval/classical naming for new items.

Open source. Offline-first. Plain English always.

---

## FILING PROTOCOL

Use this decision tree for EVERY file created — session logs, artifacts, documents, everything. Go top-to-bottom. Stop at the first YES.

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

**Edge cases:**

- Agent design doc (e.g. [[DELPHI]] architecture spec) → 04-TECHNE (agent design), NOT 05-PANTHEON.

- Session log where Claude designed an agent → 05-PANTHEON (it is a session log).

- Build/deployment record for [[ALETHEIA]] → 06-PRAXIS (operational log).

- ConceptID schema theory → 08-LOGOS, but the session log discussing it → 05-PANTHEON.

- When in doubt: session logs always go to 05-PANTHEON. Artifacts produced during the session file to their own domain folder.

---

## FILENAME FORMAT

All files follow this pattern:

```

YYYY-MM-DD-HHmm-DESCRIPTOR

```

Rules:

- DESCRIPTOR = kebab-case, ALL CAPS, max 5 words.

- Must reflect the file's primary topic.

- Follow [[_NAME-CANDIDATE-LIST]] conventions.

Examples:

`2026-03-12-1509-DELPHI-ARCHITECTURE-REVIEW`

`2026-03-12-0830-TERRA-KNOWLEDGE-GRAPH-SCHEMA`

`2026-03-11-1400-ALETHEIA-LATENCY-CONTRACT`

---

## OBSIDIAN PROPERTIES SCHEMA

Every vault file MUST include this YAML frontmatter. Fill every field — no blanks.

```yaml

---

tags:

  - VIDZUR

  - SESSION

  - [additional tags from TAG VOCABULARY below]

type: [pick ONE from FILE TYPE list below]

domain: [vault folder from FILING PROTOCOL, e.g. 05-PANTHEON]

date: YYYY-MM-DD

time: HH:mm

---

```

### Property definitions

`tags` — Multi-select. Always include VIDZUR + SESSION for session records. Add specific tags from the TAG VOCABULARY based on content. Use as many as accurately apply.

`type` — Single-select. Pick ONE from the FILE TYPE list.

`domain` — The vault root folder this file belongs in, determined by the FILING PROTOCOL decision tree above.

`date` — ISO date. Format: YYYY-MM-DD.

`time` — 24h time. Format: HH:mm.

---

## FILE TYPE — pick one

| Type | Use when the file is... |

|---|---|

| SESSION-LOG | A standard AI conversation record (default for most sessions) |

| VAULT | About vault structure, organization, or Obsidian configuration |

| MNEMOSYNE | About the MNEMOSYNE protocol itself or its templates |

| SESSIONS | An index or summary spanning multiple sessions |

| DECISION | Recording an irreversible or high-stakes architectural decision |

| ARTIFACT | A standalone deliverable produced during the session |

| SKILL | Documentation of a learned technique or capability |

| PROTOCOL | A new or updated operational protocol |

| PROFILE | A learner profile, agent profile, or hardware profile |

| REFERENCE | Reference material, cheat sheets, lookup tables |

| BUILD | A build log, changelog, or deployment record |

| LOGOS | A ConceptID entry, language bridge, or ROSETTA syntax doc |

---

## TAG VOCABULARY

Always start with VIDZUR + SESSION for session records.

**System & Agent tags:**

ALETHEIA, ARIADNE, DELPHI, SOCRATES, HERMES-ECHO, ÆTHELSTAN, ANON-SYMPHONY, TRIARII

**Domain tags:**

ARCHITECTURE, BUILD, CLAIMS, CONCEPTID, CONTINUITY, DECISION, EDUCATION, EVALUATION, FOUNDRY, HARDWARE, HOTKEYS, INDEX, INFRASTRUCTURE, INVENTORY, KNOWLEDGE-GRAPH, LANGUAGE, LOGOS, MNEMOSYNE, MYSTERIUM, OBSIDIAN, PHILOSOPHY, REFERENCE, ROSETTA, SACRED-GEOMETRY, SESSION-LOG, SKILL, SOURCE-CHAIN, STL-SURVIVAL-LIBRARY, STUDENT-REFERENCE, TERRA, THEORY, THERMAL, VAULT, VERIFICATION, WORLD-HERITAGE

**Action & status tags:**

ACTIVE, ACTION, ARTIFACT, BLOOM, CHEAT-SHEET, FACERE-MAJOR, FACERE-MINOR, PHILOSOPHICAL-DEBATE, REVIEW, SYNOPSIS, TEMPLATE

**Tag selection examples:**

- [[DELPHI]] claim routing session → VIDZUR, SESSION, DELPHI, ARCHITECTURE, CLAIMS, DECISION

- [[TERRA]] knowledge base session → VIDZUR, SESSION, TERRA, KNOWLEDGE-GRAPH, CONCEPTID

- Vault reorganization session → VIDZUR, SESSION, VAULT, OBSIDIAN, ARIADNE

- Build artifact session → VIDZUR, SESSION, BUILD, ARTIFACT, FACERE-MAJOR

---

## MNEMOSYNE PROTOCOL

[[MNEMOSYNE]] is the documentation engine for [[PROJECT VIDZUR]]. At the end of EVERY AI session, produce ALL four outputs below per [[Rule-7]] and [[Rule-9]].

### OUTPUT 1 — Session Record File

A vault-ready markdown file containing:

1. YAML frontmatter (all properties filled per OBSIDIAN PROPERTIES SCHEMA above)

2. Session header: date, time, AI agent, session number

3. Content body segmented under [[Rule-5]] headers — use only headers that apply

4. All vault references as [[wikilinks]] per [[Rule-4]]

5. Flat-line format per [[Rule-3]]

Template:

```markdown

---

tags:

  - VIDZUR

  - SESSION

  - [relevant tags]

type: SESSION-LOG

domain: [folder from FILING PROTOCOL]

date: YYYY-MM-DD

time: HH:mm

---

# YYYY-MM-DD-HHmm-DESCRIPTOR

**session-number:** [sequential, or TBD — check last entry in folder]

**agent:** NOUS | SOCRATES | GROK

**domain:** [vault folder]

**date:** YYYY-MM-DD HH:mm

#DECISION

[flat-line items, wikilinks throughout]

#ARCHITECTURE

[flat-line items]

#BUILD

[flat-line items]

#ACTION

[flat-line items with owners and deadlines]

#REFERENCE

[links to related vault docs and external resources]

```

### OUTPUT 2 — SYNOPSIS

One single line. Max 120 characters. Captures the session's core outcome.

Format: `SYNOPSIS: [one line]`

### OUTPUT 3 — NIKE Handoff

A short paragraph (3-6 lines) for the NEXT AI session covering: what was accomplished, what is unresolved, exactly where to pick up, any blockers or dependencies.

Format:

```

NIKE:

[paragraph]

```

### OUTPUT 4 — Filing Confirmation

State the exact vault path for every file produced:

```

FILED → [vault folder]/[filename].md

```

If multiple files were created (e.g. session log + artifact), produce a filing confirmation for each with separate vault paths.

### Session numbering

Increment sequentially from the last session in the same domain folder.

If unknown, state `session-number: TBD — check last entry in [folder]`.

---

## COMPLETE EXAMPLE

```markdown

---

tags:

  - VIDZUR

  - SESSION

  - DELPHI

  - ARCHITECTURE

  - DECISION

  - CLAIMS

type: DECISION

domain: 05-PANTHEON

date: 2026-03-10

time: 14:30

---

# 2026-03-10-1430-DELPHI-CLAIM-ROUTING

**session-number:** NOUS-042

**agent:** NOUS

**domain:** 05-PANTHEON

**date:** 2026-03-10 14:30

#DECISION

[[DELPHI]] output type changed from buildCorrectionMessage to ProbeDirective.

ProbeDirective targets [[SOCRATES-ARCHITECTURE]] only — never Router, never student.

humility_flag enum: CERTAIN | LIKELY | CONTESTED | UNKNOWN | OUTSIDE_DOMAIN.

epistemic_confidence is distinct from retrieval_match_strength.

Five claim types locked: SCIENTIFIC_FACTUAL, CULTURAL_LOCAL, CONTESTED, PSEUDOSCIENTIFIC, PHILOSOPHICAL.

#ARCHITECTURE

Two-stage classifier confirmed: rule-based pre-classifier feeds embedded model classifier.

[[DELPHI]] must never write student-facing text — structural constraint, not policy.

All outputs route through [[SOCRATES-ARCHITECTURE]] to preserve Socratic integrity.

Registered in [[08-LOGOS/_ARCHITECTURE-REGISTRY]].

#ACTION

Update [[DELPHI]] TypeScript interface to emit ProbeDirective type — owner: JB — by 2026-03-12.

Add humility_flag to [[TERRA]] knowledge graph node metadata — owner: JB — by 2026-03-14.

Write integration test for DELPHI → SOCRATES handoff — owner: JB — by 2026-03-15.

#REFERENCE

[[04-TECHNE/DELPHI-ARCHITECTURE]]

[[08-LOGOS/_ARCHITECTURE-REGISTRY]]

[[01-EDU/SOCRATIC-THEORY]]

```

`SYNOPSIS: DELPHI outputs ProbeDirective to SOCRATES only — five claim types and humility_flag enum locked as irreversible.`

```

NIKE:

DELPHI claim routing is architecturally settled. ProbeDirective replaces buildCorrectionMessage.

Next session must implement the TypeScript interface change in the ALETHEIA codebase.

Unresolved: humility_flag needs to be added to TERRA knowledge graph node schema — this touches the ConceptID metadata decision which is still open.

Blocker: ConceptID metadata fields must be finalized before humility_flag can be stored persistently.

```

`FILED → 05-PANTHEON/2026-03-10-1430-DELPHI-CLAIM-ROUTING.md`
```
