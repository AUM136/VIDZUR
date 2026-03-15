/**
 * VIDZUR-EDU — ROUTER
 * Pure stateless function. Takes input + session state, returns routing decision.
 * ALETHEIA is the name of the full system. This is one of its three components.
 *
 * Decomposed from god-object per Opus review:
 *   Router (this) | SessionManager | ProfileService
 */

import {
  AgentID,
  SessionState,
  RoutingDecision,
  RoutingScore,
  BloomLevel,
  ROUTING_CONFIDENCE_THRESHOLD,
  SessionPhase,
} from '../core/types';

interface RouterInput {
  raw_text:       string;
  session_state:  SessionState;
  is_interrupt:   boolean;
}

/**
 * Heuristic scoring. In production, replace inner scoring fns
 * with a trained classifier or lightweight LLM call.
 */
export function routeInput(input: RouterInput): RoutingDecision {
  const { raw_text, session_state } = input;
  const lower = raw_text.toLowerCase().trim();

  const scores: RoutingScore[] = [
    scoreSocrates(lower, session_state),
    scoreNous(lower, session_state),
    scoreHermesEcho(lower, session_state),
    scoreDelphi(lower, session_state),
  ];

  scores.sort((a, b) => b.confidence - a.confidence);
  const top = scores[0];

  const ambiguous = top.confidence < ROUTING_CONFIDENCE_THRESHOLD;

  return {
    selected_agent:  ambiguous ? 'SOCRATES' : top.agent,  // Safe fallback: see Opus Q4
    confidence:      top.confidence,
    all_scores:      scores,
    ambiguous,
    fallback_used:   ambiguous,
  };
}

// ─────────────────────────────────────────────
// INDIVIDUAL AGENT SCORERS
// ─────────────────────────────────────────────

function scoreSocrates(text: string, state: SessionState): RoutingScore {
  // SOCRATES fires on: questions, exploratory statements, new topic introduction
  const questionSignals   = (text.match(/\?|how|why|what|when|where|who/g) ?? []).length;
  const exploratorySignal = /i think|maybe|could it|i wonder/.test(text) ? 0.2 : 0;
  const newTopicSignal    = state.questions_asked === 0 ? 0.15 : 0;

  const raw = Math.min(0.3 + questionSignals * 0.1 + exploratorySignal + newTopicSignal, 1);
  return { agent: 'SOCRATES', confidence: raw, reason: 'question/exploration signals' };
}

function scoreNous(text: string, state: SessionState): RoutingScore {
  // NOUS fires when student has stated something that can be classified as an error.
  // Requires nous_pending to be null (don't stack steel-mans).
  if (state.nous_pending !== null) {
    return { agent: 'NOUS', confidence: 0, reason: 'nous already active' };
  }

  const assertionSignals = /is|are|means|because|therefore|so that|it works by/.test(text) ? 0.3 : 0;
  const confidenceSignal = /definitely|obviously|clearly|everyone knows/.test(text) ? 0.2 : 0;

  return {
    agent: 'NOUS',
    confidence: assertionSignals + confidenceSignal,
    reason: 'confident assertion detected',
  };
}

function scoreHermesEcho(text: string, state: SessionState): RoutingScore {
  // HERMES_ECHO fires when insight signals are present AND Bloom progression is visible
  const insightSignals = /oh|i see|that means|so if|now i understand|it all|makes sense/.test(text) ? 0.5 : 0;
  const bloomDelta = state.current_bloom_level < state.target_bloom_level ? 0.1 : 0;

  // Validate insight — don't fire on trivial "oh yeah" without substance
  const substanceCheck = text.split(' ').length > 6 ? 0.2 : 0;

  return {
    agent: 'HERMES_ECHO',
    confidence: insightSignals + bloomDelta + substanceCheck,
    reason: 'insight signals present',
  };
}

function scoreDelphi(text: string, _state: SessionState): RoutingScore {
  // DELPHI is async — it should never win a synchronous routing race.
  // It subscribes to messages via the bus instead.
  return { agent: 'DELPHI', confidence: 0, reason: 'delphi is async only' };
}
