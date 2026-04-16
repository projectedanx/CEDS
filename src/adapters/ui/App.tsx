import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { ControlPanel } from './components/ControlPanel';
import { ProcessFlow } from './components/ProcessFlow';
import { MonitorPanel } from './components/MonitorPanel';
import { StartButton } from './components/StartButton';
import { generateThink, generateScaffold, generateVerify, generateSynthesize, generateReflexiveCheck } from '../ai/geminiService';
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
    setAgentStatus({ planner: 'READY', coder: 'READY', auditor: 'READY' });
    
    const runWithDelay = <T,>(fn: () => Promise<T>, delay: number): Promise<T> => 
      new Promise(resolve => setTimeout(() => resolve(fn()), delay));

    try {
      // Phase 1: Think
      updatePhase(0, { status: 'IN_PROGRESS' });
      const plan = await runWithDelay(generateThink, 1500);
      updatePhase(0, { status: 'COMPLETED', output: plan });

      // Phase 2: Scaffold
      updatePhase(1, { status: 'IN_PROGRESS' });
      const synthesis = await runWithDelay(generateScaffold, 2000);
      updatePhase(1, { status: 'COMPLETED', output: synthesis });

      // Phase 3: Verify
      updatePhase(2, { status: 'IN_PROGRESS' });
      const schema = await runWithDelay(generateVerify, 2500);
      updatePhase(2, { status: 'COMPLETED', output: schema });

      // Phase 4: Synthesize
      updatePhase(3, { status: 'IN_PROGRESS' });
      const audit = await runWithDelay(generateSynthesize, 2000);
      updatePhase(3, { status: 'COMPLETED', output: audit });
      
      // Reflexive Check
      const check = await runWithDelay(generateReflexiveCheck, 1500);
      setReflexiveCheck(check);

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
