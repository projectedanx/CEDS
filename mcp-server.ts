import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
process.env.API_KEY = process.env.API_KEY || process.env.GEMINI_API_KEY || "dummy_key_for_build";

import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { generateThink, generateScaffold, generateVerify, generateSynthesize, generateReflexiveCheck } from "./services/geminiService.js";

const server = new McpServer({
  name: "korsakov-scos-server",
  version: "2026.4.12",
});

// KORSAKOV: PHASE_3_EXECUTION. Persona suspended. Type-system active.
// 6-component rubric: Purpose✓ Guidelines✓ Limitations✓ Params✓ Length✓
server.registerTool(
  "execute_epistemic_phase",
  {
    title: "Execute Epistemic Phase",
    description: [
      "PURPOSE: Executes a designated phase of the Pluriversal Inversion process",
      "(THINK, SCAFFOLD, VERIFY, SYNTHESIZE, REFLEXIVE_CHECK) using Gemini 2.5 Pro.",
      "GUIDELINES: Invoke when the agent needs to transition through the epistemic workflow",
      "or perform reflexive environmental audits.",
      "LIMITATIONS: phase must be one of the explicitly enumerated values.",
      "Synchronous execution may take up to several seconds.",
      "PARAMETERS: phase - Valid epistemic phase identifier.",
    ].join(" "),
    inputSchema: z.object({
      phase: z
        .enum(["THINK", "SCAFFOLD", "VERIFY", "SYNTHESIZE", "REFLEXIVE_CHECK"])
        .describe("Valid epistemic phase identifier to execute."),
    }).strict(),
  },
  async ({ phase }) => {
    try {
      let result = "";
      switch (phase) {
        case "THINK":
          result = await generateThink();
          break;
        case "SCAFFOLD":
          result = await generateScaffold();
          break;
        case "VERIFY":
          result = await generateVerify();
          break;
        case "SYNTHESIZE":
          result = await generateSynthesize();
          break;
        case "REFLEXIVE_CHECK":
          result = await generateReflexiveCheck();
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
  process.stderr.write("KORSAKOV: stdio transport active. MCP 2025-11-25.\n");
}

main().catch((err) => {
  process.stderr.write(`KORSAKOV: Fatal — ${err.message}\n`);
  process.exit(1);
});
