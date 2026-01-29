# Task 08: Create ProspectSearchBar component

## Summary

Create a search input component with debouncing for searching prospects.

---

## Status

- [ ] Not started

---

## Requirements

| ID    | Requirement                        |
| ----- | ---------------------------------- |
| FR-10 | Search input field above the table |
| FR-12 | Search should be debounced (300ms) |
| FR-13 | Clear search button                |

---

## Technical Details

### File to create

`src/components/prospects/ProspectSearchBar.tsx`

### Component Props

```typescript
interface ProspectSearchBarProps {
  onSearch: (query: string) => void
  initialValue?: string
}
```

### Component Structure

```tsx
'use client'

import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Search, X } from 'lucide-react'

export function ProspectSearchBar({ onSearch, initialValue = '' }: ProspectSearchBarProps) {
  const { t } = useTranslation()
  const [value, setValue] = useState(initialValue)

  // Debounce effect
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(value)
    }, 300)

    return () => clearTimeout(timer)
  }, [value, onSearch])

  const handleClear = () => {
    setValue('')
    onSearch('')
  }

  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={t('prospects.search.placeholder')}
        className="w-full pl-10 pr-10 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
      />
      {value && (
        <button
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  )
}
```

### Styling

- Dark theme input: `bg-slate-800`, `border-slate-700`
- Search icon on the left
- Clear button (X) on the right when input has value
- Focus state: `focus:border-blue-500`

### Debounce Logic

- Wait 300ms after user stops typing before triggering onSearch
- Clears previous timer if user types again within 300ms
- Immediate clear when clicking the X button

---

## Dependencies

- Task 04 (Translations)

---

## Acceptance Criteria

- [ ] Input displays placeholder from translations
- [ ] Search icon visible on the left
- [ ] Typing triggers onSearch after 300ms debounce
- [ ] Clear button (X) appears when input has value
- [ ] Clicking clear empties input and triggers onSearch('')
- [ ] Input is styled with dark theme
- [ ] Focus state is visible
