import { AIRequest } from '../types';

/**
 * Context Provider Contract
 *
 * Represents an independent, pluggable source of context for the AI system
 * (e.g., user profile, goals, tasks, habits, calendar, projects, previous decisions, conversation history, uploaded documents).
 *
 * Responsibility:
 * - Asynchronously loads domain-specific context slices relevant to an AI request.
 * - Indicates relevance and relative priority among other context providers.
 *
 * What it intentionally does NOT do:
 * - Does not perform prompt generation or LLM querying.
 * - Does not execute reasoning logic.
 * - Does not manage kernel lifecycle or response formatting.
 */
export interface ContextProvider {
  /** Unique name or identifier for this context provider (e.g., 'user-profile', 'calendar', 'goals'). */
  readonly name: string;

  /**
   * Determines whether this provider contains relevant context for the given request.
   *
   * @param request - The incoming AI request to evaluate.
   */
  isRelevant(request: AIRequest): Promise<boolean> | boolean;

  /**
   * Loads and returns contextual data relevant to the request.
   *
   * @param request - The incoming AI request.
   * @returns Contextual data slice as key-value pairs.
   */
  load(request: AIRequest): Promise<Record<string, unknown>>;

  /**
   * Returns priority weight used to determine ordering of context aggregation and token budgeting.
   * Higher numbers denote higher priority.
   *
   * @param request - Optional request to evaluate dynamic priority against.
   */
  priority(request?: AIRequest): number;
}
