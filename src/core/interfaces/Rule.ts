import type { ExecutionContext } from './Context.js';
import type { ValidationResult } from '../types/common.js';

export interface Rule {
  name: string;
  description: string;
  check(context: ExecutionContext): Promise<ValidationResult>;
}
