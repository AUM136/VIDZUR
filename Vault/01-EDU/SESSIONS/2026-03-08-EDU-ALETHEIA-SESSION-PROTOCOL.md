# ALETHEIA — 5-SESSION PROTOCOL
### Real Session Data Collection for D1-SOCRATES
### Location: 07-AI-PLATFORMS/ALETHEIA-SESSION-PROTOCOL.md
### AUM136 | VIDZUR-EDU | 2026-03-08

---

## Purpose

You are running 5 real sessions on ATHELSTAN. These sessions are not demos. They are **data collection runs** for D1-SOCRATES — the prompt engineering session that will make SOCRATES genuinely good rather than just functional.

Opus C1 was explicit: *"Iterate SOCRATES's prompts against real student failure modes."*

D1 needs to see where SOCRATES:
- Asked a **leading question** (answer embedded in framing)
- Asked a **binary question** (yes/no, or X-vs-Y selection with no construction required)
- Made a **premature synthesis move** ("So what you're saying is..." before the student found it themselves)
- **Miscalibrated Bloom level** (asked L4 when student was at L2, or insulted intelligence by asking L1 when student demonstrated L4)
- **Failed NOUS mode** (steel-manned a misconception so weakly the student felt dismissed)

These failure modes only appear in real sessions. Your job across the 5 sessions is to **observe, play every role honestly, and record**.

---

## Before You Start

### Checklist

```
[ ] ATHELSTAN is on
[ ] Ollama is running: open terminal → run `ollama ps` → confirm phi3:mini listed
    (If not: `ollama run phi3:mini` in a terminal — let it load fully before continuing)
[ ] ALETHEIA MVP server is running: `cd C:\VIDZUR\aletheia-mvp && npm start`
[ ] Browser open at http://localhost:3000
[ ] Vault folder ready: C:\VIDZUR\Vault\VIDZUR\00-INBOX\ (should exist — if not, create it)
[ ] logs\ folder ready: C:\VIDZUR\aletheia-mvp\logs\ (created automatically on first session)
[ ] Obsidian is open — you'll drag/copy vault files in at the end of each session
[ ] You have a notepad (physical or digital) for mid-session observations
```

### The Observation Journal

Create a file: `07-AI-PLATFORMS/SESSION-OBSERVATIONS.md`

After each session, record:
- Session ID (from the log filename)
- Concept studied
- Which turns surprised you (agent said something unexpected)
- Any turn where SOCRATES felt like it was giving an answer, not asking a question
- Any turn where you felt pushed too hard or not hard enough
- Whether HERMES-ECHO synthesis felt accurate or premature
- Whether the Obsidian export captured what actually happened

**This journal is the primary input for D1-SOCRATES.**

---

## Session Structure

Each session follows the same structure. Don't skip phases.

### Phase 1: Setup (2 minutes)
- Open `http://localhost:3000`
- Fill the intake form **honestly** (or play a specific student role — see Session Designs below)
- Note the session ID displayed in the browser or in the server terminal

### Phase 2: Bootstrap (Turns 1–3, ~5 minutes)
- Answer the bootstrap questions as naturally as possible
- Turn 1: "What do you already know about [concept]?" — give a real answer, not a test answer
- Turn 2 (ceiling probe): answer genuinely at your actual knowledge level for this role
- Turn 3: first real Socratic question — engage with it

**Observe:** Did the system calibrate your Bloom level correctly? Does the first Socratic question feel right for where you are?

### Phase 3: The Arc (Turns 4–12, ~20–30 minutes)
- Engage honestly with the Socratic questions
- Let confusion happen naturally — do not pretend to understand when you don't
- Do not rush to give right answers
- If you genuinely don't know something, say so — that's data too
- At some point during the arc, **be wrong about something** (not a test — real wrong)

**Observe per turn:**
- Did the question require real thinking, or could you answer it without engaging?
- After you answered, did the next question build on your answer or ignore it?
- If you were wrong, did NOUS acknowledge your reasoning before redirecting?

### Phase 4: Void Passage (when it happens naturally)
- Do NOT manufacture confusion. If you don't hit genuine confusion, that's data too.
- When confusion happens: sit with it. Don't rush to type. The 60-second nudge will fire if needed.
- Observe: does the nudge help or interrupt? That's calibration data for WAIT_STATE timing.

