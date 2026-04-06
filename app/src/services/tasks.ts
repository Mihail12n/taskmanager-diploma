import { taskService as dataTaskService } from './dataService';
import type { Task, Comment, TaskStatus, TaskPriority } from '@/types';

export interface CreateTaskData {
  title: string;
  description?: string;
  assignee?: string;
  priority?: TaskPriority;
  dueDate?: string;
}

export interface UpdateTaskData {
  title?: string;
  description?: string;
  assignee?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: string;
  order?: number;
}

export const taskService = {
  async getTasks(projectId: string): Promise<{ tasks: Task[] }> {
    return dataTaskService.getTasks(projectId);
  },

  async getTask(id: string): Promise<{ task: Task }> {
    return dataTaskService.getTask(id);
  },

  async createTask(projectId: string, data: CreateTaskData): Promise<{ message: string; task: Task }> {
    return dataTaskService.createTask(projectId, data);
  },

  async updateTask(id: string, data: UpdateTaskData): Promise<{ message: string; task: Task }> {
    return dataTaskService.updateTask(id, data);
  },

  async deleteTask(id: string): Promise<{ message: string }> {
    return dataTaskService.deleteTask(id);
  },

  async getComments(taskId: string): Promise<{ comments: Comment[] }> {
    return dataTaskService.getComments(taskId);
  },

  async addComment(taskId: string, text: string): Promise<{ message: string; comment: Comment }> {
    return dataTaskService.addComment(taskId, text);
  },

  async deleteComment(commentId: string): Promise<{ message: string }> {
    return dataTaskService.deleteComment(commentId);
  },
};
