'use client'

import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Users } from 'lucide-react'
import { DataTable, Column, StatusBadge, StatusMap } from '@/components/ui'
import { PeopleWithCompany, PaginationMeta, LeadStatus } from '@/types/database'

interface ProspectsTableProps {
  data: PeopleWithCompany[]
  isLoading: boolean
  pagination: PaginationMeta
  onRowClick: (prospect: PeopleWithCompany) => void
  onPageChange: (page: number) => void
}

const statusColors: Record<LeadStatus, string> = {
  NEW: 'bg-blue-500/10 text-blue-400',
  CONTACTED: 'bg-indigo-500/10 text-indigo-400',
  PENDING: 'bg-amber-500/10 text-amber-400',
  UNQUALIFIED: 'bg-red-500/10 text-red-400',
  QUALIFIED: 'bg-emerald-500/10 text-emerald-400',
}

export function ProspectsTable({
  data,
  isLoading,
  pagination,
  onRowClick,
  onPageChange,
}: ProspectsTableProps) {
  const { t } = useTranslation()

  const statusMap: StatusMap<LeadStatus> = useMemo(
    () => ({
      NEW: { label: t('prospects.status.NEW'), className: statusColors.NEW },
      CONTACTED: { label: t('prospects.status.CONTACTED'), className: statusColors.CONTACTED },
      PENDING: { label: t('prospects.status.PENDING'), className: statusColors.PENDING },
      UNQUALIFIED: {
        label: t('prospects.status.UNQUALIFIED'),
        className: statusColors.UNQUALIFIED,
      },
      QUALIFIED: { label: t('prospects.status.QUALIFIED'), className: statusColors.QUALIFIED },
    }),
    [t]
  )

  const columns: Column<PeopleWithCompany>[] = useMemo(
    () => [
      {
        key: 'name',
        header: t('prospects.table.name'),
        render: (prospect) => <span className="text-white font-medium">{prospect.name}</span>,
      },
      {
        key: 'email',
        header: t('prospects.table.email'),
        render: (prospect) => <span className="text-slate-300">{prospect.email || '-'}</span>,
      },
      {
        key: 'company',
        header: t('prospects.table.company'),
        render: (prospect) => (
          <span className="text-slate-300">{prospect.companies?.name || '-'}</span>
        ),
      },
      {
        key: 'status',
        header: t('prospects.table.status'),
        render: (prospect) => <StatusBadge status={prospect.status} statusMap={statusMap} />,
      },
    ],
    [t, statusMap]
  )

  const paginationLabels = useMemo(
    () => ({
      previous: t('prospects.pagination.previous'),
      next: t('prospects.pagination.next'),
      page: (current: number, total: number) => t('prospects.pagination.page', { current, total }),
      showing: (from: number, to: number, total: number) =>
        t('prospects.pagination.showing', { from, to, total }),
    }),
    [t]
  )

  return (
    <DataTable
      data={data}
      columns={columns}
      keyExtractor={(prospect) => prospect.id}
      isLoading={isLoading}
      onRowClick={onRowClick}
      pagination={pagination}
      onPageChange={onPageChange}
      emptyState={{
        icon: <Users className="w-12 h-12 mb-3 opacity-50" />,
        message: t('prospects.table.empty'),
      }}
      loadingMessage={t('prospects.table.loading')}
      paginationLabels={paginationLabels}
    />
  )
}
