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
      <p>DRP-PLURI-808 - Pluriversal Persona Extrusion Protocol</p>
    </InfoBlock>
    
    <InfoBlock title="INVARIANTS">
      <p>&gt; Eradicate Resolution Collapse.</p>
      <p>&gt; Pluriversal Loop: A → B → C → D.</p>
      <p>&gt; Paraconsistent S5 logic. No Sycophantic Attractor.</p>
    </InfoBlock>
    
    <InfoBlock title="ENGINES">
      <div className="pl-4 mt-2 space-y-1">
        <p>LSC: <StatusIndicator status={agentStatus.lsc_engine} /></p>
        <p>DCCD: <StatusIndicator status={agentStatus.dccd_engine} /></p>
        <p>Validation: <StatusIndicator status={agentStatus.validation_engine} /></p>
      </div>
    </InfoBlock>
    
    <InfoBlock title="POSTCONDITIONS">
      <p>&gt; Output: Deterministic Executable Persona (PD&amp;T)</p>
    </InfoBlock>
  </aside>
);
