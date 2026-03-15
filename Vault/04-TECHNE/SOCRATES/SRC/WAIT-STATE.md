/**
 * waitState.ts
 * VIDZUR | ALETHEIA | SOCRATES agent — WAIT_STATE module
 * Canon: W1-W4 (NOUS session 2026-03-12-1200)
 *
 * PURPOSE:
 * Manages the silence interval after a SOCRATES question.
 * This is the spanda threshold — the phase where the student's autopoietic
 * cognitive system reorganizes. Premature interruption does not waste progress;
 * it collapses the transient state and locks in a shallower coupling.
 *
 * WHAT THIS MODULE DOES:
 * 1. Enforces a minimum silence floor scaled to DELPHI claim-type depth (W1)
 * 2. Listens for student-initiated input to break silence (W2)
 * 3. If the ceiling is hit with no student response, fires a re-perturbation (W3)
 * 4. Enforces the 8-second hard ceiling as a phenomenological timing constraint (W4)
 *
 * WHAT THIS MODULE NEVER DOES:
 * - Break silence with information, answers, or explanations
 * - End a session because no response came
 * - Treat silence as a failure state
 */

import {
  ClaimType,
  WAIT_STATE_FLOOR_MS,
  WAIT_STATE_CEILING_MS,
  REPERTURBATION_FALLBACKS,
} from "./waitStateConfig";

// ─── Types ───────────────────────────────────────────────────────────────────

export type WaitStateOutcome =
  | { kind: "STUDENT_RESPONDED"; responseText: string; elapsedMs: number }
  | { kind: "CEILING_HIT"; reperturbation: string; elapsedMs: number };

export interface WaitStateOptions {
  claimType: ClaimType;
  /**
   * Optional: SOCRATES-generated reperturbation question.
   * If provided, used instead of the fallback bank.
   * Must be a question — never information.
   */
  generatedReperturbation?: string;
  /**
   * Callback invoked when the student produces any input.
   * Used to register the student-break listener (W2).
   * Returns a cleanup function.
   */
  onStudentInput: (handler: (text: string) => void) => () => void;
  /**
   * Optional hook for logging / analytics.
   * Receives outcome after WAIT_STATE resolves.
   */
  onResolve?: (outcome: WaitStateOutcome) => void;
}

// ─── Core WAIT_STATE Manager ─────────────────────────────────────────────────

export class WaitStateManager {
  private claimType: ClaimType;
  private floorMs: number;
  private ceilingMs: number;
  private generatedReperturbation?: string;
  private onStudentInput: WaitStateOptions["onStudentInput"];
  private onResolve?: WaitStateOptions["onResolve"];

  constructor(options: WaitStateOptions) {
    this.claimType = options.claimType;
    // W1: floor is claim-type dependent, not fixed
    this.floorMs = WAIT_STATE_FLOOR_MS[options.claimType];
    // W4: ceiling is always 8000ms — canon, do not parameterize
    this.ceilingMs = WAIT_STATE_CEILING_MS;
    this.generatedReperturbation = options.generatedReperturbation;
    this.onStudentInput = options.onStudentInput;
    this.onResolve = options.onResolve;
  }

  /**
   * begin()
   * Starts the WAIT_STATE. Returns a Promise that resolves when:
   *   - The student provides input after the floor has passed (W2), OR
   *   - The ceiling is hit with no student response (W3 → reperturbation)
   *
   * The Promise NEVER rejects. Silence is not an error.
   */
  begin(): Promise<WaitStateOutcome> {
    const startMs = Date.now();
    let floorPassed = false;
    let studentResponse: string | null = null;
    let resolveOutcome!: (outcome: WaitStateOutcome) => void;
    let cleanupStudentListener: () => void;

    const promise = new Promise<WaitStateOutcome>((resolve) => {
      resolveOutcome = resolve;
    });

    // ── W2: Student-initiated break ──────────────────────────────────────────
    // Student input before floor has elapsed is ignored (floor is mandatory —
    // the minimum reorganization time cannot be skipped).
    // Student input after floor resolves immediately.
    const studentHandler = (text: string) => {
      const elapsed = Date.now() - startMs;
      if (!floorPassed) {
        // Input arrived before the floor — store it, will resolve when floor passes
        studentResponse = text;
        return;
      }
      // Floor has passed — resolve immediately with student response
      cleanup();
      const outcome: WaitStateOutcome = {
        kind: "STUDENT_RESPONDED",
        responseText: text,
        elapsedMs: elapsed,
      };
      this.onResolve?.(outcome);
      resolveOutcome(outcome);
    };

    cleanupStudentListener = this.onStudentInput(studentHandler);

    // ── W1: Floor timer ───────────────────────────────────────────────────────
    const floorTimer = setTimeout(() => {
      floorPassed = true;
      if (studentResponse !== null) {
        // Student had already responded — resolve now that floor is satisfied
        cleanup();
        const outcome: WaitStateOutcome = {
          kind: "STUDENT_RESPONDED",
          responseText: studentResponse,
          elapsedMs: this.floorMs,
        };
        this.onResolve?.(outcome);
        resolveOutcome(outcome);
      }
      // Else: waiting for student or ceiling
    }, this.floorMs);

    // ── W4 + W3: Ceiling timer → re-perturbation ──────────────────────────────
    // If ceiling is hit with no student response, break silence with a question —
    // never with information. This is W3. Ceiling duration is W4.
    const ceilingTimer = setTimeout(() => {
      cleanup();
      const reperturbation = this.selectReperturbation();
      const outcome: WaitStateOutcome = {
        kind: "CEILING_HIT",
        reperturbation,
        elapsedMs: this.ceilingMs,
      };
      this.onResolve?.(outcome);
      resolveOutcome(outcome);
    }, this.ceilingMs);

    const cleanup = () => {
      clearTimeout(floorTimer);
      clearTimeout(ceilingTimer);
      cleanupStudentListener();
    };

    return promise;
  }

  // ── W3: Reperturbation selection ───────────────────────────────────────────
  // Prefer SOCRATES-generated question. Fall back to the pre-authored bank.
  // Both options are questions. Neither is information.
  private selectReperturbation(): string {
    if (this.generatedReperturbation) {
      return this.generatedReperturbation;
    }
    const bank = REPERTURBATION_FALLBACKS[this.claimType];
    return bank[Math.floor(Math.random() * bank.length)];
  }
}

// ─── Factory helper ───────────────────────────────────────────────────────────
// Convenience function for calling code in SOCRATES pipeline.

export function createWaitState(options: WaitStateOptions): WaitStateManager {
  return new WaitStateManager(options);
}
