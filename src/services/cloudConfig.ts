/**
 * Địa chỉ và khóa công khai của dự án Supabase. Khóa "publishable" được phép nằm trong mã của app:
 * nó chỉ mở được những gì luật truy cập (RLS) trong supabase/migrations cho phép.
 * Tuyệt đối không đặt khóa "secret" hay "service_role" ở đây.
 */
export const SUPABASE_URL: string = import.meta.env.VITE_SUPABASE_URL ?? 'https://pvopxzrujfbwvshkhscz.supabase.co'
export const SUPABASE_KEY: string = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? 'sb_publishable_0uY9RTlyTWwfK4L-RWuzFQ_urQy7Bq9'

/** Bản xem thử một file chạy trong khung bị chặn mạng nên không có tài khoản. */
export const CLOUD_ENABLED = import.meta.env.MODE !== 'single'
