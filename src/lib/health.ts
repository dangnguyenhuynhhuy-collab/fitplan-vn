import type { Activity, Gender, Goal, Macros, Profile } from '../types'

export const ACTIVITY: Record<Activity, { label: string; hint: string; factor: number }> = {
  sedentary: { label: 'Ít vận động', hint: 'Ngồi nhiều, hầu như không tập', factor: 1.2 },
  light: { label: 'Tập nhẹ', hint: '1–3 ngày mỗi tuần', factor: 1.375 },
  moderate: { label: 'Tập vừa', hint: '3–5 ngày mỗi tuần', factor: 1.55 },
  heavy: { label: 'Tập nặng', hint: '6–7 ngày mỗi tuần', factor: 1.725 },
}

export const GENDER_LABEL: Record<Gender, string> = { male: 'Nam', female: 'Nữ' }
export const GOAL_LABEL: Record<Goal, string> = { bulk: 'Phát triển cơ to', slim: 'Slimfit' }

export function bmi(p: Pick<Profile, 'heightCm' | 'weightKg'>): number {
  return p.weightKg / (p.heightCm / 100) ** 2
}

/** Ngưỡng BMI cho người châu Á (WHO khu vực Tây Thái Bình Dương). */
export function bmiLabel(value: number): string {
  if (value < 18.5) return 'Thiếu cân'
  if (value < 23) return 'Bình thường'
  if (value < 25) return 'Thừa cân'
  if (value < 30) return 'Béo phì độ 1'
  return 'Béo phì độ 2'
}

/** Mifflin-St Jeor: 10×kg + 6,25×cm − 5×tuổi, +5 cho nam, −161 cho nữ. */
export function bmr(p: Pick<Profile, 'heightCm' | 'weightKg' | 'age' | 'gender'>): number {
  return 10 * p.weightKg + 6.25 * p.heightCm - 5 * p.age + (p.gender === 'male' ? 5 : -161)
}

export function tdee(p: Profile): number {
  return bmr(p) * ACTIVITY[p.activity].factor
}

export interface NutritionTarget extends Macros {
  /** Chênh lệch thực tế so với TDEE. */
  delta: number
  proteinPerKg: number
  /** Lý do app không áp dụng mức thâm hụt thông thường. */
  note?: string
}

const SURPLUS = 300
const DEFICIT = 350
const MIN_KCAL: Record<Gender, number> = { male: 1500, female: 1200 }

export function nutritionTarget(p: Profile): NutritionTarget {
  const maintain = tdee(p)
  let kcal = p.goal === 'bulk' ? maintain + SURPLUS : maintain - DEFICIT
  let note: string | undefined

  if (p.goal === 'slim' && p.age < 18) {
    kcal = maintain
    note = 'Bạn dưới 18 tuổi nên app giữ calo bằng TDEE, không cắt giảm.'
  } else if (p.goal === 'slim' && bmi(p) < 18.5) {
    kcal = maintain
    note = 'BMI của bạn đang dưới 18,5 nên app giữ calo bằng TDEE, không cắt giảm.'
  } else if (kcal < MIN_KCAL[p.gender]) {
    kcal = MIN_KCAL[p.gender]
    note = `App không đặt mục tiêu dưới ${MIN_KCAL[p.gender]} kcal mỗi ngày.`
  }
  kcal = Math.round(kcal / 10) * 10

  const proteinPerKg = p.goal === 'bulk' ? 2 : 1.8
  // Người nặng cân cần ít đạm hơn so với tổng cân nặng, nên chặn ở 35% calo.
  const protein = Math.round(Math.min(p.weightKg * proteinPerKg, (kcal * 0.35) / 4))
  const fat = Math.round((kcal * 0.25) / 9)
  const carb = Math.round((kcal - protein * 4 - fat * 9) / 4)
  return { kcal, protein, carb, fat, delta: Math.round(kcal - maintain), proteinPerKg: protein / p.weightKg, note }
}

export const waterTargetMl = (weightKg: number) => Math.round((weightKg * 35) / 50) * 50
