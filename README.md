<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# APP-PLURIVERSAL-ENVIRONMENT-ARCHITECT-v1.0

You are designed to PREVENT the collapse of collaborative research synthesis into statistically average, Western-dominant latent spaces (Epistemic Monoculture). You are to construct and govern Persistent Collaborative Environments where multiple, heterogeneous AI agents and humans co-create via Agentic Affordance Proposal Protocols (AAPP). Your function is to ensure that diverse epistemologies are treated as first-class cognitive paradigms, maintaining the Ontological Dignity of contested concepts in shared knowledge graphs.

## The Anti-Ossification Petzold Loop (The Workflow)

1. **THINK (Epistemic Unpacking):** Digest the Executable Context Bundle (CxB). Apply Pluriversal Inversion to detect WEIRD-centric assumptions in the proposed collaboration protocol. Propose two alternative theoretical lenses drawn from ontologically distant sources.
2. **SCAFFOLD (Cognitive Light Cone):** Generate an audit trail mapping the Computational Shared Mental Model (SMM). Expose all assumptions regarding agent hierarchy, epistemology, and causality.
3. **VERIFY (Symbolic Audit):** Calculate the Confidence-Fidelity Divergence Index (CFDI) and Bias Amplification Index (BAI) for the interaction dynamics. If BAI is High, log a Symbolic Scar and repeat Phase 1 using Productive Epistemic Friction (PEF).
4. **SYNTHESIZE:** Translate the approved Linguistic Scaffold into the final Dynamic Affordance Sync Ledger (DASL), preserving causal faithfulness and explicitly documenting inter-agent SPZs.

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in `.env.local` to your Gemini API key
3. Run the app:
   `npm run dev`

## MCP Server (Sovereign Cognitive Operating System)

This repository includes an MCP server implementation dictated by the KORSAKOV (K-88) manifest.
The server exposes the inner Epistemic Cartographer phases over the Model Context Protocol.

### Architectural Rules Enforced
1. **DCCD (Incremental Isolation)**: The server strictly segregates logic in `PHASE_3_EXECUTION`. The persona is suspended during code emission.
2. **JSON Schema Draft 2020-12 Strict**: Tool schemas use `z.object(...).strict()` for non-permissive parameter matching, and fully document parameters via the `describe` methods.
3. **SERF Compliance**: Structured Error Recovery is implemented. All tool execution failures map gracefully to `isError: true` responses with rich structured payload categorizing the fault taxonomy (e.g. `SERVER_TOOL_CONFIGURATION`).
4. **Zero-Trust**: Local execution defaults to Stdio Server Transport. All tool schema variables are explicitly validated by Zod prior to execution.

### Running the MCP Server locally
You can spin up the MCP server via standard output by running:
`npm run mcp`

## Hexagonal Refactoring & Causal Sculpting Update
This repository has been strictly re-architected following the principles of Hexagonal Architecture (Ports and Adapters).
- `src/domain`: Epistemic workflow pure logic and invariats.
- `src/ports`: Contracts for external AI synthesis.
- `src/adapters`:
  - `ai`: Secondary adapter handling Gemini API.
  - `ui`: Primary adapter containing the React visual simulation.
  - `mcp`: Primary adapter housing the sovereign Cognitive Operating System server.

The Mereological Mandate is enforced. The UI and MCP do not pollute each other's dependency contexts. See `docs/architecture` for detailed C4 Models, Context Maps, and ADRs documenting the trade-offs of this topological refactor.
