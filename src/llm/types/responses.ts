import { ToolCall } from "./tools";
import { AssistantMessage } from "./messages";

export interface Usage {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

export interface LLMResponseOptions {
  id: string;
  content: string;
  model: string;
  usage: Usage;
  finishReason: string;
  toolCalls?: ToolCall[];
  metadata?: Record<string, unknown>;
}

export class LLMResponse {
  public readonly id: string;
  public readonly content: string;
  public readonly model: string;
  public readonly usage: Usage;
  public readonly finishReason: string;
  public readonly toolCalls: ToolCall[];
  public readonly metadata: Record<string, unknown>;

  constructor(options: LLMResponseOptions) {
    this.id = options.id;
    this.content = options.content;
    this.model = options.model;
    this.usage = options.usage;
    this.finishReason = options.finishReason;
    this.toolCalls = options.toolCalls ?? [];
    this.metadata = options.metadata ?? {};
  }

  hasToolCalls(): boolean {
    return this.toolCalls.length > 0;
  }

  toAssistantMessage(): AssistantMessage {
    return new AssistantMessage({
      content: this.content,
      toolCalls: this.toolCalls,
    });
  }
}
