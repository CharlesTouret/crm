# Task 09: Create ProspectDetailModal component

## Summary

Create a side modal (slide-over) component to display all prospect information.

---

## Status

- [ ] Not started

---

## Requirements

| ID    | Requirement                                          |
| ----- | ---------------------------------------------------- |
| FR-14 | Clicking a table row opens a side modal (slide-over) |
| FR-15 | Modal displays all prospect information              |
| FR-16 | Close button to dismiss the modal                    |
| FR-17 | Click outside modal to close                         |
| FR-18 | Keyboard support (Escape to close)                   |

---

## Technical Details

### File to create

`src/components/prospects/ProspectDetailModal.tsx`

### Component Props

```typescript
interface ProspectDetailModalProps {
  prospect: Prospect | null
  isOpen: boolean
  onClose: () => void
}
```

### Component Structure

```tsx
'use client'

import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { X } from 'lucide-react'
import { Prospect } from '@/types/prospect'

export function ProspectDetailModal({ prospect, isOpen, onClose }: ProspectDetailModalProps) {
  const { t } = useTranslation()

  // Handle Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden' // Prevent background scroll
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen || !prospect) return null

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />

      {/* Side Modal */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-slate-900 border-l border-slate-700 z-50 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-700">
          <h2 className="text-lg font-semibold text-white">{t('prospects.detail.title')}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          <DetailField label={t('prospects.detail.fields.name')} value={prospect.name} />
          <DetailField label={t('prospects.detail.fields.lastName')} value={prospect.lastName} />
          <DetailField label={t('prospects.detail.fields.company')} value={prospect.company} />
          <DetailField label={t('prospects.detail.fields.email')} value={prospect.email} />
          <DetailField label={t('prospects.detail.fields.phone')} value={prospect.phone} />
          {/* Add more fields as needed */}
        </div>
      </div>
    </>
  )
}

function DetailField({ label, value }: { label: string; value?: string }) {
  return (
    <div>
      <dt className="text-sm text-slate-400">{label}</dt>
      <dd className="text-white">{value || '-'}</dd>
    </div>
  )
}
```

### Styling

- Slide-over from right side
- Width: `max-w-md` (adjustable)
- Dark theme: `bg-slate-900`, `border-slate-700`
- Backdrop: `bg-black/50`
- Smooth animation (optional enhancement)

### Behavior

- Opens from the right side of the screen
- Backdrop dims the rest of the page
- Click backdrop to close
- Press Escape to close
- Close button in header
- Prevents background scrolling when open

### Animation (Optional)

Add CSS transition for slide-in effect:

```css
/* Enter from right */
transform: translateX(100%);
transition: transform 0.3s ease-out;

/* When open */
transform: translateX(0);
```

---

## Dependencies

- Task 04 (Translations)
- Task 05 (Types)

---

## Acceptance Criteria

- [ ] Modal displays when isOpen=true
- [ ] Modal hidden when isOpen=false
- [ ] All prospect fields displayed
- [ ] Empty fields show "-" placeholder
- [ ] Close button in header works
- [ ] Clicking backdrop closes modal
- [ ] Pressing Escape closes modal
- [ ] Background scroll is prevented when open
- [ ] Modal is styled with dark theme
- [ ] Responsive on smaller screens
