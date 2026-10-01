/**
 * Chat message role for LLM requests.
 */
export type LLMRole = 'system' | 'user' | 'assistant';

/**
 * Individual message representation in an LLM conversation prompt.
 */
export interface LLMMessage {
  role: LLMRole;
  content: string;
  name?: string;
}

/**
 * Options for text generation requests.
 */
export interface LLMGenerateOptions {
  model?: string;
  temperature?: number;
  maxTokens?: number;
  stopSequences?: string[];
  topP?: number;
  metadata?: Record<string, unknown>;
}

/**
 * Standard request payload for generation.
 */
export interface LLMGenerateRequest {
  messages: LLMMessage[];
  options?: LLMGenerateOptions;
}

/**
 * Standard response payload from text generation.
 */
export interface LLMGenerateResponse {
  content: string;
  model: string;
  finishReason?: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  metadata?: Record<string, unknown>;
}

/**
 * Individual chunk emitted during streaming responses.
 */
export interface LLMStreamChunk {
  delta: string;
  isComplete: boolean;
  metadata?: Record<string, unknown>;
}

/**
 * Provider health status report.
 */
export interface LLMHealthStatus {
  provider: string;
  isHealthy: boolean;
  latencyMs?: number;
  message?: string;
  metadata?: Record<string, unknown>;
}

/**
 * LLM Provider Gateway Contract
 *
 * Foundational abstraction for interacting with Large Language Model providers.
 * Allows BuilderOS to support multiple LLM backends (Gemini, OpenAI, Anthropic, local models).
 *
 * Responsibility:
 * - Defines standard interfaces for text generation, streaming, and provider health checks.
 *
 * What it intentionally does NOT do:
 * - Does not depend on the Cognitive Kernel or application state.
 * - Does not bind to vendor-specific SDKs or HTTP client configurations.
 * - Does not manage prompt templates, business policies, or user memory.
 */
export interface LLMProvider {
  /** Unique identifier for the provider (e.g., 'gemini', 'openai', 'anthropic'). */
  readonly id: string;

  /**
   * Generates a complete text response given messages and options.
   *
   * @param request - Generation parameters and message history.
   */
  generate(request: LLMGenerateRequest): Promise<LLMGenerateResponse>;

  /**
   * Streams response tokens asynchronously as they become available.
   *
   * @param request - Generation parameters and message history.
   */
  stream(request: LLMGenerateRequest): Promise<AsyncIterable<LLMStreamChunk>>;

  /**
   * Checks the operational health and reachability of the LLM provider.
   */
  health(): Promise<LLMHealthStatus>;
}
