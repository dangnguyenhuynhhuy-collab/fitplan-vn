import type { BranchKey, PlanItem, Profile, Session, WeekPlan } from '../types'
import { addDays, weekdayIndex, weekStart } from './date'

export const hasSplitChoice = (p: Pick<Profile, 'gender' | 'goal'>) => p.gender === 'male' && p.goal === 'bulk'

export const branchOf = (p: Pick<Profile, 'gender' | 'goal' | 'split'>): BranchKey =>
  hasSplitChoice(p) && p.split === 'single' ? 'male-bulk-single' : `${p.gender}-${p.goal}`

export const isTimed = (reps: string) => /giây|phút/.test(reps)

/** Số lần lặp thấp nhất trong khoảng ("8–12" → 8). Bài tính theo thời gian trả về 0. */
export function minReps(reps: string): number {
  if (isTimed(reps)) return 0
  return Number(/\d+/.exec(reps)?.[0] ?? 0)
}

export function summarize(items: PlanItem[], ticks: Record<string, number>) {
  let setsDone = 0
  let volumeKg = 0
  const lifts: Session['lifts'] = []
  for (const item of items) {
    const done = Math.min(ticks[item.id] ?? 0, item.sets)
    setsDone += done
    volumeKg += done * minReps(item.reps) * item.weightKg
    if (done > 0) lifts.push({ exerciseId: item.exerciseId, weightKg: item.weightKg, sets: done })
  }
  return { setsDone, volumeKg, lifts }
}

/** Thời lượng ước tính: mỗi hiệp khoảng 40 giây cộng thời gian nghỉ; bài theo phút tính đúng số phút. */
export function estimateMinutes(items: PlanItem[]): number {
  const seconds = items.reduce((sum, i) => {
    const n = Number(/\d+/.exec(i.reps)?.[0] ?? 0)
    const work = i.reps.includes('phút') ? n * 60 : i.reps.includes('giây') ? n : 40
    return sum + i.sets * (work + i.restSec)
  }, 0)
  return Math.round(seconds / 60 / 5) * 5
}

/** Mức tạ của lần tập gần nhất trước `beforeDate`. */
export function lastWeight(sessions: Session[], exerciseId: string, beforeDate: string): number | null {
  let best: { date: string; kg: number } | null = null
  for (const s of sessions) {
    if (s.date >= beforeDate) continue
    const lift = s.lifts.find((l) => l.exerciseId === exerciseId)
    if (lift && (!best || s.date > best.date)) best = { date: s.date, kg: lift.weightKg }
  }
  return best?.kg ?? null
}

/**
 * Chuỗi ngày tập liên tiếp: đếm số ngày đã tập, lùi dần từ hôm nay.
 * Ngày nghỉ trong lịch không làm đứt chuỗi; hôm nay chưa tập cũng chưa bị tính là bỏ.
 * Ngày không tập được xét theo giáo án của buổi liền trước hoặc liền sau nó, nên đổi giới tính
 * hay mục tiêu không làm mất chuỗi đã có.
 */
export function streak(sessions: Session[], branch: BranchKey, planOf: (branch: BranchKey) => WeekPlan, today: string): number {
  const done = new Set(sessions.flatMap((s) => [s.date, s.planDate]))
  const trained = new Set(sessions.map((s) => s.date))
  const first = [...done].sort()[0]
  if (!first) return 0
  const byDate = [...sessions].sort((a, b) => b.date.localeCompare(a.date))
  const branchAt = new Map(byDate.map((s) => [s.date, s.branch]))
  const isRest = (day: string, key: BranchKey) => (planOf(key)[weekdayIndex(day)]?.items.length ?? 0) === 0
  let after = branch
  let count = 0
  for (let day = today; day >= first; day = addDays(day, -1)) {
    if (trained.has(day)) {
      count++
      after = branchAt.get(day)!
    } else if (!done.has(day) && day !== today) {
      const before = byDate.find((s) => s.date < day)?.branch ?? after
      if (!isRest(day, after) && !isRest(day, before)) break
    }
  }
  return count
}

export function sessionsPerWeek(sessions: Session[], today: string, weeks: number) {
  const thisWeek = weekStart(today)
  return Array.from({ length: weeks }, (_, i) => {
    const start = addDays(thisWeek, (i - weeks + 1) * 7)
    return { start, count: sessions.filter((s) => weekStart(s.date) === start).length }
  })
}
