/**

 * waitStateConfig.ts

 * VIDZUR | ALETHEIA | WAIT_STATE configuration

 * Canon: W1-W4 (NOUS session 2026-03-12-1200)

 * Rule W4: 8-second ceiling = single conceptual reorganization cycle (Varela)

 */

  

// Five DELPHI claim types — defined in DELPHI architecture canon

export type ClaimType =

  | "SCIENTIFIC_FACTUAL"

  | "CULTURAL_LOCAL"

  | "CONTESTED"

  | "PSEUDOSCIENTIFIC"

  | "PHILOSOPHICAL";

  

/**

 * W1: WAIT_STATE minimum duration scales with DELPHI claim-type depth.

 * Not a fixed timeout. Derived from Varela's specious-present timescales:

 *   Perceptual-level coupling:  300ms – 3s

 *   Conceptual-level coupling:  3s – 10s+

 * Shallower claims reorganize faster. Deeper claims need longer traversal

 * of the toroidal surface before nimeṣa (contraction) can complete.

 */

export const WAIT_STATE_FLOOR_MS: Record<ClaimType, number> = {

  SCIENTIFIC_FACTUAL: 4000,   // Factual — student likely has prior schema. Short reorganization.

  CULTURAL_LOCAL:     5000,   // Requires cultural self-positioning. Medium floor.

  CONTESTED:          7000,   // Multiple valid frames in tension. Student must hold contradiction.

  PSEUDOSCIENTIFIC:   6000,   // Requires un-learning an existing coupling. Medium-high floor.

  PHILOSOPHICAL:      8000,   // Touches foundational models. Full conceptual reorganization.

};

  

/**

 * W4: Hard ceiling — 8,000ms.

 * This is not a UX preference. It equals one conceptual reorganization cycle

 * per Varela's "specious present" for conceptual-level coupling.

 * SOCRATES fires its next perturbation just as the new stable state is forming.

 * Do not raise this without a NOUS session.

 */

export const WAIT_STATE_CEILING_MS = 8000;

  

/**

 * W3: When system must break silence (ceiling exceeded, student disengaged),

 * the break is ALWAYS a re-perturbation — a gentler or rephrased question.

 * Never information. Never an answer. Never an explanation.

 * These are pre-authored fallback probes keyed to claim type.

 * In production, SOCRATES generates these dynamically — these are the

 * fallback floor for cases where generation is unavailable.

 */

export const REPERTURBATION_FALLBACKS: Record<ClaimType, string[]> = {

  SCIENTIFIC_FACTUAL: [

    "What in your experience made you think that was the case?",

    "What would change for you if the opposite were true?",

    "Can you say more about what you're holding?",

  ],

  CULTURAL_LOCAL: [

    "Where does that understanding come from in your world?",

    "Who taught you to see it that way?",

    "What would someone from a different place say?",

  ],

  CONTESTED: [

    "What would it take for you to hold both of these as partly right?",

    "Which part of this feels most certain to you?",

    "What are you most unwilling to let go of, and why?",

  ],

  PSEUDOSCIENTIFIC: [

    "What evidence would make you genuinely uncertain about this?",

    "What would you need to see to reconsider?",

    "What makes this feel true even when some evidence conflicts?",

  ],

  PHILOSOPHICAL: [

    "What does your gut say, setting aside what you've been taught?",

    "Can you stay with the not-knowing a little longer?",

    "What changes for you if there's no final answer here?",

  ],

};