'use client'

// 나에게 쓰는 편지 — 6회기 정리해보기를 마친 뒤 쓰고(mode="write"),
// 12회기 정리해보기를 마친 뒤 열어봐요(mode="open"). 성인·영문 버전만 사용해요.
//
// 사용법:
//   6회기 정리해보기 마친 화면:   <FutureLetter mode="write" version={version} />
//   12회기 정리해보기 마친 화면:  <FutureLetter mode="open"  version={version} />
//   (version 이 'youth' 이면 아무것도 보이지 않아요)

import { useEffect, useState } from 'react'

type Props = { mode: 'write' | 'open'; version: string; onDone?: () => void }
type Letter = { body: string; created_at: string; opened_at: string | null }

const MAX = 5000

const KO = {
  writeTitle: '12회기의 나에게 쓰는 편지',
  writeIntro: ['여기까지 오느라 수고했어요.', '지금의 마음을 12회기에 도착할 나에게 남겨 보세요.', '그때의 나는 이 편지를 읽으며 지금의 나를 만나게 돼요.'],
  guideTitle: '이렇게 써 보세요 (마음에 닿는 것만 골라도 괜찮아요)',
  guides: [
    ['지금의 나', '6회기까지 걸어오며 나는 어떻게 달라졌나요? 가장 기억에 남는 순간은 무엇인가요?'],
    ['앞으로의 실천', '앞으로 이어가고 싶은 작은 실천은 무엇인가요? 마음이 흔들릴 때 나는 어떻게 하고 싶나요?'],
    ['12회기의 나에게', '12회기의 나는 어떤 모습이면 좋겠나요? 그때의 나에게 건네고 싶은 한마디는 무엇인가요?'],
  ],
  startersTitle: '문장 이어쓰기 (눌러서 편지에 넣을 수 있어요)',
  starters: ['지금 나는 ', '힘든 순간에는 ', '12회기의 너는 ', '그때까지 한 가지만은 꼭 이어가 줘. '],
  tips: ['몇 줄만 써도 충분해요. 길게 쓰지 않아도, 완벽하지 않아도 괜찮아요.', '12회기의 나에게 말하듯 편하게 써 보세요.', '잘 지켜지지 않은 날이 있었다면 그것도 솔직하게 적어도 돼요.'],
  placeholder: '12회기의 나에게 하고 싶은 말을 편하게 적어 보세요.',
  storage: '이 편지는 12회기에서 나에게 보여주기 위해 이 앱에 저장돼요. 12회기에서 읽은 뒤에는 삭제할 수 있어요.',
  save: '편지 저장하기', saving: '저장하는 중…', later: '나중에 쓸게요',
  saved: ['편지가 저장되었어요.', '12회기에서 이 편지를 열어 볼 수 있어요.'],
  edit: '고쳐 쓰기',
  leaveWarn: '쓰던 내용이 사라져요. 그래도 나갈까요?', keepWriting: '계속 쓸게요', leaveYes: '네, 나갈게요',
  laterTitle: '괜찮아요. 편지는 12회기 전까지 쓸 수 있어요.',
  laterBody: '6회기 정리해보기 화면에서 언제든 다시 쓸 수 있어요.',
  writeNow: '지금 쓰기',
  noLetterTitle: '6회기에 쓴 편지가 없어요',
  noLetterSub: '편지는 6회기 정리해보기에서 쓸 수 있어요. 쓰면 12회기에서 열어볼 수 있어요.',
  error: '잠시 문제가 생겼어요. 잠시 뒤에 다시 시도해 주세요.',
  loginError: '로그인이 필요해요.',
  count: (n: number) => `${n} / ${MAX}자`,
  arrivedTitle: '6회기에 쓴 편지가 도착했어요',
  arrivedSub: '그때의 내가 지금의 나에게 남긴 편지예요.',
  open: '편지 열어보기', reopen: '다시 읽기',
  letterTitle: '6회기의 내가 보낸 편지',
  writtenOn: (d: string) => `${d}에 썼어요`,
  closeKeep: '마음에 담아 두기', deleteBtn: '편지 지우기',
  closedNote: '편지는 이 앱에 그대로 보관돼요. 원하면 언제든 지울 수 있어요.',
  confirmDelete: '편지를 지우면 다시 볼 수 없어요. 지울까요?',
  yesDelete: '네, 지울게요', cancel: '아니요',
  deleted: '편지를 지웠어요.',
  loading: '불러오는 중…',
  locale: 'ko-KR',
}
const EN: typeof KO = {
  writeTitle: 'A Letter to Myself at Session 12',
  writeIntro: ["You've come a long way.", 'Leave a message for the you who will reach Session 12.', 'That future you will read this letter and meet who you are today.'],
  guideTitle: 'You might write about (pick whatever speaks to you)',
  guides: [
    ['Who I am now', 'How have I changed since the beginning? What moment stays with me most?'],
    ['What I will keep practicing', 'What small practice do I want to continue? What do I want to do when my mind wavers?'],
    ['To my Session 12 self', 'Who do I hope I will be by then? What would I like to say to that person?'],
  ],
  startersTitle: 'Sentence starters (tap to add to your letter)',
  starters: ["Right now, I'm noticing ", 'On hard days, I will ', 'I hope that by Session 12, you ', 'Please keep at least one thing going: '],
  tips: ["A few lines are enough. It doesn't have to be perfect.", 'Write as if you are talking to your future self.', "If some days didn't go well, you can write about that honestly, too."],
  placeholder: "Write whatever you'd like to say to your Session 12 self.",
  storage: 'This letter is saved in the app so it can be shown to you at Session 12. You can delete it after reading.',
  save: 'Save my letter', saving: 'Saving…', later: 'Write it later',
  saved: ['Your letter is saved.', 'You can open it at Session 12.'],
  edit: 'Edit',
  leaveWarn: "What you've written will be lost. Leave anyway?", keepWriting: 'Keep writing', leaveYes: 'Yes, leave',
  laterTitle: "That's okay. You can write this letter any time before Session 12.",
  laterBody: 'You can come back and write it again on the Session 6 Organizing screen.',
  writeNow: 'Write now',
  noLetterTitle: 'There is no letter from Session 6',
  noLetterSub: 'You can write a letter on the Session 6 Organizing screen. Once written, you can open it at Session 12.',
  error: 'Something went wrong. Please try again in a moment.',
  loginError: 'Please sign in.',
  count: (n: number) => `${n} / ${MAX}`,
  arrivedTitle: 'A letter from Session 6 has arrived',
  arrivedSub: 'A letter your past self left for you.',
  open: 'Open the letter', reopen: 'Read again',
  letterTitle: 'A letter from you at Session 6',
  writtenOn: (d: string) => `Written on ${d}`,
  closeKeep: 'Keep it in my heart', deleteBtn: 'Delete the letter',
  closedNote: 'The letter stays saved in this app. You can delete it anytime.',
  confirmDelete: "Once deleted, the letter can't be read again. Delete it?",
  yesDelete: 'Yes, delete it', cancel: 'No',
  deleted: 'The letter has been deleted.',
  loading: 'Loading…',
  locale: 'en-US',
}

