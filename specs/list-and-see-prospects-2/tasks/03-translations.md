# Task 03: Add translations (FR/EN)

## Summary

Add all translation keys for the Prospects 2 feature.

---

## Status

- [ ] Not started

---

## Requirements

| ID    | Requirement           |
| ----- | --------------------- |
| NFR-3 | Use existing patterns |

---

## Technical Details

### Files to modify

- `src/locales/fr.json`
- `src/locales/en.json`

### Keys to add

```json
{
  "prospects2": {
    "title": "Prospects",
    "search": {
      "placeholder": "Search by name or company..."
    },
    "table": {
      "name": "Name",
      "company": "Company",
      "email": "Email",
      "lastContacted": "Last Contacted",
      "never": "Never",
      "empty": "No prospects found",
      "loading": "Loading prospects..."
    },
    "pagination": {
      "previous": "Previous",
      "next": "Next",
      "page": "Page {{current}} of {{total}}",
      "showing": "Showing {{from}} to {{to}} of {{total}} results"
    },
    "detail": {
      "title": "Prospect Details",
      "fields": {
        "name": "Name",
        "email": "Email",
        "phone": "Phone",
        "jobTitle": "Job Title",
        "company": "Company",
        "status": "Status",
        "leadSource": "Lead Source",
        "leadScore": "Lead Score",
        "isReachable": "Reachable",
        "isCustomer": "Customer",
        "nextFollowUp": "Next Follow-up",
        "lastContacted": "Last Contacted",
        "createdAt": "Created at"
      }
    }
  }
}
```

---

## Dependencies

None

---

## Acceptance Criteria

- [ ] All keys added to fr.json (in French)
- [ ] All keys added to en.json (in English)
