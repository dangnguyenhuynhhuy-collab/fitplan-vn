import { Dumbbell, ExternalLink, Play } from 'lucide-react'
import { useState } from 'react'
import { videoSource } from '../lib/video'
import { useApp } from '../store/AppProvider'
import type { Exercise } from '../types'
import { cx } from './ui'

/** Bản xem thử chạy trong khung không cho nhúng trang khác, nên chỉ hiện link mở YouTube. */
const CAN_EMBED = import.meta.env.MODE !== 'single'

export function Thumbnail({ exercise, className }: { exercise: Exercise; className?: string }) {
  const { state } = useApp()
  const [failed, setFailed] = useState(false)
  const source = videoSource(exercise, state.profile.gender)
  const image = source?.kind === 'file' ? source.poster : CAN_EMBED ? source?.thumbnail : undefined
  return (
    <div className={cx('relative overflow-hidden bg-well', className)}>
      {image && !failed ? (
        <img src={image} alt="" loading="lazy" onError={() => setFailed(true)} className="size-full object-cover" />
      ) : source?.kind === 'file' && !source.poster ? (
        <video src={`${source.src}#t=0.5`} muted playsInline preload="metadata" className="size-full object-cover" />
      ) : (
        <div className="flex size-full items-center justify-center text-steel"><Dumbbell size={30} strokeWidth={1.75} /></div>
      )}
      <span className="absolute right-1.5 bottom-1.5 flex size-7 items-center justify-center rounded-full bg-neon text-on-neon"><Play size={14} fill="currentColor" /></span>
    </div>
  )
}

export function VideoPlayer({ exercise }: { exercise: Exercise }) {
  const { state } = useApp()
  const source = videoSource(exercise, state.profile.gender)
  if (!source) {
    return <p className="rounded-lg bg-well p-4 text-mute">Bài này chưa có video. Thêm link vào videoUrl trong src/data/exercises.ts.</p>
  }
  if (source.kind === 'file') {
    return (
      <div>
        <video
          key={source.src} src={source.src} aria-label={`Video hướng dẫn ${exercise.nameVi}`}
          controls autoPlay muted loop playsInline className="aspect-video max-h-[60dvh] w-full rounded-lg bg-well"
        />
        {source.watch && <YoutubeLink href={source.watch}>Xem người thật tập trên YouTube</YoutubeLink>}
      </div>
    )
  }
  return (
    <div>
      {CAN_EMBED && (
        <div className="aspect-video overflow-hidden rounded-lg bg-black">
          <iframe
            src={source.embed} title={`Video hướng dẫn ${exercise.nameVi}`} className="size-full border-0"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin" allowFullScreen
          />
        </div>
      )}
      {!CAN_EMBED && <p className="rounded-lg bg-well p-4">Bản xem thử này không phát được video ngay tại chỗ. Ứng dụng thật sẽ phát trong khung này.</p>}
      <YoutubeLink href={source.watch}>Mở trên YouTube</YoutubeLink>
    </div>
  )
}

function YoutubeLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="mt-1 inline-flex min-h-11 items-center gap-2 font-semibold text-accent underline underline-offset-4">
      <ExternalLink size={16} /> {children}
    </a>
  )
}
