import type { LoginForm, LoginResponse, RegisterForm, RegisterResponse } from '@/types'

const API_BASE_URL = 'http://localhost:1566/api'

export const register = async (data: RegisterForm): Promise<RegisterResponse> => {
  const response = await fetch(`${API_BASE_URL}/registration`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.message || 'Ошибка регистрации')
  }

  return response.json()
}

export const login = async (data: LoginForm): Promise<LoginResponse> => {
  const response = await fetch(`${API_BASE_URL}/authorization`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.message || 'Ошибка регистрации')
  }

  return response.json()
}

export const logout = async (token: string): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/authorization`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  })

  if (!response.ok) {
    throw new Error('Ошибка при выходе')
  }
}

export const getMissions = async () => {
  const response = await fetch(`${API_BASE_URL}/martian-missions`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${localStorage.getItem('auth_token')}`,
      'Content-Type': 'application/json',
    },
  })

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.message || 'Ошибка получения данных')
  }

  return response.json()
}

export const gagarin = async () => {
  const response = await fetch(`${API_BASE_URL}/gagarin-flight`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${localStorage.getItem('auth_token')}`,
      'Content-Type': 'application/json',
    },
  })

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.message || 'Ошибка получения данных')
  }

  return response.json()
}

export const createMission = async (data: any) => {
  const response = await fetch(`${API_BASE_URL}/martian-missions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${localStorage.getItem('auth_token')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.message || 'Ошибка создания записи')
  }

  return response.json()
}

export const updateMission = async (id: number, data: any) => {
  const response = await fetch(`${API_BASE_URL}/martian-missions/${id}`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${localStorage.getItem('auth_token')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.message || 'Ошибка обновления данных')
  }

  return response.json()
}
