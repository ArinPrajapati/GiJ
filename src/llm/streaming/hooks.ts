import { EventEmitter } from "events";
import {
  BaseStreamEvent,
  StreamEventType,
  ResponseCreatedEvent,
  ResponseInProgressEvent,
  ResponseTextDeltaEvent,
  ResponseTextDoneEvent,
  ResponseCompletedEvent,
  ResponseFailedEvent,
  ToolCallStartedEvent,
  ToolCallDeltaEvent,
  ToolCallCompletedEvent,
  ErrorEvent,
} from "./events";

type EventHandler<T> = (event: T) => void;

export class StreamHooks {
  private emitter = new EventEmitter();

  on(eventType: StreamEventType, handler: EventHandler<BaseStreamEvent>): void {
    this.emitter.on(eventType, handler);
  }

  off(eventType: StreamEventType, handler: EventHandler<BaseStreamEvent>): void {
    this.emitter.off(eventType, handler);
  }

  emit(event: BaseStreamEvent): void {
    this.emitter.emit(event.type, event);
  }

  clear(): void {
    this.emitter.removeAllListeners();
  }

  onCreated(handler: EventHandler<ResponseCreatedEvent>): void {
    this.emitter.on(StreamEventType.RESPONSE_CREATED, handler);
  }

  onTextDelta(handler: EventHandler<ResponseTextDeltaEvent>): void {
    this.emitter.on(StreamEventType.RESPONSE_TEXT_DELTA, handler);
  }

  onCompleted(handler: EventHandler<ResponseCompletedEvent>): void {
    this.emitter.on(StreamEventType.RESPONSE_COMPLETED, handler);
  }

  onInProgress(handler: EventHandler<ResponseInProgressEvent>): void {
    this.emitter.on(StreamEventType.RESPONSE_IN_PROGRESS, handler);
  }

  onTextDone(handler: EventHandler<ResponseTextDoneEvent>): void {
    this.emitter.on(StreamEventType.RESPONSE_TEXT_DONE, handler);
  }

  onFailed(handler: EventHandler<ResponseFailedEvent>): void {
    this.emitter.on(StreamEventType.RESPONSE_FAILED, handler);
  }

  onToolCallStarted(handler: EventHandler<ToolCallStartedEvent>): void {
    this.emitter.on(StreamEventType.TOOL_CALL_STARTED, handler);
  }

  onToolCallDelta(handler: EventHandler<ToolCallDeltaEvent>): void {
    this.emitter.on(StreamEventType.TOOL_CALL_DELTA, handler);
  }

  onToolCallCompleted(handler: EventHandler<ToolCallCompletedEvent>): void {
    this.emitter.on(StreamEventType.TOOL_CALL_COMPLETED, handler);
  }

  onError(handler: EventHandler<ErrorEvent>): void {
    this.emitter.on(StreamEventType.ERROR, handler);
  }
}
