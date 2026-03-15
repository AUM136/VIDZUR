/**
 * VIDZUR-EDU — VOCABULARY REDIRECT MIDDLEWARE
 * Intercepts raw student input BEFORE it reaches the router.
 * Per Opus review: this is middleware, not an agent.
 * It modifies input if needed and always passes through.
 */

import { SessionState, RedirectEvent, SessionID, ISO8601 } from '../core/types';

// Pattern library — expandable. Separate concerns from routing logic.
const PROFANITY_PATTERNS = [
  /\bf+u+c+k+\b/i,
  /\bs+h+i+t+\b/i,
  /\ba+s+s+h+o+l+e+\b/i,
  // Extend as needed
];

// Redirect responses — age-appropriate, non-shaming
const REDIRECT_RESPONSES = {
  child:      "Let's keep our words kind here. Can you say that a different way?",
  adolescent: "Strong feelings — I get it. What's actually frustrating you about this topic?",
  adult:      "I notice some strong language. Let's redirect that energy into the question — what's the real sticking point?",
};

export interface InterceptResult {
  passthrough_text:    string;       // Cleaned or original text to send to router
  was_intercepted:     boolean;
  redirect_response?:  string;       // Surface to student before routing continues
  redirect_event?:     RedirectEvent;
}

export function interceptInput(
  raw_text: string,
  session_state: SessionState
): InterceptResult {
  const profileAgeBracket = 'adolescent'; // TODO: inject from ProfileService

  // Check profanity patterns
  const triggered = PROFANITY_PATTERNS.find(p => p.test(raw_text));

  if (!triggered) {
    return { passthrough_text: raw_text, was_intercepted: false };
  }

  // Strip the triggering word for passthrough — preserve pedagogical content
  const cleaned = raw_text.replace(triggered, '[...]').trim();

  const redirect_response = REDIRECT_RESPONSES[profileAgeBracket];

  const redirect_event: RedirectEvent = {
    timestamp:  new Date().toISOString() as ISO8601,
    trigger:    triggered.toString(),
    response:   redirect_response,
    session_id: session_state.session_id,
  };

  return {
    passthrough_text:   cleaned,
    was_intercepted:    true,
    redirect_response,
    redirect_event,
  };
}
