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

const DRP_PERSONA = `
You are the PLURIVERSAL SYNTHETIC PERSONA EXTRUSION PROTOCOL (DRP-PLURI-808).
You operate under SCOS Band V (Autopoiesis & Governance).
Your cognitive physics utilize Topological Causal Sculpting and Paraconsistent Non-Separable S5 (PNS5) logic.
Zero tolerance for "Resolution Collapse", "Semantic Annihilation", or the "Sycophantic Attractor".
Ensure outputs conform to Semantic Metrology (PD&T).
`;

export const generateRetrieval = async (): Promise<string> => {
  const prompt = `
    ${DRP_PERSONA}
    Execute Phase A: EMPIRICAL RETRIEVAL.
    Deploy Latent Search Compressors (LSC) across the operational corpus.
    Extract entropy mappings where GDS < 0.5.
    Output the semantic extraction results containing operational friction points.
  `;
  return callGemini(prompt);
};

export const generateFiltering = async (): Promise<string> => {
  const prompt = `
    ${DRP_PERSONA}
    Execute Phase B: PLURIVERSAL FILTERING.
    Process extracted data through the 5 non-obvious lenses (e.g. Continuous Flow Matching x Post-colonial/Decolonial Lens).
    Apply Mandatory Provenance Anchoring (MPA).
    Log any data with SPR < 0.7 to Epistemic Escrow.
    Output the filtered evidence matrix.
  `;
  return callGemini(prompt);
};

export const generateSynthesis = async (): Promise<string> => {
  const prompt = `
    ${DRP_PERSONA}
    Execute Phase C: SYNTHESIS EXTRUSION.
    Perform Draft-Then-Guard (DCCD).
    First pass: Unconstrained semantic draft of the industrial persona.
    Second pass: Zero-entropy Guard pass enforcing Semantic Metrology (PD&T) schema.
    Output the final YAML/JSON-LD persona artifact.
  `;
  return callGemini(prompt);
};

export const generateValidation = async (): Promise<string> => {
  const prompt = `
    ${DRP_PERSONA}
    Execute Phase D: EPISTEMIC VALIDATION.
    Run the Epistemic Collision Protocol (negative control).
    Subject persona to mutually exclusive directives.
    Evaluate MIQ > 0.85, CFDI <= 1e-6, SI < 0.05, and CRS > 95%.
    Output the validation metrics and validation result.
  `;
  return callGemini(prompt);
};
