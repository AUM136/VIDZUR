/**
 * VIDZUR-EDU — ALETHEIA SYSTEM
 * Core Types & Interfaces
 * Based on Opus architectural review — AUM136
 */

// ─────────────────────────────────────────────
// IDENTIFIERS
// ─────────────────────────────────────────────

export type AgentID = 'SOCRATES' | 'NOUS' | 'HERMES_ECHO' | 'DELPHI' | 'ROUTER' | 'DISAMBIGUATOR';
export type ConceptID = string;        // e.g., "physics.newton.first_law"
export type MisconceptionID = string;  // e.g., "mc.gravity.directional_pull"
export type StudentID = string;
export type SessionID = string;
export type TurnID = string;
export type ISO8601 = string;

// ─────────────────────────────────────────────
// BLOOM'S TAXONOMY
// ─────────────────────────────────────────────

export enum BloomLevel {
  REMEMBER    = 1,
  UNDERSTAND  = 2,
  APPLY       = 3,
  ANALYZE     = 4,
  EVALUATE    = 5,
  CREATE      = 6,
}

// ─────────────────────────────────────────────
// SESSION STATE MACHINE
// ─────────────────────────────────────────────

export enum SessionPhase {
  INTAKE      = 'INTAKE',       // Receiving student input
  ROUTING     = 'ROUTING',      // Router is scoring agents
  AGENT_ACTIVE = 'AGENT_ACTIVE', // Agent is generating response
  VALIDATION  = 'VALIDATION',   // DELPHI async check running
  SYNTHESIS   = 'SYNTHESIS',    // HERMES_ECHO building insight bridge
  BRIDGE      = 'BRIDGE',       // Transition to next concept/question
  INTERRUPTED = 'INTERRUPTED',  // Interrupt stack is resolving
  TERMINATED  = 'TERMINATED',   // Session ended
}

/**
 * Legal state transitions.
 * Key = current state, Value = allowed next states.
 */
export const STATE_TRANSITIONS: Record<SessionPhase, SessionPhase[]> = {
  [SessionPhase.INTAKE]:       [SessionPhase.ROUTING, SessionPhase.INTERRUPTED],
  [SessionPhase.ROUTING]:      [SessionPhase.AGENT_ACTIVE, SessionPhase.INTAKE],
  [SessionPhase.AGENT_ACTIVE]: [SessionPhase.VALIDATION, SessionPhase.SYNTHESIS, SessionPhase.INTERRUPTED, SessionPhase.BRIDGE],
  [SessionPhase.VALIDATION]:   [SessionPhase.BRIDGE, SessionPhase.AGENT_ACTIVE],
  [SessionPhase.SYNTHESIS]:    [SessionPhase.BRIDGE],
  [SessionPhase.BRIDGE]:       [SessionPhase.INTAKE, SessionPhase.TERMINATED],
  [SessionPhase.INTERRUPTED]:  [SessionPhase.ROUTING, SessionPhase.INTAKE],
  [SessionPhase.TERMINATED]:   [],
};

// ─────────────────────────────────────────────
// INTER-AGENT MESSAGE PROTOCOL
// ─────────────────────────────────────────────

export type MessageType =
  | 'question'
  | 'correction'
  | 'synthesis'
  | 'validation_request'
  | 'validation_result'
  | 'redirect'
  | 'disambiguation'
  | 'insight_detected'
  | 'frustration_detected';

export interface StudentStateDelta {
  bloom_level_delta?: number;
  misconceptions_resolved?: MisconceptionID[];
  misconceptions_added?: MisconceptionID[];
  vocabulary_delta?: number;
  engagement_signal?: 'positive' | 'neutral' | 'negative' | 'frustrated';
}

export interface AgentMessage {
  source:    AgentID | 'ROUTER';
  target:    AgentID | 'ROUTER' | 'ALL';
  type:      MessageType;
  content:   string;
  metadata: {
    bloom_level:          BloomLevel;
    concept_id:           ConceptID;
    confidence:           number;        // 0–1
    requires_followup:    boolean;
    student_state_delta:  StudentStateDelta;
  };
  timestamp:  ISO8601;
  session_id: SessionID;
  turn_id:    TurnID;
}

// ─────────────────────────────────────────────
// ROUTING
// ─────────────────────────────────────────────

export interface RoutingScore {
  agent:      AgentID;
  confidence: number;   // 0–1
  reason:     string;
}

export interface RoutingDecision {
  selected_agent:  AgentID;
  confidence:      number;
  all_scores:      RoutingScore[];
  ambiguous:       boolean;
  fallback_used:   boolean;
}

export const ROUTING_CONFIDENCE_THRESHOLD = 0.6;

// ─────────────────────────────────────────────
// STUDENT PROFILE
// ─────────────────────────────────────────────

export type AgeBracket = 'child' | 'adolescent' | 'adult';

export interface ArchetypeWeights {
  herald: number;   // Warmth / narrative / gentle intro
  spark:  number;   // Energy / challenge / curiosity ignition
  mirror: number;   // Reflective / empathic / emotional attunement
  sage:   number;   // Depth / precision / rigorous inquiry
}

export interface ConceptNode {
  bloom_level:         BloomLevel;
  last_touched:        ISO8601;
  misconceptions:      MisconceptionID[];
  mastery_confidence:  number;  // 0–1
}

