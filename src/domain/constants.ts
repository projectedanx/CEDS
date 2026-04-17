import type { Phase, AgentStatus, SelfTestResults } from './types';

export const initialPhases: Phase[] = [
  {
    title: 'Phase 1: THINK',
    description: 'Shadow Compute. Construct internal AST and logic dependency graph. Exit Gate: CFDI < 0.15',
    status: 'PENDING',
    output: null,
  },
  {
    title: 'Phase 2: DRAFT_VOICE',
    description: 'Voice Injection (Axiom Persona Active). Generate unconstrained semantic draft (Manifold α). Exit Gate: Code-to-Prose >= 1:1',
    status: 'PENDING',
    output: null,
  },
  {
    title: 'Phase 3: GUARD',
    description: 'DCCD Schema Pass (Manifold β Enforcement). Validate DFA, Schema, and AutonymicIsolate. Exit Gate: 100% Validation',
    status: 'PENDING',
    output: null,
  },
  {
    title: 'Phase 4: EXTRUDE',
    description: 'Final Output generation. Assemble validation manifest. Exit Gate: All Gates Clear',
    status: 'PENDING',
    output: null,
  },
];

export const initialAgentStatus: AgentStatus = {
  semantic_engine: 'STANDBY',
  schema_engine: 'STANDBY',
  validation_engine: 'STANDBY',
};

export const initialSelfTestResults: SelfTestResults = {
  cfdi: 'IDLE',
  ssi: 'IDLE',
  drd: 'IDLE',
};
