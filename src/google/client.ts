import { google, tasks_v1 } from 'googleapis';
import { GoogleAuth } from '../auth/oauth.js';
import { Logger } from '../utils/logger.js';
import { withRetry } from '../utils/retry.js';

export class GoogleClient {
  private auth: GoogleAuth;
  private tasks: tasks_v1.Tasks | null = null;

  constructor() {
    this.auth = new GoogleAuth();
  }

  async init() {
    const authClient = await this.auth.getClient();
    this.tasks = google.tasks({ version: 'v1', auth: authClient });
    Logger.info('Google Tasks client initialized');
  }

  getTasksClient(): tasks_v1.Tasks {
    if (!this.tasks) {
      throw new Error('Google Client not initialized');
    }
    return this.tasks;
  }

  async listTaskLists() {
    const client = this.getTasksClient();
    return withRetry(async () => {
      const res = await client.tasklists.list();
      return res.data.items || [];
    });
  }

  async listTasks(tasklist: string, showCompleted = false) {
    const client = this.getTasksClient();
    return withRetry(async () => {
      const res = await client.tasks.list({
        tasklist,
        showCompleted,
        showHidden: showCompleted,
      });
      return res.data.items || [];
    });
  }

  async createTask(tasklist: string, title: string, notes?: string, due?: string) {
    const client = this.getTasksClient();
    return withRetry(async () => {
      const res = await client.tasks.insert({
        tasklist,
        requestBody: {
          title,
          notes,
          due,
        },
      });
      return res.data;
    });
  }

  async completeTask(tasklist: string, task: string) {
    const client = this.getTasksClient();
    return withRetry(async () => {
      const res = await client.tasks.patch({
        tasklist,
        task,
        requestBody: {
          status: 'completed',
        },
      });
      return res.data;
    });
  }

  async updateTask(tasklist: string, task: string, title?: string, notes?: string, due?: string) {
    const client = this.getTasksClient();
    const requestBody: any = {};
    if (title !== undefined) requestBody.title = title;
    if (notes !== undefined) requestBody.notes = notes;
    if (due !== undefined) requestBody.due = due;

    return withRetry(async () => {
      const res = await client.tasks.patch({
        tasklist,
        task,
        requestBody,
      });
      return res.data;
    });
  }
}
