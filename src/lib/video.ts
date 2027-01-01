import { GUIDE_VIDEOS, VIDEO_DIR } from '../data/guideVideos'
import type { Exercise, Gender } from '../types'

const ID = /^[\w-]{11}$/

/** Lấy mã video từ mọi dạng link YouTube phổ biến. */
export function youtubeId(url: string): string | null {
  if (ID.test(url)) return url
  try {
    const u = new URL(url)
    const host = u.hostname.replace(/^(www|m)\./, '')
    const parts = u.pathname.split('/').filter(Boolean)
    let id: string | null | undefined = null
    if (host === 'youtu.be') id = parts[0]
    else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      id = ['shorts', 'embed', 'live'].includes(parts[0] ?? '') ? parts[1] : u.searchParams.get('v')
    }
    return id && ID.test(id) ? id : null
  } catch {
    return null
  }
}

export type VideoSource =
  | { kind: 'file'; src: string; poster?: string; watch: string | null }
  | { kind: 'youtube'; embed: string; watch: string; thumbnail: string }

const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

/** Bản video 3D hợp với người xem: đúng giới tính trước, không có thì dùng bản còn lại. */
export function guideVideo(id: string, gender: Gender): string | null {
  const other: Gender = gender === 'male' ? 'female' : 'male'
  const pick = [gender, other].find((g) => GUIDE_VIDEOS[g].has(id))
  return pick ? `videos/${VIDEO_DIR[pick]}/${id}` : null
}

/** Thứ tự ưu tiên: video riêng của phòng gym, video 3D theo giới tính, rồi mới tới YouTube. */
export function videoSource(ex: Pick<Exercise, 'id' | 'videoFile' | 'videoUrl'>, gender: Gender): VideoSource | null {
  const id = youtubeId(ex.videoUrl)
  const watch = id && `https://www.youtube.com/watch?v=${id}`
  if (ex.videoFile) return { kind: 'file', src: asset(ex.videoFile), watch }
  const guide = guideVideo(ex.id, gender)
  if (guide) return { kind: 'file', src: asset(`${guide}.mp4`), poster: asset(`${guide}.jpg`), watch }
  if (!id) return null
  return {
    kind: 'youtube',
    embed: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`,
    watch: `https://www.youtube.com/watch?v=${id}`,
    thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
  }
}
