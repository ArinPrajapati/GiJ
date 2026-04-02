# Foundation & Core Architecture Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Set up TypeScript project scaffold with core interfaces for Agent Scheduling Platform

**Architecture:** Clean separation of concerns with interfaces defined first, minimal implementations to validate structure. Focus on extensibility and type safety. Follow principles from Claude Code leak: think platform not tool, design for multi-agent orchestration.

**Tech Stack:** TypeScript 5.x, Node.js 20+, Vitest (testing), ESLint + Prettier (code quality)

---

## 📋 Scope

**What we're building:**
- TypeScript project structure with proper tooling
- Core interface definitions (Agent, Rule, Tool, Provider)
- Minimal implementations to validate interfaces
- Development environment setup
- Basic test infrastructure

**What we're NOT building yet:**
- Actual rule logic (Goal 2)
- Real agents (Goal 3)
- Prompt management (Goal 4)
- Execution engine (Goal 5)

---

## 🏗️ File Structure

```
GiJ/
├── src/
│   ├── core/
│   │   ├── interfaces/
│   │   │   ├── Agent.ts          # BaseAgent interface
│   │   │   ├── Rule.ts           # Rule interface
│   │   │   ├── Tool.ts           # Tool interface
│   │   │   ├── Provider.ts       # LLMProvider interface
│   │   │   ├── Context.ts        # ExecutionContext type
│   │   │   └── index.ts          # Barrel export
│   │   ├── types/
│   │   │   ├── common.ts         # Shared types
│   │   │   └── index.ts          # Barrel export
│   │   └── index.ts              # Core module export
│   ├── runtime/
│   │   └── index.ts              # Runtime module placeholder
│   ├── agents/
│   │   └── index.ts              # Agents module placeholder
│   ├── rules/
│   │   └── index.ts              # Rules module placeholder
│   ├── tools/
│   │   └── index.ts              # Tools module placeholder
│   ├── providers/
│   │   └── index.ts              # Providers module placeholder
│   └── index.ts                  # Main entry point
├── tests/
│   ├── core/
│   │   └── interfaces/
│   │       ├── Agent.test.ts
│   │       ├── Rule.test.ts
│   │       ├── Tool.test.ts
│   │       └── Provider.test.ts
│   └── setup.ts                  # Test configuration
├── docs/
│   ├── architecture/
│   │   └── 01-core-interfaces.md # Architecture decision record
│   └── superpowers/
│       └── plans/                # Implementation plans
├── .gitignore
├── package.json
├── tsconfig.json
├── vitest.config.ts
├── .eslintrc.json
├── .prettierrc.json
└── README.md
```

---

## Chunk 1: Project Initialization

### Task 1: Initialize Node.js Project

**Files:**
- Create: `package.json`
- Create: `.gitignore`
- Create: `README.md`

- [ ] **Step 1: Initialize package.json**

```bash
npm init -y
```

Expected: `package.json` created with default values

- [ ] **Step 2: Update package.json with project details**

Edit `package.json`:

```json
{
  "name": "gij",
  "version": "0.1.0",
  "description": "Agent Scheduling Platform - controlled, pluggable, constraint-first agent system",
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "type": "module",
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch",
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage",
    "lint": "eslint src tests --ext .ts",
    "format": "prettier --write \"src/**/*.ts\" \"tests/**/*.ts\"",
    "format:check": "prettier --check \"src/**/*.ts\" \"tests/**/*.ts\""
  },
  "keywords": [
    "agent",
    "ai",
    "llm",
    "orchestration",
    "framework"
  ],
  "author": "",
  "license": "MIT",
  "engines": {
    "node": ">=20.0.0"
  }
}
```

- [ ] **Step 3: Create .gitignore**

Create `.gitignore`:

