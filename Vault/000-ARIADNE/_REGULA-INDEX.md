# REGULA-INDEX

Location: 000-ARIADNE/REGULA/REGULA-INDEX.md

Purpose: Detailed expansions for every rule in [[RULES]]. RULES is the law. This is the explanation.

Operator: AUM136 | Version: 2.0 | Updated: 2026-03-12-0750

Status: ACTIVE

---

## INDEX

| ID | Name | Scope | Status |

|---|---|---|---|

| REGULA-001 | Session Naming Convention | VAULT | ACTIVE |

| REGULA-002 | Chat Registry Format | VAULT | ACTIVE |

| REGULA-003 | PANTHEON Prompt Filing | PANTHEON | ACTIVE |

| REGULA-004 | AI Session Protocol | PANTHEON | ACTIVE |

| REGULA-005 | Scriptorium Usage | PRAXIS | ACTIVE |

| REGULA-006 | Template Usage | VAULT | ACTIVE |

| REGULA-007 | Machine Codename Schema | SYSTEM | ACTIVE |

| REGULA-008 | Vault Sync Protocol | SYSTEM | ACTIVE |

| REGULA-009 | Opus Budget Rule | PANTHEON | ACTIVE |

| REGULA-010 | Decision Logging | VAULT | ACTIVE |

| REGULA-011 | File Promotion Rule | VAULT | ACTIVE |

| REGULA-012 | New Chat Handoff / MNEMOSYNE | WORKFLOW | ACTIVE |

| REGULA-013 | Wikilink Enforcement | VAULT | ACTIVE |

| REGULA-014 | Headline Schema | SESSIONS | ACTIVE |

| REGULA-015 | Architecture Constraints | SYSTEM | ACTIVE |

---

## REGULA-001 — Session Naming Convention

Scope: All session logs, build logs, chat logs

Applies to: ATHELSTAN, PRAUS, Mobile

RULE: All session files must follow this format exactly:

YYYY-MM-DD-[SESSION-ID]-[TOPIC].md

EXAMPLES

✅ 2026-03-11-S007-VAULT-ORG.md

✅ 2026-03-08-S004-ALETHEIA-BUILD.md

❌ 2026-03-08 SESSION LOG 1.md (spaces, no ID)

❌ CHAT-LOG-MARCH.md (no date)

NOTES

SESSION-ID is sequential: S001, S002, S003

TOPIC is ALL-CAPS-HYPHENATED, max 4 words

PANTHEON logs use: NOUS-[TOPIC]-[NNN].md | SOCRATES-[TOPIC]-[NNN].md

Call signs use: AUM136--YYYY-MM-DD-HHmm

---

## REGULA-002 — Chat Registry Format

Scope: 06-PRAXIS/ARCHAION/_CHAT-REGISTRY.md

RULE: Registry is index only — one line per session. Full content lives in CHAT-LOGS.

FORMAT: | DATE | SESSION-ID | ONE LINE SUMMARY | MACHINE | LINK |

EXAMPLE: | 2026-03-11 | S007 | Vault sync solved, PANTHEON structured | ATHELSTAN | [[2026-03-11-S007-VAULT-ORG]] |

NOTES

Add entry after every session

One line summary in plain English

Never paste full session content into the registry

Use VIDZUR-REGISTRY-ENTRY template

---

## REGULA-003 — PANTHEON Prompt Filing

Scope: 05-PANTHEON/SANGHA/

RULE: All AI prompts live in their designated AI subfolder. Legacy versions move to PROTOCOL-LEGACY with date suffix. Nothing deleted — archived.

STRUCTURE

05-PANTHEON/SANGHA/[AI-NAME]/

_[AI]-PROTOCOL.md — how to use this AI

PROMPTS/ — active prompts only

SESSIONS/ — full session logs

OBSERVATIONS/ — key insights extracted

PROTOCOL-LEGACY/ — archived/superseded prompts

PROMPT NAMING: [AI]-[SERIES][NUMBER]-[TOPIC].md

EXAMPLES: OPUS-A2-THEORY.md | SONNET-S001-VAULT-ADMIN.md

---

## REGULA-004 — AI Session Protocol

Scope: All AI consultations

| AI | Codename | Role | Use For |

|---|---|---|---|

