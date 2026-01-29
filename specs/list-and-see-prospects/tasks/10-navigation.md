# Task 10: Add prospects link to navigation

## Summary

Add a "Prospects" link to the dashboard navigation menu.

---

## Status

- [ ] Not started

---

## Requirements

| ID  | Requirement                               |
| --- | ----------------------------------------- |
| -   | Prospects page accessible from navigation |

---

## Technical Details

### File to modify

Find and update the existing navigation component (likely in `src/components/` or dashboard layout).

### Navigation Item

```tsx
{
  labelKey: 'prospects.title', // or 'navigation.prospects'
  href: '/prospects',
  icon: Users, // from lucide-react
}
```

### Icon Options (lucide-react)

- `Users` - group of people
- `UserSearch` - if available
- `Contact` - single person
- `Building2` - if more business-focused

### Placement

Add the Prospects link in the main navigation, ideally:

- After Dashboard
- Before Settings (if exists)

### Translation

May need to add navigation-specific translation:

```json
{
  "navigation": {
    "prospects": "Prospects"
  }
}
```

Or reuse `prospects.title`.

---

## Dependencies

- Task 04 (Translations) - for label
- Task 06 (Prospects Page) - page must exist

---

## Acceptance Criteria

- [ ] "Prospects" link appears in navigation
- [ ] Link navigates to /prospects
- [ ] Active state when on /prospects page
- [ ] Icon displayed (if navigation uses icons)
- [ ] Label uses translation
