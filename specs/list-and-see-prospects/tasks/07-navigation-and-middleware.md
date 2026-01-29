# Task 07: Add navigation and middleware

## Summary

Add navigation link and protect the route.

---

## Status

- [x] Completed

---

## Technical Details

### Files modified

1. `src/middleware.ts` - Add `/prospects` to protected pages and `/api/prospects` to protected API routes
2. `src/components/layout/DashboardHeader.tsx` - Add navigation link
3. `src/app/(dashboard)/layout.tsx` - Use shared header

---

## Acceptance Criteria

- [x] Route is protected (requires auth)
- [x] Navigation link appears in header
- [x] Active state when on /prospects
