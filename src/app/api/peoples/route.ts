import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'
import { PeopleInsert } from '@/types/database'

// GET /api/peoples - List all peoples
export async function GET() {
  const supabase = createServerClient()

  const { data, error } = await supabase.from('peoples').select('*')

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

// POST /api/peoples - Create a new person
export async function POST(request: NextRequest) {
  const supabase = createServerClient()
  const body: PeopleInsert = await request.json()

  const { data, error } = await supabase.from('peoples').insert(body).select().single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data, { status: 201 })
}
