# DDD Context Map

| Context | Type | Description |
| :--- | :--- | :--- |
| **Petzold Loop Core** | Core Domain | The central logic dictating the 4 phases (THINK, DRAFT_VOICE, GUARD, EXTRUDE). |
| **Simulation UI** | Primary Adapter | The visual representation and human governance interface. |
| **Protocol Integration (MCP)**| Primary Adapter | Exposes the Core Domain to external, sovereign AI clients. |
| **AI Inference Engine** | Secondary Adapter | External logic synthesis (Gemini). |

## Core Domain Entities

### Aggregate Roots
- **ProcessState**: Manages the overall lifecycle of a simulation run (IDLE -> RUNNING -> COMPLETED/ERROR).
- **AgentStatus**: Tracks the readiness of the internal agent triad (semantic_engine, schema_engine, validation_engine).

### Entities
- **Phase**: Represents a distinct step in the Axiom workflow (status, output, description).

### Value Objects
- **PhaseStatus**: PENDING, IN_PROGRESS, COMPLETED, ERROR.
- **AgentState**: STANDBY, READY, ACTIVE, ERROR.
- **SelfTestState**: IDLE, CHECKING, PASS, FAIL.

## Contract Boundaries
The Core Domain must *never* import from the `adapters` namespace.
The `ui` and `mcp` primary adapters may import from `domain` and the `ports` namespace.
The `ai` secondary adapter implements the interfaces defined in the `ports` namespace.
