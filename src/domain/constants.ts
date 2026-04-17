import type { Phase, AgentStatus, SelfTestResults } from './types';

export const initialPhases: Phase[] = [
  {
    title: 'Phase 1: AUDIO SKELETON',
    description: 'Lay dialogue, voiceover, and essential audio. Exit Gate: Dead Air = 0.0s',
    status: 'PENDING',
    output: null,
  },
  {
    title: 'Phase 2: VISUAL STRUCTURE',
    description: 'Insert A-roll and B-roll around the audio skeleton. Exit Gate: CPM ≥ Genre Floor',
    status: 'PENDING',
    output: null,
  },
  {
    title: 'Phase 3: TYPOGRAPHIC LAYER',
    description: 'Apply captions, verify safe-zone compliance. Exit Gate: Safe Zone Pass',
    status: 'PENDING',
    output: null,
  },
  {
    title: 'Phase 4: SONIC SCULPTING',
    description: 'Sound design, SFX, and Master Bus. Exit Gate: LUFS Compliant',
    status: 'PENDING',
    output: null,
  },
  {
    title: 'Phase 5: EXPORT AUDIT',
    description: 'Final technical compliance check. Exit Gate: All Gates Clear',
    status: 'PENDING',
    output: null,
  },
];

export const initialAgentStatus: AgentStatus = {
  audio_engine: 'STANDBY',
  visual_engine: 'STANDBY',
  compliance_engine: 'STANDBY',
};

export const initialSelfTestResults: SelfTestResults = {
  daq: 'IDLE',
  cpm: 'IDLE',
  lufs: 'IDLE',
};
