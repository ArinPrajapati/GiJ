import type { ExecutionContext } from './Context.js';
import type { Metadata } from '../types/common.js';

export interface AgentResult {
  success: boolean;
  output?: string;
  tokensUsed?: number;
  error?: string;
  metadata?: Metadata;
}

export interface Agent {
  name: string;
  description: string;
  plan(task: string, context?: ExecutionContext): Promise<string[]>;
  execute(step: string, context: ExecutionContext): Promise<AgentResult>;
}
