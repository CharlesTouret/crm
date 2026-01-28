import { createClient, SupabaseClient } from '@supabase/supabase-js'
import { Database } from '@/types/database'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

// Server client with service role (for API routes - bypasses RLS)
export function createServerClient(): SupabaseClient<Database, 'public'> {
  return createClient<Database, 'public'>(supabaseUrl, supabaseServiceKey, {
    db: { schema: 'public' },
  })
}

// Auth client (for authentication operations)
export function createAuthClient(): SupabaseClient<Database, 'public'> {
  return createClient<Database, 'public'>(supabaseUrl, supabaseAnonKey, {
    db: { schema: 'public' },
  })
}
