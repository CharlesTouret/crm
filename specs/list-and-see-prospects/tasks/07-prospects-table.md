# Task 07: Create ProspectsTable component

## Summary

Create a reusable table component to display prospects with pagination.

---

## Status

- [ ] Not started

---

## Requirements

| ID    | Requirement                                    |
| ----- | ---------------------------------------------- |
| FR-4  | Display prospects in a table format            |
| FR-5  | Table columns: Name, Last Name, Company        |
| FR-6  | Implement pagination (10/20/50 items per page) |
| FR-7  | Show total count of prospects                  |
| FR-8  | Show loading state while fetching data         |
| FR-9  | Show empty state when no prospects exist       |
| FR-14 | Clicking a table row opens a side modal        |

---

## Technical Details

### File to create

`src/components/prospects/ProspectsTable.tsx`

### Component Props

```typescript
interface ProspectsTableProps {
  data: Prospect[]
  isLoading: boolean
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
  onRowClick: (prospect: Prospect) => void
  onPageChange: (page: number) => void
  onLimitChange?: (limit: number) => void
}
```

### Component Structure

```tsx
'use client'

export function ProspectsTable({
  data,
  isLoading,
  pagination,
  onRowClick,
  onPageChange,
}: ProspectsTableProps) {
  const { t } = useTranslation()

  // Loading state
  if (isLoading) {
    return <LoadingState />
  }

  // Empty state
  if (data.length === 0) {
    return <EmptyState />
  }

  return (
    <div>
      {/* Table */}
      <table>
        <thead>
          <tr>
            <th>{t('prospects.table.name')}</th>
            <th>{t('prospects.table.lastName')}</th>
            <th>{t('prospects.table.company')}</th>
          </tr>
        </thead>
        <tbody>
          {data.map((prospect) => (
            <tr
              key={prospect.id}
              onClick={() => onRowClick(prospect)}
              className="cursor-pointer hover:bg-slate-800"
            >
              <td>{prospect.name}</td>
              <td>{prospect.lastName}</td>
              <td>{prospect.company}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <Pagination
        page={pagination.page}
        totalPages={pagination.totalPages}
        total={pagination.total}
        onPageChange={onPageChange}
      />
    </div>
  )
}
```

### Styling

- Dark theme: `bg-slate-800`, `border-slate-700`
- Hover effect on rows: `hover:bg-slate-700`
- Cursor pointer on rows

### Pagination Component

Consider creating a reusable `Pagination` component or including it inline:

```tsx
<div className="flex items-center justify-between">
  <span>{t('prospects.pagination.showing', { from, to, total })}</span>
  <div className="flex gap-2">
    <button onClick={() => onPageChange(page - 1)} disabled={page === 1}>
      {t('prospects.pagination.previous')}
    </button>
    <span>{t('prospects.pagination.page', { current: page, total: totalPages })}</span>
    <button onClick={() => onPageChange(page + 1)} disabled={page === totalPages}>
      {t('prospects.pagination.next')}
    </button>
  </div>
</div>
```

---

## Dependencies

- Task 04 (Translations)
- Task 05 (Types)

---

## Acceptance Criteria

- [ ] Table displays name, lastName, company columns
- [ ] Column headers use translations
- [ ] Rows are clickable and trigger onRowClick
- [ ] Loading state shown when isLoading=true
- [ ] Empty state shown when data is empty
- [ ] Pagination controls work correctly
- [ ] Previous/Next buttons disabled at boundaries
- [ ] Shows "Page X of Y" text
- [ ] Shows "Showing X to Y of Z results" text
- [ ] Responsive on smaller screens
