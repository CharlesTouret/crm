'use client'

import { ReactNode } from 'react'
import { Loader2, Inbox } from 'lucide-react'
import { Pagination } from './Pagination'
import { PaginationMeta } from '@/types/database'

export interface Column<T> {
  key: string
  header: string | ReactNode
  render: (item: T) => ReactNode
  className?: string
}

interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  keyExtractor: (item: T) => string
  isLoading?: boolean
  onRowClick?: (item: T) => void
  pagination?: PaginationMeta
  onPageChange?: (page: number) => void
  emptyState?: {
    icon?: ReactNode
    message: string
  }
  loadingMessage?: string
  paginationLabels?: {
    previous?: string
    next?: string
    page?: (current: number, total: number) => string
    showing?: (from: number, to: number, total: number) => string
  }
  className?: string
}

export function DataTable<T>({
  data,
  columns,
  keyExtractor,
  isLoading = false,
  onRowClick,
  pagination,
  onPageChange,
  emptyState = { message: 'No data found' },
  loadingMessage = 'Loading...',
  paginationLabels,
  className = '',
}: DataTableProps<T>) {
  // Loading state
  if (isLoading) {
    return (
      <div
        className={`bg-slate-800/50 backdrop-blur-xl rounded-xl border border-slate-700/50 p-12 ${className}`}
      >
        <div className="flex flex-col items-center justify-center text-slate-400">
          <Loader2 className="w-8 h-8 animate-spin mb-3" />
          <p>{loadingMessage}</p>
        </div>
      </div>
    )
  }

  // Empty state
  if (data.length === 0) {
    return (
      <div
        className={`bg-slate-800/50 backdrop-blur-xl rounded-xl border border-slate-700/50 p-12 ${className}`}
      >
        <div className="flex flex-col items-center justify-center text-slate-400">
          {emptyState.icon || <Inbox className="w-12 h-12 mb-3 opacity-50" />}
          <p>{emptyState.message}</p>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`bg-slate-800/50 backdrop-blur-xl rounded-xl border border-slate-700/50 overflow-hidden ${className}`}
    >
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700/50">
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={`text-left px-6 py-4 text-sm font-medium text-slate-400 ${column.className || ''}`}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr
                key={keyExtractor(item)}
                onClick={onRowClick ? () => onRowClick(item) : undefined}
                className={`border-b border-slate-700/30 transition-colors ${
                  onRowClick ? 'hover:bg-slate-700/30 cursor-pointer' : ''
                }`}
              >
                {columns.map((column) => (
                  <td key={column.key} className={`px-6 py-4 ${column.className || ''}`}>
                    {column.render(item)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination && onPageChange && (
        <div className="px-6 py-4 border-t border-slate-700/50">
          <Pagination
            pagination={pagination}
            onPageChange={onPageChange}
            labels={paginationLabels}
          />
        </div>
      )}
    </div>
  )
}
