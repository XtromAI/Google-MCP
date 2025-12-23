import { TaskService } from '../../services/tasks.js';

export const LIST_TASKS_TOOL = {
  name: 'list_tasks',
  description: 'List tasks in a specific Google Task list',
  inputSchema: {
    type: 'object',
    properties: {
      list_id: { type: 'string', description: 'The ID of the task list' },
      show_completed: { type: 'boolean', description: 'Whether to include completed tasks (default: false)' },
    },
    required: ['list_id'],
  },
};

export async function handleListTasks(args: any, service: TaskService) {
  const { list_id, show_completed } = args;
  const tasks = await service.getTasks(list_id, Boolean(show_completed));
  return tasks;
}
