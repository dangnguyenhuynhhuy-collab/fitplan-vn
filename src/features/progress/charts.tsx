import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatLong, formatShort, fromKey } from '../../lib/date'
import { fmt1 } from '../../lib/format'
import type { WeightEntry } from '../../types'

const AXIS = { fill: 'var(--mute)', fontSize: 13 }
const Tip = ({ value, label }: { value: string; label: string }) => (
  <div className="num rounded-lg bg-ink px-3 py-2 text-sm text-ground"><strong className="block text-base">{value}</strong>{label}</div>
)

export function WeightChart({ data }: { data: WeightEntry[] }) {
  const points = data.map((d) => ({ ...d, time: fromKey(d.date).getTime() }))
  const values = data.map((d) => d.kg)
  const lo = Math.floor(Math.min(...values) - 0.5)
  const top = Math.ceil(Math.max(...values) + 0.5)
  const step = Math.max(1, Math.ceil((top - lo) / 5))
  const ticks = Array.from({ length: Math.ceil((top - lo) / step) + 1 }, (_, i) => lo + i * step)
  return (
    <div className="h-64" role="img" aria-label={`Cân nặng từ ${fmt1(values[0]!)} đến ${fmt1(values.at(-1)!)} kg`}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={points} margin={{ top: 8, right: 12, bottom: 0, left: -12 }}>
          <CartesianGrid vertical={false} stroke="var(--line)" />
          <XAxis
            dataKey="time" type="number" scale="time" domain={['dataMin', 'dataMax']} tick={AXIS} tickLine={false} axisLine={{ stroke: 'var(--line)' }} minTickGap={36}
            tickFormatter={(t: number) => { const d = new Date(t); return `${d.getDate()}/${d.getMonth() + 1}` }}
          />
          <YAxis domain={[lo, ticks.at(-1)!]} ticks={ticks} tick={AXIS} tickLine={false} axisLine={false} width={48} />
          <Tooltip
            cursor={{ stroke: 'var(--steel)' }}
            content={({ active, payload }) => {
              const d = payload?.[0]?.payload as WeightEntry | undefined
              return active && d ? <Tip value={`${fmt1(d.kg)} kg`} label={formatLong(d.date)} /> : null
            }}
          />
          <Line
            type="monotone" dataKey="kg" stroke="var(--accent)" strokeWidth={2.5} isAnimationActive={false}
            dot={points.length < 15 ? { r: 4, fill: 'var(--accent)', stroke: 'var(--panel)', strokeWidth: 2 } : false}
            activeDot={{ r: 6, fill: 'var(--accent)', stroke: 'var(--panel)', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export function SessionsChart({ data }: { data: { start: string; count: number }[] }) {
  return (
    <div className="h-44" role="img" aria-label={`Số buổi mỗi tuần: ${data.map((d) => `tuần ${formatShort(d.start)} ${d.count} buổi`).join(', ')}`}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 4, bottom: 0, left: -24 }}>
          <CartesianGrid vertical={false} stroke="var(--line)" />
          <XAxis dataKey="start" tickFormatter={formatShort} tick={AXIS} tickLine={false} axisLine={{ stroke: 'var(--line)' }} interval={1} />
          <YAxis allowDecimals={false} domain={[0, 7]} ticks={[0, 2, 4, 6]} tick={AXIS} tickLine={false} axisLine={false} width={48} />
          <Tooltip
            cursor={{ fill: 'var(--well)' }}
            content={({ active, payload }) => {
              const d = payload?.[0]?.payload as { start: string; count: number } | undefined
              return active && d ? <Tip value={`${d.count} buổi`} label={`Tuần từ ${formatShort(d.start)}`} /> : null
            }}
          />
          <Bar dataKey="count" fill="var(--accent)" radius={[4, 4, 0, 0]} maxBarSize={28} isAnimationActive={false} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
