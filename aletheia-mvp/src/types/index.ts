import * as path from 'path';
import * as fs from 'fs';

export interface OllamaResponse {
  model: string;
  created_at: string;
  response: string;
  done: boolean;
  eval_count?: number;
}

export enum SessionStateEnum {
  INTAKE = 'INTAKE',
  ROUTING = 'ROUTING',
  AGENT_ACTIVE = 'AGENT_ACTIVE',
  WAIT_STATE = 'WAIT_STATE',
  SYNTHESIS = 'SYNTHESIS',
  BRIDGE = 'BRIDGE',
  RECOVERY = 'RECOVERY',
  TERMINATED = 'TERMINATED',
}

export const VALID_TRANSITIONS: Record<SessionStateEnum, SessionStateEnum[]> = {
  [SessionStateEnum.INTAKE]:       [SessionStateEnum.ROUTING, SessionStateEnum.TERMINATED],
  [SessionStateEnum.ROUTING]:      [SessionStateEnum.AGENT_ACTIVE, SessionStateEnum.RECOVERY],
  [SessionStateEnum.AGENT_ACTIVE]: [SessionStateEnum.WAIT_STATE, SessionStateEnum.RECOVERY],
  [SessionStateEnum.WAIT_STATE]:   [SessionStateEnum.ROUTING, SessionStateEnum.SYNTHESIS, SessionStateEnum.TERMINATED],
  [SessionStateEnum.SYNTHESIS]:    [SessionStateEnum.BRIDGE, SessionStateEnum.RECOVERY],
  [SessionStateEnum.BRIDGE]:       [SessionStateEnum.INTAKE, SessionStateEnum.TERMINATED],
  [SessionStateEnum.RECOVERY]:     [SessionStateEnum.INTAKE, SessionStateEnum.TERMINATED],
  [SessionStateEnum.TERMINATED]:   [],
};

export type AgentRoute = 'SOCRATES' | 'NOUS' | 'HERMES_ECHO' | 'DIRECT_INSTRUCTION' | 'SAFETY';
export type EngagementMode = 'VOLUNTARY_ACTIVE' | 'VOLUNTARY_PASSIVE' | 'COERCED_COMPLIANT' | 'COERCED_RESISTANT';

export interface VoidPassageState {
  active: boolean;
  enteredAtTurn: number | null;
  priorBloomLevel: number;
  reorganizationDetected: boolean;
  turnsInVoid: number;
}

export interface Turn {
  turnNumber: number;
  timestamp: string;
  role: 'student' | 'agent' | 'system';
  content: string;
  bloomLevel: number | null;
  agentMode: AgentRoute | null;
  retentionFlag: 'CRITICAL' | 'HIGH' | 'STANDARD';
  latencyMs?: number;
}

export interface IntakeData {
  ageOrGrade: string;
  topicInterest: string;
  selfRatedComfort: 'new-to-me' | 'know-some' | 'know-it-well';
  questioningPreference: 'love-it' | 'neutral' | 'hate-it';
}

export interface SessionBehavior {
  sessionId: string;
  currentConcept: string;
  currentBloomTarget: number;
  currentBloomDepth: number;
  turnCount: number;
  turns: Turn[];
  lastStudentInput: string;
  lastAgentOutput: string;
  currentEngagementMode: EngagementMode;
  frustrationIndex: number;
  waitStateViolations: number;
  ultraFastResponseCount: number;
  voidPassageState: VoidPassageState;
  bootstrapComplete: boolean;
  bloomCeiling: number;
  intake: IntakeData | null;
}

export interface PreRoutingResult {
  action: 'BLOCK' | 'ROUTE';
  agentRoute: AgentRoute;
  safetyOverride: string | null;
  bloomClassification: number;
  vocabularyRedirect: { needed: boolean; suggestion: string } | null;
  distressDetected: boolean;
  pragmaticMismatch: boolean;
  routeConfidence: number;
}

export interface SafeguardResult {
  blocked: boolean;
  response: string | null;
  reason: string | null;
}

export interface SessionCheckpoint {
  sessionId: string;
  timestamp: string;
  state: SessionStateEnum;
  currentConcept: string;
  currentBloomTarget: number;
  turnCount: number;
  lastStudentInput: string;
  lastAgentOutput: string;
  voidPassageActive: boolean;
}

export interface TurnResponse {
  message: string;
  state: SessionStateEnum;
  bloomLevel: number;
  bloomTarget: number;
  voidPassageActive: boolean;
  synthesis: boolean;
  terminated: boolean;
}

export interface StartResponse {
  sessionId: string;
  message: string;
  state: SessionStateEnum;
  bloomLevel: number;
  bloomTarget: number;
  voidPassageActive: boolean;
}

export function createSession(sessionId: string): SessionBehavior {
  return {
    sessionId,
    currentConcept: '',
    currentBloomTarget: 2,
    currentBloomDepth: 1,
    turnCount: 0,
    turns: [],
    lastStudentInput: '',
    lastAgentOutput: '',
    currentEngagementMode: 'VOLUNTARY_ACTIVE',
    frustrationIndex: 0,
    waitStateViolations: 0,
    ultraFastResponseCount: 0,
    voidPassageState: {
      active: false,
      enteredAtTurn: null,
      priorBloomLevel: 1,
      reorganizationDetected: false,
      turnsInVoid: 0,
    },
    bootstrapComplete: false,
    bloomCeiling: 3,
    intake: null,
  };
}