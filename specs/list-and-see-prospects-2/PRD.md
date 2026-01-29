# PRD: List and See Prospects 2

## Overview

**Feature Name:** List and See Prospects 2
**Status:** Draft
**Created:** 2026-01-29
**Author:** Claude

---

## 1. Problem Statement

As a CRM user, I need to view all my prospects, search them easily by name or company, and visualize detailed information about each one. This allows me to have quick access to prospect information for better relationship management.

### User Pain Points

- No visibility into the prospect database
- Cannot quickly find a specific prospect by name or company
- No way to view complete prospect details without leaving the page

---

## 2. Goals & Success Metrics

### Goals

- Provide users with a paginated list of all prospects
- Enable fast search by name or company
- Allow quick access to full prospect details via side modal

### Success Metrics

- Users can find any prospect within 10 seconds using search
- Page loads with initial data in under 2 seconds
- 100% of prospect fields are visible in the detail view

---

## 3. Target Users

All authenticated CRM users.

---

## 4. User Stories

| ID   | As a...  | I want to...                                       | So that...                                          |
| ---- | -------- | -------------------------------------------------- | --------------------------------------------------- |
| US-1 | CRM user | See a paginated list of all prospects              | I can browse through my prospect database           |
| US-2 | CRM user | Search prospects by name or company                | I can quickly find specific prospects               |
| US-3 | CRM user | Click on a prospect to see details in a side modal | I can view all information without leaving the page |

---

## 5. Functional Requirements

### 5.1 Prospects List Page

| ID   | Requirement                                      | Priority  |
| ---- | ------------------------------------------------ | --------- |
| FR-1 | Create a page accessible at `/prospects-2`       | Must have |
| FR-2 | Page must be protected (requires authentication) | Must have |
| FR-3 | Page title showing "Prospects"                   | Must have |

### 5.2 Prospects Table

| ID   | Requirement                                         | Priority  |
| ---- | --------------------------------------------------- | --------- |
| FR-4 | Display prospects in a table format                 | Must have |
| FR-5 | Table columns: Name, Company, Email, Last Contacted | Must have |
| FR-6 | Implement pagination (10 items per page)            | Must have |
| FR-7 | Show loading state while fetching data              | Must have |
| FR-8 | Show empty state when no prospects exist            | Must have |

### 5.3 Search Functionality

| ID    | Requirement                        | Priority  |
| ----- | ---------------------------------- | --------- |
| FR-9  | Search input field above the table | Must have |
| FR-10 | Search by name or company          | Must have |
| FR-11 | Search should be debounced (300ms) | Must have |

### 5.4 Prospect Detail Side Modal

| ID    | Requirement                             | Priority  |
| ----- | --------------------------------------- | --------- |
| FR-12 | Clicking a table row opens a side modal | Must have |
| FR-13 | Modal displays all prospect information | Must have |
| FR-14 | Close button to dismiss the modal       | Must have |
| FR-15 | Click outside modal to close            | Must have |
| FR-16 | Escape key to close                     | Must have |

---

## 6. Non-Functional Requirements

| ID    | Requirement                                          | Category    |
| ----- | ---------------------------------------------------- | ----------- |
| NFR-1 | Page must be responsive                              | UX          |
| NFR-2 | Follow existing dark theme styling                   | UI          |
| NFR-3 | Use existing UI components from `src/components/ui/` | Consistency |
| NFR-4 | API response time < 500ms                            | Performance |

---

## 7. Technical Specifications

### 7.1 Database

- **Table:** `peoples` (prospects are stored here)
- **Related Table:** `companies` (for company name)
- **Related Table:** `follow_ups` (for last contacted date)

### 7.2 API Routes

| Method | Endpoint                | Description                                                |
| ------ | ----------------------- | ---------------------------------------------------------- |
| GET    | `/api/prospects-2`      | List prospects with pagination, search, and last contacted |
| GET    | `/api/prospects-2/[id]` | Get single prospect details                                |

### 7.3 Frontend Components

| Component              | Location                                              | Description           |
| ---------------------- | ----------------------------------------------------- | --------------------- |
| `Prospects2Page`       | `src/app/(dashboard)/prospects-2/page.tsx`            | Main page             |
| `Prospects2Table`      | `src/components/prospects-2/Prospects2Table.tsx`      | Table with pagination |
| `Prospect2SearchBar`   | `src/components/prospects-2/Prospect2SearchBar.tsx`   | Search input          |
| `Prospect2DetailModal` | `src/components/prospects-2/Prospect2DetailModal.tsx` | Side modal            |

### 7.4 Tech Stack

- **Data Fetching:** `@tanstack/react-query`
- **Styling:** Tailwind CSS (dark theme)
- **Icons:** `lucide-react`
- **i18n:** `react-i18next`
- **UI Components:** Reuse from `src/components/ui/`

---

## 8. UI/UX Specifications

### 8.1 Page Layout

```
┌─────────────────────────────────────────────────────────────┐
│  Prospects                                    [Search 🔍]   │
├─────────────────────────────────────────────────────────────┤
│  Name        │  Company      │  Email        │  Last Contact│
├──────────────┼───────────────┼───────────────┼──────────────┤
│  John Doe    │  Acme Corp    │  john@acme.co │  2 days ago  │
│  Jane Smith  │  Tech Inc     │  jane@tech.io │  1 week ago  │
│  ...         │  ...          │  ...          │  ...         │
├─────────────────────────────────────────────────────────────┤
│  ← Previous     Page 1 of 10              Next →            │
└─────────────────────────────────────────────────────────────┘
```

### 8.2 Side Modal

```
                              ┌──────────────────────────┐
                              │  ✕  Prospect Details     │
                              ├──────────────────────────┤
                              │  Name: John Doe          │
                              │  Email: john@acme.com    │
                              │  Phone: +33 6 12 34 56   │
                              │  Company: Acme Corp      │
                              │  Status: Qualified       │
                              │  Lead Source: LinkedIn   │
                              │  ...                     │
                              └──────────────────────────┘
```

---

## 9. Out of Scope

- Create/Edit/Delete prospects
- Bulk actions
- Export to CSV
- Advanced filters
- Sorting by column

---

## 10. Dependencies

- Existing `peoples` table in Supabase
- Existing `companies` table for company relation
- Existing `follow_ups` table for last contacted date
- Authentication system
- Existing UI components (`DataTable`, `SearchBar`, `StatusBadge`, `Pagination`)

---

## 11. Implementation Phases

### Phase 1: API Layer

- Create `GET /api/prospects-2` with pagination, search, and last contacted
- Create `GET /api/prospects-2/[id]`

### Phase 2: Frontend

- Add translations
- Create page and components
- Add navigation link

---

## 12. Translations Required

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
