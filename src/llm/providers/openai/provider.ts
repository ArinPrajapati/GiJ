import OpenAI from "openai";
import { BaseLLMProvider, CompleteOptions, StreamOptions } from "../base";
import { OpenAIConfig } from "../../config/config";
import { LLMResponse } from "../../types/responses";
import { ToolCall, ToolType } from "../../types/tools";
import { FileInfo, UploadedFile } from "../../types/files";
import {
  BaseStreamEvent,
  ResponseTextDeltaEvent,
  ResponseCompletedEvent,
  ToolCallStartedEvent,
  ToolCallDeltaEvent,
  ToolCallCompletedEvent,
} from "../../streaming/events";
import { convertMessagesToOpenAI, convertToolsToOpenAI } from "./messages";

export class OpenAIProvider extends BaseLLMProvider<OpenAIConfig> {
  private client: OpenAI;

  constructor(config: OpenAIConfig) {
    super(config);
    const clientOptions = config.getClientOptions() as OpenAIConstructorArgs;
    this.client = new OpenAI(clientOptions);
  }

  async complete(options: CompleteOptions): Promise<LLMResponse> {
    const messages = convertMessagesToOpenAI(options.messages);

    const requestParams: OpenAI.Chat.ChatCompletionCreateParams = {
      model: this.config.model,
      messages: messages as OpenAI.Chat.ChatCompletionMessageParam[],
    };

    if (options.tools && options.tools.length > 0) {
      requestParams.tools = convertToolsToOpenAI(options.tools) as OpenAI.Chat.ChatCompletionTool[];
    }

    if (options.temperature !== undefined) {
      requestParams.temperature = options.temperature;
    }

    if (options.maxTokens !== undefined) {
      requestParams.max_tokens = options.maxTokens;
    }

    const response = await this.client.chat.completions.create(requestParams) as OpenAI.Chat.ChatCompletion;

    const choice = response.choices[0];
    const toolCalls: ToolCall[] = [];

    if (choice.message.tool_calls) {
      for (const tc of choice.message.tool_calls) {
        toolCalls.push(
          new ToolCall({
            id: tc.id,
            type: ToolType.FUNCTION,
            functionName: tc.function.name,
            arguments: JSON.parse(tc.function.arguments),
          })
        );
      }
    }

    return new LLMResponse({
      id: response.id,
      content: choice.message.content || "",
      model: response.model,
      usage: {
        promptTokens: response.usage?.prompt_tokens ?? 0,
        completionTokens: response.usage?.completion_tokens ?? 0,
        totalTokens: response.usage?.total_tokens ?? 0,
      },
      finishReason: choice.finish_reason || "stop",
      toolCalls,
    });
  }

  async *stream(options: StreamOptions): AsyncIterable<BaseStreamEvent> {
    const messages = convertMessagesToOpenAI(options.messages);

    const requestParams: OpenAI.Chat.ChatCompletionCreateParams = {
      model: this.config.model,
      messages: messages as OpenAI.Chat.ChatCompletionMessageParam[],
      stream: true,
    };

    if (options.tools && options.tools.length > 0) {
      requestParams.tools = convertToolsToOpenAI(options.tools) as OpenAI.Chat.ChatCompletionTool[];
    }

    if (options.temperature !== undefined) {
      requestParams.temperature = options.temperature;
    }

    if (options.maxTokens !== undefined) {
      requestParams.max_tokens = options.maxTokens;
    }

    const stream = await this.client.chat.completions.create(requestParams) as AsyncIterable<OpenAI.Chat.ChatCompletionChunk>;

    let responseId = "";
    let fullText = "";
    const toolCallBuffers: Map<
      string,
      { id: string; name: string; args: string }
    > = new Map();
    // Track tool call IDs by index to handle streaming deltas correctly
    const toolCallIdsByIndex: Map<number, string> = new Map();

    for await (const chunk of stream) {
      responseId = chunk.id;
      const delta = chunk.choices[0]?.delta;

      if (delta?.content) {
        fullText += delta.content;
        yield new ResponseTextDeltaEvent({
          responseId,
          delta: delta.content,
        });
      }

      if (delta?.tool_calls) {
        for (const tc of delta.tool_calls) {
          const idx = tc.index;

          if (tc.id) {
            // New tool call - register it by index
            toolCallIdsByIndex.set(idx, tc.id);
            toolCallBuffers.set(tc.id, {
              id: tc.id,
              name: "",
              args: "",
            });
            yield new ToolCallStartedEvent({
              responseId,
              toolCallId: tc.id,
              functionName: "",
            });
          }

          // Get tool call ID from index mapping
          const toolCallId = toolCallIdsByIndex.get(idx);
          if (toolCallId && toolCallBuffers.has(toolCallId)) {
            const buffer = toolCallBuffers.get(toolCallId)!;

            if (tc.function?.name) {
              buffer.name = tc.function.name;
            }
            if (tc.function?.arguments) {
              buffer.args += tc.function.arguments;
            }

            yield new ToolCallDeltaEvent({
              responseId,
              toolCallId,
              functionName: tc.function?.name,
              argumentsDelta: tc.function?.arguments,
            });
          }
        }
      }
    }

    for (const [_id, buffer] of toolCallBuffers) {
      yield new ToolCallCompletedEvent({
        responseId,
        toolCallId: buffer.id,
        functionName: buffer.name,
        arguments: JSON.parse(buffer.args || "{}"),
      });
    }

    yield new ResponseCompletedEvent({
      responseId,
      outputText: fullText,
      // Note: OpenAI streaming API does not provide usage data in real-time.
      // To get usage data with streaming, you would need to enable stream_options.include_usage
      // in the request params and track the usage chunk at the end of the stream.
      // For now, usage is set to 0 as it's not tracked in this implementation.
      usage: {
        promptTokens: 0,
        completionTokens: 0,
        totalTokens: 0,
      },
    });
  }

  async uploadFile(file: File | Buffer, filename: string): Promise<UploadedFile> {
    let uploadable: any; // OpenAI SDK Uploadable type
    
    if (file instanceof Buffer) {
      // Convert Buffer to File for OpenAI API
      uploadable = new File([file as any], filename);
    } else {
      uploadable = file;
    }

    const response = await this.client.files.create({
      file: uploadable,
      purpose: "assistants",
    });

    return new UploadedFile({
      id: response.id,
      filename: response.filename || filename,
      purpose: response.purpose,
    });
  }

  async listFiles(): Promise<FileInfo[]> {
    const response = await this.client.files.list();

    const files: FileInfo[] = [];
    for await (const file of response) {
      files.push(
        new FileInfo({
          id: file.id,
          filename: file.filename || "",
          sizeBytes: file.bytes || 0,
          purpose: file.purpose,
          createdAt: file.created_at ? new Date(file.created_at * 1000) : undefined,
        })
      );
    }

    return files;
  }

  async deleteFile(fileId: string): Promise<void> {
    await this.client.files.del(fileId);
  }

  async retrieveFile(fileId: string): Promise<FileInfo> {
    const response = await this.client.files.retrieve(fileId);

    return new FileInfo({
      id: response.id,
      filename: response.filename || "",
      sizeBytes: response.bytes || 0,
      purpose: response.purpose,
      createdAt: response.created_at ? new Date(response.created_at * 1000) : undefined,
    });
  }

  async getFileContent(fileId: string): Promise<Buffer> {
    const response = await this.client.files.content(fileId);
    const arrayBuffer = await response.arrayBuffer();
    return Buffer.from(arrayBuffer);
  }
}

type OpenAIConstructorArgs = ConstructorParameters<typeof OpenAI>[0];
