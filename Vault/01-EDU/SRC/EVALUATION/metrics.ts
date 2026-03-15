/**
 * VIDZUR-EDU — EVALUATION FRAMEWORK
 * Per Opus review: without this, you optimize for engagement, not learning.
 *
 * Tracks:
 * - Misconception resolution rate
 * - Bloom's progression velocity
 * - Session completion rate
 * - Frustration events
 * - DELPHI corrections surfaced
 * - Prompt versions used (for A/B testing and regression detection)
 */

import {
  SessionState,
  SessionMetrics,
  StudentID,
  SessionID,
  AgentID,
  ISO8601,
} from '../core/types';
import { PROMPT_VERSION as SOCRATES_V }    from '../agents/socrates';
import { PROMPT_VERSION as NOUS_V }        from '../agents/nous';
import { PROMPT_VERSION as HERMES_V }      from '../agents/hermes-echo';
import { PROMPT_VERSION as DELPHI_V }      from '../agents/delphi';

// In-memory metrics log — replace with time-series DB (InfluxDB/Postgres)
const metrics_log: SessionMetrics[] = [];

export function computeSessionMetrics(
  session_state: SessionState
): SessionMetrics {
  const {
    session_id,
    student_id,
    turn_history,
    hermes_synthesis_buffer,
    delphi_pending,
    nous_pending,
    frustration_signals,
  } = session_state;

  // Misconception resolution rate
  const misconceptions_added    = turn_history.filter(t => t.role === 'agent').length; // proxy
  const misconceptions_resolved = hermes_synthesis_buffer.filter(e => e.validated).length;
  const resolution_rate = misconceptions_added > 0
    ? misconceptions_resolved / misconceptions_added
    : 1;

  // Bloom progression velocity (levels gained / total turns)
  const student_turns   = turn_history.filter(t => t.role === 'student').length;
  const bloom_delta     = session_state.current_bloom_level - 1; // started at REMEMBER
  const bloom_velocity  = student_turns > 0 ? bloom_delta / student_turns : 0;

  // Session completion (did we reach BRIDGE state with synthesis?)
  const completed = hermes_synthesis_buffer.length > 0 ? 1 : 0;

  // Avg turns to insight
  const avg_turns = hermes_synthesis_buffer.length > 0
    ? student_turns / hermes_synthesis_buffer.length
    : student_turns;

  // Frustration events (consecutive short turns >= 3 = 1 event)
  const frustration_events = frustration_signals.consecutive_short_turns >= 3 ? 1 : 0;

  // DELPHI corrections surfaced
  const delphi_corrections = delphi_pending.filter(
    j => j.status === 'contested' || j.status === 'unverified'
  ).length;

  const metrics: SessionMetrics = {
    session_id,
    student_id,
    misconception_resolution_rate: resolution_rate,
    bloom_progression_velocity:    bloom_velocity,
    session_completion_rate:       completed,
    avg_turns_to_insight:          avg_turns,
    frustration_events,
    delphi_corrections_surfaced:   delphi_corrections,
    prompt_versions_used: {
      SOCRATES:    SOCRATES_V,
      NOUS:        NOUS_V,
      HERMES_ECHO: HERMES_V,
      DELPHI:      DELPHI_V,
      ROUTER:      'ROUTER-v0.1.0',
      DISAMBIGUATOR: 'DISAMBIG-v0.1.0',
    },
  };

  metrics_log.push(metrics);
  return metrics;
}

/**
 * Retrieve aggregate metrics across all sessions for a student.
 * Used by ProfileService to update dropout risk and avg_turns_to_insight.
 */
export function getStudentAggregate(student_id: StudentID) {
  const sessions = metrics_log.filter(m => m.student_id === student_id);
  if (sessions.length === 0) return null;

  return {
    total_sessions:                sessions.length,
    avg_resolution_rate:           avg(sessions.map(s => s.misconception_resolution_rate)),
    avg_bloom_velocity:            avg(sessions.map(s => s.bloom_progression_velocity)),
    avg_completion_rate:           avg(sessions.map(s => s.session_completion_rate)),
    avg_turns_to_insight:          avg(sessions.map(s => s.avg_turns_to_insight)),
    total_frustration_events:      sessions.reduce((a, s) => a + s.frustration_events, 0),
    total_delphi_corrections:      sessions.reduce((a, s) => a + s.delphi_corrections_surfaced, 0),
  };
}

function avg(nums: number[]): number {
  return nums.length > 0 ? nums.reduce((a, b) => a + b, 0) / nums.length : 0;
}
