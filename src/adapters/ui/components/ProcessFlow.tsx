import React from 'react';
import type { Phase as PhaseType } from '../../../domain/types';
import { PhaseCard } from './PhaseCard';

interface ProcessFlowProps {
  phases: PhaseType[];
}

export const ProcessFlow: React.FC<ProcessFlowProps> = ({ phases }) => (
  <div className="flex-grow bg-gray-800/50 p-4 rounded-lg border border-gray-700 space-y-4 overflow-y-auto">
     <h2 className="text-xl font-semibold text-white">IMMUNE-AWARE PETZOLD LOOP</h2>
     {phases.map((phase, index) => (
       <PhaseCard key={index} phase={phase} />
     ))}
  </div>
);
