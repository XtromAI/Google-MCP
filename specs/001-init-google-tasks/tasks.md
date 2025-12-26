# Tasks: Google Tasks MCP Server

**Input**: Design documents from `specs/001-init-google-tasks/`
**Prerequisites**: plan.md, spec.md

**Organization**: Tasks are grouped by User Story (Phase 3+) to enable independent implementation.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 [P] Initialize project with package.json and tsconfig.json `package.json`
- [x] T002 [P] Install dependencies (@modelcontextprotocol/sdk, googleapis, dotenv) `package.json`
- [x] T003 [P] Configure environment variables and gitignore `.env`, `.gitignore`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [x] T004 [P] Implement Logger utility `src/utils/logger.ts`
- [x] T005 [P] Implement Config loader `src/config/env.ts`
- [x] T006 [P] Implement OAuth2 Client wrapper and token management (ensure 0600 permissions) `src/auth/oauth.ts`
- [x] T007 [P] Implement Base Google Client wrapper `src/google/client.ts`
- [x] T008 [P] Setup Base MCP Server structure `src/index.ts`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Initial Setup & Authentication (Priority: P1)

**Goal**: Authenticate the MCP server with Google Account once.

- [x] T009 [US1] Integrate OAuth flow into Server startup `src/index.ts`
- [x] T010 [US1] Manual verification: Authenticate with Google and verify token storage

**Checkpoint**: Server can authenticate and start successfully.

---

## Phase 4: User Story 2 - View Task Lists & Tasks (Priority: P1)

**Goal**: Allow AI to list task lists and tasks.

- [x] T011 [P] [US2] Add listTaskLists and listTasks methods to Google Client `src/google/client.ts`
- [x] T012 [P] [US2] Implement Task Service for fetching lists and tasks `src/services/tasks.ts`
- [x] T013 [P] [US2] Implement task-lists://all resource `src/mcp/resources/task-lists.ts`
- [x] T014 [P] [US2] Implement tasks://{listId}/tasks resource (support ?show_completed=true) `src/mcp/resources/tasks.ts`
- [x] T015 [P] [US2] Implement list_task_lists tool `src/mcp/tools/list-lists.ts`
- [x] T016 [US2] Register US2 resources and tools in server `src/index.ts`
- [x] T017 [US2] Manual verification: Verify listing tasks and lists via MCP inspector

**Checkpoint**: AI can read task data.

---

## Phase 5: User Story 3 - Create & Complete Tasks (Priority: P2)

**Goal**: Allow AI to add new tasks or mark them as done.

- [x] T018 [P] [US3] Add createTask and completeTask methods to Google Client `src/google/client.ts`
- [x] T019 [P] [US3] Update Task Service with create/complete logic `src/services/tasks.ts`
- [x] T020 [P] [US3] Implement create_task tool `src/mcp/tools/create-task.ts`
- [x] T021 [P] [US3] Implement complete_task tool `src/mcp/tools/complete-task.ts`
- [x] T022 [US3] Register US3 tools in server `src/index.ts`
- [x] T023 [US3] Manual verification: Create and complete a task

**Checkpoint**: AI can create and complete tasks.

---

## Phase 6: User Story 4 - Update Tasks (Priority: P3)

**Goal**: Allow AI to update details of an existing task.

- [x] T024 [P] [US4] Add updateTask method to Google Client `src/google/client.ts`
- [x] T025 [P] [US4] Update Task Service with update logic `src/services/tasks.ts`
- [x] T026 [P] [US4] Implement update_task tool `src/mcp/tools/update-task.ts`
- [x] T027 [US4] Register US4 tool in server `src/index.ts`
- [x] T028 [US4] Manual verification: Update a task's details

**Checkpoint**: AI can update tasks.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements and hardening

- [x] T029 [P] Implement exponential backoff for API rate limits `src/utils/retry.ts`
- [x] T030 [P] Final code cleanup and documentation update `README.md`
