export const WEEKDAYS = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ Nhật'] as const
export const WEEKDAYS_SHORT = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'] as const

/** Khóa ngày theo giờ máy người dùng (không dùng toISOString vì lệch múi giờ). */
export function toKey(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${m}-${d}`
}

export function fromKey(key: string): Date {
  const [y = 1970, m = 1, d = 1] = key.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function addDays(key: string, days: number): string {
  const date = fromKey(key)
  date.setDate(date.getDate() + days)
  return toKey(date)
}

/** 0 = Thứ 2 ... 6 = Chủ Nhật */
export function weekdayIndex(key: string): number {
  return (fromKey(key).getDay() + 6) % 7
}

export function weekStart(key: string): string {
  return addDays(key, -weekdayIndex(key))
}

export function weekKeys(key: string): string[] {
  const start = weekStart(key)
  return WEEKDAYS.map((_, i) => addDays(start, i))
}

export function daysBetween(a: string, b: string): number {
  return Math.round((fromKey(b).getTime() - fromKey(a).getTime()) / 86_400_000)
}

export function formatShort(key: string): string {
  const d = fromKey(key)
  return `${d.getDate()}/${d.getMonth() + 1}`
}

export function formatLong(key: string): string {
  const d = fromKey(key)
  return `${WEEKDAYS[weekdayIndex(key)]}, ${d.getDate()} tháng ${d.getMonth() + 1}`
}
