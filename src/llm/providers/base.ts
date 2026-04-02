import { LLMConfig } from "../config";
import { MessageType } from "../types/messages";
import { ToolDefinition } from "../types/tools";
import { LLMResponse } from "../types/responses";
import { FileInfo, UploadedFile } from "../types/files";
import { BaseStreamEvent } from "../streaming/events";
import { StreamHooks } from "../streaming/hooks";

export interface CompleteOptions {
  messages: MessageType[];
  tools?: ToolDefinition[];
  temperature?: number;
  maxTokens?: number;
  [key: string]: unknown;
}

export interface StreamOptions extends CompleteOptions {
  hooks?: StreamHooks;
}

export abstract class BaseLLMProvider<TConfig extends LLMConfig> {
  protected readonly config: TConfig;

  constructor(config: TConfig) {
    this.config = config;
    this.validateConfig();
  }

  get model(): string {
    return this.config.model;
  }

  protected validateConfig(): void {
    if (!this.config.apiKey) {
      throw new Error("API key is required");
    }
  }

  abstract complete(options: CompleteOptions): Promise<LLMResponse>;

  abstract stream(options: StreamOptions): AsyncIterable<BaseStreamEvent>;

  async uploadFile(_file: File | Buffer, _filename: string): Promise<UploadedFile> {
    throw new Error("File operations not supported by this provider");
  }

  async listFiles(): Promise<FileInfo[]> {
    throw new Error("File operations not supported by this provider");
  }

  async deleteFile(_fileId: string): Promise<void> {
    throw new Error("File operations not supported by this provider");
  }

  async retrieveFile(_fileId: string): Promise<FileInfo> {
    throw new Error("File operations not supported by this provider");
  }

  async getFileContent(_fileId: string): Promise<Buffer> {
    throw new Error("File operations not supported by this provider");
  }

  toString(): string {
    return `${this.constructor.name}(${this.config.model})`;
  }
}
