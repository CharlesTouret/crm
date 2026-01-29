import {
  Prospect2WithDetails,
  Prospects2ListResponse,
  ProspectsQueryParams,
} from '@/types/database'

export const prospects2Api = {
  getList: async (params: ProspectsQueryParams = {}): Promise<Prospects2ListResponse> => {
    const searchParams = new URLSearchParams()

    if (params.page) searchParams.set('page', params.page.toString())
    if (params.limit) searchParams.set('limit', params.limit.toString())
    if (params.search) searchParams.set('search', params.search)

    const response = await fetch(`/api/prospects-2?${searchParams}`)

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to fetch prospects')
    }

    return response.json()
  },

  getById: async (id: string): Promise<Prospect2WithDetails> => {
    const response = await fetch(`/api/prospects-2/${id}`)

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to fetch prospect')
    }

    return response.json()
  },
}
