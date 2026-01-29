'use client'

import { useState, useCallback } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { peoplesApi } from '@/services/api'
import { Header } from '@/components/layout'
import { ProspectSearchBar, ProspectsTable, ProspectDetailModal } from '@/components/prospects'
import { PeopleWithCompany, PaginationMeta } from '@/types/database'

export default function PeoplesPage() {
  const { t } = useTranslation()

  // State
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [selectedProspect, setSelectedProspect] = useState<PeopleWithCompany | null>(null)
  const limit = 10

  // Fetch prospects
  const { data, isLoading } = useQuery({
    queryKey: ['peoples', page, limit, search],
    queryFn: () => peoplesApi.getList({ page, limit, search }),
  })

  // Handlers
  const handleSearch = useCallback((query: string) => {
    setSearch(query)
    setPage(1) // Reset to first page on new search
  }, [])

  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage)
  }, [])

  const handleRowClick = useCallback((prospect: PeopleWithCompany) => {
    setSelectedProspect(prospect)
  }, [])

  const handleCloseModal = useCallback(() => {
    setSelectedProspect(null)
  }, [])

  // Default pagination when data is not yet loaded
  const pagination: PaginationMeta = data?.pagination || {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <Header />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">{t('prospects.title')}</h1>
          </div>
          <div className="w-full sm:w-80">
            <ProspectSearchBar onSearch={handleSearch} />
          </div>
        </div>

        {/* Table */}
        <ProspectsTable
          data={data?.data || []}
          isLoading={isLoading}
          pagination={pagination}
          onRowClick={handleRowClick}
          onPageChange={handlePageChange}
        />
      </main>

      {/* Detail Modal */}
      <ProspectDetailModal
        prospect={selectedProspect}
        isOpen={!!selectedProspect}
        onClose={handleCloseModal}
      />
    </div>
  )
}
