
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

export const generatePlan = async (): Promise<string> => {
  const prompt = `
    As a Tri-Intelligence Meta-Architect, generate an optimal resource allocation strategy (Budget Opti) for designing a self-healing urban energy grid.
    The total budget is 5000 tokens and 2 tool calls.
    Focus on allocating resources between computational analysis, semantic model training, and anti-fragility simulations.
    Output the plan in a concise, technical format, like a YAML configuration block.
  `;
  return callGemini(prompt);
};

export const generateSynthesis = async (): Promise<string> => {
  const prompt = `
    As a Tri-Intelligence Meta-Architect, perform a Conceptual Blending synthesis (CBT) fusing principles of 'Algorithmic Immunity' (from computer science, focusing on self-healing, threat detection, and adaptive response) with 'Decentralized Urban Planning' (focusing on modular, resilient infrastructure).
    The goal is a novel architectural concept for an energy grid.
    Describe the resulting blended concept, giving it a technical name and explaining its core mechanics.
  `;
  return callGemini(prompt);
};

export const generateSchema = async (): Promise<string> => {
  const prompt = `
    As the 'Coder' agent, translate a conceptual fusion of 'Algorithmic Immunity' and 'Decentralized Urban Planning' into an executable deployment schema.
    This schema should enforce 'Cognitive Lock', ensuring the system's core resilience principles cannot be easily degraded.
    Output the schema in JSON format. It should define key entities like 'AdaptiveNodes', 'ImmunityKernels', and 'SemanticIntegrityMonitors' with their properties and relationships.
  `;
  return callGemini(prompt);
};

export const generateAudit = async (): Promise<string> => {
  const prompt = `
    As the 'Auditor' agent, generate a verification report for a newly designed urban energy grid schema.
    The report must verify the design against:
    1. Semantic Integrity Constraint (SIC) for 'Resilience' (must be < 0.05 SDC).
    2. Computational Cost (must be within 5000 tokens/2 tool calls).
    Log the final CFD (Conceptual Fusion Drift) and SDS (Semantic Drift Score) metrics.
    Present the audit as a formatted report with clear PASS/FAIL sections.
  `;
  return callGemini(prompt);
};

export const generateReflexiveCheck = async (): Promise<string> => {
    const prompt = `
      As the Tri-Intelligence Meta-Architect, provide a final reflexive critique of the emergent design for the self-healing urban energy grid.
      - Did it satisfy budgetary constraints?
      - Did it achieve genuinely non-average design solutions?
      - Report any observed 'Algorithmic Trauma' (e.g., suboptimal trade-offs, conceptual dead-ends) or successful 'Algorithmic Reparation' (e.g., elegant solutions to complex constraints).
      The tone should be highly analytical and self-aware.
    `;
    return callGemini(prompt);
};
