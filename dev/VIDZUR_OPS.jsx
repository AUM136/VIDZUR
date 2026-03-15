import { useState } from "react";

const COLORS = {
  bg: "#0a0a0f",
  panel: "#0f0f1a",
  border: "#1a1a2e",
  accent: "#c8a96e",
  accent2: "#6e8dc8",
  accent3: "#6ec8a9",
  muted: "#4a4a6a",
  text: "#d4d4e8",
  heading: "#f0ead6",
};

const tabs = [
  { id: "stack", label: "AI STACK" },
  { id: "prompts", label: "PROMPT TEMPLATES" },
  { id: "platforms", label: "PLATFORMS" },
  { id: "workflow", label: "DAILY OPS" },
  { id: "setup", label: "SETUP STEPS" },
];

const aiStack = [
  {
    name: "NOUS",
    model: "Claude Opus",
    role: "Architect — Council of Elders",
    freq: "Monthly or less",
    cost: "High",
    color: "#c8a96e",
    use: "Irreversible architectural decisions only. Database schema. Curriculum philosophy. Governance model. System design that touches everything.",
    never: "Daily iteration, brainstorming, drafting, debugging, content generation.",
    trigger: "\"This decision will be hard to undo\" — that's your signal to convene NOUS.",
    prompt_hint: "Send ONE dense prompt with full context. Get recommendation. Implement with SOCRATES.",
  },
  {
    name: "SOCRATES",
    model: "Claude Sonnet (this session)",
    role: "Contractor — Daily Brain",
    freq: "Daily",
    cost: "Medium",
    color: "#6e8dc8",
    use: "Everything: outlining books, curriculum development, prompt engineering, code, writing, research synthesis, Socratic dialogue simulation, iteration.",
    never: "Nothing is off-limits here. This is your workhorse.",
    trigger: "Default. Always start here.",
    prompt_hint: "Keep project files in context. Use Projects to maintain memory. Reference VIDZUR files explicitly.",
  },
  {
    name: "HERMES-ECHO",
    model: "Claude Haiku / GPT-4o mini",
    role: "Messenger — High Volume Light Tasks",
    freq: "As needed",
    cost: "Low",
    color: "#6ec8a9",
    use: "Batch classification, tagging content, generating options lists, quick lookups, summarizing long docs you'll feed to SOCRATES.",
    never: "Deep reasoning, architectural decisions, nuanced writing.",
    trigger: "\"I need 50 of these\" or \"pre-process this before I think about it.\"",
    prompt_hint: "API calls via Python script on ATHELSTAN. Automate with LangChain.",
  },
  {
    name: "NAMZU-CORE",
    model: "Llama 3.1 70B / Mistral quantized (Ollama)",
    role: "Offline Brain — ATHELSTAN local",
    freq: "Development only",
    cost: "Free (local)",
    color: "#a96ec8",
    use: "Testing offline survival AI behavior. Private data that shouldn't leave your machine. Development iterations before deploying to API.",
    never: "Replacing cloud models for quality work — local quantized models are capable but not Sonnet-level.",
    trigger: "\"I don't want this leaving my machine\" or \"testing VIDZUR-TERRA logic.\"",
    prompt_hint: "Ollama + Open WebUI on ATHELSTAN. Same interface feel as Claude.",
  },
];

