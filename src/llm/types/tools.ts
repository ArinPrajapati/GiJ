export enum ToolType {
  FUNCTION = "function",
  WEB_SEARCH = "web_search",
  FILE_SEARCH = "file_search",
  CODE_INTERPRETER = "code_interpreter",
  IMAGE_GENERATION = "image_generation",
}

export type ToolHandler = (args: Record<string, unknown>) => Promise<string> | string;

export interface ToolCallOptions {
  id: string;
  type: ToolType;
  functionName: string;
  arguments: Record<string, unknown>;
}

export class ToolCall {
  public readonly id: string;
  public readonly type: ToolType;
  public readonly functionName: string;
  public readonly arguments: Record<string, unknown>;

  constructor(options: ToolCallOptions) {
    this.id = options.id;
    this.type = options.type;
    this.functionName = options.functionName;
    this.arguments = options.arguments;
  }
}

export interface FunctionDefinitionOptions {
  name: string;
  description: string;
  parameters?: Record<string, unknown>;
  strict?: boolean;
  handler?: ToolHandler;
}

export interface FunctionDefinitionJSON {
  name: string;
  description: string;
  parameters?: Record<string, unknown>;
  strict?: boolean;
}

export class FunctionDefinition {
  public readonly name: string;
  public readonly description: string;
  public readonly parameters?: Record<string, unknown>;
  public readonly strict?: boolean;
  private readonly _handler?: ToolHandler;

  constructor(options: FunctionDefinitionOptions) {
    this.name = options.name;
    this.description = options.description;
    this.parameters = options.parameters;
    this.strict = options.strict;
    this._handler = options.handler;
  }

  get handler(): ToolHandler | undefined {
    return this._handler;
  }

  toJSON(): FunctionDefinitionJSON {
    const json: FunctionDefinitionJSON = {
      name: this.name,
      description: this.description,
    };
    if (this.parameters) {
      json.parameters = this.parameters;
    }
    if (this.strict !== undefined) {
      json.strict = this.strict;
    }
    return json;
  }

  async execute(args: Record<string, unknown> = {}): Promise<string> {
    if (!this._handler) {
      throw new Error(`No handler defined for function: ${this.name}`);
    }
    return this._handler(args);
  }
}

export interface ToolDefinitionOptions {
  type: ToolType;
  function?: FunctionDefinition;
  vectorStoreIds?: string[];
}

export interface ToolDefinitionJSON {
  type: string;
  function?: FunctionDefinitionJSON;
  vectorStoreIds?: string[];
}

export class ToolDefinition {
  public readonly type: ToolType;
  public readonly function?: FunctionDefinition;
  public readonly vectorStoreIds?: string[];

  constructor(options: ToolDefinitionOptions) {
    this.type = options.type;
    this.function = options.function;
    this.vectorStoreIds = options.vectorStoreIds;
  }

  toJSON(): ToolDefinitionJSON {
    const json: ToolDefinitionJSON = {
      type: this.type,
    };
    if (this.function) {
      json.function = this.function.toJSON();
    }
    if (this.vectorStoreIds && this.vectorStoreIds.length > 0) {
      json.vectorStoreIds = this.vectorStoreIds;
    }
    return json;
  }
}

export interface ToolResultOptions {
  toolCallId: string;
  content: string;
  isError?: boolean;
}

export class ToolResult {
  public readonly toolCallId: string;
  public readonly content: string;
  public readonly isError: boolean;

  constructor(options: ToolResultOptions) {
    this.toolCallId = options.toolCallId;
    this.content = options.content;
    this.isError = options.isError ?? false;
  }
}

export class ToolRegistry {
  private tools: Map<string, FunctionDefinition> = new Map();

  register(tool: FunctionDefinition): void {
    this.tools.set(tool.name, tool);
  }

  registerMany(tools: FunctionDefinition[]): void {
    for (const tool of tools) {
      this.register(tool);
    }
  }

  get(name: string): FunctionDefinition | undefined {
    return this.tools.get(name);
  }

  has(name: string): boolean {
    return this.tools.has(name);
  }

  getNames(): string[] {
    return Array.from(this.tools.keys());
  }

  getAll(): FunctionDefinition[] {
    return Array.from(this.tools.values());
  }

  toToolDefinitions(): ToolDefinition[] {
    return this.getAll().map(
      (fn) => new ToolDefinition({ type: ToolType.FUNCTION, function: fn })
    );
  }

  clear(): void {
    this.tools.clear();
  }
}
