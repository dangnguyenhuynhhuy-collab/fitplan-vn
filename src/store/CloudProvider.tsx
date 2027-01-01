import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { emptyState } from '../data/demo'
import { changedPaths } from '../lib/entries'
import type { AdoptChoice } from '../services/cloud'
import { CLOUD_ENABLED } from '../services/cloudConfig'
import { clearMeta, editMeta, readMeta } from '../services/cloudMeta'
import { useApp } from './AppProvider'

export type CloudStatus = 'syncing' | 'synced' | 'offline' | 'error' | 'expired'

/** Thư viện Supabase chỉ được tải khi có người đăng nhập. */
const loadCloud = () => import('../services/cloud')

/** Link trong email xác nhận và đặt lại mật khẩu mở app kèm mã ở phần #. Đọc ngay trước khi app đổi tab. */
const LINK = new URLSearchParams(location.hash.slice(1))
const FROM_LINK = LINK.has('access_token') || LINK.has('error_code')

/** Lỗi đã viết sẵn cho người dùng đọc. */
export class CloudError extends Error {}

const MESSAGES: Record<string, string> = {
  invalid_credentials: 'Email hoặc mật khẩu chưa đúng.',
  email_not_confirmed: 'Email chưa được xác nhận. Mở thư xác nhận trong hộp thư rồi đăng nhập lại.',
  user_already_exists: 'Email này đã có tài khoản. Hãy đăng nhập.',
  email_exists: 'Email này đã có tài khoản. Hãy đăng nhập.',
  weak_password: 'Mật khẩu dễ đoán quá. Hãy dùng mật khẩu dài hơn.',
  same_password: 'Mật khẩu mới phải khác mật khẩu cũ.',
  email_address_invalid: 'Địa chỉ email chưa đúng.',
  validation_failed: 'Địa chỉ email chưa đúng.',
  email_address_not_authorized: 'Máy chủ chưa gửi được thư tới email này. Hãy báo cho người quản lý app.',
  over_email_send_rate_limit: 'Đã gửi quá nhiều thư. Hãy thử lại sau một giờ.',
  over_request_rate_limit: 'Bạn thử quá nhiều lần. Hãy đợi vài phút.',
  signup_disabled: 'App đang tạm ngừng nhận tài khoản mới.',
}

export function messageOf(error: unknown): string {
  if (error instanceof CloudError) return error.message
  const { code, name } = (error ?? {}) as { code?: string; name?: string }
  if (code && MESSAGES[code]) return MESSAGES[code]
  if (!navigator.onLine || name === 'AuthRetryableFetchError' || error instanceof TypeError) return 'Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.'
  return 'Có lỗi từ máy chủ. Hãy thử lại sau ít phút.'
}

