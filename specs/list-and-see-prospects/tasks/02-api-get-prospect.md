# Task 02: Create GET /api/prospects/[id] endpoint

## Summary

Create the API route to get a single prospect by ID.

---

## Status

- [ ] Not started

---

## Requirements

| ID    | Requirement                             |
| ----- | --------------------------------------- |
| FR-15 | Modal displays all prospect information |

---

## Technical Details

### File to create

`src/app/api/prospects/[id]/route.ts`

### Endpoint

```
GET /api/prospects/:id
```

### Path Parameters

| Parameter | Type          | Description |
| --------- | ------------- | ----------- |
| `id`      | string (UUID) | Prospect ID |

### Response Format

**Success (200):**

```json
{
  "id": "uuid",
  "name": "John",
  "lastName": "Doe",
  "company": "Acme Corp",
  "email": "john@acme.com",
  "phone": "+33 6 12 34 56 78",
  "createdAt": "2024-01-15T10:30:00Z",
  ...
}
```

**Not Found (404):**

```json
{
  "error": "Prospect not found"
}
```

**Error (500):**

```json
{
  "error": "Error message"
}
```

### Database

- Table: `peoples`
- Query: `.select('*').eq('id', id).single()`

### Implementation Notes

- Validate that ID is provided
- Use `.single()` to get one record
- Return 404 if no prospect found
- Return all fields from the peoples table

---

## Dependencies

- Task 05 (Prospect types) - optional but recommended

---

## Acceptance Criteria

- [ ] API returns single prospect with all fields
- [ ] Returns 404 when prospect not found
- [ ] Returns 500 with error message on failure
