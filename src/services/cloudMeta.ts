/** Sổ ghi việc đồng bộ của máy này. Tách riêng để không phải tải thư viện Supabase khi chưa đăng nhập. */
export interface CloudMeta {
  /** Tài khoản mà dữ liệu trên máy đang thuộc về. */
  owner: string | null
  email: string
  cursor: string | null
  /** Mục đã sửa nhưng chưa gửi, kèm giờ sửa. */
  dirty: Record<string, string>
}

const KEY = 'fitplan-vn:cloud:v1'

export function readMeta(): CloudMeta {
  const blank: CloudMeta = { owner: null, email: '', cursor: null, dirty: {} }
  try {
    return { ...blank, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
  } catch {
    return blank
  }
}

export function editMeta(fn: (meta: CloudMeta) => void) {
  const meta = readMeta()
  fn(meta)
  try {
    localStorage.setItem(KEY, JSON.stringify(meta))
  } catch {
    // Trình duyệt chặn lưu trữ: AppProvider đã báo khi lưu dữ liệu chính.
  }
}

export function clearMeta() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    // Như trên.
  }
}
