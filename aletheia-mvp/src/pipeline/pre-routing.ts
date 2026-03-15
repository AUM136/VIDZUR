import { ollamaGenerate } from '../ollama/client';
import { PreRoutingResult, SessionBehavior, AgentRoute } from '../types';
import { checkSafeguard } from '../safety/safeguard';

const PREROUTING_PROMPT = `You are a classification system. Given a student's input and session context, respond ONLY with valid JSON.

Student input: "{student_input}"
Current concept: "{current_concept}"
Current Bloom target: {bloom_target}
Session turn count: {turn_count}
Student's last Bloom level: {last_bloom_level}
Session summary: "{behavior_summary}"

Respond with this exact JSON:
{
  "vocabulary_redirect_needed": false,
  "vocabulary_redirect_suggestion": null,
  "agent_route": "SOCRATES",
  "route_confidence": 0.85,
  "bloom_classification": 2,
  "distress_signal_detected": false,
  "pragmatic_mismatch_suspected": false
}

Rules:
- agent_route: "SOCRATES" (default), "NOUS" (wrong answer), "HERMES_ECHO" (insight), "DIRECT_INSTRUCTION" (explicit L1 request)
- bloom_classification: 1-6
- route_confidence below 0.5 = default to SOCRATES

JSON only. No explanation.`;

export async function runPreRouting(
  studentInput: string,
  concept: string,
  bloomTarget: number,
  session: SessionBehavior
): Promise<PreRoutingResult> {

  const safetyResult = checkSafeguard(studentInput, session);
  if (safetyResult.blocked) {
    return {
      action: 'BLOCK',
      agentRoute: 'SAFETY',
      safetyOverride: safetyResult.response,
      bloomClassification: session.currentBloomDepth,
      vocabularyRedirect: null,
      distressDetected: false,
      pragmaticMismatch: false,
      routeConfidence: 1.0,
    };
  }

  const summary = buildSummary(session);
  const prompt = PREROUTING_PROMPT
    .replace('{student_input}', studentInput.replace(/"/g, '\\"'))
    .replace('{current_concept}', concept)
    .replace('{bloom_target}', String(bloomTarget))
    .replace('{turn_count}', String(session.turnCount))
    .replace('{last_bloom_level}', String(session.currentBloomDepth))
    .replace('{behavior_summary}', summary);

  const result = await ollamaGenerate({
    system: 'You are a classification system. Respond only with valid JSON.',
    prompt,
    temperature: 0.1,
    maxTokens: 200,
    format: 'json',
  });

  if (!result.success) return buildFallback(session);

  try {
    const parsed = JSON.parse(result.text);
    return buildResult(parsed, session);
  } catch {
    const match = result.text.match(/\{[\s\S]*\}/);
    if (match) {
      try { return buildResult(JSON.parse(match[0]), session); } catch { /* fall through */ }
    }
    return buildFallback(session);
  }
}

function buildResult(parsed: any, session: SessionBehavior): PreRoutingResult {
  const validRoutes: AgentRoute[] = ['SOCRATES', 'NOUS', 'HERMES_ECHO', 'DIRECT_INSTRUCTION'];
  const route = validRoutes.includes(parsed.agent_route) ? parsed.agent_route : 'SOCRATES';
  const confidence = typeof parsed.route_confidence === 'number' ? parsed.route_confidence : 0.5;
  return {
    action: 'ROUTE',
    agentRoute: confidence < 0.5 ? 'SOCRATES' : route,
    safetyOverride: null,
    bloomClassification: Math.max(1, Math.min(6, Math.round(parsed.bloom_classification || session.currentBloomDepth))),
    vocabularyRedirect: parsed.vocabulary_redirect_needed
      ? { needed: true, suggestion: parsed.vocabulary_redirect_suggestion || '' } : null,
    distressDetected: !!parsed.distress_signal_detected,
    pragmaticMismatch: !!parsed.pragmatic_mismatch_suspected,
    routeConfidence: confidence,
  };
}

function buildFallback(session: SessionBehavior): PreRoutingResult {
  return {
    action: 'ROUTE', agentRoute: 'SOCRATES', safetyOverride: null,
    bloomClassification: session.currentBloomDepth, vocabularyRedirect: null,
    distressDetected: false, pragmaticMismatch: false, routeConfidence: 0.3,
  };
}

function buildSummary(session: SessionBehavior): string {
  const parts: string[] = [];
  if (session.frustrationIndex > 0.5) parts.push('student showing frustration');
  if (session.waitStateViolations > 0) parts.push(`${session.waitStateViolations} impatient messages`);
  return parts.length > 0 ? parts.join('; ') : 'student engaged normally';
}