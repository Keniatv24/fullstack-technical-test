import { api } from '../lib/api';
import type { LoginPayload, LoginResponse, User } from '../types/auth';

export const loginRequest = async (
  payload: LoginPayload,
): Promise<LoginResponse> => {
  const { data } = await api.post('/auth/login', payload);
  return data;
};

export const getProfileRequest = async (): Promise<User> => {
  const { data } = await api.get('/auth/me');
  return data;
}; 