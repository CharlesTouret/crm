import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'
import { PeopleInsert, ProspectsListResponse } from '@/types/database'

// GET /api/peoples - List peoples with pagination and search
export async function GET(request: NextRequest) {
  const supabase = createServerClient()
  const { searchParams } = new URL(request.url)

  // Pagination params
  const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10))
  const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '10', 10)))
  const search = searchParams.get('search')?.trim() || ''

  // Calculate offset
  const offset = (page - 1) * limit

  // Build query with company relation
  let query = supabase.from('peoples').select('*, companies(*)', { count: 'exact' })

  // Apply search filter (case-insensitive)
  if (search) {
    query = query.or(
      `name.ilike.%${search}%,email.ilike.%${search}%,companies.name.ilike.%${search}%`
    )
  }

  // Apply pagination and ordering
  query = query.order('created_at', { ascending: false }).range(offset, offset + limit - 1)

  const { data, error, count } = await query

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  const total = count || 0
  const totalPages = Math.ceil(total / limit)

  const response: ProspectsListResponse = {
    data: data || [],
    pagination: {
      page,
      limit,
      total,
      totalPages,
    },
  }

  return NextResponse.json(response)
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
