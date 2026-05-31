import React from 'react';
import type { TierNode, SelfTestResults } from '../../../domain/types';

interface MonitorPanelProps {
  reflexiveCheck: string | null;
  onSelfTest: (test: keyof SelfTestResults) => void;
  selfTestResults: SelfTestResults;
  isProcessing: boolean;
  phases: TierNode[];
}

const MonitorPanel: React.FC<MonitorPanelProps> = ({
  reflexiveCheck,
  onSelfTest,
  selfTestResults,
  isProcessing,
  phases
}) => {
  return (
    <div className="bg-black/40 border border-gray-700 p-6 rounded-lg h-full flex flex-col font-mono">
      <h2 className="text-[#C9A84C] text-xl mb-4 border-b border-gray-700 pb-2">Telemetry & Output</h2>

      <div className="mb-6 flex-grow overflow-y-auto pr-2 custom-scrollbar">
        <h3 className="text-gray-400 text-sm mb-2">Hickam-OODA Output Logs</h3>
        <div className="bg-black/60 p-4 border border-gray-800 rounded min-h-[300px] text-xs">
          {phases.map((tier, index) => {
            if (tier.status !== 'PENDING' && tier.status !== 'IN_PROGRESS' && tier.output) {
               return (
                  <div key={index} className="mb-4 text-gray-300">
                    <span className="text-[#E63946] block mb-1">[{tier.title} OUTPUT]</span>
                    <pre className="whitespace-pre-wrap break-words">{tier.output}</pre>
                  </div>
               )
            }
            if (tier.status === 'IN_PROGRESS') {
               return (
                 <div key={index} className="mb-4 text-[#C9A84C] animate-pulse">
                    <span className="block mb-1">[{tier.title} EXECUTING...]</span>
                 </div>
               )
            }
            return null;
          })}
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-gray-400 text-sm mb-2">Epistemic Validation</h3>
        <div className={`p-3 rounded border text-sm ${
          reflexiveCheck?.includes('CRITICAL')
            ? 'bg-red-900/20 border-red-800 text-red-400'
            : 'bg-green-900/20 border-green-800 text-green-400'
        }`}>
          {reflexiveCheck || "Awaiting sequence activation..."}
        </div>
      </div>

      <div>
        <h3 className="text-gray-400 text-sm mb-2">Manual Verification Gates</h3>
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(selfTestResults).map(([key, state]) => (
            <button
              key={key}
              onClick={() => onSelfTest(key as keyof SelfTestResults)}
              disabled={isProcessing || state === 'CHECKING'}
              className={`text-xs py-2 px-3 rounded border transition flex justify-between items-center ${
                state === 'PASS' ? 'bg-green-900/30 border-green-700 text-green-400' :
                state === 'FAIL' ? 'bg-red-900/30 border-red-700 text-red-400' :
                state === 'CHECKING' ? 'bg-yellow-900/30 border-yellow-700 text-yellow-400' :
                'bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-700'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              <span className="uppercase">{key}</span>
              <span>
                {state === 'IDLE' ? 'RUN' :
                 state === 'CHECKING' ? '...' :
                 state === 'PASS' ? 'OK' : 'ERR'}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MonitorPanel;
