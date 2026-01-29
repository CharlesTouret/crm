import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'

type RouteParams = { params: Promise<{ id: string }> }

// GET /api/prospects-2/[id] - Get a single prospect with company and last contacted
export async function GET(request: NextRequest, { params }: RouteParams) {
  const { id } = await params
  const supabase = createServerClient()

  // Get prospect with company
  const { data: person, error } = await supabase
    .from('peoples')
    .select('*, companies(*)')
    .eq('id', id)
    .single()

  if (error) {
    return NextResponse.json({ error: 'Prospect not found' }, { status: 404 })
  }

  // Get last contacted date from follow_ups
  const { data: lastFollowUp } = await supabase
    .from('follow_ups')
    .select('date')
    .eq('people_id', id)
    .order('date', { ascending: false })
    .limit(1)
    .single()

  return NextResponse.json({
    ...person,
    lastContacted: lastFollowUp?.date || null,
  })
}
