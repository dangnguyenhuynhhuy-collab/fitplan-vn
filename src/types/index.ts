export type Gender = 'male' | 'female'
export type Goal = 'bulk' | 'slim'
export type Activity = 'sedentary' | 'light' | 'moderate' | 'heavy'
/** Cách chia buổi: `week2` tập mỗi nhóm cơ 2 buổi một tuần, `single` mỗi buổi một nhóm cơ. */
export type Split = 'week2' | 'single'
export type BodyKey = `${Gender}-${Goal}`
export type BranchKey = BodyKey | 'male-bulk-single'

export interface Profile {
  name: string
  gender: Gender
  goal: Goal
  heightCm: number
  weightKg: number
  age: number
  activity: Activity
  /** Chỉ dùng cho nam cơ to. Không có nghĩa là `week2`. */
  split?: Split
}

export type MuscleGroup = 'Ngực' | 'Lưng' | 'Chân' | 'Mông' | 'Vai' | 'Tay' | 'Bụng' | 'Cardio'
export type Equipment = 'Tạ đơn' | 'Tạ đòn' | 'Máy tập' | 'Bodyweight'
export type Difficulty = 'Cơ bản' | 'Trung bình' | 'Nâng cao'

export interface Exercise {
  id: string
  nameVi: string
  nameEn: string
  gender: Gender | 'both'
  goal: Goal | 'both'
  muscle: MuscleGroup
  secondary: string
  equipment: Equipment
  difficulty: Difficulty
  steps: string[]
  cautions: string[]
  /** Link YouTube dạng watch?v=, youtu.be/, shorts/ hoặc embed/ đều được. */
  videoUrl: string
  /** Video tự quay hoặc tạo bằng AI, đặt trong public/videos. Có file này thì app ưu tiên phát nó thay cho YouTube. */
  videoFile?: string
}

export interface PlanItem {
  id: string
  exerciseId: string
  sets: number
  reps: string
  weightKg: number
  restSec: number
  /** Các bài cùng chữ cái được tập liền nhau (superset). */
  superset?: string
}

export interface PlanDay {
  title: string
  focus: string
  items: PlanItem[]
}

/** 7 phần tử, vị trí 0 là Thứ 2. */
export type WeekPlan = PlanDay[]

export interface Session {
  id: string
  /** Ngày thực tế bấm hoàn thành (YYYY-MM-DD). */
  date: string
  /** Ngày trong lịch mà buổi tập này thuộc về. */
  planDate: string
  branch: BranchKey
  title: string
  setsDone: number
  volumeKg: number
  lifts: { exerciseId: string; weightKg: number; sets: number }[]
}

export type Meal = 'breakfast' | 'lunch' | 'dinner' | 'snack'

export interface Macros {
  kcal: number
  protein: number
  carb: number
  fat: number
}

export type FoodRole = 'protein' | 'carb' | 'fat' | 'fixed'

export interface Food {
  id: string
  name: string
  group: 'Tinh bột' | 'Đạm' | 'Rau củ' | 'Trái cây' | 'Sữa' | 'Béo tốt' | 'Món Việt'
  /** Gam trên 100 g phần ăn được. */
  protein: number
  carb: number
  fat: number
  role: FoodRole
  unit?: { name: string; grams: number }
}

export interface FoodLogEntry extends Macros {
  id: string
  /** Có giá trị khi món được tick từ thực đơn mẫu. */
  menuKey?: string
  meal: Meal
  name: string
  amount: string
}

export interface WeightEntry {
  date: string
  kg: number
}

export interface Settings {
  onboarded: boolean
  demo: boolean
  theme: 'dark' | 'light'
  menuIndex: number
}

export interface AppState {
  profile: Profile
  settings: Settings
  plans: Partial<Record<BranchKey, WeekPlan>>
  sessions: Session[]
  /** ticks[ngày][id bài trong lịch] = số hiệp đã xong. */
  ticks: Record<string, Record<string, number>>
  foodLog: Record<string, FoodLogEntry[]>
  water: Record<string, number>
  weights: WeightEntry[]
}
