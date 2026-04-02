import type { Metadata } from '../types/common.js';

/**
 * Result of agent tool execution
 * Note: Renamed from ToolResult to AgentToolResult to avoid conflict with LLM library's ToolResult
 */
export interface AgentToolResult {
  success: boolean;
  output?: unknown;
  error?: string;
  metadata?: Metadata;
}

/**
 * Tool interface for agent actions
 * Tools provide capabilities to agents (file ops, shell, HTTP, etc.)
 * 
 * Note: This is separate from the LLM library's ToolDefinition
 * which is for LLM function calling. This is for agent capabilities.
 */
export interface AgentTool {
  name: string;
  description: string;
  run(input: unknown): Promise<AgentToolResult>;
}
