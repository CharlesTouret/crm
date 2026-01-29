# Task 04: Add TypeScript types

## Summary

Add TypeScript types for the prospects feature.

---

## Status

- [x] Completed

---

## Technical Details

### File modified

`src/types/database.ts`

### Types added

```typescript
// Prospect with company and last contacted
export type ProspectWithDetails = People & {
  companies: Company | null
  lastContacted: string | null
}

// Pagination types
export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: PaginationMeta
}

// Prospects API types
export type ProspectsListResponse = PaginatedResponse<ProspectWithDetails>

export interface ProspectsQueryParams {
  page?: number
  limit?: number
  search?: string
}
```

---

## Acceptance Criteria

- [x] Types are properly defined
- [x] Types are exported from database.ts
