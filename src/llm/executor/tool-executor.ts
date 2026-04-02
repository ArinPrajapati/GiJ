import { ToolRegistry, ToolCall } from "../types/tools";
import { ToolResultMessage, MessageType } from "../types/messages";
import { LLMResponse } from "../types/responses";
import { BaseLLMProvider, CompleteOptions } from "../providers/base";
import { LLMMaxIterationsError, LLMToolExecutionError } from "../errors";
import { LLMConfig } from "../config";

export interface ToolExecutorOptions {
  tools: ToolRegistry;
  maxIterations?: number;
  onToolStart?: (toolCall: ToolCall) => void;
  onToolEnd?: (toolCall: ToolCall, result: ToolResultMessage) => void;
  onToolError?: (toolCall: ToolCall, error: LLMToolExecutionError) => void;
}

export interface ExecuteWithToolsOptions {
  onComplete?: (response: LLMResponse) => void;
  onToolCall?: (toolCalls: ToolCall[]) => void;
  onToolResult?: (results: ToolResultMessage[]) => void;
}

const DEFAULT_MAX_ITERATIONS = 10;

export class ToolExecutor {
  private readonly registry: ToolRegistry;
  private readonly _maxIterations: number;
  private readonly onToolStart?: (toolCall: ToolCall) => void;
  private readonly onToolEnd?: (toolCall: ToolCall, result: ToolResultMessage) => void;
  private readonly onToolError?: (toolCall: ToolCall, error: LLMToolExecutionError) => void;

  constructor(options: ToolExecutorOptions) {
    this.registry = options.tools;
    this._maxIterations = options.maxIterations ?? DEFAULT_MAX_ITERATIONS;
    this.onToolStart = options.onToolStart;
    this.onToolEnd = options.onToolEnd;
    this.onToolError = options.onToolError;
  }

  get tools(): ToolRegistry {
    return this.registry;
  }

  get maxIterations(): number {
    return this._maxIterations;
  }

  async executeToolCall(toolCall: ToolCall): Promise<ToolResultMessage> {
    // Call onToolStart callback
    if (this.onToolStart) {
      this.onToolStart(toolCall);
    }

    try {
      // Get the tool from registry
      const tool = this.registry.get(toolCall.functionName);
      
      if (!tool) {
        const error = new LLMToolExecutionError(
          `Tool not found: ${toolCall.functionName}`
        );
        const result = new ToolResultMessage({
          toolCallId: toolCall.id,
          content: `Error: Tool not found: ${toolCall.functionName}`,
          isError: true,
        });
        
        if (this.onToolError) {
          this.onToolError(toolCall, error);
        }
        
        return result;
      }

      // Execute the tool
      const content = await tool.execute(toolCall.arguments);
      const result = new ToolResultMessage({
        toolCallId: toolCall.id,
        content,
        isError: false,
      });

      // Call onToolEnd callback
      if (this.onToolEnd) {
        this.onToolEnd(toolCall, result);
      }

      return result;
    } catch (err) {
      const error = err instanceof LLMToolExecutionError 
        ? err 
        : new LLMToolExecutionError(
            `Error executing tool ${toolCall.functionName}: ${(err as Error).message}`,
            err as Error
          );
      
      const result = new ToolResultMessage({
        toolCallId: toolCall.id,
        content: `Error executing tool ${toolCall.functionName}: ${(err as Error).message}`,
        isError: true,
      });

      if (this.onToolError) {
        this.onToolError(toolCall, error);
      }

      return result;
    }
  }

  async executeToolCalls(toolCalls: ToolCall[]): Promise<ToolResultMessage[]> {
    // Execute all tool calls in parallel
    return Promise.all(toolCalls.map((tc) => this.executeToolCall(tc)));
  }

  async executeWithTools<TConfig extends LLMConfig>(
    provider: BaseLLMProvider<TConfig>,
    messages: MessageType[],
    options?: ExecuteWithToolsOptions
  ): Promise<LLMResponse> {
    const messageStack = [...messages];
    let iterations = 0;

    while (iterations < this._maxIterations) {
      // Get tools from registry
      const tools = this.registry.toToolDefinitions();

      // Make completion request
      const completeOptions: CompleteOptions = {
        messages: messageStack,
        tools: tools.length > 0 ? tools : undefined,
      };

      const response = await provider.complete(completeOptions);
      iterations++;

      // Check if response has tool calls
      if (!response.hasToolCalls() || response.toolCalls.length === 0) {
        // No tool calls, return final response
        if (options?.onComplete) {
          options.onComplete(response);
        }
        return response;
      }

      // Call onToolCall callback
      if (options?.onToolCall) {
        options.onToolCall(response.toolCalls);
      }

      // Add assistant message to stack
      messageStack.push(response.toAssistantMessage());

      // Execute tool calls
      const results = await this.executeToolCalls(response.toolCalls);

      // Call onToolResult callback
      if (options?.onToolResult) {
        options.onToolResult(results);
      }

      // Add tool results to message stack
      messageStack.push(...results);
    }

    // Max iterations reached
    throw new LLMMaxIterationsError(this._maxIterations);
  }
}
