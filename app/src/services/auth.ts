import { authService as dataAuthService } from './dataService';
import type { LoginCredentials, RegisterCredentials, User } from '@/types';

interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    return dataAuthService.login(credentials);
  },

  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    return dataAuthService.register(credentials);
  },

  async getCurrentUser(): Promise<{ user: User }> {
    return dataAuthService.getCurrentUser();
  },

  async updateProfile(updates: { name?: string; avatar?: string }): Promise<{ message: string; user: User }> {
    const { user } = await dataAuthService.getCurrentUser();
    return { message: 'Профиль обновлен', user: { ...user, ...updates } };
  },
};
