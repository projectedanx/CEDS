import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { ControlPanel } from './components/ControlPanel';
import { ProcessFlow } from './components/ProcessFlow';
import { StartButton } from './components/StartButton';
import { MonitorPanel } from './components/MonitorPanel';
import type { Phase, AgentStatus, ProcessState, SelfTestResults, ScarArchive } from '../../domain/types';
import { initialPhases, initialAgentStatus, initialSelfTestResults, initialScarArchive } from '../../domain/constants';
import { executeThink, executeDenoise, executePhysicalize, executeExtrude, generateEmergentContextProposal } from '../ai/geminiService';

const App: React.FC = () => {
  const [processState, setProcessState] = useState<ProcessState>('IDLE');
  const [phases, setPhases] = useState<Phase[]>(initialPhases);
  const [agentStatus, setAgentStatus] = useState<AgentStatus>(initialAgentStatus);
  const [reflexiveCheck, setReflexiveCheck] = useState<string>('');
  const [selfTestResults, setSelfTestResults] = useState<SelfTestResults>(initialSelfTestResults);
  const [scarArchive, setScarArchive] = useState<ScarArchive>(initialScarArchive);
  const [emergentProposal, setEmergentProposal] = useState<string | null>(null);

  const resetState = useCallback(() => {
    setProcessState('IDLE');
    setPhases(initialPhases);
    setAgentStatus(initialAgentStatus);
    setReflexiveCheck('');
    setSelfTestResults(initialSelfTestResults);
    setEmergentProposal(null);
  }, []);

  const updatePhase = (index: number, updates: Partial<Phase>) => {
    setPhases(prev => prev.map((phase, i) => i === index ? { ...phase, ...updates } : phase));
  };
  
  const runSimulation = async () => {
    setProcessState('RUNNING');
    setAgentStatus({ lsc_engine: 'READY', dccd_engine: 'READY', validation_engine: 'READY', emergence_engine: 'READY' });
    
    const runWithDelay = <T,>(fn: () => Promise<T>, delay: number): Promise<T> => 
      new Promise(resolve => setTimeout(() => resolve(fn()), delay));

    try {
      const initialPrompt = "Create a cinematic masterpiece of a futuristic city at night.";

      // Phase A: THINK
      updatePhase(0, { status: 'IN_PROGRESS' });
      setAgentStatus(prev => ({ ...prev, lsc_engine: 'ACTIVE' }));
      const thinkResult = await runWithDelay(() => executeThink(initialPrompt, scarArchive), 1500);
      updatePhase(0, { status: 'COMPLETED', output: thinkResult });
      setAgentStatus(prev => ({ ...prev, lsc_engine: 'STANDBY' }));

      // Phase B: DENOISE
      updatePhase(1, { status: 'IN_PROGRESS' });
      setAgentStatus(prev => ({ ...prev, dccd_engine: 'ACTIVE' }));
      const denoiseResult = await runWithDelay(() => executeDenoise(initialPrompt), 2000);
      updatePhase(1, { status: 'COMPLETED', output: denoiseResult });
      setAgentStatus(prev => ({ ...prev, dccd_engine: 'STANDBY' }));

      // Check Positive Friction
      if (denoiseResult.includes("+++EpistemicEscrow")) {
          throw new Error("ADJECTIVAL_BAN_BREACH: ADS exceeded 0.15. Prompt rejected. Provide physical optical parameters.");
      }

      // Phase C: PHYSICALIZE
      updatePhase(2, { status: 'IN_PROGRESS' });
      setAgentStatus(prev => ({ ...prev, validation_engine: 'ACTIVE' }));
      const physicalizeResult = await runWithDelay(() => executePhysicalize(denoiseResult, scarArchive), 2000);
      updatePhase(2, { status: 'COMPLETED', output: physicalizeResult });
      setAgentStatus(prev => ({ ...prev, validation_engine: 'STANDBY' }));

      // Phase D: EXTRUDE
      updatePhase(3, { status: 'IN_PROGRESS' });
      setAgentStatus(prev => ({ ...prev, emergence_engine: 'ACTIVE' }));
      const extrudeResult = await runWithDelay(() => executeExtrude(physicalizeResult), 1500);
      updatePhase(3, { status: 'COMPLETED', output: extrudeResult });
      setAgentStatus(prev => ({ ...prev, emergence_engine: 'STANDBY' }));

      setReflexiveCheck("All gates cleared. Optical State Matrix extruded successfully.");
      setProcessState('COMPLETED');
    } catch (error) {
      console.error("Simulation failed:", error);
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
      setReflexiveCheck(`CRITICAL FAILURE: ${errorMessage}`);
      setProcessState('ERROR');

      // Trigger emergence proposal on failure
      setAgentStatus(prev => ({ ...prev, emergence_engine: 'ACTIVE' }));
      const proposal = await generateEmergentContextProposal({ error: errorMessage, cfdi: 'HIGH' });
      setEmergentProposal(proposal);
      setAgentStatus(prev => ({ ...prev, emergence_engine: 'STANDBY' }));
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
          <ControlPanel agentStatus={agentStatus} scarArchive={scarArchive} />
        </div>
        <div className="lg:col-span-6 flex flex-col">
          <ProcessFlow phases={phases} />
          <StartButton 
            processState={processState} 
            onStart={runSimulation} 
            onReset={resetState} 
          />
          {emergentProposal && (
            <div className="mt-4 p-4 bg-black/80 border border-[#E63946] rounded text-sm font-mono">
                <h3 className="text-[#E63946] font-bold mb-2">EMERGENT PROPOSAL (FIPI TRIGGERED)</h3>
                <pre className="whitespace-pre-wrap text-gray-300">{emergentProposal}</pre>
                <div className="mt-4 flex gap-4">
                    <button className="px-4 py-2 bg-[#E63946] text-white rounded hover:bg-red-700 transition">Accept Context</button>
                    <button className="px-4 py-2 border border-gray-500 text-gray-300 rounded hover:bg-gray-800 transition" onClick={() => setEmergentProposal(null)}>Reject</button>
                </div>
            </div>
          )}
        </div>
        <div className="lg:col-span-3">
          <MonitorPanel 
            reflexiveCheck={reflexiveCheck} 
            onSelfTest={handleSelfTest}
            selfTestResults={selfTestResults}
            isProcessing={processState === 'RUNNING'}
            phases={phases}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
