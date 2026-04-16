# DDD Context Map

| Context | Type | Description |
| :--- | :--- | :--- |
| **Epistemic Workflow Core** | Core Domain | The central logic dictating the Pluriversal Inversion phases (THINK, SCAFFOLD, VERIFY, SYNTHESIZE, REFLEXIVE_CHECK). |
| **Simulation UI** | Primary Adapter | The visual representation and human governance interface. |
| **Protocol Integration (MCP)**| Primary Adapter | Exposes the Core Domain to external, sovereign AI clients. |
| **AI Inference Engine** | Secondary Adapter | External logic synthesis (Gemini). |

## Core Domain Entities

### Aggregate Roots
- **ProcessState**: Manages the overall lifecycle of a simulation run (IDLE -> RUNNING -> COMPLETED/ERROR).
- **AgentStatus**: Tracks the readiness of the internal agent triad (Planner, Coder, Auditor).

### Entities
- **Phase**: Represents a distinct step in the epistemic workflow (status, output, description).

### Value Objects
- **PhaseStatus**: PENDING, IN_PROGRESS, COMPLETED, ERROR.
- **AgentState**: STANDBY, READY, ACTIVE, ERROR.
- **SelfTestState**: IDLE, CHECKING, PASS, FAIL.

## Contract Boundaries
The Core Domain must *never* import from the `adapters` namespace.
The `ui` and `mcp` primary adapters may import from `domain` and the `ports` namespace.
The `ai` secondary adapter implements the interfaces defined in the `ports` namespace.
