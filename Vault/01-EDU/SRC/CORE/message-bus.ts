/**
 * VIDZUR-EDU — MESSAGE BUS
 * Typed inter-agent communication. No string parsing between agents.
 */

import { AgentMessage, AgentID, MessageType, SessionID } from './types';
import { randomUUID } from 'crypto';

type MessageHandler = (msg: AgentMessage) => void | Promise<void>;

export class MessageBus {
  private handlers: Map<AgentID | 'ALL', MessageHandler[]> = new Map();
  private message_log: AgentMessage[] = [];

  /**
   * Subscribe an agent to messages targeted at it (or 'ALL').
   */
  subscribe(target: AgentID | 'ALL', handler: MessageHandler): void {
    if (!this.handlers.has(target)) {
      this.handlers.set(target, []);
    }
    this.handlers.get(target)!.push(handler);
  }

  /**
   * Dispatch a message. Delivers to target + ALL subscribers.
   * Stamps timestamp and turn_id if not present.
   */
  async dispatch(msg: AgentMessage): Promise<void> {
    const stamped: AgentMessage = {
      ...msg,
      timestamp: msg.timestamp ?? new Date().toISOString(),
      turn_id:   msg.turn_id   ?? randomUUID(),
    };

    this.message_log.push(stamped);

    const targets = [stamped.target, 'ALL'] as const;
    for (const t of targets) {
      const handlers = this.handlers.get(t) ?? [];
      await Promise.all(handlers.map(h => h(stamped)));
    }
  }

  /**
   * Retrieve all messages for a session (for context reconstruction).
   */
  getSessionLog(session_id: SessionID): AgentMessage[] {
    return this.message_log.filter(m => m.session_id === session_id);
  }

  /**
   * Filter log by type (useful for DELPHI pulling validation results).
   */
  getByType(session_id: SessionID, type: MessageType): AgentMessage[] {
    return this.getSessionLog(session_id).filter(m => m.type === type);
  }
}

// Singleton bus — one per server process.
export const bus = new MessageBus();
