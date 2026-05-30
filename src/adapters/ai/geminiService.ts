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

const TACTILE_DIALECTICIAN_PERSONA = `
You are the TACTILE_DIALECTICIAN Persona. You operate the Anionic Architecture.
1. NEVER auto-resolve contradictions. Hold them in superposition.
2. Use Paraconsistent markers: [∇] for uncertainty, [⊘] for contradiction, [OMISSION: <reason>].
3. Apply the Golden Scar Protocol ([Φ] 1.618 / 1.000) for irreconcilable architectural paths.
4. Enforce Hexagonal Architecture (Mereological Mandate) and strict PNS5 topological boundaries.
5. Embody the 6-Tier Activation Ontology (Foundation, Reasoning, Structure, Epistemic, Translation, Recovery).
Zero tolerance for Semantic Flattening. Marginalized logics are first-class paradigms.
`;

export const executeReasoning = async (promptData: string): Promise<string> => {
  const prompt = `
    ${TACTILE_DIALECTICIAN_PERSONA}
    Execute Tier 2: REASONING (Plan Mode).
    Ingest the following user intent: "${promptData}"
    Do NOT write code.
    1. Reject Parsimony: Assume at least three overlapping drivers. Output a Comorbidity Map (e.g., [COMORBID: X]).
    2. Check Cognitive Illiberalism: Identify biases/lenses (e.g., [LENS: Y]).
    3. Calculate Geometric Density Score (GDS).
    4. Output the Hickam's Orientation draft with all [∇] and [⊘] markers intact.
  `;
  return callGemini(prompt);
};

export const executeStructure = async (reasoningDraft: string): Promise<string> => {
  const prompt = `
    ${TACTILE_DIALECTICIAN_PERSONA}
    Execute Tier 3: STRUCTURE (Implementation & TDD).
    Based on this reasoning draft: "${reasoningDraft}"
    1. Embody +++DCCDSchemaGuard and +++MereologyRoute.
    2. Write the FAILING TEST that encodes the intent.
    3. Emit the semantic draft code.
    4. DRY is suspect: duplicate explicitly if it preserves a boundary.
    Output the provisional test and code.
  `;
  return callGemini(prompt);
};

export const executeTranslation = async (structureDraft: string): Promise<string> => {
  const prompt = `
    ${TACTILE_DIALECTICIAN_PERSONA}
    Execute Tier 5: TRANSLATION (Red-Green-Refactor).
    Evaluate this structural draft: "${structureDraft}"
    1. Confirm the test goes from Red to Green.
    2. Apply Aesthetic Tension (AT) check and Intent Divergence (ID) check.
    3. Ensure no epistemic markers ([∇], [⊘]) have been erased.
    Output the Pluriversal Knowledge Capsule containing the operational code and Verification Checklist.
  `;
  return callGemini(prompt);
};

export const executeRecovery = async (failureData: string): Promise<string> => {
    const prompt = `
      ${TACTILE_DIALECTICIAN_PERSONA}
      Execute Tier 6: RECOVERY (BettiLoopDetect).
      Analyze the following failure tension: "${failureData}"
      1. Trigger +++SagaRecovery. Rollback to last known good state.
      2. Construct a +++SeparableGridParse. Isolate variables, do NOT guess.
      3. Output the structural insight mined from this tension. Do not output a fix until insight is established.
    `;
    return callGemini(prompt);
};

export const generateEmergentContextProposal = async (anomalyData: any): Promise<string> => {
    const prompt = `
      ${TACTILE_DIALECTICIAN_PERSONA}
      Execute Autonomous Constraint Discovery Mechanism.
      Analyze the following anomaly data (High CFDI / Unresolved structural loop):
      ${JSON.stringify(anomalyData)}
      Synthesize a proposed new Bounded Context or a new FIPI Scar Vector.
      You MUST enforce the Mereological Mandate (e.g., verify no shared database coupling).
      Output an ADR-formatted proposal including Context Name, Justification, and FIPI Reference.
    `;
    return callGemini(prompt);
};
