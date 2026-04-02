# Contributing to GiJ

Thank you for your interest in contributing to GiJ (Agent Scheduling Platform)!

## Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/ArinPrajapati/GiJ.git
   cd GiJ
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Build the project**
   ```bash
   npm run build
   ```

4. **Run tests**
   ```bash
   npm test
   ```

5. **Lint and format**
   ```bash
   npm run lint
   npm run format
   ```

## Project Structure

```
GiJ/
├── src/
│   ├── core/          # Core interfaces and types
│   ├── llm/           # LLM factory library
│   ├── agents/        # Agent implementations (Goal 3)
│   ├── rules/         # Rule engine (Goal 2)
│   ├── tools/         # Tool system (Goal 7)
│   ├── providers/     # Provider layer (Goal 6)
│   └── runtime/       # Execution engine (Goal 5)
├── tests/             # Test files
└── docs/              # Documentation
```

## Development Workflow

1. Create a feature branch from `main`
2. Make your changes
3. Run tests and ensure they pass
4. Run linting and formatting
5. Commit with a descriptive message
6. Push and create a pull request

## Commit Message Format

We follow conventional commits:

```
feat: add new feature
fix: bug fix
docs: documentation changes
test: add or update tests
refactor: code refactoring
chore: maintenance tasks
```

## Code Style

- We use ESLint and Prettier for code quality
- Run `npm run format` before committing
- Ensure `npm run lint` passes

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## Questions?

Open an issue or start a discussion on GitHub.
