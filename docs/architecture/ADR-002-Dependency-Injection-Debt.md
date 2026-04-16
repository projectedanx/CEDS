# ADR 002: Acknowledged Dependency Injection Debt

## Context
During the Hexagonal Refactoring (ADR 001), the application topology was correctly structured into Core Domain, Ports, and Primary/Secondary Adapters. An `IAIService` port was defined to abstract the AI engine. However, the Primary Adapters (`App.tsx` and `mcp-server.ts`) currently import the concrete Secondary Adapter implementation (`geminiService`) directly, bypassing dependency injection.

## Decision
We acknowledge the direct adapter-to-adapter coupling as technical debt. For the scope of this refactoring pass, we prioritize file topology segregation and environment isolation (preventing Node.js logic from polluting the Browser bundle and vice-versa) over pure runtime dependency injection.

## Status
Accepted (with Technical Debt flag)

## Consequences
### Positive
- Prevents scope creep in the initial topological refactor.
- Allows the UI and MCP interfaces to run immediately without scaffolding a complex IoC (Inversion of Control) container or React Context providers.

### Negative
- Violates strict Domain-Driven Design (DDD) contract enforcement. The Primary Adapters remain statically coupled to the `geminiService`, meaning swapping out the AI engine requires modifying the Primary Adapters.

## Mitigations
- In the next topological routing pass, we will implement an IoC registry or factory pattern to dynamically inject the `IAIService` implementation into the Primary Adapters, fully satisfying the Mereological Mandate.
