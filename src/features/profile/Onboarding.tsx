import { useState } from 'react'
import { AuthModal } from '../account/AuthModal'
import { Logo } from '../../components/Navigation'
import { Button } from '../../components/ui'
import { DEFAULT_PROFILE } from '../../data/demo'
import { PLAN_META } from '../../data/plans'
import { branchOf } from '../../lib/workout'
import { useApp } from '../../store/AppProvider'
import { useCloud } from '../../store/CloudProvider'
import type { Profile } from '../../types'
import { BodyMetrics } from './BodyMetrics'
import { BodyFields, GoalFields } from './ProfileForm'

export function Onboarding({ onDone }: { onDone: () => void }) {
  const { startFresh, startDemo } = useApp()
  const { enabled, account } = useCloud()
  const [signingIn, setSigningIn] = useState(false)
  const [step, setStep] = useState<0 | 1>(0)
  const [draft, setDraft] = useState<Profile>(DEFAULT_PROFILE)
  const patch = (p: Partial<Profile>) => setDraft((d) => ({ ...d, ...p }))
  const meta = PLAN_META[branchOf(draft)]
  const go = (next: 0 | 1) => { setStep(next); scrollTo({ top: 0 }) }

  return (
    <main className="mx-auto max-w-xl px-4 pt-[max(1.5rem,env(safe-area-inset-top))] pb-10 sm:pt-12">
      <Logo />
      <h1 className="wide mt-8 text-[2rem] leading-tight font-extrabold">{step === 0 ? 'Bạn muốn tập theo hướng nào?' : 'Thông số cơ thể của bạn'}</h1>
      <p className="mt-2 mb-6 text-mute">{step === 0 ? 'Giáo án, thời gian nghỉ và thực đơn sẽ theo lựa chọn này. Đổi lại lúc nào cũng được.' : 'Dùng để tính calo và lượng đạm mỗi ngày.'}</p>

      {step === 0 ? (
        <>
          <GoalFields value={draft} onChange={patch} />
          <div className="mt-5 rounded-2xl bg-panel p-4">
            <p className="font-bold">Giáo án: {meta.name}</p>
            <p className="text-mute">{meta.summary}. Mỗi hiệp {meta.reps}.</p>
          </div>
          <div className="mt-6 grid gap-2">
            <Button variant="primary" className="min-h-13 text-lg" onClick={() => go(1)}>Tiếp tục</Button>
            {enabled && !account && <Button onClick={() => setSigningIn(true)}>Đã có tài khoản? Đăng nhập</Button>}
            {!account && <Button variant="ghost" onClick={() => { startDemo(draft); onDone() }}>Xem thử với dữ liệu mẫu</Button>}
          </div>
        </>
      ) : (
        <>
          <BodyFields value={draft} onChange={patch} />
          <div className="mt-5 rounded-2xl bg-panel p-4"><BodyMetrics profile={draft} /></div>
          <div className="mt-6 grid grid-cols-[auto_1fr] gap-2">
            <Button className="min-h-13" onClick={() => go(0)}>Quay lại</Button>
            <Button variant="primary" className="min-h-13 text-lg" onClick={() => { startFresh(draft); onDone() }}>Tạo kế hoạch</Button>
          </div>
        </>
      )}
      {signingIn && <AuthModal initial="signin" onClose={() => setSigningIn(false)} />}
    </main>
  )
}
