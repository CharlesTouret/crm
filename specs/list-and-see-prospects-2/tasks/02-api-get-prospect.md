# Task 02: Create GET /api/prospects-2/[id] endpoint

## Summary

Create the API route to get a single prospect by ID with all details.

---

## Status

- [ ] Not started

---

## Requirements

| ID    | Requirement                             |
| ----- | --------------------------------------- |
| FR-13 | Modal displays all prospect information |

---

## Technical Details

### File to create

`src/app/api/prospects-2/[id]/route.ts`

### Endpoint

```
GET /api/prospects-2/:id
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
  "company": { "id": "uuid", "name": "Acme Corp" },
  "lastContacted": "2026-01-25T10:30:00Z",
  "created_at": "2026-01-01T00:00:00Z"
}
```

---

## Dependencies

- Task 01

---

## Acceptance Criteria

- [ ] API returns single prospect with all fields
- [ ] Includes company relation
- [ ] Includes last contacted date
- [ ] Returns 404 when not found
