/**
 * Assessment Dimension Rating
 *
 * Constrained scale for evaluating cognitive dimensions of incoming requests.
 */
export type AIAssessmentDimension = 'low' | 'medium' | 'high' | (string & {});

/**
 * AI Assessment Contract
 *
 * Represents the initial triage and dimensional evaluation of an AI request.
 *
 * Responsibility:
 * - Evaluates request complexity, risk, personalization need, and ambiguity.
 *
 * What it intentionally does NOT do:
 * - Does not make final decisions or execute reasoning workflows.
 * - Does not define user permissions or security access control.
 */
export interface AIAssessment {
  /** Cognitive or execution complexity of the request. */
  complexity: AIAssessmentDimension;

  /** Impact level and operational risk of potential actions or advice. */
  risk: AIAssessmentDimension;

  /** Degree of user-specific personalization and context required. */
  personalization: AIAssessmentDimension;

  /** Level of vagueness or missing information in the user prompt. */
  ambiguity: AIAssessmentDimension;

  /** Optional assessment metadata or reasoning notes. */
  metadata?: Record<string, unknown>;
}
