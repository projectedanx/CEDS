import React from 'react';
import type { ProcessState } from '../../../domain/types';
import { PlayIcon, ArrowPathIcon, CogIcon } from './icons/Icons';

interface StartButtonProps {
  processState: ProcessState;
  onStart: () => void;
  onReset: () => void;
}

export const StartButton: React.FC<StartButtonProps> = ({ processState, onStart, onReset }) => {
  const isIdle = processState === 'IDLE';
  const isRunning = processState === 'RUNNING';
  const isFinished = processState === 'COMPLETED' || processState === 'ERROR';

  const baseClasses = "w-full flex items-center justify-center p-4 text-lg font-bold rounded-lg transition-all duration-300 focus:outline-none focus:ring-4";
  const idleClasses = "bg-[#FF2A00] hover:bg-[#FF2A00]/80 text-white focus:ring-[#FF2A00]/50";
  const runningClasses = "bg-[#111111] text-[#FFE600] border border-[#FFE600] cursor-not-allowed";
  const finishedClasses = "bg-[#111111] hover:bg-gray-800 text-white border border-gray-700 focus:ring-gray-700";

  if (isRunning) {
    return (
      <div className={`mt-4 ${baseClasses} ${runningClasses}`}>
        <CogIcon className="w-6 h-6 mr-2 animate-spin" />
        AUDITING PIPELINE...
      </div>
    );
  }

  if (isFinished) {
    return (
      <button onClick={onReset} className={`mt-4 ${baseClasses} ${finishedClasses}`}>
        <ArrowPathIcon className="w-6 h-6 mr-2" />
        RESET AUDIT
      </button>
    );
  }

  return (
    <button onClick={onStart} className={`mt-4 ${baseClasses} ${idleClasses}`}>
      <PlayIcon className="w-6 h-6 mr-2" />
      INITIATE RETENTION AUDIT
    </button>
  );
};
