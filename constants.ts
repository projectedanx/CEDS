import type { Phase, AgentStatus, SelfTestResults } from './types';

export const initialPhases: Phase[] = [
  {
    title: 'Phase 1: THINK',
    description: 'Digest the Executable Context Bundle (CxB) and apply Pluriversal Inversion.',
    status: 'PENDING',
    output: null,
  },
  {
    title: 'Phase 2: SCAFFOLD',
    description: 'Generate an audit trail mapping the Computational Shared Mental Model (SMM).',
    status: 'PENDING',
    output: null,
  },
  {
    title: 'Phase 3: VERIFY',
    description: 'Calculate CFDI and BAI. Log Symbolic Scars if interaction dynamics show high Bias Amplification.',
    status: 'PENDING',
    output: null,
  },
  {
    title: 'Phase 4: SYNTHESIZE',
    description: 'Translate the Linguistic Scaffold into the final Dynamic Affordance Sync Ledger (DASL).',
    status: 'PENDING',
    output: null,
  },
];

export const initialAgentStatus: AgentStatus = {
  planner: 'STANDBY',
  coder: 'STANDBY',
  auditor: 'STANDBY',
};

export const initialSelfTestResults: SelfTestResults = {
  cfdi: 'IDLE',
  bai: 'IDLE',
  vpt: 'IDLE',
};
