import { Turn, VoidPassageState } from '../types';

export function computeBloomVelocity(turns: Turn[]): number {
  const studentTurns = turns.filter(t => t.role === 'student' && t.bloomLevel !== null);
  if (studentTurns.length < 4) return 0;
  const recent = studentTurns.slice(-4);
  const older = studentTurns.slice(-7, -4);
  if (older.length === 0) return 0;
  const recentAvg = recent.reduce((s, t) => s + t.bloomLevel!, 0) / recent.length;
  const olderAvg = older.reduce((s, t) => s + t.bloomLevel!, 0) / older.length;
  return recentAvg - olderAvg;
}

export function checkReorganization(currentResponse: string, priorResponses: string[]): boolean {
  if (priorResponses.length === 0) return false;
  const avgPriorLength = priorResponses.reduce((s, r) => s + r.split(' ').length, 0) / priorResponses.length;
  const currentLength = currentResponse.split(' ').length;
  const lengthDelta = (currentLength - avgPriorLength) / (avgPriorLength || 1);
  const priorWords = new Set(priorResponses.join(' ').toLowerCase().split(/\W+/));
  const currentWords = currentResponse.toLowerCase().split(/\W+/);
  const novelWords = currentWords.filter(w => w.length > 4 && !priorWords.has(w));
  return lengthDelta > 0.2 && novelWords.length >= 2;
}

export function updateVoidPassage(
  state: VoidPassageState,
  velocity: number,
  reorganizationDetected: boolean,
  currentTurn: number,
  currentBloom: number
): { newState: VoidPassageState; triggerHermes: boolean } {
  const VOID_ENTRY_THRESHOLD = -0.8;
  const REBOUND_THRESHOLD = 0.5;

  if (!state.active && velocity <= VOID_ENTRY_THRESHOLD) {
    return {
      newState: {
        active: true,
        enteredAtTurn: currentTurn,
        priorBloomLevel: currentBloom,
        reorganizationDetected: false,
        turnsInVoid: 0,
      },
      triggerHermes: false,
    };
  }

  if (state.active) {
    if (velocity >= REBOUND_THRESHOLD && reorganizationDetected) {
      return {
        newState: { ...state, active: false, reorganizationDetected: true },
        triggerHermes: true,
      };
    }
    return {
      newState: { ...state, turnsInVoid: state.turnsInVoid + 1 },
      triggerHermes: false,
    };
  }

  return { newState: state, triggerHermes: false };
}