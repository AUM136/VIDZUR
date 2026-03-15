/**
 * VIDZUR-EDU — AGENT: NOUS
 * Steel-mans student errors. But ONLY after classifying error type.
 * Per Opus review: error taxonomy is critical — NOUS must NOT respond identically
 * to a factual slip and a deep conceptual misunderstanding.
 */

import {
  AgentMessage,
  SessionState,
  ClassifiedError,
  ErrorType,
  MisconceptionID,
  AgentID,
  BloomLevel,
  ISO8601,
} from '../core/types';
import { ModelAdapter } from '../adapters/model-adapter';
import { randomUUID } from 'crypto';

const AGENT_ID: AgentID = 'NOUS';
export const PROMPT_VERSION = 'NOUS-v0.1.0';

// ─────────────────────────────────────────────
// ERROR CLASSIFIER — upstream of steel-man
// ─────────────────────────────────────────────

async function classifyError(
  student_input: string,
  model: ModelAdapter
): Promise<ClassifiedError> {
  const system = `You are an educational error classifier.
Given a student's statement, classify the type of error (if any).

Error types:
- "factual": Wrong fact (e.g., wrong date, wrong name, wrong number)
- "conceptual": Wrong mental model (e.g., "gravity pulls things down toward Earth's center")
- "reasoning": Valid premises, invalid conclusion (logical error)
- "productive_misconception": Wrong but reveals a useful intermediate understanding

If no error, return type "productive_misconception" with steel_man_worthy: false.

Respond ONLY with a JSON object:
{
  "error_type": "factual" | "conceptual" | "reasoning" | "productive_misconception",
  "misconception_id": "brief snake_case id for this error pattern",
  "severity": "trivial" | "correctable" | "foundational",
  "steel_man_worthy": true | false,
  "summary": "one sentence description of the error"
}`;

  const response = await model.complete({
    system_prompt: system,
    messages: [{ role: 'user', content: student_input }],
    max_tokens: 300,
    temperature: 0.1,
  });

  try {
    const parsed = JSON.parse(response.content.trim());
    return {
      raw_input:        student_input,
      error_type:       parsed.error_type as ErrorType,
      misconception_id: parsed.misconception_id as MisconceptionID,
      severity:         parsed.severity,
      steel_man_worthy: parsed.steel_man_worthy,
    };
  } catch {
    return {
      raw_input:        student_input,
      error_type:       'factual',
      misconception_id: 'unknown',
      severity:         'correctable',
      steel_man_worthy: true,
    };
  }
}

// ─────────────────────────────────────────────
// STEEL-MAN STRATEGIES BY ERROR TYPE
// ─────────────────────────────────────────────

function steelManInstruction(error: ClassifiedError, concept_id: string): string {
  const base = `You are NOUS, part of the ALETHEIA educational system. 
The student made an error about: ${concept_id}
Error type: ${error.error_type}
`;

  switch (error.error_type) {
    case 'factual':
      return base + `This is a factual error. Briefly acknowledge what the student got right in their overall reasoning, 
then ask ONE question that gently guides them to notice the specific factual gap, without stating the correct fact yourself.`;

    case 'conceptual':
      return base + `This is a deep conceptual misunderstanding. Find the kernel of truth — what partial understanding 
does this misconception reflect? Affirm that, then ask a question that creates productive dissonance between 
their model and observable reality.`;

    case 'reasoning':
      return base + `The student made a logical error. Acknowledge their premises as reasonable starting points, 
then ask a question that highlights the specific step where the reasoning breaks down.`;

    case 'productive_misconception':
      return base + `This is a productive misconception — it's wrong, but it's a natural and intelligent mistake 
that reveals real thinking. Explicitly validate the intelligence behind the error, then ask what would 
have to change about their model to account for [specific counterexample].`;
  }
}

// ─────────────────────────────────────────────
// PUBLIC API
// ─────────────────────────────────────────────

export async function runNous(
  student_input: string,
  session_state: SessionState,
  model: ModelAdapter
): Promise<{ message: AgentMessage; classified_error: ClassifiedError }> {

  const classified = await classifyError(student_input, model);

  // If not steel-man worthy (e.g., trivial slip), route back to SOCRATES signal
  if (!classified.steel_man_worthy || classified.severity === 'trivial') {
    const message: AgentMessage = {
      source:  AGENT_ID,
      target:  'ROUTER',
      type:    'correction',
      content: '', // Empty signals: don't surface NOUS, re-route to SOCRATES
      metadata: {
        bloom_level:         session_state.current_bloom_level,
        concept_id:          session_state.active_concept,
        confidence:          0.9,
        requires_followup:   false,
        student_state_delta: {
          misconceptions_added: [classified.misconception_id],
        },
      },
      timestamp:  new Date().toISOString() as ISO8601,
      session_id: session_state.session_id,
      turn_id:    randomUUID(),
    };
    return { message, classified_error: classified };
  }

  const system = steelManInstruction(classified, session_state.active_concept);

  const response = await model.complete({
    system_prompt: system,
    messages: [{ role: 'user', content: student_input }],
    max_tokens: 400,
    temperature: 0.6,
  });

  const message: AgentMessage = {
    source:  AGENT_ID,
    target:  'ROUTER',
    type:    'correction',
    content: response.content.trim(),
    metadata: {
      bloom_level:         session_state.current_bloom_level,
      concept_id:          session_state.active_concept,
      confidence:          0.85,
      requires_followup:   true,
      student_state_delta: {
        misconceptions_added: [classified.misconception_id],
      },
    },
    timestamp:  new Date().toISOString() as ISO8601,
    session_id: session_state.session_id,
    turn_id:    randomUUID(),
  };

  return { message, classified_error: classified };
}
