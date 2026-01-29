'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { PaginationMeta } from '@/types/database'

interface PaginationProps {
  pagination: PaginationMeta
  onPageChange: (page: number) => void
  showingText?: string
  pageText?: string
  previousText?: string
  nextText?: string
}

export function Pagination({
  pagination,
  onPageChange,
  showingText,
  pageText,
  previousText = 'Previous',
  nextText = 'Next',
}: PaginationProps) {
  const { page, limit, total, totalPages } = pagination
  const from = Math.min((page - 1) * limit + 1, total)
  const to = Math.min(page * limit, total)

  const canGoPrevious = page > 1
  const canGoNext = page < totalPages

  return (
    <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-700 px-4 py-3 sm:flex-row">
      <div className="text-sm text-slate-400">
        {showingText || `Showing ${from} to ${to} of ${total} results`}
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={!canGoPrevious}
          className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm text-white transition-colors hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-slate-800"
        >
          <ChevronLeft className="h-4 w-4" />
          {previousText}
        </button>

        <span className="px-2 text-sm text-slate-400">
          {pageText || `Page ${page} of ${totalPages}`}
        </span>

        <button
          onClick={() => onPageChange(page + 1)}
          disabled={!canGoNext}
          className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm text-white transition-colors hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-slate-800"
        >
          {nextText}
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
