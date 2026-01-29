# Task 01: Create GET /api/prospects-2 endpoint

## Summary

Create the API route to list all prospects with pagination, search, and last contacted date.

---

## Status

- [ ] Not started

---

## Requirements

| ID    | Requirement                                         |
| ----- | --------------------------------------------------- |
| FR-4  | Display prospects in a table format                 |
| FR-5  | Table columns: Name, Company, Email, Last Contacted |
| FR-6  | Implement pagination                                |
| FR-10 | Search by name or company                           |

---

## Technical Details

### File to create

`src/app/api/prospects-2/route.ts`

### Endpoint

```
GET /api/prospects-2?page=1&limit=10&search=john
```

### Query Parameters

| Parameter | Type   | Default | Description            |
| --------- | ------ | ------- | ---------------------- |
| `page`    | number | 1       | Current page number    |
| `limit`   | number | 10      | Items per page         |
| `search`  | string | -       | Search term (optional) |

### Response Format

```json
{
  "data": [
    {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com",
      "company": { "id": "uuid", "name": "Acme Corp" },
      "lastContacted": "2026-01-25T10:30:00Z"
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

### Database Query

- Join `peoples` with `companies`
- Subquery to get latest `follow_ups.date` for each person
- Search with `ilike` on name and company name

---

## Dependencies

None

---

## Acceptance Criteria

- [ ] API returns paginated list of prospects
- [ ] Each prospect includes company name
- [ ] Each prospect includes last contacted date (from follow_ups)
- [ ] Search works on name and company
- [ ] Returns empty array when no data
