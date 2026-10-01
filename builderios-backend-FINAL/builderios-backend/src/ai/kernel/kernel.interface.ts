import { AIRequest, AIResponse, AIContext } from '../types';

/**
 * Cognitive Kernel Contract
 *
 * The central orchestration boundary for BuilderOS intelligence.
 * Conceptually coordinates the AI lifecycle:
 * Understand -> Classify -> Assess -> Retrieve -> Think -> Validate -> Respond -> Learn.
 *
 * Responsibility:
 * - Exposes a clean, high-level entry point to process an incoming AI request.
 * - Relies strictly on subsystem abstractions (Context, Memory, Reasoning, Gateway, Plugins, Experiences).
 *
 * What it intentionally does NOT do:
 * - Does not invoke LLM provider APIs (Gemini, OpenAI, etc.) directly.
 * - Does not interact with databases, ORMs, or persistence layers directly.
 * - Does not implement memory storage or retrieval mechanics.
 * - Does not contain domain-specific business or decision logic.
 * - Does not render UI or generate presentation components.
 */
export interface CognitiveKernel {
  /**
   * Processes an incoming AI request through the cognitive lifecycle pipeline.
   *
   * @param request - The incoming user request to be processed.
   * @param context - Optional ambient context provided alongside the request.
   * @returns A promise resolving to the final structured AI response.
   */
  process(request: AIRequest, context?: AIContext): Promise<AIResponse>;
}
