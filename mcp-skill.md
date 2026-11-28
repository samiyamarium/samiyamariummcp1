---
name: "mcp-engineer-marium"
description: "MCP server skill providing a greeting tool and server info resource for Claude Desktop."
version: "0.1.0"
---

# MCP: mcp-engineer-marium

A lightweight MCP server implementing basic tools and resources using the MCP SDK.

## Setup
1. **Prerequisites**: [Node.js](https://nodejs.org/) (v18+)
2. **Install Dependencies**:
   ```bash
   npm install
   ```

## Claude Desktop Configuration
Add this to your `claude_desktop_config.json`:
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

## Features
### Tools
- **`greet`**: Generates a friendly greeting.
  - **Inputs**: `name` (string, required) - Person to greet.
  - **Returns**: Text content greeting the user.

### Resources
- **`server-info`**: URI `marium://info`
  - **Returns**: Server version and operational status.

## Commands
- **Dev**: `npm run dev` (run via tsx)
- **Build**: `npm run build` (if configured)
- **Test**: `npm test`
