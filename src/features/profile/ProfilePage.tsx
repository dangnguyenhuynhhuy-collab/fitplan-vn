import { Moon, Sun } from 'lucide-react'
import { useState } from 'react'
import { Button, Modal, PageHeader, Panel } from '../../components/ui'
import { PLAN_META } from '../../data/plans'
import { branchOf } from '../../lib/workout'
import { useApp } from '../../store/AppProvider'
import { useCloud } from '../../store/CloudProvider'
import type { Profile } from '../../types'
import { AccountPanel } from '../account/AccountPanel'
import { BodyMetrics } from './BodyMetrics'
import { BodyFields, GoalFields } from './ProfileForm'

export function ProfilePage() {
  const { state, branch, setProfile, update, notify, startDemo, resetToOnboarding } = useApp()
  const { account } = useCloud()
  const [confirm, setConfirm] = useState<'demo' | 'reset' | null>(null)
  const { profile, settings } = state
  const dark = settings.theme === 'dark'
  const changePlan = (patch: Partial<Profile>) => {
    const { gender, goal, split } = profile
    setProfile(patch)
    notify(`Đã chuyển sang giáo án ${PLAN_META[branchOf({ ...profile, ...patch })].name}`, () => setProfile({ gender, goal, split }))
  }
  return (
    <>
      <PageHeader title={profile.name || 'Hồ sơ'} sub={`Giáo án đang dùng: ${PLAN_META[branch].name}`} />
      <div className="grid gap-4 lg:grid-cols-[3fr_2fr] lg:items-start">
        <div className="space-y-4">
          <Panel><GoalFields value={profile} onChange={changePlan} /></Panel>
          <Panel><BodyFields value={profile} onChange={setProfile} /></Panel>
          <p className="px-1 text-mute">Thay đổi được lưu ngay. Lịch tập và thực đơn cập nhật theo, các buổi đã tập vẫn giữ nguyên.</p>
        </div>
        <div className="space-y-4">
          <Panel title="Chỉ số của bạn">
            <BodyMetrics profile={profile} />
            <p className="mt-3 text-sm text-mute">Tính theo công thức Mifflin-St Jeor, ngưỡng BMI cho người châu Á. Số liệu để tham khảo, không thay tư vấn của bác sĩ.</p>
          </Panel>
          <AccountPanel />
          <Panel title="Ứng dụng">
            <div className="grid gap-2">
              <Button onClick={() => update('settings', (s) => ({ ...s, theme: dark ? 'light' : 'dark' }))}>
                {dark ? <Sun size={18} /> : <Moon size={18} />} Chuyển sang nền {dark ? 'sáng' : 'tối'}
              </Button>
              {!settings.demo && !account && <Button onClick={() => setConfirm('demo')}>Nạp dữ liệu mẫu</Button>}
              <Button variant="danger" onClick={() => setConfirm('reset')}>{settings.demo ? 'Xóa dữ liệu mẫu, tạo hồ sơ của tôi' : 'Xóa dữ liệu và làm lại từ đầu'}</Button>
            </div>
            <p className="mt-3 text-sm text-mute">
              Mô hình cơ thể trong video: BodyParts3D © DBCLS, <a href="https://creativecommons.org/licenses/by/4.0/deed.vi" target="_blank" rel="noreferrer" className="underline underline-offset-2">CC BY 4.0</a>, đã chỉnh sửa.
            </p>
          </Panel>
        </div>
      </div>
      {confirm && (
        <Modal title={confirm === 'demo' ? 'Thay bằng dữ liệu mẫu?' : 'Xóa toàn bộ dữ liệu?'} onClose={() => setConfirm(null)}>
          <p className="mb-5">Hồ sơ, lịch đã chỉnh, nhật ký ăn uống và lịch sử cân nặng hiện tại sẽ mất{account ? ' trên mọi máy đang đăng nhập tài khoản này' : ''} và không lấy lại được.</p>
          <div className="flex justify-end gap-2">
            <Button onClick={() => setConfirm(null)}>Giữ lại</Button>
            <Button variant="danger" onClick={() => { setConfirm(null); if (confirm === 'demo') startDemo(profile); else resetToOnboarding() }}>
              {confirm === 'demo' ? 'Nạp dữ liệu mẫu' : 'Xóa dữ liệu'}
            </Button>
          </div>
        </Modal>
      )}
    </>
  )
}
