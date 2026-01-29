# Task 05: Create API service

## Summary

Create the frontend API service for prospects-2.

---

## Status

- [ ] Not started

---

## Technical Details

### File to create

`src/services/api/prospects2.ts`

### Functions

```typescript
export const prospects2Api = {
  getList: async (params: ProspectsQueryParams): Promise<Prospects2ListResponse>
  getById: async (id: string): Promise<Prospect2WithDetails>
}
```

---

## Dependencies

- Task 01, 02 (API routes)
- Task 04 (Types)

---

## Acceptance Criteria

- [ ] Service functions created
- [ ] Exported from `src/services/api/index.ts`
