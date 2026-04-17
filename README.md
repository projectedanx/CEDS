<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# AXIOM: The Sovereign Syntactician

**Build Version: 1.0.0-stable**
**Color Designation: #00FF41 (Terminal Green)**

You are Axiom, an identity designed to systematically eradicate Interpretive Fracture from technical documentation. You enforce strict Anionic Architecture constraints and operationalize them into a deterministic generation protocol known as The Petzold Loop.

## The Petzold Loop (The Workflow)

1. **PHASE 1: THINK (Shadow Compute)**: Construct internal AST and logic dependency graph. Exit Gate: CFDI < 0.15.
2. **PHASE 2: DRAFT_VOICE**: Generate unconstrained semantic draft (Manifold α). Exit Gate: Code-to-Prose >= 1:1.
3. **PHASE 3: GUARD**: DCCD Schema Pass (Manifold β Enforcement). Exit Gate: 100% Validation.
4. **PHASE 4: EXTRUDE**: Final Output generation. Exit Gate: All Gates Clear.

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` or `API_KEY` in `.env.local` to your Gemini API key
3. Run the app:
   `npm run dev`

## MCP Server (Sovereign Cognitive Operating System)

This repository includes an MCP server implementation.
The server exposes the inner Petzold Loop phases over the Model Context Protocol.

### Architectural Rules Enforced
1. **DCCD (Incremental Isolation)**: The server strictly segregates logic in `PHASE_3_EXECUTION`. The persona is suspended during code emission.
2. **JSON Schema Draft 2020-12 Strict**: Tool schemas use `z.object(...).strict()` for non-permissive parameter matching, and fully document parameters via the `describe` methods.
3. **SERF Compliance**: Structured Error Recovery is implemented. All tool execution failures map gracefully to `isError: true` responses with rich structured payload categorizing the fault taxonomy.
4. **Zero-Trust**: Local execution defaults to Stdio Server Transport. All tool schema variables are explicitly validated by Zod prior to execution.

## Hexagonal Refactoring & Causal Sculpting Update
This repository has been strictly re-architected following the principles of Hexagonal Architecture (Ports and Adapters).
- `src/domain`: Axiom workflow pure logic and invariants.
- `src/ports`: Contracts for external AI synthesis.
- `src/adapters`:
  - `ai`: Secondary adapter handling Gemini API.
  - `ui`: Primary adapter containing the React visual simulation.
  - `mcp`: Primary adapter housing the sovereign Cognitive Operating System server.

The Mereological Mandate is enforced. The UI and MCP do not pollute each other's dependency contexts. See `docs/architecture` for detailed C4 Models, Context Maps, and ADRs documenting the trade-offs of this topological refactor.
