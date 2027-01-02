import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { EXERCISE_BY_ID, EXERCISES } from '../src/data/exercises'
import { MENUS } from '../src/data/menus'
import { defaultPlan, PLAN_META } from '../src/data/plans'
import { demoState } from '../src/data/demo'
import { GUIDE_VIDEOS, VIDEO_DIR } from '../src/data/guideVideos'
import { VIDEO_SCENES } from '../src/data/videoPrompts'
import { addDays, weekKeys, weekdayIndex } from '../src/lib/date'
import { bmr, nutritionTarget, tdee } from '../src/lib/health'
import { buildMenu, sumMacros } from '../src/lib/menu'
import { guideVideo, youtubeId } from '../src/lib/video'
import { branchOf, isTimed, minReps, streak } from '../src/lib/workout'
import { parseNumber } from '../src/lib/format'
import type { Activity, BranchKey, Gender, Goal, Profile, Session } from '../src/types'

const base: Profile = { name: '', gender: 'male', goal: 'bulk', heightCm: 175, weightKg: 70, age: 25, activity: 'moderate' }

describe('công thức', () => {
  it('Mifflin-St Jeor cho nam và nữ', () => {
    expect(bmr(base)).toBeCloseTo(1673.75)
    expect(bmr({ ...base, gender: 'female' })).toBeCloseTo(1507.75)
    expect(tdee(base)).toBeCloseTo(2594.3, 1)
  })
  it('thặng dư, thâm hụt và các chốt an toàn', () => {
    expect(nutritionTarget(base).delta).toBeGreaterThanOrEqual(250)
    expect(nutritionTarget(base).delta).toBeLessThanOrEqual(350)
    const slim = nutritionTarget({ ...base, goal: 'slim' })
    expect(slim.delta).toBeGreaterThanOrEqual(-400)
    expect(slim.delta).toBeLessThanOrEqual(-300)
    expect(Math.abs(nutritionTarget({ ...base, goal: 'slim', weightKg: 50 }).delta)).toBeLessThan(10)
    expect(Math.abs(nutritionTarget({ ...base, goal: 'slim', age: 16 }).delta)).toBeLessThan(10)
    expect(nutritionTarget({ ...base, gender: 'female', goal: 'slim', heightCm: 148, weightKg: 42, age: 60, activity: 'sedentary' }).kcal).toBe(1200)
  })
})

describe('thực đơn', () => {
  it('khớp calo và đạm với nhiều thể trạng', () => {
    const bad: string[] = []
    for (const goal of ['bulk', 'slim'] as Goal[])
      for (const gender of ['male', 'female'] as Gender[])
        for (const weightKg of [42, 50, 60, 75, 95, 120])
          for (const activity of ['sedentary', 'moderate', 'heavy'] as Activity[]) {
            const p = { ...base, goal, gender, weightKg, activity, heightCm: gender === 'male' ? 170 : 157 }
            const t = nutritionTarget(p)
            for (const m of MENUS[goal]) {
              const s = sumMacros(buildMenu(m, t))
              // Người rất nhẹ cân nhận dư chút đạm từ cơm và rau nên chặn trên tính theo gam.
              if (Math.abs(s.kcal / t.kcal - 1) > 0.05 || s.protein < t.protein * 0.9 || s.protein > t.protein + 30)
                bad.push(`${m.id} ${gender} ${weightKg}kg ${activity}: ${s.kcal}/${t.kcal} kcal, đạm ${Math.round(s.protein)}/${t.protein}`)
            }
          }
    expect(bad).toEqual([])
  })
})

