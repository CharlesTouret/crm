'use client'

import { X, Loader2 } from 'lucide-react'
import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { prospects2Api } from '@/services/api'
import { StatusBadge, StatusMap } from '@/components/ui'

interface Prospect2DetailModalProps {
  prospectId: string | null
  onClose: () => void
}

const statusColorMap: StatusMap = {
  NEW: { bg: 'bg-blue-500/10', text: 'text-blue-500' },
  CONTACTED: { bg: 'bg-yellow-500/10', text: 'text-yellow-500' },
  PENDING: { bg: 'bg-orange-500/10', text: 'text-orange-500' },
  UNQUALIFIED: { bg: 'bg-red-500/10', text: 'text-red-500' },
  QUALIFIED: { bg: 'bg-green-500/10', text: 'text-green-500' },
}

export function Prospect2DetailModal({ prospectId, onClose }: Prospect2DetailModalProps) {
  const { t } = useTranslation()

  const { data: prospect, isLoading } = useQuery({
    queryKey: ['prospect2', prospectId],
    queryFn: () => prospects2Api.getById(prospectId!),
    enabled: !!prospectId,
  })

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [onClose])

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (prospectId) {
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [prospectId])

  if (!prospectId) return null

  const formatDate = (date: string | null) => {
    if (!date) return t('prospects2.table.never')
    return new Date(date).toLocaleDateString()
  }

  const fields = [
    { key: 'name', label: t('prospects2.detail.fields.name') },
    { key: 'email', label: t('prospects2.detail.fields.email') },
    { key: 'phone', label: t('prospects2.detail.fields.phone') },
    { key: 'jobTitle', label: t('prospects2.detail.fields.jobTitle'), accessor: 'job_title' },
    {
      key: 'company',
      label: t('prospects2.detail.fields.company'),
      render: () => prospect?.companies?.name || '-',
    },
    {
      key: 'status',
      label: t('prospects2.detail.fields.status'),
      render: () =>
        prospect?.status ? (
          <StatusBadge
            status={prospect.status}
            statusMap={statusColorMap}
            label={t(`prospects2.status.${prospect.status}`)}
          />
        ) : (
          '-'
        ),
    },
    { key: 'leadSource', label: t('prospects2.detail.fields.leadSource'), accessor: 'lead_source' },
    { key: 'leadScore', label: t('prospects2.detail.fields.leadScore'), accessor: 'lead_score' },
    {
      key: 'isReachable',
      label: t('prospects2.detail.fields.isReachable'),
      render: () => (prospect?.is_reachable ? t('common.yes') : t('common.no')),
    },
    {
      key: 'isCustomer',
      label: t('prospects2.detail.fields.isCustomer'),
      render: () => (prospect?.is_customer ? t('common.yes') : t('common.no')),
    },
    {
      key: 'nextFollowUp',
      label: t('prospects2.detail.fields.nextFollowUp'),
      render: () => formatDate(prospect?.next_followup_date || null),
    },
    {
      key: 'lastContacted',
      label: t('prospects2.detail.fields.lastContacted'),
      render: () => formatDate(prospect?.lastContacted || null),
    },
    {
      key: 'createdAt',
      label: t('prospects2.detail.fields.createdAt'),
      render: () => formatDate(prospect?.created_at || null),
    },
  ]

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-40 bg-black/50" onClick={onClose} />

      {/* Side Modal */}
      <div className="fixed right-0 top-0 z-50 h-full w-full max-w-md overflow-y-auto bg-slate-800 shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-700 px-6 py-4">
          <h2 className="text-lg font-semibold text-white">{t('prospects2.detail.title')}</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-700 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-blue-500" />
            </div>
          ) : prospect ? (
            <dl className="space-y-4">
              {fields.map((field) => {
                const value = field.render
                  ? field.render()
                  : (prospect as Record<string, unknown>)[field.accessor || field.key] || '-'

                return (
                  <div key={field.key}>
                    <dt className="text-sm font-medium text-slate-400">{field.label}</dt>
                    <dd className="mt-1 text-sm text-white">{value as React.ReactNode}</dd>
                  </div>
                )
              })}
            </dl>
          ) : null}
        </div>
      </div>
    </>
  )
}
