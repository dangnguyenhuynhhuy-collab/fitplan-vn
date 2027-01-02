import { Choice, inputClass, NumberField } from '../../components/ui'
import { ACTIVITY } from '../../lib/health'
import type { Activity, Gender, Goal, Profile } from '../../types'

interface Props { value: Profile; onChange: (patch: Partial<Profile>) => void }

export function GoalFields({ value, onChange }: Props) {
  return (
    <div className="space-y-5">
      <Choice<Gender> legend="Giới tính" value={value.gender} onChange={(gender) => onChange({ gender })}
        options={[{ value: 'male', label: 'Nam' }, { value: 'female', label: 'Nữ' }]} />
      <Choice<Goal> legend="Phong cách hình thể" columns={1} value={value.goal} onChange={(goal) => onChange({ goal })}
        options={[
          value.gender === 'female'
            ? { value: 'bulk', label: 'Tập mông to', hint: 'Ưu tiên mông đùi, tăng dần mức tạ, ăn dư nhẹ' }
            : { value: 'bulk', label: 'Phát triển cơ to', hint: 'Tạ nặng đến vừa, tăng dần mức tạ, ăn dư nhẹ' },
          { value: 'slim', label: 'Slimfit', hint: 'Siết nét, đốt mỡ, nhịp nhanh, ăn hụt nhẹ' },
        ]} />
    </div>
  )
}

export function BodyFields({ value, onChange }: Props) {
  return (
    <div className="space-y-5">
      <label className="block">
        <span className="mb-1.5 block font-semibold">Tên gọi (không bắt buộc)</span>
        <input className={inputClass} value={value.name} maxLength={30} autoComplete="given-name" onChange={(e) => onChange({ name: e.target.value })} />
      </label>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <NumberField label="Chiều cao" unit="cm" value={value.heightCm} min={120} max={220} onChange={(heightCm) => onChange({ heightCm })} />
        <NumberField label="Cân nặng" unit="kg" value={value.weightKg} min={30} max={250} onChange={(weightKg) => onChange({ weightKg })} />
        <NumberField label="Tuổi" value={value.age} min={14} max={90} integer onChange={(age) => onChange({ age })} />
      </div>
      <Choice<Activity> legend="Mức độ vận động" columns={1} value={value.activity} onChange={(activity) => onChange({ activity })}
        options={(Object.keys(ACTIVITY) as Activity[]).map((id) => ({ value: id, label: ACTIVITY[id].label, hint: ACTIVITY[id].hint }))} />
    </div>
  )
}
