import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'

// GET /api/prospects-2 - List prospects with pagination, search, and last contacted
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

  // Apply search filter (case-insensitive on name and company name)
  if (search) {
    query = query.or(
      `name.ilike.%${search}%,email.ilike.%${search}%,companies.name.ilike.%${search}%`
    )
  }

  // Apply pagination and ordering
  query = query.order('created_at', { ascending: false }).range(offset, offset + limit - 1)

  const { data: peoples, error, count } = await query

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  // Get last contacted date for each person from follow_ups
  const peopleIds = peoples?.map((p) => p.id) || []

  const lastContactedMap: Record<string, string> = {}

  if (peopleIds.length > 0) {
    const { data: followUps } = await supabase
      .from('follow_ups')
      .select('people_id, date')
      .in('people_id', peopleIds)
      .order('date', { ascending: false })

    // Get the most recent follow_up date for each person
    if (followUps) {
      for (const fu of followUps) {
        if (!lastContactedMap[fu.people_id]) {
          lastContactedMap[fu.people_id] = fu.date
        }
      }
    }
  }

  // Add lastContacted to each person
  const data = peoples?.map((person) => ({
    ...person,
    lastContacted: lastContactedMap[person.id] || null,
  }))

  const total = count || 0
  const totalPages = Math.ceil(total / limit)

  return NextResponse.json({
    data: data || [],
    pagination: {
      page,
      limit,
      total,
      totalPages,
    },
  })
}
