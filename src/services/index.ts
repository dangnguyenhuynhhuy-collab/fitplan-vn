import { LocalStorageRepository } from './localStorageRepository'
import type { DataRepository } from './repository'

/** Đổi sang Supabase: thay bằng `new SupabaseRepository(...)`. Xem docs/SUPABASE.md. */
export const repository: DataRepository = new LocalStorageRepository()
