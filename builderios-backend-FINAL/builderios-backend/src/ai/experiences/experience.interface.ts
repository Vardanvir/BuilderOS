import { AIResponse, AIContext, AIExperienceType } from '../types';

/**
 * Action descriptor embedded in an experience presentation payload.
 */
export interface ExperienceAction {
  id: string;
  label: string;
  actionType: string;
  payload?: Record<string, unknown>;
}

/**
 * Structured semantic payload for presenting an experience to a client.
 */
export interface ExperiencePayload {
  experienceType: AIExperienceType;
  layout?: string;
  data: Record<string, unknown>;
  actions?: ExperienceAction[];
  metadata?: Record<string, unknown>;
}

/**
 * AI Experience Contract
 *
 * Abstraction representing how an AI result should be semantically packaged and presented
 * (e.g., Quick Reply, Chat, Decision Report, Planning Board, Learning Workspace, Analysis Dashboard, Writing Workspace, Code Workspace).
 *
 * Responsibility:
 * - Formats and packages semantic response data for a designated presentation experience.
 *
 * What it intentionally does NOT do:
 * - Does not render React/DOM components or return JSX/HTML.
 * - Does not execute reasoning logic or generate AI text.
 * - Does not manage frontend state or network sockets.
 */
export interface AIExperience {
  /** The target experience type supported by this presenter (e.g., 'quick', 'decision', 'planning'). */
  readonly experienceType: AIExperienceType;

  /**
   * Checks whether this experience presenter can handle the given AI response.
   *
   * @param response - The AI response to evaluate.
   */
  canPresent(response: AIResponse): boolean;

  /**
   * Prepares the semantic experience presentation payload from the response.
   *
   * @param response - The generated AI response.
   * @param context - Optional ambient context.
   */
  present(response: AIResponse, context?: AIContext): Promise<ExperiencePayload> | ExperiencePayload;
}
