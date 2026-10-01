/**
 * Representation of a stored memory item.
 */
export interface MemoryItem {
  id: string;
  userId: string;
  content: string;
  type?: string;
  tags?: string[];
  score?: number;
  createdAt: Date | string | number;
  metadata?: Record<string, unknown>;
}

/**
 * Query parameters for memory retrieval.
 */
export interface MemoryQuery {
  userId: string;
  query: string;
  limit?: number;
  type?: string;
  tags?: string[];
  minScore?: number;
  metadata?: Record<string, unknown>;
}

/**
 * Memory Store Contract
 *
 * Foundational abstraction for storing, querying, and updating agentic memory.
 *
 * Responsibility:
 * - Defines generic contracts to store, retrieve, and update memory items.
 *
 * What it intentionally does NOT do:
 * - Does not connect to MongoDB, Redis, or any specific database implementation.
 * - Does not create database schemas or Mongoose models.
 * - Does not implement embeddings, vector indexes, or similarity scoring algorithms.
 */
export interface AIMemoryStore {
  /**
   * Stores a new memory item.
   *
   * @param item - The memory item payload to store (excluding auto-generated id/timestamp if not provided).
   * @returns A promise resolving to the id of the saved memory item.
   */
  store(item: Omit<MemoryItem, 'id' | 'createdAt'> & { id?: string; createdAt?: Date | string | number }): Promise<string>;

  /**
   * Retrieves relevant memory items matching the query.
   *
   * @param query - The search query and filtering parameters.
   */
  retrieve(query: MemoryQuery): Promise<MemoryItem[]>;

  /**
   * Optionally updates an existing memory item by id.
   *
   * @param id - The id of the memory item to update.
   * @param updates - Partial fields to update on the memory item.
   */
  update?(id: string, updates: Partial<Omit<MemoryItem, 'id'>>): Promise<void>;
}
