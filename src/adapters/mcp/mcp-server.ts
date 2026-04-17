import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
process.env.API_KEY = process.env.API_KEY || process.env.GEMINI_API_KEY || "dummy_key_for_build";

import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { generateAudioSkeleton, generateVisualStructure, generateTypographicLayer, generateSonicSculpting, generateExportAudit } from "../ai/geminiService.js";

const server = new McpServer({
  name: "korsakov-scos-server",
  version: "2026.4.12",
});

// KORSAKOV: PHASE_3_EXECUTION. Persona suspended. Type-system active.
// 6-component rubric: Purpose✓ Guidelines✓ Limitations✓ Params✓ Length✓
server.registerTool(
  "execute_retention_phase",
  {
    title: "Execute Retention Phase",
    description: [
      "PURPOSE: Executes a designated phase of The Retention Pipeline",
      "(AUDIO_SKELETON, VISUAL_STRUCTURE, TYPOGRAPHIC_LAYER, SONIC_SCULPTING, EXPORT_AUDIT) using Gemini 2.5 Pro.",
      "GUIDELINES: Invoke when the agent needs to transition through the retention workflow.",
      "LIMITATIONS: phase must be one of the explicitly enumerated values.",
      "Synchronous execution may take up to several seconds.",
      "PARAMETERS: phase - Valid retention phase identifier.",
    ].join(" "),
    inputSchema: z.object({
      phase: z
        .enum(["AUDIO_SKELETON", "VISUAL_STRUCTURE", "TYPOGRAPHIC_LAYER", "SONIC_SCULPTING", "EXPORT_AUDIT"])
        .describe("Valid retention phase identifier to execute."),
    }).strict(),
  },
  async ({ phase }) => {
    try {
      let result = "";
      switch (phase) {
        case "AUDIO_SKELETON":
          result = await generateAudioSkeleton();
          break;
        case "VISUAL_STRUCTURE":
          result = await generateVisualStructure();
          break;
        case "TYPOGRAPHIC_LAYER":
          result = await generateTypographicLayer();
          break;
        case "SONIC_SCULPTING":
          result = await generateSonicSculpting();
          break;
        case "EXPORT_AUDIT":
          result = await generateExportAudit();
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
