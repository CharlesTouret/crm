import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'
import { PeopleUpdate } from '@/types/database'

type RouteParams = { params: Promise<{ id: string }> }

// GET /api/peoples/[id] - Get a single person with company
export async function GET(request: NextRequest, { params }: RouteParams) {
  const { id } = await params
  const supabase = createServerClient()

  const { data, error } = await supabase
    .from('peoples')
    .select('*, companies(*)')
    .eq('id', id)
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 404 })
  }

  return NextResponse.json(data)
}

// PUT /api/peoples/[id] - Update a person
export async function PUT(request: NextRequest, { params }: RouteParams) {
  const { id } = await params
  const supabase = createServerClient()
  const body: PeopleUpdate = await request.json()

  const { data, error } = await supabase.from('peoples').update(body).eq('id', id).select().single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

// DELETE /api/peoples/[id] - Delete a person
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  const { id } = await params
  const supabase = createServerClient()

  const { error } = await supabase.from('peoples').delete().eq('id', id)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ success: true }, { status: 200 })
}
