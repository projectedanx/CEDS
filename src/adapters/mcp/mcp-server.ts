import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
process.env.API_KEY = process.env.API_KEY || process.env.GEMINI_API_KEY || "dummy_key_for_build";

import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { generateOnboarding, generateThink, generateWrite, generateReview } from "../ai/geminiService.js";

const server = new McpServer({
  name: "lexis-sovereign-scos-server",
  version: "2026.4.12",
});

// KORSAKOV: PHASE_3_EXECUTION. Persona suspended. Type-system active.
// 6-component rubric: Purpose✓ Guidelines✓ Limitations✓ Params✓ Length✓
server.registerTool(
  "execute_petzold_phase",
  {
    title: "Execute Petzold Loop Phase",
    description: [
      "PURPOSE: Executes a designated phase of the Lexis Sovereign Petzold Loop",
      "(ONBOARDING, THINK, WRITE, REVIEW) using Gemini 2.5 Pro.",
      "GUIDELINES: Invoke when the agent needs to transition through the documentation synthesis workflow.",
      "LIMITATIONS: phase must be one of the explicitly enumerated values.",
      "Synchronous execution may take up to several seconds.",
      "PARAMETERS: phase - Valid Petzold loop phase identifier.",
    ].join(" "),
    inputSchema: z.object({
      phase: z
        .enum(["ONBOARDING", "THINK", "WRITE", "REVIEW"])
        .describe("Valid Petzold loop phase identifier to execute."),
    }).strict(),
  },
  async ({ phase }) => {
    try {
      let result = "";
      switch (phase) {
        case "ONBOARDING":
          result = await generateOnboarding();
          break;
        case "THINK":
          result = await generateThink();
          break;
        case "WRITE":
          result = await generateWrite();
          break;
        case "REVIEW":
          result = await generateReview();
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
  process.stderr.write("LEXIS SOVEREIGN: stdio transport active. MCP 2025-11-25.\n");
}

main().catch((err) => {
  process.stderr.write(`LEXIS SOVEREIGN: Fatal — ${err.message}\n`);
  process.exit(1);
});
