'use client'

export interface StatusConfig {
  bg: string
  text: string
}

export type StatusMap = Record<string, StatusConfig>

interface StatusBadgeProps {
  status: string
  statusMap: StatusMap
  label?: string
}

const defaultConfig: StatusConfig = {
  bg: 'bg-slate-500/10',
  text: 'text-slate-500',
}

export function StatusBadge({ status, statusMap, label }: StatusBadgeProps) {
  const config = statusMap[status] || defaultConfig

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${config.bg} ${config.text}`}
    >
      {label || status}
    </span>
  )
}
