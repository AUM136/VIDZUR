import { useState } from "react";

const VAULT = {
  "000-ARIADNE": {
    role: "Vault governance, rules, auditing",
    subs: ["REGULA", "ONBOARDING", "TEKMAR", "AUDIT-PROTOCOL", "BLOOM-FRAMEWORK"],
    color: "#C9A84C"
  },
  "01-EDU": {
    role: "Curriculum, pedagogy, learning design",
    subs: [],
    color: "#5B8C5A"
  },
  "02-TERRA": {
    role: "Offline knowledge base (~3.5GB budget)",
    subs: [],
    color: "#8B6F47"
  },
  "03-FOUNDRY": {
    role: "Build artifacts and deployments",
    subs: ["MOBILE", "DESKTOP"],
    color: "#B85C38"
  },
  "04-TECHNE": {
    role: "Technical implementation details",
    subs: [],
    color: "#6C5B7B"
  },
  "05-PANTHEON": {
    role: "AI sessions, prompts, agent protocols",
    subs: ["GENERAL-AI-PROMPTS", "SANGHA"],
    color: "#3E7CB1"
  },
  "06-PRAXIS": {
    role: "Field deployment and testing",
    subs: [],
    color: "#45B69C"
  },
  "07-ARCHAION": {
    role: "Archive, history, session records",
    subs: ["PROFILES", "MNEMOSYNE", "BUILDS", "PROTOCOL-HISTORY", "STORAGE"],
    color: "#7B6D8D"
  },
  "08-LOGOS": {
    role: "Architecture canon, schemas, registries",
    subs: ["ROSETTA-SYNTAX", "LANGUAGE-BRIDGES", "_ARCHITECTURE-REGISTRY"],
    color: "#D4A574"
  },
  "09-MYSTERIUM": {
    role: "Philosophical, experimental, speculative",
    subs: [],
    color: "#4A6670"
  }
};

const AGENTS = [
  { name: "ALETHEIA", type: "Application", role: "Socratic education app (MVP)", target: "Student", color: "#C9A84C" },
  { name: "SOCRATES", type: "Agent", role: "Socratic question generation", target: "Student (via ALETHEIA)", color: "#5B8C5A" },
  { name: "HERMES-ECHO", type: "Agent", role: "Synthesis and compression", target: "SOCRATES", color: "#3E7CB1" },
  { name: "DELPHI", type: "Engine", role: "Source verification → ProbeDirective output", target: "SOCRATES only (never student)", color: "#B85C38" },
  { name: "ARIADNE", type: "Auditor", role: "Vault structure integrity", target: "000-ARIADNE", color: "#6C5B7B" },
  { name: "YGGDRASIL", type: "Network", role: "LoRa mesh (planned)", target: "Device mesh", color: "#45B69C" },
  { name: "BIFROST", type: "Sync", role: "Google Drive sync layer", target: "ATHELSTAN ↔ PRAUS", color: "#7B6D8D" },
  { name: "TERRA", type: "Knowledge", role: "Offline knowledge base", target: "DELPHI + SOCRATES", color: "#8B6F47" },
  { name: "MNEMOSYNE", type: "Protocol", role: "Session documentation", target: "07-ARCHAION", color: "#D4A574" },
  { name: "NOUS", type: "AI Advisor", role: "Claude Opus — architecture only", target: "Irreversible decisions", color: "#C9A84C" },
  { name: "SOCRATES-AI", type: "AI Advisor", role: "Claude Sonnet — daily build", target: "Implementation work", color: "#5B8C5A" },
];

const RULES = [
  { id: "R1", title: "Beginner Clarity", summary: "Explain why and how. Copy-paste links. Date/HHmm timestamps. Basic English." },
  { id: "R2", title: "Vault Pathways", summary: "Use vault structure for ALL files. Exact paths after every file. Follow _NAME-CANDIDATE-LIST." },
  { id: "R3", title: "Flat Line Format", summary: "Succinct. Each topic its own line. No empty lines between subjects." },
  { id: "R4", title: "Wikilinks", summary: "ALWAYS [[wikilink]] vault docs, agents, systems, components. Reference [[08-LOGOS/_ARCHITECTURE-REGISTRY]]." },
  { id: "R5", title: "Header Segments", summary: "#ARCHITECTURE #THEORY #BUILD #DECISION #ACTION #REFERENCE — see [[HEADLINE-SCHEMA]]." },
  { id: "R6", title: "AI Routing", summary: "NOUS=architecture. SOCRATES=daily. Follow _PROTOCOL-OPUS|SONNET|GROK. Never Sonnet for irreversible calls." },
  { id: "R7", title: "MNEMOSYNE", summary: "Every session: summary + SYNOPSIS line + NIKE handoff + session-number + domain folder." },
  { id: "R8", title: "Templates", summary: "ALWAYS use Templater templates from TEMPLATES folder. Never freehand." },
  { id: "R9", title: "Auto Output", summary: "Output files automatically. State exact vault path. Never ask 'would you like me to make this?'" },
  { id: "R10", title: "Hard Constraints", summary: "ConceptID=domain.subdomain.concept. DELPHI→SOCRATES only. 8-second latency ceiling." },
];

