# Feature Specification: Google Tasks MCP Server

**Feature Branch**: `001-init-google-tasks`
**Created**: 2025-12-23
**Status**: Draft
**Input**: User description: "Implement the Google Tasks MCP Server with OAuth2, Task management (Create, Read, Update, Delete/Complete), and Gemini CLI integration."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Initial Setup & Authentication (Priority: P1)

As a developer, I want to authenticate the MCP server with my Google Account once so that I can perform task operations without repeated logins.

**Why this priority**: This is the foundational step; no other features work without authentication.

**Independent Test**: Can be tested by running the server for the first time, completing the OAuth flow, and verifying a token file is created.

**Acceptance Scenarios**:

1. **Given** no local token exists, **When** the server starts, **Then** it should display an authentication URL in the console (stderr).
2. **Given** the user visits the URL and authorizes the app, **When** the user pastes the code into the console, **Then** the server should save a refresh token locally and start successfully.
3. **Given** a valid local token exists, **When** the server starts, **Then** it should skip the interactive flow and start immediately.

---

### User Story 2 - View Task Lists & Tasks (Priority: P1)

As a developer, I want to ask the AI to list my task lists and the tasks within them so that I can see what I need to do.

**Why this priority**: Reading data is the primary way the AI gains context about the user's work.

**Independent Test**: Can be tested by asking the AI "What task lists do I have?" and "What tasks are in my 'Work' list?".

**Acceptance Scenarios**:

1. **Given** the server is running, **When** the AI requests `task-lists://all`, **Then** it should receive a JSON list of all task lists (ID + Title).
2. **Given** a valid list ID, **When** the AI requests `tasks://{listId}/tasks`, **Then** it should receive a JSON list of active tasks in that list.
3. **Given** an invalid list ID, **When** the AI requests tasks, **Then** it should receive a clear error message.

---

### User Story 3 - Create & Complete Tasks (Priority: P2)

As a developer, I want to ask the AI to add new tasks or mark them as done so that I can manage my workflow without leaving my IDE.

**Why this priority**: This enables the "Action" part of the workflow, allowing the AI to be a helpful assistant.

**Independent Test**: Can be tested by asking "Add 'Buy milk' to my Personal list" and "Mark 'Buy milk' as done".

**Acceptance Scenarios**:

1. **Given** a task title and list ID, **When** the AI calls `create_task`, **Then** a new task should appear in the specified Google Task list.
2. **Given** a task ID and list ID, **When** the AI calls `complete_task`, **Then** the task status should update to 'completed' in Google Tasks.
3. **Given** missing required arguments (e.g., no title), **When** the AI calls `create_task`, **Then** the tool execution should fail with a validation error.

---

### User Story 4 - Update Tasks (Priority: P3)

As a developer, I want to ask the AI to update details of an existing task (like due date or notes) so that I can keep my information current.

**Why this priority**: Adds flexibility but is less critical than creation/completion.

**Independent Test**: Can be tested by asking "Update the notes for 'Buy milk' to say '2% only'".

**Acceptance Scenarios**:

1. **Given** a task ID and new notes, **When** the AI calls `update_task`, **Then** the task's notes field should be updated in Google Tasks.
2. **Given** a task ID and new due date, **When** the AI calls `update_task`, **Then** the task's due date should be updated.

### Edge Cases

- What happens when the OAuth token expires? (Should auto-refresh or prompt re-auth)
- What happens when the network is down? (Should return a clear error, not crash)
- What happens if the user deletes the `client_secret.json`? (Should fail gracefully with instructions)

## Clarifications

### Session 2025-12-23
- Q: How should the server handle logging given the stdio constraints of MCP?
  - A: **Log to local file** (e.g., `logs/server.log`). This ensures the standard output remains clean for the MCP protocol while preserving debug history.
- Q: How should date parsing for task due dates be handled?
  - A: **LLM-side conversion**. The tool schema will strictly require ISO 8601 strings. The LLM is responsible for converting natural language (e.g., "next Friday") into the correct format before calling the tool.
- Q: Should completed tasks be included in the default task list view?
  - A: **Filter completed by default**. The `tasks://{listId}/tasks` resource will return only active tasks to save context window space. The query parameter `?show_completed=true` will be used to retrieve completed tasks if explicitly requested.
- Q: How should configuration and secrets (like Client ID/Secret) be managed?
  - A: **Use `dotenv`**. The application will load configuration from a `.env` file. This file will be git-ignored to prevent accidental commitment of secrets.
- Q: How should API rate limits and transient errors be handled?
  - A: **Exponential Backoff**. The system will automatically retry requests that fail with rate limit errors (HTTP 429) or transient server errors (HTTP 5xx) using an exponential backoff strategy to ensure reliability.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST authenticate with Google Tasks API using OAuth2.
- **FR-002**: System MUST store authentication tokens locally and securely.
- **FR-003**: System MUST expose `task-lists://all` resource to list all task lists.
- **FR-004**: System MUST expose `tasks://{listId}/tasks` resource to list tasks in a specific list.
- **FR-005**: System MUST provide `create_task` tool to add new tasks.
- **FR-006**: System MUST provide `complete_task` tool to mark tasks as completed.
- **FR-007**: System MUST provide `update_task` tool to modify existing tasks.
- **FR-008**: System MUST provide `list_task_lists` tool to help the model find list IDs.
- **FR-009**: System MUST operate in a headless mode after initial setup.
- **FR-010**: System MUST log operational events and errors to a local rotating log file (e.g., `logs/server.log`) to ensure stdio remains clean for MCP.
- **FR-011**: System MUST enforce ISO 8601 format for all date inputs in tool schemas, relying on the LLM for natural language conversion.
- FR-012: System MUST filter out completed tasks by default in list views, providing the `?show_completed=true` query parameter to include them if requested.
- **FR-013**: System MUST use `dotenv` to load configuration and secrets from a `.env` file.
- **FR-014**: System MUST implement exponential backoff retry logic for handling Google API rate limits (HTTP 429) and transient server errors (HTTP 5xx).

### Key Entities *(include if feature involves data)*

- **TaskList**: Represents a Google Task List (id, title).
- **Task**: Represents a Google Task (id, title, notes, status, due, links).

## Success Criteria

*   **Quantitative**:
    *   Initial auth flow takes < 2 minutes to complete.
    *   Server startup time (with existing token) is < 1 second.
    *   API operations (read/write) complete within 2 seconds (network dependent).
*   **Qualitative**:
    *   User can successfully manage tasks using natural language via Gemini CLI.
    *   No manual re-authentication is required between sessions.
    *   Error messages are descriptive enough for the AI to self-correct.

## Assumptions

*   User has a Google Cloud Project with Tasks API enabled.
*   User has generated and downloaded `client_secret.json`.
*   User has Node.js and npm installed.
*   The environment allows outbound HTTPS connections to Google APIs.
- **[Entity 2]**: [What it represents, relationships to other entities]

## Success Criteria *(mandatory)*

<!--
  ACTION REQUIRED: Define measurable success criteria.
  These must be technology-agnostic and measurable.
-->

### Measurable Outcomes

- **SC-001**: [Measurable metric, e.g., "Users can complete account creation in under 2 minutes"]
- **SC-002**: [Measurable metric, e.g., "System handles 1000 concurrent users without degradation"]
- **SC-003**: [User satisfaction metric, e.g., "90% of users successfully complete primary task on first attempt"]
- **SC-004**: [Business metric, e.g., "Reduce support tickets related to [X] by 50%"]
