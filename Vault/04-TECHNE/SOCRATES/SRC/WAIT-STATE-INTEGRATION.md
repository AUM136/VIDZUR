/**

 * socratesWaitStateIntegration.ts

 * VIDZUR | ALETHEIA | SOCRATES — WAIT_STATE integration example

 * Canon: W1-W4 (NOUS session 2026-03-12-1200)

 *

 * PURPOSE:

 * Shows how SOCRATES calls WaitStateManager after posing a question.

 * This is NOT a standalone file — it is an integration pattern for

 * the SOCRATES pipeline. Adapt to your existing session loop.

 *

 * PLAIN ENGLISH WALKTHROUGH:

 * 1. DELPHI classifies the student's claim → gives us the ClaimType

 * 2. SOCRATES generates a question (ProbeDirective → question text)

 * 3. SOCRATES sends the question to the student interface

 * 4. SOCRATES calls WaitStateManager.begin() — silence starts

 * 5a. If student responds after the floor: normal Socratic cycle continues

 * 5b. If 8 seconds pass with no response: SOCRATES fires a gentler question

 *     (re-perturbation) — never an answer, never information

 */

  

import { createWaitState } from "./waitState";

import { ClaimType } from "./waitStateConfig";

  

// ─── Stub types matching your existing SOCRATES pipeline ────────────────────

// Replace these with your actual types from the ALETHEIA codebase.

  

interface DelphiProbeDirective {

  claimType: ClaimType;

  generatedQuestion: string;          // The question SOCRATES will ask

  generatedReperturbation?: string;   // Fallback question if ceiling is hit

}

  

interface StudentSession {

  sessionId: string;

  sendToStudent: (text: string) => void;

  onStudentMessage: (handler: (text: string) => void) => () => void;

  logEvent: (event: string, data: Record<string, unknown>) => void;

}

  

// ─── SOCRATES question-and-wait cycle ────────────────────────────────────────

  

export async function socratesQuestionCycle(

  directive: DelphiProbeDirective,

  session: StudentSession,

): Promise<string | null> {

  

  // Step 1: Send question to student interface

  session.sendToStudent(directive.generatedQuestion);

  

  // Step 2: Log the question event

  session.logEvent("SOCRATES_QUESTION_SENT", {

    claimType: directive.claimType,

    question: directive.generatedQuestion,

    timestamp: Date.now(),

  });

  

  // Step 3: Begin WAIT_STATE — silence starts now

  // W1: floor is set by claimType inside WaitStateManager

  // W4: ceiling is always 8000ms inside WaitStateManager

  const waitState = createWaitState({

    claimType: directive.claimType,

    generatedReperturbation: directive.generatedReperturbation,

  

    // W2: student-initiated break — registered here

    onStudentInput: (handler) => session.onStudentMessage(handler),

  

    // Logging hook — fires when WAIT_STATE resolves

    onResolve: (outcome) => {

      session.logEvent("WAIT_STATE_RESOLVED", {

        kind: outcome.kind,

        elapsedMs: outcome.elapsedMs,

        claimType: directive.claimType,

        timestamp: Date.now(),

      });

    },

  });

  

  const outcome = await waitState.begin();

  

  // Step 4a: Student responded — return their text to the SOCRATES pipeline

  if (outcome.kind === "STUDENT_RESPONDED") {

    return outcome.responseText;

  }

  

  // Step 4b: Ceiling hit — W3: fire re-perturbation, not information

  // The reperturbation is a question. Not an answer. Not an explanation.

  if (outcome.kind === "CEILING_HIT") {

    session.sendToStudent(outcome.reperturbation);

    session.logEvent("WAIT_STATE_REPERTURBATION_FIRED", {

      reperturbation: outcome.reperturbation,

      claimType: directive.claimType,

      timestamp: Date.now(),

    });

    // Return null — SOCRATES pipeline waits for the next student cycle

    // Do not attempt to answer or fill the silence with content

    return null;

  }

  

  return null;

}

  

// ─── Usage example (remove before production) ────────────────────────────────

/*

const directive: DelphiProbeDirective = {

  claimType: "PHILOSOPHICAL",          // W1: will use 8000ms floor

  generatedQuestion: "What does it mean to truly know something?",

  generatedReperturbation: "What would change if you decided you couldn't know?",

};

  

const studentResponse = await socratesQuestionCycle(directive, session);

// studentResponse is either the student's text or null (ceiling hit, re-perturbation sent)

*/