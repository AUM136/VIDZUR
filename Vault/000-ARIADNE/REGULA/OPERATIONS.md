# 06-OPERATIONS
### VIDZUR Project Operations
### AUM136 | Living Document

---

## Session Protocol

### Starting a Session
1. Open Obsidian vault: `C:\VIDZUR\Vault\VIDZUR\`
2. Check `_inbox` — clear before beginning new work
3. Check `06-OPERATIONS/Improvements.md` — pending items, pick the highest-leverage next action
4. Run `NAMZU-CORE` if doing local model testing: `ollama run phi3:mini`

### Ending a Session
1. Move all _inbox items to their proper notes
2. Update `06-OPERATIONS/Improvements.md` with any new pending items
3. Update `registry/CHAT-REGISTRY.md` with session summary
4. Copy registry to: `C:\Registry~Private\VIDZUR-CHATS\SESSION-$(Get-Date -Format 'yyyyMMdd-HHmm').md`

---

## AI Consultation Workflow

### Multi-AI Consultation Cycle (Active Queue)
Use `prompts/AI-CONSULTATION-PROMPTS.md`

**Recommended order:**
1. **Claude Opus** → Prompt A1 (full framework critique) — FIRST, sets the standard
2. **Gemini** → Prompt C2 (sacred geometry convergence, has Google Scholar access)
3. **Grok** → Prompt C1 (topological protection, less content filtering for speculative claims)
4. **GPT-4o** → Prompt B1 (architecture review, strong on TypeScript/multi-agent)

**After each session:**
- Save log to `registry/CHAT-REGISTRY.md`
- Tag: `[concept: X]`, `[book: 1/2/3/4]`, `[layer: framing/excerpt/annotation]`
- File any architectural decisions to relevant `dev-notes/` file

### Single-Session Protocol
Any time you use an AI for VIDZUR work:
- Paste current context from README.md header
- Include relevant theory doc section
- End with "Save this for Book 2" or "File this to LOGOS"
- Archive result

---

## Inbox Processing Rules

Items that appear in `_inbox` route to:

| Item type | Route |
|---|---|
| Theory question / philosophical development | Root vault note (SPANDA-THEORY, TOROIDAL-MODEL, etc.) |
| Architecture decision | `01-VIDZUR-EDU/dev-notes/` |
| Book argument / scene / chapter note | `03-VIDZUR-LOGOS/BOOK-X.md` |
| AI session log | `Philosophical Debates With AI.md` → tagged |
| Hardware decision | `05-HARDWARE/` |
| Infrastructure spec | `08-INFRASTRUCTURE/` |
| Improvement / pending item | `06-OPERATIONS/Improvements.md` |
| MOD (module change record) | Root vault → `MOD_[NAME].md` |

---

## Version History

| Version | Date | What Changed |
|---|---|---|
| V1 | Early session | Initial codebase, basic agent types |
| V2 | Mid session | DELPHI source chain attempt, theory docs started |
| V3 | Session 3 | Full theory suite, sacred geometry three-track, LOGOS structure, Opus review integrated |
| **V4** | **2026-03-07** | **Full Obsidian reorganization, LOGOS books developed, inbox cleared, MOD notes routed** |

---

## PowerShell: Copy Registry to Private Archive

```powershell
Copy-Item "C:\VIDZUR\Vault\VIDZUR\registry\06-OPERATIONS/registry/CHAT-REGISTRY.md" `
  "C:\Registry~Private\VIDZUR-CHATS\SESSION-$(Get-Date -Format 'yyyyMMdd-HHmm').md"
```

---

*Cross-reference: registry/CHAT-REGISTRY.md, 06-OPERATIONS/Improvements.md, prompts/AI-CONSULTATION-PROMPTS.md*
