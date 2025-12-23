<!--
Sync Impact Report:
- Version change: 1.0.0 -> 1.1.0 (Feature Expansion)
- List of modified principles:
    - Modified Principle III: Headless Usability (Target: Gemini CLI)
    - Modified Principle IV: MCP Compliance (Added update_task)
    - Added Principle VI: Modular Extensibility
- Added sections: None
- Removed sections: None
- Templates requiring updates: None
- Follow-up TODOs: None
-->
# Google Tasks MCP Server Constitution

## Core Principles

### I. Local-First Security
Security is paramount for personal data. All authentication tokens (refresh/access tokens) MUST be stored locally on the user's machine. No external servers or intermediate proxies are allowed. Secrets (like `client_secret.json`) and tokens (like `.token.json`) MUST be git-ignored and never committed to version control.

### II. Zero-Cost Architecture
The solution MUST run entirely on the user's local machine and utilize the Google Cloud Free Tier for personal accounts. No paid cloud infrastructure or subscription-based services shall be required for operation.

### III. Headless Usability
The server is designed to be run by an LLM client (specifically Gemini CLI or VS Code). After a one-time interactive OAuth setup, the server MUST operate in a completely headless/silent mode. It must not require user interaction for standard operations (reading lists, creating tasks).

### IV. MCP Compliance
The server MUST strictly adhere to the Model Context Protocol.
- **Resources**: Expose data for reading (e.g., `task-lists://all`, `tasks://{listId}/tasks`).
- **Tools**: Expose actions for modification (e.g., `create_task`, `update_task`, `complete_task`).
- **Prompts**: (Optional) Pre-defined prompts for common workflows.

### V. Tech Stack Consistency
The project MUST be implemented using Node.js and TypeScript.
- **Runtime**: Node.js
- **Language**: TypeScript
- **SDK**: `@modelcontextprotocol/sdk`
- **API Client**: `googleapis`

### VI. Modular Extensibility
The architecture MUST be designed to support future Google Workspace integrations (e.g., Gmail, Calendar) without major refactoring. While the initial focus is on Tasks, the codebase structure should separate concerns by service to facilitate easy expansion.

## Technical Constraints

The implementation MUST follow these technical constraints:
- **Authentication**: OAuth2 flow with local token storage.
- **Configuration**: Environment variables (managed via `dotenv`) or local JSON files for non-sensitive config; secure local files for secrets.
- **Dependencies**: Minimal dependency footprint. Prefer standard libraries where possible, but use `googleapis` for robust API interaction.

## Development Workflow

1.  **Initialization**: `npm init` and `tsc --init`.
2.  **Build**: TypeScript compilation to `dist/`.
3.  **Integration**: Configure MCP client (e.g., Gemini CLI) to point to the built artifact.
4.  **Testing**: Manual verification via MCP client interactions ("Add a task...").

## Governance

This constitution governs the development and maintenance of the Google Tasks MCP Server.
- **Amendments**: Changes to these principles require a version bump and a corresponding update to the Sync Impact Report.
- **Compliance**: All code changes (PRs) must be verified against these principles.
- **Versioning**: Semantic Versioning (MAJOR.MINOR.PATCH) applies to this document.

**Version**: 1.1.0 | **Ratified**: 2025-12-23 | **Last Amended**: 2025-12-23
