import {
  People,
  PeopleInsert,
  PeopleUpdate,
  PeopleWithCompany,
  ProspectsListResponse,
  ProspectsQueryParams,
} from '@/types/database'

export const peoplesApi = {
  // Get paginated list of peoples with search
  getList: async (params: ProspectsQueryParams = {}): Promise<ProspectsListResponse> => {
    const searchParams = new URLSearchParams()

    if (params.page) searchParams.set('page', params.page.toString())
    if (params.limit) searchParams.set('limit', params.limit.toString())
    if (params.search) searchParams.set('search', params.search)

    const response = await fetch(`/api/peoples?${searchParams}`)

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to fetch peoples')
    }

    return response.json()
  },

  // Legacy: Get all peoples (no pagination)
  getAll: async (): Promise<People[]> => {
    const response = await fetch('/api/peoples?limit=1000')

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to fetch peoples')
    }

    const result: ProspectsListResponse = await response.json()
    return result.data
  },

  getById: async (id: string): Promise<PeopleWithCompany> => {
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
