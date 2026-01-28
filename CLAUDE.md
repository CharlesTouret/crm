# Project Conventions

## Next.js Project Structure

```
src/
├── app/                      # App Router (Next.js 14+)
│   ├── (auth)/               # Route group for auth pages (login, register)
│   ├── (dashboard)/          # Route group for protected pages
│   │   └── layout.tsx        # Wraps with AuthProvider
│   ├── api/                  # API routes
│   └── layout.tsx            # Root layout with providers
├── components/
│   ├── providers/            # Context providers (Auth, I18n)
│   └── ui/                   # Reusable UI components
├── lib/                      # Utilities (supabase client, i18n config)
├── locales/                  # Translation files (fr.json, en.json)
├── services/api/             # API service functions
├── store/                    # Redux store
│   └── slices/               # Redux slices
└── types/                    # TypeScript types
```

---

## Stack & Libraries

| Category      | Library                       |
| ------------- | ----------------------------- |
| Framework     | Next.js (App Router)          |
| Database      | Supabase (PostgreSQL)         |
| Styling       | Tailwind CSS                  |
| Forms         | react-hook-form + zod         |
| Data Fetching | @tanstack/react-query         |
| State         | Redux Toolkit + redux-persist |
| Icons         | lucide-react                  |
| i18n          | react-i18next                 |
| Linting       | ESLint + Prettier             |

---

## Libraries Usage

### Forms: react-hook-form + zod

```tsx
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const schema = z.object({
  email: z.string().email(t('errors.invalidEmail')),
  password: z.string().min(6, t('errors.passwordMin')),
})

const {
  register,
  handleSubmit,
  formState: { errors },
} = useForm({
  resolver: zodResolver(schema),
})
```

### Data Fetching: @tanstack/react-query

```tsx
import { useQuery, useMutation } from '@tanstack/react-query'

// GET
const { data, isLoading } = useQuery({
  queryKey: ['users'],
  queryFn: () => api.getUsers(),
})

// POST/PUT/DELETE
const mutation = useMutation({
  mutationFn: (data) => api.createUser(data),
  onSuccess: () => {
    /* ... */
  },
})
```

### State: Redux Toolkit + redux-persist

```tsx
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { setUser, clearUser } from '@/store/slices/userSlice'

const { user } = useAppSelector((state) => state.user)
dispatch(setUser(userData))

// On logout, purge localStorage
await persistor.purge()
```

### Icons: lucide-react

```tsx
import { Users, Building2, Loader2 } from 'lucide-react'

;<Users className="w-5 h-5 text-white" />
```

### i18n: react-i18next

```tsx
import { useTranslation } from 'react-i18next'

const { t } = useTranslation()
<h1>{t('dashboard.title')}</h1>
```

Translation files: `src/locales/fr.json` (default), `src/locales/en.json`

---

## Authentication Pattern

### Middleware (`src/middleware.ts`)

- Define explicit lists: `publicPages`, `protectedPages`, `publicApiRoutes`, `protectedApiRoutes`
- Verify token with Supabase: `supabase.auth.getUser(accessToken)`
- Delete invalid cookies and redirect to `/login`

### AuthProvider (`src/components/providers/AuthProvider.tsx`)

- Wraps protected pages via `(dashboard)/layout.tsx`
- Fetches user from API if not in Redux (after page refresh)
- Syncs user to Redux store

### Flow

```
Page load → Middleware (verify token) → AuthProvider (fetch user) → Page renders
```

---

## API Routes

- Located in `src/app/api/`
- Use Supabase server client (service role) for database operations
- Return JSON responses with appropriate status codes
- Protected routes are guarded by middleware

```tsx
import { createServerClient } from '@/lib/supabase'

export async function GET() {
  const supabase = createServerClient()
  const { data, error } = await supabase.from('peoples').select('*')

  if (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }
  return Response.json(data)
}
```

---

## Coding Conventions

### TypeScript

- Use typed hooks: `useAppDispatch`, `useAppSelector`
- Define interfaces for component props
- Use `LucideIcon` type for icon props
- Avoid `any` - use proper types

### Components

- Use `'use client'` directive for client components
- Keep components focused and small
- Use arrays + `.map()` for repetitive UI (stats, actions, etc.)
- Store translation keys in data, not hardcoded strings

```tsx
const stats = [{ labelKey: 'dashboard.stats.leads', value: 0, icon: Users }]

{
  stats.map((stat) => <Card key={stat.labelKey}>{t(stat.labelKey)}</Card>)
}
```

### Styling

- Use Tailwind CSS
- Dark theme: `slate-900`, `slate-800`, etc.
- Use color classes object for consistent theming:

```tsx
const colorClasses = {
  blue: { bg: 'bg-blue-500/10', text: 'text-blue-500' },
}
```

---

## Linting & Formatting

### ESLint Rules

- `no-console`: warn (allow `warn`, `error`)
- `@typescript-eslint/no-unused-vars`: warn (ignore `_` prefix)
- `@typescript-eslint/no-explicit-any`: warn
- `react-hooks/rules-of-hooks`: error
- `react-hooks/exhaustive-deps`: warn

### Prettier Config

```json
{
  "semi": false,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100
}
```

### Pre-commit (Husky + lint-staged)

1. ESLint fixes `.ts/.tsx` files
2. Prettier formats all staged files

### VSCode

- Format on save with Prettier
- ESLint fix on save

---

## Commands

| Command                                  | Description                                  |
| ---------------------------------------- | -------------------------------------------- |
| `/new-next-project <name>`               | Create a new Next.js project with this stack |
| `/new-supabase-database <description>`   | Create a PostgreSQL schema for Supabase      |
| `/update-bruno-next-api-doc <* or path>` | Update Bruno API docs from Next.js routes    |