| Claude Opus | NOUS | Architecture brain | Major decisions, steel-manning, theory review |

| Claude Sonnet | SOCRATES | Daily work | Vault admin, coding, writing, filing |

| Grok | ORACLE | Observations | Cross-referencing, alternative perspectives |

| ChatGPT | HERALD | Supplemental | As needed |

NOUS RULES

Always open a fresh session — never continue Opus across days

Paste OPUS-PROTOCOL header at start of every session

One primary question per session

Save full response to SESSIONS/ before closing

Key decisions → OBSERVATIONS/ and [[002_DECISIONS_LOG]]

SOCRATES RULES

Daily driver — use freely

Log significant sessions to CHAT-LOGS

Use VIDZUR-SESSION-LOG template for sessions that produce decisions

---

## REGULA-005 — Scriptorium Usage

Scope: 06-PRAXIS/_SCRIPTORIUM.md

RULE: Scriptorium is a living quick-reference pad for commands, prompts, snippets. NOT a session log. NOT an archive.

WHAT GOES IN: frequently used prompts, terminal commands, hotkey references, copy-paste AI session headers

WHAT DOES NOT GO IN: full session logs (→ CHAT-LOGS) | decisions (→ DECISIONS-LOG) | theory (→ 08-LOGOS)

MAINTENANCE: review monthly — if unused in 30 days, move or delete. Keep under 200 lines.

---

## REGULA-006 — Template Usage

Scope: All new notes in SESSIONS, BUILDS, REGISTRY, REGULA

RULE: Always use the correct Templater template. Never create session logs, registry entries, rules, or summaries freehand.

| Template | Use When |

|---|---|

| VIDZUR-SESSION-LOG | Starting any new session log |

| VIDZUR-REGISTRY-ENTRY | Adding end-of-day entry to _CHAT-REGISTRY |

| VIDZUR-SESSION-SUMMARY | Closing a session / MNEMOSYNE handoff |

| VIDZUR-RULE | Creating any new REGULA entry |

| VIDZUR-SCRIPTORIUM-ENTRY | Adding new item to Scriptorium |

| _CALL-SIGN | Any timestamped AUM136 note |

HOTKEY: Ctrl+Shift+T → opens Templater insert modal

Templates live in: _TEMPLATES/

Never modify a template mid-session — changes apply from next use

---

## REGULA-007 — Machine Codename Schema

Scope: All references to physical machines

RULE: Always use codename in vault notes, session logs, and AI prompts. Never write "my laptop" or "the PC."

| Codename | Tier | Role |

|---|---|---|

| ATHELSTAN | Medieval — Primary | Main development machine, CAMELOT |

| PRAUS | Greek — Secondary | Demo and user-facing, CORINTH |

| CAROLINGIAN | Medieval — Planned | Next build machine |

Vault root: C:\VIDZUR\Vault\ on all machines

Sync layer: BIFROST (Google Drive / Obsidian Sync)

Full naming registry: [[VIDZUR-NAMES-REGISTRY]] in 04-TECHNE

Naming tiers: Norse=mesh nodes | Greek=agents/mobile | Sumerian=compute | Medieval=desktops | Sanskrit/Vedic=philosophy

---

## REGULA-008 — Vault Sync Protocol

Scope: ATHELSTAN, PRAUS, Mobile

RULE: Obsidian Sync (remote vault: VIDZUR-VAULT) is single source of truth.

DO: let sync complete before switching devices (30 seconds) | check sync status before opening notes on second device | log conflicts in DECISIONS-LOG

DO NOT: use flash drives | maintain separate local-only vault | have same note open on two devices simultaneously

MOBILE RULE: read-and-capture only. Deep editing on ATHELSTAN.

---

## REGULA-009 — Opus Budget Rule

Scope: All Claude Opus (NOUS) sessions

RULE: Opus is expensive and context-limited. Protect the budget.

USE NOUS FOR: architecture decisions | steel-manning before committing weeks of work | theory engagement sessions | LOGOS book structure review | vault structure evaluation (scheduled not ad hoc)

DO NOT USE NOUS FOR: daily coding → use SOCRATES | vault admin → use SOCRATES | writing prompts → use SOCRATES | quick lookups → use web search

SESSION LIMIT: one primary question per session. Second question → note it, open fresh session.

---

