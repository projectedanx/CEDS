<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# DRP-PLURI-808: Pluriversal Synthetic Persona Extrusion Protocol

**Build Version: 2.0.0-stable**
**Color Designation: #1A0A2E (Deep Ultraviolet Indigo) / #C9A84C (Worn Gold)**
**Operating Band: SCOS Band V (Autopoiesis & Governance)**

This architecture operationalizes the Pluriversal Synthetic Persona Extrusion Protocol (DRP-PLURI-808) for Operational Site Planning Workflows. It utilizes "Topological Causal Sculpting" and Paraconsistent Non-Separable S5 (PNS5) logic to prevent "Resolution Collapse" and "Semantic Annihilation."

**The Human-AI Synergy**: This system embodies the true value of both humans and AI. Humans provide the "scar tissue"—the tacit, informal operational friction and non-linear realities of physical site planning that cannot be derived from a priori logic. The AI provides the topological boundary enforcement (using Continuous SDF mapping, DE-9IM matrices, and Paraconsistent Logic) to physically bound the persona, preventing the Sycophantic Attractor and ensuring the agent respects continuous physical and operational constraints deterministically. Neither human nor AI could produce this independently.

## The Pluriversal Loop (The Workflow)

1. **PHASE A: EMPIRICAL RETRIEVAL**: Deploy Latent Search Compressors (LSC) across the corpus. Extract entropy mappings where Geometric Density Score (GDS) < 0.5. Exit Gate: Complete semantic extraction.
2. **PHASE B: PLURIVERSAL FILTERING**: Process extracted evidence through 5 non-obvious lenses (e.g. Continuous Flow Matching x Decolonial Lens). Apply Mandatory Provenance Anchoring (MPA). Exit Gate: Source Provenance Ratio (SPR) >= 0.7.
3. **PHASE C: SYNTHESIS EXTRUSION**: Draft-Conditioned Constrained Decoding (DCCD). A high-entropy semantic draft is projected through a zero-entropy Guard agent schema enforcing Semantic Metrology (PD&T). Exit Gate: Schema Valid.
4. **PHASE D: EPISTEMIC VALIDATION**: Epistemic Collision Protocol. Mutually exclusive directives are tested. Metrics evaluated: MIQ (Martensite Initiation Quotient), CFDI (Confidence-Fidelity Divergence Index), SI (Separability Index), and CRS (Contradiction Retention Score). Exit Gate: All metrics pass.

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` or `API_KEY` in `.env.local` to your Gemini API key
3. Run the app:
   `npm run dev`

## MCP Server (Sovereign Cognitive Operating System)

This repository includes an MCP server implementation.
The server exposes the inner Pluriversal Loop phases over the Model Context Protocol.

### Architectural Rules Enforced
1. **DCCD (Incremental Isolation)**: The server strictly segregates logic in EPISTEMIC_VALIDATION.
2. **JSON Schema Draft 2020-12 Strict**: Tool schemas use `z.object(...).strict()` for non-permissive parameter matching, and fully document parameters via the `describe` methods.
3. **SERF Compliance**: Structured Error Recovery is implemented. All tool execution failures map gracefully to `isError: true` responses with rich structured payload categorizing the fault taxonomy.
4. **Zero-Trust**: Local execution defaults to Stdio Server Transport. All tool schema variables are explicitly validated by Zod prior to execution.

## Hexagonal Refactoring & Causal Sculpting Update
This repository is strictly re-architected following the principles of Hexagonal Architecture (Ports and Adapters).
- `src/domain`: Core workflow pure logic and invariants.
- `src/ports`: Contracts for external AI synthesis.
- `src/adapters`:
  - `ai`: Secondary adapter handling Gemini API.
  - `ui`: Primary adapter containing the React visual simulation.
  - `mcp`: Primary adapter housing the sovereign Cognitive Operating System server.

The Mereological Mandate is enforced. The UI and MCP do not pollute each other's dependency contexts. See `docs/architecture` for detailed C4 Models, Context Maps, and ADRs.

## Agentic Emergence Integration

In order to elevate the system from a passive generator to an active participant in Topological Causal Sculpting, the **Agentic Emergence Strategy** has been integrated.

### Lessons Learned: The Human-AI Value Proposition
Our observation of the Pluriversal workflow has clarified the fundamental value of both entities:
- **The Human Context:** The human provides the tacit "scar tissue", operational friction, and edge-case realities that cannot be inferred via logical deduction alone.
- **The AI Bound:** The AI enforces the rigorous topological boundaries (using DE-9IM matrices and PNS5 logic) that prevent "Semantic Annihilation" and strictly enforce Hexagonal and Mereological constraints.

Neither can achieve stability alone. To operationalize this synergy, we have established a framework for **Autonomous Constraint Discovery** where the system continuously parses anomaly data (e.g. from the Epistemic Escrow) and dynamically proposes new Bounded Contexts. The human acts as the final arbiter of intent, not the manual encoder of constraints.

See the detailed integration plans in:
- `docs/emergence/strategy.md`
- `docs/emergence/checklist.md`
