import type { AppState } from '../types'

/**
 * Chia trạng thái app thành các mục nhỏ để đồng bộ, mỗi mục một đường dẫn:
 * "profile", "plans/male-bulk", "ticks/2027-01-01", "sessions/<id>", "weights/2027-01-01"...
 * Hai thiết bị sửa hai mục khác nhau thì giữ được cả hai.
 */
export type Entries = Map<string, unknown>

/** `value` rỗng nghĩa là mục đã bị xóa. */
export interface Row { path: string; value: unknown }

const SINGLE = ['profile', 'settings'] as const
const RECORDS = ['plans', 'ticks', 'foodLog', 'water'] as const

export function toEntries(state: AppState): Entries {
  const out: Entries = new Map()
  for (const key of SINGLE) out.set(key, state[key])
  for (const key of RECORDS) {
    for (const [id, value] of Object.entries(state[key])) if (value !== undefined) out.set(`${key}/${id}`, value)
  }
  for (const s of state.sessions) out.set(`sessions/${s.id}`, s)
  for (const w of state.weights) out.set(`weights/${w.date}`, w)
  return out
}

/** So sánh nội dung, bỏ qua thứ tự khóa vì Postgres sắp xếp lại khóa của jsonb. */
function same(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true
  if (typeof a !== 'object' || typeof b !== 'object' || !a || !b || Array.isArray(a) !== Array.isArray(b)) return false
  const x = a as Record<string, unknown>
  const y = b as Record<string, unknown>
  const keys = new Set([...Object.keys(x), ...Object.keys(y)])
  return [...keys].every((k) => same(x[k], y[k]))
}

/** Các đường dẫn được thêm, sửa hoặc xóa giữa hai trạng thái. */
export function changedPaths(before: AppState, after: AppState): string[] {
  const a = toEntries(before)
  const b = toEntries(after)
  return [...new Set([...a.keys(), ...b.keys()])].filter((path) => !same(a.get(path), b.get(path)))
}

/** Ghi các dòng từ máy chủ lên trạng thái. Trả về đúng đối tượng cũ nếu không có gì đổi. */
export function applyRows(state: AppState, rows: Row[]): AppState {
  const entries = toEntries(state)
  const fresh = rows.filter((r) => !same(entries.get(r.path), r.value ?? undefined))
  if (fresh.length === 0) return state
  const next: AppState = structuredClone(state)
  for (const { path, value } of fresh) {
    const cut = path.indexOf('/')
    const key = cut < 0 ? path : path.slice(0, cut)
    const id = path.slice(cut + 1)
    const gone = value === null || value === undefined
    if (key === 'profile' || key === 'settings') {
      if (!gone) Object.assign(next[key], value)
    } else if (key === 'sessions') {
      next.sessions = next.sessions.filter((s) => s.id !== id)
      if (!gone) next.sessions.push(value as AppState['sessions'][number])
    } else if (key === 'weights') {
      next.weights = next.weights.filter((w) => w.date !== id)
      if (!gone) next.weights.push(value as AppState['weights'][number])
    } else if ((RECORDS as readonly string[]).includes(key)) {
      const record = next[key as (typeof RECORDS)[number]] as Record<string, unknown>
      if (gone) delete record[id]
      else record[id] = value
    }
  }
  next.sessions.sort((a, b) => a.date.localeCompare(b.date))
  next.weights.sort((a, b) => a.date.localeCompare(b.date))
  return next
}
