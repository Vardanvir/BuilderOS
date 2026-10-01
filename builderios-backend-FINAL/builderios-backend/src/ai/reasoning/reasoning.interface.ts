import { AIRequest, AIContext, AIAssessment, AIThinkingMode } from '../types';

/**
 * Result produced by a reasoning strategy.
 */
export interface ReasoningResult {
  content: string;
  explanation?: string;
  confidence?: number;
  metadata?: Record<string, unknown>;
}

/**
 * Reasoning Strategy Contract
 *
 * Foundational abstraction for cognitive reasoning strategies
 * (e.g., decision reasoning, planning reasoning, analytical reasoning, research reasoning, coding reasoning).
 *
 * Responsibility:
 * - Determines applicability for an incoming request and its assessment.
 * - Executes structured cognitive reasoning to produce a validated result.
 * - Optionally validates the outcome before presentation.
 *
 * What it intentionally does NOT do:
 * - Does not implement concrete reasoning algorithms or chain-of-thought logic.
 * - Does not directly depend on UI components or presentation logic.
 * - Does not bind to specific LLM providers.
 */
export interface ReasoningStrategy {
  /** Unique name or identifier for this reasoning strategy. */
  readonly name: string;

  /** Associated thinking mode (e.g., 'decision', 'planner', 'analyst'). */
  readonly thinkingMode: AIThinkingMode;

  /**
   * Determines if this strategy can handle the request given its assessment.
   *
   * @param request - The incoming AI request.
   * @param assessment - Optional cognitive assessment of the request.
   */
  canHandle(request: AIRequest, assessment?: AIAssessment): Promise<boolean> | boolean;

  /**
   * Executes the reasoning process for the given request and context.
   *
   * @param request - The incoming AI request.
   * @param context - Ambient context available.
   */
  reason(request: AIRequest, context?: AIContext): Promise<ReasoningResult>;

  /**
   * Optionally validates the reasoning result for consistency, quality, or safety.
   *
   * @param result - The reasoning result to validate.
   */
  validate?(result: ReasoningResult): Promise<boolean> | boolean;
}