const DECISIONS = [
  { label: "DELPHI Output", detail: "ProbeDirective type replaces buildCorrectionMessage. Target: SOCRATES only, never Router or student." },
  { label: "Humility Flag", detail: "epistemic_confidence separate from retrieval_match_strength. Default: OUTSIDE_COMPETENCE." },
  { label: "Classifier", detail: "Two-stage: rule-based pre-classifier → embedded model classification." },
  { label: "Claim Types", detail: "SCIENTIFIC_FACTUAL | CULTURAL_LOCAL | CONTESTED | PSEUDOSCIENTIFIC | PHILOSOPHICAL" },
  { label: "Knowledge Graph", detail: "IRREVERSIBLE Stage 1 decision. Cannot migrate without invalidating all downstream devices." },
  { label: "Hardware Floor", detail: "Orange Pi 5 Plus 16GB. 7B Q4 model. eMMC boot + USB SSD. ~$300 BOM." },
  { label: "CRDT Sync", detail: "Must be designed before adding nodes. Retrofit creates unresolvable conflicts." },
];

export default function VIDZURDashboard() {
  const [tab, setTab] = useState("vault");
  const [expandedFolder, setExpandedFolder] = useState(null);
  const [expandedAgent, setExpandedAgent] = useState(null);

  const tabs = [
    { id: "vault", label: "VAULT" },
    { id: "agents", label: "AGENTS" },
    { id: "rules", label: "RULES" },
    { id: "decisions", label: "DECISIONS" },
    { id: "prompt", label: "PROMPT" },
  ];

  return (
    <div style={{
      fontFamily: "'Courier New', 'Consolas', monospace",
      background: "#0A0A0F",
      color: "#D4C5A0",
      minHeight: "100vh",
      padding: "0",
    }}>
      {/* Header */}
      <div style={{
        borderBottom: "1px solid #2A2520",
        padding: "20px 24px 16px",
        background: "linear-gradient(180deg, #12110D 0%, #0A0A0F 100%)",
      }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "4px" }}>
          <span style={{ fontSize: "11px", letterSpacing: "4px", color: "#C9A84C", fontWeight: "bold" }}>PROJECT</span>
          <span style={{ fontSize: "28px", fontWeight: "bold", color: "#E8D9B0", letterSpacing: "6px" }}>VIDZUR</span>
        </div>
        <div style={{ fontSize: "10px", letterSpacing: "2px", color: "#6B6050", marginBottom: "16px" }}>
          STRUCTURAL REFERENCE — 2026-03-12 / 15:34 MST — AUM136
        </div>
        <div style={{ display: "flex", gap: "2px" }}>
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                background: tab === t.id ? "#1E1B15" : "transparent",
                color: tab === t.id ? "#C9A84C" : "#6B6050",
                border: tab === t.id ? "1px solid #2A2520" : "1px solid transparent",
                borderBottom: tab === t.id ? "1px solid #0A0A0F" : "1px solid #2A2520",
                padding: "8px 16px",
                fontSize: "10px",
                letterSpacing: "2px",
                fontFamily: "inherit",
                cursor: "pointer",
                fontWeight: tab === t.id ? "bold" : "normal",
                borderRadius: "3px 3px 0 0",
                marginBottom: "-1px",
                position: "relative",
                zIndex: tab === t.id ? 1 : 0,
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "20px 24px", borderTop: "1px solid #2A2520" }}>

        {/* VAULT TAB */}
        {tab === "vault" && (
          <div>
            <div style={{ fontSize: "10px", color: "#6B6050", marginBottom: "16px", letterSpacing: "1px" }}>
              C:\VIDZUR\Vault\ — ATHELSTAN + PRAUS via BIFROST
            </div>
            {Object.entries(VAULT).map(([name, info]) => (
              <div key={name} style={{ marginBottom: "2px" }}>
                <div
                  onClick={() => setExpandedFolder(expandedFolder === name ? null : name)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "10px 12px",
                    background: expandedFolder === name ? "#14120E" : "transparent",
                    border: "1px solid",
                    borderColor: expandedFolder === name ? "#2A2520" : "transparent",
                    cursor: "pointer",
                    borderRadius: "2px",
                  }}
                >
                  <span style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "1px",
                    background: info.color,
                    flexShrink: 0,
                  }} />
                  <span style={{ fontSize: "13px", fontWeight: "bold", color: "#E8D9B0", minWidth: "140px" }}>
                    {name}
                  </span>
                  <span style={{ fontSize: "11px", color: "#8B7D65" }}>{info.role}</span>
                  {info.subs.length > 0 && (
                    <span style={{ fontSize: "10px", color: "#4A4035", marginLeft: "auto" }}>
                      {expandedFolder === name ? "▾" : "▸"} {info.subs.length}
                    </span>
                  )}
                </div>
                {expandedFolder === name && info.subs.length > 0 && (
                  <div style={{ padding: "4px 0 8px 32px" }}>
                    {info.subs.map(s => (
                      <div key={s} style={{
                        fontSize: "11px",
                        color: "#8B7D65",
                        padding: "3px 0",
                        borderLeft: `2px solid ${info.color}30`,
                        paddingLeft: "12px",
                        marginLeft: "2px",
                      }}>
                        └ {s}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div style={{ marginTop: "12px", padding: "10px 12px", border: "1px dashed #2A2520", borderRadius: "2px" }}>
              <div style={{ fontSize: "10px", color: "#6B6050", letterSpacing: "1px" }}>ALSO AT ROOT</div>
              <div style={{ fontSize: "11px", color: "#8B7D65", marginTop: "4px" }}>TEMPLATES — .obsidian</div>
            </div>
          </div>
        )}

        {/* AGENTS TAB */}
        {tab === "agents" && (
          <div>
            <div style={{ fontSize: "10px", color: "#6B6050", marginBottom: "16px", letterSpacing: "1px" }}>
              SYSTEM ROSTER — CLICK TO EXPAND
            </div>
            {AGENTS.map(a => (
              <div key={a.name} style={{ marginBottom: "2px" }}>
                <div
                  onClick={() => setExpandedAgent(expandedAgent === a.name ? null : a.name)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "10px 12px",
                    background: expandedAgent === a.name ? "#14120E" : "transparent",
                    border: "1px solid",
                    borderColor: expandedAgent === a.name ? "#2A2520" : "transparent",
                    cursor: "pointer",
                    borderRadius: "2px",
                  }}
                >
                  <span style={{
                    fontSize: "9px",
                    padding: "2px 6px",
                    background: `${a.color}20`,
                    color: a.color,
                    borderRadius: "2px",
                    letterSpacing: "1px",
                    minWidth: "70px",
                    textAlign: "center",
                  }}>
                    {a.type.toUpperCase()}
                  </span>
                  <span style={{ fontSize: "13px", fontWeight: "bold", color: "#E8D9B0" }}>{a.name}</span>
                </div>
                {expandedAgent === a.name && (
                  <div style={{
                    padding: "8px 12px 12px 100px",
                    fontSize: "11px",
                    lineHeight: "1.7",
                  }}>
                    <div><span style={{ color: "#6B6050" }}>ROLE:</span> <span style={{ color: "#D4C5A0" }}>{a.role}</span></div>
                    <div><span style={{ color: "#6B6050" }}>TARGET:</span> <span style={{ color: "#C9A84C" }}>{a.target}</span></div>
                  </div>
                )}
              </div>
            ))}
            <div style={{
              marginTop: "16px",
              padding: "12px",
              background: "#14120E",
              border: "1px solid #2A2520",
              borderRadius: "2px",
            }}>
              <div style={{ fontSize: "10px", color: "#B85C38", letterSpacing: "1px", marginBottom: "6px" }}>CRITICAL PATH</div>
              <div style={{ fontSize: "11px", color: "#8B7D65", lineHeight: "1.6" }}>
                Student → ALETHEIA → SOCRATES ← DELPHI (ProbeDirective only)
              </div>
              <div style={{ fontSize: "11px", color: "#8B7D65" }}>
                DELPHI never writes student-facing text. Never targets Router.
              </div>
            </div>
          </div>
        )}

        {/* RULES TAB */}
        {tab === "rules" && (
          <div>
            <div style={{ fontSize: "10px", color: "#6B6050", marginBottom: "16px", letterSpacing: "1px" }}>
              CANONICAL RULES — 000-ARIADNE/REGULA
            </div>
            {RULES.map(r => (
              <div key={r.id} style={{
                display: "flex",
                gap: "12px",
                padding: "8px 12px",
                borderBottom: "1px solid #1A1815",
                alignItems: "flex-start",
              }}>
                <span style={{
                  fontSize: "10px",
                  fontWeight: "bold",
                  color: "#C9A84C",
                  minWidth: "28px",
                  paddingTop: "2px",
                }}>{r.id}</span>
                <div>
                  <div style={{ fontSize: "12px", fontWeight: "bold", color: "#E8D9B0" }}>{r.title}</div>
                  <div style={{ fontSize: "11px", color: "#8B7D65", marginTop: "2px" }}>{r.summary}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* DECISIONS TAB */}
        {tab === "decisions" && (
          <div>
            <div style={{ fontSize: "10px", color: "#6B6050", marginBottom: "16px", letterSpacing: "1px" }}>
              ARCHITECTURE DECISIONS LOCKED — 08-LOGOS
            </div>
            {DECISIONS.map((d, i) => (
              <div key={i} style={{
                padding: "12px",
                marginBottom: "4px",
                background: "#14120E",
                border: "1px solid #1E1B15",
                borderRadius: "2px",
              }}>
                <div style={{ fontSize: "12px", fontWeight: "bold", color: "#C9A84C", marginBottom: "4px" }}>{d.label}</div>
                <div style={{ fontSize: "11px", color: "#8B7D65", lineHeight: "1.5" }}>{d.detail}</div>
              </div>
            ))}
            <div style={{
              marginTop: "16px",
              padding: "12px",
              border: "1px solid #B85C3840",
              borderRadius: "2px",
              background: "#B85C3808",
            }}>
              <div style={{ fontSize: "10px", color: "#B85C38", letterSpacing: "1px", marginBottom: "4px" }}>CURRENT PRIORITIES</div>
              <div style={{ fontSize: "11px", color: "#8B7D65", lineHeight: "1.6" }}>
                1. V-C1-1 + V-C1-2 → 8-second latency contract
              </div>
              <div style={{ fontSize: "11px", color: "#8B7D65", lineHeight: "1.6" }}>
                2. CRDT sync protocol → design before adding nodes
              </div>
              <div style={{ fontSize: "11px", color: "#8B7D65", lineHeight: "1.6" }}>
                3. Knowledge graph schema → irreversible, finalize ConceptID structure
              </div>
            </div>
          </div>
        )}

        {/* PROMPT TAB */}
        {tab === "prompt" && (
          <div>
            <div style={{ fontSize: "10px", color: "#6B6050", marginBottom: "8px", letterSpacing: "1px" }}>
              COPY → SETTINGS → PROFILE → CUSTOM INSTRUCTIONS
            </div>
            <div style={{
              fontSize: "10px",
              color: "#C9A84C",
              marginBottom: "16px",
            }}>
              This prompt tells every new Claude session who you are, what VIDZUR is, and how to behave. Paste the full text from the downloaded .md file.
            </div>
            <div style={{
              padding: "16px",
              background: "#14120E",
              border: "1px solid #2A2520",
              borderRadius: "2px",
              fontSize: "11px",
              color: "#8B7D65",
              lineHeight: "1.8",
              maxHeight: "500px",
              overflow: "auto",
            }}>
              <div style={{ color: "#C9A84C", marginBottom: "8px" }}>HOW TO INSTALL:</div>
              <div>1. Open claude.ai</div>
              <div>2. Click your name (bottom-left) → Settings</div>
              <div>3. Click "Profile" tab</div>
              <div>4. Paste the entire contents of the downloaded .md file into the "Custom Instructions" box</div>
              <div>5. Click Save</div>
              <div style={{ color: "#C9A84C", marginTop: "16px", marginBottom: "8px" }}>WHAT IT DOES:</div>
              <div>Every new conversation with Claude will automatically know:</div>
              <div style={{ paddingLeft: "12px" }}>• Your identity as AUM136 and VIDZUR lead architect</div>
              <div style={{ paddingLeft: "12px" }}>• All 10 canonical rules and how to follow them</div>
              <div style={{ paddingLeft: "12px" }}>• The vault structure with all folders and subfolders</div>
              <div style={{ paddingLeft: "12px" }}>• Agent routing (NOUS vs SOCRATES vs Grok)</div>
              <div style={{ paddingLeft: "12px" }}>• Architecture decisions already made</div>
              <div style={{ paddingLeft: "12px" }}>• Current priorities and hard constraints</div>
              <div style={{ paddingLeft: "12px" }}>• Machine codenames and Drive folder IDs</div>
              <div style={{ color: "#B85C38", marginTop: "16px", marginBottom: "8px" }}>NOTE:</div>
              <div>This does NOT replace session-specific context. You still need to tell Claude what you are working on today. This just prevents having to re-explain the entire project every time.</div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{
        borderTop: "1px solid #1A1815",
        padding: "12px 24px",
        display: "flex",
        justifyContent: "space-between",
        fontSize: "9px",
        color: "#3A3530",
        letterSpacing: "1px",
      }}>
        <span>VIDZUR STRUCTURAL REF v1.0</span>
        <span>SPANDA — TOROIDAL LEARNING</span>
        <span>OFFLINE-FIRST / OPEN-SOURCE</span>
      </div>
    </div>
  );
}