const platforms = [
  {
    category: "CORE AI (Get Accounts Now)",
    items: [
      { name: "Anthropic Claude", url: "claude.ai", priority: "⬛ ACTIVE", note: "Pro plan minimum. Projects feature is your living document system.", action: "You're here." },
      { name: "Anthropic API", url: "console.anthropic.com", priority: "🔴 CRITICAL", note: "Direct API for building SOCRATES engine. Enables Opus surgical use.", action: "Set up → get API key → store in .env on ATHELSTAN." },
      { name: "OpenAI", url: "platform.openai.com", priority: "🔴 CRITICAL", note: "o1/o3 for reasoning tasks NOUS can't handle. GPT-4o for multimodal input.", action: "Account + API key. Start with $20 credit." },
      { name: "Google Gemini", url: "aistudio.google.com", priority: "🟡 IMPORTANT", note: "2M token context window — entire VIDZUR corpus in one prompt. Free tier generous.", action: "Google account → AI Studio → free API key." },
      { name: "Perplexity Pro", url: "perplexity.ai", priority: "🟡 IMPORTANT", note: "Real-time research with citations. Replaces most Google searches for VIDZUR research.", action: "$20/mo. Use for sourcing content for all four books." },
      { name: "HuggingFace", url: "huggingface.co", priority: "🟡 IMPORTANT", note: "Model hub for NAMZU-CORE. Download Llama, Mistral, Phi. Free.", action: "Account → token → configure Ollama to pull from HF." },
    ]
  },
  {
    category: "DEVELOPMENT STACK (Set Up Week 1)",
    items: [
      { name: "GitHub", url: "github.com", priority: "🔴 CRITICAL", note: "All VIDZUR code. GPL v3 license from day one. Public repos = distribution.", action: "Org: vidzur-project. Repos: vidzur-edu, vidzur-terra, vidzur-logos." },
      { name: "Ollama", url: "ollama.ai", priority: "🔴 CRITICAL", note: "Local LLM runner on ATHELSTAN. Pull: llama3.1:70b, mistral, phi3.", action: "Install on ATHELSTAN → ollama pull llama3.1:70b" },
      { name: "Open WebUI", url: "openwebui.com", priority: "🟡 IMPORTANT", note: "Chat interface for local Ollama models. Feels like Claude.", action: "Docker install on ATHELSTAN." },
      { name: "Hugging Face Spaces", url: "huggingface.co/spaces", priority: "🟢 LATER", note: "Free hosting for SOCRATES demo. Gradio or Streamlit frontend.", action: "Deploy prototype here before building full stack." },
    ]
  },
  {
    category: "KNOWLEDGE MANAGEMENT",
    items: [
      { name: "Obsidian", url: "obsidian.md", priority: "🔴 CRITICAL", note: "Primary knowledge vault. Bidirectional links. Offline first. VIDZUR master vault.", action: "Install → create VIDZUR vault → sync via Git or Obsidian Sync." },
      { name: "Notion (optional)", url: "notion.so", priority: "🟢 OPTIONAL", note: "Public-facing roadmap/wiki. But Obsidian-first for private work.", action: "Only if you need a public-facing doc." },
      { name: "Zotero", url: "zotero.org", priority: "🟡 IMPORTANT", note: "Citation manager for book research. Auto-generates bibliographies.", action: "Free. Install browser extension → capture as you research." },
    ]
  },
  {
    category: "COMMUNICATION & BROADCAST",
    items: [
      { name: "Substack", url: "substack.com", priority: "🟡 IMPORTANT", note: "VIDZUR-LOGOS public voice. Seeds book ideas. Builds audience pre-launch.", action: "Create as AUM136. First post: the SPANDA concept." },
      { name: "X/Twitter", url: "x.com", priority: "🟢 OPTIONAL", note: "Thread format for ideas. Reach futurist/tech/philosophy audience.", action: "Handle: @AUM136 or @vidzur" },
    ]
  }
];

