# Task 01: Create API endpoint to list prospects

## Summary

Create `GET /api/prospects` endpoint with pagination, search, and last contacted date.

---

## Status

- [x] Completed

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

### File created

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

### Response Format

```json
{
  "data": [
    {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com",
      "status": "QUALIFIED",
      "companies": { "id": "uuid", "name": "Acme Corp" },
      "lastContacted": "2026-01-15"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "totalPages": 5
  }
}
```

---

## Acceptance Criteria

- [x] Endpoint returns paginated list
- [x] Search filters by name, email, or company name
- [x] Last contacted date is computed from follow_ups table
- [x] Companies are included via join
