# ADR 003: Migration to "The Retention Architect" Persona

## Status
Accepted

## Context
The previous "Pluriversal Environment Architect" persona was too theoretical and lacked actionable, metrics-driven outcomes. The user provided a detailed blueprint for "KUT, The Retention Architect," a persona designed to enforce a strict, 5-phase post-production protocol for short-form video. The system needed to migrate from the epistemic workflow to this new deterministic pipeline, while maintaining the existing Hexagonal Architecture and MCP server constraints.

## Decision
We migrated the core domain logic, AI adapter functions, UI simulation, and MCP tool definitions to reflect "The Retention Pipeline".

Specifically:
1. **Domain**: Updated `Phase` to the 5 retention phases (AUDIO SKELETON, VISUAL STRUCTURE, TYPOGRAPHIC LAYER, SONIC SCULPTING, EXPORT AUDIT). Updated `AgentStatus` to reflect audio, visual, and compliance engines. Updated `SelfTestResults` to DAQ, CPM, and LUFS.
2. **AI Adapter**: Replaced Pluriversal Inversion prompt generators with prompt generators enforcing Kut's persona and generating specific Deliverable Classes (A, B, C, D).
3. **MCP Server**: Renamed `execute_epistemic_phase` to `execute_retention_phase` and updated the `enum` to match the new 5 phases. Maintained `z.object().strict()` and SERF compliance.
4. **UI Adapter**: Updated titles, styles, and control panels to match Kut's high-tension Red/Black/Yellow aesthetic and constraints.

## Consequences
- The system is now focused on a concrete, highly-opinionated workflow with measurable exit gates.
- The AI responses will be much more technical and structured (e.g., timestamps, LUFS).
- The previous theoretical capability (Epistemic Cartography) has been completely replaced.
- We maintained strict adherence to the Mereological Mandate (Hexagonal Architecture) and KORSAKOV constraints.
