import type { AppState } from '../types'

/**
 * Hợp đồng lưu trữ. Giao diện chỉ gọi qua đây và mọi hàm đều bất đồng bộ,
 * nên chuyển sang Supabase chỉ cần viết một lớp mới rồi đổi dòng export trong `index.ts`.
 */
export interface DataRepository {
  load(): Promise<Partial<AppState>>
  save<K extends keyof AppState>(key: K, value: AppState[K]): Promise<void>
  clear(): Promise<void>
}
