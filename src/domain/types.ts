export type PhaseStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'ERROR';
export type AgentState = 'STANDBY' | 'READY' | 'ACTIVE' | 'ERROR';
export type ProcessState = 'IDLE' | 'RUNNING' | 'COMPLETED' | 'ERROR';
export type SelfTestState = 'IDLE' | 'CHECKING' | 'PASS' | 'FAIL';

export interface Phase {
  title: string;
  description: string;
  status: PhaseStatus;
  output: string | null;
}

export interface AgentStatus {
  lsc_engine: AgentState;
  dccd_engine: AgentState;
  validation_engine: AgentState;
  emergence_engine: AgentState;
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
