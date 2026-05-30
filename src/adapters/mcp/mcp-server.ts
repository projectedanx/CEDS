import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
process.env.API_KEY = process.env.API_KEY || process.env.GEMINI_API_KEY || "dummy_key_for_build";

import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  executeThink,
  executeDenoise,
  executePhysicalize,
  executeExtrude,
  generateEmergentContextProposal
} from "../ai/geminiService.js";

const server = new McpServer({
  name: "drp-viper-808-scos-server",
  version: "2026.5.01",
});

// Mock database for scars (in a real app, this would be injected via a port)
const scarArchive: any[] = [];

server.registerTool(
  "execute_viper_phase",
  {
    title: "Execute V.I.P.E.R. Petzold Phase",
    description: [
      "PURPOSE: Executes a designated phase of the Immune-Aware Petzold Loop",
      "(THINK, DENOISE, PHYSICALIZE, EXTRUDE) using Gemini 2.5 Pro.",
      "GUIDELINES: Invoke when the agent needs to transition through the visual intent routing workflow.",
      "LIMITATIONS: phase must be one of the explicitly enumerated values.",
    ].join(" "),
    inputSchema: z.object({
      phase: z
        .enum(["THINK", "DENOISE", "PHYSICALIZE", "EXTRUDE"])
        .describe("Valid VIPER protocol phase identifier to execute."),
      promptData: z.string().describe("Input string data for the phase. Or physical state mapping for EXTRUDE."),
    }).strict(),
  },
  async ({ phase, promptData }) => {
    try {
      let result = "";
      switch (phase) {
        case "THINK":
          result = await executeThink(promptData, scarArchive);
          break;
        case "DENOISE":
          result = await executeDenoise(promptData);
          // Positive Friction Enforcement
          if (result.includes("+++EpistemicEscrow")) {
              return {
                content: [{
                  type: "text",
                  text: JSON.stringify({
                    error_code: "TOOL_FAULT_SEMANTIC_SAPONIFICATION",
                    fault_category: "GENERAL_PROGRAMMING",
                    structured_detail: {
                      violation: "ADJECTIVAL_BAN_BREACH",
                      message: "ADS exceeded 0.15. Prompt rejected. Provide physical optical parameters.",
                      raw_output: result
                    },
                    retry_viable: true,
                    suggested_decomposition: "Remove vibe tokens (e.g. cinematic, masterpiece). Use Kelvin, focal length.",
                  }),
                }],
                isError: true,
              };
          }
          break;
        case "PHYSICALIZE":
          result = await executePhysicalize(promptData, scarArchive);
          break;
        case "EXTRUDE":
          result = await executeExtrude(promptData);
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

            // Check Mereological Mandate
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
  process.stderr.write("DRP-VIPER-808: stdio transport active. MCP 2025-11-25.\n");
}

main().catch((err) => {
  process.stderr.write(`DRP-VIPER-808: Fatal — ${err.message}\n`);
  process.exit(1);
});
