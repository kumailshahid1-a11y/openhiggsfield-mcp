import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

function createServer() {
  const server = new McpServer({
    name: "OpenHiggsfield Remote Gateway",
    version: "1.0.0"
  });

  server.registerTool(
    "gateway_status",
    {
      description: "Check the status of the OpenHiggsfield remote gateway.",
      inputSchema: {
        name: z.string().optional()
      }
    },
    async ({ name }) => ({
      content: [{
        type: "text",
        text: `OpenHiggsfield MCP gateway is online. Hello ${name ?? "there"}! No paid generation services are enabled.`
      }]
    })
  );

  return server;
}

const handler = createMcpHandler(createServer);

export default {
  fetch(request, env, ctx) {
    return handler(request, env, ctx);
  }
};
