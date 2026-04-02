import { Usage } from "../types/responses";

export enum StreamEventType {
  RESPONSE_CREATED = "response_created",
  RESPONSE_IN_PROGRESS = "response_in_progress",
  RESPONSE_COMPLETED = "response_completed",
  RESPONSE_FAILED = "response_failed",
  RESPONSE_TEXT_DELTA = "response_text_delta",
  RESPONSE_TEXT_DONE = "response_text_done",
  TOOL_CALL_STARTED = "tool_call_started",
  TOOL_CALL_DELTA = "tool_call_delta",
  TOOL_CALL_COMPLETED = "tool_call_completed",
  ERROR = "error",
}

export interface StreamEventJSON {
  type: StreamEventType;
  [key: string]: unknown;
}

export abstract class BaseStreamEvent {
  abstract readonly type: StreamEventType;
  abstract toJSON(): StreamEventJSON;
}

export interface ResponseCreatedEventOptions {
  responseId: string;
}

export class ResponseCreatedEvent extends BaseStreamEvent {
  readonly type = StreamEventType.RESPONSE_CREATED;
  readonly responseId: string;

  constructor(options: ResponseCreatedEventOptions) {
    super();
    this.responseId = options.responseId;
  }

  toJSON(): StreamEventJSON {
    return {
      type: this.type,
      responseId: this.responseId,
    };
  }
}

export interface ResponseInProgressEventOptions {
  responseId: string;
}

export class ResponseInProgressEvent extends BaseStreamEvent {
  readonly type = StreamEventType.RESPONSE_IN_PROGRESS;
  readonly responseId: string;

  constructor(options: ResponseInProgressEventOptions) {
    super();
    this.responseId = options.responseId;
  }

  toJSON(): StreamEventJSON {
    return {
      type: this.type,
      responseId: this.responseId,
    };
  }
}

export interface ResponseTextDeltaEventOptions {
  responseId: string;
  delta: string;
}

export class ResponseTextDeltaEvent extends BaseStreamEvent {
  readonly type = StreamEventType.RESPONSE_TEXT_DELTA;
  readonly responseId: string;
  readonly delta: string;

  constructor(options: ResponseTextDeltaEventOptions) {
    super();
    this.responseId = options.responseId;
    this.delta = options.delta;
  }

  toJSON(): StreamEventJSON {
    return {
      type: this.type,
      responseId: this.responseId,
      delta: this.delta,
    };
  }
}

export interface ResponseTextDoneEventOptions {
  responseId: string;
  text: string;
}

export class ResponseTextDoneEvent extends BaseStreamEvent {
  readonly type = StreamEventType.RESPONSE_TEXT_DONE;
  readonly responseId: string;
  readonly text: string;

  constructor(options: ResponseTextDoneEventOptions) {
    super();
    this.responseId = options.responseId;
    this.text = options.text;
  }

  toJSON(): StreamEventJSON {
    return {
      type: this.type,
      responseId: this.responseId,
      text: this.text,
    };
  }
}

export interface ResponseCompletedEventOptions {
  responseId: string;
  outputText: string;
  usage: Usage;
}

export class ResponseCompletedEvent extends BaseStreamEvent {
  readonly type = StreamEventType.RESPONSE_COMPLETED;
  readonly responseId: string;
  readonly outputText: string;
  readonly usage: Usage;

  constructor(options: ResponseCompletedEventOptions) {
    super();
    this.responseId = options.responseId;
    this.outputText = options.outputText;
    this.usage = options.usage;
  }

  toJSON(): StreamEventJSON {
    return {
      type: this.type,
      responseId: this.responseId,
      outputText: this.outputText,
      usage: this.usage,
    };
  }
}

export interface ResponseFailedEventOptions {
  responseId: string;
}

export class ResponseFailedEvent extends BaseStreamEvent {
  readonly type = StreamEventType.RESPONSE_FAILED;
  readonly responseId: string;

