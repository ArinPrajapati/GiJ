/**
 * LLM Provider interface for GiJ Agent Platform
 * 
 * This module re-exports the existing LLM factory library
 * with streaming support, tool calling, and multi-provider capabilities.
 * 
 * Key features:
 * - Streaming support via AsyncIterable
 * - Tool calling (function calling)
 * - Multi-modal (text, images, files)
 * - Runtime provider switching via LLMFactory
 * - OpenAI, Anthropic, Gemini support
 */

// Re-export the complete LLM library
export {
  // Core factory
  LLMFactory,
  
  // Provider base and implementations
  BaseLLMProvider,
  OpenAIProvider,
  
  // Configuration
  LLMConfig,
  OpenAIConfig,
  ProxyConfig,
  
  // Messages
  MessageRole,
  MessageType,
  BaseMessage,
  TextMessage,
  ImageMessage,
  FileMessage,
  AssistantMessage,
  ToolResultMessage,
  MessageStack,
  
  // Responses
  LLMResponse,
  Usage,
  
  // Tools
  ToolType,
  ToolDefinition,
  ToolCall,
  ToolResult,
  ToolRegistry,
  ToolHandler,
  FunctionDefinition,
  
  // Streaming
  StreamEventType,
  StreamHooks,
  BaseStreamEvent,
  ResponseCreatedEvent,
  ResponseTextDeltaEvent,
  ResponseCompletedEvent,
  ToolCallStartedEvent,
  ToolCallDeltaEvent,
  ToolCallCompletedEvent,
  ErrorEvent,
  
  // Options
  CompleteOptions,
  StreamOptions,
  
  // Executor
  ToolExecutor,
  ToolExecutorOptions,
  ExecuteWithToolsOptions,
  
  // Conversation
  Conversation,
  ConversationOptions,
  
  // Errors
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
  
  // Files
  FileInfo,
  UploadedFile,
} from '../../llm/index.js';
