'use client'

import { useTranslation } from 'react-i18next'
import { SearchBar } from '@/components/ui'

interface ProspectSearchBarProps {
  onSearch: (query: string) => void
  initialValue?: string
}

export function ProspectSearchBar({ onSearch, initialValue = '' }: ProspectSearchBarProps) {
  const { t } = useTranslation()

  return (
    <SearchBar
      onSearch={onSearch}
      initialValue={initialValue}
      placeholder={t('prospects.search.placeholder')}
      debounceMs={300}
    />
  )
}
