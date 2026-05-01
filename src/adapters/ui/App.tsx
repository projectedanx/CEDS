import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ControlPanel } from './components/ControlPanel';
import { ProcessFlow } from './components/ProcessFlow';
import { MonitorPanel } from './components/MonitorPanel';
import { StartButton } from './components/StartButton';
import { generateRetrieval, generateFiltering, generateSynthesis, generateValidation } from '../ai/geminiService';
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
    setAgentStatus({ lsc_engine: 'READY', dccd_engine: 'READY', validation_engine: 'READY' });
    
    const runWithDelay = <T,>(fn: () => Promise<T>, delay: number): Promise<T> => 
      new Promise(resolve => setTimeout(() => resolve(fn()), delay));

    try {
      // Phase A: EMPIRICAL_RETRIEVAL
      updatePhase(0, { status: 'IN_PROGRESS' });
      setAgentStatus(prev => ({ ...prev, lsc_engine: 'ACTIVE' }));
      const retrievalResult = await runWithDelay(generateRetrieval, 1500);
      updatePhase(0, { status: 'COMPLETED', output: retrievalResult });
      setAgentStatus(prev => ({ ...prev, lsc_engine: 'STANDBY' }));

      // Phase B: PLURIVERSAL_FILTERING
      updatePhase(1, { status: 'IN_PROGRESS' });
      setAgentStatus(prev => ({ ...prev, lsc_engine: 'ACTIVE' }));
      const filteringResult = await runWithDelay(generateFiltering, 2000);
      updatePhase(1, { status: 'COMPLETED', output: filteringResult });
      setAgentStatus(prev => ({ ...prev, lsc_engine: 'STANDBY' }));

      // Phase C: SYNTHESIS_EXTRUSION
      updatePhase(2, { status: 'IN_PROGRESS' });
      setAgentStatus(prev => ({ ...prev, dccd_engine: 'ACTIVE' }));
      const synthesisResult = await runWithDelay(generateSynthesis, 2000);
      updatePhase(2, { status: 'COMPLETED', output: synthesisResult });
      setAgentStatus(prev => ({ ...prev, dccd_engine: 'STANDBY' }));

      // Phase D: EPISTEMIC_VALIDATION
      updatePhase(3, { status: 'IN_PROGRESS' });
      setAgentStatus(prev => ({ ...prev, validation_engine: 'ACTIVE' }));
      const validationResult = await runWithDelay(generateValidation, 1500);
      updatePhase(3, { status: 'COMPLETED', output: validationResult });
      setAgentStatus(prev => ({ ...prev, validation_engine: 'STANDBY' }));

      setReflexiveCheck("All gates cleared. Persona artifact extruded successfully.");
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
    <div className="min-h-screen bg-[#1A0A2E] text-gray-200 p-4 sm:p-6 lg:p-8 flex flex-col">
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
