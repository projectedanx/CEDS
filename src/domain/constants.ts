import type { TierNode, AgentStatus, SelfTestResults, ScarArchive } from './types';

export const initialTiers: TierNode[] = [
  {
    tier: 'FOUNDATION',
    title: 'Tier 1: FOUNDATION',
    description: 'Agent Definition, +++ContextLock, +++ShardRouter',
    status: 'PENDING',
    output: null,
    sovereignDecorators: ['+++ContextLock', '+++ShardRouter']
  },
  {
    tier: 'REASONING',
    title: 'Tier 2: REASONING',
    description: 'Plan Mode, Epistemic Vulnerabilities. Computes Comorbidity Map & Hickam\'s Orientation.',
    status: 'PENDING',
    output: null,
    sovereignDecorators: ['+++SilentReasoning', '+++EntropyAnchor']
  },
  {
    tier: 'STRUCTURE',
    title: 'Tier 3: STRUCTURE',
    description: 'Implementation, TDD Substrate. Emits semantic draft under +++DCCDSchemaGuard.',
    status: 'PENDING',
    output: null,
    sovereignDecorators: ['+++DCCDSchemaGuard', '+++MereologyRoute']
  },
  {
    tier: 'EPISTEMIC',
    title: 'Tier 4: EPISTEMIC',
    description: 'Critical Rules, Anionic Architecture, Error Handling.',
    status: 'PENDING',
    output: null,
    sovereignDecorators: ['+++EpistemicEscrow', '+++PhronesisGuard', '+++ImmunologicSelf']
  },
  {
    tier: 'TRANSLATION',
    title: 'Tier 5: TRANSLATION',
    description: 'Red-Green-Refactor Cycle, Systematic-Debugging. Pluriversal synthesis.',
    status: 'PENDING',
    output: null,
    sovereignDecorators: ['+++PluriversalTranslation', '+++ConstitutionalTwin']
  },
  {
    tier: 'RECOVERY',
    title: 'Tier 6: RECOVERY',
    description: 'Auto-fix loop, Verification Checklist. Activates reactively on BettiLoopDetect.',
    status: 'PENDING',
    output: null,
    sovereignDecorators: ['+++SagaRecovery', '+++DebridementProtocol']
  }
];

export const initialAgentStatus: AgentStatus = {
  foundation_engine: 'PENDING',
  reasoning_engine: 'PENDING',
  structure_engine: 'PENDING',
  epistemic_engine: 'PENDING',
  translation_engine: 'PENDING',
  recovery_engine: 'PENDING',
};

export const initialSelfTestResults: SelfTestResults = {
  miq: 'IDLE',
  cfdi: 'IDLE',
  si: 'IDLE',
  crs: 'IDLE',
  ads: 'IDLE',
  hgi: 'IDLE',
  scr: 'IDLE',
};

export const initialScarArchive: ScarArchive = [];
