import { GoogleClient } from '../google/client.js';

export class TaskService {
  constructor(private googleClient: GoogleClient) {}

  async getTaskLists() {
    const lists = await this.googleClient.listTaskLists();
    return lists.map(list => ({
      id: list.id,
      title: list.title,
      updated: list.updated,
    }));
  }

  async getTasks(listId: string, showCompleted: boolean) {
    const tasks = await this.googleClient.listTasks(listId, showCompleted);
    return tasks.map(task => ({
      id: task.id,
      title: task.title,
      status: task.status,
      due: task.due,
      notes: task.notes,
      links: task.links,
    }));
  }

  async createTask(listId: string, title: string, notes?: string, due?: string) {
    const task = await this.googleClient.createTask(listId, title, notes, due);
    return {
      id: task.id,
      title: task.title,
      status: task.status,
      due: task.due,
      notes: task.notes,
      links: task.links,
    };
  }

  async completeTask(listId: string, taskId: string) {
    const task = await this.googleClient.completeTask(listId, taskId);
    return {
      id: task.id,
      status: task.status,
    };
  }

  async updateTask(listId: string, taskId: string, title?: string, notes?: string, due?: string) {
    const task = await this.googleClient.updateTask(listId, taskId, title, notes, due);
    return {
      id: task.id,
      title: task.title,
      status: task.status,
      due: task.due,
      notes: task.notes,
      links: task.links,
    };
  }
}
