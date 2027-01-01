const whole = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 0 })
const decimal = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 1 })

export const fmt = (n: number) => whole.format(n)
export const fmt1 = (n: number) => decimal.format(n)

/** Nhận cả "72,5" lẫn "72.5". */
export function parseNumber(text: string): number | null {
  const t = text.trim().replace(',', '.')
  if (!/^\d+(\.\d*)?$/.test(t)) return null
  return Number(t)
}

export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.ceil(totalSeconds))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

export const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
