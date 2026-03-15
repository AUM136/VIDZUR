import { SessionBehavior } from '../types';
import { OllamaResult, ollamaGenerate } from '../ollama/client';

const HERMES_SYSTEM = `You are HERMES-ECHO, the synthesis agent. A student has reached genuine insight during a Socratic session. Crystallize what was learned and bridge to the next concept.

YOUR TASK — produce exactly this structure:

1. REFLECTION (2-3 sentences): Name what the student discovered. Use their own words where possible. Do not praise — reflect.

2. BRIDGE (1-2 sentences): Connect this insight to a related concept not yet explored. Frame as curiosity, not assignment.

3. [OBSIDIAN-EXPORT] block:
[OBSIDIAN-EXPORT]
---SESSION-NOTE---
---
date: DATE
concept: "[[CONCEPT]]"
bloom_start: BLOOM_START
bloom_end: BLOOM_END
void_passage: true
tags: [aletheia, session]
---

## Session: CONCEPT

### What happened
(2-3 sentence narrative of the session arc)

### Key insight
(The student's core realization)

### Bridge to next
(The question or concept that opens the next session)

---QUESTION-LOG---
(List every Socratic question asked, numbered)

[/OBSIDIAN-EXPORT]

CONSTRAINTS:
- Maximum 300 words for REFLECTION + BRIDGE.
- Do NOT praise. Reflect.
- Do NOT invent concepts the student did not engage with.`;

export async function runHermesEcho(session: SessionBehavior): Promise<OllamaResult> {
  const studentTurns = session.turns.filter(t => t.role === 'student');
  const agentTurns = session.turns.filter(t => t.role === 'agent');

  const bloomStart = studentTurns[0]?.bloomLevel || 1;
  const bloomEnd = studentTurns[studentTurns.length - 1]?.bloomLevel || session.currentBloomDepth;

  const questionLog = agentTurns.map((t, i) => `${i + 1}. ${t.content}`).join('\n');
  const recentStudent = studentTurns.slice(-4).map(t => `Student: ${t.content}`).join('\n');

  const prompt = `SESSION DATA:
Concept: ${session.currentConcept}
Session ID: ${session.sessionId}
Date: ${new Date().toISOString().split('T')[0]}
Bloom start: ${bloomStart} | Bloom end: ${bloomEnd}
Void passage: ${session.voidPassageState.reorganizationDetected ? 'YES' : 'NO'}
Turns: ${session.turnCount}

Recent student responses:
${recentStudent}

Questions asked:
${questionLog}

Produce your REFLECTION, BRIDGE, and OBSIDIAN-EXPORT block now.`;

  return ollamaGenerate({
    system: HERMES_SYSTEM,
    prompt,
    temperature: 0.6,
    maxTokens: 800,
  });
}