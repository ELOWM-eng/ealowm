'use client'

// 108배 — 한 배에 한 문장씩 보여주고(읽어주기 선택), 다음 배로 넘어가요.
// 마음 수행 페이지의 '108배' 탭에서 쓰는 패널이에요. (isEn 이면 영어 화면·영어 문장·영어 목소리)

import { useCallback, useEffect, useRef, useState } from 'react'
import { SESSION_NAMES, SESSION_THEMES } from '@/lib/practice-config'
import { BOWS_PER_SESSION, BOW_SESSIONS, TOTAL_BOWS, bowAt } from '@/lib/bow-sentences'

const POS_KEY = 'ealowm_bow_pos'        // 다음에 할 배(0~107)
const SPEAK_KEY = 'ealowm_bow_speak'    // 읽어주기 켬('1')
const AUTO_KEY = 'ealowm_bow_auto'      // 자동 넘김 켬('1')
const AUTO_SEC_KEY = 'ealowm_bow_sec'   // 자동 넘김 간격(초)
const AUTO_SECS = [10, 15, 20, 30]
const VOICE_KEY = 'ealowm_bow_voice'    // 고른 목소리(voiceURI)
const RATE_KEY = 'ealowm_bow_rate'      // 읽는 속도
const MINE_KEY = 'ealowm_bow_mine'      // 녹음한 목소리(mp3) 사용('0' 이면 끔)

// 녹음 파일 경로: /bow-audio/ko_s1_1.mp3 ~ ko_s12_9.mp3 (영어는 en_...). 파일이 없으면 기기 목소리로 읽어요.
function audioSrc(lang: string, sessionId: string, inSession: number) {
  return `/bow-audio/${lang}_${sessionId}_${inSession}.mp3`
}
const RATE_VALUES = [0.75, 0.9, 1.05]

// 화면 글 (한국어 / 영어)
const KO = {
  title: '108배',
  intro1: '한 배를 올릴 때마다 한 문장이 나와요.',
  intro2: '1회기부터 12회기까지, 회기마다 아홉 배씩 모두 108배예요.',
  resume: (n: number) => `이어서 하기 · ${n}배부터`,
  sessionLine: (n: number, name: string) => `${n}회기 ${name}`,
  startFresh: '처음부터 108배하기',
  startFirst: '108배 시작',
  oneSession: '한 회기(9배)만 하기',
  sessionChip: (n: number) => `${n}회기`,
  note1: '몸이 불편하면 절 대신 합장하거나 앉아서 문장만 따라 읽어도 괜찮아요.',
  note2: '화면을 켜 둔 채로 해주세요.',
  doneAll: '108배를 마쳤어요',
  doneOne: (n: number, name: string) => `${n}회기 ${name} 9배를 마쳤어요`,
  doneNote: '한 배 한 배 올린 마음이 오늘의 수행이 되었어요.',
  back: '처음 화면으로',
  theme: (n: number, name: string, theme?: string) => `${n}회기 ${name}${theme ? ` · ${theme}` : ''}`,
  nth: (n: number) => `${n}번째 배`,
  prev: '‹ 이전',
  next: '한 배 마쳤어요 ›',
  finish: '마치기',
  speak: '문장 읽어주기',
  voice: '목소리',
  defaultVoice: '기기 기본 목소리',
  mine: '녹음된 목소리로 듣기',
  mineNote: '녹음 파일이 없는 문장은 기기 목소리로 읽어요.',
  noVoices: '이 기기에서는 고를 수 있는 한국어 목소리를 찾지 못했어요. 기기 기본 목소리로 읽어요.',
  speed: '속도',
  rates: ['느리게', '보통', '조금 빠르게'],
  listen: '▶ 들어보기',
  preview: '한 배 한 배, 마음을 모아 올립니다.',
  auto: '자동으로 넘기기',
  every: '간격',
  secs: (s: number) => `${s}초`,
  stop: '그만두기',
  stopSaved: '(여기까지 저장돼요)',
}
const EN: typeof KO = {
  title: '108 Bows',
  intro1: 'One sentence appears with each bow.',
  intro2: 'Twelve sessions, nine bows each: 108 in all.',
  resume: (n: number) => `Continue · from bow ${n}`,
  sessionLine: (n: number, name: string) => `Session ${n} · ${name}`,
  startFresh: 'Start over: 108 bows',
  startFirst: 'Begin 108 bows',
  oneSession: 'One session only (9 bows)',
  sessionChip: (n: number) => `Session ${n}`,
  note1: 'If bowing is hard on your body, you can press your palms together, or sit and read along.',
  note2: 'Please keep your screen on.',
  doneAll: 'You completed 108 bows',
  doneOne: (n: number, name: string) => `Session ${n} · ${name}: 9 bows complete`,
  doneNote: "Each bow you offered is today's practice.",
  back: 'Back to start',
  theme: (n: number, name: string, theme?: string) => `Session ${n} · ${name}${theme ? ` · ${theme}` : ''}`,
  nth: (n: number) => `Bow ${n}`,
  prev: '‹ Back',
  next: 'Bow done ›',
  finish: 'Finish',
  speak: 'Read sentences aloud',
  voice: 'Voice',
  defaultVoice: 'Device default voice',
  mine: 'Use the recorded voice',
  mineNote: 'Sentences without a recording are read in the device voice.',
  noVoices: 'No English voices were found on this device. The default voice will be used.',
  speed: 'Speed',
  rates: ['Slow', 'Normal', 'Faster'],
  listen: '▶ Listen',
  preview: 'One bow at a time, I gather my mind.',
  auto: 'Move on automatically',
  every: 'Every',
  secs: (s: number) => `${s} sec`,
  stop: 'Stop',
  stopSaved: '(saved up to here)',
}

