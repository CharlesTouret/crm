import { ProspectWithDetails, ProspectsListResponse, ProspectsQueryParams } from '@/types/database'

export const prospectsApi = {
  getList: async (params: ProspectsQueryParams = {}): Promise<ProspectsListResponse> => {
    const searchParams = new URLSearchParams()

    if (params.page) searchParams.set('page', params.page.toString())
    if (params.limit) searchParams.set('limit', params.limit.toString())
    if (params.search) searchParams.set('search', params.search)

    const response = await fetch(`/api/prospects?${searchParams}`)

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to fetch prospects')
    }

    return response.json()
  },

  getById: async (id: string): Promise<ProspectWithDetails> => {
    const response = await fetch(`/api/prospects/${id}`)

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to fetch prospect')
    }

    return response.json()
  },
}
