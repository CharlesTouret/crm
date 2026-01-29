# PRD: List and See Prospects

## Overview

**Feature Name:** List and See Prospects
**Status:** Draft
**Created:** 2026-01-29
**Author:** -

---

## 1. Problem Statement

As a CRM user, I need to be able to view all my prospects and access detailed information about each one. Currently, there is no way to browse, search, or inspect prospect data within the application.

### User Pain Points

- No visibility into the prospect database
- Cannot quickly find a specific prospect by name or company
- No way to view complete prospect details without external tools

---

## 2. Goals & Success Metrics

### Goals

- Provide users with a clear, paginated view of all prospects
- Enable fast search and filtering capabilities
- Allow quick access to full prospect details without leaving the page

### Success Metrics

- Users can find any prospect within 10 seconds using search
- Page loads with initial data in under 2 seconds
- 100% of prospect fields are visible in the detail view

---

## 3. Target Users

All authenticated users with access to the dashboard.

---

## 4. User Stories

| ID   | As a...        | I want to...                           | So that...                                  |
| ---- | -------------- | -------------------------------------- | ------------------------------------------- |
| US-1 | Dashboard user | See a paginated list of all prospects  | I can browse through my prospect database   |
| US-2 | Dashboard user | Search prospects by name or company    | I can quickly find specific prospects       |
| US-3 | Dashboard user | Click on a prospect row to see details | I can view all information about a prospect |

---

## 5. Functional Requirements

### 5.1 Prospects Page

| ID   | Requirement                                      | Priority    |
| ---- | ------------------------------------------------ | ----------- |
| FR-1 | Create a new page accessible at `/prospects`     | Must have   |
| FR-2 | Page must be protected (requires authentication) | Must have   |
| FR-3 | Page title and breadcrumb showing "Prospects"    | Should have |

### 5.2 Prospects Table

| ID   | Requirement                                          | Priority    |
| ---- | ---------------------------------------------------- | ----------- |
| FR-4 | Display prospects in a table format                  | Must have   |
| FR-5 | Table columns: Name, Last Name, Company              | Must have   |
| FR-6 | Implement pagination (e.g., 10/20/50 items per page) | Must have   |
| FR-7 | Show total count of prospects                        | Should have |
| FR-8 | Show loading state while fetching data               | Must have   |
| FR-9 | Show empty state when no prospects exist             | Should have |

### 5.3 Search Functionality

| ID    | Requirement                                 | Priority    |
| ----- | ------------------------------------------- | ----------- |
| FR-10 | Search input field above the table          | Must have   |
| FR-11 | Search by first name, last name, or company | Must have   |
| FR-12 | Search should be debounced (300ms)          | Should have |
| FR-13 | Clear search button                         | Should have |

### 5.4 Prospect Detail Side Modal

| ID    | Requirement                                          | Priority    |
| ----- | ---------------------------------------------------- | ----------- |
| FR-14 | Clicking a table row opens a side modal (slide-over) | Must have   |
| FR-15 | Modal displays all prospect information              | Must have   |
| FR-16 | Close button to dismiss the modal                    | Must have   |
| FR-17 | Click outside modal to close                         | Should have |
| FR-18 | Keyboard support (Escape to close)                   | Should have |

---

## 6. Non-Functional Requirements

| ID    | Requirement                                               | Category    |
| ----- | --------------------------------------------------------- | ----------- |
| NFR-1 | Page must be responsive (mobile, tablet, desktop)         | UX          |
| NFR-2 | Follow existing dark theme styling (slate-900, slate-800) | UI          |
| NFR-3 | Use existing UI patterns and components                   | Consistency |
| NFR-4 | API response time < 500ms for list queries                | Performance |

---

## 7. Technical Specifications

### 7.1 Database

- **Table:** `peoples` (existing table in Supabase)
- **Note:** In the codebase, "people" and "prospect" are synonymous

### 7.2 API Routes to Create

| Method | Endpoint              | Description                               |
| ------ | --------------------- | ----------------------------------------- |
| GET    | `/api/prospects`      | List prospects with pagination and search |
| GET    | `/api/prospects/[id]` | Get single prospect details               |

