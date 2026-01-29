'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { PaginationMeta } from '@/types/database'

export type { PaginationMeta }

interface PaginationProps {
  pagination: PaginationMeta
  onPageChange: (page: number) => void
  labels?: {
    previous?: string
    next?: string
    page?: (current: number, total: number) => string
    showing?: (from: number, to: number, total: number) => string
  }
  showInfo?: boolean
  className?: string
}

const defaultLabels = {
  previous: 'Previous',
  next: 'Next',
  page: (current: number, total: number) => `Page ${current} of ${total}`,
  showing: (from: number, to: number, total: number) =>
    `Showing ${from} to ${to} of ${total} results`,
}

export function Pagination({
  pagination,
  onPageChange,
  labels = {},
  showInfo = true,
  className = '',
}: PaginationProps) {
  const { page, limit, total, totalPages } = pagination
  const from = total === 0 ? 0 : (page - 1) * limit + 1
  const to = Math.min(page * limit, total)

  const mergedLabels = { ...defaultLabels, ...labels }

  return (
    <div className={`flex items-center justify-between ${className}`}>
      {showInfo && (
        <span className="text-sm text-slate-400">{mergedLabels.showing(from, to, total)}</span>
      )}
      <div className={`flex items-center gap-2 ${!showInfo ? 'w-full justify-center' : ''}`}>
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className="flex items-center gap-1 px-3 py-1.5 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" />
          {mergedLabels.previous}
        </button>
        <span className="text-sm text-slate-400 px-3">{mergedLabels.page(page, totalPages)}</span>
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          className="flex items-center gap-1 px-3 py-1.5 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {mergedLabels.next}
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