```gitignore
# Dependencies
node_modules/

# Build outputs
dist/
build/
*.tsbuildinfo

# Test coverage
coverage/

# Environment files
.env
.env.local
.env.*.local

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# OS
.DS_Store
Thumbs.db

# Logs
logs/
*.log
npm-debug.log*

# Temporary files
tmp/
temp/
```

- [ ] **Step 4: Create README.md**

Create `README.md`:

```markdown
# GiJ - Agent Scheduling Platform

> Controlled, pluggable, constraint-first agent system

## Status

🚧 **Under Active Development** - Goal 1: Foundation & Core Architecture

## Vision

GiJ is an Agent Scheduling Platform (not just an LLM wrapper) focused on:

- Runtime extensibility (agents, rules, tools)
- Constraint enforcement (budget, time, topic)
- Multi-agent orchestration with cache optimization
- Professional prompt management
- Strong out-of-the-box defaults

Inspired by architectural patterns from Claude Code.

## Quick Start

```bash
# Install dependencies
npm install

# Run tests
npm test

# Build
npm run build
```

## Development

See [ROADMAP.md](./ROADMAP.md) for the project plan.

## Architecture

Documentation available in `docs/architecture/`.

## License

MIT
```

- [ ] **Step 5: Verify files created**

```bash
ls -la
```

Expected: `package.json`, `.gitignore`, `README.md` exist

---

### Task 2: Install TypeScript & Tooling

**Files:**
- Modify: `package.json` (dependencies added)
- Create: `tsconfig.json`

- [ ] **Step 1: Install TypeScript and build tools**

```bash
npm install --save-dev typescript @types/node
```

Expected: TypeScript installed, `package-lock.json` created

- [ ] **Step 2: Install testing framework**

```bash
npm install --save-dev vitest @vitest/ui @vitest/coverage-v8
```

Expected: Vitest installed

- [ ] **Step 3: Install linting and formatting tools**

```bash
npm install --save-dev eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin prettier eslint-config-prettier
```

Expected: ESLint and Prettier installed

- [ ] **Step 4: Create tsconfig.json**

Create `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "lib": ["ES2022"],
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "allowJs": false,
    "checkJs": false,
    "outDir": "./dist",
    "rootDir": "./src",
    "removeComments": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist", "tests"]
}
```

- [ ] **Step 5: Verify TypeScript works**

```bash
npx tsc --version
```

Expected: TypeScript version printed (5.x.x)

---

### Task 3: Configure Linting & Formatting

**Files:**
- Create: `.eslintrc.json`
- Create: `.prettierrc.json`
- Create: `.prettierignore`

- [ ] **Step 1: Create ESLint configuration**

Create `.eslintrc.json`:

```json
{
  "parser": "@typescript-eslint/parser",
  "parserOptions": {
    "ecmaVersion": 2022,
    "sourceType": "module",
    "project": "./tsconfig.json"
  },
  "extends": [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:@typescript-eslint/recommended-requiring-type-checking",
    "prettier"
  ],
  "plugins": ["@typescript-eslint"],
  "env": {
    "node": true,
    "es2022": true
  },
  "rules": {
    "@typescript-eslint/explicit-function-return-type": "warn",
    "@typescript-eslint/no-unused-vars": ["error", { "argsIgnorePattern": "^_" }],
    "@typescript-eslint/no-explicit-any": "error"
  }
}
```

- [ ] **Step 2: Create Prettier configuration**

Create `.prettierrc.json`:

```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": false,
  "arrowParens": "always",
  "endOfLine": "lf"
}
```

- [ ] **Step 3: Create .prettierignore**

Create `.prettierignore`:

```
node_modules
dist
coverage
*.md
```

- [ ] **Step 4: Test linting (should pass with no files yet)**

```bash
npm run lint
```

Expected: No errors (no TS files yet)

- [ ] **Step 5: Test formatting (should pass)**

```bash
npm run format:check
```

Expected: No files to check yet

---

### Task 4: Configure Testing

**Files:**
- Create: `vitest.config.ts`
- Create: `tests/setup.ts`

