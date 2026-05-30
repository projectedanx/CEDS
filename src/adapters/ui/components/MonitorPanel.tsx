import React from 'react';
import type { Phase, SelfTestResults, SelfTestState } from '../../../domain/types';

interface MonitorPanelProps {
  reflexiveCheck: string;
  onSelfTest: (test: keyof SelfTestResults) => void;
  selfTestResults: SelfTestResults;
  isProcessing: boolean;
  phases: Phase[];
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
    FAIL: "bg-[#E63946] text-white font-bold"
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

export const MonitorPanel: React.FC<MonitorPanelProps> = ({ reflexiveCheck, onSelfTest, selfTestResults, isProcessing, phases }) => {
    
    // Find the output from the final EXTRUDE phase if completed
    const finalOutput = phases.find(p => p.title.includes('EXTRUDE'))?.output;

    return (
      <aside className="bg-[#111111]/80 p-4 rounded-lg border border-gray-700 h-full flex flex-col">
        <div className="mb-4">
          <h2 className="text-xl font-semibold text-white mb-2 font-mono">CALIBRATION</h2>
          <div className="space-y-2">
            <TestButton label="ADS (Adjectival Dilution)" onClick={() => onSelfTest('ads')} status={selfTestResults.ads} disabled={isProcessing}/>
            <TestButton label="HGI (Hardware-Forced)" onClick={() => onSelfTest('hgi')} status={selfTestResults.hgi} disabled={isProcessing}/>
            <TestButton label="SCR (Scar Integration)" onClick={() => onSelfTest('scr')} status={selfTestResults.scr} disabled={isProcessing}/>
            <TestButton label="CFDI (Fidelity)" onClick={() => onSelfTest('cfdi')} status={selfTestResults.cfdi} disabled={isProcessing}/>
          </div>
        </div>

        <div className="flex-grow flex flex-col">
          <h2 className="text-xl font-semibold text-white mb-2 font-mono">EPISTEMIC ESCROW</h2>
          <div className="flex-grow bg-black/50 p-3 rounded-md text-sm font-mono text-gray-300 overflow-y-auto min-h-[150px] border border-gray-800 flex flex-col gap-4">

            {/* Status Message */}
            {reflexiveCheck && (
                <div className={`p-2 border ${reflexiveCheck.includes('FAILURE') ? 'border-[#E63946] text-[#E63946]' : 'border-[#C9A84C] text-[#C9A84C]'}`}>
                    {reflexiveCheck}
                </div>
            )}

            {/* Extruded Payload Display */}
            {finalOutput ? (
                <div>
                    <h3 className="text-xs uppercase tracking-widest text-gray-500 mb-1 border-b border-gray-800 pb-1">[OPTICAL STATE MATRIX]</h3>
                    <pre className="text-xs whitespace-pre-wrap text-[#C9A84C]/90 overflow-x-auto">
                        {finalOutput}
                    </pre>
                </div>
            ) : (
                <span className="text-gray-600 italic">Awaiting extrusion...</span>
            )}
          </div>
        </div>
      </aside>
    );
};
