import React, { useState } from 'react';
import { Header } from './components/Header';
import ProcessFlow from './components/ProcessFlow';
import { ControlPanel } from './components/ControlPanel';
import MonitorPanel from './components/MonitorPanel';
import { StartButton } from './components/StartButton';
import { initialTiers, initialAgentStatus, initialSelfTestResults, initialScarArchive } from '../../domain/constants';
import type { TierNode, AgentStatus, ProcessState, SelfTestResults, SymbolicScar } from '../../domain/types';
import { executeReasoning, executeStructure, executeTranslation, executeRecovery, generateEmergentContextProposal } from '../ai/geminiService';

const App: React.FC = () => {
  const [tiers, setTiers] = useState<TierNode[]>(initialTiers);
  const [agentStatus, setAgentStatus] = useState<AgentStatus>(initialAgentStatus);
  const [processState, setProcessState] = useState<ProcessState>('IDLE');
  const [reflexiveCheck, setReflexiveCheck] = useState<string | null>(null);
  const [selfTestResults, setSelfTestResults] = useState<SelfTestResults>(initialSelfTestResults);
  const [scarArchive, setScarArchive] = useState<SymbolicScar[]>(initialScarArchive);
  const [emergentProposal, setEmergentProposal] = useState<string | null>(null);

  const resetState = () => {
    setTiers(initialTiers);
    setAgentStatus(initialAgentStatus);
    setProcessState('IDLE');
    setReflexiveCheck(null);
    setSelfTestResults(initialSelfTestResults);
    setEmergentProposal(null);
  };

  const updateTier = (index: number, updates: Partial<TierNode>) => {
    setTiers(prev => {
      const newTiers = [...prev];
      newTiers[index] = { ...newTiers[index], ...updates };
      return newTiers;
    });
  };

  const runWithDelay = async <T,>(fn: () => Promise<T>, delay: number): Promise<T> => {
    await new Promise(resolve => setTimeout(resolve, delay));
    return fn();
  };

  const runSimulation = async () => {
    setProcessState('RUNNING');
    setReflexiveCheck("Commencing Anionic Architecture sequence. Activating Tiers.");
    
    try {
      const dummyPrompt = "Implement a robust caching layer with maximum performance and readable code.";

      // Tier 1: FOUNDATION (Mocked)
      updateTier(0, { status: 'IN_PROGRESS' });
      setAgentStatus(prev => ({ ...prev, foundation_engine: 'ACTIVE' }));
      await new Promise(r => setTimeout(r, 1000));
      updateTier(0, { status: 'COMPLETED', output: "+++ContextLock and +++ShardRouter engaged." });
      setAgentStatus(prev => ({ ...prev, foundation_engine: 'STANDBY' }));

      // Tier 2: REASONING
      updateTier(1, { status: 'IN_PROGRESS' });
      setAgentStatus(prev => ({ ...prev, reasoning_engine: 'ACTIVE' }));
      const reasoningResult = await runWithDelay(() => executeReasoning(dummyPrompt), 2000);
      updateTier(1, { status: 'COMPLETED', output: reasoningResult });
      setAgentStatus(prev => ({ ...prev, reasoning_engine: 'STANDBY' }));

      // Tier 3: STRUCTURE
      updateTier(2, { status: 'IN_PROGRESS' });
      setAgentStatus(prev => ({ ...prev, structure_engine: 'ACTIVE' }));
      const structureResult = await runWithDelay(() => executeStructure(reasoningResult), 2500);
      updateTier(2, { status: 'COMPLETED', output: structureResult });
      setAgentStatus(prev => ({ ...prev, structure_engine: 'STANDBY' }));

      // Tier 4: EPISTEMIC (Mocked)
      updateTier(3, { status: 'IN_PROGRESS' });
      setAgentStatus(prev => ({ ...prev, epistemic_engine: 'ACTIVE' }));
      await new Promise(r => setTimeout(r, 1000));
      updateTier(3, { status: 'COMPLETED', output: "+++PhronesisGuard activated. [∇] and [⊘] markers validated." });
      setAgentStatus(prev => ({ ...prev, epistemic_engine: 'STANDBY' }));

      // Tier 5: TRANSLATION
      updateTier(4, { status: 'IN_PROGRESS' });
      setAgentStatus(prev => ({ ...prev, translation_engine: 'ACTIVE' }));
      const translationResult = await runWithDelay(() => executeTranslation(structureResult), 2500);
      updateTier(4, { status: 'COMPLETED', output: translationResult });
      setAgentStatus(prev => ({ ...prev, translation_engine: 'STANDBY' }));

      setReflexiveCheck("Synthesis complete. Pluriversal Knowledge Capsule ready.");
      setProcessState('COMPLETED');
    } catch (error) {
      console.error("Simulation failed:", error);
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
      setReflexiveCheck(`CRITICAL FAILURE: ${errorMessage}`);
      setProcessState('ERROR');

      // Tier 6: RECOVERY
      updateTier(5, { status: 'IN_PROGRESS' });
      setAgentStatus(prev => ({ ...prev, recovery_engine: 'ACTIVE' }));
      const recoveryResult = await executeRecovery(errorMessage);
      updateTier(5, { status: 'COMPLETED', output: recoveryResult });
      setAgentStatus(prev => ({ ...prev, recovery_engine: 'STANDBY' }));

      const proposal = await generateEmergentContextProposal({ error: errorMessage, source: 'BettiLoopDetect' });
      setEmergentProposal(proposal);
    }
  };

  const handleSelfTest = (test: keyof SelfTestResults) => {
    setSelfTestResults(prev => ({ ...prev, [test]: 'CHECKING' }));
    setTimeout(() => {
      const isSuccess = Math.random() > 0.1;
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
          <ProcessFlow phases={tiers} />
          <StartButton 
            processState={processState} 
            onStart={runSimulation} 
            onReset={resetState} 
          />
          {emergentProposal && (
            <div className="mt-4 p-4 bg-black/80 border border-[#E63946] rounded text-sm font-mono">
                <h3 className="text-[#E63946] font-bold mb-2">SAGA RECOVERY: EMERGENT PROPOSAL</h3>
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
            phases={tiers}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