- [ ] **Step 1: Create Vitest configuration**

Create `vitest.config.ts`:

```typescript
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    setupFiles: ['./tests/setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'tests/',
        'dist/',
        '**/*.test.ts',
        '**/*.config.ts',
      ],
    },
  },
});
```

- [ ] **Step 2: Create test setup file**

Create `tests/setup.ts`:

```typescript
// Test setup and global configurations
// Currently empty, but ready for future test utilities
```

- [ ] **Step 3: Verify test runner works**

```bash
npm test -- --run
```

Expected: "No test files found" (this is correct for now)

---

## Chunk 2: Core Interfaces

### Task 5: Define Common Types

**Files:**
- Create: `src/core/types/common.ts`
- Create: `src/core/types/index.ts`

- [ ] **Step 1: Create common types file**

Create `src/core/types/common.ts`:

```typescript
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
```

- [ ] **Step 2: Create barrel export**

Create `src/core/types/index.ts`:

```typescript
export * from './common.js';
```

- [ ] **Step 3: Verify TypeScript compiles**

```bash
npm run build
```

Expected: Build succeeds, `dist/core/types/` created

---

### Task 6: Define ExecutionContext Interface

**Files:**
- Create: `src/core/interfaces/Context.ts`
- Create: `tests/core/interfaces/Context.test.ts`

- [ ] **Step 1: Write failing test for Context type**

Create `tests/core/interfaces/Context.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import type { ExecutionContext } from '../../../src/core/interfaces/Context.js';

describe('ExecutionContext', () => {
  it('should have required fields', () => {
    const context: ExecutionContext = {
      id: 'ctx-123',
      startTime: Date.now(),
      state: {
        steps: [],
        currentStep: 0,
        tokensUsed: 0,
        memory: {},
        logs: [],
      },
      metadata: {},
    };

    expect(context.id).toBeDefined();
    expect(context.startTime).toBeTypeOf('number');
    expect(context.state).toBeDefined();
    expect(context.metadata).toBeDefined();
  });

  it('should allow optional config', () => {
    const context: ExecutionContext = {
      id: 'ctx-456',
      startTime: Date.now(),
      config: {
        maxTokens: 1000,
        timeout: 30000,
      },
      state: {
        steps: [],
        currentStep: 0,
        tokensUsed: 0,
        memory: {},
        logs: [],
      },
      metadata: {},
    };

    expect(context.config).toBeDefined();
    expect(context.config?.maxTokens).toBe(1000);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test -- Context.test.ts
```

Expected: FAIL with "Cannot find module"

- [ ] **Step 3: Create Context interface**

Create `src/core/interfaces/Context.ts`:

```typescript
import type { ID, Timestamp, Metadata } from '../types/common.js';

/**
 * State of an execution session
 */
export interface ExecutionState {
  /** Executed steps */
  steps: string[];
  /** Current step index */
  currentStep: number;
  /** Total tokens consumed */
  tokensUsed: number;
  /** Persistent memory across steps */
  memory: Record<string, unknown>;
  /** Execution logs */
  logs: Array<{ timestamp: Timestamp; message: string; level: string }>;
}

/**
 * Configuration for execution
 */
export interface ExecutionConfig {
  /** Maximum tokens allowed */
  maxTokens?: number;
  /** Timeout in milliseconds */
  timeout?: number;
  /** Additional configuration */
  [key: string]: unknown;
}

/**
 * Context passed through agent execution
 * Inspired by Claude Code's context management
 */
export interface ExecutionContext {
  /** Unique context identifier */
  id: ID;
  /** When execution started */
  startTime: Timestamp;
  /** Execution configuration */
  config?: ExecutionConfig;
  /** Current execution state */
  state: ExecutionState;
  /** Additional metadata */
  metadata: Metadata;
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm test -- Context.test.ts
```

Expected: PASS

---

### Task 7: Define Rule Interface