describe('dữ liệu', () => {
  it('bài tập hợp lệ, mỗi bài có video và câu lệnh tạo video', () => {
    expect(EXERCISES.length).toBeGreaterThanOrEqual(28)
    expect(new Set(EXERCISES.map((e) => e.id)).size).toBe(EXERCISES.length)
    expect(new Set(EXERCISES.map((e) => e.videoUrl)).size).toBe(EXERCISES.length)
    for (const e of EXERCISES) {
      expect(youtubeId(e.videoUrl), e.id).toBeTruthy()
      expect(VIDEO_SCENES[e.id], e.id).toBeTruthy()
      if (e.videoFile) expect(existsSync(`public/${e.videoFile}`), e.videoFile).toBe(true)
    }
  })
  it('bài nào trong giáo án nam hoặc nữ cũng có video đúng giới tính', () => {
    for (const branch of Object.keys(PLAN_META) as BranchKey[]) {
      const gender = branch.startsWith('male') ? 'male' : 'female'
      for (const { exerciseId: id } of defaultPlan(branch).flatMap((d) => d.items)) {
        expect(guideVideo(id, gender), `${branch} ${id}`).toBe(`videos/${VIDEO_DIR[gender]}/${id}`)
      }
    }
    for (const g of ['male', 'female'] as const)
      for (const id of GUIDE_VIDEOS[g])
        for (const ext of ['mp4', 'jpg']) expect(existsSync(`public/${guideVideo(id, g)}.${ext}`), `${g} ${id}.${ext}`).toBe(true)
  })
  it('giáo án nào cũng đủ 7 ngày, đúng giới tính, đúng khoảng nghỉ và số lần lặp', () => {
    const reps: Record<BranchKey, [number, number]> = { 'male-bulk': [6, 12], 'male-bulk-single': [6, 12], 'male-slim': [12, 15], 'female-bulk': [8, 12], 'female-slim': [12, 20] }
    for (const branch of Object.keys(PLAN_META) as BranchKey[]) {
      const plan = defaultPlan(branch)
      expect(plan).toHaveLength(7)
      const [lo, hi] = PLAN_META[branch].rest
      for (const item of plan.flatMap((d) => d.items)) {
        const ex = EXERCISE_BY_ID[item.exerciseId]!
        expect(ex, item.exerciseId).toBeTruthy()
        expect(['both', branch.split('-')[0]], `${branch} ${ex.id}`).toContain(ex.gender)
        expect(['both', branch.split('-')[1]], `${branch} ${ex.id}`).toContain(ex.goal)
        expect(item.restSec).toBeGreaterThanOrEqual(lo)
        expect(item.restSec).toBeLessThanOrEqual(hi)
        if (!isTimed(item.reps)) {
          expect(minReps(item.reps)).toBeGreaterThanOrEqual(reps[branch][0])
          expect(Number(/\d+$/.exec(item.reps)?.[0])).toBeLessThanOrEqual(reps[branch][1])
        }
      }
    }
  })
})

describe('khối lượng tập mỗi tuần', () => {
  it('không nhóm cơ nào quá 20 hiệp, ngực lưng vai chân đều có ít nhất 6 hiệp, trong 2 buổi nếu không chọn kiểu mỗi buổi một nhóm cơ', () => {
    for (const branch of Object.keys(PLAN_META) as BranchKey[]) {
      // Chỉ đếm cơ chính của từng bài.
      const perDay = (muscle: string) => defaultPlan(branch)
        .map((d) => d.items.filter((i) => EXERCISE_BY_ID[i.exerciseId]!.muscle === muscle).reduce((n, i) => n + i.sets, 0))
        .filter((n) => n > 0)
      const weekly = (muscle: string) => perDay(muscle).reduce((a, b) => a + b, 0)
      for (const muscle of ['Ngực', 'Lưng', 'Vai', 'Chân', 'Mông', 'Tay', 'Bụng']) expect(weekly(muscle), `${branch} ${muscle}`).toBeLessThanOrEqual(20)
      for (const muscle of ['Ngực', 'Lưng', 'Vai', 'Chân']) {
        expect(weekly(muscle), `${branch} ${muscle}`).toBeGreaterThanOrEqual(6)
        expect(perDay(muscle).length, `${branch} ${muscle}`).toBeGreaterThanOrEqual(branch === 'male-bulk-single' ? 1 : 2)
      }
    }
  })
})

