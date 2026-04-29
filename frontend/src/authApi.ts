import { apiJson } from './api'

export type AuthUser = {
  name: string
  email: string
}

export type LoginResponse = {
  token: string
  user: AuthUser
}

export async function login(email: string, password: string) {
  return apiJson<LoginResponse>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password, device_name: 'frontend' }),
  })
}

export async function me(token: string) {
  return apiJson<{ user: AuthUser }>('/api/auth/me', {
    method: 'GET',
    token,
  })
}

export async function logout(token: string) {
  return apiJson<{ ok: boolean }>('/api/auth/logout', {
    method: 'POST',
    token,
  })
}
