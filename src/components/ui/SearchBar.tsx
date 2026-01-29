'use client'

import { Search } from 'lucide-react'
import { useEffect, useState } from 'react'

interface SearchBarProps {
  placeholder?: string
  defaultValue?: string
  onChange: (value: string) => void
  debounceMs?: number
}

export function SearchBar({
  placeholder = 'Search...',
  defaultValue = '',
  onChange,
  debounceMs = 300,
}: SearchBarProps) {
  const [value, setValue] = useState(defaultValue)

  useEffect(() => {
    const timer = setTimeout(() => {
      onChange(value)
    }, debounceMs)

    return () => clearTimeout(timer)
  }, [value, debounceMs, onChange])

  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-700 bg-slate-800 py-2 pl-10 pr-4 text-sm text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
    </div>
  )
}