type Phase = 'idle' | 'running' | 'done'

export default function Bow108Panel({ onActive, isEn = false }: { onActive?: (active: boolean) => void; isEn?: boolean }) {
  const L = isEn ? EN : KO
  const lang = isEn ? 'en' : 'ko'
  // 진행 상황·목소리는 언어마다 따로 저장해요 (목소리 목록이 언어마다 달라서)
  const posKey = isEn ? POS_KEY + '_en' : POS_KEY
  const voiceKey = isEn ? VOICE_KEY + '_en' : VOICE_KEY
  const [phase, setPhase] = useState<Phase>('idle')
  const [pos, setPos] = useState(0)          // 지금 보여주는 배(0부터)
  const [start, setStart] = useState(0)      // 이번에 시작한 배
  const [end, setEnd] = useState(TOTAL_BOWS) // 이번에 마칠 배(이 값은 포함하지 않음)
  const [saved, setSaved] = useState(0)      // 저장된 '다음에 할 배'
  const [speak, setSpeak] = useState(false)
  const [auto, setAuto] = useState(false)
  const [autoSec, setAutoSec] = useState(15)
  const [canSpeak, setCanSpeak] = useState(false)
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]) // 이 기기에 있는 한국어 목소리
  const [voiceId, setVoiceId] = useState('')   // '' = 기기 기본 목소리
  const [rate, setRate] = useState(0.9)
  const [picking, setPicking] = useState(false)
  const [mine, setMine] = useState(true)      // 녹음된 목소리 우선
  const audioRef = useRef<HTMLAudioElement | null>(null)
  // 한국어는 항상 녹음된 목소리(없는 문장만 기기 목소리). 영어는 녹음이 준비될 때까지 선택 가능
  const useRecorded = !isEn || mine
  const wakeRef = useRef<{ release: () => Promise<void> } | null>(null)

  // 저장된 진행 상황·설정 불러오기 (브라우저 저장소가 막혀 있어도 동작하도록 try/catch)
  useEffect(() => {
    try {
      const p = Number(localStorage.getItem(posKey))
      if (Number.isInteger(p) && p > 0 && p < TOTAL_BOWS) setSaved(p)
      setSpeak(localStorage.getItem(SPEAK_KEY) === '1')
      setAuto(localStorage.getItem(AUTO_KEY) === '1')
      const sec = Number(localStorage.getItem(AUTO_SEC_KEY))
      if (AUTO_SECS.includes(sec)) setAutoSec(sec)
      setVoiceId(localStorage.getItem(voiceKey) ?? '')
      setMine(localStorage.getItem(MINE_KEY) !== '0')
      const rt = Number(localStorage.getItem(RATE_KEY))
      if (RATE_VALUES.includes(rt)) setRate(rt)
    } catch {}
    setCanSpeak(typeof window !== 'undefined' && 'speechSynthesis' in window)
  }, [])

  // 이 기기에 설치된 한국어 목소리 목록 (브라우저가 늦게 알려 주는 경우가 있어서 voiceschanged 도 들어요)
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    const synth = window.speechSynthesis
    const load = () => {
      try { setVoices(synth.getVoices().filter(v => v.lang.toLowerCase().startsWith(lang))) } catch {}
    }
    load()
    synth.addEventListener?.('voiceschanged', load)
    return () => synth.removeEventListener?.('voiceschanged', load)
  }, [])

  const remember = (key: string, v: string) => { try { localStorage.setItem(key, v) } catch {} }
  const running = phase === 'running'

  function begin(from: number, to: number) {
    setStart(from); setEnd(to); setPos(from); setPhase('running'); setPicking(false)
  }

  const finish = useCallback((all: boolean) => {
    setPhase('done')
    if (all) { remember(posKey, '0'); setSaved(0) }
    stopAudio()
    try { window.speechSynthesis?.cancel() } catch {}
  }, [])

  function stopNow() {
    setPhase('idle')
    stopAudio()
    try { window.speechSynthesis?.cancel() } catch {}
  }

  const next = useCallback(() => {
    if (pos + 1 >= end) {
      // 108배를 모두 마쳤거나, 한 회기(9배)를 마쳤어요
      finish(end === TOTAL_BOWS)
    } else {
      setPos(pos + 1)
      if (end === TOTAL_BOWS) { remember(posKey, String(pos + 1)); setSaved(pos + 1) }
    }
  }, [pos, end, finish])

  function prev() {
    if (pos > start) setPos(pos - 1)
  }

  // 홈 화면에 알려서(탭 위 장면 문구) 수행 중일 때만 안내를 바꿔요
  useEffect(() => {
    onActive?.(running)
    return () => onActive?.(false)
  }, [running, onActive])

  // 고른 목소리·속도로 읽을 말 만들기 (고른 목소리가 이 기기에 없으면 기기 기본 목소리로 읽어요)
  function makeUtterance(text: string) {
    const u = new SpeechSynthesisUtterance(text)
    u.lang = isEn ? 'en-US' : 'ko-KR'
    u.rate = rate
    const v = voices.find(x => x.voiceURI === voiceId)
    if (v) { u.voice = v; u.lang = v.lang }
    return u
  }

  function stopAudio() {
    const a = audioRef.current
    if (a) { a.onerror = null; a.onended = null; try { a.pause() } catch {} }
    audioRef.current = null
  }

  // 녹음 파일이 있으면 그 목소리로, 없거나 재생이 안 되면 기기 목소리로 읽어요
  function readOut(text: string, src: string | null) {
    const tts = () => { try { const synth = window.speechSynthesis; synth.cancel(); synth.speak(makeUtterance(text)) } catch {} }
    stopAudio()
    if (!useRecorded || !src) { tts(); return }
    const a = new Audio(src)
    a.playbackRate = rate / 0.9
    audioRef.current = a
    a.onerror = () => { if (audioRef.current === a) { audioRef.current = null; tts() } }
    a.play().catch(() => { if (audioRef.current === a) { audioRef.current = null; tts() } })
  }

  function previewVoice() {
    const first = bowAt(0, isEn)
    readOut(L.preview, first ? audioSrc(lang, first.sessionId, first.inSession) : null)
  }

  // 읽어주기: 문장이 바뀔 때마다 한 번 읽어요
  useEffect(() => {
    if (!running || !speak || !canSpeak) return
    const b = bowAt(pos, isEn)
    if (!b) return
    readOut(b.text, audioSrc(lang, b.sessionId, b.inSession))
    return () => { stopAudio(); try { window.speechSynthesis.cancel() } catch {} }
  }, [running, speak, canSpeak, pos])

  // 자동 넘김: 정한 간격이 지나면 다음 배로
  useEffect(() => {
    if (!running || !auto) return
    const id = window.setTimeout(next, autoSec * 1000)
    return () => window.clearTimeout(id)
  }, [running, auto, autoSec, pos, next])

  // 수행 중에는 화면이 꺼지지 않게 해요 (지원하는 기기에서만)
  useEffect(() => {
    if (!running) return
    let cancelled = false
    async function lock() {
      try {
        const nav = navigator as Navigator & { wakeLock?: { request: (t: 'screen') => Promise<{ release: () => Promise<void> }> } }
        if (!nav.wakeLock) return
        const w = await nav.wakeLock.request('screen')
        if (cancelled) { void w.release(); return }
        wakeRef.current = w
      } catch {}
    }
    void lock()
    const onVisible = () => { if (document.visibilityState === 'visible') void lock() }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      cancelled = true
      document.removeEventListener('visibilitychange', onVisible)
      try { void wakeRef.current?.release() } catch {}
      wakeRef.current = null
    }
  }, [running])

  useEffect(() => () => { stopAudio(); try { window.speechSynthesis?.cancel() } catch {} }, [])

  // ---------- 화면 ----------
  const card = 'bg-white rounded-2xl border border-stone-100 p-5'
  const b = bowAt(pos, isEn)
  const sName = b ? SESSION_NAMES[b.sessionId]?.[lang] : ''
  const sTheme = b ? SESSION_THEMES[b.sessionId]?.[lang] : ''

  if (phase === 'idle') {
    const resumeBow = bowAt(saved, isEn)
    return (
      <div className={`${card} space-y-5`} data-testid="bow-idle">
        <div className="text-center space-y-1.5">
          <p className="text-sm font-medium text-stone-700">{L.title}</p>
          <p className="text-xs text-stone-400 leading-relaxed">
            {L.intro1}<br />
            {L.intro2}
          </p>
        </div>

        {saved > 0 && resumeBow && (
          <button onClick={() => begin(saved, TOTAL_BOWS)} data-testid="bow-resume"
            className="w-full py-3.5 rounded-xl text-sm font-medium text-white transition-all active:scale-[0.99]"
            style={{ background: 'linear-gradient(135deg, #e673a8, #d94f88)' }}>
            {L.resume(saved + 1)}
            <span className="block text-[11px] font-normal text-white/80 mt-0.5">{L.sessionLine(resumeBow.session, SESSION_NAMES[resumeBow.sessionId]?.[lang])}</span>
          </button>
        )}
        <button onClick={() => begin(0, TOTAL_BOWS)} data-testid="bow-start"
          className={`w-full py-3.5 rounded-xl text-sm font-medium transition-all ${
            saved > 0 ? 'border border-pink-200 text-pink-600 hover:bg-pink-50' : 'text-white'
          }`}
          style={saved > 0 ? undefined : { background: 'linear-gradient(135deg, #e673a8, #d94f88)' }}>
          {saved > 0 ? L.startFresh : L.startFirst}
        </button>

        <div>
          <button onClick={() => setPicking(p => !p)} aria-expanded={picking}
            className="w-full py-3.5 rounded-xl text-sm font-medium border border-pink-200 text-pink-600 hover:bg-pink-50 transition-all">
            {L.oneSession} {picking ? '▴' : '▾'}
          </button>
          {picking && (
            <div className="grid grid-cols-3 gap-2 mt-2">
              {BOW_SESSIONS.map((id, i) => (
                <button key={id} onClick={() => begin(i * BOWS_PER_SESSION, (i + 1) * BOWS_PER_SESSION)}
                  className="rounded-xl border border-stone-100 hover:border-pink-200 py-2 text-xs text-stone-600 transition-all">
                  <span className="block text-[11px] text-stone-400">{L.sessionChip(i + 1)}</span>
                  {SESSION_NAMES[id]?.[lang]}
                </button>
              ))}
            </div>
          )}
        </div>

        <p className="text-[11px] text-stone-400 text-center leading-relaxed">
          {L.note1}<br />
          {L.note2}
        </p>
      </div>
    )
  }

  if (phase === 'done') {
    const all = end === TOTAL_BOWS
    return (
      <div className={`${card} text-center space-y-4 py-8`} data-testid="bow-done">
        <p className="text-3xl">🪷</p>
        <p className="text-base font-medium text-stone-700">
          {all ? L.doneAll : L.doneOne(bowAt(start, isEn)?.session ?? 1, SESSION_NAMES[bowAt(start, isEn)?.sessionId ?? 's1']?.[lang])}
        </p>
        <p className="text-xs text-stone-400 leading-relaxed">
          {L.doneNote}
        </p>
        <button onClick={() => setPhase('idle')}
          className="px-6 py-2.5 rounded-xl text-sm text-pink-600 border border-pink-200 hover:bg-pink-50 transition-all">
          {L.back}
        </button>
      </div>
    )
  }

  // 수행 중
  const total = end - start
  const done = pos - start
  const isLast = pos + 1 >= end
  return (
    <div className={`${card} space-y-4`} data-testid="bow-running">
      <div className="flex items-baseline justify-between">
        <p className="text-xs text-stone-400">
          {L.theme(b?.session ?? 1, sName ?? '', sTheme)}
        </p>
        <p className="text-xs text-stone-400">{b?.inSession} / {BOWS_PER_SESSION}</p>
      </div>

      <div className="text-center">
        <p className="text-2xl font-semibold text-stone-700 tabular-nums" data-testid="bow-count">
          {pos + 1}<span className="text-stone-300 font-normal"> / {TOTAL_BOWS}</span>
        </p>
        <p className="text-[11px] text-stone-400 mt-0.5">{L.nth(pos + 1)}</p>
      </div>

      <div className="h-1.5 rounded-full bg-stone-100 overflow-hidden" aria-hidden>
        <div className="h-full rounded-full bg-pink-400 transition-all duration-500" style={{ width: `${((done + 1) / total) * 100}%` }} />
      </div>

      {/* 문장 — 한 배에 한 문장 */}
      <div className="min-h-[9rem] flex items-center justify-center px-2" aria-live="polite">
        <p key={pos} className="text-lg leading-relaxed text-stone-700 text-center break-keep animate-fade-up" data-testid="bow-sentence"
          style={{ fontFamily: "'Noto Serif KR', serif" }}>
          {b?.text}
        </p>
      </div>

      <div className="flex gap-2">
        <button onClick={prev} disabled={pos <= start}
          className="w-24 py-3.5 rounded-xl text-sm border border-stone-200 text-stone-500 disabled:opacity-40 transition-all">
          {L.prev}
        </button>
        <button onClick={next} data-testid="bow-next"
          className="flex-1 py-3.5 rounded-xl text-sm font-medium text-white transition-all active:scale-[0.99]"
          style={{ background: 'linear-gradient(135deg, #e673a8, #d94f88)' }}>
          {isLast ? L.finish : L.next}
        </button>
      </div>

      {/* 옵션 */}
      <div className="space-y-2.5 pt-1">
        {canSpeak && (
          <label className="flex items-center justify-between text-xs text-stone-500">
            <span>{L.speak}</span>
            <input type="checkbox" checked={speak} className="accent-pink-500 w-4 h-4"
              onChange={e => { setSpeak(e.target.checked); remember(SPEAK_KEY, e.target.checked ? '1' : '0'); if (!e.target.checked) { stopAudio(); try { window.speechSynthesis.cancel() } catch {} } }} />
          </label>
        )}
        {canSpeak && speak && (
          <div className="rounded-xl bg-stone-50 p-3 space-y-2.5" data-testid="bow-voice">
            {isEn && <>
            <label className="flex items-center justify-between text-xs text-stone-500">
              <span>{L.mine}</span>
              <input type="checkbox" checked={mine} className="accent-pink-500 w-4 h-4" data-testid="bow-mine"
                onChange={e => { setMine(e.target.checked); remember(MINE_KEY, e.target.checked ? '1' : '0') }} />
            </label>
            {mine && <p className="text-[11px] text-stone-400 leading-relaxed">{L.mineNote}</p>}
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-stone-400 w-12 flex-shrink-0">{L.voice}</span>
              <select value={voices.some(v => v.voiceURI === voiceId) ? voiceId : ''} data-testid="bow-voice-select"
                onChange={e => { setVoiceId(e.target.value); remember(voiceKey, e.target.value) }}
                className="flex-1 min-w-0 text-xs text-stone-600 bg-white border border-stone-200 rounded-lg px-2 py-1.5">
                <option value="">{L.defaultVoice}</option>
                {voices.map(v => <option key={v.voiceURI} value={v.voiceURI}>{v.name}</option>)}
              </select>
            </div>
            {voices.length === 0 && (
              <p className="text-[11px] text-stone-400 leading-relaxed">
                {L.noVoices}
              </p>
            )}
            </>}
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] text-stone-400 w-12 flex-shrink-0">{L.speed}</span>
              {RATE_VALUES.map((v, i) => (
                <button key={v} onClick={() => { setRate(v); remember(RATE_KEY, String(v)) }}
                  className={`flex-1 py-1.5 rounded-lg text-xs border transition-all ${
                    rate === v ? 'bg-pink-50 border-pink-300 text-pink-600 font-medium' : 'border-stone-200 text-stone-400 bg-white'
                  }`}>
                  {L.rates[i]}
                </button>
              ))}
            </div>
            <button onClick={previewVoice} data-testid="bow-voice-preview"
              className="w-full py-1.5 rounded-lg text-xs border border-stone-200 text-stone-500 bg-white">
              {L.listen}
            </button>
          </div>
        )}
        <label className="flex items-center justify-between text-xs text-stone-500">
          <span>{L.auto}</span>
          <input type="checkbox" checked={auto} className="accent-pink-500 w-4 h-4" data-testid="bow-auto"
            onChange={e => { setAuto(e.target.checked); remember(AUTO_KEY, e.target.checked ? '1' : '0') }} />
        </label>
        {auto && (
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-stone-400 mr-1">{L.every}</span>
            {AUTO_SECS.map(s => (
              <button key={s} onClick={() => { setAutoSec(s); remember(AUTO_SEC_KEY, String(s)) }}
                className={`flex-1 py-1.5 rounded-lg text-xs border transition-all ${
                  autoSec === s ? 'bg-pink-50 border-pink-300 text-pink-600 font-medium' : 'border-stone-200 text-stone-400'
                }`}>
                {L.secs(s)}
              </button>
            ))}
          </div>
        )}
      </div>

      <button onClick={stopNow} data-testid="bow-stop"
        className="w-full py-3.5 rounded-xl text-sm font-medium border border-pink-200 text-pink-600 hover:bg-pink-50 transition-all">
        {L.stop} {end === TOTAL_BOWS && pos > 0 ? L.stopSaved : ''}
      </button>
    </div>
  )
}
