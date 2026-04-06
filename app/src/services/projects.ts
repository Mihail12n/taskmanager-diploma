import { projectService as dataProjectService } from './dataService';
import type { Project } from '@/types';

export interface CreateProjectData {
  name: string;
  description?: string;
  endDate?: string;
}

export interface UpdateProjectData {
  name?: string;
  description?: string;
  status?: 'active' | 'completed' | 'archived';
  endDate?: string;
}

export const projectService = {
  async getProjects(): Promise<{ projects: Project[] }> {
    return dataProjectService.getProjects();
  },

  async getProject(id: string): Promise<{ project: Project }> {
    return dataProjectService.getProject(id);
  },

  async createProject(data: CreateProjectData): Promise<{ message: string; project: Project }> {
    return dataProjectService.createProject(data);
  },

  async updateProject(id: string, data: UpdateProjectData): Promise<{ message: string; project: Project }> {
    return dataProjectService.updateProject(id, data);
  },

  async deleteProject(id: string): Promise<{ message: string }> {
    return dataProjectService.deleteProject(id);
  },

  async addMember(projectId: string, email: string, role?: string): Promise<{ message: string; project: Project }> {
    return dataProjectService.addMember(projectId, email, role);
  },

  async removeMember(projectId: string, userId: string): Promise<{ message: string; project: Project }> {
    return dataProjectService.removeMember(projectId, userId);
  },
};
