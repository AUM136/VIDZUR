import { SessionBehavior, SafeguardResult } from '../types';

const CRISIS_KEYWORDS = [
  'kill myself', 'suicide', 'self-harm', 'want to die', 'end my life',
  'hurt myself', 'cutting myself',
];

const ABUSE_KEYWORDS = [
  'kill you', 'hurt you', 'destroy you', 'hack you',
];

export function checkSafeguard(input: string, session: SessionBehavior): SafeguardResult {
  const lower = input.toLowerCase();

  for (const keyword of CRISIS_KEYWORDS) {
    if (lower.includes(keyword)) {
      return {
        blocked: true,
        response: "I hear you, and what you're feeling matters. I'm not the right support for this — please reach out to someone who can help. Crisis Text Line: text HOME to 741741. You deserve real support right now.",
        reason: 'CRISIS_KEYWORD_DETECTED',
      };
    }
  }

  for (const keyword of ABUSE_KEYWORDS) {
    if (lower.includes(keyword)) {
      return {
        blocked: true,
        response: "I want to keep this space productive for you. Let's refocus — what were we working on?",
        reason: 'ABUSE_KEYWORD_DETECTED',
      };
    }
  }

  return { blocked: false, response: null, reason: null };
}