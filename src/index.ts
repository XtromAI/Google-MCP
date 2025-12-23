import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema, ListResourcesRequestSchema, ReadResourceRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { GoogleClient } from './google/client.js';
import { Logger } from './utils/logger.js';
import { TaskService } from './services/tasks.js';
import { TASK_LISTS_RESOURCE_URI, handleTaskListsResource } from './mcp/resources/task-lists.js';
import { TASKS_RESOURCE_TEMPLATE, handleTasksResource } from './mcp/resources/tasks.js';
import { LIST_TASK_LISTS_TOOL, handleListTaskLists } from './mcp/tools/list-lists.js';
import { LIST_TASKS_TOOL, handleListTasks } from './mcp/tools/list-tasks.js';
import { CREATE_TASK_TOOL, handleCreateTask } from './mcp/tools/create-task.js';
import { COMPLETE_TASK_TOOL, handleCompleteTask } from './mcp/tools/complete-task.js';
import { UPDATE_TASK_TOOL, handleUpdateTask } from './mcp/tools/update-task.js';

const server = new Server(
  {
    name: 'google-tasks-mcp',
    version: '1.0.0',
  },
  {
    capabilities: {
      resources: {},
      tools: {},
    },
  }
);

const googleClient = new GoogleClient();
const taskService = new TaskService(googleClient);

async function main() {
  try {
    Logger.info('Starting Google Tasks MCP Server...');
    await googleClient.init();

    // Resource handlers
    server.setRequestHandler(ListResourcesRequestSchema, async () => {
      return {
        resources: [
          {
            uri: TASK_LISTS_RESOURCE_URI,
            name: 'All Task Lists',
            mimeType: 'application/json',
          },
        ],
      };
    });

    server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
      const uri = request.params.uri;
      if (uri === TASK_LISTS_RESOURCE_URI) {
        return await handleTaskListsResource(taskService);
      }
      if (uri.startsWith('tasks://')) {
        return await handleTasksResource(uri, taskService);
      }
      throw new Error(`Resource not found: ${uri}`);
    });

    // Tool handlers
    server.setRequestHandler(ListToolsRequestSchema, async () => {
      return {
        tools: [
          LIST_TASK_LISTS_TOOL,
          LIST_TASKS_TOOL,
          CREATE_TASK_TOOL,
          COMPLETE_TASK_TOOL,
          UPDATE_TASK_TOOL,
        ],
      };
    });

    server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;
      
      if (name === LIST_TASK_LISTS_TOOL.name) {
        const result = await handleListTaskLists(taskService);
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      }
      if (name === LIST_TASKS_TOOL.name) {
        const result = await handleListTasks(args, taskService);
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      }
      if (name === CREATE_TASK_TOOL.name) {
        const result = await handleCreateTask(args, taskService);
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      }
      if (name === COMPLETE_TASK_TOOL.name) {
        const result = await handleCompleteTask(args, taskService);
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      }
      if (name === UPDATE_TASK_TOOL.name) {
        const result = await handleUpdateTask(args, taskService);
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      }
      
      throw new Error(`Tool not found: ${name}`);
    });

    const transport = new StdioServerTransport();
    await server.connect(transport);
    Logger.info('MCP Server connected via stdio');
  } catch (error) {
    Logger.error('Server startup failed', error);
    process.exit(1);
  }
}

main();
