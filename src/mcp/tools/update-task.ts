import { TaskService } from '../../services/tasks.js';

export const UPDATE_TASK_TOOL = {
  name: 'update_task',
  description: 'Update an existing task in a Google Task list',
  inputSchema: {
    type: 'object',
    properties: {
      list_id: { type: 'string', description: 'The ID of the task list' },
      task_id: { type: 'string', description: 'The ID of the task to update' },
      title: { type: 'string', description: 'New title of the task' },
      notes: { type: 'string', description: 'New notes or description' },
      due: { type: 'string', description: 'New due date in ISO 8601 format (YYYY-MM-DDTHH:mm:ss.sssZ)' },
    },
    required: ['list_id', 'task_id'],
  },
};

export async function handleUpdateTask(args: any, service: TaskService) {
  const { list_id, task_id, title, notes, due } = args;
  return await service.updateTask(list_id, task_id, title, notes, due);
}
