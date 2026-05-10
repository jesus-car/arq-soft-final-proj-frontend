import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, LoginRequest, RegisterRequest, AuthResponse, Role } from '../types';
import { authApi } from './auth';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (credentials: LoginRequest) => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  logout: () => void;
}

const ROLE_MAP: Record<string, Role> = {
  ADMIN_SISTEMA: 'admin',
  CLIENTE: 'cliente',
  VENDEDOR: 'vendedor',
};

function decodeJWT(token: string): User | null {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const payload = JSON.parse(globalThis.atob(base64));
    const rawRole = payload.authorities?.[0]?.role ?? payload.role ?? 'CLIENTE';
    return {
      id: payload.sub ?? payload.id,
      username: payload.sub ?? payload.username,
      email: payload.email ?? '',
      nombre: payload.nombre ?? payload.name ?? payload.sub,
      role: ROLE_MAP[rawRole] ?? 'cliente',
    };
  } catch {
    return null;
  }
}

function buildUser(response: AuthResponse): User {
  const decoded = decodeJWT(response.token);
  return {
    id: decoded?.id ?? response.username,
    username: response.username,
    email: decoded?.email ?? '',
    nombre: decoded?.nombre ?? response.username,
    role: ROLE_MAP[response.role] ?? decoded?.role ?? 'cliente',
  };
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: async (credentials) => {
        const response = await authApi.login(credentials.username, credentials.password);
        set({ user: buildUser(response), token: response.token, isAuthenticated: true });
      },

      register: async (data) => {
        await authApi.register(data.username, data.password, data.email, data.userType);
      },

      logout: () => {
        set({ user: null, token: null, isAuthenticated: false });
      },
    }),
    {
      name: 'nv-auth',
      partialize: (state) => ({ token: state.token, user: state.user }),
      onRehydrateStorage: () => (state) => {
        if (state?.token) {
          const user = decodeJWT(state.token);
          if (user) {
            state.user = user;
            state.isAuthenticated = true;
          }
        }
      },
    }
  )
);
