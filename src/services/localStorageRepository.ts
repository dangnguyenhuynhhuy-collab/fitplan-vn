import type { AppState } from '../types'
import type { DataRepository } from './repository'

const PREFIX = 'fitplan-vn:v1:'
const KEYS: (keyof AppState)[] = ['profile', 'settings', 'plans', 'sessions', 'ticks', 'foodLog', 'water', 'weights']

export class LocalStorageRepository implements DataRepository {
  async load(): Promise<Partial<AppState>> {
    const state: Record<string, unknown> = {}
    for (const key of KEYS) {
      try {
        const raw = localStorage.getItem(PREFIX + key)
        if (raw) state[key] = JSON.parse(raw)
      } catch {
        // Mục bị hỏng hoặc trình duyệt chặn lưu trữ: bỏ qua mục đó, các mục khác vẫn đọc được.
      }
    }
    return state as Partial<AppState>
  }

  async save<K extends keyof AppState>(key: K, value: AppState[K]): Promise<void> {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  }

  async clear(): Promise<void> {
    for (const key of KEYS) localStorage.removeItem(PREFIX + key)
  }
}
