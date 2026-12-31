'use client'

import { useEffect, useState } from 'react'

type Item = { id: string; version: 'adult' | 'en'; body: string; written_at: string; opened_at: string | null }

const KO = {
  title: '내가 받은 편지', sub: '12회기에서 열어본 편지를 보관해 두었어요. 나만 볼 수 있어요.',
  empty: '보관된 편지가 없어요.', emptySub: '12회기에서 편지를 열어 읽은 뒤 "1회기부터 다시 시작하기"를 누르면 이곳에 보관돼요.',
  written: '쓴 날', opened: '연 날', del: '이 편지 지우기', sure: '지우면 되돌릴 수 없어요. 지울까요?', yes: '네, 지울게요', no: '아니요',
  back: '← 돌아가기', login: '로그인이 필요해요.', err: '불러오지 못했어요. 잠시 후 다시 해 주세요.', loading: '불러오는 중…',
}
const EN = {
  title: 'Letters I Received', sub: 'Letters you opened at Session 12 are kept here. Only you can see them.',
  empty: 'No saved letters.', emptySub: 'After you open your letter at Session 12 and choose "Start Again from Session 1", it is kept here.',
  written: 'Written', opened: 'Opened', del: 'Delete this letter', sure: 'This cannot be undone. Delete it?', yes: 'Yes, delete', no: 'No',
  back: '← Back', login: 'Please sign in.', err: 'Could not load. Please try again later.', loading: 'Loading…',
}

function fmt(iso: string | null, en: boolean) {
  if (!iso) return ''
  const d = new Date(iso)
  return d.toLocaleDateString(en ? 'en-US' : 'ko-KR', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function LetterArchive() {
  const [items, setItems] = useState<Item[] | null>(null)
  const [state, setState] = useState<'loading' | 'ok' | 'auth' | 'err'>('loading')
  const [confirmId, setConfirmId] = useState<string | null>(null)

  useEffect(() => {
    let alive = true
    fetch('/api/future-letter/archive')
      .then(async (r) => {
        if (!alive) return
        if (r.status === 401) { setState('auth'); return }
        if (!r.ok) { setState('err'); return }
        const j = await r.json()
        setItems(j.letters ?? []); setState('ok')
      })
      .catch(() => alive && setState('err'))
    return () => { alive = false }
  }, [])

  const en = (items?.[0]?.version ?? 'adult') === 'en'
  const L = en ? EN : KO

  async function remove(id: string) {
    const r = await fetch(`/api/future-letter/archive?id=${id}`, { method: 'DELETE' })
    if (r.ok) setItems((p) => (p ?? []).filter((x) => x.id !== id))
    setConfirmId(null)
  }

  return (
    <main className="min-h-screen bg-stone-50 px-4 py-6">
      <div className="mx-auto max-w-md space-y-4">
        <a href="/dashboard" className="text-xs text-stone-400">{L.back}</a>
        <div className="text-center space-y-1">
          <p className="text-2xl">🪷</p>
          <h1 className="text-lg font-semibold text-stone-700" style={{ fontFamily: 'var(--font-gowun)' }}>{L.title}</h1>
          <p className="text-xs text-stone-400">{L.sub}</p>
        </div>

        {state === 'loading' && <p className="text-center text-sm text-stone-400">{L.loading}</p>}
        {state === 'auth' && <p className="text-center text-sm text-stone-500" data-testid="arch-auth">{L.login}</p>}
        {state === 'err' && <p className="text-center text-sm text-stone-500" data-testid="arch-err">{L.err}</p>}

        {state === 'ok' && items && items.length === 0 && (
          <div className="rounded-2xl border border-pink-100 bg-white p-5 text-center space-y-1" data-testid="arch-empty">
            <p className="text-sm font-medium text-stone-600">{L.empty}</p>
            <p className="text-xs text-stone-400 leading-relaxed">{L.emptySub}</p>
          </div>
        )}

        {state === 'ok' && items?.map((it) => {
          const iEn = it.version === 'en'
          const T = iEn ? EN : KO
          return (
            <div key={it.id} className="rounded-2xl border border-pink-100 bg-gradient-to-br from-pink-50 to-amber-50 p-5 space-y-3" data-testid="arch-item">
              <p className="text-[11px] text-stone-400">{T.written} {fmt(it.written_at, iEn)} · {T.opened} {fmt(it.opened_at, iEn)}</p>
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-stone-700" style={{ fontFamily: 'var(--font-gowun)' }} data-testid="arch-body">{it.body}</p>
              {confirmId === it.id ? (
                <div className="rounded-xl bg-white/70 p-3 space-y-2" data-testid="arch-confirm">
                  <p className="text-xs text-stone-600 text-center">{T.sure}</p>
                  <div className="flex gap-2">
                    <button onClick={() => setConfirmId(null)} className="flex-1 rounded-xl border border-stone-200 py-2 text-sm text-stone-500">{T.no}</button>
                    <button onClick={() => remove(it.id)} data-testid="arch-delete-yes" className="flex-1 rounded-xl py-2 text-sm font-medium text-white" style={{ background: '#d94f88' }}>{T.yes}</button>
                  </div>
                </div>
              ) : (
                <button onClick={() => setConfirmId(it.id)} data-testid="arch-delete" className="text-xs text-stone-400 underline underline-offset-2">{T.del}</button>
              )}
            </div>
          )
        })}
      </div>
    </main>
  )
}
