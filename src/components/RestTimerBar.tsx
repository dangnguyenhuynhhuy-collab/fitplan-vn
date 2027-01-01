import { X } from 'lucide-react'
import { formatClock } from '../lib/format'
import { useTimer } from '../store/TimerProvider'
import { IconButton } from './ui'

/** Thanh đếm ngược nổi, hiện ở mọi màn hình khi đang nghỉ. */
export function RestTimerBar() {
  const { total, left, finished, extend, stop } = useTimer()
  if (total === 0) return null
  return (
    <div className="fixed inset-x-3 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-30 overflow-hidden rounded-xl bg-neon text-on-neon shadow-lg lg:right-6 lg:bottom-6 lg:left-auto lg:w-96">
      <div className="flex items-center gap-3 py-1.5 pr-1 pl-4">
        <span className="wide num text-3xl font-extrabold" role="timer">{formatClock(left)}</span>
        <span className="flex-1 leading-tight font-semibold" aria-live="assertive">{finished ? 'Hết giờ nghỉ, vào hiệp tiếp' : 'Đang nghỉ'}</span>
        <button type="button" onClick={() => extend(15)} className="min-h-11 rounded-lg px-3 font-bold hover:bg-on-neon/10">+15 giây</button>
        <IconButton label="Dừng đồng hồ nghỉ" onClick={stop} className="text-on-neon hover:bg-on-neon/10 hover:text-on-neon"><X size={20} /></IconButton>
      </div>
      <div className="h-1.5 bg-on-neon/20"><div className="h-full bg-on-neon" style={{ width: `${Math.min(100, (left / total) * 100)}%` }} /></div>
    </div>
  )
}
