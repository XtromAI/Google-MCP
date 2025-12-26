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

> **Important:** You must enable the Google Tasks API in your Google Cloud project before using this server. See https://console.cloud.google.com/apis/library/tasks.googleapis.com
> 
> **Note:** When your OAuth app is in "testing" status, you must add your Google account as a test user in the OAuth consent screen. Go to [OAuth consent screen](https://console.cloud.google.com/apis/credentials/consent) and add your email under "Test users". Only test users can authenticate while the app is in testing mode.

### 1. Create a Google Cloud Project

1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Click the project dropdown (top left) and select **New Project**. Give it a name and create it.
3. Make sure your new project is selected in the top project selector.

### 2. Enable the Google Tasks API

1. In the same project, go to [APIs & Services → Library](https://console.cloud.google.com/apis/library).
2. Search for **Google Tasks API**.
3. Click it, then click **Enable**.

### 3. Configure OAuth Consent Screen and Create OAuth2 Credentials

1. Go to [APIs & Services → Credentials](https://console.cloud.google.com/apis/credentials).
2. If prompted, configure the **OAuth consent screen** first:
  - Choose **External** user type (for personal use).
  - Set an app name, user support email, and developer email.
  - Save and continue through the remaining steps (defaults are fine for personal use).
3. Still on the **Credentials** page, click **Create Credentials → OAuth client ID**.
4. For **Application type**, select **Desktop app**.
5. Give the client a name and click **Create**.
6. Click **Download JSON** to get your `client_secret.json` file.
7. Place `client_secret.json` in the root of this project (same folder as `package.json`).

### 4. Local Prerequisites

- Node.js 20+
- Google Cloud project with Google Tasks API enabled
- OAuth2 Client ID and Secret (Desktop app JSON downloaded as `client_secret.json`)

### 5. Install and Build

From the project root:

```bash
npm install
npm run build
```

### 6. Local Configuration

- Ensure `client_secret.json` is in the project root.
- (Optional) Copy `.env.example` to `.env` if you want to override default paths.

### 7. First-Time Authentication

1. From the project root, run:
  ```bash
  npm start
  ```
2. Follow the printed URL to authorize the app with your Google account.
3. Paste the returned code back into the terminal when prompted.
4. A `.token.json` file will be created in the project root and reused for future runs.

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
- `list_tasks`: List tasks in a specific task list (optionally including completed tasks).
- `create_task`: Create a new task.
- `complete_task`: Mark a task as completed.
- `update_task`: Update a task.

## Resources

- `task-lists://all`: JSON list of all task lists.
- `tasks://{listId}/tasks`: JSON list of tasks in a specific list.
