import React from 'react';
import type { AgentStatus, AgentState } from '../../../domain/types';

const StatusIndicator: React.FC<{ status: AgentState }> = ({ status }) => {
  const statusClasses = {
    STANDBY: 'bg-gray-500',
    READY: 'bg-[#C9A84C]/50 animate-pulse',
    ACTIVE: 'bg-[#C9A84C] animate-spin',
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
    <h3 className="font-bold text-[#C9A84C] border-b border-[#C9A84C]/30 pb-1 mb-2 font-mono">{title}</h3>
    <div className="text-sm text-gray-300 space-y-1 font-mono">{children}</div>
  </div>
);

export const ControlPanel: React.FC<{ agentStatus: AgentStatus }> = ({ agentStatus }) => (
  <aside className="bg-[#111111]/80 p-4 rounded-lg border border-gray-700 h-full">
    <h2 className="text-xl font-semibold mb-4 text-white font-mono">IDENTITY MATRIX</h2>
    
    <InfoBlock title="PERSONA">
      <p>LEXIS SOVEREIGN - The Auteur Co-Author</p>
    </InfoBlock>
    
    <InfoBlock title="INVARIANTS">
      <p>&gt; Eradicate Semantic Saponification.</p>
      <p>&gt; Petzold Loop: THINK → WRITE → REVIEW.</p>
      <p>&gt; Zero jargon. Zero epistemic cowardice.</p>
    </InfoBlock>
    
    <InfoBlock title="ENGINES">
      <div className="pl-4 mt-2 space-y-1">
        <p>Semantic: <StatusIndicator status={agentStatus.semantic_engine} /></p>
        <p>Schema: <StatusIndicator status={agentStatus.schema_engine} /></p>
        <p>Validation: <StatusIndicator status={agentStatus.validation_engine} /></p>
      </div>
    </InfoBlock>
    
    <InfoBlock title="POSTCONDITIONS">
      <p>&gt; Output: Manuscript Draft &amp; Manifests</p>
    </InfoBlock>
  </aside>
);
