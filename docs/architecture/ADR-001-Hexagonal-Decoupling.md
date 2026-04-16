# ADR 001: Hexagonal Decoupling of Domain and Adapters

## Context
The current codebase organizes files into a generic `components` and `services` structure. The `mcp-server.ts` (a Node.js process) and the React UI (a Browser process) both directly depend on `services/geminiService.ts`. This monolithic file structure couples environment-specific execution contexts and risks "Semantic Saponification," where the UI concerns, server concerns, and core epistemic logic bleed into one another.

## Decision
We will refactor the repository to adhere strictly to Hexagonal Architecture (Ports and Adapters).
- `src/domain`: Contains pure TypeScript types, constants, and interface definitions. Zero external dependencies.
- `src/ports`: Defines the contracts that Secondary Adapters must fulfill (e.g., `IAIService`).
- `src/adapters/ui`: Contains the React/Vite application (Primary Adapter).
- `src/adapters/mcp`: Contains the Model Context Protocol server (Primary Adapter).
- `src/adapters/ai`: Contains the Gemini API implementation (Secondary Adapter).

## Status
Accepted

## Consequences

### Positive Trade-offs
1. **Mereological Mandate Maintained**: The UI and MCP Server act as distinct Primary Adapters interacting only through defined boundaries. No transitivity fallacies.
2. **Environment Isolation**: The Node.js context (MCP) and Browser context (React) are structurally segregated, preventing accidental imports of incompatible libraries (e.g., Node `process` in the browser).
3. **Pluggability**: The Gemini service is moved behind a Port, allowing future swaps to local models (e.g., LLaMA) without touching the Core Domain or UI.

### Negative Trade-offs (Aesthetic Tension)
1. **Increased Boilerplate**: Moving from a simple flat structure to a nested `domain/ports/adapters` structure increases the initial cognitive load for new developers navigating the file tree.
2. **Path Complexity**: Managing imports across nested boundaries requires more complex path aliasing in configuration files (`vite.config.ts`, `tsconfig.json`).

## Mitigations
- Use strict path aliases (e.g., `@/domain`) to reduce relative import hell (`../../..`).
- Clear documentation (this ADR and updated README) explaining the *why* behind the topological routing.
