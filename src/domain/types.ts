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
  audio_engine: AgentState;
  visual_engine: AgentState;
  compliance_engine: AgentState;
}

export interface SelfTestResults {
  daq: SelfTestState;
  cpm: SelfTestState;
  lufs: SelfTestState;
}