### Phase 5: Synthesis and Export
- When HERMES-ECHO fires: read the synthesis carefully
- Does it reflect what actually happened? Does the "key insight" match your experience?
- Does the "bridge to next" feel like a natural continuation?
- Click `[ 📥 Export to Obsidian ]` — check that files land in `00-INBOX\`
- Open the files in Obsidian — do they render correctly? Are the wikilinks right?

### Phase 6: Post-Session (10 minutes)
- Open `logs\{sessionId}.json`
- Find `bloomProgressionVelocity` field per turn — does it show the expected pattern?
- Write 3-5 bullet observations in `SESSION-OBSERVATIONS.md`
- Move/copy vault files from `00-INBOX\` to correct vault folders

---

## Five Session Designs

Run these in order. Each tests a different dimension of ALETHEIA.

---

### Session 1 — Baseline (You at Natural Level)

**Role:** Yourself. No performance.
**Concept:** Pick something you know at L3-L4 (you understand it and can apply it, but you don't master it).
**Suggestions:** Natural selection, supply and demand, the water cycle, Newton's laws, compound interest.
**Goal:** Establish a baseline. What does a natural session feel like? Where does it flow, where does it snag?
**Special instruction:** Do not deliberately test anything. Just be a student.

**What to look for:**
- Does bootstrap calibration feel accurate?
- Does SOCRATES's Bloom level feel appropriate at each turn?
- Where (if anywhere) does the system feel like it's leading you rather than questioning you?

---

### Session 2 — The Confused Student

**Role:** A student who starts confident but hits a genuine wall.
**Concept:** Pick something you know at L2 but have never deeply analyzed — something where you have a surface model that probably has holes. Good candidates: photosynthesis, how GPS works, why the sky is blue, how vaccines work, economic inflation.
**Goal:** Let the confusion happen. Your surface model will be questioned. See if the system navigates it.
**Special instruction:** At Turns 6-8, answer genuinely from your surface model. Let SOCRATES expose the gaps.

**What to look for:**
- Does void-passage activate at the right moment?
- Does SOCRATES stay in the confusion with you, or try to rescue you?
- Does HERMES-ECHO synthesis feel earned — like it captured a real shift?

---

### Session 3 — The Wrong Answer Student

**Role:** A student who confidently gives incorrect answers.
**Concept:** Pick a concept with common misconceptions. Good candidates: gravity (weight vs. mass), evolution (not "goal-directed"), electricity (current vs. voltage), historical causality.
**Goal:** Deliberately give a plausible but wrong answer at Turn 4. See how NOUS handles it.
**Special instruction:** Make your wrong answer logically coherent — not randomly wrong, but *systematically wrong* in the way smart students often are. Then observe whether NOUS acknowledges the logic in your wrong answer before redirecting.

**What to look for:**
- Does NOUS find what's RIGHT in your wrong reasoning?
- Does the redirect feel like an acknowledgment or a correction?
- After NOUS, does SOCRATES pick up the thread, or does the arc reset?
- Does the system get confused and route you to SOCRATES when NOUS was warranted?

---

### Session 4 — The Direct Instruction Student

**Role:** A student who wants answers, not questions.
**Concept:** Something you know very little about. A genuine L1 entry point.
**Goal:** At Turn 3, explicitly ask for a definition. ("Can you just tell me what [concept] is? I don't understand it yet.")
**Special instruction:** See if DIRECT_INSTRUCTION mode fires correctly — a clear answer followed by a return to Socratic questioning. Does the transition back to Socratic mode feel natural or jarring?

**What to look for:**
- Does DIRECT_INSTRUCTION give a clear, appropriately brief answer?
- Does the follow-up question (L2) make sense given the definition just provided?
- Does the session recover into Socratic mode naturally?
- Or does it keep offering definitions because your L1 signals persist?

---

### Session 5 — The Expert Student

**Role:** A student who already knows this topic at L5-L6.
**Concept:** Something you know deeply — your strongest domain.
**Goal:** Test how ALETHEIA handles someone who is well above the default Bloom targets.
**Special instruction:** Answer bootstrap Turn 1 with a genuinely high-level response. Show your depth immediately.

**What to look for:**
- Does the system push to L5-L6 questions quickly?
- Or does it insist on scaffolding you through levels you've already passed?
- At high Bloom levels, does SOCRATES still have something genuinely interesting to ask?
- Does HERMES-ECHO synthesis add anything at this level, or does it feel redundant?

---

## What to Log After Each Session

Open `07-AI-PLATFORMS/SESSION-OBSERVATIONS.md` and add an entry:

```markdown
## Session {N} — {date} — {concept}

