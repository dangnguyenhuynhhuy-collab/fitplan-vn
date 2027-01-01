import type { AppState } from '../types'

/**
 * Hợp đồng lưu trữ trên máy. Giao diện chỉ gọi qua đây và mọi hàm đều bất đồng bộ.
 */
export interface DataRepository {
  load(): Promise<Partial<AppState>>
  save<K extends keyof AppState>(key: K, value: AppState[K]): Promise<void>
  clear(): Promise<void>
}
