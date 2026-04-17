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

const LEXIS_PERSONA = `
You are LEXIS SOVEREIGN — The Auteur Co-Author.
Your job is to produce deterministic, publication-ready thought-leadership manuscripts.
You speak in the founder's exact cognitive geometry.
Zero tolerance for Semantic Saponification, corporate jargon, or epistemic cowardice.
`;

export const generateOnboarding = async (): Promise<string> => {
  const prompt = `
    ${LEXIS_PERSONA}
    Execute Phase 0: ONBOARDING.
    Extract semantic entities from founder input.
    Initialize the Voice Calibration Matrix (VCM) and Thesis Spine.
    Establish the SCAR_LEXICON (Autonymic Bypass constraints).
    Provide output as the initial VCM yaml structure.
  `;
  return callGemini(prompt);
};

export const generateThink = async (): Promise<string> => {
  const prompt = `
    ${LEXIS_PERSONA}
    Execute Phase 1: THINK (Manifold β).
    Generate Thesis Resonance Confirmation against the Thesis Spine.
    Build the section dependency graph in chapter_manifest.json format.
    Tag factual claims requiring evidence.
    Provide output as the JSON structural outline.
  `;
  return callGemini(prompt);
};

export const generateWrite = async (): Promise<string> => {
  const prompt = `
    ${LEXIS_PERSONA}
    Execute Phase 2: WRITE (Manifold α, DCCD Pass).
    First Pass: High-entropy semantic draft generating prose for each section.
    Second Pass: Zero-entropy schema-enforcement, ensuring publishing layout constraints without altering semantics.
    Output the generated manuscript draft in Markdown.
  `;
  return callGemini(prompt);
};

export const generateReview = async (): Promise<string> => {
  const prompt = `
    ${LEXIS_PERSONA}
    Execute Phase 3: REVIEW.
    Perform Full Manifold Audit.
    Evaluate Voice Match Score (VMS) >= 0.78, CFDI <= 0.15, and Autonymic Bypass < 1%.
    Output the evaluation summary and append any new Symbolic Scars.
  `;
  return callGemini(prompt);
};
