/**
 * Common types used across the GiJ platform
 */

/**
 * Unique identifier for tracking entities
 */
export type ID = string;

/**
 * Timestamp in milliseconds since epoch
 */
export type Timestamp = number;

/**
 * Status of an operation or entity
 */
export type Status = 'pending' | 'in_progress' | 'completed' | 'failed' | 'cancelled';

/**
 * Result of a validation or check
 */
export interface ValidationResult {
  ok: boolean;
  reason?: string;
  metadata?: Record<string, unknown>;
}

/**
 * Generic error information
 */
export interface ErrorInfo {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

/**
 * Metadata attached to various entities
 */
export type Metadata = Record<string, unknown>;
