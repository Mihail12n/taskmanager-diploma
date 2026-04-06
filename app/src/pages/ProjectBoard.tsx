import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { projectService } from '@/services/projects';
import { taskService } from '@/services/tasks';
import { useProjectStore } from '@/store/projectStore';
import { useTaskStore } from '@/store/taskStore';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { TaskCard } from '@/components/TaskCard';
import { TaskModal } from '@/components/TaskModal';
import { 
  Plus, ArrowLeft, Users, UserPlus, 
  Trash2, Crown, Shield 
} from 'lucide-react';
import { toast } from 'sonner';
import type { TaskStatus } from '@/types';

const columns: { id: TaskStatus; title: string; color: string }[] = [
  { id: 'todo', title: 'К выполнению', color: 'bg-slate-100' },
  { id: 'in-progress', title: 'В работе', color: 'bg-blue-50' },
  { id: 'review', title: 'На проверке', color: 'bg-yellow-50' },
  { id: 'done', title: 'Выполнено', color: 'bg-green-50' },
];

export function ProjectBoard() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { currentProject, setCurrentProject } = useProjectStore();
  const { tasks, setTasks, updateTask } = useTaskStore();
  
  const [, setIsLoading] = useState(true);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isMembersDialogOpen, setIsMembersDialogOpen] = useState(false);
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberRole, setNewMemberRole] = useState('member');
  const [isAddingMember, setIsAddingMember] = useState(false);

  useEffect(() => {
    if (id) {
      loadProject();
      loadTasks();
    }
  }, [id]);

  const loadProject = async () => {
    try {
      const response = await projectService.getProject(id!);
      setCurrentProject(response.project);
    } catch (error) {
      toast.error('Ошибка загрузки проекта');
      navigate('/');
    }
  };

  const loadTasks = async () => {
    setIsLoading(true);
    try {
      const response = await taskService.getTasks(id!);
      setTasks(response.tasks);
    } catch (error) {
      toast.error('Ошибка загрузки задач');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddMember = async () => {
    if (!newMemberEmail.trim()) {
      toast.error('Введите email пользователя');
      return;
    }

    setIsAddingMember(true);
    try {
      await projectService.addMember(id!, newMemberEmail, newMemberRole);
      toast.success('Участник добавлен');
      setNewMemberEmail('');
      loadProject();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Ошибка добавления участника');
    } finally {
      setIsAddingMember(false);
    }
  };

  const handleRemoveMember = async (userId: string) => {
    try {
      await projectService.removeMember(id!, userId);
      toast.success('Участник удален');
      loadProject();
    } catch (error) {
      toast.error('Ошибка удаления участника');
    }
  };

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData('taskId', taskId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = async (e: React.DragEvent, status: TaskStatus) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    const task = tasks.find((t) => t._id === taskId);
    
    if (task && task.status !== status) {
      try {
        const response = await taskService.updateTask(taskId, { status });
        updateTask(response.task);
        toast.success('Статус задачи обновлен');
      } catch (error) {
        toast.error('Ошибка обновления статуса');
      }
    }
  };

  const getTasksByStatus = (status: TaskStatus) => {
    return tasks
      .filter((task) => task.status === status)
      .sort((a, b) => a.order - b.order);
  };

  const getUserRole = () => {
    if (!currentProject || !user) return null;
    return currentProject.members.find((m) => m.user._id === user._id)?.role;
  };

  const isAdmin = () => {
    const role = getUserRole();
    return role === 'owner' || role === 'admin';
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'owner':
        return <Crown className="h-4 w-4 text-yellow-500" />;
      case 'admin':
        return <Shield className="h-4 w-4 text-blue-500" />;
      default:
        return null;
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'owner':
        return 'Владелец';
      case 'admin':
        return 'Админ';
      default:
        return 'Участник';
    }
  };

  if (!currentProject) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="bg-background border-b">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold">{currentProject.name}</h1>
                <p className="text-muted-foreground text-sm">
                  {currentProject.description || 'Нет описания'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Dialog open={isMembersDialogOpen} onOpenChange={setIsMembersDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <Users className="h-4 w-4 mr-2" />
                    Участники
                    <Badge variant="secondary" className="ml-2">
                      {currentProject.members.length}
                    </Badge>
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Участники проекта</DialogTitle>
                  </DialogHeader>
                  
                  <div className="space-y-4 py-4">
                    {isAdmin() && (
                      <div className="space-y-2">
                        <Label>Добавить участника</Label>
                        <div className="flex gap-2">
                          <Input
                            placeholder="Email пользователя"
                            value={newMemberEmail}
                            onChange={(e) => setNewMemberEmail(e.target.value)}
                          />
                          <Select value={newMemberRole} onValueChange={setNewMemberRole}>
                            <SelectTrigger className="w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="member">Участник</SelectItem>
                              <SelectItem value="admin">Админ</SelectItem>
                            </SelectContent>
                          </Select>
                          <Button onClick={handleAddMember} disabled={isAddingMember}>
                            <UserPlus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )}

                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {currentProject.members.map((member) => (
                        <div
                          key={member.user._id}
                          className="flex items-center justify-between p-2 rounded-lg border"
                        >
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                              {member.user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)}
                            </div>
                            <div>
                              <p className="font-medium text-sm">{member.user.name}</p>
                              <p className="text-xs text-muted-foreground">{member.user.email}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              {getRoleIcon(member.role)}
                              {getRoleLabel(member.role)}
                            </div>
                            {isAdmin() && member.role !== 'owner' && member.user._id !== user?._id && (
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-red-500"
                                onClick={() => handleRemoveMember(member.user._id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </DialogContent>
              </Dialog>

              <Button onClick={() => setIsTaskModalOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Новая задача
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="container py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {columns.map((column) => (
            <div
              key={column.id}
              className={`${column.color} rounded-lg p-4 min-h-[500px]`}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, column.id)}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">{column.title}</h3>
                <Badge variant="secondary">
                  {getTasksByStatus(column.id).length}
                </Badge>
              </div>

              <div className="space-y-3">
                {getTasksByStatus(column.id).map((task) => (
                  <div
                    key={task._id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task._id)}
                  >
                    <TaskCard task={task} onUpdate={loadTasks} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Task Modal */}
      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        onUpdate={loadTasks}
        projectId={id}
      />
    </div>
  );
}
