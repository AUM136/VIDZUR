# 07-AI-PLATFORMS
### External AI Platforms Used in VIDZUR Development
### AUM136 | Cross-Platform Consultation Record

---

## Active Platforms

| Platform | Model | Role in VIDZUR | Prompt Set |
|---|---|---|---|
| **Claude** (Anthropic) | Sonnet (primary dev), Opus (framework critique) | Main development AI, architecture, theory | Sets A, B, C, D |
| **ChatGPT** (OpenAI) | GPT-4o | Architecture review, TypeScript-specific | Set B1 |
| **Gemini** (Google) | Gemini 1.5/2.0 Pro | Sacred geometry convergence, Scholar access | Set C2 |
| **Grok** (xAI) | Grok-2 | Speculative physics claims, Track C math | Set C1 |
| **Ollama / NAMZU-CORE** | phi3:mini | Local prototype testing, ALETHEIA dev loop | Local |

---

## Platform-Specific Notes

### Claude
- Opus is the standard for framework critique (most rigorous, best for A1)
- Sonnet is the daily development model (faster, sufficient for architecture)
- Model string for API: `claude-opus-4-6`, `claude-sonnet-4-6`
- Note: Anthropic Claude does NOT use conversation history across sessions — always include context from README.md

### Gemini
- Use for C2 prompt (sacred geometry, cross-cultural convergence) because Gemini has Google Scholar integration
- Useful for multi-document synthesis
- Less reliable for speculative/frontier claims — more cautious than Grok

### Grok
- Use for C1 (topological protection, Majorana formal correspondence) — less content filtering on speculative science
- Good for Track C mathematical development questions
- Less rigorous on citation quality — verify anything it cites

### GPT-4o
- Strong on TypeScript multi-agent architecture (B1)
- Use for architecture review after Claude has done the main design work
- Useful second opinion on DELPHI source chain reliability

### NAMZU-CORE (Local)
- phi3:mini via Ollama — the proof-of-concept that VIDZUR is deployable without cloud
- Running on ATHELSTAN
- Context window: ~4k tokens — keep prompts tight
- Use for: vertical slice testing, SOCRATES question quality testing, router confidence threshold calibration

---

## Consultation Log → `Philosophical Debates With AI.md`

All substantive philosophical debates, framework challenges, and architectural debates with AI platforms are logged in `Philosophical Debates With AI.md` with tagging for Book 2 archival.

---

## Multi-AI Prompts → `prompts/AI-CONSULTATION-PROMPTS.md`

The 10 consultation prompts (Sets A–D) are stored in the prompts folder, kept separate from the main vault so they can be pasted directly into any AI interface.

---

*Cross-reference: prompts/AI-CONSULTATION-PROMPTS.md, Philosophical Debates With AI.md, 06-OPERATIONS/OPERATIONS.md*
