import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'

interface Timer {
  /** Tổng thời gian nghỉ của lượt này (giây); 0 là không chạy. */
  total: number
  left: number
  finished: boolean
  start: (seconds: number) => void
  extend: (seconds: number) => void
  stop: () => void
}

const TimerContext = createContext<Timer | null>(null)

function beep(ctx: AudioContext) {
  for (const at of [0, 0.22, 0.44]) {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.frequency.value = 880
    gain.gain.setValueAtTime(0.25, ctx.currentTime + at)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + at + 0.16)
    osc.connect(gain).connect(ctx.destination)
    osc.start(ctx.currentTime + at)
    osc.stop(ctx.currentTime + at + 0.18)
  }
}

export function TimerProvider({ children }: { children: ReactNode }) {
  const [endsAt, setEndsAt] = useState<number | null>(null)
  const [total, setTotal] = useState(0)
  const [left, setLeft] = useState(0)
  const audio = useRef<AudioContext | null>(null)

  const start = useCallback((seconds: number) => {
    // Trình duyệt chỉ cho phát âm thanh nếu được mở khóa trong lúc người dùng chạm.
    try {
      audio.current ??= new AudioContext()
      void audio.current.resume()
    } catch { /* Không có âm thanh thì vẫn rung và hiện thông báo. */ }
    setTotal(seconds)
    setLeft(seconds)
    setEndsAt(Date.now() + seconds * 1000)
  }, [])

  const stop = useCallback(() => { setEndsAt(null); setTotal(0); setLeft(0) }, [])

  const extend = useCallback((seconds: number) => {
    setTotal((t) => t + seconds)
    setLeft((l) => l + seconds)
    setEndsAt((e) => Math.max(e ?? 0, Date.now()) + seconds * 1000)
  }, [])

  // Tính theo mốc kết thúc nên vẫn đúng khi khóa màn hình hoặc chuyển tab.
  useEffect(() => {
    if (endsAt === null) return
    const tick = () => {
      const remaining = Math.max(0, (endsAt - Date.now()) / 1000)
      setLeft(remaining)
      if (remaining === 0) {
        setEndsAt(null)
        navigator.vibrate?.([200, 100, 200])
        if (audio.current) beep(audio.current)
      }
    }
    const id = setInterval(tick, 200)
    document.addEventListener('visibilitychange', tick)
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', tick) }
  }, [endsAt])

  const finished = total > 0 && left === 0
  useEffect(() => {
    if (!finished) return
    const id = setTimeout(stop, 8000)
    return () => clearTimeout(id)
  }, [finished, stop])

  const value = useMemo(() => ({ total, left, finished, start, extend, stop }), [total, left, finished, start, extend, stop])
  return <TimerContext.Provider value={value}>{children}</TimerContext.Provider>
}

export function useTimer() {
  const t = useContext(TimerContext)
  if (!t) throw new Error('useTimer phải nằm trong TimerProvider')
  return t
}
