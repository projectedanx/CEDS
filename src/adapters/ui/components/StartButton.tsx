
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
  const idleClasses = "bg-cyan-600 hover:bg-cyan-500 text-white focus:ring-cyan-400";
  const runningClasses = "bg-gray-700 text-gray-400 cursor-not-allowed";
  const finishedClasses = "bg-indigo-600 hover:bg-indigo-500 text-white focus:ring-indigo-400";

  if (isRunning) {
    return (
      <div className={`mt-4 ${baseClasses} ${runningClasses}`}>
        <CogIcon className="w-6 h-6 mr-2 animate-spin" />
        GENERATING BLUEPRINT...
      </div>
    );
  }

  if (isFinished) {
    return (
      <button onClick={onReset} className={`mt-4 ${baseClasses} ${finishedClasses}`}>
        <ArrowPathIcon className="w-6 h-6 mr-2" />
        RESET SIMULATION
      </button>
    );
  }

  return (
    <button onClick={onStart} className={`mt-4 ${baseClasses} ${idleClasses}`}>
      <PlayIcon className="w-6 h-6 mr-2" />
      INITIATE BLUEPRINT GENERATION
    </button>
  );
};
