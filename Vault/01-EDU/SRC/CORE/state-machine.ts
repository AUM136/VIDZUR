/**
 * VIDZUR-EDU — SESSION STATE MACHINE
 * Enforces legal phase transitions. No implicit state changes.
 */

import {
  SessionPhase,
  SessionState,
  InterruptEvent,
  STATE_TRANSITIONS,
  SessionID,
  ISO8601,
} from './types';

export class StateMachineError extends Error {
  constructor(from: SessionPhase, to: SessionPhase) {
    super(`Illegal transition: ${from} → ${to}`);
    this.name = 'StateMachineError';
  }
}

/**
 * Pure function — returns new state, never mutates.
 * Throws StateMachineError on illegal transition.
 */
export function transition(
  state: SessionState,
  to: SessionPhase
): SessionState {
  const allowed = STATE_TRANSITIONS[state.current_phase];

  if (!allowed.includes(to)) {
    throw new StateMachineError(state.current_phase, to);
  }

  return {
    ...state,
    current_phase: to,
    ...(to === SessionPhase.TERMINATED
      ? { ended_at: new Date().toISOString() as ISO8601 }
      : {}),
  };
}

/**
 * Push an interrupt onto the stack (LIFO by priority).
 * Does NOT change current phase — interrupt resolution is explicit.
 */
export function pushInterrupt(
  state: SessionState,
  interrupt: Omit<InterruptEvent, 'resolved'>
): SessionState {
  const newInterrupt: InterruptEvent = { ...interrupt, resolved: false };
  const stack = [...state.interrupt_stack, newInterrupt].sort(
    (a, b) => b.priority - a.priority
  );
  return { ...state, interrupt_stack: stack };
}

/**
 * Resolve the highest-priority interrupt, transition to INTERRUPTED phase.
 */
export function resolveTopInterrupt(state: SessionState): SessionState {
  if (state.interrupt_stack.length === 0) return state;

  const [top, ...rest] = state.interrupt_stack;
  const resolved = { ...top, resolved: true };

  let next = transition(state, SessionPhase.INTERRUPTED);
  next = { ...next, interrupt_stack: rest };
  // Log resolved interrupt for audit
  console.debug(`[StateMachine] Interrupt resolved: ${resolved.type} @ ${resolved.timestamp}`);
  return next;
}

/**
 * Validate that the current state's turn count hasn't exceeded
 * the per-concept question maximum (escape hatch against Socratic loops).
 */
export const MAX_QUESTIONS_PER_CONCEPT = 12;

export function isConceptDepthExceeded(state: SessionState): boolean {
  return state.questions_asked >= MAX_QUESTIONS_PER_CONCEPT;
}
