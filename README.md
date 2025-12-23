# Google Tasks MCP Server

A Model Context Protocol (MCP) server for Google Tasks.

## Features

- List task lists
- List tasks in a list
- Create new tasks
- Complete tasks
- Update tasks (title, notes, due date)
- OAuth2 authentication with Google

## Setup

1. **Prerequisites**:
   - Node.js 20+
   - Google Cloud Project with Tasks API enabled
   - OAuth2 Client ID and Secret (Desktop App)

2. **Installation**:
   ```bash
   npm install
   npm run build
   ```

3. **Configuration**:
   - Download your `client_secret.json` from Google Cloud Console and place it in the root directory.
   - Copy `.env.example` to `.env` (optional, defaults are usually fine).

4. **Authentication**:
   - Run the server manually once to authenticate:
     ```bash
     npm start
     ```
   - Follow the instructions to visit the URL and paste the code.
   - A `.token.json` file will be created.

## Usage with Gemini CLI (or other MCP clients)

Add the server to your MCP configuration:

```json
{
  "mcpServers": {
    "google-tasks": {
      "command": "node",
      "args": ["path/to/google-mcp/dist/index.js"],
      "env": {
        "GOOGLE_CLIENT_SECRET_PATH": "path/to/client_secret.json",
        "GOOGLE_TOKEN_PATH": "path/to/.token.json"
      }
    }
  }
}
```

## Tools

- `list_task_lists`: List all task lists.
- `create_task`: Create a new task.
- `complete_task`: Mark a task as completed.
- `update_task`: Update a task.

## Resources

- `task-lists://all`: JSON list of all task lists.
- `tasks://{listId}/tasks`: JSON list of tasks in a specific list.
