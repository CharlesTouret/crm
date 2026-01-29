'use client'

import { useTranslation } from 'react-i18next'
import { Users, Building2, DollarSign, Calendar, Plus, LucideIcon } from 'lucide-react'

interface StatCard {
  labelKey: string
  value: number
  icon: LucideIcon
  color: 'blue' | 'indigo' | 'emerald' | 'amber'
}

interface QuickAction {
  labelKey: string
  icon: LucideIcon
  color: 'blue' | 'indigo' | 'emerald' | 'amber'
  onClick?: () => void
}

const colorClasses = {
  blue: {
    bg: 'bg-blue-500/10',
    bgHover: 'group-hover:bg-blue-500/20',
    text: 'text-blue-500',
  },
  indigo: {
    bg: 'bg-indigo-500/10',
    bgHover: 'group-hover:bg-indigo-500/20',
    text: 'text-indigo-500',
  },
  emerald: {
    bg: 'bg-emerald-500/10',
    bgHover: 'group-hover:bg-emerald-500/20',
    text: 'text-emerald-500',
  },
  amber: {
    bg: 'bg-amber-500/10',
    bgHover: 'group-hover:bg-amber-500/20',
    text: 'text-amber-500',
  },
}

export default function DashboardPage() {
  const { t } = useTranslation()

  const stats: StatCard[] = [
    { labelKey: 'dashboard.stats.totalLeads', value: 0, icon: Users, color: 'blue' },
    { labelKey: 'dashboard.stats.companies', value: 0, icon: Building2, color: 'indigo' },
    { labelKey: 'dashboard.stats.activeDeals', value: 0, icon: DollarSign, color: 'emerald' },
    { labelKey: 'dashboard.stats.pendingFollowUps', value: 0, icon: Calendar, color: 'amber' },
  ]

  const quickActions: QuickAction[] = [
    { labelKey: 'dashboard.quickActions.addLead', icon: Plus, color: 'blue' },
    { labelKey: 'dashboard.quickActions.addCompany', icon: Plus, color: 'indigo' },
    { labelKey: 'dashboard.quickActions.newDeal', icon: Plus, color: 'emerald' },
    { labelKey: 'dashboard.quickActions.scheduleFollowUp', icon: Calendar, color: 'amber' },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl font-bold text-white">{t('dashboard.title')}</h1>
        <p className="mt-1 text-slate-400">{t('dashboard.welcome')}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          const colors = colorClasses[stat.color]
          return (
            <div
              key={stat.labelKey}
              className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">{t(stat.labelKey)}</p>
                  <p className="mt-1 text-2xl font-bold text-white">{stat.value}</p>
                </div>
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${colors.bg}`}
                >
                  <Icon className={`h-6 w-6 ${colors.text}`} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6 backdrop-blur-xl">
        <h2 className="mb-4 text-lg font-semibold text-white">
          {t('dashboard.quickActions.title')}
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = action.icon
            const colors = colorClasses[action.color]
            return (
              <button
                key={action.labelKey}
                onClick={action.onClick}
                className="group flex flex-col items-center justify-center rounded-xl bg-slate-700/30 p-4 transition-colors hover:bg-slate-700/50"
              >
                <div
                  className={`mb-2 flex h-10 w-10 items-center justify-center rounded-lg transition-colors ${colors.bg} ${colors.bgHover}`}
                >
                  <Icon className={`h-5 w-5 ${colors.text}`} />
                </div>
                <span className="text-sm text-slate-300">{t(action.labelKey)}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
