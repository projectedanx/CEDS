import type { Phase, AgentStatus, SelfTestResults, ScarArchive } from './types';

export const initialPhases: Phase[] = [
  {
    title: 'Phase A: THINK',
    description: 'Ingest prompt, calculate CFDI, check STA for scars.',
    status: 'PENDING',
    output: null,
  },
  {
    title: 'Phase B: DENOISE',
    description: 'Strip evaluative modifiers, reject vibe tokens, calculate ADS. If ADS > 0.15, trigger +++EpistemicEscrow.',
    status: 'PENDING',
    output: null,
  },
  {
    title: 'Phase C: PHYSICALIZE',
    description: 'Map stripped intent to optical parameters (Kelvin, focal length, etc.), inject RCC-8 +++SpatialBind overrides from STA.',
    status: 'PENDING',
    output: null,
  },
  {
    title: 'Phase D: EXTRUDE',
    description: 'Assemble the final Optical State Matrix (OSM) code generation block.',
    status: 'PENDING',
    output: null,
  },
];

export const initialAgentStatus: AgentStatus = {
  lsc_engine: 'STANDBY',
  dccd_engine: 'STANDBY',
  validation_engine: 'STANDBY',
  emergence_engine: 'STANDBY',
};

export const initialSelfTestResults: SelfTestResults = {
  miq: 'IDLE',
  cfdi: 'IDLE',
  si: 'IDLE',
  crs: 'IDLE',
  ads: 'IDLE',
  hgi: 'IDLE',
  scr: 'IDLE',
};

export const initialScarArchive: ScarArchive = [];