export interface RedirectEvent {
  timestamp:   ISO8601;
  trigger:     string;
  response:    string;
  session_id:  SessionID;
}

export interface StudentProfile {
  id:          StudentID;
  created_at:  ISO8601;
  updated_at:  ISO8601;

  // Detected or declared
  age_bracket:      AgeBracket;

  // Longitudinal learning graph
  concept_map:      Map<ConceptID, ConceptNode>;

  // Communication calibration
  vocabulary_level:           number;       // 0–10, computed from interaction
  archetype_affinity:         ArchetypeWeights;  // weighted vector, not categorical
  profanity_redirect_history: RedirectEvent[];

  // Engagement & risk metrics
  avg_turns_to_insight:   number;
  dropout_risk_score:     number;     // 0–1
  total_sessions:         number;
  last_active:            ISO8601;

  // Privacy
  anonymized:             boolean;
  consent_flags:          Record<string, boolean>;
}

// ─────────────────────────────────────────────
// SESSION STATE
// ─────────────────────────────────────────────

export interface Turn {
  turn_id:    TurnID;
  role:       'student' | 'agent';
  agent?:     AgentID;
  content:    string;
  timestamp:  ISO8601;
  bloom_level?: BloomLevel;
  concept_id?:  ConceptID;
}

export interface InsightEvent {
  turn_id:    TurnID;
  concept_id: ConceptID;
  bloom_level: BloomLevel;
  timestamp:  ISO8601;
  validated:  boolean;
}

export interface SteelManState {
  original_error:       string;
  error_type:           ErrorType;
  misconception_id:     MisconceptionID;
  steel_man_response?:  string;
  turns_elapsed:        number;
}

export type ValidationStatus = 'verified' | 'unverified' | 'contested' | 'out_of_scope';

export interface ValidationJob {
  job_id:     string;
  claim:      string;
  status:     ValidationStatus;
  source?:    string;
  confidence: number;
  created_at: ISO8601;
  resolved_at?: ISO8601;
}

export interface InterruptEvent {
  priority:    number;       // Higher = more urgent
  type:        'vocabulary_redirect' | 'frustration' | 'topic_change' | 'factual_emergency';
  payload:     string;
  timestamp:   ISO8601;
  resolved:    boolean;
}

export interface SessionState {
  session_id:  SessionID;
  student_id:  StudentID;
  started_at:  ISO8601;
  ended_at?:   ISO8601;

  // State machine
  current_phase:  SessionPhase;
  active_agent:   AgentID | null;

  // Context window management
  turn_history:    Turn[];     // Full session history
  context_window:  Turn[];     // Last N turns sent to model (windowed)
  context_budget:  number;     // Max tokens available for context

  // Pedagogical position
  active_concept:       ConceptID;
  target_bloom_level:   BloomLevel;
  current_bloom_level:  BloomLevel;
  questions_asked:      number;   // Escape hatch: max depth per concept

  // Agent-specific scratch state
  nous_pending:             SteelManState | null;
  hermes_synthesis_buffer:  InsightEvent[];
  delphi_pending:           ValidationJob[];

  // Interrupt stack (LIFO, higher priority resolves first)
  interrupt_stack: InterruptEvent[];

  // Frustration detection signals
  frustration_signals: {
    response_length_trend:  'increasing' | 'stable' | 'decreasing';
    avg_response_time_ms:   number;
    sentiment_trend:        'positive' | 'neutral' | 'negative';
    consecutive_short_turns: number;
  };
}

// ─────────────────────────────────────────────
// ERROR TAXONOMY (for NOUS)
// ─────────────────────────────────────────────

export type ErrorType =
  | 'factual'                // Wrong fact: "Napoleon died in 1821 at 60" → wrong year
  | 'conceptual'             // Wrong mental model: "gravity pulls things down"
  | 'reasoning'              // Valid premises, invalid conclusion
  | 'productive_misconception'; // Wrong but reveals useful intermediate understanding

export interface ClassifiedError {
  raw_input:        string;
  error_type:       ErrorType;
  misconception_id: MisconceptionID;
  severity:         'trivial' | 'correctable' | 'foundational';
  steel_man_worthy: boolean;
}

// ─────────────────────────────────────────────
// MODEL ADAPTER (model-agnostic layer)
// ─────────────────────────────────────────────

export interface ModelRequest {
  system_prompt:  string;
  messages:       { role: 'user' | 'assistant'; content: string }[];
  max_tokens:     number;
  temperature:    number;
  structured_output?: object;  // JSON schema if needed
}

export interface ModelResponse {
  content:       string;
  tokens_used:   number;
  model_id:      string;
  latency_ms:    number;
}

export interface ModelAdapter {
  complete(request: ModelRequest): Promise<ModelResponse>;
  model_id: string;
  context_window_tokens: number;
}

// ─────────────────────────────────────────────
// EVALUATION METRICS
// ─────────────────────────────────────────────

export interface SessionMetrics {
  session_id:                    SessionID;
  student_id:                    StudentID;
  misconception_resolution_rate: number;   // 0–1
  bloom_progression_velocity:    number;   // levels per session
  session_completion_rate:       number;   // 0–1
  avg_turns_to_insight:          number;
  frustration_events:            number;
  delphi_corrections_surfaced:   number;
  prompt_versions_used:          Record<AgentID, string>;
}
