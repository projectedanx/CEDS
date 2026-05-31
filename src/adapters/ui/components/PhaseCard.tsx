import React from 'react';
import type { TierStatus } from '../../../domain/types';

interface PhaseCardProps {
  title: string;
  description: string;
  status: TierStatus;
}

const PhaseCard: React.FC<PhaseCardProps> = ({ title, description, status }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'PENDING': return 'border-gray-700 bg-gray-900/50 text-gray-500';
      case 'IN_PROGRESS': return 'border-[#E63946] bg-[#E63946]/10 text-white animate-pulse';
      case 'COMPLETED': return 'border-[#C9A84C] bg-[#C9A84C]/10 text-gray-200';
      case 'ESCALATED': return 'border-red-500 bg-red-500/10 text-red-400';
      case 'QUARANTINED': return 'border-yellow-500 bg-yellow-500/10 text-yellow-400';
      default: return 'border-gray-700 bg-gray-900/50 text-gray-500';
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'COMPLETED': return '✓';
      case 'IN_PROGRESS': return '⟳';
      case 'ESCALATED': return '⚠';
      case 'QUARANTINED': return 'Q';
      default: return '○';
    }
  };

  return (
    <div className={`p-4 rounded border transition-all duration-300 ${getStatusColor()}`}>
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-mono font-bold text-sm tracking-wider">{title}</h3>
        <span className="font-mono">{getStatusIcon()}</span>
      </div>
      <p className="text-xs opacity-80 font-mono">{description}</p>
    </div>
  );
};

export default PhaseCard;
