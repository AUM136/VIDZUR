/**
 * VIDZUR-EDU — AGENT: HERMES-ECHO
 * Fires when genuine insight is detected. Synthesizes and bridges to next concept.
 * Includes comprehension check before synthesis — prevents false-insight acceptance.
 */

import {
  AgentMessage,
  SessionState,
  InsightEvent,
  BloomLevel,
  AgentID,
  ISO8601,
} from '../core/types';
import { ModelAdapter } from '../adapters/model-adapter';
import { randomUUID } from 'crypto';

const AGENT_ID: AgentID = 'HERMES_ECHO';
export const PROMPT_VERSION = 'HERMES_ECHO-v0.1.0';

// ─────────────────────────────────────────────
// COMPREHENSION CHECK
// Validates insight before triggering synthesis.
// Prevents "ohhh I get it" false positives.
// ─────────────────────────────────────────────

async function validateInsight(
  student_input: string,
  concept_id: string,
  bloom_level: BloomLevel,
  model: ModelAdapter
): Promise<{ genuine: boolean; confidence: number }> {
  const system = `You are assessing whether a student has genuinely understood a concept.

Concept: ${concept_id}
Expected Bloom level: ${bloom_level}

Does the student's statement demonstrate genuine understanding at this level,
or are they using vague agreement ("I get it", "oh yeah") without substance?

Respond ONLY with JSON: { "genuine": true | false, "confidence": 0.0-1.0 }`;

  const response = await model.complete({
    system_prompt: system,
    messages: [{ role: 'user', content: student_input }],
    max_tokens: 100,
    temperature: 0.1,
  });

  try {
    return JSON.parse(response.content.trim());
  } catch {
    return { genuine: false, confidence: 0 };
  }
}

// ─────────────────────────────────────────────
// SYNTHESIS
// ─────────────────────────────────────────────

export async function runHermesEcho(
  student_input: string,
  session_state: SessionState,
  model: ModelAdapter,
  next_concept_id?: string
): Promise<{ message: AgentMessage; insight_event: InsightEvent | null }> {

  // Validate insight before synthesis
  const validation = await validateInsight(
    student_input,
    session_state.active_concept,
    session_state.current_bloom_level,
    model
  );

  if (!validation.genuine || validation.confidence < 0.6) {
    // Not a real insight — return signal to re-route to SOCRATES
    return {
      message: {
        source:  AGENT_ID,
        target:  'ROUTER',
        type:    'synthesis',
        content: '', // Empty: signal non-genuine insight, re-route
        metadata: {
          bloom_level:         session_state.current_bloom_level,
          concept_id:          session_state.active_concept,
          confidence:          validation.confidence,
          requires_followup:   true,
          student_state_delta: {},
        },
        timestamp:  new Date().toISOString() as ISO8601,
        session_id: session_state.session_id,
        turn_id:    randomUUID(),
      },
      insight_event: null,
    };
  }

  // Genuine insight confirmed — synthesize and bridge
  const system = `You are HERMES-ECHO, the synthesis component of ALETHEIA.

The student has demonstrated genuine understanding of: ${session_state.active_concept}

Your role:
1. Echo back the insight in clearer, more precise language — help it crystallize
2. Connect it explicitly to something they already know (build the knowledge bridge)
${next_concept_id ? `3. Create a bridge of curiosity toward the next concept: ${next_concept_id}` : '3. Celebrate the understanding and invite deeper questioning'}

Keep it warm, specific, and brief (3-4 sentences max).`;

  const response = await model.complete({
    system_prompt: system,
    messages: [
      ...session_state.context_window.slice(-4).map(t => ({
        role:    (t.role === 'student' ? 'user' : 'assistant') as 'user' | 'assistant',
        content: t.content,
      })),
      { role: 'user' as const, content: student_input },
    ],
    max_tokens: 300,
    temperature: 0.65,
  });

  const insight_event: InsightEvent = {
    turn_id:    randomUUID(),
    concept_id: session_state.active_concept,
    bloom_level: session_state.current_bloom_level,
    timestamp:  new Date().toISOString() as ISO8601,
    validated:  true,
  };

  const message: AgentMessage = {
    source:  AGENT_ID,
    target:  'ROUTER',
    type:    'synthesis',
    content: response.content.trim(),
    metadata: {
      bloom_level:         session_state.current_bloom_level,
      concept_id:          session_state.active_concept,
      confidence:          validation.confidence,
      requires_followup:   !!next_concept_id,
      student_state_delta: {
        bloom_level_delta: 1,
        engagement_signal: 'positive',
      },
    },
    timestamp:  new Date().toISOString() as ISO8601,
    session_id: session_state.session_id,
    turn_id:    insight_event.turn_id,
  };

  return { message, insight_event };
}
