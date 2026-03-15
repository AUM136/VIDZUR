# BIFROST FAILURE PROTOCOL
### What to do when the sync layer breaks
_Vault: VIDZUR · Operator: AUM136 · Updated: 2026-03-11_

---

## What BIFROST Is

**BIFROST** is the Google Drive sync layer between ATHELSTAN (Camelot C:) and PRAUS (Corinth C:).  
It keeps the vault at `C:\VIDZUR\Vault\` synchronized between both machines.

BIFROST is adequate for solo two-machine sync. It is not a backup system and it is not a conflict resolver. It is a convenience layer that will eventually fail.

---

## Known Failure Modes

| Mode | Symptom | Risk Level |
|---|---|---|
| **Sync conflict** | Obsidian creates a duplicate file with "(Conflict)" in the name | Medium |
| **File corruption** | File opens as garbled content or empty | High |
| **Overwrite** | One machine's version silently replaces the other's | High |
| **Google Drive outage** | Sync stops entirely, changes queue locally | Low |
| **Obsidian merge conflict** | Two versions of a note exist with different content | Medium |
| **Vault not syncing** | Changes on ATHELSTAN don't appear on PRAUS | Medium |

---

## Prevention — Local Git Backup

Set up a local git repository in the vault as a secondary backup.

**Initial setup (run once on ATHELSTAN):**
```powershell
cd C:\VIDZUR\Vault
git init
git add .
git commit -m "2026-03-11 vault snapshot"
```

**Daily backup habit (run before closing Obsidian):**
```powershell
cd C:\VIDZUR\Vault
git add .
git commit -m "$(Get-Date -Format 'yyyy-MM-dd') daily snapshot"
```

This creates a local, offline timeline of every vault state. Google Drive can corrupt files — git preserves them.

**What to exclude from git** (add to `.gitignore` in vault root):
```
07-ARCHAION/
.obsidian/workspace.json
.obsidian/workspace-mobile.json
*.canvas.bak
```

---

## Recovery Procedures

### Mode 1 — Sync Conflict (most common)

Obsidian will create a file named something like:  
`ALETHEIA-OVERVIEW (Conflict 2026-03-11).md`

**Steps:**
1. Open both the original and the conflict file side by side
2. Identify which has newer/correct content (check timestamps and last-line edits)
3. Merge any unique content from the conflict copy into the original
4. Delete the conflict file
5. Run the daily git commit to snapshot the resolved state

**Rule:** The ATHELSTAN version wins by default. PRAUS is a demo machine.

---

### Mode 2 — File Corruption

File opens with garbled content, zero bytes, or encoding errors.

**Steps:**
1. Do not save the file. Close it immediately.
2. Check git history for the last good version:
   ```powershell
   cd C:\VIDZUR\Vault
   git log --oneline -- path/to/corrupted-file.md
   git show COMMIT_HASH:path/to/corrupted-file.md
   ```
3. Restore from git:
   ```powershell
   git checkout COMMIT_HASH -- path/to/corrupted-file.md
   ```
4. If no git history exists, check Google Drive version history:  
   Right-click the file in Google Drive web → "Manage versions"
5. Document the incident in `06-PRAXIS/BUILDS` with date and file name

---

### Mode 3 — Silent Overwrite

You edit a file on ATHELSTAN, then find PRAUS's older version has replaced it.

**Steps:**
1. Check Google Drive version history immediately (versions are kept for 30 days)
2. Restore the correct version from Drive version history
3. If not there, restore from git as above
4. Going forward: commit to git before switching machines

**Prevention:** Never edit the same file on both machines in the same day without committing first.

---

### Mode 4 — Google Drive Outage

Sync indicator shows "waiting" or "error" state. Files are not syncing.

**Steps:**
1. Keep working on ATHELSTAN normally. Changes queue locally.
2. Do not make significant edits on PRAUS until sync resumes — you risk a conflict flood
3. When sync resumes, watch for conflict files and resolve per Mode 1
4. If outage exceeds 24 hours, manually copy critical changed files to PRAUS via USB or local network share

---

### Mode 5 — Vault Not Syncing (Google Drive Agent Failure)

Drive is running but files aren't updating between machines.

**Steps:**
1. Restart the Google Drive desktop application on both machines
2. Force a sync by right-clicking the Drive tray icon → "Sync Now" or equivalent
3. If still failing, sign out and back into Google Drive on the affected machine
4. Check Drive storage quota — a full quota silently stops syncing

---

## Emergency Recovery (Worst Case)

If the vault is substantially corrupted and git history is also lost:

1. Check Google Drive Trash — deleted/corrupted files often appear there
2. Check Google Drive version history (30-day window)
3. Restore from the most recent daily git snapshot
4. If all else fails, the vault on PRAUS may be an older but clean copy

**This is why the git backup habit exists.** Run it daily.

---

## Recovery Decision Tree

```
File is wrong or missing
  │
  ├─ Conflict file exists? → Merge manually, delete conflict, git commit
  │
  ├─ File is corrupted? → Check git history first, then Drive versions
  │
  ├─ File is missing entirely? → Check git, check Drive Trash
  │
  └─ Wrong content (overwritten)? → Drive version history → git history
```

---

## One-Paragraph Recovery Protocol (for ARIADNE)

When BIFROST fails: stop editing on the secondary machine immediately. Check for conflict files and resolve them manually with ATHELSTAN winning by default. Restore corrupted or overwritten files from local git history first, then Google Drive version history. After any recovery event, run a git commit to snapshot the clean state. Document the incident in 06-PRAXIS/BUILDS.

---

_Last reviewed: 2026-03-11. Review after any sync incident._
