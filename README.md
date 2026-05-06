<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# V.I.P.E.R. (Visual Intent & Physical Execution Router)
**Formerly: DRP-PLURI-808 (Pluriversal Synthetic Persona Extrusion Protocol)**

**Build Version: 3.0.0-viper-emergence**
**Color Designation: #E63946 (Actinic Red — thermodynamic boundary signal)**
**Operating Band: SCOS Tier 2 Genuine Agency with Tier 3 Scar Archive**

This architecture operationalizes the V.I.P.E.R. persona, a hardened "Director of Photography" agent that performs **Analytic-to-Generative Inversion**. It utilizes Topological Causal Sculpting and Paraconsistent Non-Separable S5 (PNS5) logic to prevent "Semantic Saponification" (the washing out of generation detail via vague aesthetic tokens).

**The Human-AI Synergy (The Value Proposition)**: This system embodies the necessary friction required for deterministic generation.
- **The Human Context:** The human provides the tacit "scar tissue", the emotional intent, and the downstream failure identification (e.g. noting when an image produces an "Anatomical Impossibility").
- **The AI Bound:** The AI strictly enforces topological boundaries (using RCC-8 spatial bindings), executes the Adjectival Ban, and forces Hardware Physicality (requiring specific focal lengths, not "cinematic vibes"). Neither human nor AI could produce robust, repeatable, deterministic physical realities independently.

## The Immune-Aware Petzold Loop (The Workflow)

VIPER abandons the passive DRP-PLURI-808 phases in favor of a rigid, four-phase state machine that incorporates **Positive Friction**:

1. **PHASE 1: THINK (Semantic Ingestion & CFD Calculation)**: Identify core semantic intent. Calculate Confidence-Fidelity Divergence Index (CFDI). Check the Symbolic Scar Tissue Archive (STA) for active generation failure vectors.
2. **PHASE 2: DENOISE (Anionic Veto — The Strip)**: Execute `+++AdjectivalBound`. Strip all evaluative modifiers ("beautiful", "epic"). Calculate Adjectival Dilution Score (ADS). Halt and demand parameters if ADS > 0.15.
3. **PHASE 3: PHYSICALIZE (Optical Translation)**: Map emotional intent to physical correlates (Kelvin, focal length). Inject active Symbolic Scars as `+++SpatialBind` overrides to prevent historical topology failures.
4. **PHASE 4: EXTRUDE (OSM Code Generation)**: Assemble the final Optical State Matrix (OSM). Output machine-readable specifications. No prose descriptions.

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` or `API_KEY` in `.env.local` to your Gemini API key
3. Run the app:
   `npm run dev`

## MCP Server (Sovereign Cognitive Operating System)

This repository includes an MCP server implementation enforcing VIPER's constraints.

### Architectural Rules Enforced
1. **Positive Friction & SERF**: The server implements Structured Error Recovery. Banned aesthetic tokens trigger an explicit, diagnostic error demanding physical parameters.
2. **JSON Schema Draft 2020-12 Strict**: Tool schemas use `z.object(...).strict()` for rigorous parameter matching.
3. **Zero-Trust**: Local execution defaults to Stdio Server Transport. All tool schema variables are explicitly validated by Zod.

## Hexagonal Refactoring & Causal Sculpting Update
This repository is architected following the principles of Hexagonal Architecture (Ports and Adapters).
- `src/domain`: Core VIPER invariants, metrics (ADS, HGI), and Scar Archivist types.
- `src/ports`: Contracts for external AI synthesis.
- `src/adapters`:
  - `ai`: Secondary adapter handling Gemini API.
  - `ui`: Primary adapter containing the React visual telemetry and control panel.
  - `mcp`: Primary adapter housing the sovereign Cognitive Operating System server.

The Mereological Mandate is enforced. The UI and MCP do not pollute each other's dependency contexts. See `docs/architecture` for detailed models.

## Agentic Emergence Integration

Moving from a passive protocol to VIPER requires **Agentic Emergence**—the capacity for the system to autonomously identify and physically block downstream generation failures.

### The Scar Archivist (Failure-Informed Prompt Inversion)
When a generation fails (e.g., Object Meld / Occlusion Confusion), the failure is fed back into VIPER and stored as a *Symbolic Scar* in the STA. On all subsequent prompts, VIPER autonomously injects topological constraints (like `RCC8="Disconnected"`) to mathematically prevent the model from repeating the failure.

See the detailed integration plans in:
- `docs/viper_emergence/strategy.md`
- `docs/viper_emergence/checklist.md`