**Files:**
- Create: `src/core/interfaces/Rule.ts`
- Create: `tests/core/interfaces/Rule.test.ts`

- [ ] **Step 1: Write failing test for Rule interface**

Create `tests/core/interfaces/Rule.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import type { Rule } from '../../../src/core/interfaces/Rule.js';
import type { ExecutionContext } from '../../../src/core/interfaces/Context.js';

describe('Rule interface', () => {
  it('should implement check method', async () => {
    const mockContext: ExecutionContext = {
      id: 'ctx-1',
      startTime: Date.now(),
      state: {
        steps: [],
        currentStep: 0,
        tokensUsed: 0,
        memory: {},
        logs: [],
      },
      metadata: {},
    };

    // Mock implementation
    const rule: Rule = {
      name: 'TestRule',
      description: 'A test rule',
      check: async (context: ExecutionContext) => {
        return { ok: true };
      },
    };

    const result = await rule.check(mockContext);
    expect(result.ok).toBe(true);
  });

  it('should allow async check that returns validation result', async () => {
    const rule: Rule = {
      name: 'FailRule',
      description: 'Always fails',
      check: async () => {
        return { ok: false, reason: 'Test failure' };
      },
    };

    const mockContext: ExecutionContext = {
      id: 'ctx-2',
      startTime: Date.now(),
      state: {
        steps: [],
        currentStep: 0,
        tokensUsed: 0,
        memory: {},
        logs: [],
      },
      metadata: {},
    };

    const result = await rule.check(mockContext);
    expect(result.ok).toBe(false);
    expect(result.reason).toBe('Test failure');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test -- Rule.test.ts
```

Expected: FAIL with "Cannot find module"

- [ ] **Step 3: Create Rule interface**

Create `src/core/interfaces/Rule.ts`:

```typescript
import type { ExecutionContext } from './Context.js';
import type { ValidationResult } from '../types/common.js';

/**
 * Rule interface for constraint enforcement
 * Rules validate execution context and enforce constraints
 * 
 * Inspired by your constraint-first philosophy:
 * - TimeRule (execution time limits)
 * - BudgetRule (token/cost limits)
 * - TopicRule (content constraints)
 */
export interface Rule {
  /** Unique rule name */
  name: string;

  /** Human-readable description */
  description: string;

  /**
   * Check if the rule passes for given context
   * @param context Current execution context
   * @returns Validation result (ok: true if passes)
   */
  check(context: ExecutionContext): Promise<ValidationResult>;
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm test -- Rule.test.ts
```

Expected: PASS

---

### Task 8: Define Agent Interface

**Files:**
- Create: `src/core/interfaces/Agent.ts`
- Create: `tests/core/interfaces/Agent.test.ts`

- [ ] **Step 1: Write failing test for Agent interface**

Create `tests/core/interfaces/Agent.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import type { Agent, AgentResult } from '../../../src/core/interfaces/Agent.js';
import type { ExecutionContext } from '../../../src/core/interfaces/Context.js';

describe('Agent interface', () => {
  it('should have required metadata', () => {
    const agent: Agent = {
      name: 'TestAgent',
      description: 'A test agent',
      plan: async () => ['step1', 'step2'],
      execute: async () => ({ success: true, output: 'done' }),
    };

    expect(agent.name).toBe('TestAgent');
    expect(agent.description).toBe('A test agent');
  });

  it('should implement plan method', async () => {
    const agent: Agent = {
      name: 'PlanAgent',
      description: 'Plans tasks',
      plan: async (task: string) => {
        return [`analyze ${task}`, `implement ${task}`, `test ${task}`];
      },
      execute: async () => ({ success: true }),
    };

    const steps = await agent.plan('feature');
    expect(steps).toHaveLength(3);
    expect(steps[0]).toBe('analyze feature');
  });

  it('should implement execute method', async () => {
    const mockContext: ExecutionContext = {
      id: 'ctx-1',
      startTime: Date.now(),
      state: {
        steps: [],
        currentStep: 0,
        tokensUsed: 0,
        memory: {},
        logs: [],
      },
      metadata: {},
    };

    const agent: Agent = {
      name: 'ExecAgent',
      description: 'Executes steps',
      plan: async () => [],
      execute: async (step: string, context: ExecutionContext) => {
        return {
          success: true,
          output: `executed: ${step}`,
          tokensUsed: 100,
        };
      },
    };

    const result = await agent.execute('test step', mockContext);
    expect(result.success).toBe(true);
    expect(result.output).toBe('executed: test step');
    expect(result.tokensUsed).toBe(100);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test -- Agent.test.ts
```

