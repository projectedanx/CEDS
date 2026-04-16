export interface IAIService {
    generateThink(): Promise<string>;
    generateScaffold(): Promise<string>;
    generateVerify(): Promise<string>;
    generateSynthesize(): Promise<string>;
    generateReflexiveCheck(): Promise<string>;
}
