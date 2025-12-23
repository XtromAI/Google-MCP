import { TaskService } from '../../services/tasks.js';

export const LIST_TASK_LISTS_TOOL = {
  name: 'list_task_lists',
  description: 'List all Google Task lists to get their IDs',
  inputSchema: {
    type: 'object',
    properties: {},
  },
};

export async function handleListTaskLists(service: TaskService) {
  return await service.getTaskLists();
}
