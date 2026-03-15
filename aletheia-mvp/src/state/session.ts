import { SessionBehavior, createSession } from '../types';

// In-memory session store — one session at a time for MVP
const sessions: Map<string, SessionBehavior> = new Map();

export function newSession(concept: string, intake: SessionBehavior['intake']): SessionBehavior {
  const sessionId = `session_${Date.now()}`;
  const session = createSession(sessionId);
  session.currentConcept = concept;
  session.intake = intake;
  sessions.set(sessionId, session);
  return session;
}

export function getSession(sessionId: string): SessionBehavior | null {
  return sessions.get(sessionId) || null;
}

export function updateSession(session: SessionBehavior): void {
  sessions.set(session.sessionId, session);
}

export function deleteSession(sessionId: string): void {
  sessions.delete(sessionId);
}

// WaitState timer
export interface WaitStateConfig {
  nudgeAfterMs: number;
  pauseAfterMs: number;
  abandonAfterMs: number;
}

export const DEFAULT_WAIT_CONFIG: WaitStateConfig = {
  nudgeAfterMs: 60_000,
  pauseAfterMs: 300_000,
  abandonAfterMs: 2_100_000,
};

export type WaitStateAction = 'NONE' | 'NUDGE' | 'PAUSE' | 'ABANDON';

export class WaitStateTimer {
  private responseDeliveredAt: number | null = null;
  private nudgeSent = false;
  private pauseSent = false;

  startPhase2(): void {
    this.responseDeliveredAt = Date.now();
    this.nudgeSent = false;
    this.pauseSent = false;
  }

  reset(): void {
    this.responseDeliveredAt = null;
    this.nudgeSent = false;
    this.pauseSent = false;
  }

  check(config: WaitStateConfig): WaitStateAction {
    if (!this.responseDeliveredAt) return 'NONE';
    const elapsed = Date.now() - this.responseDeliveredAt;
    if (elapsed >= config.abandonAfterMs) return 'ABANDON';
    if (elapsed >= config.pauseAfterMs && !this.pauseSent) {
      this.pauseSent = true;
      return 'PAUSE';
    }
    if (elapsed >= config.nudgeAfterMs && !this.nudgeSent) {
      this.nudgeSent = true;
      return 'NUDGE';
    }
    return 'NONE';
  }

  checkUltraFast(bloomLevel: number): boolean {
    if (!this.responseDeliveredAt) return false;
    const elapsed = Date.now() - this.responseDeliveredAt;
    return elapsed < 3000 && bloomLevel >= 4;
  }
}