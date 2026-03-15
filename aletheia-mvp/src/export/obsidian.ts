import * as fs from 'fs';
import * as path from 'path';
import { SessionBehavior } from '../types';

export async function exportToObsidian(
  hermesOutput: string,
  session: SessionBehavior,
  vaultPath: string
): Promise<{ success: boolean; filesWritten: string[]; error?: string }> {
  const filesWritten: string[] = [];
  const inboxPath = path.join(vaultPath, '00-INBOX');
  const date = new Date().toISOString().split('T')[0];
  const conceptSlug = session.currentConcept.toLowerCase().replace(/\s+/g, '-');

  try {
    if (!fs.existsSync(inboxPath)) fs.mkdirSync(inboxPath, { recursive: true });

    // Parse OBSIDIAN-EXPORT block
    const exportMatch = hermesOutput.match(/\[OBSIDIAN-EXPORT\]([\s\S]*?)\[\/OBSIDIAN-EXPORT\]/);

    if (exportMatch) {
      const exportContent = exportMatch[1];

      // Session note
      const sessionNoteMatch = exportContent.match(/---SESSION-NOTE---([\s\S]*?)(?=---QUESTION-LOG---|$)/);
      if (sessionNoteMatch) {
        const sessionFile = path.join(inboxPath, `${date}_${conceptSlug}_session.md`);
        fs.writeFileSync(sessionFile, sessionNoteMatch[1].trim());
        filesWritten.push(sessionFile);
      }

      // Question log
      const questionMatch = exportContent.match(/---QUESTION-LOG---([\s\S]*?)$/);
      if (questionMatch) {
        const questionFile = path.join(inboxPath, `${date}_${conceptSlug}_questions.md`);
        const content = `# Question Log: ${session.currentConcept}\nDate: ${date}\n\n${questionMatch[1].trim()}`;
        fs.writeFileSync(questionFile, content);
        filesWritten.push(questionFile);
      }
    } else {
      // Fallback: generate minimal note from session data
      const fallbackFile = path.join(inboxPath, `${date}_${conceptSlug}_session.md`);
      const content = generateFallbackNote(session, date);
      fs.writeFileSync(fallbackFile, content);
      filesWritten.push(fallbackFile);
    }

    // Always write session log JSON
    const logPath = process.env.LOG_PATH || path.join(process.cwd(), 'logs');
    if (!fs.existsSync(logPath)) fs.mkdirSync(logPath, { recursive: true });
    const logFile = path.join(logPath, `${session.sessionId}.json`);
    const logData = {
      sessionId: session.sessionId,
      concept: session.currentConcept,
      date,
      turnCount: session.turnCount,
      bloomCeiling: session.bloomCeiling,
      voidPassageDetected: session.voidPassageState.reorganizationDetected,
      bloomProgressionVelocity: session.turns
        .filter(t => t.role === 'student' && t.bloomLevel !== null)
        .map(t => ({ turn: t.turnNumber, bloom: t.bloomLevel, latencyMs: t.latencyMs })),
      turns: session.turns,
    };
    fs.writeFileSync(logFile, JSON.stringify(logData, null, 2));
    filesWritten.push(logFile);

    return { success: true, filesWritten };
  } catch (err: any) {
    return { success: false, filesWritten, error: err.message };
  }
}

function generateFallbackNote(session: SessionBehavior, date: string): string {
  return `---
date: ${date}
concept: "[[${session.currentConcept}]]"
session_id: ${session.sessionId}
bloom_ceiling: ${session.bloomCeiling}
tags: [aletheia, session]
---

## Session: ${session.currentConcept}

Turns completed: ${session.turnCount}
Void passage detected: ${session.voidPassageState.reorganizationDetected}
`;
}