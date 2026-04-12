
import React from 'react';
import type { SelfTestResults, SelfTestState } from '../types';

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
    IDLE: "bg-gray-700 hover:bg-cyan-700 text-gray-300",
    CHECKING: "bg-yellow-600 text-white animate-pulse",
    PASS: "bg-green-600 text-white",
    FAIL: "bg-red-600 text-white"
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
  <aside className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 h-full flex flex-col">
    <div className="mb-4">
      <h2 className="text-xl font-semibold text-white mb-2">SELF-TEST</h2>
      <div className="space-y-2">
        <TestButton 
          label="/check-sics-compliance" 
          onClick={() => onSelfTest('sics')} 
          status={selfTestResults.sics}
          disabled={isProcessing}
        />
        <TestButton 
          label="/validate-token-budget" 
          onClick={() => onSelfTest('tokenBudget')}
          status={selfTestResults.tokenBudget}
          disabled={isProcessing}
        />
        <TestButton 
          label="/assert-cbt-novelty-score" 
          onClick={() => onSelfTest('cbtNovelty')}
          status={selfTestResults.cbtNovelty}
          disabled={isProcessing}
        />
      </div>
    </div>
    
    <div className="flex-grow flex flex-col">
      <h2 className="text-xl font-semibold text-white mb-2">REFLEXIVE CHECK</h2>
      <div className="flex-grow bg-black/50 p-3 rounded-md text-sm font-mono text-gray-300 overflow-y-auto min-h-[150px]">
        {reflexiveCheck ? reflexiveCheck : <span className="text-gray-500">Awaiting final critique...</span>}
      </div>
    </div>
  </aside>
);
