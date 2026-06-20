const BASE = '/api/auth'

export interface LoginPayload {
  username: string
  password: string
}

export interface RegisterPayload {
  full_name: string
  email: string
  username: string
  password: string
}

export interface AuthResponse {
  token: string
  user: {
    id: number
    full_name: string
    email: string
    username: string
    role: string
  }
  message: string
}

async function request<T>(url: string, body: object): Promise<T> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Request failed')
  return data as T
}

export const authApi = {
  login: (payload: LoginPayload) =>
    request<AuthResponse>(`${BASE}/login`, payload),

  register: (payload: RegisterPayload) =>
    request<AuthResponse>(`${BASE}/register`, payload),
}
