import { SessionStateEnum, VALID_TRANSITIONS, SessionCheckpoint, SessionBehavior } from '../types';

export class StateMachine {
  private state: SessionStateEnum = SessionStateEnum.INTAKE;
  private checkpoints: SessionCheckpoint[] = [];

  get currentState(): SessionStateEnum {
    return this.state;
  }

  transition(to: SessionStateEnum, session: SessionBehavior): void {
    const valid = VALID_TRANSITIONS[this.state];
    if (!valid.includes(to)) {
      console.error(`[STATE-MACHINE] Invalid transition: ${this.state} → ${to}`);
      this.enterRecovery(session);
      return;
    }
    this.saveCheckpoint(session);
    const from = this.state;
    this.state = to;
    console.log(`[STATE] ${from} → ${to} (turn ${session.turnCount})`);
  }

  private enterRecovery(session: SessionBehavior): void {
    console.log('[STATE] Entering RECOVERY');
    this.state = SessionStateEnum.RECOVERY;
    const last = this.checkpoints[this.checkpoints.length - 1];
    if (last && last.sessionId && last.currentConcept && last.state !== SessionStateEnum.RECOVERY) {
      console.log(`[RECOVERY] Reconstructing from turn ${last.turnCount}`);
    } else {
      console.log('[RECOVERY] Resetting to INTAKE.');
    }
    this.state = SessionStateEnum.INTAKE;
  }

  private saveCheckpoint(session: SessionBehavior): void {
    const checkpoint: SessionCheckpoint = {
      sessionId: session.sessionId,
      timestamp: new Date().toISOString(),
      state: this.state,
      currentConcept: session.currentConcept,
      currentBloomTarget: session.currentBloomTarget,
      turnCount: session.turnCount,
      lastStudentInput: session.lastStudentInput,
      lastAgentOutput: session.lastAgentOutput,
      voidPassageActive: session.voidPassageState.active,
    };
    this.checkpoints.push(checkpoint);
    if (this.checkpoints.length > 20) {
      this.checkpoints = this.checkpoints.slice(-20);
    }
  }

  getRecoveryMessage(session: SessionBehavior): string {
    const concept = session.currentConcept || 'what we were exploring';
    return `Let me pick up where we were — you were working on ${concept}. Where would you like to continue?`;
  }
}