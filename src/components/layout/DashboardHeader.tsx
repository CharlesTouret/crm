'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useMutation } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { Users, LogOut, Loader2, LayoutDashboard } from 'lucide-react'
import { authApi } from '@/services/api'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { clearUser } from '@/store/slices/userSlice'
import { persistor } from '@/store'
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher'

interface NavItem {
  href: string
  labelKey: string
  icon: typeof Users
}

const navItems: NavItem[] = [
  { href: '/dashboard', labelKey: 'dashboard.title', icon: LayoutDashboard },
  { href: '/prospects-2', labelKey: 'prospects2.title', icon: Users },
]

export function DashboardHeader() {
  const { t } = useTranslation()
  const router = useRouter()
  const pathname = usePathname()
  const dispatch = useAppDispatch()
  const { user } = useAppSelector((state) => state.user)

  const logoutMutation = useMutation({
    mutationFn: authApi.logout,
    onSuccess: async () => {
      dispatch(clearUser())
      await persistor.purge()
      router.push('/login')
    },
  })

  return (
    <header className="border-b border-slate-700/50 bg-slate-800/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo + Nav */}
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600">
                <Users className="h-5 w-5 text-white" />
              </div>
              <span className="font-semibold text-white">{t('app.name')}</span>
            </div>

            {/* Navigation */}
            <nav className="hidden items-center space-x-1 md:flex">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                      isActive
                        ? 'bg-slate-700/50 text-white'
                        : 'text-slate-400 hover:bg-slate-700/30 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {t(item.labelKey)}
                  </Link>
                )
              })}
            </nav>
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            <LanguageSwitcher />
            <span className="text-sm text-slate-400">{user?.email}</span>
            <button
              onClick={() => logoutMutation.mutate()}
              disabled={logoutMutation.isPending}
              className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm text-slate-300 transition-colors hover:bg-slate-700/50 hover:text-white disabled:opacity-50"
            >
              {logoutMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <LogOut className="h-4 w-4" />
              )}
              {t('auth.logout')}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
