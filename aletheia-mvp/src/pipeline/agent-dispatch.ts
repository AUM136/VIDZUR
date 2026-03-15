import { SessionBehavior, SessionStateEnum, Turn } from '../types';
import { PreRoutingResult } from '../types';
import { runTerraAletheia } from '../agents/terra-aletheia';
import { runHermesEcho } from '../agents/hermes-echo';
import { StateMachine } from '../state/machine';
import { computeBloomVelocity, checkReorganization, updateVoidPassage } from '../detection/void-passage';

export interface DispatchResult {
  message: string;
  agentUsed: string;
  bloomLevel: number;
  triggerSynthesis: boolean;
  latencyMs: number;
}

export async function dispatch(
  session: SessionBehavior,
  routing: PreRoutingResult,
  machine: StateMachine
): Promise<DispatchResult> {
  const start = Date.now();

  // Safety block
  if (routing.action === 'BLOCK') {
    return {
      message: routing.safetyOverride || 'I need to pause here.',
      agentUsed: 'SAFETY',
      bloomLevel: session.currentBloomDepth,
      triggerSynthesis: false,
      latencyMs: Date.now() - start,
    };
  }

  // Update Bloom depth from routing
  session.currentBloomDepth = routing.bloomClassification;

  // Check void passage
  const velocity = computeBloomVelocity(session.turns);
  const priorResponses = session.turns
    .filter(t => t.role === 'student')
    .slice(-5)
    .map(t => t.content);
  const reorg = checkReorganization(session.lastStudentInput, priorResponses);
  const { newState, triggerHermes } = updateVoidPassage(
    session.voidPassageState,
    velocity,
    reorg,
    session.turnCount,
    session.currentBloomDepth
  );
  session.voidPassageState = newState;

  // Route to HERMES_ECHO if synthesis triggered
  if (triggerHermes || routing.agentRoute === 'HERMES_ECHO') {
    machine.transition(SessionStateEnum.SYNTHESIS, session);
    const result = await runHermesEcho(session);
    return {
      message: result.success ? result.text : 'Something shifted — let me reflect on what you discovered.',
      agentUsed: 'HERMES_ECHO',
      bloomLevel: session.currentBloomDepth,
      triggerSynthesis: true,
      latencyMs: Date.now() - start,
    };
  }

  // Route to TERRA-ALETHEIA (SOCRATES / NOUS / DIRECT_INSTRUCTION)
  machine.transition(SessionStateEnum.AGENT_ACTIVE, session);
  const result = await runTerraAletheia(session, routing.agentRoute);
  machine.transition(SessionStateEnum.WAIT_STATE, session);

  // Log agent turn
  const agentTurn: Turn = {
    turnNumber: session.turnCount,
    timestamp: new Date().toISOString(),
    role: 'agent',
    content: result.success ? result.text : 'Take your time — what are you thinking?',
    bloomLevel: null,
    agentMode: routing.agentRoute,
    retentionFlag: 'STANDARD',
    latencyMs: Date.now() - start,
  };
  session.turns.push(agentTurn);
  session.lastAgentOutput = agentTurn.content;

  return {
    message: agentTurn.content,
    agentUsed: routing.agentRoute,
    bloomLevel: session.currentBloomDepth,
    triggerSynthesis: false,
    latencyMs: Date.now() - start,
  };
}