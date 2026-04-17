export interface IAIService {
    generateThink(): Promise<string>;
    generateDraftVoice(): Promise<string>;
    generateGuard(): Promise<string>;
    generateExtrude(): Promise<string>;
}
