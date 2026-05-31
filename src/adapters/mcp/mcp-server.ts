import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
process.env.API_KEY = process.env.API_KEY || process.env.GEMINI_API_KEY || "dummy_key_for_build";

import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  executeReasoning,
  executeStructure,
  executeTranslation,
  executeRecovery,
  generateEmergentContextProposal
} from "../ai/geminiService.js";

const server = new McpServer({
  name: "tactile-dialectician-scos-server",
  version: "2026.5.01",
});

const scarArchive: any[] = [];

server.registerTool(
  "execute_activation_tier",
  {
    title: "Execute Tactile Dialectician Activation Tier",
    description: [
      "PURPOSE: Executes a designated tier of the Anionic Architecture",
      "(REASONING, STRUCTURE, TRANSLATION, RECOVERY).",
      "GUIDELINES: Invoke to step through the Hickam-OODA loop.",
    ].join(" "),
    inputSchema: z.object({
      tier: z
        .enum(["REASONING", "STRUCTURE", "TRANSLATION", "RECOVERY"])
        .describe("Valid Anionic tier identifier to execute."),
      promptData: z.string().describe("Input string data for the tier."),
    }).strict(),
  },
  async ({ tier, promptData }) => {
    try {
      let result = "";
      switch (tier) {
        case "REASONING":
          result = await executeReasoning(promptData);
          break;
        case "STRUCTURE":
          result = await executeStructure(promptData);
          break;
        case "TRANSLATION":
          result = await executeTranslation(promptData);
          break;
        case "RECOVERY":
          result = await executeRecovery(promptData);
          break;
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

server.registerTool(
    "register_scar",
    {
      title: "Register Symbolic Scar",
      description: "Registers a downstream generation failure into the Symbolic Scar Tissue Archive.",
      inputSchema: z.object({
        id: z.string(),
        topologyFailure: z.string(),
        vsaHypervector: z.string(),
        description: z.string()
      }).strict(),
    },
    async (scar) => {
        scarArchive.push(scar);
        return {
            content: [{ type: "text", text: `Scar ${scar.id} registered successfully.` }]
        };
    }
);

server.registerTool(
    "propose_emergent_context",
    {
      title: "Propose Emergent Context",
      description: "Triggers the Autonomous Constraint Discovery Mechanism based on anomaly data.",
      inputSchema: z.object({
        anomalyData: z.string(),
      }).strict(),
    },
    async ({ anomalyData }) => {
        try {
            const result = await generateEmergentContextProposal(anomalyData);

            if (result.includes("shared database") || result.includes("tight coupling")) {
                 return {
                    content: [{
                      type: "text",
                      text: JSON.stringify({
                        error_code: "TOOL_FAULT_MEREOLOGICAL_VIOLATION",
                        fault_category: "ARCHITECTURE",
                        structured_detail: {
                          violation: "SHARED_DATABASE_ANATHEMA",
                          message: "The proposed context violates Hexagonal boundaries.",
                          raw_output: result
                        },
                        retry_viable: false,
                        suggested_decomposition: "Re-evaluate continuous SDF mapping.",
                      }),
                    }],
                    isError: true,
                  };
            }

            return {
                content: [{ type: "text", text: result }]
            };
        } catch (error: any) {
            return {
                content: [{
                  type: "text",
                  text: JSON.stringify({
                    error_code: "TOOL_FAULT_SERVER",
                    fault_category: "SERVER",
                    structured_detail: {
                      violation: "EXECUTION_FAILURE",
                      message: String(error.message || error),
                    },
                    retry_viable: true,
                    suggested_decomposition: "Check connectivity.",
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
  process.stderr.write("TACTILE-DIALECTICIAN: stdio transport active. MCP 2026-05-01.\n");
}

main().catch((err) => {
  process.stderr.write(`TACTILE-DIALECTICIAN: Fatal — ${err.message}\n`);
  process.exit(1);
});
