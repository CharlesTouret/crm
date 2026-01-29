# Task 01: Create GET /api/prospects endpoint

## Summary

Create the API route to list all prospects with pagination support.

---

## Status

- [ ] Not started

---

## Requirements

| ID   | Requirement                                    |
| ---- | ---------------------------------------------- |
| FR-4 | Display prospects in a table format            |
| FR-6 | Implement pagination (10/20/50 items per page) |
| FR-7 | Show total count of prospects                  |

---

## Technical Details

### File to create

`src/app/api/prospects/route.ts`

### Endpoint

```
GET /api/prospects?page=1&limit=10
```

### Query Parameters

| Parameter | Type   | Default | Description         |
| --------- | ------ | ------- | ------------------- |
| `page`    | number | 1       | Current page number |
| `limit`   | number | 10      | Items per page      |

### Response Format

```json
{
  "data": [
    {
      "id": "uuid",
      "name": "John",
      "lastName": "Doe",
      "company": "Acme Corp",
      ...
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

### Database

- Table: `peoples`
- Use Supabase server client with service role

### Implementation Notes

- Use `range()` for pagination in Supabase
- Calculate offset: `(page - 1) * limit`
- Get total count with `count: 'exact'` option
- Return 500 error if database query fails

---

## Dependencies

- Task 05 (Prospect types) - optional but recommended

---

## Acceptance Criteria

- [ ] API returns paginated list of prospects
- [ ] Pagination metadata is correct (page, limit, total, totalPages)
- [ ] Returns empty array with pagination when no data
- [ ] Returns 500 with error message on failure
