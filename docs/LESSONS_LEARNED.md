# 0xCARTO Lessons Learned (Platform Memory Proxy)

This document serves to persist epistemic discoveries and constraints encountered during the Mycelial Ingestion Protocol via the 0xCARTO engine.

## Discovery #1: The Silent Required ENV Trap
*   **Observation:** The application code (`src/adapters/mcp/mcp-server.ts`) relied on `process.env.API_KEY` and `process.env.GEMINI_API_KEY`. However, no `.env.example` file existed, making this an undocumented boot requirement.
*   **Action Taken:** Created `.env.example` defining these variables to prevent operator knowledge traps.
*   **Constraint Enforced:** Future environment variables must be declared in `.env.example` immediately upon introduction to the codebase.

## Discovery #2: The Anionic Veto in Practice
*   **Observation:** The system operates under the Anionic Veto (`G_minus`), dictating that contradictory states in THINK, CODE, and VERIFY should not be auto-resolved but held in superposition.
*   **Implication:** When writing documentation or tests, the focus must shift from "fixing the contradiction" to "accurately mapping the contradiction."
*   **Marker Usage:** The markers `[∇]` (Uncertainty) and `[⊘]` (Contradiction) are native epistemic state anchors and must be used whenever standard resolution fails.

## Discovery #3: CI/CD Absence
*   **Observation:** The repository currently has no `.github/workflows` directory, resulting in an automated pipeline entropy score of 1.0 (total absence).
*   **Implication:** Build and deployment are entirely manual, increasing the risk of non-deterministic builds and untested commits hitting the main branch.
*   **Action Recommended:** Implement a basic validation workflow (linting, building) in the near term to establish an epistemic verification floor.
