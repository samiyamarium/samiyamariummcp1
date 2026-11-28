---
name: "mcp-engineer-marium"
description: "Greeting and server info MCP skill."
version: "1.0.0"
---

# MCP Skill: mcp-engineer-marium

Simple MCP server with greeting tools and info resources.

## Installation
```bash
npm install
```

## Claude Desktop Config
Add to `claude_desktop_config.json`:
```json
{
  "mcpServers": {
    "mcp-engineer-marium": {
      "command": "npx",
      "args": ["tsx", "C:/Users/Haier/mcp-hello-world/src/index.ts"]
    }
  }
}
```

## API Reference
### Tools
- `greet(name: string)`: Returns a friendly message.

### Resources
- `marium://info`: Returns server version and status.

## Scripts
- `npm run dev`: Start server.
- `npm test`: Run test client.