function useCloudStore() {
  const { remote, notify } = useApp()
  const [account, setAccount] = useState(() => {
    const { owner, email } = readMeta()
    return CLOUD_ENABLED && owner ? { id: owner, email } : null
  })
  const [status, setStatus] = useState<CloudStatus>('syncing')
  const [syncedAt, setSyncedAt] = useState<Date | null>(null)
  const [recovering, setRecovering] = useState(false)
  const [conflict, setConflict] = useState<{ answer: (choice: AdoptChoice | null) => void } | null>(null)
  const current = useRef<Promise<void> | null>(null)
  const queued = useRef<Promise<void> | null>(null)

  /** Mỗi lúc chỉ chạy một lượt đồng bộ; gọi thêm khi đang chạy thì gộp thành một lượt kế tiếp. */
  const sync = useCallback((): Promise<void> => {
    if (current.current) {
      queued.current ??= current.current.then(() => { queued.current = null; return sync() })
      return queued.current
    }
    const run = async () => {
      const { owner } = readMeta()
      if (!owner) return
      // Biết chắc là mất mạng thì báo ngay, không đợi thư viện thử lại nhiều lần.
      if (!navigator.onLine) { setStatus('offline'); return }
      setStatus('syncing')
      try {
        const { hasSession, syncOnce } = await loadCloud()
        if (!(await hasSession(owner))) { setStatus('expired'); return }
        await syncOnce(owner, remote)
        setSyncedAt(new Date())
        setStatus('synced')
      } catch {
        setStatus(navigator.onLine ? 'error' : 'offline')
      }
    }
    current.current = run().finally(() => { current.current = null })
    return current.current
  }, [remote])

  const attach = useCallback(async (user: { id: string; email?: string }) => {
    const { supabase, adopt } = await loadCloud()
    const { owner, email: ownerEmail } = readMeta()
    const email = user.email ?? ''
    try {
      if (owner && owner !== user.id) throw new CloudError(`Máy này đang giữ dữ liệu của ${ownerEmail}. Hãy đăng xuất tài khoản đó trước.`)
      if (!owner) {
        const choose = () => new Promise<AdoptChoice | null>((resolve) => setConflict({ answer: (c) => { setConflict(null); resolve(c) } }))
        if (!(await adopt({ id: user.id, email }, remote, emptyState, choose))) throw new CloudError('Đã hủy đăng nhập. Dữ liệu trên máy giữ nguyên.')
      }
    } catch (error) {
      await supabase.auth.signOut({ scope: 'local' })
      throw error
    }
    setAccount({ id: user.id, email })
    await sync()
  }, [remote, sync])

  // Ghi sổ các mục vừa sửa rồi gửi sau một nhịp ngắn.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    remote.onEdit.current = (before, after) => {
      if (!readMeta().owner) return
      const paths = changedPaths(before, after)
      if (paths.length === 0) return
      const now = new Date().toISOString()
      editMeta((m) => { for (const path of paths) m.dirty[path] = now })
      clearTimeout(timer)
      timer = setTimeout(() => void sync(), 1500)
    }
    return () => { clearTimeout(timer); remote.onEdit.current = null }
  }, [remote, sync])

  useEffect(() => {
    if (!account) return
    void sync()
    const wake = () => { if (document.visibilityState === 'visible' || Object.keys(readMeta().dirty).length > 0) void sync() }
    addEventListener('online', wake)
    document.addEventListener('visibilitychange', wake)
    return () => { removeEventListener('online', wake); document.removeEventListener('visibilitychange', wake) }
  }, [account, sync])

  const linkDone = useRef(false)
  useEffect(() => {
    if (!CLOUD_ENABLED || !FROM_LINK || linkDone.current) return
    linkDone.current = true
    const open = async () => {
      const { supabase } = await loadCloud()
      const { data } = await supabase.auth.getSession()
      if (LINK.has('error_code') || !data.session) throw new CloudError('Link trong email đã hết hạn hoặc đã dùng rồi. Hãy yêu cầu gửi lại.')
      if (LINK.get('type') === 'recovery') setRecovering(true)
      else { await attach(data.session.user); notify('Đã xác nhận email và đăng nhập') }
    }
    open().catch((error) => notify(messageOf(error)))
  }, [attach, notify])

  const actions = useMemo(() => {
    const redirectTo = location.origin + location.pathname
    return {
      async signIn(email: string, password: string) {
        const { supabase } = await loadCloud()
        const { data, error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        await attach(data.user)
      },
      /** Trả về 'confirm' khi người dùng còn phải mở thư xác nhận. */
      async signUp(email: string, password: string): Promise<'done' | 'confirm'> {
        const { supabase } = await loadCloud()
        const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: redirectTo } })
        if (error) throw error
        // Supabase không báo lỗi khi email đã có tài khoản mà trả về danh sách danh tính rỗng.
        if (data.user?.identities?.length === 0) throw new CloudError(MESSAGES.user_already_exists)
        if (!data.session) return 'confirm'
        await attach(data.session.user)
        return 'done'
      },
      async sendReset(email: string) {
        const { supabase } = await loadCloud()
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo })
        if (error) throw error
      },
      async setNewPassword(password: string) {
        const { supabase } = await loadCloud()
        const { data, error } = await supabase.auth.updateUser({ password })
        if (error) throw error
        setRecovering(false)
        await attach(data.user)
      },
      async cancelRecovery() {
        setRecovering(false)
        if (readMeta().owner) return
        const { supabase } = await loadCloud()
        await supabase.auth.signOut({ scope: 'local' }).catch(() => undefined)
      },
      /** Gửi nốt thay đổi rồi xóa dữ liệu khỏi máy này. Trả về số thay đổi chưa gửi được nếu phải dừng lại. */
      async signOut(force: boolean): Promise<number> {
        await sync()
        const waiting = Object.keys(readMeta().dirty).length
        if (waiting > 0 && !force) return waiting
        clearMeta()
        setAccount(null)
        const blank = emptyState()
        remote.set({ ...blank, settings: { ...blank.settings, theme: remote.get().settings.theme } })
        const { supabase } = await loadCloud()
        await supabase.auth.signOut({ scope: 'local' }).catch(() => undefined)
        return 0
      },
    }
  }, [attach, remote, sync])

  return { enabled: CLOUD_ENABLED, account, status, syncedAt, conflict, recovering, sync, ...actions }
}

const CloudContext = createContext<ReturnType<typeof useCloudStore> | null>(null)

export function CloudProvider({ children }: { children: ReactNode }) {
  return <CloudContext.Provider value={useCloudStore()}>{children}</CloudContext.Provider>
}

export function useCloud() {
  const cloud = useContext(CloudContext)
  if (!cloud) throw new Error('useCloud phải nằm trong CloudProvider')
  return cloud
}
