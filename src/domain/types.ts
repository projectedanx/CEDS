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
  semantic_engine: AgentState;
  schema_engine: AgentState;
  validation_engine: AgentState;
}

export interface SelfTestResults {
  vms: SelfTestState;
  cfdi: SelfTestState;
  bypass: SelfTestState;
}
