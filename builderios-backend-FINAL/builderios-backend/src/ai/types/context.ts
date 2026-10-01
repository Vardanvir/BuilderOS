/**
 * AI Context Contract
 *
 * Represents contextual information aggregated across various domain providers
 * and made available to the AI system during cognitive processing.
 *
 * Responsibility:
 * - Provides a generic, extensible container for contextual state, variables, and history.
 *
 * What it intentionally does NOT do:
 * - Does not assume every context source is always available or populated.
 * - Does not load data from databases or external APIs directly.
 */
export interface AIContext {
  /** User identifier associated with this context. */
  userId?: string;

  /** Session or conversation identifier associated with this context. */
  sessionId?: string;

  /** Generic contextual key-value payload provided by context providers. */
  data?: Record<string, unknown>;

  /** Optional metadata about context gathering, freshness, or token allocation. */
  metadata?: Record<string, unknown>;
}
