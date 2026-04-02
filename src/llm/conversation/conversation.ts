import { BaseLLMProvider } from "../providers/base";
import { LLMConfig } from "../config";
import { MessageStack, MessageType, MessageRole, TextMessage } from "../types/messages";
import { LLMResponse } from "../types/responses";
import { BaseStreamEvent } from "../streaming/events";
import { StreamHooks } from "../streaming/hooks";
import { ToolExecutor, ExecuteWithToolsOptions } from "../executor/tool-executor";
import { ToolRegistry, ToolCall } from "../types/tools";
import { ToolResultMessage } from "../types/messages";
import { LLMToolExecutionError } from "../errors";

export interface ConversationOptions {
  systemPrompt?: string;
  tools?: ToolRegistry;
  maxIterations?: number;
  maxMessages?: number;
  onToolStart?: (toolCall: ToolCall) => void;
  onToolEnd?: (toolCall: ToolCall, result: ToolResultMessage) => void;
  onToolError?: (toolCall: ToolCall, error: LLMToolExecutionError) => void;
}

export class Conversation<TConfig extends LLMConfig = LLMConfig> {
  private readonly provider: BaseLLMProvider<TConfig>;
  private readonly _messages: MessageStack;
  private readonly maxMessages?: number;
  private readonly toolExecutor?: ToolExecutor;

  constructor(provider: BaseLLMProvider<TConfig>, options?: ConversationOptions) {
    this.provider = provider;
    this._messages = new MessageStack();
    this.maxMessages = options?.maxMessages;

    // Add system prompt if provided
    if (options?.systemPrompt) {
      this._messages.add(new TextMessage(MessageRole.SYSTEM, options.systemPrompt));
    }

    // Create tool executor if tools are provided
    if (options?.tools) {
      this.toolExecutor = new ToolExecutor({
        tools: options.tools,
        maxIterations: options.maxIterations,
        onToolStart: options.onToolStart,
        onToolEnd: options.onToolEnd,
        onToolError: options.onToolError,
      });
    }
  }

  get messages(): MessageStack {
    return this._messages;
  }

  async send(content: string): Promise<LLMResponse> {
    // Add user message
    const userMessage = new TextMessage(MessageRole.USER, content);
    this._messages.add(userMessage);

    // Call provider
    const response = await this.provider.complete({
      messages: this._messages.toArray(),
    });

    // Add assistant response
    this._messages.add(response.toAssistantMessage());

    // Truncate if needed
    this._truncateIfNeeded();

    return response;
  }

  async sendWithTools(
    content: string,
    options?: ExecuteWithToolsOptions
  ): Promise<LLMResponse> {
    if (!this.toolExecutor) {
      throw new Error("Tools not configured for this conversation");
    }

    // Add user message
    const userMessage = new TextMessage(MessageRole.USER, content);
    this._messages.add(userMessage);

    // Implement tool execution loop to keep MessageStack in sync
    let iterations = 0;
    const maxIterations = this.toolExecutor.maxIterations;
    
    while (iterations < maxIterations) {
      const tools = this.toolExecutor.tools.toToolDefinitions();
      
      const currentResponse = await this.provider.complete({
        messages: this._messages.toArray(),
        tools: tools.length > 0 ? tools : undefined,
      });
      
      iterations++;
      
      // Call onComplete callback if provided
      if (options?.onComplete) {
        options.onComplete(currentResponse);
      }
      
      if (!currentResponse.hasToolCalls() || currentResponse.toolCalls.length === 0) {
        // No tool calls, add final assistant message and return
        this._messages.add(currentResponse.toAssistantMessage());
        this._truncateIfNeeded();
        return currentResponse;
      }
      
      // Call onToolCall callback if provided
      if (options?.onToolCall) {
        options.onToolCall(currentResponse.toolCalls);
      }
      
      // Add assistant message with tool calls
      this._messages.add(currentResponse.toAssistantMessage());
      
      // Execute tool calls
      const toolResults = await this.toolExecutor.executeToolCalls(currentResponse.toolCalls);
      
      // Call onToolResult callback if provided
      if (options?.onToolResult) {
        options.onToolResult(toolResults);
      }
      
      // Add tool results
      this._messages.addMany(toolResults);
    }
    
    throw new Error(`Maximum iterations (${maxIterations}) exceeded`);
  }

  async *stream(content: string, hooks?: StreamHooks): AsyncIterable<BaseStreamEvent> {
    // Add user message
    const userMessage = new TextMessage(MessageRole.USER, content);
    this._messages.add(userMessage);

    // Stream from provider
    const streamOptions = {
      messages: this._messages.toArray(),
      hooks,
    };

    yield* this.provider.stream(streamOptions);
    
    // Note: The caller is responsible for tracking assistant response from stream events
    // and calling addMessage if needed, or we could do it here if we collect the full response
    // For now, we'll just add the user message
  }

  addMessage(message: MessageType): void {
    this._messages.add(message);
    this._truncateIfNeeded();
  }

  clearHistory(keepSystemPrompt = true): void {
    if (!keepSystemPrompt) {
      this._messages.clear();
      return;
    }

    // Find and preserve system message
    const allMessages = this._messages.toArray();
    const systemMsg = allMessages.find(m => m.role === MessageRole.SYSTEM);
    
    this._messages.clear();
    
    if (systemMsg) {
      this._messages.add(systemMsg);
    }
  }

  private _truncateIfNeeded(): void {
    if (!this.maxMessages || this._messages.length <= this.maxMessages) {
      return;
    }

    // Check if there's a system message
    const hasSystemMessage = this._messages.toArray().some(
      m => m.role === MessageRole.SYSTEM
    );

    if (hasSystemMessage) {
      // If we have a system message, we need to keep (maxMessages - 1) non-system messages
      // plus the system message, for a total of maxMessages
      this._messages.truncate(this.maxMessages - 1, { keepSystemMessage: true });
    } else {
      // No system message, just keep maxMessages
      this._messages.truncate(this.maxMessages, { keepSystemMessage: false });
    }
  }
}
