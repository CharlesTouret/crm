# Task 06: Create page and components

## Summary

Create the Prospects 2 page and all components.

---

## Status

- [ ] Not started

---

## Requirements

| ID            | Requirement                 |
| ------------- | --------------------------- |
| FR-1 to FR-16 | All functional requirements |

---

## Technical Details

### Files to create

1. `src/app/(dashboard)/prospects-2/page.tsx` - Main page
2. `src/components/prospects-2/Prospects2Table.tsx` - Table component
3. `src/components/prospects-2/Prospect2SearchBar.tsx` - Search component
4. `src/components/prospects-2/Prospect2DetailModal.tsx` - Modal component
5. `src/components/prospects-2/index.ts` - Barrel export

### Implementation

- Use existing UI components: `DataTable`, `SearchBar`, `StatusBadge`, `Pagination`
- Follow existing patterns from `src/components/prospects/`
- Add "Last Contacted" column with relative date formatting

---

## Dependencies

- Task 03 (Translations)
- Task 04 (Types)
- Task 05 (API Service)

---

## Acceptance Criteria

- [ ] Page accessible at /prospects-2
- [ ] Table shows name, company, email, last contacted
- [ ] Search works with debounce
- [ ] Modal opens on row click
- [ ] Modal shows all prospect details
- [ ] Responsive design
