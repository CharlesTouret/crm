import { People, PeopleInsert, PeopleUpdate } from '@/types/database'

export const peoplesApi = {
  getAll: async (): Promise<People[]> => {
    const response = await fetch('/api/peoples')

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to fetch peoples')
    }

    return response.json()
  },

  getById: async (id: string): Promise<People> => {
    const response = await fetch(`/api/peoples/${id}`)

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to fetch person')
    }

    return response.json()
  },

  create: async (data: PeopleInsert): Promise<People> => {
    const response = await fetch('/api/peoples', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to create person')
    }

    return response.json()
  },

  update: async (id: string, data: PeopleUpdate): Promise<People> => {
    const response = await fetch(`/api/peoples/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to update person')
    }

    return response.json()
  },

  delete: async (id: string): Promise<void> => {
    const response = await fetch(`/api/peoples/${id}`, {
      method: 'DELETE',
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to delete person')
    }
  },
}
