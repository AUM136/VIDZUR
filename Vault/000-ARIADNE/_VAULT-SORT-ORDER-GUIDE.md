# _VAULT-SORT-ORDER-GUIDE
# Location: 000-ARIADNE/_VAULT-SORT-ORDER-GUIDE
# Purpose: Master reference for all file and folder naming prefixes
# Rule: Underscore (_) = index/master files. Dash (-) = top-priority folders.
# Updated: 2026-03-10

---

## THE RULE

```
_ underscore  →  index files and master documents (sorts to top)
- dash        →  priority subfolders (sorts above normal folders)
No prefix     →  regular files and folders (sorts alphabetically)
```

One rule. Apply everywhere. Never deviate.

---

## SETTINGS TO CHECK IN OBSIDIAN FIRST

Settings → Files and Links → Default location for new notes → set to current folder
Settings → Appearance → show folders before files → ON

---

## COMPLETE RENAME LIST BY FOLDER

---

### ROOT VAULT LEVEL
No changes needed. Folders are already numbered:
000-ARIADNE, 01-EDU, 02-TERRA, 03-FOUNDRY, 04-TECHNE, 05-PANTHEON, 06-PRAXIS, 08-LOGOS, 09-MYSTERIUM
Numbers already force sort order. ✅

---

### 000-ARIADNE/
| Current Name          | Rename To              | Type       |
| --------------------- | ---------------------- | ---------- |
| VIDZUR_MASTER         | _VIDZUR-MASTER         | Master doc |
| VIDZUR_NAMES_REGISTRY | _VIDZUR-NAMES-REGISTRY | Master doc |
|                       |                        |            |
|                       |                        |            |
|                       |                        |            |
|                       |                        |            |
|                       |                        |            |

---

### 01-EDU/
| Current Name | Rename To | Type |
|---|---|---|
| Architecture/ | no change | — |
| dev-notes/ | no change | — |
| mods/ | no change | — |
| sessions/ | no change | — |
| src/ | no change | — |
| theory/ | no change | — |
| sessions/ALETHEIA-SESSION-PROTOCOL | _ALETHEIA-SESSION-PROTOCOL | Index/protocol |

---

### 04-TECHNE/
No renames needed unless you have an index file here.
If you create a TECHNE index → name it _TECHNE-INDEX

---

### 05-PANTHEON/
| Current Name            | Rename To                    | Type                        |
| ----------------------- | ---------------------------- | --------------------------- |
| -Overall AI Prompts/    | -OVERALL-AI-PROMPTS/         | keep dash, standardise caps |
| AI-CONSULTATION-PROMPTS | ~~move to LEGACY or delete~~ | old file                    |
| AI-PLATFORMS            | _AI-PLATFORMS                | reference doc               |
| SANGHA/                 | SANGHA/                      | no change                   |

