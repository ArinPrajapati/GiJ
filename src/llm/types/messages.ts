import { ToolCall } from "./tools";

export enum MessageRole {
  SYSTEM = "system",
  USER = "user",
  ASSISTANT = "assistant",
  TOOL = "tool",
}

export interface BaseMessageJSON {
  role: string;
  type: string;
}

export abstract class BaseMessage {
  constructor(public readonly role: MessageRole) {}
  
  abstract get type(): string;
  abstract toJSON(): BaseMessageJSON & Record<string, unknown>;
  abstract clone(): BaseMessage;
}

export interface TextMessageJSON extends BaseMessageJSON {
  content: string;
  [key: string]: unknown;
}

export class TextMessage extends BaseMessage {
  constructor(
    role: MessageRole,
    public readonly content: string
  ) {
    super(role);
  }

  get type(): string {
    return "text";
  }

  toJSON(): TextMessageJSON {
    return {
      role: this.role,
      type: this.type,
      content: this.content,
    };
  }

  clone(): TextMessage {
    return new TextMessage(this.role, this.content);
  }
}

export interface ImageMessageOptions {
  url?: string;
  base64?: string;
  mediaType?: string;
  detail?: "low" | "high" | "auto";
}

export interface ImageMessageJSON extends BaseMessageJSON {
  imageUrl?: string;
  imageBase64?: string;
  mediaType?: string;
  detail?: string;
  [key: string]: unknown;
}

export class ImageMessage extends BaseMessage {
  public readonly imageUrl?: string;
  public readonly imageBase64?: string;
  public readonly mediaType?: string;
  public readonly detail?: string;

  constructor(role: MessageRole, options: ImageMessageOptions) {
    super(role);
    this.imageUrl = options.url;
    this.imageBase64 = options.base64;
    this.mediaType = options.mediaType;
    this.detail = options.detail;
  }

  get type(): string {
    return "image";
  }

  toJSON(): ImageMessageJSON {
    return {
      role: this.role,
      type: this.type,
      imageUrl: this.imageUrl,
      imageBase64: this.imageBase64,
      mediaType: this.mediaType,
      detail: this.detail,
    };
  }

  clone(): ImageMessage {
    return new ImageMessage(this.role, {
      url: this.imageUrl,
      base64: this.imageBase64,
      mediaType: this.mediaType,
      detail: this.detail as "low" | "high" | "auto" | undefined,
    });
  }
}

export interface FileMessageOptions {
  fileId?: string;
  path?: string;
  url?: string;
  filename?: string;
}

export interface FileMessageJSON extends BaseMessageJSON {
  fileId?: string;
  filePath?: string;
  fileUrl?: string;
  filename?: string;
  [key: string]: unknown;
}

export class FileMessage extends BaseMessage {
  public readonly fileId?: string;
  public readonly filePath?: string;
  public readonly fileUrl?: string;
  public readonly filename?: string;

  constructor(role: MessageRole, options: FileMessageOptions) {
    super(role);
    this.fileId = options.fileId;
    this.filePath = options.path;
    this.fileUrl = options.url;
    this.filename = options.filename;
  }

  get type(): string {
    return "file";
  }

  toJSON(): FileMessageJSON {
    return {
      role: this.role,
      type: this.type,
      fileId: this.fileId,
      filePath: this.filePath,
      fileUrl: this.fileUrl,
      filename: this.filename,
    };
  }

  clone(): FileMessage {
    return new FileMessage(this.role, {
      fileId: this.fileId,
      path: this.filePath,
      url: this.fileUrl,
      filename: this.filename,
    });
  }
}

export interface AssistantMessageOptions {
  content?: string;
  toolCalls?: ToolCall[];
}

export interface AssistantMessageJSON extends BaseMessageJSON {
  content?: string;
  toolCalls?: Array<{
    id: string;
    type: string;
    function: { name: string; arguments: string };
  }>;
  [key: string]: unknown;
}

export class AssistantMessage extends BaseMessage {
  public readonly content: string;
  public readonly toolCalls: ToolCall[];

