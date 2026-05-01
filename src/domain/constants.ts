import type { Phase, AgentStatus, SelfTestResults } from './types';

export const initialPhases: Phase[] = [
  {
    title: 'Phase A: EMPIRICAL RETRIEVAL',
    description: 'Empirical Retrieval and Entropy Mapping. Deploy LSC across corpus. Restriction: GDS < 0.5. TCO bounded at $850/cycle. Exit Gate: Complete semantic extraction.',
    status: 'PENDING',
    output: null,
  },
  {
    title: 'Phase B: PLURIVERSAL FILTERING',
    description: 'Evidence Extraction and Filtering. Process data through 5 non-obvious lenses. Exit Gate: SPR >= 0.7, otherwise Escrow.',
    status: 'PENDING',
    output: null,
  },
  {
    title: 'Phase C: SYNTHESIS EXTRUSION',
    description: 'Draft-Then-Guard (DCCD). High-entropy semantic draft -> Guard agent schema pass (PD&T). Exit Gate: Schema Valid.',
    status: 'PENDING',
    output: null,
  },
  {
    title: 'Phase D: EPISTEMIC VALIDATION',
    description: 'Epistemic Collision Protocol. Mutually exclusive directives tested. Exit Gate: All metrics (MIQ, CFDI, SI, CRS) pass.',
    status: 'PENDING',
    output: null,
  },
];

export const initialAgentStatus: AgentStatus = {
  lsc_engine: 'STANDBY',
  dccd_engine: 'STANDBY',
  validation_engine: 'STANDBY',
};

export const initialSelfTestResults: SelfTestResults = {
  miq: 'IDLE',
  cfdi: 'IDLE',
  si: 'IDLE',
  crs: 'IDLE',
};
