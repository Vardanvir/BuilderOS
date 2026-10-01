/**
 * AI Request Contract
 *
 * Represents an incoming request to the BuilderOS AI architecture.
 *
 * Responsibility:
 * - Encapsulates user input, identifiers, conversation session info, and optional metadata.
 *
 * What it intentionally does NOT do:
 * - Does not perform validation, authentication, or parsing.
 * - Does not bind to specific transport protocols (HTTP/WebSocket/IPC).
 */
export interface AIRequest {
  /** Unique identifier for this AI request. */
  id: string;

  /** Identifier of the user initiating the request. */
  userId: string;

  /** Primary user input or prompt text. */
  input: string;

  /** Optional session or conversation identifier for multi-turn interactions. */
  sessionId?: string;

  /** Optional conversation thread identifier. */
  conversationId?: string;

  /** Optional arbitrary metadata associated with the request. */
  metadata?: Record<string, unknown>;
}
