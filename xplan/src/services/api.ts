const TOKEN_KEY = 'xplan_token';
// In production, Nginx proxies /xplan-api to the backend.
// In dev, Vite proxies /xplan-api to localhost:3001.
const API_BASE = '/xplan-api';

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

export function isLoggedIn(): boolean {
  return getToken() !== null;
}

export function getUserId(): number | null {
  const id = localStorage.getItem('xplan_user_id');
  return id ? Number(id) : null;
}

export function setUserId(id: number): void {
  localStorage.setItem('xplan_user_id', String(id));
}

export function clearUserId(): void {
  localStorage.removeItem('xplan_user_id');
}

// Generic API request helper
export async function apiRequest<T = any>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || '请求失败');
  }
  return data as T;
}
