import { create } from 'zustand';
import { getProfileRequest, loginRequest } from '../services/auth.service';
import type { LoginPayload, User } from '../types/auth';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (payload: LoginPayload) => Promise<void>;
  loadProfile: () => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: localStorage.getItem('access_token'),
  isAuthenticated: !!localStorage.getItem('access_token'),
  isLoading: false,
  error: null,

  login: async (payload) => {
    try {
      set({ isLoading: true, error: null });

      const response = await loginRequest(payload);

      localStorage.setItem('access_token', response.access_token);

      set({
        token: response.access_token,
        user: response.user,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error: any) {
      set({
        error: error?.response?.data?.message || 'No se pudo iniciar sesión',
        isLoading: false,
      });
      throw error;
    }
  },

  loadProfile: async () => {
    const token = get().token;
    if (!token) return;

    try {
      set({ isLoading: true });

      const user = await getProfileRequest();

      set({
        user,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch {
      localStorage.removeItem('access_token');
      set({
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
      });
    }
  },

  logout: () => {
    localStorage.removeItem('access_token');
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      error: null,
    });
  },
}));