## REGULA-010 — Decision Logging

Scope: 002_DECISIONS_LOG.md

RULE: Any decision affecting architecture, vault structure, or project direction must be logged.

FORMAT

YYYY-MM-DD — [DECISION TITLE]

Session: S-[ID]

Context: what prompted this

Decision: what was decided

Rationale: why

Affects: [ALETHEIA / VAULT / THEORY / SYSTEM]

QUALIFIES: any Opus recommendation acted upon | structural changes to agents | vault folder changes | naming convention changes | new rules created

DOES NOT QUALIFY: daily coding choices | wording changes | routine filing

---

## REGULA-011 — File Promotion Rule

Scope: All vault folders

RULE: A file earns its permanent location through use, not intention.

PROMOTION PATH

Idea → _SCRIPTORIUM or session log

↓ (used 3+ times or referenced in decisions)

Promoted → proper home folder with correct name

↓ (superseded)

Legacy → PROTOCOL-LEGACY/ with date suffix

EXCEPTION: prompt files planned in Opus sequence — pre-filed intentionally

---

## REGULA-012 — New Chat Handoff / MNEMOSYNE

Scope: All AI sessions

RULE: When ending a session that will continue in a new chat, generate MNEMOSYNE output using VIDZUR-SESSION-SUMMARY template.

THREE REQUIRED OUTPUTS

1. SESSION-SUMMARY: full documentation of what was decided — file in SESSIONS/

2. SYNOPSIS: single line summary for _CHAT-REGISTRY

3. NIKE: short handoff — what we did, what's next, which vault file to open first

HANDOFF FORMAT

YYYY-MM-DD-HHmm — [one line summary]

[summary of discussion, decisions, what carries forward]

CARRY FORWARD: [items]

OPEN THREADS: [items]

FIRST FILE TO OPEN: [[document-name]]

NOTE: a new chat has zero memory. The handoff IS the context. Make it complete.

---

## REGULA-013 — Wikilink Enforcement

Scope: All vault documents and AI session outputs

RULE: Always use [[wikilinks]] for any reference to vault documents, agents, systems, or architecture components. Never write ALETHEIA-ARCHITECTURE as plain text if a vault document exists for it.

Use [[_ARCHITECTURE-REGISTRY]] in 08-LOGOS to check if a document exists before linking.

For heading-level links within a file: [[RULES#Rule 4]]

(TO CREATE) documents: use plain text until file exists — then convert to wikilink

---

## REGULA-014 — Headline Schema

Scope: All session documentation

RULE: Always segment session information under these headers. Never mix content between segments.

#ARCHITECTURE — structural decisions about agents, hardware, network

#THEORY — philosophical and pedagogical framework development

#BUILD — code, implementation, file creation

#DECISION — any choice logged per REGULA-010

#ACTION — tasks to complete, TO CREATE items, next steps

#REFERENCE — citations, source documents, external links

Full schema managed in: [[HEADLINE-SCHEMA]] (TO CREATE)

---

## REGULA-015 — Architecture Constraints

Scope: All sessions touching ALETHEIA, DELPHI, SOCRATES, TERRA, YGGDRASIL

RULE: These constraints are non-negotiable. Any AI recommendation that violates them must be flagged before implementation.

ConceptID format: domain.subdomain.concept — never deviate

DELPHI output: targets [[SOCRATES-ARCHITECTURE]] only — never the router or student directly

Latency contract: 8-second pedagogical response ceiling

Hardware floor: Orange Pi 5 Plus 16GB

Model target: 7B Q4

Storage: eMMC + USB SSD

BOM ceiling: ~$300/unit

CRDT sync: must be designed before adding nodes — cannot be retrofitted

ConceptID schema: the single most irreversible architectural decision — changes invalidate all downstream devices

---

## VERSION HISTORY

v1.0 — 2026-03-11 — original REGULA by AUM136

v2.0 — 2026-03-12 — consolidated with new RULES, added REGULA-013 through 015

---

Sources & References

[[RULES]] | [[_ARCHITECTURE-REGISTRY]] | [[VIDZUR-NAMES-REGISTRY]] | [[VIDZUR-THEORY-CORE]]

Generated with: SOCRATES (Claude Sonnet) | 2026-03-12-0750 | Session: Framework Organisation