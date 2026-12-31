import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase-server'

// "1회기부터 다시 시작하기"를 누를 때 부르는 API
// - 12회기에서 열어본 편지는 '보관함'으로 옮기고
// - 그 외(안 열어본 편지)는 그냥 지워요. 그 뒤 현재 편지 칸은 항상 비어요.
export const dynamic = 'force-dynamic'
const VERSIONS = ['adult', 'en']

export async function POST(req: Request) {
  let payload: { version?: unknown } = {}
  try { payload = await req.json() } catch {}
  const version = typeof payload.version === 'string' && VERSIONS.includes(payload.version) ? payload.version : null
  if (!version) return NextResponse.json({ error: 'bad_version' }, { status: 400 })

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const { data: letter, error: e1 } = await supabase
    .from('future_letters')
    .select('body, created_at, opened_at')
    .eq('user_id', user.id).eq('version', version)
    .maybeSingle()
  if (e1) return NextResponse.json({ error: 'db' }, { status: 500 })
  if (!letter) return NextResponse.json({ ok: true, archived: false })

  let archived = false
  if (letter.opened_at) {
    const { error: e2 } = await supabase.from('future_letter_archive').insert({
      user_id: user.id, version, body: letter.body,
      written_at: letter.created_at, opened_at: letter.opened_at,
    })
    if (e2) return NextResponse.json({ error: 'db' }, { status: 500 }) // 보관 실패 시 지우지 않아요
    archived = true
  }

  const { error: e3 } = await supabase.from('future_letters').delete().eq('user_id', user.id).eq('version', version)
  if (e3) return NextResponse.json({ error: 'db' }, { status: 500 })
  return NextResponse.json({ ok: true, archived })
}
