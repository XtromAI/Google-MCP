import { TaskService } from '../../services/tasks.js';

export const TASKS_RESOURCE_TEMPLATE = 'tasks://{listId}/tasks';

export async function handleTasksResource(uri: string, service: TaskService) {
  const parsedUrl = new URL(uri);
  const listId = parsedUrl.hostname;
  const showCompleted = parsedUrl.searchParams.get('show_completed') === 'true';
  
  const tasks = await service.getTasks(listId, showCompleted);
  
  return {
    contents: [{
      uri: uri,
      mimeType: 'application/json',
      text: JSON.stringify(tasks, null, 2),
    }],
  };
}
