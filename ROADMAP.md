# GiJ - Agent Framework Roadmap

> **Philosophy**: Controlled, pluggable, constraint-first agent system

---

## 🎯 Project Vision

Build a production-grade **Agent Scheduling Platform** (not just an LLM wrapper) with:
- Runtime extensibility (agents, rules, tools)
- Constraint enforcement (budget, time, topic)
- Professional prompt management
- Strong out-of-the-box defaults
- Multi-agent orchestration with cache optimization
- Background memory consolidation
- Dynamic configuration system

> **Insight from Claude Code leak**: Best agent systems are platforms for orchestrating multiple agents, not single-threaded chat tools.

---

## 📋 Major Goals (High-Level)

### **Goal 1: Foundation & Core Architecture**
Set up the basic project structure and core abstractions.

**What we'll have after this:**
- Project scaffold (Node.js/TypeScript or Python)
- Core interfaces defined (Agent, Rule, Tool, Provider)
- Basic folder structure
- Development tooling (linting, testing setup)

---

### **Goal 2: Rule Engine (The Differentiator)**
Implement the constraint system that makes this framework unique.

**What we'll have after this:**
- Rule interface and base class
- RuleEngine that validates context
- Built-in rules: TimeRule, BudgetRule, TopicRule
- Runtime rule injection capability
- Rule validation in execution flow
- **File-based configuration with hot-reload** (inspired by CLAUDE.md)
- **Hierarchical rule system** (global → project → local)

---

### **Goal 3: Agent System (Pluggable)**
Create the agent abstraction and registry.

**What we'll have after this:**
- BaseAgent interface
- AgentRegistry for runtime registration
- At least 1 working agent (e.g., BasicAgent)
- Agent lifecycle (plan → execute)
- Agent selection logic
- **Sub-agent spawning modes** (fork/teammate/worktree - inspired by Claude Code)
- **Shared context/cache awareness** for cost optimization

---

### **Goal 4: Prompt Management System**
Build structured, layered prompt assembly (where most systems fail).

**What we'll have after this:**
- PromptManager class
- Multi-layer prompt system (system, task, step, memory)
- Template support
- Context-aware prompt building
- Provider-agnostic prompt format

---

### **Goal 5: Execution Engine**
Implement the core execution loop.

**What we'll have after this:**
- ExecutionEngine/Runtime
- State management system
- Loop: check rules → build prompt → execute → update state
- Error handling
- Execution logging
- **Background processing capability** (for future memory consolidation)
- **Idle detection** (for auto-dream like features)

---

### **Goal 6: LLM Provider Layer**
Abstract LLM API calls for multi-provider support.

**What we'll have after this:**
- LLMProvider interface
- OpenAI provider implementation
- At least 1 alternative (Gemini/Ollama/Anthropic)
- Provider configuration system
- Unified response format

---

### **Goal 7: Tool System**
Create extensible tool interface for agent actions.

**What we'll have after this:**
- Tool interface
- ToolRegistry
- Basic tools (File, Shell, HTTP, Log)
- Tool execution in agent context
- Tool result handling

---

### **Goal 8: Default Configuration System**
Make it work out-of-the-box with sensible defaults.

**What we'll have after this:**
- Default agent pack
- Default rule pack
- Default tool pack
- Bootstrap function for quick start
- Configuration override system
- **Default config file structure** (GIJ.md style)
- **Config file hierarchy** (global → project → local)

---

### **Goal 9: CLI Interface**
Provide user-friendly command-line interface.

**What we'll have after this:**
- CLI entry point
- Command parsing
- Interactive mode
- Configuration via flags/env
- Help system

---

### **Goal 10: Testing & Documentation**
Ensure quality and usability.

**What we'll have after this:**
- Unit tests for core components
- Integration tests for full flow
- API documentation
- Usage examples
- Architecture guide

---

### **Goal 11: Advanced Features & Polish**
Production-ready enhancements inspired by Claude Code architecture.

**What we'll have after this:**
- **Memory consolidation system** (auto-dream: merge observations, clear contradictions)
- **Background daemon** (processes tasks when user is idle)
- **Cross-conversation memory** (UDS inbox style communication)
- Streaming support
- **Parallel agent execution** with cache optimization
- Plugin system for extensions
- Performance monitoring
- **User sentiment detection** (experience feedback)
- **Anti-distillation protection** (optional IP protection)
- **Stealth/undercover mode** (configurable attribution removal)
- Error recovery strategies

---

## 🚀 Current Status

- [ ] Goal 1: Foundation & Core Architecture
- [ ] Goal 2: Rule Engine
- [ ] Goal 3: Agent System
- [ ] Goal 4: Prompt Management
- [ ] Goal 5: Execution Engine
- [ ] Goal 6: LLM Provider Layer
- [ ] Goal 7: Tool System
- [ ] Goal 8: Default Configuration
- [ ] Goal 9: CLI Interface
- [ ] Goal 10: Testing & Documentation
- [ ] Goal 11: Advanced Features

---

## 📝 Notes

- Each goal will be planned in detail when we reach it
- We won't plan everything upfront - only what's needed next
- This roadmap may evolve based on learnings from each phase
- Focus on working increments, not perfect architecture

**Key architectural insights from Claude Code leak:**
- Think platform, not tool (agent scheduling vs single-threaded chat)
- Memory consolidation prevents context overflow better than compression
- Parallel agents with shared cache = massive cost optimization
- Dynamic config files (hot-reload) > static configuration
- Background processing enables proactive AI behavior

---

## 📚 References

- **INSIGHTS.md** - Detailed analysis of Claude Code architecture patterns
- Claude Code leak analysis: https://www.ccleaks.com/
- Original article: https://eu.36kr.com/en/p/3748066073051652

---

## 🎯 Next Step

When ready to start, we'll begin with **Goal 1: Foundation & Core Architecture** and create a detailed plan for just that phase.
