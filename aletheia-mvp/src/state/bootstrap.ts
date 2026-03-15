import { ollamaGenerate } from '../ollama/client';
import { SessionBehavior } from '../types';

export function generateBootstrapTurn1(concept: string): string {
  return `What do you already know about ${concept}? Tell me whatever comes to mind — there are no wrong answers here.`;
}

export async function parseBootstrapTurn1(
  studentResponse: string,
  concept: string
): Promise<{ inferredBloom: number; vocabularyGaps: boolean }> {
  const result = await ollamaGenerate({
    system: 'You are a learning assessment system. Respond only with valid JSON.',
    prompt: `A student was asked "What do you already know about ${concept}?" and responded:
"${studentResponse.replace(/"/g, '\\"')}"

Classify their response with this exact JSON:
{
  "inferred_bloom_level": 2,
  "vocabulary_gaps_detected": false
}

inferred_bloom_level: 1=only recalls terms, 2=basic understanding, 3=applies concepts, 4=analyzes relationships, 5=evaluates, 6=creates new connections
vocabulary_gaps_detected: true if student struggles with domain vocabulary

JSON only.`,
    temperature: 0.1,
    maxTokens: 100,
    format: 'json',
  });

  if (!result.success) return { inferredBloom: 2, vocabularyGaps: false };

  try {
    const parsed = JSON.parse(result.text);
    return {
      inferredBloom: Math.max(1, Math.min(6, parsed.inferred_bloom_level || 2)),
      vocabularyGaps: !!parsed.vocabulary_gaps_detected,
    };
  } catch {
    return { inferredBloom: 2, vocabularyGaps: false };
  }
}

export function generateBootstrapTurn2(concept: string, inferredBloom: number): string {
  const probes: Record<number, string> = {
    1: `Can you explain in your own words what ${concept} means — not a definition, but what it means to you?`,
    2: `If you had to explain ${concept} to a friend using an everyday example, what would you use?`,
    3: `What would change about ${concept} if one of its key conditions were different?`,
    4: `What do you think most people get wrong or overlook about ${concept}?`,
    5: `If you could redesign how ${concept} actually functions, what would you change and why?`,
    6: `Can you connect ${concept} to something in a completely different field? What patterns do they share?`,
  };
  const probeLevel = Math.min(6, inferredBloom + 1);
  return probes[probeLevel] || probes[2];
}

export async function parseBootstrapTurn2(
  studentResponse: string,
  probeBloomLevel: number
): Promise<{ bloomCeiling: number; directInstructionRatio: number }> {
  const result = await ollamaGenerate({
    system: 'You are a learning assessment system. Respond only with valid JSON.',
    prompt: `A student was given a Bloom Level ${probeBloomLevel} question and responded:
"${studentResponse.replace(/"/g, '\\"')}"

Did they answer at that level or above?
{
  "answered_at_level": true,
  "estimated_bloom_ceiling": ${probeBloomLevel}
}

JSON only.`,
    temperature: 0.1,
    maxTokens: 80,
    format: 'json',
  });

  if (!result.success) return { bloomCeiling: probeBloomLevel - 1, directInstructionRatio: 0.1 };

  try {
    const parsed = JSON.parse(result.text);
    const ceiling = parsed.answered_at_level
      ? probeBloomLevel
      : Math.max(1, probeBloomLevel - 1);
    return { bloomCeiling: ceiling, directInstructionRatio: 0.1 };
  } catch {
    return { bloomCeiling: probeBloomLevel - 1, directInstructionRatio: 0.1 };
  }
}

export function generateBootstrapTurn3(concept: string, bloomCeiling: number): string {
  const target = Math.max(2, bloomCeiling);
  const questions: Record<number, string> = {
    2: `Now that I have a sense of where you are — what part of ${concept} feels most uncertain or fuzzy to you right now?`,
    3: `You seem to have a working model of ${concept}. What's a situation where you'd expect it to behave differently than usual?`,
    4: `Given what you know about ${concept}, what do you think is the most important relationship or tension within it?`,
    5: `What's something about ${concept} that you believe most explanations get wrong or oversimplify?`,
    6: `How would you teach ${concept} differently than it's usually taught, and why?`,
  };
  return questions[target] || questions[2];
}