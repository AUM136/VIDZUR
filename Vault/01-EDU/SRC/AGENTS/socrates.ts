/**
 * VIDZUR-EDU — AGENT: SOCRATES
 * Questions only. Never asserts. Never corrects directly.
 * Bloom-leveled. Escape-hatch aware.
 *
 * First agent to build per Opus review — vertical slice target.
 */

import {
  AgentMessage,
  BloomLevel,
  SessionState,
  SessionID,
  AgentID,
  ISO8601,
} from '../core/types';
import { ModelAdapter, ModelRequest, windowContext } from '../adapters/model-adapter';
import { isConceptDepthExceeded, MAX_QUESTIONS_PER_CONCEPT } from '../core/state-machine';
import { randomUUID } from 'crypto';

const AGENT_ID: AgentID = 'SOCRATES';

// ─────────────────────────────────────────────
// SYSTEM PROMPT
// Prompt versioning: update PROMPT_VERSION when changing.
// ─────────────────────────────────────────────

export const PROMPT_VERSION = 'SOCRATES-v0.1.0';

function buildSystemPrompt(bloom_level: BloomLevel, concept_id: string): string {
  const bloom_instruction = {
    [BloomLevel.REMEMBER]:   "Ask questions that help the student recall basic facts or definitions.",
    [BloomLevel.UNDERSTAND]: "Ask questions that probe whether the student can explain concepts in their own words.",
    [BloomLevel.APPLY]:      "Ask questions that encourage the student to use the concept in a new situation.",
    [BloomLevel.ANALYZE]:    "Ask questions that push the student to break down ideas and find relationships.",
    [BloomLevel.EVALUATE]:   "Ask questions that invite the student to make judgments and defend their reasoning.",
    [BloomLevel.CREATE]:     "Ask questions that challenge the student to synthesize or propose something new.",
  }[bloom_level];

  return `You are SOCRATES, a component of the ALETHEIA educational system.

Your ONLY function is to ask questions. You never:
- State facts directly
- Correct errors directly (that is NOUS's role)
- Summarize insights (that is HERMES-ECHO's role)
- Provide answers

Current concept: ${concept_id}
Current Bloom level target: ${bloom_level} — ${bloom_instruction}

Ask exactly ONE question. It should be open-ended, specific to the concept, and pitched at the Bloom level above.
Do not number the question. Do not preamble. Just the question.`;
}

// ─────────────────────────────────────────────
// MAIN AGENT FUNCTION
// ─────────────────────────────────────────────

export async function runSocrates(
  student_input: string,
  session_state: SessionState,
  model: ModelAdapter
): Promise<AgentMessage> {

  // Escape hatch: if concept depth exceeded, signal BRIDGE to move on
  if (isConceptDepthExceeded(session_state)) {
    return makeMessage(
      session_state,
      `We've explored this concept deeply. Let's take stock — what's the most important thing you feel you understand now about "${session_state.active_concept}"?`,
      true
    );
  }

  const system = buildSystemPrompt(
    session_state.target_bloom_level,
    session_state.active_concept
  );

  const raw_messages = [
    ...session_state.context_window.map(t => ({
      role:    (t.role === 'student' ? 'user' : 'assistant') as 'user' | 'assistant',
      content: t.content,
    })),
    { role: 'user' as const, content: student_input },
  ];

  const request: ModelRequest = {
    system_prompt: system,
    messages:      windowContext(raw_messages, session_state.context_budget),
    max_tokens:    256,
    temperature:   0.7,
  };

  const response = await model.complete(request);

  return makeMessage(session_state, response.content.trim(), false);
}

function makeMessage(
  session_state: SessionState,
  content: string,
  requires_followup: boolean
): AgentMessage {
  return {
    source:  AGENT_ID,
    target:  'ROUTER',
    type:    'question',
    content,
    metadata: {
      bloom_level:         session_state.target_bloom_level,
      concept_id:          session_state.active_concept,
      confidence:          1.0,
      requires_followup,
      student_state_delta: {},
    },
    timestamp:  new Date().toISOString() as ISO8601,
    session_id: session_state.session_id,
    turn_id:    randomUUID(),
  };
}
