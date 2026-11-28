import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

async function run() {
  const transport = new StdioClientTransport({
    command: "npx",
    args: ["tsx", "src/index.ts"],
  });

  const client = new Client(
    {
      name: "test-client",
      version: "1.0.0",
    },
    {
      capabilities: {},
    }
  );

  await client.connect(transport);
  console.log("✅ Connected to MCP server successfully!\n");

  // List tools
  console.log("📋 Listing tools...");
  const tools = await client.listTools();
  console.log(JSON.stringify(tools, null, 2));

  // Call greet tool
  console.log("\n🚀 Calling 'greet' tool with name: 'Gemini'...");
  const result = await client.callTool({
    name: "greet",
    arguments: { name: "Gemini" },
  });
  console.log(JSON.stringify(result, null, 2));

  // List resources
  console.log("\n📦 Listing resources...");
  const resources = await client.listResources();
  console.log(JSON.stringify(resources, null, 2));

  await client.close();
  console.log("\n✨ Test completed successfully!");
}

run().catch((err) => {
  console.error("❌ Test failed:", err);
  process.exit(1);
});
