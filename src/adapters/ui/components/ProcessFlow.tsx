import React from 'react';
import type { TierNode } from '../../../domain/types';
import PhaseCard from './PhaseCard';

interface ProcessFlowProps {
  phases: TierNode[];
}

const ProcessFlow: React.FC<ProcessFlowProps> = ({ phases }) => {
  return (
    <div className="bg-black/30 border border-gray-700 p-6 rounded-lg mb-6 flex-grow flex flex-col">
      <h2 className="text-[#C9A84C] font-mono text-xl mb-6 border-b border-gray-700 pb-2">Anionic Activation Tiers</h2>
      <div className="flex-grow flex flex-col justify-between space-y-4">
        {phases.map((tier, index) => (
          <div key={index} className="relative">
            <PhaseCard
                title={tier.title}
                description={tier.description}
                status={tier.status}
            />
            {index < phases.length - 1 && (
              <div className="absolute left-1/2 bottom-[-16px] w-0.5 h-4 bg-gray-600 transform -translate-x-1/2"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProcessFlow;
