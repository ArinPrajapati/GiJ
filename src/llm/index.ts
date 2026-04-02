export { LLMConfig, OpenAIConfig, ProxyConfig } from "./config";

export { LLMFactory } from "./factory";

export {
  MessageRole,
  BaseMessage,
  TextMessage,
  ImageMessage,
  FileMessage,
  AssistantMessage,
  ToolResultMessage,
  MessageStack,
  type MessageType,
} from "./types/messages";

export {
  ToolType,
  FunctionDefinition,
  ToolDefinition,
  ToolCall,
  ToolResult,
  ToolRegistry,
  type ToolHandler,
} from "./types/tools";

export { LLMResponse, type Usage } from "./types/responses";

export { FileInfo, UploadedFile } from "./types/files";

export {
  StreamEventType,
  StreamHooks,
  ResponseCreatedEvent,
  ResponseTextDeltaEvent,
  ResponseCompletedEvent,
  ToolCallStartedEvent,
  ToolCallDeltaEvent,
  ToolCallCompletedEvent,
  ErrorEvent,
  type BaseStreamEvent,
} from "./streaming";

export { BaseLLMProvider } from "./providers/base";
export { OpenAIProvider } from "./providers/openai";
export type { CompleteOptions, StreamOptions } from "./providers/base";

export { ToolExecutor } from "./executor";
export type { ToolExecutorOptions, ExecuteWithToolsOptions } from "./executor";

export { Conversation } from "./conversation";
export type { ConversationOptions } from "./conversation";

export {
  LLMError,
  LLMConfigurationError,
  LLMProviderNotFoundError,
  LLMConnectionError,
  LLMResponseError,
  LLMFileError,
  LLMToolError,
  LLMStreamingError,
  LLMToolExecutionError,
  LLMMaxIterationsError,
} from "./errors";

import { LLMFactory } from "./factory";
import { OpenAIProvider } from "./providers/openai";

LLMFactory.register("openai", OpenAIProvider);
