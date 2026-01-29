'use client'

import { useState, useCallback, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { Users } from 'lucide-react'
import { prospects2Api } from '@/services/api'
import { SearchBar, DataTable, Pagination, StatusBadge, StatusMap, Column } from '@/components/ui'
import { Prospect2DetailModal } from '@/components/prospects2/Prospect2DetailModal'
import { Prospect2WithDetails, PaginationMeta } from '@/types/database'

const statusColorMap: StatusMap = {
  NEW: { bg: 'bg-blue-500/10', text: 'text-blue-500' },
  CONTACTED: { bg: 'bg-yellow-500/10', text: 'text-yellow-500' },
  PENDING: { bg: 'bg-orange-500/10', text: 'text-orange-500' },
  UNQUALIFIED: { bg: 'bg-red-500/10', text: 'text-red-500' },
  QUALIFIED: { bg: 'bg-green-500/10', text: 'text-green-500' },
}

export default function Prospects2Page() {
  const { t } = useTranslation()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [selectedProspectId, setSelectedProspectId] = useState<string | null>(null)

  const { data, isLoading } = useQuery({
    queryKey: ['prospects2', page, search],
    queryFn: () => prospects2Api.getList({ page, limit: 10, search: search || undefined }),
  })

  const handleSearchChange = useCallback((value: string) => {
    setSearch(value)
    setPage(1)
  }, [])

  const formatLastContacted = useCallback(
    (date: string | null) => {
      if (!date) return t('prospects2.table.never')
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

  const columns: Column<Prospect2WithDetails>[] = useMemo(
    () => [
      {
        key: 'name',
        header: t('prospects2.table.name'),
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
        header: t('prospects2.table.company'),
        render: (prospect) => prospect.companies?.name || '-',
      },
      {
        key: 'email',
        header: t('prospects2.table.email'),
        render: (prospect) => prospect.email || '-',
      },
      {
        key: 'status',
        header: t('prospects2.detail.fields.status'),
        render: (prospect) => (
          <StatusBadge
            status={prospect.status}
            statusMap={statusColorMap}
            label={t(`prospects2.status.${prospect.status}`)}
          />
        ),
      },
      {
        key: 'lastContacted',
        header: t('prospects2.table.lastContacted'),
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
        <h1 className="text-2xl font-bold text-white">{t('prospects2.title')}</h1>
        <div className="w-full sm:w-72">
          <SearchBar
            placeholder={t('prospects2.search.placeholder')}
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
          emptyMessage={t('prospects2.table.empty')}
          loadingMessage={t('prospects2.table.loading')}
          onRowClick={(prospect) => setSelectedProspectId(prospect.id)}
          getRowKey={(prospect) => prospect.id}
        />

        {/* Pagination */}
        {data && data.pagination.total > 0 && (
          <Pagination
            pagination={data.pagination || defaultPagination}
            onPageChange={setPage}
            previousText={t('prospects2.pagination.previous')}
            nextText={t('prospects2.pagination.next')}
            pageText={t('prospects2.pagination.page', {
              current: data.pagination.page,
              total: data.pagination.totalPages,
            })}
            showingText={t('prospects2.pagination.showing', {
              from: (data.pagination.page - 1) * data.pagination.limit + 1,
              to: Math.min(data.pagination.page * data.pagination.limit, data.pagination.total),
              total: data.pagination.total,
            })}
          />
        )}
      </div>

      {/* Detail Modal */}
      <Prospect2DetailModal
        prospectId={selectedProspectId}
        onClose={() => setSelectedProspectId(null)}
      />
    </div>
  )
}