Expected: FAIL with "Cannot find module"

- [ ] **Step 3: Create Agent interface**

Create `src/core/interfaces/Agent.ts`:

```typescript
import type { ExecutionContext } from './Context.js';
import type { Metadata } from '../types/common.js';

/**
 * Result of an agent execution step
 */
export interface AgentResult {
  /** Whether execution succeeded */
  success: boolean;

  /** Output from the step */
  output?: string;

  /** Tokens consumed in this step */
  tokensUsed?: number;

  /** Error if execution failed */
  error?: string;

  /** Additional metadata */
  metadata?: Metadata;
}

/**
 * Base Agent interface
 * Agents perform tasks through plan → execute lifecycle
 * 
 * Inspired by Claude Code patterns:
 * - Agents are pluggable
 * - Can spawn sub-agents (fork/teammate/worktree modes)
 * - Cache-aware for cost optimization
 */
export interface Agent {
  /** Unique agent name */
  name: string;

  /** Human-readable description */
  description: string;

  /**
   * Plan how to execute a task
   * @param task Task description
   * @param context Execution context
   * @returns Array of steps to execute
   */
  plan(task: string, context?: ExecutionContext): Promise<string[]>;

  /**
   * Execute a single step
   * @param step Step description
   * @param context Execution context
   * @returns Result of execution
   */
  execute(step: string, context: ExecutionContext): Promise<AgentResult>;
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm test -- Agent.test.ts
```

Expected: PASS

---

### Task 9: Define Tool Interface

**Files:**
- Create: `src/core/interfaces/Tool.ts`
- Create: `tests/core/interfaces/Tool.test.ts`

- [ ] **Step 1: Write failing test for Tool interface**

Create `tests/core/interfaces/Tool.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import type { Tool, ToolResult } from '../../../src/core/interfaces/Tool.js';

describe('Tool interface', () => {
  it('should have required metadata', () => {
    const tool: Tool = {
      name: 'TestTool',
      description: 'A test tool',
      run: async () => ({ success: true, output: 'result' }),
    };

    expect(tool.name).toBe('TestTool');
    expect(tool.description).toBe('A test tool');
  });

  it('should implement run method with input', async () => {
    const tool: Tool = {
      name: 'EchoTool',
      description: 'Echoes input',
      run: async (input: unknown) => {
        return {
          success: true,
          output: `echo: ${String(input)}`,
        };
      },
    };

    const result = await tool.run('hello');
    expect(result.success).toBe(true);
    expect(result.output).toBe('echo: hello');
  });

  it('should handle errors in tool execution', async () => {
    const tool: Tool = {
      name: 'ErrorTool',
      description: 'Always errors',
      run: async () => {
        return {
          success: false,
          error: 'Tool failed',
        };
      },
    };

    const result = await tool.run(null);
    expect(result.success).toBe(false);
    expect(result.error).toBe('Tool failed');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test -- Tool.test.ts
```

Expected: FAIL with "Cannot find module"

- [ ] **Step 3: Create Tool interface**

Create `src/core/interfaces/Tool.ts`:

