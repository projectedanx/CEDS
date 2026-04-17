import React from 'react';
import type { Phase } from '../../../domain/types';
import { CheckCircleIcon, ClockIcon, ExclamationCircleIcon, CogIcon } from './icons/Icons';

const StatusIcon: React.FC<{ status: Phase['status'] }> = ({ status }) => {
  switch (status) {
    case 'PENDING':
      return <ClockIcon className="w-6 h-6 text-gray-600" />;
    case 'IN_PROGRESS':
      return <CogIcon className="w-6 h-6 text-[#C9A84C] animate-spin" />;
    case 'COMPLETED':
      return <CheckCircleIcon className="w-6 h-6 text-[#C9A84C]" />;
    case 'ERROR':
      return <ExclamationCircleIcon className="w-6 h-6 text-red-500" />;
    default:
      return null;
  }
};

export const PhaseCard: React.FC<{ phase: Phase }> = ({ phase }) => {
  const cardBorderColor = {
    PENDING: 'border-gray-800',
    IN_PROGRESS: 'border-[#C9A84C] shadow-[inset_4px_0_0_0_#C9A84C]',
    COMPLETED: 'border-[#C9A84C]/50',
    ERROR: 'border-red-500 shadow-[inset_4px_0_0_0_red]'
  }

  const headerColor = {
    PENDING: 'text-gray-400',
    IN_PROGRESS: 'text-[#C9A84C]',
    COMPLETED: 'text-[#C9A84C]',
    ERROR: 'text-red-500'
  }

  return (
    <div className={`bg-[#0a0a0a] p-4 rounded-sm border transition-all duration-300 ${cardBorderColor[phase.status]}`}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className={`font-mono font-bold text-lg ${headerColor[phase.status]}`}>{phase.title}</h3>
          <p className="text-sm text-gray-500 font-mono mt-1">{phase.description}</p>
        </div>
        <div className="flex-shrink-0 ml-4">
          <StatusIcon status={phase.status} />
        </div>
      </div>
      {phase.output && (
        <div className="mt-4 p-3 bg-black rounded-sm border border-gray-800">
          <h4 className="text-xs font-semibold text-gray-500 mb-2 font-mono uppercase tracking-wider">Extruded Data:</h4>
          <pre className="text-xs font-mono whitespace-pre-wrap text-[#C9A84C]/80 overflow-x-auto leading-relaxed">
            <code>{phase.output}</code>
          </pre>
        </div>
      )}
    </div>
  );
};
