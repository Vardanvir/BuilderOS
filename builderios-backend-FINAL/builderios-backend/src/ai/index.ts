/**
 * BuilderOS AI Architecture
 *
 * Foundational AI architecture contracts and interfaces (RFC 1.2).
 * Exposes core abstraction boundaries for Cognitive Kernel, LLM Gateway,
 * Plugins, Context Providers, Memory, Reasoning Strategies, and Experiences.
 */

export const AI_ARCHITECTURE = {
  kernel: 'src/ai/kernel',
  gateway: 'src/ai/gateway',
  plugins: 'src/ai/plugins',
  context: 'src/ai/context',
  experiences: 'src/ai/experiences',
  reasoning: 'src/ai/reasoning',
  memory: 'src/ai/memory',
  types: 'src/ai/types',
  utils: 'src/ai/utils',
} as const;

export type AIArchitectureModule = keyof typeof AI_ARCHITECTURE;

// Shared Core Types
export * from './types';

// Core Subsystem Contracts
export * from './kernel';
export * from './gateway';
export * from './plugins';
export * from './context';
export * from './memory';
export * from './reasoning';
export * from './experiences';
