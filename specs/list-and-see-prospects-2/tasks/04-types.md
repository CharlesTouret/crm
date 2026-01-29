# Task 04: Add TypeScript types

## Summary

Add types for the Prospects 2 API responses.

---

## Status

- [ ] Not started

---

## Technical Details

### File to modify

`src/types/database.ts`

### Types to add

```typescript
// Prospect with company and last contacted
export type Prospect2WithDetails = People & {
  companies: Company | null
  lastContacted: string | null
}

// API response for list endpoint
export type Prospects2ListResponse = PaginatedResponse<Prospect2WithDetails>
```

---

## Dependencies

None

---

## Acceptance Criteria

- [ ] Types added and exported
- [ ] Types match API response format
