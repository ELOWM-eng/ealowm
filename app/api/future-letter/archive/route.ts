import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase-server'

// 보관함: 내가 받아 읽고 보관한 편지들 (본인 것만)
export const dynamic = 'force-dynamic'

export async function GET() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const { data, error } = await supabase
    .from('future_letter_archive')
    .select('id, version, body, written_at, opened_at')
    .eq('user_id', user.id)
    .order('opened_at', { ascending: false })
  if (error) return NextResponse.json({ error: 'db' }, { status: 500 })
  return NextResponse.json({ letters: data ?? [] })
}

// 보관함에서 편지 하나 지우기: DELETE ?id=...
export async function DELETE(req: Request) {
  const id = new URL(req.url).searchParams.get('id')
  if (!id || !/^[0-9a-f-]{36}$/i.test(id)) return NextResponse.json({ error: 'bad_id' }, { status: 400 })
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const { error } = await supabase.from('future_letter_archive').delete().eq('id', id).eq('user_id', user.id)
  if (error) return NextResponse.json({ error: 'db' }, { status: 500 })
  return NextResponse.json({ ok: true })
}
