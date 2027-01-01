import { FOOD_BY_ID } from '../data/foods'
import type { MenuTemplate } from '../data/menus'
import type { Food, FoodRole, Macros, Meal } from '../types'

export interface MenuItem extends Macros {
  key: string
  food: Food
  meal: Meal
  grams: number
  amount: string
}

const round1 = (n: number) => Math.round(n * 10) / 10

export function foodMacros(food: Food, grams: number): Macros {
  const k = grams / 100
  const protein = food.protein * k
  const carb = food.carb * k
  const fat = food.fat * k
  return { kcal: Math.round(4 * protein + 4 * carb + 9 * fat), protein: round1(protein), carb: round1(carb), fat: round1(fat) }
}

export function sumMacros(list: Macros[]): Macros {
  return list.reduce<Macros>(
    (a, b) => ({ kcal: a.kcal + b.kcal, protein: a.protein + b.protein, carb: a.carb + b.carb, fat: a.fat + b.fat }),
    { kcal: 0, protein: 0, carb: 0, fat: 0 },
  )
}

export function amountLabel(food: Food, grams: number): string {
  if (!food.unit) return `${Math.round(grams)} g`
  const n = Math.round((grams / food.unit.grams) * 10) / 10
  return `${String(n).replace('.', ',')} ${food.unit.name}`
}

function roundPortion(food: Food, grams: number): number {
  if (food.unit) return Math.max(0.5, Math.round((grams / food.unit.grams) * 2) / 2) * food.unit.grams
  const step = food.role === 'fat' ? 1 : food.role === 'protein' ? 5 : 10
  return Math.max(step, Math.round(grams / step) * step)
}

const LIMITS: Record<Exclude<FoodRole, 'fixed'>, [number, number]> = {
  protein: [0.3, 3],
  carb: [0.15, 3.5],
  fat: [0.1, 4],
}

/**
 * Điều chỉnh khẩu phần cho khớp mục tiêu: nhóm đạm, tinh bột và béo mỗi nhóm có một hệ số,
 * lần lượt giải từng hệ số để tổng đạm/carb/béo tiến về mục tiêu. Rau, trái cây, món nước giữ nguyên.
 */
export function buildMenu(menu: MenuTemplate, target: Macros): MenuItem[] {
  const rows = menu.items.map(([meal, foodId, grams]) => {
    const food = FOOD_BY_ID[foodId]
    if (!food) throw new Error(`Không có món ${foodId}`)
    return { meal, food, grams }
  })
  const scale: Record<FoodRole, number> = { protein: 1, carb: 1, fat: 1, fixed: 1 }
  const roles = ['protein', 'carb', 'fat'] as const
  for (let round = 0; round < 40; round++) {
    for (const role of roles) {
      let own = 0
      let others = 0
      for (const r of rows) {
        const grams = (r.food[role] * r.grams) / 100
        if (r.food.role === role) own += grams
        else others += grams * scale[r.food.role]
      }
      if (own === 0) continue
      const [lo, hi] = LIMITS[role]
      scale[role] = Math.min(hi, Math.max(lo, (target[role] - others) / own))
    }
  }

  const portions = rows.map((r) => (r.food.role === 'fixed' ? r.grams : roundPortion(r.food, r.grams * scale[r.food.role])))

  // Làm tròn theo quả/bát gây lệch nhỏ: bù phần calo còn thiếu hoặc dư vào món tinh bột tính theo gam.
  const total = rows.reduce((s, r, i) => s + foodMacros(r.food, portions[i]!).kcal, 0)
  const flexible = rows.findIndex((r) => r.food.role === 'carb' && !r.food.unit)
  if (flexible >= 0) {
    const perGram = foodMacros(rows[flexible]!.food, 1000).kcal / 1000
    const adjusted = portions[flexible]! + (target.kcal - total) / perGram
    portions[flexible] = Math.max(30, Math.round(adjusted / 10) * 10)
  }

  return rows.map((r, i) => {
    const grams = portions[i]!
    return {
      key: `${menu.id}:${r.meal}:${r.food.id}`,
      food: r.food,
      meal: r.meal,
      grams,
      amount: amountLabel(r.food, grams),
      ...foodMacros(r.food, grams),
    }
  })
}
