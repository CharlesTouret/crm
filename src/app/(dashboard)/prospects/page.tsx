'use client'

import { useState, useCallback, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { Users } from 'lucide-react'
import { prospectsApi } from '@/services/api'
import { SearchBar, DataTable, Pagination, StatusBadge, StatusMap, Column } from '@/components/ui'
import { ProspectDetailModal } from '@/components/prospects/ProspectDetailModal'
import { ProspectWithDetails, PaginationMeta } from '@/types/database'

const statusColorMap: StatusMap = {
  NEW: { bg: 'bg-blue-500/10', text: 'text-blue-500' },
  CONTACTED: { bg: 'bg-yellow-500/10', text: 'text-yellow-500' },
  PENDING: { bg: 'bg-orange-500/10', text: 'text-orange-500' },
  UNQUALIFIED: { bg: 'bg-red-500/10', text: 'text-red-500' },
  QUALIFIED: { bg: 'bg-green-500/10', text: 'text-green-500' },
}

export default function ProspectsPage() {
  const { t } = useTranslation()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [selectedProspectId, setSelectedProspectId] = useState<string | null>(null)

  const { data, isLoading } = useQuery({
    queryKey: ['prospects', page, search],
    queryFn: () => prospectsApi.getList({ page, limit: 10, search: search || undefined }),
  })

  const handleSearchChange = useCallback((value: string) => {
    setSearch(value)
    setPage(1)
  }, [])

  const formatLastContacted = useCallback(
    (date: string | null) => {
      if (!date) return t('prospects.table.never')
      const d = new Date(date)
      const now = new Date()
      const diffDays = Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24))

      if (diffDays === 0) return "Aujourd'hui"
      if (diffDays === 1) return 'Hier'
      if (diffDays < 7) return `${diffDays} jours`
      if (diffDays < 30) return `${Math.floor(diffDays / 7)} sem.`
      return d.toLocaleDateString()
    },
    [t]
  )

  const columns: Column<ProspectWithDetails>[] = useMemo(
    () => [
      {
        key: 'name',
        header: t('prospects.table.name'),
        render: (prospect) => (
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500/10">
              <Users className="h-4 w-4 text-blue-500" />
            </div>
            <span className="font-medium">{prospect.name}</span>
          </div>
        ),
      },
      {
        key: 'company',
        header: t('prospects.table.company'),
        render: (prospect) => prospect.companies?.name || '-',
      },
      {
        key: 'email',
        header: t('prospects.table.email'),
        render: (prospect) => prospect.email || '-',
      },
      {
        key: 'status',
        header: t('prospects.detail.fields.status'),
        render: (prospect) => (
          <StatusBadge
            status={prospect.status}
            statusMap={statusColorMap}
            label={t(`prospects.status.${prospect.status}`)}
          />
        ),
      },
      {
        key: 'lastContacted',
        header: t('prospects.table.lastContacted'),
        render: (prospect) => (
          <span className="text-slate-400">{formatLastContacted(prospect.lastContacted)}</span>
        ),
      },
    ],
    [t, formatLastContacted]
  )

  const defaultPagination: PaginationMeta = {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-white">{t('prospects.title')}</h1>
        <div className="w-full sm:w-72">
          <SearchBar
            placeholder={t('prospects.search.placeholder')}
            defaultValue={search}
            onChange={handleSearchChange}
          />
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-slate-700 bg-slate-800">
        <DataTable
          columns={columns}
          data={data?.data || []}
          isLoading={isLoading}
          emptyMessage={t('prospects.table.empty')}
          loadingMessage={t('prospects.table.loading')}
          onRowClick={(prospect) => setSelectedProspectId(prospect.id)}
          getRowKey={(prospect) => prospect.id}
        />

        {/* Pagination */}
        {data && data.pagination.total > 0 && (
          <Pagination
            pagination={data.pagination || defaultPagination}
            onPageChange={setPage}
            previousText={t('prospects.pagination.previous')}
            nextText={t('prospects.pagination.next')}
            pageText={t('prospects.pagination.page', {
              current: data.pagination.page,
              total: data.pagination.totalPages,
            })}
            showingText={t('prospects.pagination.showing', {
              from: (data.pagination.page - 1) * data.pagination.limit + 1,
              to: Math.min(data.pagination.page * data.pagination.limit, data.pagination.total),
              total: data.pagination.total,
            })}
          />
        )}
      </div>

      {/* Detail Modal */}
      <ProspectDetailModal
        prospectId={selectedProspectId}
        onClose={() => setSelectedProspectId(null)}
      />
    </div>
  )
}
