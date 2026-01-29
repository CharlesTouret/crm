'use client'

import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { X } from 'lucide-react'
import { PeopleWithCompany } from '@/types/database'

interface ProspectDetailModalProps {
  prospect: PeopleWithCompany | null
  isOpen: boolean
  onClose: () => void
}

export function ProspectDetailModal({ prospect, isOpen, onClose }: ProspectDetailModalProps) {
  const { t } = useTranslation()

  // Handle Escape key and prevent background scroll
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen || !prospect) return null

  const formatDate = (dateString: string | null) => {
    if (!dateString) return '-'
    return new Date(dateString).toLocaleDateString()
  }

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" onClick={onClose} />

      {/* Side Modal */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-slate-900 border-l border-slate-700/50 z-50 overflow-y-auto shadow-2xl animate-slide-in">
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between p-6 border-b border-slate-700/50 bg-slate-900/95 backdrop-blur-sm">
          <h2 className="text-lg font-semibold text-white">{t('prospects.detail.title')}</h2>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Main info */}
          <div className="space-y-4">
            <DetailField label={t('prospects.detail.fields.name')} value={prospect.name} />
            <DetailField label={t('prospects.detail.fields.email')} value={prospect.email} />
            <DetailField label={t('prospects.detail.fields.phone')} value={prospect.phone} />
            <DetailField label={t('prospects.detail.fields.jobTitle')} value={prospect.job_title} />
            <DetailField
              label={t('prospects.detail.fields.company')}
              value={prospect.companies?.name}
            />
          </div>

          {/* Status info */}
          <div className="pt-4 border-t border-slate-700/50 space-y-4">
            <DetailField
              label={t('prospects.detail.fields.status')}
              value={t(`prospects.status.${prospect.status}`)}
            />
            <DetailField
              label={t('prospects.detail.fields.leadSource')}
              value={prospect.lead_source}
            />
            <DetailField
              label={t('prospects.detail.fields.leadScore')}
              value={prospect.lead_score?.toString()}
            />
            <DetailField
              label={t('prospects.detail.fields.isReachable')}
              value={prospect.is_reachable ? t('common.yes') : t('common.no')}
            />
            <DetailField
              label={t('prospects.detail.fields.isCustomer')}
              value={prospect.is_customer ? t('common.yes') : t('common.no')}
            />
          </div>

          {/* Dates */}
          <div className="pt-4 border-t border-slate-700/50 space-y-4">
            <DetailField
              label={t('prospects.detail.fields.nextFollowUp')}
              value={formatDate(prospect.next_followup_date)}
            />
            <DetailField
              label={t('prospects.detail.fields.createdAt')}
              value={formatDate(prospect.created_at)}
            />
            <DetailField
              label={t('prospects.detail.fields.updatedAt')}
              value={formatDate(prospect.updated_at)}
            />
          </div>
        </div>
      </div>
    </>
  )
}

function DetailField({ label, value }: { label: string; value?: string | null }) {
  return (
    <div>
      <dt className="text-sm text-slate-400 mb-1">{label}</dt>
      <dd className="text-white">{value || '-'}</dd>
    </div>
  )
}
