import { useState, type FormEvent } from 'react'
import { Button, inputClass, Modal } from '../../components/ui'
import { messageOf, useCloud } from '../../store/CloudProvider'

type Mode = 'signin' | 'signup' | 'forgot'

const TEXT: Record<Mode, { title: string; submit: string; busy: string }> = {
  signin: { title: 'Đăng nhập', submit: 'Đăng nhập', busy: 'Đang đăng nhập…' },
  signup: { title: 'Tạo tài khoản', submit: 'Tạo tài khoản', busy: 'Đang tạo…' },
  forgot: { title: 'Đặt lại mật khẩu', submit: 'Gửi link đặt lại', busy: 'Đang gửi…' },
}

export const MIN_PASSWORD = 8

export function AuthModal({ initial, email: knownEmail = '', onClose }: { initial: Mode; email?: string; onClose: () => void }) {
  const { signIn, signUp, sendReset } = useCloud()
  const [mode, setMode] = useState<Mode>(initial)
  const [email, setEmail] = useState(knownEmail)
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const go = (next: Mode) => { setMode(next); setError(''); setSent(false) }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const address = email.trim()
      if (mode === 'signin') { await signIn(address, password); onClose() }
      else if (mode === 'forgot') { await sendReset(address); setSent(true) }
      else if (await signUp(address, password) === 'confirm') setSent(true)
      else onClose()
    } catch (err) {
      setError(messageOf(err))
    } finally {
      setBusy(false)
    }
  }

  if (sent) {
    return (
      <Modal title="Kiểm tra hộp thư" onClose={onClose}>
        <p>Đã gửi thư tới <b className="break-all">{email.trim()}</b>. {mode === 'signup' ? 'Bấm link trong thư để xác nhận, rồi quay lại đây đăng nhập.' : 'Bấm link trong thư để đặt mật khẩu mới.'}</p>
        <p className="mt-2 text-mute">Không thấy thư thì tìm trong mục Thư rác.</p>
        <Button variant="primary" className="mt-5 w-full" onClick={() => { setPassword(''); go('signin') }}>Đến trang đăng nhập</Button>
      </Modal>
    )
  }

  return (
    <Modal title={TEXT[mode].title} onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        {mode === 'signup' && <p className="text-mute">Lịch tập, nhật ký ăn uống và cân nặng sẽ được lưu vào tài khoản và hiện trên mọi máy bạn đăng nhập.</p>}
        <label className="block">
          <span className="mb-1.5 block font-semibold">Email</span>
          <input className={inputClass} type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        {mode !== 'forgot' && (
          <label className="block">
            <span className="mb-1.5 block font-semibold">Mật khẩu</span>
            <input className={inputClass} type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              minLength={mode === 'signup' ? MIN_PASSWORD : undefined} maxLength={72} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} />
            {mode === 'signup' && <span className="mt-1 block text-sm text-mute">Ít nhất {MIN_PASSWORD} ký tự.</span>}
          </label>
        )}
        {error && <p role="alert" className="font-medium text-danger">{error}</p>}
        <Button type="submit" variant="primary" className="min-h-12 w-full" disabled={busy}>{busy ? TEXT[mode].busy : TEXT[mode].submit}</Button>
      </form>
      <div className="mt-2 grid gap-1">
        {mode === 'signin' && <Button variant="ghost" onClick={() => go('signup')}>Chưa có tài khoản? Tạo mới</Button>}
        {mode === 'signin' && <Button variant="ghost" onClick={() => go('forgot')}>Quên mật khẩu</Button>}
        {mode !== 'signin' && <Button variant="ghost" onClick={() => go('signin')}>Quay lại đăng nhập</Button>}
      </div>
    </Modal>
  )
}