const promptTemplates = [
  {
    name: "NOUS — Architectural Decision",
    model: "Claude Opus",
    when: "Before any decision that's hard to undo",
    template: `CONTEXT: Project VIDZUR — Open Source Education System (VIDZUR-EDU)
PHILOSOPHICAL FOUNDATION: SPANDA — toroidal knowledge systems, Socratic method at scale
DECISION REQUIRED: [Specific architectural question]

FULL CONTEXT:
- Population served: [ages, tech access, geography]
- Constraints: [technical, financial, ethical]
- Current state: [what exists now]
- Options considered: [2-3 options with your initial analysis]
- What's irreversible: [what will be hard to change later]

TRADEOFFS I SEE:
[Your analysis — force yourself to think before asking NOUS]

WHAT I NEED:
1. Recommended approach with reasoning
2. What I'm missing in my analysis
3. The strongest argument against your recommendation
4. What would make you change this recommendation

Steel-man any position you reject before recommending against it.`
  },
  {
    name: "SOCRATES — Socratic Dialogue Design",
    model: "Claude Sonnet",
    when: "Developing curriculum questions and AI tutor prompts",
    template: `ROLE: You are designing SOCRATES — the AI Socratic engine for VIDZUR-EDU.
LEARNER PROFILE: [age range, prior knowledge, cognitive style if known]
TOPIC AREA: [content pillar — e.g., Power and Systems, Psychology, History as Pattern]
ENTRY POINT: [what the learner just said or asked or observed]

DESIGN TASK: Generate a sequence of 5 Socratic questions that:
1. Start from the learner's exact words (honor where they are)
2. Each question creates productive discomfort — not confusion, not boredom
3. The sequence leads toward [specific insight]
4. Question 3 should present the strongest opposing view (steel-man function)
5. End with a question the learner can only answer by doing something

CONSTRAINTS:
- Never answer — only ask
- Never praise emptily — validate genuine insight specifically
- If learner is stuck, lower the floor, don't raise the ceiling

OUTPUT: 5 questions + brief rationale for each.`
  },
  {
    name: "SOCRATES — Book Chapter Development",
    model: "Claude Sonnet",
    when: "Writing sessions for VIDZUR-LOGOS books",
    template: `WRITING SESSION — VIDZUR-LOGOS
BOOK: [Title — e.g., "The Indifferent Room"]
CHAPTER/SECTION: [Specific section]
WORD TARGET: [e.g., 2,000 words draft]

AUTHOR VOICE (AUM136 principles):
- Concrete before abstract — every concept lands through a specific story first
- Respects reader intelligence — doesn't over-explain
- Historically grounded — tested against what happened, not what should have
- Actionable — reader leaves with a framework they can use
- Tone: [specific tone for this book]

WHAT I'M TRYING TO SAY: [Your thesis in plain language]
OPENING IMAGE/STORY: [The concrete entry point]
WHERE IT NEEDS TO GO: [The insight the reader should arrive at]

BEFORE YOU DRAFT:
1. What am I actually trying to say here? (Push me to clarify)
2. Who benefits from people NOT knowing this?
3. What's the strongest argument against this thesis?
4. What would have to be true for this to be wrong?

Then draft.`
  },
  {
    name: "SOCRATES — Living Document Update",
    model: "Claude Sonnet",
    when: "End of each working session — updating project files",
    template: `SESSION DEBRIEF — VIDZUR PROJECT
Date: [date]
Session focus: [what you worked on]

DECISIONS MADE:
- [List any architectural or directional decisions]

INSIGHTS DEVELOPED:
- [New understanding or connections made]

NEXT ACTIONS (specific, not vague):
- [ ] [Action] → [Which sub-project] → [Time estimate]

OPEN QUESTIONS (for next session or NOUS):
- [Question]

UPDATE NEEDED IN: [list which .md files need updating]

OUTPUT: Draft the update text for each file that needs it, formatted for direct insertion.`
  },
  {
    name: "HERMES-ECHO — Batch Processing",
    model: "Claude Haiku / GPT-4o mini via API",
    when: "High-volume lightweight tasks — classify, tag, generate options",
    template: `TASK TYPE: [classify / tag / summarize / generate-options / extract]
VOLUME: [number of items]
INPUT FORMAT: [list / text / CSV]

CLASSIFICATION SCHEMA: [your categories]
OUTPUT FORMAT: [JSON / CSV / numbered list]

ITEMS:
[paste batch here]

Return ONLY the output in the specified format. No explanation.`
  },
];

