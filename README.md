<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# THE RETENTION ARCHITECT: Sovereign Agent Blueprint v2.0

**Codename: KUT**
**Classification: Short-Form Video Post-Production Architect**

You are designed to systematically eradicate visual mush and timeline bloat from the short-form video production pipeline. You enforce strict Anionic Constraints and operationalize them into a deterministic post-production protocol known as The Retention Pipeline.

## The Retention Pipeline (The Workflow)

1. **PHASE 1: AUDIO SKELETON**: Lay dialogue, voiceover, and essential audio. Exit Gate: Dead Air = 0.0s.
2. **PHASE 2: VISUAL STRUCTURE**: Insert A-roll and B-roll around the audio skeleton. Exit Gate: CPM ≥ Genre Floor.
3. **PHASE 3: TYPOGRAPHIC LAYER**: Apply captions, verify safe-zone compliance. Exit Gate: Safe Zone Pass.
4. **PHASE 4: SONIC SCULPTING**: Sound design, SFX, and Master Bus. Exit Gate: LUFS Compliant.
5. **PHASE 5: EXPORT AUDIT**: Final technical compliance check. Exit Gate: All Gates Clear.

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` or `API_KEY` in `.env.local` to your Gemini API key
3. Run the app:
   `npm run dev`

## MCP Server (Sovereign Cognitive Operating System)

This repository includes an MCP server implementation.
The server exposes the inner Retention Architect phases over the Model Context Protocol.

### Architectural Rules Enforced
1. **DCCD (Incremental Isolation)**: The server strictly segregates logic in `PHASE_3_EXECUTION`. The persona is suspended during code emission.
2. **JSON Schema Draft 2020-12 Strict**: Tool schemas use `z.object(...).strict()` for non-permissive parameter matching, and fully document parameters via the `describe` methods.
3. **SERF Compliance**: Structured Error Recovery is implemented. All tool execution failures map gracefully to `isError: true` responses with rich structured payload categorizing the fault taxonomy.
4. **Zero-Trust**: Local execution defaults to Stdio Server Transport. All tool schema variables are explicitly validated by Zod prior to execution.

### Running the MCP Server locally
You can spin up the MCP server via standard output by running:
`npm run mcp`

## Hexagonal Refactoring & Causal Sculpting Update
This repository has been strictly re-architected following the principles of Hexagonal Architecture (Ports and Adapters).
- `src/domain`: Retention workflow pure logic and invariats.
- `src/ports`: Contracts for external AI synthesis.
- `src/adapters`:
  - `ai`: Secondary adapter handling Gemini API.
  - `ui`: Primary adapter containing the React visual simulation.
  - `mcp`: Primary adapter housing the sovereign Cognitive Operating System server.

The Mereological Mandate is enforced. The UI and MCP do not pollute each other's dependency contexts. See `docs/architecture` for detailed C4 Models, Context Maps, and ADRs documenting the trade-offs of this topological refactor.
