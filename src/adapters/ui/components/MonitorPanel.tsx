import React from 'react';
import type { SelfTestResults, SelfTestState } from '../../../domain/types';

interface MonitorPanelProps {
  reflexiveCheck: string;
  onSelfTest: (test: keyof SelfTestResults) => void;
  selfTestResults: SelfTestResults;
  isProcessing: boolean;
}

const TestButton: React.FC<{ 
  label: string; 
  onClick: () => void; 
  status: SelfTestState;
  disabled: boolean;
}> = ({ label, onClick, status, disabled }) => {
  const baseClasses = "w-full text-left p-2 rounded-md font-mono text-sm transition-all duration-200";
  const statusClasses = {
    IDLE: "bg-gray-700 hover:bg-[#C9A84C]/30 text-gray-300 border border-transparent hover:border-[#C9A84C]",
    CHECKING: "bg-[#C9A84C]/20 text-[#C9A84C] border border-[#C9A84C] animate-pulse",
    PASS: "bg-[#C9A84C] text-black font-bold",
    FAIL: "bg-red-600 text-white font-bold"
  };
  const statusText = {
    IDLE: 'RUN',
    CHECKING: '...',
    PASS: 'PASS',
    FAIL: 'FAIL'
  }

  return (
    <button onClick={onClick} disabled={disabled || status !== 'IDLE'} className={`${baseClasses} ${statusClasses[status]} ${disabled && status === 'IDLE' ? 'opacity-50 cursor-not-allowed' : ''}`}>
      <span className="flex justify-between items-center">
        <span>{label}</span>
        <span>[{statusText[status]}]</span>
      </span>
    </button>
  );
}

export const MonitorPanel: React.FC<MonitorPanelProps> = ({ reflexiveCheck, onSelfTest, selfTestResults, isProcessing }) => (
  <aside className="bg-[#111111]/80 p-4 rounded-lg border border-gray-700 h-full flex flex-col">
    <div className="mb-4">
      <h2 className="text-xl font-semibold text-white mb-2 font-mono">CALIBRATION</h2>
      <div className="space-y-2">
        <TestButton 
          label="MIQ (Martensite)"
          onClick={() => onSelfTest('miq')}
          status={selfTestResults.miq}
          disabled={isProcessing}
        />
        <TestButton 
          label="CFDI (Fidelity)"
          onClick={() => onSelfTest('cfdi')}
          status={selfTestResults.cfdi}
          disabled={isProcessing}
        />
        <TestButton 
          label="SI (Separability)"
          onClick={() => onSelfTest('si')}
          status={selfTestResults.si}
          disabled={isProcessing}
        />
        <TestButton
          label="CRS (Retention)"
          onClick={() => onSelfTest('crs')}
          status={selfTestResults.crs}
          disabled={isProcessing}
        />
      </div>
    </div>
    
    <div className="flex-grow flex flex-col">
      <h2 className="text-xl font-semibold text-white mb-2 font-mono">EPISTEMIC ESCROW</h2>
      <div className="flex-grow bg-black/50 p-3 rounded-md text-sm font-mono text-gray-300 overflow-y-auto min-h-[150px] border border-gray-800">
        {reflexiveCheck ? reflexiveCheck : <span className="text-gray-500">Awaiting extrusion...</span>}
      </div>
    </div>
  </aside>
);
