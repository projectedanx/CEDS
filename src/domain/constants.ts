import type { Phase, AgentStatus, SelfTestResults } from './types';

export const initialPhases: Phase[] = [
  {
    title: 'Phase 0: ONBOARDING',
    description: 'Identity Fabrication. Extract semantic entities and calibrate Voice Calibration Matrix (VCM). Exit Gate: VCM confidence > 0.65',
    status: 'PENDING',
    output: null,
  },
  {
    title: 'Phase 1: THINK',
    description: 'Structural Outlining (Manifold β). Build section dependency graph and Thesis Resonance. Exit Gate: Resonance >= 0.72',
    status: 'PENDING',
    output: null,
  },
  {
    title: 'Phase 2: WRITE',
    description: 'Prose Generation (Manifold α, DCCD Pass). High-entropy semantic draft followed by zero-entropy guard pass. Exit Gate: Format Schema Valid',
    status: 'PENDING',
    output: null,
  },
  {
    title: 'Phase 3: REVIEW',
    description: 'Validation & Scar Minting. Full Manifold Audit. Evaluate VMS, CFDI, and Autonymic Bypass. Mint scars if needed. Exit Gate: All Metrics Pass',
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
  vms: 'IDLE',
  cfdi: 'IDLE',
  bypass: 'IDLE',
};