```typescript
import type { Metadata } from '../types/common.js';

/**
 * Result of tool execution
 */
export interface ToolResult {
  /** Whether execution succeeded */
  success: boolean;

  /** Output from the tool */
  output?: unknown;

  /** Error if execution failed */
  error?: string;

  /** Additional metadata */
  metadata?: Metadata;
}

/**
 * Tool interface for agent actions
 * Tools provide capabilities to agents (file ops, shell, HTTP, etc.)
 * 
 * Examples from Claude Code patterns:
 * - FileTool (read/write files)
 * - ShellTool (execute commands)
 * - HttpTool (API calls)
 */
export interface Tool {
  /** Unique tool name */
  name: string;

  /** Human-readable description */
  description: string;

  /**
   * Execute the tool with given input
   * @param input Tool input
   * @returns Result of execution
   */
  run(input: unknown): Promise<ToolResult>;
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm test -- Tool.test.ts
```

Expected: PASS

---

### Task 10: Define LLM Provider Interface

**Files:**
- Create: `src/core/interfaces/Provider.ts`
- Create: `tests/core/interfaces/Provider.test.ts`

- [ ] **Step 1: Write failing test for Provider interface**

Create `tests/core/interfaces/Provider.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import type {
  LLMProvider,
  ProviderRequest,
  ProviderResponse,
} from '../../../src/core/interfaces/Provider.js';

describe('LLMProvider interface', () => {
  it('should have provider metadata', () => {
    const provider: LLMProvider = {
      name: 'TestProvider',
      generate: async () => ({
        content: 'response',
        tokensUsed: 50,
        model: 'test-model',
      }),
    };

    expect(provider.name).toBe('TestProvider');
  });

  it('should implement generate method', async () => {
    const provider: LLMProvider = {
      name: 'MockProvider',
      generate: async (request: ProviderRequest) => {
        return {
          content: `Response to: ${request.prompt}`,
          tokensUsed: 100,
          model: 'mock-model-1',
        };
      },
    };

    const response = await provider.generate({
      prompt: 'Hello',
      model: 'mock-model-1',
    });

    expect(response.content).toBe('Response to: Hello');
    expect(response.tokensUsed).toBe(100);
  });

  it('should handle provider errors', async () => {
    const provider: LLMProvider = {
      name: 'ErrorProvider',
      generate: async () => {
        return {
          content: '',
          tokensUsed: 0,
          model: 'error-model',
          error: 'API call failed',
        };
      },
    };

    const response = await provider.generate({ prompt: 'test' });
    expect(response.error).toBe('API call failed');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test -- Provider.test.ts
```

Expected: FAIL with "Cannot find module"

- [ ] **Step 3: Create Provider interface**

Create `src/core/interfaces/Provider.ts`:

```typescript
import type { Metadata } from '../types/common.js';

/**
 * Request to LLM provider
 */
export interface ProviderRequest {
  /** Prompt to send */
  prompt: string;

  /** Model identifier */
  model?: string;

  /** Maximum tokens to generate */
  maxTokens?: number;

  /** Temperature (0-1) */
  temperature?: number;

  /** Additional provider-specific options */
  options?: Metadata;
}

/**
 * Response from LLM provider
 */
export interface ProviderResponse {
  /** Generated content */
  content: string;

  /** Tokens used in this generation */
  tokensUsed: number;

  /** Model that generated response */
  model: string;

  /** Error if generation failed */
  error?: string;

  /** Additional metadata */
  metadata?: Metadata;
}

/**
 * LLM Provider interface
 * Abstracts LLM API calls for multi-provider support
 * 
 * Supports:
 * - OpenAI
 * - Anthropic (Claude)
 * - Google (Gemini)
 * - Ollama (local models)
 */
export interface LLMProvider {
  /** Provider name */
  name: string;

  /**
   * Generate completion from prompt
   * @param request Provider request
   * @returns Provider response
   */
  generate(request: ProviderRequest): Promise<ProviderResponse>;
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm test -- Provider.test.ts
```

