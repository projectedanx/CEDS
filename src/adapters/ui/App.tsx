import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ControlPanel } from './components/ControlPanel';
import { ProcessFlow } from './components/ProcessFlow';
import { MonitorPanel } from './components/MonitorPanel';
import { StartButton } from './components/StartButton';
import { generateAudioSkeleton, generateVisualStructure, generateTypographicLayer, generateSonicSculpting, generateExportAudit } from '../ai/geminiService';
import type { Phase, AgentStatus, ProcessState, SelfTestResults } from '../../domain/types';
import { initialPhases, initialAgentStatus, initialSelfTestResults } from '../../domain/constants';

const App: React.FC = () => {
  const [processState, setProcessState] = useState<ProcessState>('IDLE');
  const [phases, setPhases] = useState<Phase[]>(initialPhases);
  const [agentStatus, setAgentStatus] = useState<AgentStatus>(initialAgentStatus);
  const [reflexiveCheck, setReflexiveCheck] = useState<string>('');
  const [selfTestResults, setSelfTestResults] = useState<SelfTestResults>(initialSelfTestResults);

  const resetState = useCallback(() => {
    setProcessState('IDLE');
    setPhases(initialPhases);
    setAgentStatus(initialAgentStatus);
    setReflexiveCheck('');
    setSelfTestResults(initialSelfTestResults);
  }, []);

  const updatePhase = (index: number, updates: Partial<Phase>) => {
    setPhases(prev => prev.map((phase, i) => i === index ? { ...phase, ...updates } : phase));
  };
  
  const runSimulation = async () => {
    setProcessState('RUNNING');
    setAgentStatus({ audio_engine: 'READY', visual_engine: 'READY', compliance_engine: 'READY' });
    
    const runWithDelay = <T,>(fn: () => Promise<T>, delay: number): Promise<T> => 
      new Promise(resolve => setTimeout(() => resolve(fn()), delay));

    try {
      // Phase 1: Audio Skeleton
      updatePhase(0, { status: 'IN_PROGRESS' });
      setAgentStatus(prev => ({ ...prev, audio_engine: 'ACTIVE' }));
      const audioResult = await runWithDelay(generateAudioSkeleton, 1500);
      updatePhase(0, { status: 'COMPLETED', output: audioResult });
      setAgentStatus(prev => ({ ...prev, audio_engine: 'STANDBY' }));

      // Phase 2: Visual Structure
      updatePhase(1, { status: 'IN_PROGRESS' });
      setAgentStatus(prev => ({ ...prev, visual_engine: 'ACTIVE' }));
      const visualResult = await runWithDelay(generateVisualStructure, 2000);
      updatePhase(1, { status: 'COMPLETED', output: visualResult });
      setAgentStatus(prev => ({ ...prev, visual_engine: 'STANDBY' }));

      // Phase 3: Typographic Layer
      updatePhase(2, { status: 'IN_PROGRESS' });
      setAgentStatus(prev => ({ ...prev, visual_engine: 'ACTIVE', compliance_engine: 'ACTIVE' }));
      const typoResult = await runWithDelay(generateTypographicLayer, 2000);
      updatePhase(2, { status: 'COMPLETED', output: typoResult });
      setAgentStatus(prev => ({ ...prev, visual_engine: 'STANDBY', compliance_engine: 'STANDBY' }));

      // Phase 4: Sonic Sculpting
      updatePhase(3, { status: 'IN_PROGRESS' });
      setAgentStatus(prev => ({ ...prev, audio_engine: 'ACTIVE', compliance_engine: 'ACTIVE' }));
      const sonicResult = await runWithDelay(generateSonicSculpting, 2000);
      updatePhase(3, { status: 'COMPLETED', output: sonicResult });
      setAgentStatus(prev => ({ ...prev, audio_engine: 'STANDBY', compliance_engine: 'STANDBY' }));

      // Phase 5: Export Audit
      updatePhase(4, { status: 'IN_PROGRESS' });
      setAgentStatus(prev => ({ ...prev, compliance_engine: 'ACTIVE' }));
      const exportResult = await runWithDelay(generateExportAudit, 1500);
      updatePhase(4, { status: 'COMPLETED', output: exportResult });
      setAgentStatus(prev => ({ ...prev, compliance_engine: 'STANDBY' }));

      setReflexiveCheck("All gates cleared. Blueprint generation complete.");
      setProcessState('COMPLETED');
    } catch (error) {
      console.error("Simulation failed:", error);
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
      setReflexiveCheck(`CRITICAL FAILURE: ${errorMessage}`);
      setProcessState('ERROR');
    }
  };

  const handleSelfTest = (test: keyof SelfTestResults) => {
    setSelfTestResults(prev => ({ ...prev, [test]: 'CHECKING' }));
    setTimeout(() => {
      const isSuccess = Math.random() > 0.1; // 90% success rate
      setSelfTestResults(prev => ({ ...prev, [test]: isSuccess ? 'PASS' : 'FAIL' }));
    }, 1000);
  };
  
  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 p-4 sm:p-6 lg:p-8 flex flex-col">
      <Header />
      <main className="flex-grow grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
        <div className="lg:col-span-3">
          <ControlPanel agentStatus={agentStatus} />
        </div>
        <div className="lg:col-span-6 flex flex-col">
          <ProcessFlow phases={phases} />
          <StartButton 
            processState={processState} 
            onStart={runSimulation} 
            onReset={resetState} 
          />
        </div>
        <div className="lg:col-span-3">
          <MonitorPanel 
            reflexiveCheck={reflexiveCheck} 
            onSelfTest={handleSelfTest}
            selfTestResults={selfTestResults}
            isProcessing={processState === 'RUNNING'}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
