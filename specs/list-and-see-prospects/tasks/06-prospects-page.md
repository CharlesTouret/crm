# Task 06: Create Prospects page

## Summary

Create the main Prospects page that assembles all components (table, search, modal).

---

## Status

- [ ] Not started

---

## Requirements

| ID   | Requirement                                      |
| ---- | ------------------------------------------------ |
| FR-1 | Create a new page accessible at `/prospects`     |
| FR-2 | Page must be protected (requires authentication) |
| FR-3 | Page title and breadcrumb showing "Prospects"    |

---

## Technical Details

### File to create

`src/app/(dashboard)/prospects/page.tsx`

### Page Structure

```tsx
'use client'

export default function ProspectsPage() {
  // State for search query
  // State for pagination (page, limit)
  // State for selected prospect (for modal)

  // React Query hook to fetch prospects

  return (
    <div>
      {/* Page title */}
      <h1>{t('prospects.title')}</h1>

      {/* Search bar */}
      <ProspectSearchBar onSearch={setSearchQuery} />

      {/* Table */}
      <ProspectsTable
        data={prospects}
        isLoading={isLoading}
        onRowClick={setSelectedProspect}
        pagination={pagination}
        onPageChange={setPage}
      />

      {/* Detail modal */}
      <ProspectDetailModal
        prospect={selectedProspect}
        isOpen={!!selectedProspect}
        onClose={() => setSelectedProspect(null)}
      />
    </div>
  )
}
```

### Data Fetching

Use `@tanstack/react-query`:

```tsx
const { data, isLoading } = useQuery({
  queryKey: ['prospects', page, limit, search],
  queryFn: () => fetchProspects({ page, limit, search }),
})
```

### API Service Function

Create in `src/services/api/prospects.ts`:

```typescript
export async function fetchProspects(params: ProspectsQueryParams) {
  const searchParams = new URLSearchParams()
  if (params.page) searchParams.set('page', params.page.toString())
  if (params.limit) searchParams.set('limit', params.limit.toString())
  if (params.search) searchParams.set('search', params.search)

  const response = await fetch(`/api/prospects?${searchParams}`)
  return response.json()
}
```

### Styling

- Dark theme: `bg-slate-900`, `text-white`
- Follow existing dashboard page patterns
- Responsive layout

---

## Dependencies

- Task 04 (Translations)
- Task 05 (Types)
- Task 07 (ProspectsTable)
- Task 08 (ProspectSearchBar)
- Task 09 (ProspectDetailModal)

---

## Acceptance Criteria

- [ ] Page accessible at /prospects
- [ ] Page is protected (redirects to login if not authenticated)
- [ ] Page title displays correctly
- [ ] Search, table, and modal are integrated
- [ ] Data fetches on page load
- [ ] Loading state displayed while fetching
- [ ] Responsive on mobile/tablet/desktop
