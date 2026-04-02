export interface LLMConfigOptions {
  apiKey: string;
  model: string;
  temperature?: number;
  maxTokens?: number;
  timeout?: number;
}

export const DEFAULT_TEMPERATURE = 0.7;
export const DEFAULT_MAX_TOKENS = 4096;
export const DEFAULT_TIMEOUT = 60000;

export abstract class LLMConfig implements LLMConfigOptions {
  apiKey: string;
  model: string;
  temperature: number;
  maxTokens: number;
  timeout: number;

  constructor(options: LLMConfigOptions) {
    this.apiKey = options.apiKey;
    this.model = options.model;
    this.temperature = options.temperature ?? DEFAULT_TEMPERATURE;
    this.maxTokens = options.maxTokens ?? DEFAULT_MAX_TOKENS;
    this.timeout = options.timeout ?? DEFAULT_TIMEOUT;
  }

  abstract getClientOptions(): Record<string, unknown>;
  abstract get provider(): string;
}

export interface OpenAIConfigOptions extends LLMConfigOptions {
  baseUrl?: string;
  organization?: string;
}

export class OpenAIConfig extends LLMConfig {
  private _baseUrl?: string;
  private _organization?: string;

  constructor(options: OpenAIConfigOptions) {
    super(options);
    this._baseUrl = options.baseUrl;
    this._organization = options.organization;
  }

  get baseUrl(): string | undefined {
    return this._baseUrl;
  }

  get organization(): string | undefined {
    return this._organization;
  }

  get provider(): string {
    return "openai";
  }

  getClientOptions(): Record<string, unknown> {
    const options: Record<string, unknown> = {
      apiKey: this.apiKey,
    };

    if (this._baseUrl) {
      options.baseURL = this._baseUrl;
    }

    if (this._organization) {
      options.organization = this._organization;
    }

    return options;
  }
}

export interface ProxyConfigOptions {
  providerName: string;
  baseUrl: string;
  apiKey: string;
  defaultModel: string;
  supportsTools?: boolean;
  supportsStreaming?: boolean;
  supportsVision?: boolean;
  supportsFiles?: boolean;
}

export const DEFAULT_SUPPORTS_TOOLS = true;
export const DEFAULT_SUPPORTS_STREAMING = true;
export const DEFAULT_SUPPORTS_VISION = false;
export const DEFAULT_SUPPORTS_FILES = false;

export class ProxyConfig {
  private _providerName: string;
  private _baseUrl: string;
  private _apiKey: string;
  private _defaultModel: string;
  private _supportsTools: boolean;
  private _supportsStreaming: boolean;
  private _supportsVision: boolean;
  private _supportsFiles: boolean;

  constructor(options: ProxyConfigOptions) {
    this._providerName = options.providerName;
    this._baseUrl = options.baseUrl;
    this._apiKey = options.apiKey;
    this._defaultModel = options.defaultModel;
    this._supportsTools = options.supportsTools ?? DEFAULT_SUPPORTS_TOOLS;
    this._supportsStreaming = options.supportsStreaming ?? DEFAULT_SUPPORTS_STREAMING;
    this._supportsVision = options.supportsVision ?? DEFAULT_SUPPORTS_VISION;
    this._supportsFiles = options.supportsFiles ?? DEFAULT_SUPPORTS_FILES;
  }

  get providerName(): string {
    return this._providerName;
  }

  get baseUrl(): string {
    return this._baseUrl;
  }

  get apiKey(): string {
    return this._apiKey;
  }

  get defaultModel(): string {
    return this._defaultModel;
  }

  get supportsTools(): boolean {
    return this._supportsTools;
  }

  get supportsStreaming(): boolean {
    return this._supportsStreaming;
  }

  get supportsVision(): boolean {
    return this._supportsVision;
  }

  get supportsFiles(): boolean {
    return this._supportsFiles;
  }

  toOpenAIConfig(model?: string): OpenAIConfig {
    return new OpenAIConfig({
      apiKey: this._apiKey,
      model: model ?? this._defaultModel,
      baseUrl: this._baseUrl,
    });
  }
}
