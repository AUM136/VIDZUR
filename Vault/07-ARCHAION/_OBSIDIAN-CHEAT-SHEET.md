---
title: Obsidian Cheat Sheet — ALETHEIA Student Quick Reference
project: VIDZUR-EDU
type: reference
tags: [OBSIDIAN, CHEAT-SHEET, STUDENT-REFERENCE, HOTKEYS]
created: 2026-03-08
---

# 📋 Obsidian Quick Reference — ALETHEIA Students

> Keep this file pinned. It covers everything you need to navigate your knowledge vault.

---

## ⌨️ Essential Hotkeys

### Navigation
| Action | Windows / Linux | Mac |
|---|---|---|
| Open Quick Switcher (go to any note) | `Ctrl + O` | `Cmd + O` |
| Open Command Palette | `Ctrl + P` | `Cmd + P` |
| Toggle left sidebar | `Ctrl + B` | `Cmd + B` |
| Toggle right sidebar | `Ctrl + Shift + B` | `Cmd + Shift + B` |
| Go back | `Ctrl + Alt + ←` | `Cmd + Opt + ←` |
| Go forward | `Ctrl + Alt + →` | `Cmd + Opt + →` |
| Search all notes | `Ctrl + Shift + F` | `Cmd + Shift + F` |
| Search within note | `Ctrl + F` | `Cmd + F` |

### Creating & Opening Notes
| Action | Windows / Linux | Mac |
|---|---|---|
| New note | `Ctrl + N` | `Cmd + N` |
| New note in new pane | `Ctrl + Shift + N` | `Cmd + Shift + N` |
| Open note in new pane | `Ctrl + Click` link | `Cmd + Click` link |
| Rename current note | `F2` | `F2` |
| Delete note | Right-click → Delete | Right-click → Delete |

### Editing
| Action | Windows / Linux | Mac |
|---|---|---|
| Toggle edit / preview mode | `Ctrl + E` | `Cmd + E` |
| Bold | `Ctrl + B` | `Cmd + B` |
| Italic | `Ctrl + I` | `Cmd + I` |
| Insert wikilink | `[[` then type | `[[` then type |
| Insert external link | `Ctrl + K` | `Cmd + K` |
| Insert code block | ` ``` ` then Enter | ` ``` ` then Enter |
| Toggle checklist | `Ctrl + L` | `Cmd + L` |
| Indent list | `Tab` | `Tab` |
| Outdent list | `Shift + Tab` | `Shift + Tab` |
| Undo | `Ctrl + Z` | `Cmd + Z` |
| Redo | `Ctrl + Shift + Z` | `Cmd + Shift + Z` |

### Views
| Action | Windows / Linux | Mac |
|---|---|---|
| Open Graph View | `Ctrl + G` | `Cmd + G` |
| Open local graph (current note) | `Ctrl + Shift + G` | `Cmd + Shift + G` |
| Toggle reading view | `Ctrl + E` | `Cmd + E` |
| Zoom graph in/out | Scroll wheel | Scroll wheel |
| Split pane (vertical) | `Ctrl + \` | `Cmd + \` |
| Split pane (horizontal) | `Ctrl + Shift + \` | `Cmd + Shift + \` |
| Close pane | `Ctrl + W` | `Cmd + W` |

---

## ✍️ Markdown Syntax Quick Reference

### Text Formatting
```markdown
**bold text**
*italic text*
~~strikethrough~~
==highlighted text==     ← Obsidian only
`inline code`
> blockquote
```

### Headings
```markdown
# H1 — Main Title
## H2 — Section
### H3 — Subsection
#### H4 — Detail
```

### Lists
```markdown
- Unordered item
- Another item
  - Nested item

1. Ordered item
2. Second item

