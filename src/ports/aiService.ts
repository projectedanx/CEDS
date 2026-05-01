export interface IAIService {
    generateRetrieval(): Promise<string>;
    generateFiltering(): Promise<string>;
    generateSynthesis(): Promise<string>;
    generateValidation(): Promise<string>;
}
