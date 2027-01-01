import { LocalStorageRepository } from './localStorageRepository'
import type { DataRepository } from './repository'

/** Máy luôn đọc và ghi ở đây trước, nên app chạy được khi mất mạng. Phần đồng bộ lên Supabase nằm ở cloud.ts. */
export const repository: DataRepository = new LocalStorageRepository()
