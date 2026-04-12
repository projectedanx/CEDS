
import type { Phase, AgentStatus, SelfTestResults } from './types';

export const initialPhases: Phase[] = [
  {
    title: 'Phase 1: PLAN',
    description: 'Architect generates the optimal resource allocation strategy (Budget Opti).',
    status: 'PENDING',
    output: null,
  },
  {
    title: 'Phase 2: WRITE',
    description: 'Architect performs Conceptual Blending synthesis using principles of Algorithmic Immunity and Urban Planning.',
    status: 'PENDING',
    output: null,
  },
  {
    title: 'Phase 3: CODE',
    description: 'Coder translates the fusion output into an executable deployment schema (Cognitive Lock enforcement).',
    status: 'PENDING',
    output: null,
  },
  {
    title: 'Phase 4: AUDIT',
    description: 'Auditor verifies output against all SICs and logs CFD/SDS metrics to the Symbolic Scar Archive.',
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
  sics: 'IDLE',
  tokenBudget: 'IDLE',
  cbtNovelty: 'IDLE',
};
