/**
 * VIDZUR-EDU — MODEL ADAPTER
 * Abstracts all model-specific concerns. Agents never talk to models directly.
 * Per Opus review: agent logic must not be coupled to phi3:mini quirks.
 *
 * Current adapters: Ollama (phi3:mini), Anthropic API (fallback/cloud)
 */

import { ModelAdapter, ModelRequest, ModelResponse } from '../core/types';

// ─────────────────────────────────────────────
// OLLAMA ADAPTER — phi3:mini (NAMZU-CORE)
// ─────────────────────────────────────────────

export class OllamaAdapter implements ModelAdapter {
  model_id              = 'phi3:mini';
  context_window_tokens = 4096;

  private base_url: string;

  constructor(base_url = 'http://localhost:11434') {
    this.base_url = base_url;
  }

  async complete(request: ModelRequest): Promise<ModelResponse> {
    const start = Date.now();

    // Build Ollama-compatible prompt from messages
    const prompt = buildOllamaPrompt(request.system_prompt, request.messages);

    const res = await fetch(`${this.base_url}/api/generate`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model:  this.model_id,
        prompt,
        stream: false,
        options: {
          temperature:  request.temperature,
          num_predict:  request.max_tokens,
        },
      }),
    });

    if (!res.ok) {
      throw new Error(`Ollama error: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();

    return {
      content:     data.response,
      tokens_used: data.eval_count ?? 0,
      model_id:    this.model_id,
      latency_ms:  Date.now() - start,
    };
  }
}

// ─────────────────────────────────────────────
// ANTHROPIC ADAPTER — cloud fallback
// ─────────────────────────────────────────────

export class AnthropicAdapter implements ModelAdapter {
  model_id              = 'claude-sonnet-4-20250514';
  context_window_tokens = 200000;

  private api_key: string;

  constructor(api_key: string) {
    this.api_key = api_key;
  }

  async complete(request: ModelRequest): Promise<ModelResponse> {
    const start = Date.now();

    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method:  'POST',
      headers: {
        'Content-Type':      'application/json',
        'x-api-key':         this.api_key,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model:      this.model_id,
        max_tokens: request.max_tokens,
        system:     request.system_prompt,
        messages:   request.messages,
      }),
    });

    if (!res.ok) {
      throw new Error(`Anthropic error: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();

    return {
      content:     data.content[0].text,
      tokens_used: data.usage.input_tokens + data.usage.output_tokens,
      model_id:    this.model_id,
      latency_ms:  Date.now() - start,
    };
  }
}

// ─────────────────────────────────────────────
// UTILITY
// ─────────────────────────────────────────────

function buildOllamaPrompt(
  system: string,
  messages: ModelRequest['messages']
): string {
  const history = messages
    .map(m => `${m.role === 'user' ? 'Student' : 'ALETHEIA'}: ${m.content}`)
    .join('\n');
  return `${system}\n\n${history}\nALETHEIA:`;
}

/**
 * Context windowing utility.
 * Trims conversation to fit within model token budget.
 * Keeps system prompt + most recent turns.
 */
export function windowContext(
  messages: ModelRequest['messages'],
  budget_tokens: number,
  avg_tokens_per_turn = 80
): ModelRequest['messages'] {
  const max_turns = Math.floor(budget_tokens / avg_tokens_per_turn);
  return messages.slice(-max_turns);
}
