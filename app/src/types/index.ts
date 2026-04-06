export interface User {
  _id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt?: string;
}

export interface ProjectMember {
  user: User;
  role: 'owner' | 'admin' | 'member';
}

export interface Project {
  _id: string;
  name: string;
  description: string;
  owner: User;
  members: ProjectMember[];
  startDate: string;
  endDate?: string;
  status: 'active' | 'completed' | 'archived';
  createdAt: string;
  updatedAt: string;
}

export type TaskStatus = 'todo' | 'in-progress' | 'review' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Task {
  _id: string;
  title: string;
  description: string;
  project: string;
  assignee?: User;
  creator: User;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  _id: string;
  text: string;
  task: string;
  author: User;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  name: string;
}
