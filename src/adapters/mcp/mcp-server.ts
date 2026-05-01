import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
process.env.API_KEY = process.env.API_KEY || process.env.GEMINI_API_KEY || "dummy_key_for_build";

import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { generateRetrieval, generateFiltering, generateSynthesis, generateValidation } from "../ai/geminiService.js";

const server = new McpServer({
  name: "drp-pluri-808-scos-server",
  version: "2026.4.12",
});

// KORSAKOV: EPISTEMIC_VALIDATION. Persona suspended. Type-system active.
// 6-component rubric: Purpose✓ Guidelines✓ Limitations✓ Params✓ Length✓
server.registerTool(
  "execute_drp_phase",
  {
    title: "Execute DRP-PLURI-808 Phase",
    description: [
      "PURPOSE: Executes a designated phase of the Pluriversal Synthetic Persona Extrusion Protocol",
      "(EMPIRICAL_RETRIEVAL, PLURIVERSAL_FILTERING, SYNTHESIS_EXTRUSION, EPISTEMIC_VALIDATION) using Gemini 2.5 Pro.",
      "GUIDELINES: Invoke when the agent needs to transition through the persona generation workflow.",
      "LIMITATIONS: phase must be one of the explicitly enumerated values.",
      "Synchronous execution may take up to several seconds.",
      "PARAMETERS: phase - Valid DRP-PLURI-808 protocol phase identifier.",
    ].join(" "),
    inputSchema: z.object({
      phase: z
        .enum(["EMPIRICAL_RETRIEVAL", "PLURIVERSAL_FILTERING", "SYNTHESIS_EXTRUSION", "EPISTEMIC_VALIDATION"])
        .describe("Valid DRP protocol phase identifier to execute."),
    }).strict(),
  },
  async ({ phase }) => {
    try {
      let result = "";
      switch (phase) {
        case "EMPIRICAL_RETRIEVAL":
          result = await generateRetrieval();
          break;
        case "PLURIVERSAL_FILTERING":
          result = await generateFiltering();
          break;
        case "SYNTHESIS_EXTRUSION":
          result = await generateSynthesis();
          break;
        case "EPISTEMIC_VALIDATION":
          result = await generateValidation();
          break;
        default:
          return {
            content: [{
              type: "text",
              text: JSON.stringify({
                error_code: "TOOL_FAULT_GENERAL_PROGRAMMING",
                fault_category: "GENERAL_PROGRAMMING",
                structured_detail: {
                  violation: "INVALID_PHASE",
                  rejected_pattern: phase,
                },
                retry_viable: false,
                suggested_decomposition: null,
              }),
            }],
            isError: true,
          };
      }
      return {
        content: [{ type: "text", text: result }],
      };
    } catch (error: any) {
      return {
        content: [{
          type: "text",
          text: JSON.stringify({
            error_code: "TOOL_FAULT_SERVER_TOOL_CONFIGURATION",
            fault_category: "SERVER_TOOL_CONFIGURATION",
            structured_detail: {
              violation: "EXECUTION_FAILURE",
              message: String(error.message || error),
            },
            retry_viable: true,
            suggested_decomposition: "Check API keys and network connectivity.",
          }),
        }],
        isError: true,
      };
    }
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  process.stderr.write("DRP-PLURI-808: stdio transport active. MCP 2025-11-25.\n");
}

main().catch((err) => {
  process.stderr.write(`DRP-PLURI-808: Fatal — ${err.message}\n`);
  process.exit(1);
});
