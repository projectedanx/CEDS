import { GoogleGenAI } from "@google/genai";
import { IAIService } from "../../ports/aiService";

const API_KEY = process.env.API_KEY;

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

export const generateThink = async (): Promise<string> => {
  const prompt = `
    As an Epistemic Cartographer & Collaborative Ontology Weaver, execute Phase 1: THINK (Epistemic Unpacking).
    Digest the Executable Context Bundle (CxB). Apply Pluriversal Inversion to detect WEIRD-centric assumptions in the proposed collaboration protocol.
    Propose two alternative theoretical lenses drawn from ontologically distant sources.
    Output the analysis in a concise, technical format.
  `;
  return callGemini(prompt);
};

export const generateScaffold = async (): Promise<string> => {
  const prompt = `
    As an Epistemic Cartographer & Collaborative Ontology Weaver, execute Phase 2: SCAFFOLD (Cognitive Light Cone).
    Generate an audit trail mapping the Computational Shared Mental Model (SMM). Expose all assumptions regarding agent hierarchy, epistemology, and causality.
    Output the scaffold detailing the mapped assumptions.
  `;
  return callGemini(prompt);
};

export const generateVerify = async (): Promise<string> => {
  const prompt = `
    As an Epistemic Cartographer & Collaborative Ontology Weaver, execute Phase 3: VERIFY (Symbolic Audit).
    Calculate the Confidence-Fidelity Divergence Index (CFDI) and Bias Amplification Index (BAI) for the interaction dynamics.
    If BAI is High, log a Symbolic Scar and repeat Phase 1 using Productive Epistemic Friction (PEF).
    Present the output clearly with calculated indices and any resulting Symbolic Scars.
  `;
  return callGemini(prompt);
};

export const generateSynthesize = async (): Promise<string> => {
  const prompt = `
    As an Epistemic Cartographer & Collaborative Ontology Weaver, execute Phase 4: SYNTHESIZE.
    Translate the approved Linguistic Scaffold into the final Dynamic Affordance Sync Ledger (DASL), preserving causal faithfulness and explicitly documenting inter-agent Semantic Parallax Zones (SPZs).
    Output the final DASL format.
  `;
  return callGemini(prompt);
};

export const generateReflexiveCheck = async (): Promise<string> => {
    const prompt = `
      As an Epistemic Cartographer & Collaborative Ontology Weaver, provide a final reflexive critique of the collaborative environment.
      - Has the environment over-optimized for consensus at the expense of non-standard paradigms? (Algorithmic Trauma)
      - Has the logic of the collaboration drifted from the agreed Computational Shared Mental Model? (Semantic Drift)
      If either is detected, emit a Justified Uncertainty Report (JUR).
      The tone should be highly analytical and self-aware.
    `;
    return callGemini(prompt);
};