#### GET /api/prospects

**Query Parameters:**

- `page` (number, default: 1)
- `limit` (number, default: 10)
- `search` (string, optional) - searches name, lastName, company

**Response:**

```json
{
  "data": [
    {
      "id": "uuid",
      "name": "string",
      "lastName": "string",
      "company": "string",
      ...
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

### 7.3 Frontend Components

| Component             | Location                                           | Description            |
| --------------------- | -------------------------------------------------- | ---------------------- |
| `ProspectsPage`       | `src/app/(dashboard)/prospects/page.tsx`           | Main page component    |
| `ProspectsTable`      | `src/components/prospects/ProspectsTable.tsx`      | Table with pagination  |
| `ProspectSearchBar`   | `src/components/prospects/ProspectSearchBar.tsx`   | Search input           |
| `ProspectDetailModal` | `src/components/prospects/ProspectDetailModal.tsx` | Side modal for details |

### 7.4 Tech Stack Usage

- **Data Fetching:** `@tanstack/react-query` for API calls
- **Styling:** Tailwind CSS (dark theme)
- **Icons:** `lucide-react`
- **i18n:** All text via `react-i18next`

---

## 8. UI/UX Specifications

### 8.1 Page Layout

```
┌─────────────────────────────────────────────────────────┐
│  Prospects                                    [Search 🔍]│
├─────────────────────────────────────────────────────────┤
│  Name        │  Last Name   │  Company                  │
├──────────────┼──────────────┼───────────────────────────┤
│  John        │  Doe         │  Acme Corp                │
│  Jane        │  Smith       │  Tech Inc                 │
│  ...         │  ...         │  ...                      │
├─────────────────────────────────────────────────────────┤
│  ← Previous     Page 1 of 10           Next →           │
└─────────────────────────────────────────────────────────┘
```

### 8.2 Side Modal

```
                              ┌──────────────────────────┐
                              │  ✕  Prospect Details     │
                              ├──────────────────────────┤
                              │  Name: John              │
                              │  Last Name: Doe          │
                              │  Company: Acme Corp      │
                              │  Email: john@acme.com    │
                              │  Phone: +33 6 12 34 56   │
                              │  ...                     │
                              │                          │
                              └──────────────────────────┘
```

---

## 9. Out of Scope

The following features are **NOT** included in this iteration:

- Create/Edit/Delete prospects
- Bulk actions (select multiple)
- Export to CSV
- Advanced filters (by date, status, etc.)
- Sorting by column
- Inline editing

---

## 10. Dependencies

- Existing `peoples` table in Supabase with prospect data
- Authentication system (middleware + AuthProvider)
- Dashboard layout and navigation

---

## 11. Open Questions

| #   | Question                                  | Status           |
| --- | ----------------------------------------- | ---------------- |
| 1   | What fields exist in the `peoples` table? | To be confirmed  |
| 2   | Should search be case-insensitive?        | Recommended: Yes |
| 3   | Default items per page?                   | Suggested: 10    |

---

## 12. Implementation Phases

### Phase 1: API Layer

- [ ] Create `GET /api/prospects` with pagination
- [ ] Create `GET /api/prospects/[id]`
- [ ] Add search functionality to list endpoint

### Phase 2: Prospects Page

- [ ] Create page at `/prospects`
- [ ] Implement table with columns (name, lastName, company)
- [ ] Add pagination controls
- [ ] Add loading and empty states

### Phase 3: Search

- [ ] Add search bar component
- [ ] Implement debounced search
- [ ] Connect to API

### Phase 4: Detail Modal

- [ ] Create side modal component
- [ ] Display all prospect fields
- [ ] Handle open/close interactions

---

## 13. Translations Required

Add to `src/locales/fr.json` and `src/locales/en.json`:

```json
{
  "prospects": {
    "title": "Prospects",
    "search": {
      "placeholder": "Search by name or company..."
    },
    "table": {
      "name": "Name",
      "lastName": "Last Name",
      "company": "Company",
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
      "close": "Close"
    }
  }
}
```
