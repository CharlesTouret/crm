# Task 02: Create API endpoint to get single prospect

## Summary

Create `GET /api/prospects/[id]` endpoint to fetch a single prospect with all details.

---

## Status

- [x] Completed

---

## Requirements

| ID    | Requirement                             |
| ----- | --------------------------------------- |
| FR-13 | Modal displays all prospect information |

---

## Technical Details

### File created

`src/app/api/prospects/[id]/route.ts`

### Endpoint

```
GET /api/prospects/:id
```

### Response Format

```json
{
  "id": "uuid",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+33 6 12 34 56 78",
  "job_title": "CEO",
  "status": "QUALIFIED",
  "lead_source": "LINKEDIN",
  "lead_score": 85,
  "is_reachable": true,
  "is_customer": false,
  "next_followup_date": "2026-02-01",
  "companies": { "id": "uuid", "name": "Acme Corp" },
  "lastContacted": "2026-01-15",
  "created_at": "2026-01-01T00:00:00.000Z"
}
```

---

## Acceptance Criteria

- [x] Endpoint returns single prospect by ID
- [x] Includes company relation
- [x] Includes last contacted date from follow_ups
- [x] Returns 404 if not found
