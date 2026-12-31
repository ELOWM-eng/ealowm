'use client'

// 2027 새해 인사 팝업 — 2027-01-01부터 7일 동안(1/1~1/7) 한 번만 보여줘요.
// 한국어(성인·청소년)는 한국 시간, 영어는 뉴욕(Eastern) 시간 기준이에요.
// 한 번 열리면 이 기기·브라우저에서는 다시 뜨지 않아요.

import { useEffect, useState } from 'react'

const SEEN_KEY = 'ealowm_newyear_2027_seen'

// 시작(포함) ~ 끝(포함하지 않음): 7일 = 1/1 00:00 ~ 1/8 00:00
const WINDOW = {
  ko: { from: '2027-01-01T00:00:00+09:00', to: '2027-01-08T00:00:00+09:00' },
  en: { from: '2027-01-01T00:00:00-05:00', to: '2027-01-08T00:00:00-05:00' },
}

export default function NewYearPopup({ isEn = false }: { isEn?: boolean }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const w = isEn ? WINDOW.en : WINDOW.ko
    const now = Date.now()
    if (now < Date.parse(w.from) || now >= Date.parse(w.to)) return
    try { if (localStorage.getItem(SEEN_KEY) === '1') return } catch {}
    try { localStorage.setItem(SEEN_KEY, '1') } catch {}   // 한 번 열리면 '봤음'으로 저장
    setOpen(true)
  }, [isEn])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4"
      role="dialog" aria-modal="true" aria-label={isEn ? 'Happy New Year' : '새해 인사'}
      data-testid="newyear-popup"
      onClick={() => setOpen(false)}
    >
      <div className="relative flex flex-col items-center gap-3" onClick={e => e.stopPropagation()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={isEn ? '/popup/newyear-2027-en.webp' : '/popup/newyear-2027-ko.webp'}
          alt={isEn ? 'Happy New Year 2027 from the EALOWM Program' : '2027 새해 인사 — 이로움 프로그램'}
          className="block rounded-2xl shadow-2xl"
          style={{ maxHeight: '78vh', maxWidth: '92vw', width: 'auto', height: 'auto' }}
        />
        <button
          onClick={() => setOpen(false)} data-testid="newyear-close"
          className="px-8 py-2.5 rounded-full text-sm font-medium bg-white/95 text-stone-700 shadow-md active:scale-[0.98]"
        >
          {isEn ? 'Close' : '닫기'}
        </button>
      </div>
    </div>
  )
}
