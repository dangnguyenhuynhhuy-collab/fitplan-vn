import { createClient, isAuthRetryableFetchError, type SupabaseClient } from '@supabase/supabase-js'
import { applyRows, toEntries, type Row } from '../lib/entries'
import type { AppState } from '../types'
import { SUPABASE_KEY, SUPABASE_URL } from './cloudConfig'
import { clearMeta, editMeta, readMeta } from './cloudMeta'

export const supabase: SupabaseClient = createClient(SUPABASE_URL, SUPABASE_KEY)

/** Phiên còn dùng được của đúng chủ dữ liệu trên máy này. Lỗi mạng thì ném ra, hết hạn thì trả về false. */
export async function hasSession(userId: string): Promise<boolean> {
  const { data, error } = await supabase.auth.getSession()
  if (isAuthRetryableFetchError(error)) throw error
  return data.session?.user.id === userId
}

const TABLE = 'app_entries'
const PAGE = 1000
/** Đọc lùi lại một chút để không sót dòng được ghi cùng lúc với lần đọc trước. */
const OVERLAP_MS = 10_000

type CloudRow = Row & { updated_at: string; synced_at: string }

async function pull(userId: string, since: string | null): Promise<CloudRow[]> {
  const rows: CloudRow[] = []
  for (let from = 0; ; from += PAGE) {
    let query = supabase.from(TABLE).select('path, value, updated_at, synced_at').eq('user_id', userId)
    if (since) query = query.gte('synced_at', new Date(Date.parse(since) - OVERLAP_MS).toISOString())
    const { data, error } = await query.order('synced_at').order('path').range(from, from + PAGE - 1)
    if (error) throw error
    rows.push(...(data as CloudRow[]))
    if (data.length < PAGE) return rows
  }
}

const lastSync = (rows: CloudRow[], fallback: string | null) => rows.at(-1)?.synced_at ?? fallback

export interface Store {
  get(): AppState
  /** Ghi trạng thái lấy từ máy chủ, không đánh dấu là người dùng vừa sửa. */
  set(next: AppState): void
}

/** Đọc thay đổi từ máy chủ rồi gửi các mục máy này đã sửa. */
export async function syncOnce(userId: string, store: Store): Promise<void> {
  const rows = await pull(userId, readMeta().cursor)
  const { dirty, owner } = readMeta()
  if (owner !== userId) return // vừa đăng xuất trong lúc chờ
  // Mục đang chờ gửi chỉ nhường khi bản trên máy chủ mới hơn.
  const wins = rows.filter((r) => !dirty[r.path] || Date.parse(r.updated_at) > Date.parse(dirty[r.path]!))
  store.set(applyRows(store.get(), wins))
  editMeta((m) => {
    for (const r of wins) if (m.dirty[r.path] === dirty[r.path]) delete m.dirty[r.path]
    m.cursor = lastSync(rows, m.cursor)
  })

  const pending = Object.entries(readMeta().dirty)
  for (let i = 0; i < pending.length; i += 200) {
    const part = pending.slice(i, i + 200)
    const entries = toEntries(store.get())
    const { error } = await supabase.from(TABLE).upsert(
      part.map(([path, updated_at]) => ({ user_id: userId, path, value: entries.get(path) ?? null, updated_at })),
      { onConflict: 'user_id,path' },
    )
    if (error) throw error
    // Người dùng sửa tiếp trong lúc gửi thì mốc giờ đã khác, giữ lại cho lần sau.
    if (readMeta().owner !== userId) return
    editMeta((m) => { for (const [path, at] of part) if (m.dirty[path] === at) delete m.dirty[path] })
  }
}

export type AdoptChoice = 'merge' | 'cloud'

/**
 * Gắn máy này với tài khoản vừa đăng nhập.
 * `choose` chỉ được hỏi khi cả máy lẫn tài khoản đều đã có dữ liệu thật.
 */
export async function adopt(user: { id: string; email: string }, store: Store, empty: () => AppState, choose: () => Promise<AdoptChoice | null>): Promise<boolean> {
  const rows = await pull(user.id, null)
  const local = store.get()
  const localReal = local.settings.onboarded && !local.settings.demo
  const settings = rows.find((r) => r.path === 'settings')?.value as Partial<AppState['settings']> | null | undefined
  const choice = localReal && settings?.onboarded ? await choose() : localReal ? 'merge' : 'cloud'
  if (!choice) return false

  const blank = empty()
  const base = choice === 'merge' ? store.get() : { ...blank, settings: { ...blank.settings, theme: local.settings.theme } }
  const next = applyRows(base, rows)
  const known = new Set(rows.map((r) => r.path))
  const now = new Date().toISOString()
  const dirty = choice === 'merge' ? Object.fromEntries([...toEntries(next).keys()].filter((p) => !known.has(p)).map((p) => [p, now])) : {}
  store.set(next)
  clearMeta()
  editMeta((m) => Object.assign(m, { owner: user.id, email: user.email, cursor: lastSync(rows, null), dirty }))
  return true
}
