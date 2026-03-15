# VIDZUR

![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)
![Status: Active Development](https://img.shields.io/badge/Status-Active%20Development-green)
![Offline First](https://img.shields.io/badge/Offline-First-important)

**Offline-first Socratic education and survival knowledge platform.**

VIDZUR is a community resilience project — an open-source system for learning, teaching, and preserving knowledge without internet infrastructure.

Built because centralized education platforms surveil learners, require subscription fees, and fail when infrastructure does.

---

## What It Is

VIDZUR is built around the belief that **learning is toroidal, not linear.** Knowledge spirals, revisits, deepens. The system is designed around this.

The core application is **ALETHEIA** — a local AI tutor that teaches through the Socratic method: questions, dialogue, and discovery rather than passive content delivery.

**VIDZUR works offline.** No cloud. No subscription. No connection required after setup.

---

## ALETHEIA

ALETHEIA is a Socratic education app that runs on your machine.

- Powered by [Ollama](https://ollama.com) with local language models
- Teaches through questions, not lectures
- Tracks learner progress using a ConceptID system
- Runs on modest hardware (8GB RAM, no GPU required)

**Quick start:** See [ALETHEIA-INSTALL-GUIDE.md](docs/ALETHEIA-INSTALL-GUIDE.md)

---

## Philosophy

Knowledge is organized using **ConceptIDs** — a structured identifier system:

```
domain.subdomain.concept
```

Example: `physics.mechanics.newtons_first_law`

This allows precise tracking of what a learner knows, at what depth, and what they should encounter next.

The philosophical spine of VIDZUR is **SPANDA** — a toroidal creative pulse. The system reflects this: learning cycles back, deepens, and generates new questions from prior answers.

**No telemetry. No user data leaves your machine. No account required. The learner owns their data completely.**

---

## Planned Systems

| System | Description | Status |
|---|---|---|
| ALETHEIA | Socratic education app | Active development |
| YGGDRASIL | LoRa mesh network for offline node sync | Planned |
| DELPHI | Source verification agent | Planned |
| HERMES-ECHO | Knowledge synthesis agent | Planned |

---

## Hardware Requirements

| Component | Minimum |
|---|---|
| RAM | 8GB |
| Storage | 4GB free |
| OS | Windows 10+ |
| GPU | Not required |

---

## Get Started

1. Install prerequisites: [Node.js 20 LTS](https://nodejs.org), [Ollama](https://ollama.com)
2. Clone this repository
3. Follow [ALETHEIA-INSTALL-GUIDE.md](docs/ALETHEIA-INSTALL-GUIDE.md)

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to get involved.

VIDZUR is in active early development. The most useful contributions right now:

- Testing ALETHEIA on different hardware configurations
- Expanding the ConceptID registry
- Improving Socratic question quality

Questions and contributions welcome via GitHub Issues.

---

## License

GNU General Public License v3.0

VIDZUR is free software. Derivatives must remain free and open.
See [LICENSE](LICENSE) for full terms.

---

## Project Structure

```
vidzur/
├── README.md
├── CONTRIBUTING.md
├── LICENSE
├── .gitignore
├── aletheia-mvp/          ← ALETHEIA application
│   ├── src/
│   ├── package.json
│   └── .env.example
├── dev/
└── docs/
    ├── ALETHEIA-INSTALL-GUIDE.md
    ├── CONCEPTID-REGISTRY.md
    ├── LEARNER-DATA-MODEL.md
    └── YGGDRASIL-MESSAGE-PROTOCOL.md
```

---

*Built for resilience. Designed for the long now.*
