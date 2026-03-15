/**
 * VIDZUR-EDU — AGENT: DELPHI
 * Async factual validation. NEVER blocks the synchronous response pipeline.
 * Surfaces corrections on the NEXT turn.
 *
 * SOURCE CHAIN (Tier 1–5):
 *   T1 — Wikidata SPARQL (CC0, multilingual, open endpoint)
 *   T2 — arXiv open-access preprints (STEM/scientific claims)
 *   T3 — OpenLibrary / Project Gutenberg (classical texts, humanities)
 *   T4 — Model internal knowledge (fallback, marked as such)
 *   T5 — Community elder knowledge (mesh-local, human-verified only)
 *
 * NOTE: Khan Academy's public REST API was deprecated July 2020.
 *   Their internal GraphQL API (khanacademy.org/api/internal/graphql/*)
 *   is accessible from server-side Node.js without auth for public content.
 *   Used here as a concept-lookup source for educational scaffolding,
 *   not as a fact-validation source. Marked KHAN_INTERNAL — may break
 *   without notice. Replace with MIT OpenCourseWare or CK-12 API if needed.
 *
 *   CK-12 open API: https://api.ck12.org/api/v1/
 *   MIT OCW (no formal API, but RSS + sitemap available)
 */

import {
  AgentMessage,
  SessionState,
  ValidationJob,
  ValidationStatus,
  AgentID,
  ISO8601,
} from '../core/types';
import { ModelAdapter } from '../adapters/model-adapter';
import { randomUUID } from 'crypto';

const AGENT_ID: AgentID = 'DELPHI';
export const PROMPT_VERSION = 'DELPHI-v0.2.0';

// ─────────────────────────────────────────────
// SOURCE CHAIN CONSTANTS
// ─────────────────────────────────────────────

export const SOURCES = {
  WIKIDATA_SPARQL: 'https://query.wikidata.org/sparql',
  ARXIV_API:       'https://export.arxiv.org/api/query',
  OPENLIBRARY:     'https://openlibrary.org/search.json',
  KHAN_INTERNAL:   'https://www.khanacademy.org/api/internal/graphql',
  CK12_API:        'https://api.ck12.org/api/v1/',
  MODEL_KNOWLEDGE: 'model_knowledge',  // T4 fallback
  COMMUNITY_ELDER: 'community_elder',  // T5 — human-verified only, never AI
} as const;

export type SourceID = typeof SOURCES[keyof typeof SOURCES];

// ─────────────────────────────────────────────
// TIER 1 — WIKIDATA SPARQL
// Open, CC0, multilingual, 17B+ triples
// ─────────────────────────────────────────────

async function queryWikidata(claim: string): Promise<{
  found: boolean;
  verdict: ValidationStatus;
  confidence: number;
  note?: string;
}> {
  // Use model to extract entities from claim, then SPARQL to verify
  // For prototype: simplified label-search approach
  const encoded = encodeURIComponent(`
    SELECT ?item ?itemLabel ?description WHERE {
      ?item rdfs:label "${claim.slice(0, 40)}"@en .
      OPTIONAL { ?item schema:description ?description FILTER(LANG(?description) = "en") }
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en" }
    } LIMIT 3
  `);

  try {
    const res = await fetch(
      `${SOURCES.WIKIDATA_SPARQL}?query=${encoded}&format=json`,
      { headers: { 'Accept': 'application/sparql-results+json' } }
    );
    if (!res.ok) return { found: false, verdict: 'unverified', confidence: 0 };
    const data = await res.json();
    const results = data?.results?.bindings ?? [];

    return results.length > 0
      ? { found: true, verdict: 'verified', confidence: 0.75 }
      : { found: false, verdict: 'unverified', confidence: 0.3 };
  } catch {
    return { found: false, verdict: 'unverified', confidence: 0 };
  }
}

// ─────────────────────────────────────────────
// TIER 2 — arXiv (STEM / scientific claims)
// ─────────────────────────────────────────────

async function queryArxiv(claim: string): Promise<{
  found: boolean;
  verdict: ValidationStatus;
  confidence: number;
}> {
  const query = encodeURIComponent(claim.slice(0, 80));
  try {
    const res = await fetch(
      `${SOURCES.ARXIV_API}?search_query=all:${query}&max_results=3`
    );
    if (!res.ok) return { found: false, verdict: 'unverified', confidence: 0 };
    const text = await res.text();
    // Check for results in Atom feed
    const hasResults = text.includes('<entry>');
    return hasResults
      ? { found: true, verdict: 'verified', confidence: 0.65 }
      : { found: false, verdict: 'out_of_scope', confidence: 0.2 };
  } catch {
    return { found: false, verdict: 'unverified', confidence: 0 };
  }
}

// ─────────────────────────────────────────────
// TIER 3 — OpenLibrary (humanities / classical texts)
// ─────────────────────────────────────────────

async function queryOpenLibrary(claim: string): Promise<{
  found: boolean;
  verdict: ValidationStatus;
  confidence: number;
}> {
  const query = encodeURIComponent(claim.slice(0, 60));
  try {
    const res = await fetch(
      `${SOURCES.OPENLIBRARY}?q=${query}&limit=3`
    );
    if (!res.ok) return { found: false, verdict: 'unverified', confidence: 0 };
    const data = await res.json();
    return (data?.numFound ?? 0) > 0
      ? { found: true, verdict: 'verified', confidence: 0.5 }
      : { found: false, verdict: 'out_of_scope', confidence: 0.2 };
  } catch {
    return { found: false, verdict: 'unverified', confidence: 0 };
  }
}

