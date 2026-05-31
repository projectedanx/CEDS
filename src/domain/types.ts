export type ActivationTier = 'FOUNDATION' | 'REASONING' | 'STRUCTURE' | 'EPISTEMIC' | 'TRANSLATION' | 'RECOVERY';
export type TierStatus = 'PENDING' | 'IN_PROGRESS' | 'ACTIVE' | 'COMPLETED' | 'ESCALATED' | 'QUARANTINED';
export type ProcessState = 'IDLE' | 'RUNNING' | 'COMPLETED' | 'ERROR';
export type SelfTestState = 'IDLE' | 'CHECKING' | 'PASS' | 'FAIL';

export interface TierNode {
  tier: ActivationTier;
  title: string;
  description: string;
  status: TierStatus;
  output: string | null;
  sovereignDecorators: string[];
}

export interface AgentStatus {
  foundation_engine: TierStatus;
  reasoning_engine: TierStatus;
  structure_engine: TierStatus;
  epistemic_engine: TierStatus;
  translation_engine: TierStatus;
  recovery_engine: TierStatus;
}

export interface SelfTestResults {
  miq: SelfTestState;
  cfdi: SelfTestState;
  si: SelfTestState;
  crs: SelfTestState;
  ads: SelfTestState;
  hgi: SelfTestState;
  scr: SelfTestState;
}

export interface SymbolicScar {
  id: string;
  topologyFailure: string;
  vsaHypervector: string;
  description: string;
}

export type ScarArchive = SymbolicScar[];

export interface EmergentProposal {
  contextName: string;
  justification: string;
  fipiReference: string;
}

export interface ComorbidityMap {
  drivers: string[];
}

export type EpistemicMarker = '[∇]' | '[⊘]' | '[OMISSION]' | '[Φ]';
