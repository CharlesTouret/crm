'use client'

import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { Loader2 } from 'lucide-react'
import { authApi } from '@/services/api'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { setUser } from '@/store/slices/userSlice'

interface AuthProviderProps {
  children: React.ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const { t } = useTranslation()
  const dispatch = useAppDispatch()

  const { user: reduxUser } = useAppSelector((state) => state.user)

  // Fetch user si pas dans Redux (après refresh de page)
  const {
    data: fetchedUser,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['currentUser'],
    queryFn: authApi.getCurrentUser,
    enabled: !reduxUser,
    retry: false,
    staleTime: 5 * 60 * 1000,
  })

  // Sync user dans Redux quand fetché
  useEffect(() => {
    if (fetchedUser && !reduxUser) {
      dispatch(setUser(fetchedUser))
    }
  }, [fetchedUser, reduxUser, dispatch])

  // Loading state
  if (isLoading && !reduxUser) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 text-blue-500 animate-spin" />
          <p className="text-slate-400 text-sm">{t('auth.loading')}</p>
        </div>
      </div>
    )
  }

  // Error state
  if (isError && !reduxUser) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 mb-4">{t('auth.sessionExpired')}</p>
          <a href="/login" className="text-blue-500 hover:underline">
            {t('auth.reconnect')}
          </a>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
