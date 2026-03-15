# Contributing to VIDZUR

Thank you for your interest in contributing. VIDZUR is early-stage — your input shapes the foundation.

---

## What We Need Most Right Now

- **Testers** — Run ALETHEIA on different hardware and report what breaks
- **ConceptID contributors** — Add knowledge entries to the registry
- **TypeScript developers** — Help build ALETHEIA's agent modules
- **Educators** — Evaluate the Socratic question quality and suggest improvements

---

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR-NAME/vidzur.git`
3. Follow the install guide: `docs/ALETHEIA-INSTALL-GUIDE.md`
4. Verify the core loop works on your machine
5. Pick an issue or improvement and open a pull request

---

## Project Structure

```
vidzur/
├── aletheia/src/
│   ├── agents/        ← SOCRATES, DELPHI, HERMES-ECHO agent implementations
│   ├── core/          ← Core session loop and routing
│   ├── middleware/     ← Request/response processing
│   └── adapters/      ← Ollama API adapter
├── docs/              ← All documentation
└── tests/             ← Test suite
```

---

## Code Standards

- **TypeScript only** — no plain JavaScript files
- **Named exports** — no default exports except in entry points
- **Descriptive variable names** — code is read more than written
- **Comment the "why"** — not the "what." Code shows what. Comments explain decisions.
- **One function, one job** — keep functions under 40 lines where possible

---

## Naming Conventions

This project uses classical naming for systems and agents. New subsystems should follow the pattern. When in doubt, Greek or Latin names that describe function are appropriate.

---

## Adding ConceptIDs

To add knowledge entries to the ConceptID registry:

1. Open `docs/CONCEPTID-REGISTRY.md`
2. Find the appropriate domain table
3. Add a row following the format: `domain.subdomain.concept` | Name | Description
4. If the domain doesn't exist, propose a new one in your PR description
5. Keep concepts atomic — one idea per ConceptID

---

## Reporting Issues

Use GitHub Issues. Include:
- Your hardware specs (RAM, OS, GPU if any)
- Steps to reproduce
- What you expected vs what happened
- Any error messages from the console

---

## Pull Requests

- Branch from `main`
- One concern per PR — don't mix features with bug fixes
- Include a brief description of what you changed and why
- If you're touching agent logic, include a manual test result showing the Socratic loop still works

---

## What's Out of Scope (for now)

- Cloud/server hosting features — VIDZUR is offline-first
- Removing the ConceptID system — it's architectural
- Replacing the Socratic method with passive content delivery

---

## Code of Conduct

Be direct. Be honest. Assume good faith. Don't waste each other's time.  
Contributions that don't improve the project won't be merged. That's not personal.

---

*VIDZUR is GPL v3. Everything you contribute will remain open.*