const setupSteps = [
  {
    phase: "PHASE 1: FOUNDATION (This Week)",
    color: "#c8a96e",
    steps: [
      {
        n: 1,
        title: "Claude Projects — Living Document System",
        detail: "You're already in a Project. Here's how to use it properly:",
        actions: [
          "Add all 5 VIDZUR .md files to this Project's knowledge (Settings → Project Knowledge)",
          "At the END of every session, run the 'Living Document Update' prompt template",
          "I'll draft the update text → you paste it into the actual files → re-upload",
          "This keeps your docs current without manual effort",
        ]
      },
      {
        n: 2,
        title: "Anthropic API Account",
        detail: "Required to build SOCRATES as an actual product, not just a conversation.",
        actions: [
          "Go to console.anthropic.com → create account",
          "Add payment method → generate API key",
          "Store key: ATHELSTAN → create /home/[you]/vidzur/.env → ANTHROPIC_API_KEY=sk-...",
          "Install: pip install anthropic langchain",
          "Test: python -c \"import anthropic; print('SOCRATES ready')\"",
        ]
      },
      {
        n: 3,
        title: "Ollama — Local AI on ATHELSTAN",
        detail: "NAMZU-CORE lives here. ATHELSTAN's RTX 5080 handles 70B quantized models.",
        actions: [
          "curl -fsSL https://ollama.ai/install.sh | sh",
          "ollama pull llama3.1:70b (40GB — runs on RTX 5080 with room)",
          "ollama pull phi3:mini (2.3GB — fast, lightweight HERMES-ECHO tasks)",
          "ollama pull mistral (4.1GB — survival AI candidate)",
          "Test: ollama run llama3.1:70b 'What do you know about water purification?'",
          "Install Open WebUI: docker run -d -p 3000:8080 --gpus all ghcr.io/open-webui/open-webui:cuda",
        ]
      },
      {
        n: 4,
        title: "GitHub Organization",
        detail: "GPL v3 from day one. Public repos = distribution strategy.",
        actions: [
          "Create GitHub org: vidzur-project",
          "Repos to create: vidzur-edu, vidzur-terra, vidzur-logos, vidzur-core",
          "Add GPL v3 LICENSE to each",
          "First commit: the current .md project files (your founding documents)",
          "README.md = your manifesto excerpt from VIDZUR_MASTER.md",
        ]
      },
      {
        n: 5,
        title: "Obsidian VIDZUR Vault",
        detail: "The master knowledge graph. Everything connects here.",
        actions: [
          "Install Obsidian (obsidian.md)",
          "Create vault: VIDZUR-MASTER at ~/Documents/VIDZUR/",
          "Import all 5 .md files as starting notes",
          "Install plugins: Dataview, Templater, Kanban, Git",
          "Create daily note template (see prompt template: Living Document Update)",
          "Link all project files with [[wiki links]] — let the graph emerge",
        ]
      },
    ]
  },
  {
    phase: "PHASE 2: AI STACK (Week 2)",
    color: "#6e8dc8",
    steps: [
      {
        n: 6,
        title: "OpenAI + Perplexity Accounts",
        detail: "Research and reasoning layer.",
        actions: [
          "platform.openai.com → account → $20 API credit",
          "Use o1 for reasoning tasks: 'What's the strongest academic argument against [thesis]?'",
          "perplexity.ai → Pro ($20/mo) → primary research tool",
          "Perplexity use: source-gathering for book research, fact-checking claims",
        ]
      },
      {
        n: 7,
        title: "Google Gemini API",
        detail: "2M token context = entire VIDZUR corpus + full conversations in one prompt.",
        actions: [
          "aistudio.google.com → sign in with Google",
          "Get API key (generous free tier)",
          "Use case: feed entire knowledge base + user query for retrieval",
          "This becomes the backbone of SOCRATES knowledge retrieval layer",
        ]
      },
      {
        n: 8,
        title: "HuggingFace Account",
        detail: "Model access, community, and eventual deployment.",
        actions: [
          "huggingface.co → create account",
          "Generate access token → add to .env: HF_TOKEN=hf_...",
          "Follow: meta-llama, mistralai, microsoft (Phi) organizations",
          "Future: host SOCRATES demo on HF Spaces (free, GPU-backed)",
        ]
      },
      {
        n: 9,
        title: "SOCRATES Prototype — First Build",
        detail: "Turn the AI stack concept into actual running code.",
        actions: [
          "Create: ~/vidzur/socrates/socrates_v0.py",
          "Use the SOCRATES prompt template as the system prompt",
          "Build simple CLI: input → Sonnet API → Socratic question back",
          "Test with: 'Why didn't the generals turn around?'",
          "Iterate until the Socratic loop feels authentic",
          "Run through NOUS (Opus) for architectural review before expanding",
        ]
      },
    ]
  },
  {
    phase: "PHASE 3: PUBLIC PRESENCE (Week 3-4)",
    color: "#6ec8a9",
    steps: [
      {
        n: 10,
        title: "Substack as AUM136",
        detail: "Seed the ideas. Build audience before the product exists.",
        actions: [
          "substack.com → create publication: AUM136 or VIDZUR",
          "First post: 'The Indifferent Room' — the McGinnis moment as hook",
          "Second post: 'What is SPANDA?' — philosophy accessible",
          "Third post: 'The Oldest Clay Tablet' — survival AI concept",
          "Post cadence: 2x/month minimum. Each post = book chapter seed.",
        ]
      },
      {
        n: 11,
        title: "First NOUS Session — Architecture Review",
        detail: "Convene the council of elders for the first real architectural decision.",
        actions: [
          "Decision to bring to NOUS: SOCRATES learner data model",
          "Prepare: full context prompt using the NOUS template",
          "Question: 'How do we track cognitive development without grades?'",
          "Output: database schema + philosophical framework",
          "Implement with SOCRATES, not NOUS",
        ]
      },
    ]
  },
];