const pink = 'linear-gradient(135deg, #e673a8, #d94f88)'
const card = 'bg-white rounded-2xl border border-stone-100 p-5'

export default function FutureLetter({ mode, version, onDone }: Props) {
  const enabled = version === 'adult' || version === 'en'
  const v = version === 'en' ? 'en' : 'adult'
  const L = version === 'en' ? EN : KO

  const [loading, setLoading] = useState(true)
  const [letter, setLetter] = useState<Letter | null>(null)
  const [text, setText] = useState('')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [err, setErr] = useState('')
  const [shown, setShown] = useState(false)       // open: 편지 펼침
  const [confirming, setConfirming] = useState(false)
  const [deleted, setDeleted] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [leaving, setLeaving] = useState(false)   // '나중에 쓸게요' 확인 중

  useEffect(() => {
    if (!enabled) return
    let cancelled = false
    ;(async () => {
      try {
        const res = await fetch(`/api/future-letter?version=${v}`, { cache: 'no-store' })
        if (!res.ok) throw new Error(String(res.status))
        const json = await res.json()
        if (cancelled) return
        setLetter(json.letter ?? null)
        if (mode === 'write' && json.letter?.body) setText(json.letter.body)
      } catch {
        if (!cancelled) setErr(L.error)
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => { cancelled = true }
  }, [enabled, v, mode])

  if (!enabled) return null
  if (hidden) {
    return (
      <div className={`${card} text-center space-y-2`} data-testid="letter-later-done">
        <p className="text-sm font-medium text-stone-700">{L.laterTitle}</p>
        <p className="text-xs text-stone-500 leading-relaxed">{L.laterBody}</p>
        <button onClick={() => { setHidden(false); setLeaving(false) }} data-testid="letter-write-now" className="text-xs text-pink-600 underline underline-offset-2">{L.writeNow}</button>
      </div>
    )
  }
  if (loading) return <div className={`${card} text-xs text-stone-400 text-center`}>{L.loading}</div>

  const fmt = (iso: string) => new Date(iso).toLocaleDateString(L.locale, { year: 'numeric', month: 'long', day: 'numeric' })

  async function save() {
    const body = text.trim()
    if (!body || saving) return
    setSaving(true); setErr('')
    try {
      const res = await fetch('/api/future-letter', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ version: v, body }),
      })
      if (res.status === 401) { setErr(L.loginError); return }
      if (!res.ok) throw new Error(String(res.status))
      setLetter({ body, created_at: new Date().toISOString(), opened_at: null })
      setSaved(true)
    } catch { setErr(L.error) } finally { setSaving(false) }
  }

  async function openLetter() {
    setShown(true)
    if (letter && !letter.opened_at) {
      try {
        await fetch('/api/future-letter', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ version: v }) })
        setLetter({ ...letter, opened_at: new Date().toISOString() })
      } catch {}
    }
  }

  async function removeLetter() {
    setErr('')
    try {
      const res = await fetch(`/api/future-letter?version=${v}`, { method: 'DELETE' })
      if (!res.ok) throw new Error(String(res.status))
      setLetter(null); setShown(false); setConfirming(false); setDeleted(true)
    } catch { setErr(L.error) }
  }

  // ───────── 6회기: 편지 쓰기 ─────────
  if (mode === 'write') {
    if (saved) {
      return (
        <div className={`${card} text-center space-y-3`} data-testid="letter-saved">
          <p className="text-2xl">💌</p>
          <p className="text-sm font-medium text-stone-700">{L.saved[0]}</p>
          <p className="text-xs text-stone-400">{L.saved[1]}</p>
          <button onClick={() => setSaved(false)} className="text-xs text-pink-600 underline underline-offset-2" data-testid="letter-edit">{L.edit}</button>
        </div>
      )
    }
    return (
      <div className={`${card} space-y-4`} data-testid="letter-write">
        <div className="text-center space-y-1.5">
          <p className="text-base font-medium text-stone-700">{L.writeTitle}</p>
          <p className="text-xs text-stone-500 leading-relaxed">{L.writeIntro.map((t, i) => <span key={i}>{t}<br /></span>)}</p>
        </div>
        <div className="rounded-xl bg-stone-50 p-3.5 space-y-2.5">
          <p className="text-[11px] text-stone-400">{L.guideTitle}</p>
          {L.guides.map(([t, d], i) => (
            <div key={i}>
              <p className="text-xs font-medium text-stone-600">{i + 1}. {t}</p>
              <p className="text-xs text-stone-500 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
        <div className="space-y-1.5">
          <p className="text-[11px] text-stone-400">{L.startersTitle}</p>
          <div className="flex flex-wrap gap-1.5">
            {L.starters.map(s => (
              <button key={s} type="button" onClick={() => setText(t => (t && !t.endsWith('\n') ? t + '\n' : t) + s)}
                className="px-2.5 py-1.5 rounded-full text-[11px] border border-pink-200 text-pink-600 bg-white">{s.trim()}</button>
            ))}
          </div>
        </div>
        <div>
          <textarea value={text} onChange={e => setText(e.target.value.slice(0, MAX))} rows={9} data-testid="letter-text"
            placeholder={L.placeholder}
            className="w-full rounded-xl border border-stone-200 p-3 text-sm text-stone-700 leading-relaxed focus:outline-none focus:border-pink-300" />
          <p className="text-[11px] text-stone-300 text-right">{L.count(text.length)}</p>
        </div>
        <ul className="text-[11px] text-stone-400 leading-relaxed space-y-0.5 list-disc pl-4">
          {L.tips.map(t => <li key={t}>{t}</li>)}
        </ul>
        <p className="text-[11px] text-stone-400 leading-relaxed">{L.storage}</p>
        {err && <p className="text-xs text-red-500" data-testid="letter-error">{err}</p>}
        <button onClick={save} disabled={!text.trim() || saving} data-testid="letter-save"
          className="w-full py-3.5 rounded-xl text-sm font-medium text-white disabled:opacity-40" style={{ background: pink }}>
          {saving ? L.saving : L.save}
        </button>
        {!leaving ? (
          <button
            onClick={() => {
              const dirty = text.trim() !== '' && text.trim() !== (letter?.body ?? '').trim()
              if (dirty) setLeaving(true)
              else { setHidden(true); onDone?.() }
            }}
            className="w-full py-3 rounded-xl text-sm font-medium border border-pink-200 text-pink-600" data-testid="letter-later">{L.later}</button>
        ) : (
          <div className="rounded-xl bg-stone-50 p-3 space-y-2" data-testid="letter-leave-confirm">
            <p className="text-xs text-stone-600 text-center">{L.leaveWarn}</p>
            <div className="flex gap-2">
              <button onClick={() => setLeaving(false)} data-testid="letter-keep-writing"
                className="flex-1 py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: pink }}>{L.keepWriting}</button>
              <button onClick={() => { setLeaving(false); setHidden(true); onDone?.() }} data-testid="letter-leave-yes"
                className="flex-1 py-2.5 rounded-xl text-sm font-medium border border-stone-200 text-stone-500">{L.leaveYes}</button>
            </div>
          </div>
        )}
      </div>
    )
  }

  // ───────── 12회기: 편지 열어보기 ─────────
  if (deleted) return <div className={`${card} text-center text-sm text-stone-500`} data-testid="letter-deleted">{L.deleted}</div>
  if (!letter) {
    return (
      <div className={`${card} text-center space-y-1.5`} data-testid="letter-none">
        <p className="text-sm font-medium text-stone-700">{L.noLetterTitle}</p>
        <p className="text-xs text-stone-400 leading-relaxed">{L.noLetterSub}</p>
      </div>
    )
  }

  if (!shown) {
    return (
      <div className={`${card} text-center space-y-3`} data-testid="letter-arrived">
        <p className="text-3xl">💌</p>
        <p className="text-sm font-medium text-stone-700">{L.arrivedTitle}</p>
        <p className="text-xs text-stone-400">{L.arrivedSub}</p>
        <button onClick={openLetter} data-testid="letter-open" className="w-full py-3.5 rounded-xl text-sm font-medium text-white" style={{ background: pink }}>
          {letter.opened_at ? L.reopen : L.open}
        </button>
      </div>
    )
  }

  return (
    <div className={`${card} space-y-4`} data-testid="letter-view">
      <div className="text-center space-y-1">
        <p className="text-base font-medium text-stone-700">{L.letterTitle}</p>
        <p className="text-[11px] text-stone-400">{L.writtenOn(fmt(letter.created_at))}</p>
      </div>
      <div className="rounded-xl bg-amber-50/60 border border-amber-100 p-4">
        <p className="text-sm text-stone-700 leading-loose whitespace-pre-wrap break-words" data-testid="letter-body"
          style={{ fontFamily: "'Noto Serif KR', 'EB Garamond', serif" }}>{letter.body}</p>
      </div>
      {err && <p className="text-xs text-red-500">{err}</p>}
      {!confirming ? (
        <>
          <p className="text-[11px] text-stone-400 text-center leading-relaxed">{L.closedNote}</p>
          <button onClick={() => { setShown(false); onDone?.() }} data-testid="letter-keep"
            className="w-full py-3.5 rounded-xl text-sm font-medium text-white" style={{ background: pink }}>{L.closeKeep}</button>
          <button onClick={() => setConfirming(true)} data-testid="letter-delete"
            className="w-full py-3 rounded-xl text-sm font-medium border border-pink-200 text-pink-600">{L.deleteBtn}</button>
        </>
      ) : (
        <div className="space-y-2" data-testid="letter-confirm">
          <p className="text-xs text-stone-500 text-center">{L.confirmDelete}</p>
          <div className="flex gap-2">
            <button onClick={() => setConfirming(false)} className="flex-1 py-3 rounded-xl text-sm font-medium border border-stone-200 text-stone-500">{L.cancel}</button>
            <button onClick={removeLetter} data-testid="letter-delete-yes" className="flex-1 py-3 rounded-xl text-sm font-medium text-white" style={{ background: pink }}>{L.yesDelete}</button>
          </div>
        </div>
      )}
    </div>
  )
}
