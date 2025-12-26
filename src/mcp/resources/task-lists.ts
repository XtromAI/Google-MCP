import { TaskService } from '../../services/tasks.js';

export const TASK_LISTS_RESOURCE_URI = 'task-lists://all';

export async function handleTaskListsResource(service: TaskService) {
  const lists = await service.getTaskLists();
  return {
    contents: [{
      uri: TASK_LISTS_RESOURCE_URI,
      mimeType: 'application/json',
      text: JSON.stringify(lists, null, 2),
    }],
  };
}
