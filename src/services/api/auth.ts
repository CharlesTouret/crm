export interface User {
  id: string
  email: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface LoginResponse {
  user: User
  message: string
}

export interface AuthError {
  error: string
}

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    })

    const result = await response.json()

    if (!response.ok) {
      throw new Error((result as AuthError).error || 'Login failed')
    }

    return result
  },

  logout: async (): Promise<{ message: string }> => {
    const response = await fetch('/api/auth/logout', {
      method: 'POST',
    })

    const result = await response.json()

    if (!response.ok) {
      throw new Error((result as AuthError).error || 'Logout failed')
    }

    return result
  },

  getCurrentUser: async (): Promise<User> => {
    const response = await fetch('/api/auth/me')

    if (!response.ok) {
      throw new Error('Failed to fetch user')
    }

    const data = await response.json()
    return data.user
  },
}