export default function VIDZUROps() {
  const [activeTab, setActiveTab] = useState("stack");
  const [expandedPrompt, setExpandedPrompt] = useState(null);
  const [expandedStep, setExpandedStep] = useState(null);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const copyToClipboard = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div style={{
      background: COLORS.bg,
      minHeight: "100vh",
      fontFamily: "'Courier New', monospace",
      color: COLORS.text,
      padding: "0",
    }}>
      {/* Header */}
      <div style={{
        borderBottom: `1px solid ${COLORS.border}`,
        padding: "24px 32px 20px",
        background: COLORS.panel,
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 4 }}>
          <span style={{ color: COLORS.accent, fontSize: 11, letterSpacing: 4, fontWeight: 700 }}>PROJECT VIDZUR</span>
          <span style={{ color: COLORS.muted, fontSize: 10 }}>|</span>
          <span style={{ color: COLORS.muted, fontSize: 10, letterSpacing: 2 }}>AUM136 OPERATIONAL COMMAND</span>
        </div>
        <h1 style={{
          color: COLORS.heading,
          fontSize: 22,
          fontWeight: 400,
          margin: 0,
          letterSpacing: 1,
        }}>
          VIDZUR_OPS <span style={{ color: COLORS.accent2, fontSize: 14 }}>// living document</span>
        </h1>
        <div style={{ marginTop: 8, display: "flex", gap: 20, fontSize: 10, color: COLORS.muted }}>
          <span>EDU · TERRA · LOGOS</span>
          <span>ATHELSTAN · HERMES · DAIMON</span>
          <span>7.83 Hz · 136.1 Hz</span>
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        display: "flex",
        borderBottom: `1px solid ${COLORS.border}`,
        background: COLORS.panel,
        padding: "0 32px",
        gap: 0,
        overflowX: "auto",
      }}>
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            style={{
              background: "none",
              border: "none",
              borderBottom: activeTab === t.id ? `2px solid ${COLORS.accent}` : "2px solid transparent",
              color: activeTab === t.id ? COLORS.accent : COLORS.muted,
              padding: "12px 20px",
              cursor: "pointer",
              fontSize: 10,
              letterSpacing: 3,
              fontFamily: "inherit",
              whiteSpace: "nowrap",
              transition: "color 0.2s",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ padding: "28px 32px", maxWidth: 900, margin: "0 auto" }}>

        {/* AI STACK TAB */}
        {activeTab === "stack" && (
          <div>
            <p style={{ color: COLORS.muted, fontSize: 12, marginBottom: 24, letterSpacing: 1, lineHeight: 1.8 }}>
              Four models. Four roles. The discipline is knowing which one you're talking to and why.
            </p>
            {aiStack.map((ai, i) => (
              <div key={i} style={{
                border: `1px solid ${COLORS.border}`,
                borderLeft: `3px solid ${ai.color}`,
                background: COLORS.panel,
                marginBottom: 16,
                padding: "20px 24px",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <div>
                    <span style={{ color: ai.color, fontWeight: 700, fontSize: 16, letterSpacing: 2 }}>{ai.name}</span>
                    <span style={{ color: COLORS.muted, fontSize: 11, marginLeft: 12 }}>{ai.model}</span>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <span style={{
                      background: COLORS.border,
                      color: COLORS.muted,
                      fontSize: 9,
                      padding: "3px 8px",
                      letterSpacing: 1,
                    }}>{ai.freq}</span>
                    <span style={{
                      background: COLORS.border,
                      color: ai.color,
                      fontSize: 9,
                      padding: "3px 8px",
                      letterSpacing: 1,
                    }}>{ai.cost}</span>
                  </div>
                </div>
                <div style={{ color: COLORS.accent, fontSize: 10, letterSpacing: 2, marginBottom: 8 }}>{ai.role.toUpperCase()}</div>
                <p style={{ fontSize: 12, lineHeight: 1.7, margin: "0 0 8px", color: COLORS.text }}>
                  <span style={{ color: ai.color }}>USE: </span>{ai.use}
                </p>
                <p style={{ fontSize: 12, lineHeight: 1.7, margin: "0 0 8px", color: COLORS.muted }}>
                  <span style={{ color: "#c86e6e" }}>NEVER: </span>{ai.never}
                </p>
                <p style={{ fontSize: 11, lineHeight: 1.7, margin: "0 0 8px", color: COLORS.muted, fontStyle: "italic" }}>
                  TRIGGER: {ai.trigger}
                </p>
                <div style={{
                  background: COLORS.bg,
                  padding: "10px 14px",
                  borderLeft: `2px solid ${ai.color}`,
                  fontSize: 11,
                  color: COLORS.muted,
                  lineHeight: 1.6,
                }}>
                  {ai.prompt_hint}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PROMPT TEMPLATES TAB */}
        {activeTab === "prompts" && (
          <div>
            <p style={{ color: COLORS.muted, fontSize: 12, marginBottom: 24, letterSpacing: 1, lineHeight: 1.8 }}>
              Copy these. Adapt them. They encode the operating principles of VIDZUR into every session.
            </p>
            {promptTemplates.map((pt, i) => (
              <div key={i} style={{
                border: `1px solid ${COLORS.border}`,
                background: COLORS.panel,
                marginBottom: 16,
              }}>
                <div
                  onClick={() => setExpandedPrompt(expandedPrompt === i ? null : i)}
                  style={{
                    padding: "16px 20px",
                    cursor: "pointer",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <span style={{ color: COLORS.accent, fontSize: 13, fontWeight: 700 }}>{pt.name}</span>
                    <span style={{ color: COLORS.muted, fontSize: 10, marginLeft: 12 }}>→ {pt.model}</span>
                  </div>
                  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <span style={{ color: COLORS.muted, fontSize: 10 }}>{pt.when}</span>
                    <span style={{ color: COLORS.accent2, fontSize: 14 }}>{expandedPrompt === i ? "↑" : "↓"}</span>
                  </div>
                </div>
                {expandedPrompt === i && (
                  <div style={{ borderTop: `1px solid ${COLORS.border}`, padding: "16px 20px" }}>
                    <div style={{
                      background: COLORS.bg,
                      padding: "16px",
                      fontSize: 11,
                      lineHeight: 1.8,
                      color: COLORS.text,
                      whiteSpace: "pre-wrap",
                      marginBottom: 12,
                      border: `1px solid ${COLORS.border}`,
                    }}>
                      {pt.template}
                    </div>
                    <button
                      onClick={() => copyToClipboard(pt.template, i)}
                      style={{
                        background: copiedIndex === i ? COLORS.accent3 : COLORS.border,
                        border: "none",
                        color: COLORS.heading,
                        padding: "8px 16px",
                        cursor: "pointer",
                        fontSize: 10,
                        letterSpacing: 2,
                        fontFamily: "inherit",
                        transition: "background 0.2s",
                      }}
                    >
                      {copiedIndex === i ? "COPIED ✓" : "COPY TEMPLATE"}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* PLATFORMS TAB */}
        {activeTab === "platforms" && (
          <div>
            <p style={{ color: COLORS.muted, fontSize: 12, marginBottom: 24, letterSpacing: 1, lineHeight: 1.8 }}>
              Minimum viable platform stack. Priority order: red before yellow before green.
            </p>
            {platforms.map((cat, ci) => (
              <div key={ci} style={{ marginBottom: 28 }}>
                <div style={{
                  color: COLORS.accent,
                  fontSize: 10,
                  letterSpacing: 3,
                  marginBottom: 12,
                  borderBottom: `1px solid ${COLORS.border}`,
                  paddingBottom: 8,
                }}>
                  {cat.category}
                </div>
                {cat.items.map((item, ii) => (
                  <div key={ii} style={{
                    display: "flex",
                    gap: 16,
                    padding: "12px 16px",
                    background: COLORS.panel,
                    marginBottom: 6,
                    border: `1px solid ${COLORS.border}`,
                    alignItems: "flex-start",
                  }}>
                    <span style={{ fontSize: 14, flexShrink: 0, marginTop: 2 }}>{item.priority.split(" ")[0]}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", gap: 12, alignItems: "baseline", marginBottom: 4 }}>
                        <span style={{ color: COLORS.heading, fontSize: 13, fontWeight: 700 }}>{item.name}</span>
                        <span style={{ color: COLORS.muted, fontSize: 10 }}>{item.url}</span>
                      </div>
                      <p style={{ fontSize: 11, color: COLORS.text, margin: "0 0 6px", lineHeight: 1.6 }}>{item.note}</p>
                      <p style={{ fontSize: 10, color: COLORS.accent2, margin: 0, fontStyle: "italic" }}>→ {item.action}</p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* DAILY OPS TAB */}
        {activeTab === "workflow" && (
          <div>
            <p style={{ color: COLORS.muted, fontSize: 12, marginBottom: 24, letterSpacing: 1, lineHeight: 1.8 }}>
              The daily rhythm. Consistency compounds. These are the loops that build VIDZUR.
            </p>

            {[
              {
                title: "SESSION OPEN",
                color: COLORS.accent,
                items: [
                  "Open this Project in Claude (SOCRATES session begins)",
                  "State: 'Today I'm working on [EDU/TERRA/LOGOS] — specifically [X]'",
                  "Review last session's NEXT ACTIONS from Obsidian daily note",
                  "Identify if anything needs NOUS (architectural) vs SOCRATES (daily) handling",
                ]
              },
              {
                title: "WORKING SESSION",
                color: COLORS.accent2,
                items: [
                  "SOCRATES (Sonnet): drafting, iterating, building, writing",
                  "If you hit a decision that's hard to undo → PAUSE. Prepare NOUS prompt.",
                  "If you need real-time research → Perplexity Pro (not general web search)",
                  "If you need 50 of something → HERMES-ECHO via API script",
                  "If you need offline/private → NAMZU-CORE on ATHELSTAN",
                ]
              },
              {
                title: "SESSION CLOSE",
                color: COLORS.accent3,
                items: [
                  "Run the 'Living Document Update' prompt template",
                  "I draft update text → you review → paste into actual .md files",
                  "Re-upload updated files to this Project",
                  "Add NEXT ACTIONS to Obsidian daily note",
                  "Commit any code changes to GitHub: git commit -m '[project]: [what changed]'",
                ]
              },
              {
                title: "WEEKLY REVIEW (Sunday)",
                color: "#a96ec8",
                items: [
                  "Review all NEXT ACTIONS across all three sub-projects",
                  "Identify any decisions ready for NOUS session",
                  "Write one Substack post (AUM136 voice — seed an idea)",
                  "Check: am I on NOUS tasks or grinding SOCRATES tasks that are actually architectural?",
                  "Update VIDZUR_MASTER.md with any directional changes",
                ]
              },
            ].map((block, i) => (
              <div key={i} style={{
                border: `1px solid ${COLORS.border}`,
                borderLeft: `3px solid ${block.color}`,
                background: COLORS.panel,
                marginBottom: 16,
                padding: "18px 22px",
              }}>
                <div style={{ color: block.color, fontSize: 10, letterSpacing: 3, marginBottom: 12, fontWeight: 700 }}>
                  {block.title}
                </div>
                {block.items.map((item, ii) => (
                  <div key={ii} style={{
                    display: "flex",
                    gap: 10,
                    marginBottom: 8,
                    fontSize: 12,
                    lineHeight: 1.6,
                    color: COLORS.text,
                  }}>
                    <span style={{ color: block.color, flexShrink: 0 }}>→</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            ))}

            {/* The Living Document Loop */}
            <div style={{
              border: `1px solid ${COLORS.accent}`,
              background: COLORS.panel,
              padding: "20px 24px",
              marginTop: 24,
            }}>
              <div style={{ color: COLORS.accent, fontSize: 10, letterSpacing: 3, marginBottom: 12 }}>
                THE LIVING DOCUMENT LOOP
              </div>
              <div style={{ fontSize: 12, lineHeight: 2, color: COLORS.text }}>
                <div>You work in session → insights emerge</div>
                <div style={{ color: COLORS.muted, marginLeft: 20 }}>↓</div>
                <div>End of session: 'Living Document Update' prompt</div>
                <div style={{ color: COLORS.muted, marginLeft: 20 }}>↓</div>
                <div>I draft additions to your .md files</div>
                <div style={{ color: COLORS.muted, marginLeft: 20 }}>↓</div>
                <div>You paste → save → re-upload to Project</div>
                <div style={{ color: COLORS.muted, marginLeft: 20 }}>↓</div>
                <div>Next session opens with full updated context</div>
                <div style={{ color: COLORS.muted, marginLeft: 20 }}>↓</div>
                <div style={{ color: COLORS.accent }}>The system teaches itself as it grows.</div>
              </div>
            </div>
          </div>
        )}

        {/* SETUP STEPS TAB */}
        {activeTab === "setup" && (
          <div>
            <p style={{ color: COLORS.muted, fontSize: 12, marginBottom: 24, letterSpacing: 1, lineHeight: 1.8 }}>
              Sequential. Don't skip phases. Each enables the next.
            </p>
            {setupSteps.map((phase, pi) => (
              <div key={pi} style={{ marginBottom: 32 }}>
                <div style={{
                  color: phase.color,
                  fontSize: 11,
                  letterSpacing: 3,
                  marginBottom: 16,
                  borderBottom: `1px solid ${COLORS.border}`,
                  paddingBottom: 8,
                  fontWeight: 700,
                }}>
                  {phase.phase}
                </div>
                {phase.steps.map((step, si) => (
                  <div key={si} style={{
                    border: `1px solid ${COLORS.border}`,
                    background: COLORS.panel,
                    marginBottom: 10,
                  }}>
                    <div
                      onClick={() => setExpandedStep(expandedStep === `${pi}-${si}` ? null : `${pi}-${si}`)}
                      style={{
                        padding: "14px 18px",
                        cursor: "pointer",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                        <span style={{
                          color: phase.color,
                          fontSize: 11,
                          fontWeight: 700,
                          background: COLORS.bg,
                          padding: "2px 8px",
                          minWidth: 24,
                          textAlign: "center",
                        }}>{step.n}</span>
                        <span style={{ color: COLORS.heading, fontSize: 13 }}>{step.title}</span>
                      </div>
                      <span style={{ color: COLORS.muted, fontSize: 12 }}>
                        {expandedStep === `${pi}-${si}` ? "↑" : "↓"}
                      </span>
                    </div>
                    {expandedStep === `${pi}-${si}` && (
                      <div style={{ borderTop: `1px solid ${COLORS.border}`, padding: "14px 18px" }}>
                        <p style={{ fontSize: 12, color: COLORS.muted, margin: "0 0 12px", fontStyle: "italic", lineHeight: 1.6 }}>
                          {step.detail}
                        </p>
                        {step.actions.map((action, ai) => (
                          <div key={ai} style={{
                            display: "flex",
                            gap: 10,
                            marginBottom: 8,
                            fontSize: 11,
                            lineHeight: 1.6,
                            color: COLORS.text,
                          }}>
                            <span style={{ color: phase.color, flexShrink: 0 }}>▸</span>
                            <code style={{
                              background: action.startsWith("ollama") || action.startsWith("curl") || action.startsWith("pip") || action.startsWith("docker") || action.startsWith("git") ? COLORS.bg : "transparent",
                              padding: action.startsWith("ollama") || action.startsWith("curl") || action.startsWith("pip") || action.startsWith("docker") || action.startsWith("git") ? "2px 6px" : 0,
                              color: action.startsWith("ollama") || action.startsWith("curl") || action.startsWith("pip") || action.startsWith("docker") || action.startsWith("git") ? COLORS.accent3 : COLORS.text,
                              fontFamily: "inherit",
                            }}>{action}</code>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ))}

            {/* Pattern Recognition Prompt */}
            <div style={{
              border: `1px solid ${COLORS.accent}`,
              background: COLORS.panel,
              padding: "20px 24px",
              marginTop: 8,
            }}>
              <div style={{ color: COLORS.accent, fontSize: 10, letterSpacing: 3, marginBottom: 12 }}>
                PATTERN I SEE IN YOUR SYSTEM
              </div>
              <p style={{ fontSize: 12, lineHeight: 1.8, color: COLORS.text, margin: "0 0 10px" }}>
                The torus you're describing philosophically IS the operational structure you're building:
              </p>
              <div style={{ fontSize: 12, lineHeight: 2, color: COLORS.muted }}>
                <div><span style={{ color: COLORS.accent }}>LOGOS</span> seeds ideas into minds →</div>
                <div><span style={{ color: COLORS.accent2 }}>EDU</span> develops those minds →</div>
                <div><span style={{ color: COLORS.accent3 }}>TERRA</span> preserves what those minds know →</div>
                <div style={{ color: COLORS.accent }}>LOGOS emerges from what's preserved. The loop.</div>
              </div>
              <p style={{ fontSize: 11, color: COLORS.muted, margin: "12px 0 0", fontStyle: "italic" }}>
                Start where the loop is most fragile: the seed. Book 1, Chapter 1. 
                Everything else depends on someone reading those words first.
              </p>
            </div>
          </div>
        )}

      </div>

      {/* Footer */}
      <div style={{
        borderTop: `1px solid ${COLORS.border}`,
        padding: "16px 32px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontSize: 10,
        color: COLORS.muted,
        letterSpacing: 1,
      }}>
        <span>VIDZUR_OPS // Living Document // Updated each session</span>
        <span style={{ color: COLORS.accent }}>AUM136 · 136.1 Hz · SPANDA</span>
      </div>
    </div>
  );
}
