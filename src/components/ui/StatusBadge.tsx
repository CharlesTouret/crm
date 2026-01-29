'use client'

export interface StatusConfig {
  label: string
  className: string
}

export type StatusMap<T extends string> = Record<T, StatusConfig>

interface StatusBadgeProps<T extends string> {
  status: T
  statusMap: StatusMap<T>
  fallback?: StatusConfig
  className?: string
}

const defaultFallback: StatusConfig = {
  label: 'Unknown',
  className: 'bg-slate-500/10 text-slate-400',
}

export function StatusBadge<T extends string>({
  status,
  statusMap,
  fallback = defaultFallback,
  className = '',
}: StatusBadgeProps<T>) {
  const config = statusMap[status] || fallback

  return (
    <span
      className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${config.className} ${className}`}
    >
      {config.label}
    </span>
  )
}
