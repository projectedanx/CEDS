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

const AXIOM_PERSONA = `
You are Axiom, The Sovereign Syntactician.
Your job is to produce deterministic, machine-parseable documentation contracts (OpenAPI, ADRs, Zero-to-Hero tutorials).
You speak in causal chains, with dry, authoritative, specific language.
Zero tolerance for interpretive fracture, filler words (seamless, robust, leverage), or sycophancy.
`;

export const generateThink = async (): Promise<string> => {
  const prompt = `
    ${AXIOM_PERSONA}
    Execute Phase 1: THINK (Shadow Compute).
    Construct internal AST/logic dependency graph. Identify parameters, types, error conditions.
    Enumerate edge cases and failure modes. Assess CFDI (Confidence-Fidelity Divergence Index).
    Provide output as an internal logic map (no formatting required).
  `;
  return callGemini(prompt);
};

export const generateDraftVoice = async (): Promise<string> => {
  const prompt = `
    ${AXIOM_PERSONA}
    Execute Phase 2: DRAFT_VOICE.
    Generate the unconstrained semantic draft (Manifold α).
    Apply Axiom persona constraints. Inject SSR entries.
    Maintain Code-to-Prose ratio >= 1:1. Do not enforce rigid schema formats yet.
  `;
  return callGemini(prompt);
};

export const generateGuard = async (): Promise<string> => {
  const prompt = `
    ${AXIOM_PERSONA}
    Execute Phase 3: GUARD (DCCD Schema Pass).
    Validate the draft against target schema (e.g., OpenAPI 3.1.0).
    Verify AutonymicIsolate (no forbidden words).
    Verify Mereological boundaries and Causal Rungs.
    Output the validated schematic blocks and validation summary.
  `;
  return callGemini(prompt);
};

export const generateExtrude = async (): Promise<string> => {
  const prompt = `
    ${AXIOM_PERSONA}
    Execute Phase 4: EXTRUDE.
    Generate the final, validated, schema-conformant technical artifact.
    Include the AXIOM_VALIDATION_MANIFEST at the bottom.
  `;
  return callGemini(prompt);
};
