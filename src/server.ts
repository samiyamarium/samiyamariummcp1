import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

export const server = new McpServer({
  name: "mcp-engineer-marium",
  version: "0.1.0",
});

server.tool(
  "greet",
  "Returns a friendly greeting for a given name",
  {
    name: z.string().min(1).describe("Name of the person to greet"),
  },
  async ({ name }) => {
    return {
      content: [
        {
          type: "text",
          text: `Hello, ${name}! Your first MCP tool works.`,
        },
      ],
    };
  }
);

server.resource(
  "server-info",
  "marium://info",
  async (uri) => ({
    contents: [
      {
        uri: uri.href,
        mimeType: "text/plain",
        text: "mcp-engineer-marium v0.1.0 — running locally over stdio.",
      },
    ],
  })
);
