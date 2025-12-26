# Implementation Plan: Google Tasks MCP Server

**Branch**: `001-init-google-tasks` | **Date**: 2025-12-23 | **Spec**: [specs/001-init-google-tasks/spec.md](specs/001-init-google-tasks/spec.md)
**Input**: Feature specification from `/specs/001-init-google-tasks/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Implement a Model Context Protocol (MCP) server for Google Tasks using Node.js and TypeScript. The server will allow AI agents (specifically Gemini CLI) to read task lists and tasks, and perform actions like creating, updating, and completing tasks. It features a local-first OAuth2 authentication flow, secure local token storage, and a modular architecture to support future Google Workspace integrations.

## Technical Context

**Language/Version**: Node.js (Latest LTS), TypeScript 5.x
**Primary Dependencies**: `@modelcontextprotocol/sdk`, `googleapis`, `dotenv`
**Storage**: Local JSON files (`.token.json`, `client_secret.json`)
**Testing**: Manual verification via MCP client (Gemini CLI)
**Target Platform**: Local machine (Windows/macOS/Linux)
**Project Type**: Single project (CLI/Server)
**Performance Goals**: <2s API response time, <1s startup
**Constraints**: Zero-cost, local-first, headless operation, clean stdio (logging to file)
**Scale/Scope**: Personal use, single user

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] **I. Local-First Security**: Tokens and secrets stored locally, git-ignored.
- [x] **II. Zero-Cost Architecture**: Uses Google Cloud Free Tier.
- [x] **III. Headless Usability**: Interactive auth once, then silent operation.
- [x] **IV. MCP Compliance**: Implements Resources and Tools as specified.
- [x] **V. Tech Stack Consistency**: Node.js + TypeScript + `googleapis`.
- [x] **VI. Modular Extensibility**: Architecture separates Google API logic from MCP layer.

## Project Structure

### Documentation (this feature)

```text
specs/001-init-google-tasks/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output
```

### Source Code (repository root)

```text
src/
├── auth/           # OAuth2 client and token management
├── config/         # Configuration loading (dotenv)
├── google/         # Google API client wrappers (Tasks)
├── mcp/            # MCP server implementation
│   ├── resources/  # Resource handlers (task-lists, tasks)
│   └── tools/      # Tool handlers (create, update, complete)
├── services/       # Business logic and data transformation
├── utils/          # Shared utilities (logger, date parsing)
└── index.ts        # Application entry point
```

**Structure Decision**: Single project structure with modular separation of concerns (Auth, Google API, MCP Layer) to facilitate future extensions (e.g., adding `src/google/gmail` later).

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

N/A - Fully compliant.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
