import type { User, Project, Task, Comment } from '@/types';

const currentUser: User = {
  _id: '1',
  email: 'demo@example.com',
  name: 'Демо Пользователь',
  createdAt: new Date().toISOString(),
};

let mockProjects: Project[] = [
  {
    _id: '1',
    name: 'Веб-приложение TaskManager',
    description: 'Разработка системы управления проектами и задачами',
    owner: currentUser,
    members: [
      { user: currentUser, role: 'owner' },
      { user: { _id: '2', email: 'ivan@example.com', name: 'Иван Петров' }, role: 'admin' },
      { user: { _id: '3', email: 'maria@example.com', name: 'Мария Сидорова' }, role: 'member' },
    ],
    startDate: new Date().toISOString(),
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '2',
    name: 'Мобильное приложение',
    description: 'Разработка мобильной версии для iOS и Android',
    owner: currentUser,
    members: [
      { user: currentUser, role: 'owner' },
      { user: { _id: '4', email: 'alex@example.com', name: 'Алексей Иванов' }, role: 'member' },
    ],
    startDate: new Date().toISOString(),
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

let mockTasks: Task[] = [
  {
    _id: '1',
    title: 'Создать дизайн главной страницы',
    description: 'Разработать макет главной страницы в Figma',
    project: '1',
    assignee: { _id: '2', email: 'ivan@example.com', name: 'Иван Петров' },
    creator: currentUser,
    status: 'done',
    priority: 'high',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    order: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '2',
    title: 'Настроить аутентификацию',
    description: 'Реализовать вход и регистрацию пользователей',
    project: '1',
    assignee: { _id: '3', email: 'maria@example.com', name: 'Мария Сидорова' },
    creator: currentUser,
    status: 'in-progress',
    priority: 'urgent',
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    order: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '3',
    title: 'Создать API для проектов',
    description: 'Разработать endpoints для CRUD операций с проектами',
    project: '1',
    assignee: { _id: '2', email: 'ivan@example.com', name: 'Иван Петров' },
    creator: currentUser,
    status: 'todo',
    priority: 'high',
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    order: 2,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '4',
    title: 'Интеграция с базой данных',
    description: 'Подключить MongoDB и настроить модели',
    project: '1',
    assignee: currentUser,
    creator: currentUser,
    status: 'review',
    priority: 'medium',
    dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
    order: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '5',
    title: 'Исследование требований',
    description: 'Провести анализ конкурентов и требований',
    project: '2',
    assignee: { _id: '4', email: 'alex@example.com', name: 'Алексей Иванов' },
    creator: currentUser,
    status: 'done',
    priority: 'medium',
    order: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

let mockComments: Comment[] = [
  {
    _id: '1',
    text: 'Отличная работа! Дизайн выглядит очень современно.',
    task: '1',
    author: currentUser,
    createdAt: new Date().toISOString(),
  },
  {
    _id: '2',
    text: 'Нужно добавить еще несколько вариантов цветовой схемы.',
    task: '1',
    author: { _id: '2', email: 'ivan@example.com', name: 'Иван Петров' },
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const authService = {
  async login(credentials: { email: string; password: string }) {
    await delay(500);
    if (credentials.email === 'demo@example.com' && credentials.password === 'demo') {
      return {
        message: 'Вход выполнен успешно',
        token: 'mock-jwt-token',
        user: currentUser,
      };
    }
    throw new Error('Неверный email или пароль');
  },

  async register(data: { email: string; password: string; name: string }) {
    await delay(500);
    return {
      message: 'Регистрация успешна',
      token: 'mock-jwt-token',
      user: { ...currentUser, email: data.email, name: data.name },
    };
  },

  async getCurrentUser() {
    await delay(300);
    return { user: currentUser };
  },
};

export const projectService = {
  async getProjects() {
    await delay(500);
    return { projects: mockProjects };
  },

  async getProject(id: string) {
    await delay(300);
    const project = mockProjects.find(p => p._id === id);
    if (!project) throw new Error('Проект не найден');
    return { project };
  },

  async createProject(data: { name: string; description?: string; endDate?: string }) {
    await delay(500);
    const newProject: Project = {
      _id: Date.now().toString(),
      name: data.name,
      description: data.description || '',
      owner: currentUser,
      members: [{ user: currentUser, role: 'owner' }],
      startDate: new Date().toISOString(),
      endDate: data.endDate,
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockProjects.push(newProject);
    return { message: 'Проект создан', project: newProject };
  },

  async updateProject(id: string, data: any) {
    await delay(300);
    const index = mockProjects.findIndex(p => p._id === id);
    if (index === -1) throw new Error('Проект не найден');
    mockProjects[index] = { ...mockProjects[index], ...data, updatedAt: new Date().toISOString() };
    return { message: 'Проект обновлен', project: mockProjects[index] };
  },

  async deleteProject(id: string) {
    await delay(300);
    mockProjects = mockProjects.filter(p => p._id !== id);
    mockTasks = mockTasks.filter(t => t.project !== id);
    return { message: 'Проект удален' };
  },

  async addMember(projectId: string, email: string, role: string = 'member') {
    await delay(300);
    const project = mockProjects.find(p => p._id === projectId);
    if (!project) throw new Error('Проект не найден');
    
    const newMember: User = {
      _id: Date.now().toString(),
      email,
      name: email.split('@')[0],
    };
    
    project.members.push({ user: newMember, role: role as any });
    return { message: 'Участник добавлен', project };
  },

  async removeMember(projectId: string, userId: string) {
    await delay(300);
    const project = mockProjects.find(p => p._id === projectId);
    if (!project) throw new Error('Проект не найден');
    project.members = project.members.filter(m => m.user._id !== userId);
    return { message: 'Участник удален', project };
  },
};

export const taskService = {
  async getTasks(projectId: string) {
    await delay(400);
    return { tasks: mockTasks.filter(t => t.project === projectId) };
  },

  async getTask(id: string) {
    await delay(300);
    const task = mockTasks.find(t => t._id === id);
    if (!task) throw new Error('Задача не найдена');
    return { task };
  },

  async createTask(projectId: string, data: any) {
    await delay(500);
    const maxOrder = Math.max(...mockTasks.filter(t => t.project === projectId).map(t => t.order), -1);
    const newTask: Task = {
      _id: Date.now().toString(),
      title: data.title,
      description: data.description || '',
      project: projectId,
      assignee: data.assignee ? { _id: data.assignee, email: '', name: 'Пользователь' } : undefined,
      creator: currentUser,
      status: data.status || 'todo',
      priority: data.priority || 'medium',
      dueDate: data.dueDate,
      order: maxOrder + 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockTasks.push(newTask);
    return { message: 'Задача создана', task: newTask };
  },

  async updateTask(id: string, data: any) {
    await delay(300);
    const index = mockTasks.findIndex(t => t._id === id);
    if (index === -1) throw new Error('Задача не найдена');
    mockTasks[index] = { 
      ...mockTasks[index], 
      ...data, 
      updatedAt: new Date().toISOString(),
      assignee: data.assignee ? { _id: data.assignee, email: '', name: 'Пользователь' } : mockTasks[index].assignee,
    };
    return { message: 'Задача обновлена', task: mockTasks[index] };
  },

  async deleteTask(id: string) {
    await delay(300);
    mockTasks = mockTasks.filter(t => t._id !== id);
    mockComments = mockComments.filter(c => c.task !== id);
    return { message: 'Задача удалена' };
  },

  async getComments(taskId: string) {
    await delay(300);
    return { comments: mockComments.filter(c => c.task === taskId) };
  },

  async addComment(taskId: string, text: string) {
    await delay(300);
    const newComment: Comment = {
      _id: Date.now().toString(),
      text,
      task: taskId,
      author: currentUser,
      createdAt: new Date().toISOString(),
    };
    mockComments.push(newComment);
    return { message: 'Комментарий добавлен', comment: newComment };
  },

  async deleteComment(commentId: string) {
    await delay(300);
    mockComments = mockComments.filter(c => c._id !== commentId);
    return { message: 'Комментарий удален' };
  },
};
