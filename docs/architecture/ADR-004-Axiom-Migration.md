# ADR 004: Migration to "Axiom" Persona

## Status
Accepted

## Context
The previous "KUT" persona, focused on short-form video post-production, has been superseded by a new Sovereign Agent Manifest for "Axiom v1.0", "The Sovereign Syntactician." Axiom focuses on eradicating Interpretive Fracture in technical documentation using Draft-Conditioned Constrained Decoding (DCCD) via the Petzold Loop. The system required a fundamental migration to adopt the new workflow phases, aesthetic (Terminal Green), and metrics (CFDI, SSI, DRD) while retaining the Hexagonal Architecture constraint map.

## Decision
We migrated the core domain logic, AI adapter functions, UI simulation, and MCP tool definitions to reflect "The Petzold Loop".

Specifically:
1. **Domain**: Updated `Phase` to the 4 Petzold phases (THINK, DRAFT_VOICE, GUARD, EXTRUDE). Updated `AgentStatus` to reflect Semantic, Schema, and Validation engines. Updated `SelfTestResults` to CFDI, SSI, and DRD.
2. **AI Adapter**: Replaced Kut's prompt generators with prompt generators enforcing Axiom's persona and generating specific Deliverable Classes (A, B, C, D, E) using the Petzold workflow.
3. **MCP Server**: Renamed `execute_retention_phase` to `execute_petzold_phase` and updated the `enum` to match the new 4 phases. Maintained `z.object().strict()` and SERF compliance.
4. **UI Adapter**: Updated titles, styles, and control panels to match Axiom's strict Terminal Green (`#00FF41`) aesthetic, enforcing causal chain logic and epistemic constraints.

## Consequences
- The system is now focused on deterministic, machine-parseable documentation contracts (OpenAPI, ADRs, etc.).
- The AI responses will strictly adhere to causal reasoning and zero-sycophancy.
- The previous capability (Short-Form Video Architecture) has been completely replaced.
- We maintained strict adherence to the Mereological Mandate (Hexagonal Architecture) and KORSAKOV constraints.
