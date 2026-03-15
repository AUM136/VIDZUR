# SKILL-OPS-001

**Name:** Obsidian Export Pipeline

**Domain:** OPS

**Priority:** MEDIUM

**Status:** ACTIVE

**Version:** 1.0

**Date:** 2026-03-09

**Needed For:** Convert vault to Google Drive format, manage sync between Obsidian and Drive

  

---

  

## Description

The vault lives in Obsidian on ATHELSTAN (CORINTH) and PRAUS. Google Drive (BIFROST) is the sync layer. This skill governs the export pipeline — how vault content moves from Obsidian markdown to Drive, how ALETHEIA's auto-exports land correctly, and how to recover from sync failures.

  

## Dependencies

- SKILL-ARIADNE-002 (Vault Consistency Check — run before any bulk export)

- Google Drive desktop app (Mirror mode, both devices)

- ALETHEIA export module (`src/export/obsidian.ts`)

  

## Input

- Export type: `AUTO` (triggered by ALETHEIA synthesis) / `MANUAL` (operator-initiated) / `RECOVERY` (sync failure repair)

- Scope: `SINGLE_FILE` / `FOLDER` / `FULL_VAULT`

- Target: `BIFROST` (Drive) / `PRAUS` / `BOTH`

  

## Process

  

### AUTO export (ALETHEIA synthesis trigger):

1. HERMES-ECHO sets `export_flag: true` in session state

2. `src/export/obsidian.ts` parses HERMES-ECHO output block

3. Extracts: ConceptID, synthesis statement, session ID, student ID

4. Writes to `C:\VIDZUR\Vault\VIDZUR\00-INBOX\[CONCEPT-ID]-[DATE].md`

5. Google Drive Mirror picks up the new file automatically

6. File appears on PRAUS within 60 seconds via BIFROST

  

### MANUAL export:

1. Identify files to export

2. Run SKILL-ARIADNE-002 consistency check on target files first

3. Confirm Drive Mirror is active (check system tray — Drive icon should be animated during sync)

4. Copy/move files to appropriate vault folder

5. Wait for Drive sync confirmation (green checkmarks on files)

6. Verify on second device

  

### RECOVERY (sync failure):

1. Check Drive tray icon — look for error indicators (red X, warning triangle)

2. Common causes and fixes:

   - `node_modules` blocking sync → add `.gdriveignore` with `node_modules`

   - Stream vs Mirror mismatch → Preferences → switch to Mirror

   - File path too long (Windows 260 char limit) → shorten folder/file names

   - Drive quota exceeded → check storage at drive.google.com/settings

3. Force re-sync: right-click VIDZUR folder → "Sync with Drive"

4. If still failing: pause Drive sync, wait 30 seconds, resume

  

### Vault path reference:

| Location | Path |

|---|---|

| ATHELSTAN vault | `C:\VIDZUR\Vault\` |

| PRAUS vault | `C:\VIDZUR\Vault\` (same structure) |

| BIFROST (Drive) | `G:\My Drive\VIDZUR\Vault\` |

| ALETHEIA inbox | `C:\VIDZUR\Vault\VIDZUR\00-INBOX\` |

  

## Output

- Confirmation of successful export/sync

- Error report if sync failed (cause + fix applied)

- File count: exported / synced / failed

  

## Never Does

- Exports without running consistency check on FULL_VAULT scope

- Overwrites files on PRAUS without confirming ATHELSTAN version is newer

- Deletes vault files as part of sync — archive only