import { useState, type FormEvent } from 'react'
import { Button, inputClass, Modal } from '../../components/ui'
import { useApp } from '../../store/AppProvider'
import { messageOf, useCloud } from '../../store/CloudProvider'
import { MIN_PASSWORD } from './AuthModal'

/** Hai hộp thoại có thể hiện trên bất kỳ màn hình nào: chọn dữ liệu khi đăng nhập và đặt mật khẩu mới. */
export function CloudDialogs() {
  const { conflict, recovering } = useCloud()
  if (conflict) {
    return (
      <Modal title="Tài khoản này đã có dữ liệu" onClose={() => conflict.answer(null)}>
        <p className="mb-5">Máy này cũng đang có lịch tập và nhật ký riêng. Gộp lại thì giữ được cả hai, mục nào trùng sẽ lấy theo tài khoản.</p>
        <div className="grid gap-2">
          <Button variant="primary" className="min-h-12" onClick={() => conflict.answer('merge')}>Gộp cả hai</Button>
          <Button variant="danger" className="min-h-12" onClick={() => conflict.answer('cloud')}>Bỏ dữ liệu trên máy này</Button>
          <Button variant="ghost" onClick={() => conflict.answer(null)}>Hủy đăng nhập</Button>
        </div>
      </Modal>
    )
  }
  return recovering ? <NewPassword /> : null
}

function NewPassword() {
  const { setNewPassword, cancelRecovery } = useCloud()
  const { notify } = useApp()
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await setNewPassword(password)
      notify('Đã đổi mật khẩu')
    } catch (err) {
      setError(messageOf(err))
      setBusy(false)
    }
  }
  return (
    <Modal title="Đặt mật khẩu mới" onClose={() => void cancelRecovery()}>
      <form onSubmit={submit} className="space-y-4">
        <label className="block">
          <span className="mb-1.5 block font-semibold">Mật khẩu mới</span>
          <input className={inputClass} type="password" required minLength={MIN_PASSWORD} maxLength={72} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <span className="mt-1 block text-sm text-mute">Ít nhất {MIN_PASSWORD} ký tự.</span>
        </label>
        {error && <p role="alert" className="font-medium text-danger">{error}</p>}
        <Button type="submit" variant="primary" className="min-h-12 w-full" disabled={busy}>{busy ? 'Đang lưu…' : 'Lưu mật khẩu'}</Button>
      </form>
    </Modal>
  )
}
