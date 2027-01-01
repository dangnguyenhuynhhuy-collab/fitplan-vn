import { fmt, fmt1 } from '../../lib/format'
import { ACTIVITY, bmi, bmiLabel, bmr, tdee } from '../../lib/health'
import type { Profile } from '../../types'

export function BodyMetrics({ profile }: { profile: Profile }) {
  const index = bmi(profile)
  const rows = [
    { name: 'BMI', value: fmt1(index), unit: '', note: bmiLabel(index) },
    { name: 'BMR', value: fmt(bmr(profile)), unit: 'kcal', note: 'Cơ thể tiêu hao khi nghỉ hoàn toàn' },
    { name: 'TDEE', value: fmt(tdee(profile)), unit: 'kcal', note: `BMR × ${String(ACTIVITY[profile.activity].factor).replace(".", ",")}, tổng tiêu hao mỗi ngày` },
  ]
  return (
    <dl className="divide-y divide-line" aria-live="polite">
      {rows.map((r) => (
        <div key={r.name} className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0">
          <dt><span className="text-lg font-bold">{r.name}</span><span className="block text-sm text-mute">{r.note}</span></dt>
          <dd className="wide num shrink-0 text-3xl font-extrabold">{r.value}{r.unit && <span className="ml-1 text-base font-semibold text-mute">{r.unit}</span>}</dd>
        </div>
      ))}
    </dl>
  )
}