**Inside SANGHA/CLAUDE-OPUS/**
| Current Name | Rename To | Type |
|---|---|---|
| OPUS-PROTOCOL (fix: must be a NOTE not folder) | OPUS-PROTOCOL | current protocol |
| PROTOCOL-HISTORY/ | PROTOCOL-HISTORY/ | no change |
| OBSERVATIONS/ | OBSERVATIONS/ | no change |
| OPERATOR-PROFILE/ | OPERATOR-PROFILE/ | no change |
| PROMPTS/ | PROMPTS/ | no change |
| PROMPTS/OPUS_PROMPTS | move to PROMPTS/LEGACY/ | old |
| PROMPTS/OPUS-prompt-3 | move to PROMPTS/LEGACY/ | old |
| PROMPTS/OPUS-A1-SYNTHESIS-2026... | move to PROMPTS/LEGACY/ | complete |
| PROMPTS/OPUS-PROMPTS-INDEX | _OPUS-PROMPTS-INDEX | index file |

**Inside SANGHA/CLAUDE-SONNET/**
| Current Name | Rename To | Type |
|---|---|---|
| SONNET-PROTOCOL (create if missing) | SONNET-PROTOCOL | current protocol |
| PROTOCOL-HISTORY/ (create if missing) | PROTOCOL-HISTORY/ | — |
| CODE/ | CODE/ | no change |
| OBSERVATIONS/ | OBSERVATIONS/ | no change |
| PHILOSOPHICAL-DEBATES/ | PHILOSOPHICAL-DEBATES/ | no change |
| PROMPTS/ | PROMPTS/ | no change |
| PROMPTS/CLAUDE Sonnet Prompts | move to PROMPTS/LEGACY/ | old |

**Inside SANGHA/GROK/**
| Current Name | Rename To | Type |
|---|---|---|
| GROK-PROTOCOL (create if missing) | GROK-PROTOCOL | current protocol |
| PROTOCOL-HISTORY/ (create if missing) | PROTOCOL-HISTORY/ | — |
| OBSERVATIONS/ (create if missing) | OBSERVATIONS/ | — |

---

### 06-PRAXIS/

**ARCHAION/**
| Current Name | Rename To | Type |
|---|---|---|
| CHAT-REGISTRY | _CHAT-REGISTRY | index — underscore forces top |
| CHAT-REGISTRY 1 | delete | duplicate |
| SESSIONS-ARCHIVES/ | SESSIONS/ | rename folder |
| VIDZUR-CHAT-C2-BUILD-SESSION | move to BUILDS/ → 2026-03-08-BUILD-C2-ALETHEIA | — |
| VIDZUR-CHAT-C2-BUILD-SESSIO... | delete | duplicate |
| ALETHEIA-OVERVIEW | move to 01-EDU/Architecture/ | wrong location |

**ARCHAION/SESSIONS/** (after renaming SESSIONS-ARCHIVES)
| Current Name | Rename To |
|---|---|
| 26-03-08 SESSION LOG | 2026-03-08-SESSION-LOG-A |
| 2026-03-05 Beginners Code an... | 2026-03-05-CHAT-BEGINNERS-CODE |
| 2026-03-05 Created VIDZUR | 2026-03-05-SESSION-VIDZUR-CREATED |
| 2026-03-06 SESSION-LOG | 2026-03-06-SESSION-LOG |
| 2026-03-08 CHAT-LOG | move to CHATLOGS/ |
| 2026-03-08 SESSION LOG | 2026-03-08-SESSION-LOG-B |
| 2026-03-08 SESSION LOG 1 | 2026-03-08-SESSION-LOG-C |
| 2026-03-08 SESSION-LOG | 2026-03-08-SESSION-LOG-D |
| 2026-03-08 SESSION-LOG 1 | 2026-03-08-SESSION-LOG-E |
| 2026-03-08-CAROLINGIAN-C... | 2026-03-08-SESSION-CAROLINGIAN |
| 2026-03-09 Vault Inventory a... | 2026-03-09-SESSION-VAULT-INVENTORY |
| AcesRange_SessionLog_2026-03... | 2026-03-09-SESSION-ACESRANGE-A |
| AcesRange_SessionLog_2026-03... | 2026-03-09-SESSION-ACESRANGE-B |

**ARCHAION/BUILDS/**
| Current Name | Rename To |
|---|---|
| 2026-03-08 CAROLINGIAN-B... | 2026-03-08-BUILD-CAROLINGIAN |
| 2026-03-09 ARIADNE-VAULT-... | 2026-03-09-BUILD-ARIADNE-VAULT |

**REGULA/**
| Current Name | Rename To | Type |
|---|---|---|
| OPERATIONS | _OPERATIONS | index/master |
| VAULT-RULES | _VAULT-RULES | master rules |
| README | _README | master |
| OBSIDIAN_CHEAT_SHEET | _OBSIDIAN-CHEAT-SHEET | reference |

**TEKMAR/ARTIFACTS/**
| Current Name | Rename To | Type |
|---|---|---|
| ARTIFACT-INDEX | _ARTIFACT-INDEX | index |
| ARTIFACT-TEMPLATE | _ARTIFACT-TEMPLATE | template |
| ART-001 through ART-006 | no change | — |

**TEKMAR/SKILLS/**
| Current Name | Rename To | Type |
|---|---|---|
| SKILL-INDEX | _SKILL-INDEX | index |
| SKILL-TEMPLATE | _SKILL-TEMPLATE | template |
| All SKILL-XXX-00X files | no change | — |

**_SCRIPTORIUM**
No permanent files should live here.
If anything is sitting here → process and file it now.

---

### 08-LOGOS/
| Current Name | Rename To | Type |
|---|---|---|
| LOGOS-MASTER (if exists) | _LOGOS-MASTER | master doc |
| SERIES-STRUCTURE (if exists) | _SERIES-STRUCTURE | master doc |
| All others | no change | — |

---

### 09-MYSTERIUM/
No index files needed yet. Leave as is.

---

## AFTER YOU FINISH

Run this checklist:
- [ ] Every index file has _ prefix
- [ ] Every master document has _ prefix  
- [ ] Every template has _ prefix
- [ ] No duplicate files anywhere
- [ ] SCRIPTORIUM is empty
- [ ] All session logs are dated YYYY-MM-DD format
- [ ] CHAT-REGISTRY has a row for every session
- [ ] OPUS-PROTOCOL is a NOTE not a folder

When all boxes are checked → fire OPUS-VAULT-REVIEW-PROMPT.

---

## GOING FORWARD — THE THREE RULES

1. New file lands in SCRIPTORIUM first
2. Every session gets one row in _CHAT-REGISTRY
3. Index files and masters always get _ prefix

That's it. Three rules. Everything else follows from these.

---
