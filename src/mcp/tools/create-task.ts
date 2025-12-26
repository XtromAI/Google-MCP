import { TaskService } from '../../services/tasks.js';

export const CREATE_TASK_TOOL = {
  name: 'create_task',
  description: 'Create a new task in a Google Task list',
  inputSchema: {
    type: 'object',
    properties: {
      list_id: { type: 'string', description: 'The ID of the task list' },
      title: { type: 'string', description: 'Title of the task' },
      notes: { type: 'string', description: 'Notes or description' },
      due: { type: 'string', description: 'Due date in ISO 8601 format (YYYY-MM-DDTHH:mm:ss.sssZ)' },
    },
    required: ['list_id', 'title'],
  },
};

export async function handleCreateTask(args: any, service: TaskService) {
  const { list_id, title, notes, due } = args;
  return await service.createTask(list_id, title, notes, due);
}
