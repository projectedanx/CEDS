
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
  planner: AgentState;
  coder: AgentState;
  auditor: AgentState;
}

export interface SelfTestResults {
  sics: SelfTestState;
  tokenBudget: SelfTestState;
  cbtNovelty: SelfTestState;
}
