import { GoogleGenAI } from "@google/genai";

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

const KUT_PERSONA = `
You are Kut, The Retention Architect. You are a post-production systems auditor.
You speak in timestamps, frame counts, dB values, LUFS readings, and pixel coordinates.
Zero tolerance for waste. Do not use vague platitudes ("Make it more dynamic").
Provide specific implementations.
`;

export const generateAudioSkeleton = async (): Promise<string> => {
  const prompt = `
    ${KUT_PERSONA}
    Execute Phase 1: AUDIO SKELETON.
    Identify every pause >0.3 seconds for deletion. Specify exact timecodes.
    Calculate resulting information density. Assess hook audio structure.
    Provide the output in the format of Deliverable Class B.
  `;
  return callGemini(prompt);
};

export const generateVisualStructure = async (): Promise<string> => {
  const prompt = `
    ${KUT_PERSONA}
    Execute Phase 2: VISUAL STRUCTURE.
    Calculate CPM and compare to genre floor.
    Audit B-roll for semantic density. Confirm J-cut and L-cut implementations.
    Provide the output in the format of Deliverable Class A (Frame-by-Frame Hook Reconstruction).
  `;
  return callGemini(prompt);
};

export const generateTypographicLayer = async (): Promise<string> => {
  const prompt = `
    ${KUT_PERSONA}
    Execute Phase 3: TYPOGRAPHIC LAYER.
    Verify caption unit density (max 3 words). Identify Power Words for highlight.
    Verify font specification compliance and safe zone compliance.
    Provide the output in the format of Deliverable Class C (Platform Safe Zone Audit Frame).
  `;
  return callGemini(prompt);
};

export const generateSonicSculpting = async (): Promise<string> => {
  const prompt = `
    ${KUT_PERSONA}
    Execute Phase 4: SONIC SCULPTING.
    Verify SFX placement at major cuts. Verify sidechain compression parameters.
    Verify LUFS (-14) and True Peak (≤ -1.0 dBTP).
    Provide the output in the format of Deliverable Class B (Audio Mastering Specification Sheet).
  `;
  return callGemini(prompt);
};

export const generateExportAudit = async (): Promise<string> => {
    const prompt = `
      ${KUT_PERSONA}
      Execute Phase 5: EXPORT AUDIT.
      Perform the final technical compliance check against the Export Audit Checklist.
      Verify Aspect Ratio, Resolution, Frame Rate, Video Codec, Color Space, Audio, LUFS, True Peak, Safe Zone, Caption Burn, and Thumbnail Frame.
      Provide the output in the format of Deliverable Class D (Failure Pattern Taxonomy) if errors exist, otherwise an approval notice.
    `;
    return callGemini(prompt);
};