- [ ] Unchecked task
- [x] Completed task
```

### Links
```markdown
[[Note Name]]                    ← Wikilink to another note
[[Note Name|Display Text]]       ← Wikilink with alias
[[Note Name#Heading]]            ← Link to specific heading
![[Note Name]]                   ← Embed entire note
![[image.png]]                   ← Embed image
[External Link](https://url.com) ← Regular URL link
```

### Tables
```markdown
| Column 1 | Column 2 | Column 3 |
|---|---|---|
| Data | Data | Data |
| Data | Data | Data |
```

### Code Blocks
````markdown
```python
def hello():
    print("hello world")
```
````

### Callouts (Obsidian native)
```markdown
> [!NOTE]
> Important note content here.

> [!WARNING]
> Pay attention to this.

> [!TIP]
> Helpful tip here.

> [!QUESTION]
> A Socratic question to ponder.
```

---

## 🏷️ YAML Frontmatter (Note Metadata)

Every ALETHEIA-generated note has frontmatter at the top. Don't delete it.

```markdown
---
title: "Your Note Title"
date: 2026-03-08-HHMM
tags: [subject, topic, concept]
status: inbox
mastery: 3
---
```

**Mastery scale:**
- `0` — New / not yet explored
- `1` — Encountered, very confused
- `2` — Beginning to grasp
- `3` — Can explain it simply
- `4` — Can apply it
- `5` — Can teach it to others

---

## 🔗 Wikilinks — How to Connect Your Knowledge

Wikilinks are the core of Obsidian. Every time you reference a concept, link it:

```markdown
The [[Socratic Method]] works by asking [[Elenchus|elenctic questions]] 
to expose hidden contradictions in a belief.
```

**Tips:**
- Type `[[` and start typing — Obsidian autocompletes from your vault
- Links to notes that don't exist yet show in a different colour — create them later
- The Graph View shows every connection you've made
- More links = richer map of your understanding

---

## 🔍 Search & Query

### Basic Search (`Ctrl + Shift + F`)
```
socratic method           ← search all notes for phrase
tag:#concept              ← find all notes with tag
path:02-CONCEPTS          ← search only in that folder
file:synthesis            ← find files with "synthesis" in name
```

### Dataview Queries (in notes)
If you have the Dataview plugin installed, you can query your vault:

```dataview
LIST
FROM #concept
SORT file.mtime DESC
LIMIT 10
```

```dataview
TABLE mastery, date
FROM "01-SESSIONS"
SORT date DESC
```

---

## 📁 ALETHEIA Vault Folder Guide

| Folder         | What Goes Here                             |
| -------------- | ------------------------------------------ |
| `00-INBOX`     | New AI session notes — process these first |
| `01-SESSIONS`  | Completed session notes (processed)        |
| `02-CONCEPTS`  | One note per concept/idea                  |
| `03-QUESTIONS` | Socratic question logs                     |
| `04-SYNTHESIS` | HERMES-ECHO synthesis summaries            |
| `05-ORACLE`    | DELPHI cross-reference outputs             |
| `06-RESOURCES` | Links, papers, external references         |
| `07-META`      | Your own reflections and progress tracking |
| `_TEMPLATES`   | Note templates — don't edit these          |

---

## 🧭 Graph View Tips

| Action                    | How                                  |
| ------------------------- | ------------------------------------ |
| Open graph                | `Ctrl + G`                           |
| Filter by tag             | Click Filters → type tag name        |
| Color nodes by tag        | Groups panel → add tag → pick color  |
| Show only connected notes | Click a node → see local connections |
| Zoom to fit               | `Ctrl + Shift + H`                   |

**What your graph tells you:**
- **Dense clusters** → strong understanding of that area
- **Isolated nodes** → concept you haven't connected yet
- **Hub nodes** (many connections) → your core concepts
- **Empty folders** → knowledge gaps to explore in future sessions

---

## ⚡ Commands Worth Knowing (Command Palette: `Ctrl + P`)

Type any of these in the Command Palette:

| Type this... | Does this |
|---|---|
| `graph` | Open graph view |
| `daily` | Create/open daily note |
| `template` | Insert template |
| `fold` | Fold/unfold all headings |
| `export` | Export to PDF |
| `theme` | Switch colour theme |
| `plugin` | Manage plugins |
| `split` | Split editor panes |
| `link` | Insert link |
| `tag` | Search by tag |

---

## 🌀 ALETHEIA Session Workflow

```
1. Start ALETHEIA session in browser/app
2. SOCRATES asks you questions — think deeply, don't rush
3. NOUS steel-mans your ideas
4. HERMES-ECHO synthesizes at session end
5. Click [ 📥 Export to Obsidian Vault ]
6. Drop the .zip into your vault root folder
7. In Obsidian: open 00-INBOX → review your new notes
8. Move processed notes to correct folders
9. Add your own reflections in the Student Reflection section
10. Rate your mastery (0–5) in the frontmatter
11. Open Graph View — watch your knowledge grow
```

---

## 🛠️ Recommended Plugins (install via Settings → Community Plugins)

| Plugin | Why You Need It |
|---|---|
| **Dataview** | Query your vault like a database |
| **Templater** | Auto-fill templates with dates & variables |
| **Calendar** | See which days you had sessions |
| **Kanban** | Visual mastery tracker per concept |
| **Spaced Repetition** | Review concepts at optimal intervals |
| **QuickAdd** | Capture ideas fast mid-session |
| **Excalidraw** | Draw concept maps inside your vault |

---

*VIDZUR-EDU · ALETHEIA · AUM136 · Student Reference · 2026-03-08*
*"Know thyself." — Delphic Oracle*
