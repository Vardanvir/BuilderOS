import { AIRequest, AIContext } from '../types';

/**
 * Execution plan outlining structured steps or intent to be enacted by a plugin.
 */
export interface PluginExecutionPlan {
  intent: string;
  steps: string[];
  metadata?: Record<string, unknown>;
}

/**
 * Result returned upon completion of a plugin's execution phase.
 */
export interface PluginExecutionResult {
  success: boolean;
  output: unknown;
  error?: string;
  metadata?: Record<string, unknown>;
}

/**
 * AI Plugin Contract
 *
 * Defines the standard lifecycle contract for domain-specific AI plugins
 * (e.g., Decision, Planning, Writing, Learning, Coding, Research).
 *
 * Responsibility:
 * - Exposes standard lifecycle methods: canHandle(), plan(), execute(), and learn().
 *
 * What it intentionally does NOT do:
 * - Does not interact directly with UI components or render interfaces.
 * - Does not make assumptions about specific database implementations.
 * - Does not hardcode specific vendor LLM calls.
 */
export interface AIPlugin {
  /** Unique identifier for this plugin (e.g., 'decision', 'planning', 'writing'). */
  readonly id: string;

  /** Human-readable name of the plugin. */
  readonly name: string;

  /** Optional semantic version of the plugin. */
  readonly version?: string;

  /**
   * Determines if this plugin is qualified to handle the given request and context.
   *
   * @param request - The incoming AI request.
   * @param context - Ambient context available.
   */
  canHandle(request: AIRequest, context?: AIContext): Promise<boolean> | boolean;

  /**
   * Generates an execution plan describing intended actions before execution.
   *
   * @param request - The incoming AI request.
   * @param context - Ambient context available.
   */
  plan(request: AIRequest, context?: AIContext): Promise<PluginExecutionPlan> | PluginExecutionPlan;

  /**
   * Executes the planned actions.
   *
   * @param plan - The execution plan produced in the planning stage.
   * @param context - Ambient context available.
   */
  execute(plan: PluginExecutionPlan, context?: AIContext): Promise<PluginExecutionResult>;

  /**
   * Post-execution feedback hook to allow the plugin to learn, record heuristics, or update memory.
   *
   * @param result - The output of execution.
   * @param context - Ambient context available.
   */
  learn(result: PluginExecutionResult, context?: AIContext): Promise<void> | void;
}
