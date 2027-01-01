import { useState } from 'react'
import { Button, Modal, Panel } from '../../components/ui'
import { useApp } from '../../store/AppProvider'
import { useCloud, type CloudStatus } from '../../store/CloudProvider'
import { AuthModal } from './AuthModal'

const STATUS: Record<Exclude<CloudStatus, 'synced'>, string> = {
  syncing: 'Đang đồng bộ…',
  offline: 'Chưa có mạng. Thay đổi đã lưu trên máy và sẽ tự gửi khi có mạng.',
  error: 'Chưa kết nối được máy chủ. Thay đổi đã lưu trên máy này.',
  expired: 'Phiên đăng nhập đã hết hạn. Đăng nhập lại để tiếp tục đồng bộ.',
}

export function AccountPanel() {
  const { enabled, account, status, syncedAt, sync, signOut } = useCloud()
  const { state, notify } = useApp()
  const [auth, setAuth] = useState<'signin' | 'signup' | null>(null)
  const [leaving, setLeaving] = useState(false)
  const [waiting, setWaiting] = useState(0)
  const [busy, setBusy] = useState(false)

  if (!enabled) return null

  const leave = async () => {
    setBusy(true)
    const left = await signOut(waiting > 0)
    setBusy(false)
    setWaiting(left)
    if (left === 0) { setLeaving(false); notify('Đã đăng xuất') }
  }

  return (
    <Panel title="Tài khoản">
      {account ? (
        <>
          <p className="font-semibold break-all">{account.email}</p>
          <p className="mt-1 text-mute" aria-live="polite">
            {status === 'synced'
              ? `Đã đồng bộ lúc ${syncedAt?.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}`
              : STATUS[status]}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {status === 'expired'
              ? <Button variant="primary" onClick={() => setAuth('signin')}>Đăng nhập lại</Button>
              : <Button disabled={status === 'syncing'} onClick={() => void sync()}>Đồng bộ ngay</Button>}
            <Button onClick={() => { setWaiting(0); setLeaving(true) }}>Đăng xuất</Button>
          </div>
        </>
      ) : (
        <>
          <p className="text-mute">Dữ liệu đang chỉ nằm trên trình duyệt này. Tạo tài khoản để giữ lại khi đổi máy và dùng chung trên điện thoại, máy tính.</p>
          {state.settings.demo && <p className="mt-2 text-mute">Dữ liệu mẫu sẽ không được đưa vào tài khoản.</p>}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Button variant="primary" onClick={() => setAuth('signup')}>Tạo tài khoản</Button>
            <Button onClick={() => setAuth('signin')}>Đăng nhập</Button>
          </div>
        </>
      )}
      {auth && <AuthModal initial={auth} email={account?.email} onClose={() => setAuth(null)} />}
      {leaving && (
        <Modal title="Đăng xuất khỏi máy này?" onClose={() => setLeaving(false)}>
          <p className="mb-5">
            {waiting > 0
              ? `Còn ${waiting} thay đổi chưa gửi được lên tài khoản. Đăng xuất bây giờ sẽ mất các thay đổi đó.`
              : 'Dữ liệu sẽ được xóa khỏi máy này. Bản lưu trong tài khoản vẫn còn, đăng nhập lại là thấy.'}
          </p>
          <div className="flex justify-end gap-2">
            <Button onClick={() => setLeaving(false)}>Ở lại</Button>
            <Button variant="danger" disabled={busy} onClick={() => void leave()}>{waiting > 0 ? 'Vẫn đăng xuất' : 'Đăng xuất'}</Button>
          </div>
        </Modal>
      )}
    </Panel>
  )
}