  constructor(options: AssistantMessageOptions) {
    super(MessageRole.ASSISTANT);
    this.content = options.content ?? "";
    this.toolCalls = options.toolCalls ?? [];
  }

  get type(): string {
    return "assistant";
  }

  hasToolCalls(): boolean {
    return this.toolCalls.length > 0;
  }

  toJSON(): AssistantMessageJSON {
    const json: AssistantMessageJSON = {
      role: this.role,
      type: this.type,
    };
    
    if (this.content) {
      json.content = this.content;
    }
    
    if (this.toolCalls.length > 0) {
      json.toolCalls = this.toolCalls.map((tc) => ({
        id: tc.id,
        type: tc.type,
        function: {
          name: tc.functionName,
          arguments: JSON.stringify(tc.arguments),
        },
      }));
    }
    
    return json;
  }

  clone(): AssistantMessage {
    return new AssistantMessage({
      content: this.content,
      toolCalls: this.toolCalls.map((tc) => new ToolCall({
        id: tc.id,
        type: tc.type,
        functionName: tc.functionName,
        arguments: { ...tc.arguments },
      })),
    });
  }
}

export interface ToolResultMessageOptions {
  toolCallId: string;
  content: string;
  isError?: boolean;
}

export interface ToolResultMessageJSON extends BaseMessageJSON {
  toolCallId: string;
  content: string;
  isError?: boolean;
  [key: string]: unknown;
}

export class ToolResultMessage extends BaseMessage {
  public readonly toolCallId: string;
  public readonly content: string;
  public readonly isError: boolean;

  constructor(options: ToolResultMessageOptions) {
    super(MessageRole.TOOL);
    this.toolCallId = options.toolCallId;
    this.content = options.content;
    this.isError = options.isError ?? false;
  }

  get type(): string {
    return "tool_result";
  }

  toJSON(): ToolResultMessageJSON {
    const json: ToolResultMessageJSON = {
      role: this.role,
      type: this.type,
      toolCallId: this.toolCallId,
      content: this.content,
    };
    
    if (this.isError) {
      json.isError = true;
    }
    
    return json;
  }

  clone(): ToolResultMessage {
    return new ToolResultMessage({
      toolCallId: this.toolCallId,
      content: this.content,
      isError: this.isError,
    });
  }
}

export type MessageType = 
  | TextMessage 
  | ImageMessage 
  | FileMessage 
  | AssistantMessage
  | ToolResultMessage;

export interface TruncateOptions {
  keepSystemMessage?: boolean;
}

export class MessageStack {
  private messages: MessageType[] = [];

  add(message: MessageType): void {
    this.messages.push(message);
  }

  addMany(messages: MessageType[]): void {
    this.messages.push(...messages);
  }

  get length(): number {
    return this.messages.length;
  }

  toArray(): MessageType[] {
    return [...this.messages];
  }

  toJSON(): BaseMessageJSON[] {
    return this.messages.map((m) => m.toJSON());
  }

  truncate(keepLast: number, options?: TruncateOptions): void {
    if (keepLast >= this.messages.length) return;

    if (options?.keepSystemMessage) {
      const systemMsg = this.messages.find(
        (m) => m.role === MessageRole.SYSTEM
      );
      const nonSystemMessages = this.messages.filter(
        (m) => m.role !== MessageRole.SYSTEM
      );
      const keptNonSystem = nonSystemMessages.slice(-keepLast);
      this.messages = systemMsg 
        ? [systemMsg, ...keptNonSystem] 
        : keptNonSystem;
    } else {
      this.messages = this.messages.slice(-keepLast);
    }
  }

  clear(): void {
    this.messages = [];
  }

  getLast(n: number): MessageType[] {
    return this.messages.slice(-n);
  }

  getLastAssistant(): AssistantMessage | undefined {
    for (let i = this.messages.length - 1; i >= 0; i--) {
      if (this.messages[i] instanceof AssistantMessage) {
        return this.messages[i] as AssistantMessage;
      }
    }
    return undefined;
  }

  clone(): MessageStack {
    const newStack = new MessageStack();
    newStack.messages = this.messages.map((m) => m.clone() as MessageType);
    return newStack;
  }
}
