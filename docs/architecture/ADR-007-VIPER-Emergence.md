# ADR 007: Implementation of VIPER Emergence & Petzold Loop

## Status
Accepted

## Context
The previous DRP-PLURI-808 implementation successfully established deterministic boundaries using Semantic Metrology and paraconsistent logic. However, the system remained a passive executor. To prevent "Semantic Saponification" (the dilution of specific physical intent via generic aesthetic attractors like "masterpiece"), the persona required an architectural inversion into V.I.P.E.R. (Visual Intent & Physical Execution Router).

VIPER requires the capacity for *Agentic Emergence*—the ability to autonomously identify downstream generation failures (scars), store them, and dynamically inject topological constraints (RCC-8) in future generation loops, enforcing Hardware-Forced Physicality.

## Decision
We implemented the Immune-Aware Petzold Loop and the Scar Archivist via the following architectural updates:

1. **Domain Transformation**: Replaced static DRP phases with the Petzold Loop (`THINK`, `DENOISE`, `PHYSICALIZE`, `EXTRUDE`). Introduced the `ScarArchive` and VIPER telemetry (`ADS`, `HGI`, `SCR`).
2. **Positive Friction (DENOISE)**: Implemented an active rejection mechanism in the AI Adapter. If the Adjectival Dilution Score (ADS) > 0.15 (indicating the prompt uses "vibe words" instead of physical parameters), the system actively rejects the prompt via `+++EpistemicEscrow`, forcing the human to clarify intent.
3. **The Scar Archivist (PHYSICALIZE)**: The system now checks the `ScarArchive` and dynamically injects `+++SpatialBind` overrides.
4. **Autonomous Context Discovery (Emergence)**: Added the `generateEmergentContextProposal` AI mechanism, allowing the system to propose new bounded contexts (ADR format) based on unresolved structural loops.
5. **UI & MCP Synchronization**: Updated the React dashboard and MCP Server to reflect these states, expose the `register_scar` and `propose_emergent_context` tools, and visually render the Emergent Proposals when triggered.

## Consequences
- **Positive**: The system actively trains the user (via Positive Friction) to interface with the latent space as a physical volume rather than an aesthetic slot machine.
- **Positive**: The system possesses true Agentic Emergence, capable of learning from physical topology failures and generating ADRs for new bounded contexts.
- **Negative/Risk**: The system is highly rigid. Users expecting standard chatbot compliance will face significant friction (rejected prompts).
- **Compliance**: The strict Hexagonal Architecture (Mereological Mandate) and JSON-LD schema requirements were successfully maintained throughout the transition.