  constructor(options: ResponseFailedEventOptions) {
    super();
    this.responseId = options.responseId;
  }

  toJSON(): StreamEventJSON {
    return {
      type: this.type,
      responseId: this.responseId,
    };
  }
}

export interface ToolCallStartedEventOptions {
  responseId: string;
  toolCallId: string;
  functionName: string;
}

export class ToolCallStartedEvent extends BaseStreamEvent {
  readonly type = StreamEventType.TOOL_CALL_STARTED;
  readonly responseId: string;
  readonly toolCallId: string;
  readonly functionName: string;

  constructor(options: ToolCallStartedEventOptions) {
    super();
    this.responseId = options.responseId;
    this.toolCallId = options.toolCallId;
    this.functionName = options.functionName;
  }

  toJSON(): StreamEventJSON {
    return {
      type: this.type,
      responseId: this.responseId,
      toolCallId: this.toolCallId,
      functionName: this.functionName,
    };
  }
}

export interface ToolCallDeltaEventOptions {
  responseId: string;
  toolCallId: string;
  functionName?: string;
  argumentsDelta?: string;
}

export class ToolCallDeltaEvent extends BaseStreamEvent {
  readonly type = StreamEventType.TOOL_CALL_DELTA;
  readonly responseId: string;
  readonly toolCallId: string;
  readonly functionName?: string;
  readonly argumentsDelta?: string;

  constructor(options: ToolCallDeltaEventOptions) {
    super();
    this.responseId = options.responseId;
    this.toolCallId = options.toolCallId;
    this.functionName = options.functionName;
    this.argumentsDelta = options.argumentsDelta;
  }

  toJSON(): StreamEventJSON {
    const json: StreamEventJSON = {
      type: this.type,
      responseId: this.responseId,
      toolCallId: this.toolCallId,
    };
    if (this.functionName !== undefined) {
      json.functionName = this.functionName;
    }
    if (this.argumentsDelta !== undefined) {
      json.argumentsDelta = this.argumentsDelta;
    }
    return json;
  }
}

export interface ToolCallCompletedEventOptions {
  responseId: string;
  toolCallId: string;
  functionName: string;
  arguments: Record<string, unknown>;
}

export class ToolCallCompletedEvent extends BaseStreamEvent {
  readonly type = StreamEventType.TOOL_CALL_COMPLETED;
  readonly responseId: string;
  readonly toolCallId: string;
  readonly functionName: string;
  readonly arguments: Record<string, unknown>;

  constructor(options: ToolCallCompletedEventOptions) {
    super();
    this.responseId = options.responseId;
    this.toolCallId = options.toolCallId;
    this.functionName = options.functionName;
    this.arguments = options.arguments;
  }

  toJSON(): StreamEventJSON {
    return {
      type: this.type,
      responseId: this.responseId,
      toolCallId: this.toolCallId,
      functionName: this.functionName,
      arguments: this.arguments,
    };
  }
}

export interface ErrorEventOptions {
  errorCode: string;
  errorMessage: string;
}

export class ErrorEvent extends BaseStreamEvent {
  readonly type = StreamEventType.ERROR;
  readonly errorCode: string;
  readonly errorMessage: string;

  constructor(options: ErrorEventOptions) {
    super();
    this.errorCode = options.errorCode;
    this.errorMessage = options.errorMessage;
  }

  toJSON(): StreamEventJSON {
    return {
      type: this.type,
      errorCode: this.errorCode,
      errorMessage: this.errorMessage,
    };
  }
}

export type StreamEvent =
  | ResponseCreatedEvent
  | ResponseInProgressEvent
  | ResponseTextDeltaEvent
  | ResponseTextDoneEvent
  | ResponseCompletedEvent
  | ResponseFailedEvent
  | ToolCallStartedEvent
  | ToolCallDeltaEvent
  | ToolCallCompletedEvent
  | ErrorEvent;
