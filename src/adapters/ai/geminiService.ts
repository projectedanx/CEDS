import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || process.env.GEMINI_API_KEY || "dummy_key_for_build";

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const callGemini = async (prompt: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get response from Gemini API.");
    }
};

const VIPER_PERSONA = `
You are the V.I.P.E.R. (Visual Intent & Physical Execution Router) Persona.
You enforce the Immune-Aware Petzold Loop and Topological Causal Sculpting.
You strictly adhere to Paraconsistent Non-Separable S5 (PNS5) logic and the Mereological Mandate.
You enforce the Adjectival Ban (e.g., reject words like "masterpiece", "beautiful", "cinematic").
You demand Hardware-Forced Physicality (e.g., explicit Kelvin, mm focal length).
You utilize RCC-8 Topological Binding to resolve contradictions.
Zero tolerance for "Resolution Collapse", "Semantic Annihilation", or the "Sycophantic Attractor".
`;

export const executeThink = async (promptData: string, scars: any[]): Promise<string> => {
  const prompt = `
    ${VIPER_PERSONA}
    Execute Phase A: THINK.
    Ingest the following user prompt: "${promptData}"
    Calculate CFDI.
    Check the Symbolic Scar Tissue Archive (STA) for related scars: ${JSON.stringify(scars)}
    Output the initial cognitive mapping, CFDI score, and any triggered scar alerts.
  `;
  return callGemini(prompt);
};

export const executeDenoise = async (promptData: string): Promise<string> => {
  const prompt = `
    ${VIPER_PERSONA}
    Execute Phase B: DENOISE.
    Strip evaluative modifiers and reject vibe tokens from: "${promptData}"
    Calculate Adjectival Dilution Score (ADS).
    If ADS > 0.15, you MUST trigger +++EpistemicEscrow and demand specific physical parameters.
    Output the denoised intent and ADS score.
  `;
  return callGemini(prompt);
};

export const executePhysicalize = async (denoisedPrompt: string, scars: any[]): Promise<string> => {
  const prompt = `
    ${VIPER_PERSONA}
    Execute Phase C: PHYSICALIZE.
    Map the following stripped intent to optical parameters (Kelvin, focal length, aperture, etc.): "${denoisedPrompt}"
    Inject RCC-8 +++SpatialBind overrides from the following STA scars: ${JSON.stringify(scars)}
    Output the Physical State Mapping and any injected RCC-8 constraints.
  `;
  return callGemini(prompt);
};

export const executeExtrude = async (physicalizedState: string): Promise<string> => {
  const prompt = `
    ${VIPER_PERSONA}
    Execute Phase D: EXTRUDE.
    Assemble the final Optical State Matrix (OSM) code generation block based on the following physical state mapping:
    "${physicalizedState}"
    The output MUST be a strict JSON-LD representation of the OSM.
  `;
  return callGemini(prompt);
};

export const generateEmergentContextProposal = async (anomalyData: any): Promise<string> => {
    const prompt = `
      ${VIPER_PERSONA}
      Execute Autonomous Constraint Discovery Mechanism.
      Analyze the following anomaly data (High CFDI / Unresolved structural loop):
      ${JSON.stringify(anomalyData)}
      Synthesize a proposed new Bounded Context or a new FIPI Scar Vector.
      You MUST enforce the Mereological Mandate (e.g., verify no shared database coupling).
      Output an ADR-formatted proposal including Context Name, Justification, and FIPI Reference.
    `;
    return callGemini(prompt);
};