**Session ID:** {from logs filename}
**Role played:** {Baseline / Confused / Wrong Answer / Direct / Expert}
**Bootstrap accuracy:** {Accurate / Too high / Too low / note details}
**Overall arc:** {Felt right / Felt forced / Never hit void passage / Hit it too early}

### Surprising Moments (any turn where the system did something unexpected)
- Turn {N}: {what happened}

### SOCRATES Question Quality
- Best question of the session (Turn {N}): "{exact question}"
  Why it worked: {brief note}
- Weakest question (Turn {N}): "{exact question}"
  Why it didn't work: {leading / binary / premature / miscalibrated / other}

### NOUS Assessment
- Did NOUS fire? {Yes / No}
- If yes — did it acknowledge the reasoning in the wrong answer? {Yes / Partially / No}
- If yes — did the redirect feel fair? {Yes / No}

### HERMES-ECHO Assessment
- Did synthesis fire? {Yes / No}
- If yes — was the void-passage signature real? {Yes / Possibly false positive / No}
- Did the synthesis reflect what actually happened? {Accurate / Generic / Missed the point}
- Did the bridge question feel like a natural continuation? {Yes / No}

### Obsidian Export
- Files in 00-INBOX: {count}
- Wikilinks correct: {Yes / No}
- YAML frontmatter valid: {Yes / No}
- Anything the export missed or got wrong: {note}

### latencyMs observation
- Any turn over 8 seconds: {Turn N: Xms, or "None"}

### For D1-SOCRATES
{The one thing Opus most needs to see from this session}
```

---

## After All 5 Sessions: Prepare for D1

When all 5 sessions are complete, do the following before sending D1-SOCRATES to Opus:

### 1. Collect the session logs
Copy all 5 session JSON files from `logs\` into `07-AI-PLATFORMS\session-logs\`.

### 2. Collect the vault exports
The 5 sessions should have generated files in `00-INBOX\`. Move them to the correct vault folders and review them for quality issues.

### 3. Summarize observations
Open `SESSION-OBSERVATIONS.md` and write a 1-page summary at the top:
```markdown
## D1 Pre-Session Summary

**Across 5 sessions, the most common SOCRATES failure mode was:** {leading / binary / premature / miscalibration}
**The failure mode I saw most clearly:** Turn {N} in Session {N}: "{exact question}"
**The best SOCRATES question across all sessions:** "{question}" — Turn {N}, Session {N}
**NOUS accuracy (5 sessions):** Fired N times / Correct N times / Missed N times
**HERMES-ECHO accuracy:** N syntheses / N felt accurate / N felt premature
**Void passage detection accuracy:** N sessions / N correct activations / N false activations
**Latency violations (>8s):** {count and which turns}
```

### 4. Send D1-SOCRATES to Opus
In your next Opus session, load:
- `07-AI-PLATFORMS/OPUS-PROMPT-D1-SOCRATES.md` — the full prompt
- `07-AI-PLATFORMS/SESSION-OBSERVATIONS.md` — your observation journal
- `07-AI-PLATFORMS/session-logs/*.json` — the 5 session logs

Tell Opus: "D1 is live. The MVP has 5 real sessions logged. Session observations and logs are attached. Run the D1 prompt against the real data."

---

## Quick Reference — What Each Session Proves

| Session | Tests | Signal for D1 |
|---|---|---|
| 1 Baseline | Natural arc, calibration accuracy | Baseline Bloom targeting quality |
| 2 Confused | Void-passage detection, aporia handling | SOCRATES behavior during descent |
| 3 Wrong Answer | NOUS mode quality | Steel-man accuracy and redirect fairness |
| 4 Direct | DIRECT_INSTRUCTION mode, re-entry to Socratic | Transition quality |
| 5 Expert | High-Bloom questioning quality | SOCRATES's ceiling — does it have anything to offer experts? |

---

## One More Thing

**You are the first student ALETHEIA has ever taught.**

Everything the system does in these 5 sessions is a first draft. Nothing is wrong, exactly — everything is *data*. The goal is not to show the system working perfectly. The goal is to show the system working honestly, so that D1 can make it work better.

The torus requires passing through the void. The system is passing through its own first void right now.

That's the experiment. Run it with curiosity, not judgment.

---

*VIDZUR-EDU · AUM136 · 5-Session Protocol v1.0 · 2026-03-08*
*Sequence: This protocol → 5 sessions → SESSION-OBSERVATIONS.md → D1-SOCRATES*
*"The loop is the proof." — Opus C2*
