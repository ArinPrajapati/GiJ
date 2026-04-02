import {
  MessageType,
  TextMessage,
  ImageMessage,
  FileMessage,
  AssistantMessage,
  ToolResultMessage,
} from "../../types/messages";
import { ToolDefinition } from "../../types/tools";

export interface OpenAIMessage {
  role: string;
  content: string | OpenAIContentPart[];
  tool_calls?: OpenAIToolCall[];
  tool_call_id?: string;
}

export interface OpenAIContentPart {
  type: "text" | "image_url" | "file";
  text?: string;
  image_url?: { url: string; detail?: string };
  file?: { file_id: string; filename?: string };
}

export interface OpenAIToolCall {
  id: string;
  type: "function";
  function: {
    name: string;
    arguments: string;
  };
}

export interface OpenAIToolDefinition {
  type: "function";
  function: {
    name: string;
    description: string;
    parameters?: Record<string, unknown>;
    strict?: boolean;
  };
}

export function convertMessageToOpenAI(message: MessageType): OpenAIMessage {
  if (message instanceof TextMessage) {
    return {
      role: message.role,
      content: message.content,
    };
  }

  if (message instanceof ImageMessage) {
    const parts: OpenAIContentPart[] = [];
    let imageUrl = message.imageUrl;
    if (message.imageBase64 && message.mediaType) {
      imageUrl = `data:${message.mediaType};base64,${message.imageBase64}`;
    }
    if (imageUrl) {
      const imagePart: OpenAIContentPart = {
        type: "image_url",
        image_url: { url: imageUrl },
      };
      if (message.detail) {
        imagePart.image_url!.detail = message.detail;
      }
      parts.push(imagePart);
    }
    return {
      role: message.role,
      content: parts,
    };
  }

  if (message instanceof FileMessage) {
    const parts: OpenAIContentPart[] = [];
    if (message.fileId) {
      parts.push({
        type: "file",
        file: { file_id: message.fileId, filename: message.filename },
      });
    }
    return {
      role: message.role,
      content: parts,
    };
  }

  if (message instanceof AssistantMessage) {
    const result: OpenAIMessage = {
      role: "assistant",
      content: message.content,
    };
    if (message.toolCalls.length > 0) {
      result.tool_calls = message.toolCalls.map((tc) => ({
        id: tc.id,
        type: "function" as const,
        function: {
          name: tc.functionName,
          arguments: JSON.stringify(tc.arguments),
        },
      }));
    }
    return result;
  }

  if (message instanceof ToolResultMessage) {
    return {
      role: "tool",
      content: message.content,
      tool_call_id: message.toolCallId,
    };
  }

  throw new Error(`Unknown message type: ${(message as { constructor: { name: string } }).constructor.name}`);
}

export function convertMessagesToOpenAI(messages: MessageType[]): OpenAIMessage[] {
  return messages.map(convertMessageToOpenAI);
}

export function convertToolsToOpenAI(tools: ToolDefinition[]): OpenAIToolDefinition[] {
  return tools
    .filter((tool) => tool.function)
    .map((tool) => ({
      type: "function" as const,
      function: {
        name: tool.function!.name,
        description: tool.function!.description,
        ...(tool.function!.parameters && { parameters: tool.function!.parameters }),
        ...(tool.function!.strict !== undefined && { strict: tool.function!.strict }),
      },
    }));
}
