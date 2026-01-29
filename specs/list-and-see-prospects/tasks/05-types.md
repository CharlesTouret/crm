# Task 05: Create Prospect types

## Summary

Define TypeScript types/interfaces for the Prospect entity and API responses.

---

## Status

- [ ] Not started

---

## Requirements

| ID  | Requirement                      |
| --- | -------------------------------- |
| -   | TypeScript types for type safety |

---

## Technical Details

### File to create

`src/types/prospect.ts`

### Types to define

```typescript
// Base prospect entity (matches peoples table)
export interface Prospect {
  id: string
  name: string
  lastName: string
  company: string
  email?: string
  phone?: string
  createdAt: string
  updatedAt?: string
  // Add other fields from peoples table
}

// API response for list endpoint
export interface ProspectsListResponse {
  data: Prospect[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// API response for single prospect
export type ProspectResponse = Prospect

// Query parameters for list endpoint
export interface ProspectsQueryParams {
  page?: number
  limit?: number
  search?: string
}
```

### Note

Before creating these types, check the actual `peoples` table structure in Supabase to ensure all fields are included.

---

## Dependencies

None (but should verify peoples table schema)

---

## Acceptance Criteria

- [ ] Prospect interface matches peoples table schema
- [ ] ProspectsListResponse type defined
- [ ] ProspectResponse type defined
- [ ] ProspectsQueryParams type defined
- [ ] Types exported from src/types/prospect.ts
