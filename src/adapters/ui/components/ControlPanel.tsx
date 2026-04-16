import React from 'react';
import type { AgentStatus, AgentState } from '../../../domain/types';

const StatusIndicator: React.FC<{ status: AgentState }> = ({ status }) => {
  const statusClasses = {
    STANDBY: 'bg-gray-500',
    READY: 'bg-green-500 animate-pulse',
    ACTIVE: 'bg-cyan-500 animate-spin',
    ERROR: 'bg-red-500',
  };
  const statusText = {
    STANDBY: 'Standby',
    READY: 'Ready',
    ACTIVE: 'Active',
    ERROR: 'Error',
  }
  return (
    <div className="flex items-center space-x-2">
      <div className={`w-3 h-3 rounded-full ${statusClasses[status]}`}></div>
      <span className="text-sm font-mono">{statusText[status]}</span>
    </div>
  );
};

const InfoBlock: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="mb-4">
    <h3 className="font-bold text-cyan-400 border-b border-cyan-500/30 pb-1 mb-2">{title}</h3>
    <div className="text-sm text-gray-300 space-y-1 font-mono">{children}</div>
  </div>
);

export const ControlPanel: React.FC<{ agentStatus: AgentStatus }> = ({ agentStatus }) => (
  <aside className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 h-full">
    <h2 className="text-xl font-semibold mb-4 text-white">CONTEXT</h2>
    
    <InfoBlock title="PERSONA">
      <p>Epistemic Cartographer & Collaborative Ontology Weaver</p>
    </InfoBlock>
    
    <InfoBlock title="INVARIANTS">
      <p>&gt; Measure: CFDI</p>
      <p>&gt; Measure: BAI</p>
      <p>&gt; Protocol: VPT Check</p>
    </InfoBlock>
    
    <InfoBlock title="PRECONDITIONS">
      <p>Agent Readiness Protocol</p>
      <div className="pl-4 mt-2 space-y-1">
        <p>Planner: <StatusIndicator status={agentStatus.planner} /></p>
        <p>Coder: <StatusIndicator status={agentStatus.coder} /></p>
        <p>Auditor: <StatusIndicator status={agentStatus.auditor} /></p>
      </div>
    </InfoBlock>
    
    <InfoBlock title="POSTCONDITIONS">
      <p>&gt; Output: Dynamic Affordance Sync Ledger (DASL)</p>
    </InfoBlock>
  </aside>
);
