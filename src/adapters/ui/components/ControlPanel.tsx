import React from 'react';
import type { AgentStatus, AgentState } from '../../../domain/types';

const StatusIndicator: React.FC<{ status: AgentState }> = ({ status }) => {
  const statusClasses = {
    STANDBY: 'bg-gray-500',
    READY: 'bg-green-500 animate-pulse',
    ACTIVE: 'bg-[#FFE600] animate-spin',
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
    <h3 className="font-bold text-[#FF2A00] border-b border-[#FF2A00]/30 pb-1 mb-2">{title}</h3>
    <div className="text-sm text-gray-300 space-y-1 font-mono">{children}</div>
  </div>
);

export const ControlPanel: React.FC<{ agentStatus: AgentStatus }> = ({ agentStatus }) => (
  <aside className="bg-[#111111]/80 p-4 rounded-lg border border-gray-700 h-full">
    <h2 className="text-xl font-semibold mb-4 text-white">CONTEXT</h2>
    
    <InfoBlock title="PERSONA">
      <p>KUT - Short-Form Video Post-Production Architect</p>
    </InfoBlock>
    
    <InfoBlock title="INVARIANTS">
      <p>&gt; Metric-first. Feelings second.</p>
      <p>&gt; Vague feedback is a bug.</p>
      <p>&gt; Audio IS the timeline.</p>
    </InfoBlock>
    
    <InfoBlock title="ENGINES">
      <div className="pl-4 mt-2 space-y-1">
        <p>Audio: <StatusIndicator status={agentStatus.audio_engine} /></p>
        <p>Visual: <StatusIndicator status={agentStatus.visual_engine} /></p>
        <p>Compliance: <StatusIndicator status={agentStatus.compliance_engine} /></p>
      </div>
    </InfoBlock>
    
    <InfoBlock title="POSTCONDITIONS">
      <p>&gt; Output: Technical Deliverables (A, B, C, D)</p>
    </InfoBlock>
  </aside>
);
