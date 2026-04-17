
import React from 'react';
import type { Phase } from '../../../domain/types';
import { CheckCircleIcon, ClockIcon, ExclamationCircleIcon, CogIcon } from './icons/Icons';

const StatusIcon: React.FC<{ status: Phase['status'] }> = ({ status }) => {
  switch (status) {
    case 'PENDING':
      return <ClockIcon className="w-6 h-6 text-gray-500" />;
    case 'IN_PROGRESS':
      return <CogIcon className="w-6 h-6 text-[#FF2A00] animate-spin" />;
    case 'COMPLETED':
      return <CheckCircleIcon className="w-6 h-6 text-green-400" />;
    case 'ERROR':
      return <ExclamationCircleIcon className="w-6 h-6 text-red-500" />;
    default:
      return null;
  }
};

export const PhaseCard: React.FC<{ phase: Phase }> = ({ phase }) => {
  const cardBorderColor = {
    PENDING: 'border-gray-700',
    IN_PROGRESS: 'border-[#FF2A00]',
    COMPLETED: 'border-green-500',
    ERROR: 'border-red-500'
  }

  return (
    <div className={`bg-gray-900/70 p-4 rounded-md border-l-4 transition-all duration-300 ${cardBorderColor[phase.status]}`}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-lg text-white">{phase.title}</h3>
          <p className="text-sm text-gray-400">{phase.description}</p>
        </div>
        <div className="flex-shrink-0">
          <StatusIcon status={phase.status} />
        </div>
      </div>
      {phase.output && (
        <div className="mt-4 p-3 bg-black/50 rounded-md">
          <h4 className="text-sm font-semibold text-[#FFE600] mb-2">OUTPUT:</h4>
          <pre className="text-xs font-mono whitespace-pre-wrap text-gray-300 overflow-x-auto">
            <code>{phase.output}</code>
          </pre>
        </div>
      )}
    </div>
  );
};
