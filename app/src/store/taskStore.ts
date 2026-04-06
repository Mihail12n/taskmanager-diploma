import { create } from 'zustand';
import type { Task, TaskStatus } from '@/types';

interface TaskState {
  tasks: Task[];
  currentTask: Task | null;
  isLoading: boolean;
  error: string | null;
  setTasks: (tasks: Task[]) => void;
  setCurrentTask: (task: Task | null) => void;
  addTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  removeTask: (taskId: string) => void;
  moveTask: (taskId: string, newStatus: TaskStatus, newOrder?: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useTaskStore = create<TaskState>((set) => ({
  tasks: [],
  currentTask: null,
  isLoading: false,
  error: null,
  setTasks: (tasks) => set({ tasks }),
  setCurrentTask: (task) => set({ currentTask: task }),
  addTask: (task) => set((state) => ({ 
    tasks: [...state.tasks, task] 
  })),
  updateTask: (task) => set((state) => ({
    tasks: state.tasks.map((t) => 
      t._id === task._id ? task : t
    ),
    currentTask: state.currentTask?._id === task._id 
      ? task 
      : state.currentTask,
  })),
  removeTask: (taskId) => set((state) => ({
    tasks: state.tasks.filter((t) => t._id !== taskId),
    currentTask: state.currentTask?._id === taskId 
      ? null 
      : state.currentTask,
  })),
  moveTask: (taskId, newStatus, newOrder) => set((state) => ({
    tasks: state.tasks.map((t) => 
      t._id === taskId 
        ? { ...t, status: newStatus, ...(newOrder !== undefined && { order: newOrder }) }
        : t
    ),
  })),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
}));
