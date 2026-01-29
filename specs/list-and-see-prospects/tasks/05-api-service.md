# Task 05: Create API service

## Summary

Create frontend API service for prospects.

---

## Status

- [x] Completed

---

## Technical Details

### File created

`src/services/api/prospects.ts`

### Functions

```typescript
export const prospectsApi = {
  getList: async (params: ProspectsQueryParams) => Promise<ProspectsListResponse>
  getById: async (id: string) => Promise<ProspectWithDetails>
}
```

### Export

Added to `src/services/api/index.ts`

---

## Acceptance Criteria

- [x] Service handles API calls
- [x] Properly typed with TypeScript
- [x] Exported from index.ts
