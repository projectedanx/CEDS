# C4 Model Blueprint

## Context (Level 1)
```mermaid
C4Context
  title System Context diagram for CognitiveLock Emergent Design Simulator

  Person(user, "Meta-Architect", "A researcher or engineer observing and governing the simulation.")
  System(cxl, "CognitiveLock Simulator", "Provides collaborative research simulation and epistemic cartography.")
  System_Ext(gemini, "Gemini AI API", "Provides LLM reasoning for the Pluriversal Inversion workflow.")

  Rel(user, cxl, "Governs & Observes", "HTTPS")
  Rel(cxl, gemini, "Queries for Synthesis", "HTTPS/API")
```

## Container (Level 2)
```mermaid
C4Container
  title Container diagram for CognitiveLock Simulator

  Person(user, "Meta-Architect", "Governs the simulation")

  System_Boundary(cxl, "CognitiveLock Simulator") {
    Container(ui, "React UI", "React/Vite", "Browser-based interface for visualizing the epistemic workflow.")
    Container(mcp, "MCP Server", "Node.js", "Model Context Protocol server for exposing logic to external AI systems.")
    Container(domain, "Core Domain", "TypeScript", "Pure business logic, phase definitions, and invariant calculations.")
  }

  System_Ext(gemini, "Gemini AI API", "Google GenAI")

  Rel(user, ui, "Interacts", "HTTPS")
  Rel(user, mcp, "Executes via MCP Client", "Stdio")

  Rel(ui, domain, "Uses", "Import")
  Rel(mcp, domain, "Uses", "Import")

  Rel(ui, gemini, "Calls via API Service", "HTTPS")
  Rel(mcp, gemini, "Calls via API Service", "HTTPS")
```

## Component (Level 3)
```mermaid
C4Component
  title Component diagram for CognitiveLock Simulator (Hexagonal Architecture)

  Container_Boundary(cxl, "CognitiveLock Simulator") {
    Component(ui_adapter, "UI Adapter", "React", "Primary Adapter: React components (App, ControlPanel, etc.)")
    Component(mcp_adapter, "MCP Adapter", "TypeScript", "Primary Adapter: Expresses domain through MCP Tool schema")

    Component(domain_logic, "Domain Logic", "TypeScript", "Hexagon Core: Types, Constants, Phase workflows")
    Component(ai_port, "AI Service Port", "TypeScript Interface", "Secondary Port: Interface for AI generation logic")

    Component(gemini_adapter, "Gemini Adapter", "TypeScript", "Secondary Adapter: Implements AI Service Port using @google/genai")
  }

  System_Ext(gemini, "Gemini AI API", "Google GenAI")

  Rel(ui_adapter, domain_logic, "Executes workflows", "Import")
  Rel(mcp_adapter, domain_logic, "Executes workflows", "Import")

  Rel(ui_adapter, ai_port, "Calls", "Interface")
  Rel(mcp_adapter, ai_port, "Calls", "Interface")

  Rel(gemini_adapter, ai_port, "Implements", "TypeScript")
  Rel(gemini_adapter, gemini, "Fetches", "HTTPS")
```
