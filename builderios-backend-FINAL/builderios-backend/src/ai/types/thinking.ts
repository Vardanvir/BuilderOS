/**
 * AI Thinking Mode
 *
 * Represents the intended thinking strategy or cognitive persona to apply for a request.
 * Initial modes: quick, decision, planner, coach, analyst, creator, teacher, research, coding.
 * Open-ended to support custom domain strategies.
 */
export type AIThinkingMode =
  | 'quick'
  | 'decision'
  | 'planner'
  | 'coach'
  | 'analyst'
  | 'creator'
  | 'teacher'
  | 'research'
  | 'coding'
  | (string & {});
