'use client'

import { useState, useEffect, useRef } from 'react'
import { Search, X } from 'lucide-react'

interface SearchBarProps {
  onSearch: (query: string) => void
  placeholder?: string
  initialValue?: string
  debounceMs?: number
  className?: string
}

export function SearchBar({
  onSearch,
  placeholder = 'Search...',
  initialValue = '',
  debounceMs = 300,
  className = '',
}: SearchBarProps) {
  const [value, setValue] = useState(initialValue)
  const onSearchRef = useRef(onSearch)

  // Keep ref up to date
  useEffect(() => {
    onSearchRef.current = onSearch
  }, [onSearch])

  // Debounce effect
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearchRef.current(value)
    }, debounceMs)

    return () => clearTimeout(timer)
  }, [value, debounceMs])

  const handleClear = () => {
    setValue('')
  }

  return (
    <div className={`relative ${className}`}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-10 py-2.5 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-colors"
      />
      {value && (
        <button
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
          type="button"
          aria-label="Clear search"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  )
}
