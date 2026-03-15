/**
 * VIDZUR-EDU — PROFILE SERVICE
 * Owns: student profile CRUD, archetype weight computation, concept map updates.
 * Does NOT touch session state. Does NOT route.
 *
 * Decomposed from ALETHEIA god-object per Opus review.
 */

import {
  StudentProfile,
  StudentID,
  ConceptID,
  MisconceptionID,
  BloomLevel,
  ArchetypeWeights,
  AgeBracket,
  SessionMetrics,
  ISO8601,
} from '../core/types';
import { randomUUID } from 'crypto';

// In-memory store. Swap for encrypted DB (FERPA/COPPA compliance required).
const profiles = new Map<StudentID, StudentProfile>();

export function createProfile(
  age_bracket: AgeBracket,
  anonymized = false
): StudentProfile {
  const now = new Date().toISOString() as ISO8601;
  const profile: StudentProfile = {
    id:          randomUUID() as StudentID,
    created_at:  now,
    updated_at:  now,
    age_bracket,

    concept_map: new Map(),

    vocabulary_level: 5,    // Mid-range default
    archetype_affinity: { herald: 0.25, spark: 0.25, mirror: 0.25, sage: 0.25 },

    profanity_redirect_history: [],

    avg_turns_to_insight: 0,
    dropout_risk_score:   0,
    total_sessions:       0,
    last_active:          now,

    anonymized,
    consent_flags: {},
  };

  profiles.set(profile.id, profile);
  return profile;
}

export function getProfile(student_id: StudentID): StudentProfile {
  const p = profiles.get(student_id);
  if (!p) throw new Error(`Profile not found: ${student_id}`);
  return p;
}

/**
 * Update concept mastery after a session.
 * Increments Bloom level if confidence crosses threshold.
 */
export function updateConceptNode(
  student_id: StudentID,
  concept_id: ConceptID,
  bloom_level: BloomLevel,
  mastery_confidence: number,
  misconceptions_resolved: MisconceptionID[] = [],
  misconceptions_added: MisconceptionID[] = []
): StudentProfile {
  const profile = getProfile(student_id);
  const existing = profile.concept_map.get(concept_id);

  const now = new Date().toISOString() as ISO8601;

  const existingMisconceptions = existing?.misconceptions ?? [];
  const updatedMisconceptions = [
    ...existingMisconceptions.filter(m => !misconceptions_resolved.includes(m)),
    ...misconceptions_added,
  ];

  profile.concept_map.set(concept_id, {
    bloom_level,
    last_touched:       now,
    misconceptions:     updatedMisconceptions,
    mastery_confidence: Math.max(0, Math.min(1, mastery_confidence)),
  });

  const updated: StudentProfile = {
    ...profile,
    updated_at: now,
  };

  profiles.set(student_id, updated);
  return updated;
}

/**
 * Recompute archetype weights from session metrics.
 * Weights shift toward archetypes that correlate with higher insight rates.
 *
 * This is session-dynamic — not a static profile assignment.
 */
export function recomputeArchetypeWeights(
  student_id: StudentID,
  session_metrics: SessionMetrics,
  archetype_used: keyof ArchetypeWeights
): StudentProfile {
  const profile = getProfile(student_id);

  const LEARNING_RATE = 0.05;
  const weights = { ...profile.archetype_affinity };

  // Positive signal: if session had good insight velocity, reinforce archetype used
  if (session_metrics.bloom_progression_velocity > 0.5) {
    weights[archetype_used] = Math.min(1, weights[archetype_used] + LEARNING_RATE);
  } else {
    // Slightly decay all archetypes toward uniform if session wasn't productive
    (Object.keys(weights) as (keyof ArchetypeWeights)[]).forEach(k => {
      weights[k] = weights[k] * (1 - LEARNING_RATE) + 0.25 * LEARNING_RATE;
    });
  }

  // Renormalize
  const total = Object.values(weights).reduce((a, b) => a + b, 0);
  const normalized = Object.fromEntries(
    Object.entries(weights).map(([k, v]) => [k, v / total])
  ) as ArchetypeWeights;

  const updated: StudentProfile = {
    ...profile,
    archetype_affinity: normalized,
    avg_turns_to_insight: session_metrics.avg_turns_to_insight > 0
      ? (profile.avg_turns_to_insight + session_metrics.avg_turns_to_insight) / 2
      : profile.avg_turns_to_insight,
    total_sessions:   profile.total_sessions + 1,
    last_active:      new Date().toISOString() as ISO8601,
    dropout_risk_score: computeDropoutRisk(session_metrics),
  };

  profiles.set(student_id, updated);
  return updated;
}

function computeDropoutRisk(metrics: SessionMetrics): number {
  // Simple linear model as placeholder — replace with trained classifier
  let risk = 0;
  if (metrics.session_completion_rate < 0.5) risk += 0.4;
  if (metrics.frustration_events > 2)        risk += 0.3;
  if (metrics.avg_turns_to_insight > 20)     risk += 0.2;
  return Math.min(1, risk);
}
