import type { AuthResponse } from '../types';
import { api } from './client';

async function login(username: string, password: string): Promise<AuthResponse> {
  return api.post<AuthResponse>('/api/auth/login', { username, password });
}

async function register(username: string, password: string, email: string, userType: string): Promise<AuthResponse> {
  return api.post<AuthResponse>('/api/auth/register', { username, password, email, userType });
}

export const authApi = {
  login,
  register,
};