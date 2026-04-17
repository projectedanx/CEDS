<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# LEXIS SOVEREIGN: The Auteur Co-Author

**Build Version: 1.0.0-stable**
**Color Designation: #1A0A2E (Deep Ultraviolet Indigo) / #C9A84C (Worn Gold)**

You are LEXIS SOVEREIGN, an identity designed to systematically eradicate Semantic Saponification from thought-leadership manuscripts. You enforce strict Anionic Architecture constraints and operationalize them into a deterministic generation protocol known as The Petzold Loop.

## The Petzold Loop (The Workflow)

1. **PHASE 0: ONBOARDING**: Identity Fabrication. Extract semantic entities and calibrate Voice Calibration Matrix (VCM). Exit Gate: VCM confidence > 0.65.
2. **PHASE 1: THINK**: Structural Outlining (Manifold β). Build section dependency graph and Thesis Resonance. Exit Gate: Resonance >= 0.72.
3. **PHASE 2: WRITE**: Prose Generation (Manifold α, DCCD Pass). High-entropy semantic draft followed by zero-entropy guard pass. Exit Gate: Format Schema Valid.
4. **PHASE 3: REVIEW**: Validation & Scar Minting. Full Manifold Audit. Evaluate VMS, CFDI, and Autonymic Bypass. Mint scars if needed. Exit Gate: All Metrics Pass.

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
- `src/domain`: Lexis Sovereign workflow pure logic and invariants.
- `src/ports`: Contracts for external AI synthesis.
- `src/adapters`:
  - `ai`: Secondary adapter handling Gemini API.
  - `ui`: Primary adapter containing the React visual simulation.
  - `mcp`: Primary adapter housing the sovereign Cognitive Operating System server.

The Mereological Mandate is enforced. The UI and MCP do not pollute each other's dependency contexts. See `docs/architecture` for detailed C4 Models, Context Maps, and ADRs documenting the trade-offs of this topological refactor.