Expected: PASS

---

### Task 11: Create Interface Barrel Exports

**Files:**
- Create: `src/core/interfaces/index.ts`
- Create: `src/core/index.ts`
- Create: `src/index.ts`

- [ ] **Step 1: Create interfaces barrel export**

Create `src/core/interfaces/index.ts`:

```typescript
export * from './Agent.js';
export * from './Context.js';
export * from './Provider.js';
export * from './Rule.js';
export * from './Tool.js';
```

- [ ] **Step 2: Create core barrel export**

Create `src/core/index.ts`:

```typescript
export * from './interfaces/index.js';
export * from './types/index.js';
```

- [ ] **Step 3: Create module placeholders**

Create `src/runtime/index.ts`:

```typescript
// Runtime module - to be implemented in Goal 5
export {};
```

Create `src/agents/index.ts`:

```typescript
// Agents module - to be implemented in Goal 3
export {};
```

Create `src/rules/index.ts`:

```typescript
// Rules module - to be implemented in Goal 2
export {};
```

Create `src/tools/index.ts`:

```typescript
// Tools module - to be implemented in Goal 7
export {};
```

Create `src/providers/index.ts`:

```typescript
// Providers module - to be implemented in Goal 6
export {};
```

- [ ] **Step 4: Create main entry point**

Create `src/index.ts`:

```typescript
/**
 * GiJ - Agent Scheduling Platform
 * Controlled, pluggable, constraint-first agent system
 */

// Core interfaces and types
export * from './core/index.js';

// Modules (will be populated in future goals)
export * from './runtime/index.js';
export * from './agents/index.js';
export * from './rules/index.js';
export * from './tools/index.js';
export * from './providers/index.js';
```

- [ ] **Step 5: Verify all exports work**

```bash
npm run build
```

Expected: Build succeeds, all TypeScript files compiled to `dist/`

---

## Chunk 3: Documentation & Validation

### Task 12: Document Architecture Decisions

**Files:**
- Create: `docs/architecture/01-core-interfaces.md`

- [ ] **Step 1: Create architecture documentation**

Create `docs/architecture/01-core-interfaces.md`:

```markdown
# Architecture Decision Record: Core Interfaces

**Date:** 2026-04-02  
**Status:** Implemented  
**Goal:** Goal 1 - Foundation & Core Architecture

---

## Context

GiJ is being built as an Agent Scheduling Platform (not just an LLM wrapper). We need clean, extensible interfaces that support:

- Runtime extensibility
- Constraint enforcement
- Multi-agent orchestration
- Type safety

---

## Decision

We define 5 core interfaces that form the foundation:

### 1. ExecutionContext

**Purpose:** Carry state through agent execution

**Key fields:**
- `id`: Unique context identifier
- `startTime`: Execution start timestamp
- `state`: Current execution state (steps, tokens, memory, logs)
- `config`: Optional execution configuration
- `metadata`: Additional metadata

**Rationale:** Inspired by Claude Code's context management. Single source of truth for execution state.

---

### 2. Rule

**Purpose:** Enforce constraints on execution

**Key methods:**
- `check(context): Promise<ValidationResult>`

**Rationale:** Your differentiator. Rules validate context and enforce constraints (time, budget, topic). Runtime injectable.

---

### 3. Agent

**Purpose:** Perform tasks through plan → execute lifecycle

**Key methods:**
- `plan(task, context?): Promise<string[]>` - Break task into steps
- `execute(step, context): Promise<AgentResult>` - Execute one step

**Rationale:** Pluggable agents. Inspired by Claude Code patterns (fork/teammate/worktree for sub-agents will be added in Goal 3).

---

### 4. Tool

**Purpose:** Provide capabilities to agents

**Key methods:**
- `run(input): Promise<ToolResult>`

**Rationale:** Extensible tool system. Agents use tools for actions (file ops, shell, HTTP, etc.).

---

### 5. LLMProvider

**Purpose:** Abstract LLM API calls

**Key methods:**
- `generate(request): Promise<ProviderResponse>`

**Rationale:** Multi-provider support. Swap between OpenAI, Anthropic, Gemini, Ollama without changing agent code.

---

## Consequences

**Positive:**
- Strong typing prevents errors
- Clear contracts for extensibility
- Easy to test (mock interfaces)
- Future-proof architecture

**Negative:**
- More boilerplate than dynamic approach
- Learning curve for contributors

**Mitigation:**
- Provide strong defaults (Goal 8)
- Comprehensive documentation

---

## Next Steps

- Goal 2: Implement Rule Engine (TimeRule, BudgetRule, TopicRule)
- Goal 3: Implement Agent System (Registry, sub-agent modes)
- Goal 6: Implement LLM Providers (OpenAI, etc.)
- Goal 7: Implement Tool System (File, Shell, HTTP)
```

