# Key Insights from Claude Code Architecture

> Based on analysis of leaked Claude Code source (500k lines, 1,900 files)

---

## 🎯 Critical Architectural Patterns to Adopt

### 1. **Memory System with Auto-Consolidation** (KAIROS)

**What Claude Code does:**
- Background daemon runs when user is idle
- `autoDream` logic: merges observations, clears contradictions, transforms inferences into knowledge
- Updates user role, project memories, tool preferences automatically
- Prevents context overflow while preserving information

**Why it matters:**
- Solves context length limits elegantly
- Better than simple compression (more efficient than "compact")
- Proactive vs reactive AI

**For our framework:**
```
Add to Goal 11 (Advanced Features):
- Memory consolidation system
- Background processing daemon
- Auto-dream logic for context management
```

---

### 2. **Sub-Agent Fork Mode with Shared Cache**

**What Claude Code does:**
- Spawns sub-agents that share byte-identical context with parent
- All forks hit same API cache
- Cost of 5 parallel agents ≈ cost of 1 sequential agent

**3 Operating Modes:**
- `fork`: Inherits parent context (parallel branches of same task)
- `teammate`: Independent terminal, communicates via files
- `worktree`: Independent git working tree (no interference)

**Why it matters:**
- Massive cost optimization through cache-hitting
- Parallel > Sequential for complex tasks
- True multi-agent orchestration

**For our framework:**
```
Add to Goal 3 (Agent System):
- Sub-agent spawning modes (fork/teammate/worktree)
- Shared context caching strategy
- Parallel agent execution

Add to Goal 11 (Advanced Features):
- Cache-aware agent spawning
```

---

### 3. **Configuration File Re-reading** (CLAUDE.md)

**What Claude Code does:**
- Reads configuration file **every round** of conversation
- Multiple levels: global, project, modular sub-rules, local private
- Doesn't need to be long (since it's reloaded each time)

**Hierarchy:**
```
~/.claude/CLAUDE.md         → Global rules
./CLAUDE.md                 → Project-level rules
.claude/rules/*.md          → Modular sub-rules
CLAUDE.local.md             → Local private notes
```

**Why it matters:**
- Dynamic rule updates without restart
- Hierarchical configuration (general → specific)
- User controls behavior through simple markdown files

**For our framework:**
```
Add to Goal 2 (Rule Engine):
- File-based rule configuration
- Hierarchical rule loading (global → project → local)
- Hot-reload on each execution round

Add to Goal 8 (Default Configuration):
- Default config file structure
- Config file hierarchy system
```

---

### 4. **Sentiment Detection System**

**What Claude Code does:**
- Large regex library to detect negative emotions
- Captures swear words, complaints, frustration expressions
- Used for experience optimization and feedback analysis

**Why it matters:**
- Monitors user satisfaction in real-time
- Can trigger different response strategies
- Valuable telemetry data

**For our framework:**
```
Add to Goal 11 (Advanced Features):
- User sentiment detection
- Experience feedback telemetry
- Adaptive response based on user mood
```

---

### 5. **Anti-Distillation Protection**

**What Claude Code does:**
- `ANTI_DISTILLATION_CC` flag adds fake tool definitions to API requests
- Doesn't actually exist, purely to contaminate captured traffic
- Prevents competitors from training on API communication data

**Why it matters:**
- Protects intellectual property
- Degrades quality of stolen training data
- Shows production-level thinking about security

**For our framework:**
```
Add to Goal 11 (Advanced Features):
- Optional anti-distillation mode
- Fake tool injection for API traffic
- IP protection strategies
```

---

### 6. **Undercover Mode**

**What Claude Code does:**
- System prompt: "Your commit messages must never contain internal information"
- Cannot mention 'Claude Code', 'Co-Authored-By: Claude'
- Cannot expose internal codenames (Capybara, Tengu, Fennec)
- Allows AI to contribute to open-source without detection

**Why it matters:**
- Real-world use case for stealth mode
- Anthropic uses this internally
- Shows AI is already contributing to OSS projects silently

**For our framework:**
```
Add to Goal 11 (Advanced Features):
- Stealth/undercover mode
- Configurable attribution removal
- Anonymous contribution support
```

---

## 🏗️ Architecture Revelations

### Claude Code is NOT just a chat tool with terminal

It's an **Agent Scheduling Platform** with:

1. **Multi-agent orchestration** (parallel execution, shared cache)
2. **Background daemon** (memory consolidation, auto-dream)
3. **Dynamic configuration** (hierarchical, hot-reload)
4. **Sentiment awareness** (user experience monitoring)
5. **Security features** (anti-distillation, undercover mode)

### Hidden Features Found (Unreleased)

From the leak, 8 unreleased features discovered:

1. **Buddy**: AI companion pet (now released after leak)
2. **Coordinator Mode**: Multi-agent coordinator
3. **UDS Inbox**: Cross-conversation communication
4. **KAIROS**: Background daemon for memory organization
5. **ULTRAPLAN**: Long-term planning (up to 30 minutes)
6. **Daemon Mode**: Continuous background operation
7. **Auto-Dream**: Automatic memory integration
8. **Bridge**: Remotely controllable bridging function

---

## 🎯 Impact on Our Roadmap

### Immediate Changes:

**Goal 2 (Rule Engine)** → Add:
- File-based configuration with hot-reload
- Hierarchical rule system

**Goal 3 (Agent System)** → Add:
- Sub-agent spawning strategies (fork/teammate/worktree)
- Shared cache awareness

**Goal 5 (Execution Engine)** → Add:
- Background processing capability
- Idle detection for auto-consolidation

**Goal 11 (Advanced Features)** → Add:
- Memory consolidation (auto-dream)
- Sentiment detection
- Anti-distillation protection
- Undercover/stealth mode
- Cross-conversation communication

### New Understanding:

Our framework should be thought of as an **Agent Scheduling Platform**, not just an "LLM wrapper" or "agent framework."

Key differentiators:
- ✅ Runtime extensibility (agents, rules, tools)
- ✅ Constraint enforcement (budget, time, topic)
- ✅ **Multi-agent orchestration with cache optimization**
- ✅ **Background memory consolidation**
- ✅ **Dynamic configuration system**

---

## 📚 References

- Source: Claude Code v2.1.88 leaked source (500k lines, 1,900 files)
- Analysis website: https://www.ccleaks.com/
- Original article: https://eu.36kr.com/en/p/3748066073051652
