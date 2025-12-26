import { TaskService } from '../../services/tasks.js';

export const COMPLETE_TASK_TOOL = {
  name: 'complete_task',
  description: 'Mark a task as completed',
  inputSchema: {
    type: 'object',
    properties: {
      list_id: { type: 'string', description: 'The ID of the task list' },
      task_id: { type: 'string', description: 'The ID of the task to complete' },
    },
    required: ['list_id', 'task_id'],
  },
};

export async function handleCompleteTask(args: any, service: TaskService) {
  const { list_id, task_id } = args;
  return await service.completeTask(list_id, task_id);
}
