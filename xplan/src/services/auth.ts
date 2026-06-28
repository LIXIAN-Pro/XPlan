import { apiRequest, setToken, setUserId, clearToken, clearUserId } from './api';

interface AuthResponse {
  token: string;
  userId: number;
  phone: string;
}

export async function login(phone: string, password: string): Promise<AuthResponse> {
  const data = await apiRequest<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ phone, password }),
  });
  setToken(data.token);
  setUserId(data.userId);
  return data;
}

export async function register(phone: string, password: string): Promise<AuthResponse> {
  const data = await apiRequest<AuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ phone, password }),
  });
  setToken(data.token);
  setUserId(data.userId);
  return data;
}

export function logout(): void {
  clearToken();
  clearUserId();
  localStorage.removeItem('xplan_data');
}
