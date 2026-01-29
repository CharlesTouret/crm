'use client'

import { useTranslation } from 'react-i18next'
import { Users, Building2, DollarSign, Calendar, Plus, LucideIcon } from 'lucide-react'
import { Header } from '@/components/layout'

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
    <div className="min-h-screen bg-slate-900">
      <Header />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">{t('dashboard.title')}</h1>
          <p className="text-slate-400 mt-1">{t('dashboard.welcome')}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon
            const colors = colorClasses[stat.color]
            return (
              <div
                key={stat.labelKey}
                className="bg-slate-800/50 backdrop-blur-xl rounded-xl border border-slate-700/50 p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">{t(stat.labelKey)}</p>
                    <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                  </div>
                  <div
                    className={`w-12 h-12 ${colors.bg} rounded-xl flex items-center justify-center`}
                  >
                    <Icon className={`w-6 h-6 ${colors.text}`} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Quick Actions */}
        <div className="bg-slate-800/50 backdrop-blur-xl rounded-xl border border-slate-700/50 p-6">
          <h2 className="text-lg font-semibold text-white mb-4">
            {t('dashboard.quickActions.title')}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action) => {
              const Icon = action.icon
              const colors = colorClasses[action.color]
              return (
                <button
                  key={action.labelKey}
                  onClick={action.onClick}
                  className="flex flex-col items-center justify-center p-4 bg-slate-700/30 hover:bg-slate-700/50 rounded-xl transition-colors group"
                >
                  <div
                    className={`w-10 h-10 ${colors.bg} ${colors.bgHover} rounded-lg flex items-center justify-center mb-2 transition-colors`}
                  >
                    <Icon className={`w-5 h-5 ${colors.text}`} />
                  </div>
                  <span className="text-sm text-slate-300">{t(action.labelKey)}</span>
                </button>
              )
            })}
          </div>
        </div>
      </main>
    </div>
  )
}
