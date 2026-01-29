# Task 03: Add search functionality to list API

## Summary

Extend the GET /api/prospects endpoint to support search by name, lastName, or company.

---

## Status

- [ ] Not started

---

## Requirements

| ID    | Requirement                                 |
| ----- | ------------------------------------------- |
| FR-11 | Search by first name, last name, or company |

---

## Technical Details

### File to modify

`src/app/api/prospects/route.ts`

### Endpoint

```
GET /api/prospects?page=1&limit=10&search=john
```

### Query Parameters

| Parameter | Type   | Default | Description            |
| --------- | ------ | ------- | ---------------------- |
| `page`    | number | 1       | Current page number    |
| `limit`   | number | 10      | Items per page         |
| `search`  | string | -       | Search term (optional) |

### Search Logic

- Search should be **case-insensitive**
- Search across: `name`, `lastName`, `company`
- Use `ilike` for case-insensitive matching
- Use `or` filter to search multiple columns

### Supabase Query Example

```typescript
let query = supabase.from('peoples').select('*', { count: 'exact' })

if (search) {
  query = query.or(`name.ilike.%${search}%,lastName.ilike.%${search}%,company.ilike.%${search}%`)
}

query = query.range(offset, offset + limit - 1)
```

### Response Format

Same as Task 01, but filtered by search term.

---

## Dependencies

- Task 01 (API List) - must be completed first

---

## Acceptance Criteria

- [ ] Search works on name field
- [ ] Search works on lastName field
- [ ] Search works on company field
- [ ] Search is case-insensitive
- [ ] Pagination works correctly with search results
- [ ] Empty search returns all results
