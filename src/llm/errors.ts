export class LLMError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "LLMError";
  }
}

export class LLMConfigurationError extends LLMError {
  constructor(message: string) {
    super(message);
    this.name = "LLMConfigurationError";
  }
}

export class LLMProviderNotFoundError extends LLMError {
  constructor(message: string) {
    super(message);
    this.name = "LLMProviderNotFoundError";
  }
}

export class LLMConnectionError extends LLMError {
  constructor(message: string) {
    super(message);
    this.name = "LLMConnectionError";
  }
}

export class LLMResponseError extends LLMError {
  constructor(message: string) {
    super(message);
    this.name = "LLMResponseError";
  }
}

export class LLMFileError extends LLMError {
  constructor(message: string) {
    super(message);
    this.name = "LLMFileError";
  }
}

export class LLMToolError extends LLMError {
  constructor(message: string) {
    super(message);
    this.name = "LLMToolError";
  }
}

export class LLMStreamingError extends LLMError {
  constructor(message: string) {
    super(message);
    this.name = "LLMStreamingError";
  }
}

export class LLMToolExecutionError extends LLMError {
  constructor(message: string, public readonly cause?: Error) {
    super(message);
    this.name = "LLMToolExecutionError";
  }
}

export class LLMMaxIterationsError extends LLMError {
  constructor(public readonly iterations: number) {
    super(`Maximum iterations (${iterations}) reached without final response`);
    this.name = "LLMMaxIterationsError";
  }
}
