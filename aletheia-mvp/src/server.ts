import express from 'express';
import * as path from 'path';
import * as dotenv from 'dotenv';
dotenv.config();

import { newSession, getSession, updateSession } from './state/session';
import { StateMachine } from './state/machine';
import { runPreRouting } from './pipeline/pre-routing';
import { dispatch } from './pipeline/agent-dispatch';
import { exportToObsidian } from './export/obsidian';
import { generateBootstrapTurn1, parseBootstrapTurn1, generateBootstrapTurn2, parseBootstrapTurn2, generateBootstrapTurn3 } from './state/bootstrap';
import { SessionStateEnum, Turn } from './types';

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

const machines: Map<string, StateMachine> = new Map();
const PORT = parseInt(process.env.PORT || '3000');
const VAULT_PATH = process.env.VAULT_PATH || 'C:\\VIDZUR\\Vault\\VIDZUR';

// POST /session/start
app.post('/session/start', async (req, res) => {
  const { concept, ageOrGrade, selfRatedComfort, questioningPreference } = req.body;
  if (!concept) return res.status(400).json({ error: 'concept is required' });

  const intake = { ageOrGrade: ageOrGrade || 'unknown', topicInterest: concept,
    selfRatedComfort: selfRatedComfort || 'know-some', questioningPreference: questioningPreference || 'neutral' };

  const session = newSession(concept, intake);
  const machine = new StateMachine();
  machines.set(session.sessionId, machine);

  machine.transition(SessionStateEnum.ROUTING, session);

  const t1 = generateBootstrapTurn1(concept);
  session.lastAgentOutput = t1;
  session.turns.push({ turnNumber: 0, timestamp: new Date().toISOString(),
    role: 'agent', content: t1, bloomLevel: null, agentMode: 'SOCRATES', retentionFlag: 'CRITICAL' });
  updateSession(session);

  machine.transition(SessionStateEnum.WAIT_STATE, session);

  res.json({ sessionId: session.sessionId, message: t1, state: machine.currentState,
    bloomLevel: session.currentBloomDepth, bloomTarget: session.currentBloomTarget, voidPassageActive: false });
});

// POST /session/turn
app.post('/session/turn', async (req, res) => {
  const { sessionId, message } = req.body;
  const session = getSession(sessionId);
  const machine = machines.get(sessionId);
  if (!session || !machine) return res.status(404).json({ error: 'Session not found' });

  session.turnCount++;
  session.lastStudentInput = message;

  // Log student turn
  const studentTurn: Turn = { turnNumber: session.turnCount, timestamp: new Date().toISOString(),
    role: 'student', content: message, bloomLevel: session.currentBloomDepth,
    agentMode: null, retentionFlag: 'STANDARD' };
  session.turns.push(studentTurn);

  machine.transition(SessionStateEnum.ROUTING, session);

  // Bootstrap phase
  if (!session.bootstrapComplete) {
    const bootstrapTurn = session.turns.filter(t => t.role === 'agent').length;

    if (bootstrapTurn === 1) {
      const { inferredBloom } = await parseBootstrapTurn1(message, session.currentConcept);
      session.currentBloomDepth = inferredBloom;
      studentTurn.bloomLevel = inferredBloom;
      const t2 = generateBootstrapTurn2(session.currentConcept, inferredBloom);
      session.lastAgentOutput = t2;
      session.turns.push({ turnNumber: session.turnCount, timestamp: new Date().toISOString(),
        role: 'agent', content: t2, bloomLevel: null, agentMode: 'SOCRATES', retentionFlag: 'HIGH' });
      updateSession(session);
      machine.transition(SessionStateEnum.WAIT_STATE, session);
      return res.json({ message: t2, state: machine.currentState, bloomLevel: inferredBloom,
        bloomTarget: session.currentBloomTarget, voidPassageActive: false, synthesis: false, terminated: false });
    }

    if (bootstrapTurn === 2) {
      const { bloomCeiling } = await parseBootstrapTurn2(message, Math.min(6, session.currentBloomDepth + 1));
      session.bloomCeiling = bloomCeiling;
      session.currentBloomTarget = bloomCeiling;
      session.bootstrapComplete = true;
      const t3 = generateBootstrapTurn3(session.currentConcept, bloomCeiling);
      session.lastAgentOutput = t3;
      session.turns.push({ turnNumber: session.turnCount, timestamp: new Date().toISOString(),
        role: 'agent', content: t3, bloomLevel: null, agentMode: 'SOCRATES', retentionFlag: 'HIGH' });
      updateSession(session);
      machine.transition(SessionStateEnum.WAIT_STATE, session);
      return res.json({ message: t3, state: machine.currentState, bloomLevel: session.currentBloomDepth,
        bloomTarget: bloomCeiling, voidPassageActive: false, synthesis: false, terminated: false });
    }
  }

  // Normal routing
  const routing = await runPreRouting(message, session.currentConcept, session.currentBloomTarget, session);
  const result = await dispatch(session, routing, machine);
  updateSession(session);

  // Auto-export on synthesis
  if (result.triggerSynthesis) {
    exportToObsidian(result.message, session, VAULT_PATH);
    machine.transition(SessionStateEnum.BRIDGE, session);
  }

  res.json({ message: result.message, state: machine.currentState, bloomLevel: result.bloomLevel,
    bloomTarget: session.currentBloomTarget, voidPassageActive: session.voidPassageState.active,
    synthesis: result.triggerSynthesis, terminated: false });
});

// POST /session/export
app.post('/session/export', async (req, res) => {
  const { sessionId } = req.body;
  const session = getSession(sessionId);
  if (!session) return res.status(404).json({ error: 'Session not found' });
  const result = await exportToObsidian(session.lastAgentOutput, session, VAULT_PATH);
  res.json(result);
});

export function startServer() {
  app.listen(PORT, () => {
    console.log(`✅ ALETHEIA running at http://localhost:${PORT}`);
  });
}