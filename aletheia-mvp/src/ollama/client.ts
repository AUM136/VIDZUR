import * as dotenv from 'dotenv';
dotenv.config();

const OLLAMA_ENDPOINT = process.env.OLLAMA_ENDPOINT || 'http://localhost:11434';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'phi3:mini';
const MAX_RETRIES = 2;
const RETRY_BACKOFF_MS = [1000, 3000];
const TIMEOUT_MS = 15000;

export interface OllamaGenerateParams {
  system: string;
  prompt: string;
  temperature?: number;
  maxTokens?: number;
  format?: 'json' | undefined;
}

export interface OllamaResult {
  success: boolean;
  text: string;
  tokensGenerated: number;
  latencyMs: number;
  error?: string;
}

export async function ollamaGenerate(params: OllamaGenerateParams): Promise<OllamaResult> {
  const startTime = Date.now();

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

      const response = await fetch(`${OLLAMA_ENDPOINT}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: OLLAMA_MODEL,
          system: params.system,
          prompt: params.prompt,
          stream: false,
          options: {
            temperature: params.temperature ?? 0.7,
            num_predict: params.maxTokens ?? 512,
          },
          ...(params.format === 'json' ? { format: 'json' } : {}),
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Ollama HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json() as any;

      return {
        success: true,
        text: data.response.trim(),
        tokensGenerated: data.eval_count || 0,
        latencyMs: Date.now() - startTime,
      };
    } catch (err: any) {
      const isLastAttempt = attempt === MAX_RETRIES;
      if (isLastAttempt) {
        return {
          success: false,
          text: '',
          tokensGenerated: 0,
          latencyMs: Date.now() - startTime,
          error: err.message || 'Unknown Ollama error',
        };
      }
      await new Promise(resolve => setTimeout(resolve, RETRY_BACKOFF_MS[attempt]));
    }
  }

  return { success: false, text: '', tokensGenerated: 0, latencyMs: Date.now() - startTime, error: 'Exhausted retries' };
}

export async function checkOllamaHealth(): Promise<{ running: boolean; modelLoaded: boolean }> {
  try {
    const res = await fetch(`${OLLAMA_ENDPOINT}/api/tags`);
    if (!res.ok) return { running: false, modelLoaded: false };
    const data = await res.json() as any;
    const modelLoaded = data.models?.some((m: any) => m.name.includes('phi3'));
    return { running: true, modelLoaded: !!modelLoaded };
  } catch {
    return { running: false, modelLoaded: false };
  }
}