- [ ] **Step 2: Verify documentation is readable**

```bash
cat docs/architecture/01-core-interfaces.md
```

Expected: Markdown renders correctly

---

### Task 13: Run Full Test Suite

**Files:**
- N/A (validation only)

- [ ] **Step 1: Run all tests**

```bash
npm test -- --run
```

Expected: All tests pass

- [ ] **Step 2: Check test coverage**

```bash
npm run test:coverage
```

Expected: High coverage on interface tests (100% on simple interface contracts)

- [ ] **Step 3: Run linter**

```bash
npm run lint
```

Expected: No linting errors

- [ ] **Step 4: Check formatting**

```bash
npm run format:check
```

Expected: All files formatted correctly

- [ ] **Step 5: Build project**

```bash
npm run build
```

Expected: Build succeeds, `dist/` directory created with compiled JS + type definitions

---

### Task 14: Final Verification

**Files:**
- N/A (validation only)

- [ ] **Step 1: Verify project structure**

```bash
tree -L 3 -I 'node_modules|dist'
```

Expected output:
```
.
├── docs
│   ├── architecture
│   │   └── 01-core-interfaces.md
│   └── superpowers
│       └── plans
├── src
│   ├── agents
│   │   └── index.ts
│   ├── core
│   │   ├── index.ts
│   │   ├── interfaces
│   │   └── types
│   ├── index.ts
│   ├── providers
│   │   └── index.ts
│   ├── rules
│   │   └── index.ts
│   ├── runtime
│   │   └── index.ts
│   └── tools
│       └── index.ts
├── tests
│   ├── core
│   │   └── interfaces
│   └── setup.ts
├── package.json
├── tsconfig.json
├── vitest.config.ts
└── README.md
```

- [ ] **Step 2: Verify all core interfaces are exported**

```bash
node -e "import('./dist/index.js').then(m => console.log(Object.keys(m)))"
```

Expected: Array of exported types/interfaces printed

- [ ] **Step 3: Verify package.json scripts work**

```bash
npm run build && npm test -- --run && npm run lint
```

Expected: All commands succeed

- [ ] **Step 4: Check for TypeScript errors**

```bash
npx tsc --noEmit
```

Expected: No errors

---

## Summary

After completing this plan, you will have:

✅ TypeScript project scaffold with proper tooling  
✅ 5 core interfaces defined (Agent, Rule, Tool, Provider, Context)  
✅ Complete test coverage for interfaces  
✅ Development environment configured (build, test, lint, format)  
✅ Architecture documented  
✅ Clean folder structure ready for Goals 2-11  

**Next:** Goal 2 - Rule Engine (implement TimeRule, BudgetRule, TopicRule)

---

## Notes

- **DO NOT commit** unless user explicitly asks
- Follow TDD: write test first, verify it fails, implement, verify it passes
- All file paths are exact - no placeholders
- Each step is 2-5 minutes of work
- Use `npm run build` frequently to catch TypeScript errors early
