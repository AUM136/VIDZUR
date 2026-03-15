/**
 * VIDZUR-EDU — SESSION MANAGER
 * Owns: conversation state machine, turn history, context windowing.
 * Does NOT route. Does NOT read/write student profiles.
 *
 * Decomposed from ALETHEIA god-object per Opus review.
 */

import {
  SessionState,
  SessionPhase,
  SessionID,
  StudentID,
  Turn,
  TurnID,
  BloomLevel,
  ConceptID,
  AgentID,
  ISO8601,
} from '../core/types';
import { transition } from '../core/state-machine';
import { randomUUID } from 'crypto';

// Context window: send the last N turns to the model.
// phi3:mini has ~4k token context — keep this conservative.
const CONTEXT_WINDOW_TURNS = 12;

// In-memory session store. Replace with Redis/DB for persistence.
const sessions = new Map<SessionID, SessionState>();

export function createSession(
  student_id: StudentID,
  initial_concept: ConceptID,
  initial_bloom: BloomLevel
): SessionState {
  const session_id = randomUUID() as SessionID;
  const now = new Date().toISOString() as ISO8601;

  const state: SessionState = {
    session_id,
    student_id,
    started_at: now,

    current_phase:  SessionPhase.INTAKE,
    active_agent:   null,

    turn_history:   [],
    context_window: [],
    context_budget: 3500,   // tokens — leave headroom for system prompt

    active_concept:      initial_concept,
    target_bloom_level:  initial_bloom,
    current_bloom_level: BloomLevel.REMEMBER,
    questions_asked:     0,

    nous_pending:            null,
    hermes_synthesis_buffer: [],
    delphi_pending:          [],
    interrupt_stack:         [],

    frustration_signals: {
      response_length_trend:   'stable',
      avg_response_time_ms:    0,
      sentiment_trend:         'neutral',
      consecutive_short_turns: 0,
    },
  };

  sessions.set(session_id, state);
  return state;
}

export function getSession(session_id: SessionID): SessionState {
  const s = sessions.get(session_id);
  if (!s) throw new Error(`Session not found: ${session_id}`);
  return s;
}

export function addTurn(
  session_id: SessionID,
  turn: Omit<Turn, 'turn_id' | 'timestamp'>
): SessionState {
  const state = getSession(session_id);

  const full_turn: Turn = {
    ...turn,
    turn_id:   randomUUID() as TurnID,
    timestamp: new Date().toISOString() as ISO8601,
  };

  const updated: SessionState = {
    ...state,
    turn_history: [...state.turn_history, full_turn],
    // Slide context window forward
    context_window: [...state.turn_history, full_turn].slice(-CONTEXT_WINDOW_TURNS),
    // Track question count
    questions_asked: turn.role === 'agent'
      ? state.questions_asked + 1
      : state.questions_asked,
    // Update frustration signals
    frustration_signals: updateFrustrationSignals(state, turn),
  };

  sessions.set(session_id, updated);
  return updated;
}

export function advancePhase(
  session_id: SessionID,
  to: SessionPhase
): SessionState {
  const state = getSession(session_id);
  const updated = transition(state, to);
  sessions.set(session_id, updated);
  return updated;
}

export function setActiveAgent(
  session_id: SessionID,
  agent: AgentID | null
): SessionState {
  const state = getSession(session_id);
  const updated = { ...state, active_agent: agent };
  sessions.set(session_id, updated);
  return updated;
}

export function updateBloomLevel(
  session_id: SessionID,
  level: BloomLevel
): SessionState {
  const state = getSession(session_id);
  const updated = { ...state, current_bloom_level: level };
  sessions.set(session_id, updated);
  return updated;
}

/**
 * Reset question counter when concept changes.
 * Prevents escape-hatch from triggering on a new topic.
 */
export function advanceConcept(
  session_id: SessionID,
  new_concept: ConceptID,
  new_bloom_target: BloomLevel
): SessionState {
  const state = getSession(session_id);
  const updated = {
    ...state,
    active_concept:      new_concept,
    target_bloom_level:  new_bloom_target,
    questions_asked:     0,
  };
  sessions.set(session_id, updated);
  return updated;
}

// ─────────────────────────────────────────────
// FRUSTRATION DETECTION
// ─────────────────────────────────────────────

function updateFrustrationSignals(
  state: SessionState,
  turn: Omit<Turn, 'turn_id' | 'timestamp'>
): SessionState['frustration_signals'] {
  const prev = state.frustration_signals;

  if (turn.role !== 'student') return prev;

  const wordCount = turn.content.trim().split(/\s+/).length;
  const isShort   = wordCount < 8;

  return {
    ...prev,
    consecutive_short_turns: isShort
      ? prev.consecutive_short_turns + 1
      : 0,
    response_length_trend:
      isShort && prev.consecutive_short_turns >= 2
        ? 'decreasing'
        : wordCount > 20
          ? 'increasing'
          : 'stable',
  };
}
