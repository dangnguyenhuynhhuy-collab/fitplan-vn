import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { Meter } from '../../components/ui'
import { fmt } from '../../lib/format'
import type { NutritionTarget } from '../../lib/health'
import type { Macros } from '../../types'

const MACROS = [
  { key: 'protein', label: 'Đạm', color: 'var(--protein)', kcal: 4 },
  { key: 'carb', label: 'Tinh bột', color: 'var(--carb)', kcal: 4 },
  { key: 'fat', label: 'Béo tốt', color: 'var(--fat)', kcal: 9 },
] as const

export function MacroChart({ target, eaten }: { target: NutritionTarget; eaten: Macros }) {
  const data = MACROS.map((m) => ({ ...m, grams: target[m.key], value: target[m.key] * m.kcal }))
  const total = data.reduce((s, d) => s + d.value, 0)
  return (
    <div className="grid items-center gap-5 sm:grid-cols-[11rem_1fr]">
      <div className="relative mx-auto size-44" role="img" aria-label={`Mục tiêu ${data.map((d) => `${d.label} ${d.grams} gam`).join(', ')}`}>
        <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 176, height: 176 }}>
          <PieChart accessibilityLayer={false}>
            <Pie data={data} dataKey="value" nameKey="label" innerRadius="68%" outerRadius="98%" startAngle={90} endAngle={-270} stroke="var(--panel)" strokeWidth={3} isAnimationActive={false}>
              {data.map((d) => <Cell key={d.key} fill={d.color} />)}
            </Pie>
            <Tooltip
              wrapperStyle={{ zIndex: 1 }}
              content={({ active, payload }) => {
                const d = payload?.[0]?.payload as (typeof data)[number] | undefined
                if (!active || !d) return null
                return <div className="rounded-lg bg-ink px-3 py-2 text-sm whitespace-nowrap text-ground"><strong>{d.label}</strong> {d.grams} g, {fmt(d.value)} kcal</div>
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="wide num text-3xl font-extrabold">{fmt(target.kcal)}</span>
          <span className="text-sm text-mute">kcal mỗi ngày</span>
        </div>
      </div>
      <ul className="space-y-3">
        {data.map((d) => (
          <li key={d.key}>
            <div className="mb-1 flex items-baseline justify-between gap-2">
              <span className="flex items-center gap-2 font-semibold">
                <span className="size-3 rounded-sm" style={{ background: d.color }} aria-hidden="true" />{d.label}
                <span className="num text-sm font-normal text-mute">{Math.round((d.value / total) * 100)}%</span>
              </span>
              <span className="num"><strong>{fmt(eaten[d.key])}</strong><span className="text-mute"> / {d.grams} g</span></span>
            </div>
            <Meter label={`${d.label} đã ăn`} value={eaten[d.key]} max={d.grams} color={d.color} />
          </li>
        ))}
      </ul>
    </div>
  )
}