describe('tiện ích', () => {
  it('đọc mọi dạng link YouTube', () => {
    for (const u of ['https://www.youtube.com/watch?v=QQYaRhMLDuo&t=3', 'https://youtu.be/QQYaRhMLDuo?si=x', 'https://m.youtube.com/shorts/QQYaRhMLDuo', 'https://www.youtube.com/embed/QQYaRhMLDuo'])
      expect(youtubeId(u)).toBe('QQYaRhMLDuo')
    expect(youtubeId('https://example.com/watch?v=QQYaRhMLDuo')).toBeNull()
  })
  it('tuần bắt đầu từ Thứ 2', () => {
    expect(weekKeys('2027-01-01')[0]).toBe('2026-12-28')
    expect(weekdayIndex('2027-01-03')).toBe(6)
  })
  it('đọc số kiểu Việt', () => {
    expect(parseNumber('72,5')).toBe(72.5)
    expect(parseNumber('abc')).toBeNull()
  })
  it('chuỗi ngày tập bỏ qua ngày nghỉ, đứt khi bỏ buổi', () => {
    const plan = defaultPlan('male-bulk')
    const s = (date: string): Session => ({ id: date, date, planDate: date, branch: 'male-bulk', title: '', setsDone: 1, volumeKg: 0, lifts: [] })
    // 2026-12-28 là Thứ 2, Thứ 5 nghỉ, hôm nay Thứ 6 chưa tập
    const week = ['2026-12-28', '2026-12-29', '2026-12-30'].map(s)
    expect(streak(week, 'male-bulk', () => plan, '2027-01-01')).toBe(3)
    expect(streak([...week, s('2027-01-01')], 'male-bulk', () => plan, '2027-01-01')).toBe(4)
    expect(streak(week.filter((x) => x.date !== '2026-12-30'), 'male-bulk', () => plan, '2027-01-01')).toBe(0)
    expect(streak([], 'male-bulk', () => plan, '2027-01-01')).toBe(0)
  })
  const branches = ['male-bulk', 'male-bulk-single', 'male-slim', 'female-bulk', 'female-slim'] as const
  const choice = (b: BranchKey) => { const [gender, goal, split] = b.split('-') as [Gender, Goal, 'single'?]; return { gender, goal, ...(split ? { split } : {}) } }
  it('cách chia buổi chỉ đổi giáo án của nam cơ to', () => {
    expect(branchOf({ gender: 'male', goal: 'bulk', split: 'single' })).toBe('male-bulk-single')
    expect(branchOf({ gender: 'male', goal: 'bulk' })).toBe('male-bulk')
    expect(branchOf({ gender: 'male', goal: 'slim', split: 'single' })).toBe('male-slim')
    expect(branchOf({ gender: 'female', goal: 'bulk', split: 'single' })).toBe('female-bulk')
  })
  it('đổi giới tính, mục tiêu hoặc cách chia buổi không làm mất chuỗi ngày tập', () => {
    for (let i = 0; i < 7; i++) for (const from of branches) {
      const today = addDays('2027-01-01', i)
      const { sessions } = demoState(today, 'dark', choice(from))
      const before = streak(sessions, from, defaultPlan, today)
      for (const to of branches) expect(streak(sessions, to, defaultPlan, today)).toBe(before)
    }
  })
  it('dữ liệu mẫu đúng giới tính và mục tiêu đã chọn, có chuỗi ngày và cân nặng', () => {
    for (let i = 0; i < 7; i++) for (const b of branches) {
      const today = addDays('2027-01-01', i)
      const d = demoState(today, 'dark', choice(b))
      expect(d.profile).toMatchObject(choice(b))
      expect(d.sessions.every((s) => s.branch === b)).toBe(true)
      expect(streak(d.sessions, b, defaultPlan, today)).toBeGreaterThanOrEqual(5)
      expect(d.weights.at(-1)).toEqual({ date: today, kg: d.profile.weightKg })
    }
  })
})
