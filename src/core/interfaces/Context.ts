import type { ID, Timestamp, Metadata } from '../types/common.js';

export interface ExecutionState {
  steps: string[];
  currentStep: number;
  tokensUsed: number;
  memory: Record<string, unknown>;
  logs: Array<{ timestamp: Timestamp; message: string; level: string }>;
}

export interface ExecutionConfig {
  maxTokens?: number;
  timeout?: number;
  [key: string]: unknown;
}

export interface ExecutionContext {
  id: ID;
  startTime: Timestamp;
  config?: ExecutionConfig;
  state: ExecutionState;
  metadata: Metadata;
}
