import { addDays, weekdayIndex } from '../lib/date'
import type { AppState, BodyKey, Profile, Session, WeightEntry } from '../types'
import { branchOf, summarize } from '../lib/workout'
import { defaultPlan } from './plans'

export const DEFAULT_PROFILE: Profile = {
  name: '', gender: 'male', goal: 'bulk', heightCm: 170, weightKg: 65, age: 25, activity: 'moderate',
}

export const emptyState = (): AppState => ({
  profile: DEFAULT_PROFILE,
  settings: { onboarded: false, demo: false, theme: 'dark', menuIndex: 0 },
  plans: {}, sessions: [], ticks: {}, foodLog: {}, water: {}, weights: [],
})

type Choice = Pick<Profile, 'gender' | 'goal' | 'split'>

/** Người mẫu cho từng giáo án; `from` là cân nặng 12 tuần trước. */
const DEMO_BODY: Record<BodyKey, Pick<Profile, 'name' | 'heightCm' | 'weightKg' | 'age'> & { from: number }> = {
  'male-bulk': { name: 'Minh', heightCm: 172, weightKg: 70.4, age: 26, from: 67 },
  'male-slim': { name: 'Minh', heightCm: 172, weightKg: 71.2, age: 26, from: 75.6 },
  'female-bulk': { name: 'Linh', heightCm: 160, weightKg: 52.4, age: 25, from: 50 },
  'female-slim': { name: 'Linh', heightCm: 160, weightKg: 54.2, age: 25, from: 57.8 },
}

/** Dữ liệu mẫu theo đúng giới tính và mục tiêu đang chọn: 12 tuần cân nặng và 6 tuần tập, tính lùi từ hôm nay. */
export function demoState(today: string, theme: AppState['settings']['theme'], { gender, goal, split }: Choice): AppState {
  const branch = branchOf({ gender, goal, split })
  const { from, ...body } = DEMO_BODY[`${gender}-${goal}`]
  const profile: Profile = { ...body, gender, goal, activity: 'moderate', ...(split ? { split } : {}) }

  const wobble = [0, 0.3, -0.2, 0.4, 0.1, -0.3, 0.2]
  const weights: WeightEntry[] = []
  for (let ago = 84; ago >= 0; ago -= 3) {
    const progress = (84 - ago) / 84
    const kg = ago === 0 ? profile.weightKg : from + progress * (profile.weightKg - from) + wobble[(ago / 3) % wobble.length]!
    weights.push({ date: addDays(today, -ago), kg: Math.round(kg * 10) / 10 })
  }

  const plan = defaultPlan(branch)
  const skipped = new Set([12, 23, 31, 38])
  const sessions: Session[] = []
  for (let ago = 42; ago >= 1; ago--) {
    const date = addDays(today, -ago)
    const day = plan[weekdayIndex(date)]!
    if (day.items.length === 0 || skipped.has(ago)) continue
    const weeksAgo = Math.floor(ago / 7)
    const items = day.items.map((i) => ({ ...i, weightKg: i.weightKg > 20 ? Math.max(20, i.weightKg - weeksAgo * 2.5) : i.weightKg }))
    const all = Object.fromEntries(items.map((i) => [i.id, i.sets]))
    sessions.push({ id: `demo-${date}`, date, planDate: date, branch, title: day.title, ...summarize(items, all) })
  }

  return {
    ...emptyState(),
    profile,
    settings: { onboarded: true, demo: true, theme, menuIndex: 0 },
    sessions, weights,
    water: { [today]: 700 },
  }
}
