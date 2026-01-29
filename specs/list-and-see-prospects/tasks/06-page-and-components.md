# Task 06: Create page and components

## Summary

Create the prospects page with table, search, pagination, and detail modal.

---

## Status

- [x] Completed

---

## Requirements

| ID            | Requirement                 |
| ------------- | --------------------------- |
| FR-1 to FR-16 | All functional requirements |

---

## Technical Details

### Files created

1. `src/app/(dashboard)/prospects/page.tsx` - Main page
2. `src/components/prospects/ProspectDetailModal.tsx` - Side modal
3. `src/components/ui/SearchBar.tsx` - Debounced search input
4. `src/components/ui/DataTable.tsx` - Generic table component
5. `src/components/ui/Pagination.tsx` - Pagination controls
6. `src/components/ui/StatusBadge.tsx` - Status display

---

## Acceptance Criteria

- [x] Page displays at `/prospects`
- [x] Table shows Name, Company, Email, Status, Last Contacted
- [x] Search filters results with debounce
- [x] Pagination works correctly
- [x] Clicking row opens side modal
- [x] Modal shows all prospect details
- [x] Modal closes via X, click outside, or Escape key