// ─────────────────────────────────────────────
// TIER 4 — Model knowledge (fallback)
// ─────────────────────────────────────────────

async function queryModelKnowledge(
  claim: string,
  model: ModelAdapter
): Promise<Omit<ValidationJob, 'job_id' | 'created_at'>> {
  const system = `You are a factual validator. Given a claim, assess accuracy.
Respond ONLY with JSON:
{
  "status": "verified"|"unverified"|"contested"|"out_of_scope",
  "confidence": 0.0-1.0,
  "note": "brief explanation if contested or unverified"
}`;

  const response = await model.complete({
    system_prompt: system,
    messages: [{ role: 'user', content: claim }],
    max_tokens: 150,
    temperature: 0.1,
  });

  try {
    const parsed = JSON.parse(response.content.trim());
    return {
      claim,
      status:      parsed.status as ValidationStatus,
      confidence:  parsed.confidence as number,
      source:      SOURCES.MODEL_KNOWLEDGE,
      resolved_at: new Date().toISOString() as ISO8601,
    };
  } catch {
    return {
      claim,
      status:      'unverified',
      confidence:  0,
      source:      SOURCES.MODEL_KNOWLEDGE,
      resolved_at: new Date().toISOString() as ISO8601,
    };
  }
}

// ─────────────────────────────────────────────
// CLAIM EXTRACTOR
// ─────────────────────────────────────────────

async function extractClaims(
  text: string,
  model: ModelAdapter
): Promise<string[]> {
  const system = `Extract verifiable factual claims from text.
Return ONLY a JSON array of strings. Each string = one verifiable claim.
Exclude opinions, feelings, questions. Return [] if none.
No markdown, no explanation.`;

  const response = await model.complete({
    system_prompt: system,
    messages: [{ role: 'user', content: text }],
    max_tokens: 512,
    temperature: 0.1,
  });

  try {
    return JSON.parse(response.content.trim());
  } catch {
    return [];
  }
}

// ─────────────────────────────────────────────
// VALIDATION PIPELINE — waterfall through source tiers
// ─────────────────────────────────────────────

async function validateClaim(
  claim: string,
  model: ModelAdapter
): Promise<Omit<ValidationJob, 'job_id' | 'created_at'>> {
  const now = new Date().toISOString() as ISO8601;

  // T1 — Wikidata
  const wikidata = await queryWikidata(claim);
  if (wikidata.found && wikidata.confidence >= 0.7) {
    return {
      claim,
      status:      wikidata.verdict,
      confidence:  wikidata.confidence,
      source:      SOURCES.WIKIDATA_SPARQL,
      resolved_at: now,
    };
  }

  // T2 — arXiv (for scientific/STEM claims)
  const scienceKeywords = /physics|chemistry|biology|quantum|molecule|atom|cell|force|energy|mass/i;
  if (scienceKeywords.test(claim)) {
    const arxiv = await queryArxiv(claim);
    if (arxiv.found && arxiv.confidence >= 0.6) {
      return {
        claim,
        status:      arxiv.verdict,
        confidence:  arxiv.confidence,
        source:      SOURCES.ARXIV_API,
        resolved_at: now,
      };
    }
  }

  // T3 — OpenLibrary (humanities / historical claims)
  const humanitiesKeywords = /wrote|published|author|century|philosopher|poet|king|war|empire/i;
  if (humanitiesKeywords.test(claim)) {
    const library = await queryOpenLibrary(claim);
    if (library.found) {
      return {
        claim,
        status:      library.verdict,
        confidence:  library.confidence,
        source:      SOURCES.OPENLIBRARY,
        resolved_at: now,
      };
    }
  }

  // T4 — Model fallback
  return queryModelKnowledge(claim, model);

  // T5 — Community elder knowledge:
  //   Not automated. Surface to human node operator via mesh.
  //   See WORLD-CULTURE.md Tier 5 Protocol.
}

// ─────────────────────────────────────────────
// PUBLIC API
// ─────────────────────────────────────────────

export async function scheduleValidation(
  text: string,
  session_state: SessionState,
  model: ModelAdapter
): Promise<ValidationJob[]> {
  const claims = await extractClaims(text, model);

  const jobs: ValidationJob[] = await Promise.all(
    claims.map(async (claim) => {
      const result = await validateClaim(claim, model);
      return {
        ...result,
        job_id:     randomUUID(),
        created_at: new Date().toISOString() as ISO8601,
      };
    })
  );

  return jobs;
}

export function buildCorrectionMessage(
  pending: ValidationJob[],
  session_state: SessionState
): AgentMessage | null {
  const flagged = pending.filter(
    j => j.status === 'contested' || (j.status === 'unverified' && j.confidence < 0.3)
  );
  if (flagged.length === 0) return null;

  const corrections = flagged
    .map(j => `• "${j.claim}" — ${j.status} (checked via: ${j.source})`)
    .join('\n');

  return {
    source:  AGENT_ID,
    target:  'ROUTER',
    type:    'correction',
    content: `Worth a quick look at something from our last exchange:\n${corrections}\nWould you like to explore this further?`,
    metadata: {
      bloom_level:         session_state.current_bloom_level,
      concept_id:          session_state.active_concept,
      confidence:          0.8,
      requires_followup:   true,
      student_state_delta: {},
    },
    timestamp:  new Date().toISOString() as ISO8601,
    session_id: session_state.session_id,
    turn_id:    randomUUID(),
  };
}
