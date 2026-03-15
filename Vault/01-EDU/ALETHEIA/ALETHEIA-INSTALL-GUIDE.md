# ALETHEIA INSTALL GUIDE
### How to stand up the VIDZUR Socratic education platform
_Version: 0.1-alpha · Updated: 2026-03-11 · Operator: AUM136_

---

## What You're Installing

**ALETHEIA** is a local, offline-first Socratic education application.  
It runs entirely on your machine — no internet required after setup.

**Stack:**
- Node.js (runtime)
- TypeScript (language)
- Ollama (local LLM server)
- phi3:mini / NAMZU-CORE (language model)

---

## Prerequisites

Before starting, you need:

| Tool | Minimum Version | Check Command |
|---|---|---|
| Node.js | 20.x LTS | `node --version` |
| npm | 9.x+ | `npm --version` |
| Git | Any recent | `git --version` |
| Ollama | Latest | `ollama --version` |
| RAM | 8GB minimum | Task Manager / `free -h` |
| Disk | 4GB free (for model) | — |

**Windows note:** All commands below work in PowerShell or Windows Terminal.  
**GPU:** Not required. ALETHEIA runs on CPU only with phi3:mini.

---

## Step 1 — Install Node.js

Download Node.js 20 LTS from https://nodejs.org  
Choose the LTS (Long-Term Support) version.

Verify after installing:
```
node --version   # should show v20.x.x
npm --version    # should show 9.x or higher
```

---

## Step 2 — Install Ollama

Download Ollama from https://ollama.com/download  
Install and run it. Ollama runs as a background service.

Verify:
```
ollama --version
```

Ollama should be running at `http://localhost:11434`

---

## Step 3 — Pull the NAMZU-CORE Model

NAMZU-CORE is phi3:mini — Microsoft's 3.8B parameter model.

```
ollama pull phi3:mini
```

This downloads approximately 2.2GB. Run it once. It persists locally.

Verify the model is available:
```
ollama list
```
You should see `phi3:mini` in the list.

Test it works:
```
ollama run phi3:mini "What is the Socratic method?"
```

---

## Step 4 — Clone the Repository

```
git clone https://github.com/[YOUR-REPO]/vidzur-aletheia.git
cd vidzur-aletheia
```

Or if you're working from the vault directly on ATHELSTAN:
```
cd C:\VIDZUR\Vault\01-EDU\ALETHEIA
```

---

## Step 5 — Install Dependencies

```
npm install
```

This installs all Node.js packages. Requires internet for the first run.

---

## Step 6 — Configure Environment

Copy the example config:
```
cp .env.example .env
```

Open `.env` and set:
```
OLLAMA_HOST=http://localhost:11434
OLLAMA_MODEL=phi3:mini
PORT=3000
VAULT_PATH=C:\VIDZUR\Vault
```

Adjust `VAULT_PATH` to match your machine.  
On PRAUS (Corinth C:), it should be the same path if BIFROST is syncing correctly.

---

## Step 7 — Build and Run

**Development mode (with live reload):**
```
npm run dev
```

**Production build:**
```
npm run build
npm start
```

ALETHEIA will be available at: `http://localhost:3000`

Open that URL in any browser on the same machine.

---

## Verification — The Core Loop Test

Once running, verify the Socratic loop works:

1. Open `http://localhost:3000`
2. Start a new learning session
3. Enter a subject: "Newton's First Law of Motion"
4. ALETHEIA should generate a Socratic question (e.g. "What do you think happens to a moving object if nothing acts on it?")
5. Answer the question
6. ALETHEIA should evaluate your answer and continue the dialogue

If this loop completes, your installation is working.

---

## Troubleshooting

**"Cannot connect to Ollama"**  
Make sure Ollama is running. On Windows, check the system tray for the Ollama icon.  
Start it manually: `ollama serve`

**"Model not found"**  
Run `ollama pull phi3:mini` again.

**"Port 3000 already in use"**  
Change the PORT in your `.env` file to 3001 or another free port.

**Slow responses from the model**  
Normal on CPU-only hardware. phi3:mini takes 5–30 seconds per response on 8GB RAM without a GPU. This is expected.

**BIFROST sync conflict on .env**  
Never sync your `.env` file between ATHELSTAN and PRAUS. Add it to `.gitignore` and maintain separate config files per machine. The VAULT_PATH will differ between machines.

---

## Machine-Specific Notes

| Machine | Codename | Notes |
|---|---|---|
| Primary | ATHELSTAN (Camelot C:) | Main development machine |
| Demo | PRAUS (Corinth C:) | Presentation / testing only |

Both machines share the vault via BIFROST (Google Drive). Code changes should be committed to git, not synced through BIFROST.

---

## What's Not Included (Post-MVP)

- Multi-user support
- YGGDRASIL mesh integration
- DELPHI source verification
- Learner progress persistence
- HERMES-ECHO synthesis

These are tracked in `06-PRAXIS/BUILDS` and `ALETHEIA-MVP-SPEC.md`.

---

_For architecture questions, consult 04-TECHNE. For vault structure, consult 000-ARIADNE._
