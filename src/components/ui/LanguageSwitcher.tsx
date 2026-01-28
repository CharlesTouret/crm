'use client'

import { useTranslation } from 'react-i18next'
import { Globe } from 'lucide-react'

const languages = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
]

export function LanguageSwitcher() {
  const { i18n } = useTranslation()

  const handleChange = (langCode: string) => {
    i18n.changeLanguage(langCode)
  }

  return (
    <div className="flex items-center gap-1">
      <Globe className="w-4 h-4 text-slate-400" />
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => handleChange(lang.code)}
          className={`px-2 py-1 text-xs rounded transition-colors ${
            i18n.language === lang.code
              ? 'bg-blue-500/20 text-blue-400'
              : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
          }`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  )
}
