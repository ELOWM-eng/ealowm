import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase-server'

// 나에게 쓰는 편지 API — 로그인한 본인의 편지만 다뤄요 (DB 의 RLS 규칙도 한 번 더 막아 줘요)
export const dynamic = 'force-dynamic'

const VERSIONS = ['adult', 'en']
const MAX_LEN = 5000

async function getUser() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  return { supabase, user }
}

function pickVersion(v: unknown): string | null {
  return typeof v === 'string' && VERSIONS.includes(v) ? v : null
}

// 편지 불러오기: GET /api/future-letter?version=adult
export async function GET(req: Request) {
  const version = pickVersion(new URL(req.url).searchParams.get('version'))
  if (!version) return NextResponse.json({ error: 'bad_version' }, { status: 400 })
  const { supabase, user } = await getUser()
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const { data, error } = await supabase
    .from('future_letters')
    .select('body, created_at, opened_at')
    .eq('user_id', user.id)
    .eq('version', version)
    .maybeSingle()
  if (error) return NextResponse.json({ error: 'db' }, { status: 500 })
  return NextResponse.json({ letter: data ?? null })
}

// 편지 저장(새로 쓰기/고치기): POST { version, body }
export async function POST(req: Request) {
  let payload: { version?: unknown; body?: unknown } = {}
  try { payload = await req.json() } catch {}
  const version = pickVersion(payload.version)
  const body = typeof payload.body === 'string' ? payload.body.trim() : ''
  if (!version) return NextResponse.json({ error: 'bad_version' }, { status: 400 })
  if (body.length < 1 || body.length > MAX_LEN) return NextResponse.json({ error: 'bad_body' }, { status: 400 })
  const { supabase, user } = await getUser()
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const { error } = await supabase.from('future_letters').upsert(
    { user_id: user.id, version, body, updated_at: new Date().toISOString(), opened_at: null },
    { onConflict: 'user_id,version' },
  )
  if (error) return NextResponse.json({ error: 'db' }, { status: 500 })
  return NextResponse.json({ ok: true })
}

// 열어봤다고 기록: PATCH { version }
export async function PATCH(req: Request) {
  let payload: { version?: unknown } = {}
  try { payload = await req.json() } catch {}
  const version = pickVersion(payload.version)
  if (!version) return NextResponse.json({ error: 'bad_version' }, { status: 400 })
  const { supabase, user } = await getUser()
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const { error } = await supabase
    .from('future_letters')
    .update({ opened_at: new Date().toISOString() })
    .eq('user_id', user.id)
    .eq('version', version)
  if (error) return NextResponse.json({ error: 'db' }, { status: 500 })
  return NextResponse.json({ ok: true })
}

// 편지 삭제: DELETE ?version=adult
export async function DELETE(req: Request) {
  const version = pickVersion(new URL(req.url).searchParams.get('version'))
  if (!version) return NextResponse.json({ error: 'bad_version' }, { status: 400 })
  const { supabase, user } = await getUser()
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const { error } = await supabase
    .from('future_letters')
    .delete()
    .eq('user_id', user.id)
    .eq('version', version)
  if (error) return NextResponse.json({ error: 'db' }, { status: 500 })
  return NextResponse.json({ ok: true })
}
