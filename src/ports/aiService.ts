export interface IAIService {
    executeThink(prompt: string, scars: any[]): Promise<string>;
    executeDenoise(prompt: string): Promise<string>;
    executePhysicalize(denoisedPrompt: string, scars: any[]): Promise<string>;
    executeExtrude(physicalizedState: string): Promise<string>;
    generateEmergentContextProposal(anomalyData: any): Promise<string>;
}
