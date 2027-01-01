import { Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Button, cx, IconButton, inputClass, NumberField, PageHeader, Panel } from '../../components/ui'
import { addDays, formatLong, formatShort, weekStart } from '../../lib/date'
import { fmt, fmt1 } from '../../lib/format'
import { sessionsPerWeek, streak } from '../../lib/workout'
import { useApp } from '../../store/AppProvider'
import { SessionsChart, WeightChart } from './charts'

const RANGES = [{ days: 30, label: '30 ngày' }, { days: 90, label: '90 ngày' }, { days: 0, label: 'Tất cả' }]

export function ProgressPage() {
  const { state, branch, planOf, today, logWeight, removeSession, update, notify } = useApp()
  const { weights, sessions, profile } = state
  const [range, setRange] = useState(90)
  const [date, setDate] = useState(today)
  const [kg, setKg] = useState(profile.weightKg)
  const [showAll, setShowAll] = useState(false)

  const visible = range === 0 ? weights : weights.filter((w) => w.date >= addDays(today, -range))
  const change = visible.length > 1 ? visible.at(-1)!.kg - visible[0]!.kg : 0
  const thisWeek = sessions.filter((s) => s.date >= weekStart(today)).length
  const recent = [...sessions].sort((a, b) => b.date.localeCompare(a.date))
  const newestWeights = [...weights].reverse()

  const removeWeight = (day: string) => {
    const before = weights
    update('weights', (list) => list.filter((w) => w.date !== day))
    notify(`Đã xóa cân nặng ngày ${formatShort(day)}`, () => update('weights', () => before))
  }

  const stats = [
    { label: 'ngày tập liên tiếp', value: streak(sessions, branch, planOf, today) },
    { label: 'buổi tuần này', value: thisWeek },
    { label: 'buổi đã hoàn thành', value: sessions.length },
  ]

  return (
    <>
      <PageHeader title="Tiến độ" sub="Ngày nghỉ trong lịch không làm đứt chuỗi" />
      <dl className="mb-4 grid grid-cols-3 gap-3 rounded-2xl bg-panel p-4 lg:p-5">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse justify-end">
            <dt className="text-sm leading-tight text-mute">{s.label}</dt>
            <dd className="wide num text-4xl font-extrabold lg:text-5xl">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <div className="min-w-0 space-y-4">
          <Panel title="Cân nặng">
            <div className="mb-3 flex gap-1.5" role="group" aria-label="Khoảng thời gian">
              {RANGES.map((r) => (
                <button key={r.days} type="button" aria-pressed={range === r.days} onClick={() => setRange(r.days)}
                  className={cx('min-h-11 rounded-full px-4 font-semibold', range === r.days ? 'bg-neon text-on-neon' : 'bg-well')}>{r.label}</button>
              ))}
            </div>
            {visible.length > 1 ? (
              <>
                <p className="num mb-2">
                  <span className="wide text-3xl font-extrabold">{fmt1(visible.at(-1)!.kg)} kg</span>{' '}
                  <span className="text-mute">{Math.abs(change) < 0.05 ? 'không đổi' : `${change > 0 ? 'tăng' : 'giảm'} ${fmt1(Math.abs(change))} kg`} từ {formatShort(visible[0]!.date)}</span>
                </p>
                <WeightChart data={visible} />
              </>
            ) : <p className="text-mute">Cần ít nhất hai lần cân trong khoảng này để vẽ biểu đồ. Ghi cân nặng hôm nay ở mục bên dưới.</p>}
          </Panel>
          <Panel title="Số buổi mỗi tuần">
            {sessions.length > 0 ? <SessionsChart data={sessionsPerWeek(sessions, today, 8)} /> : <p className="text-mute">Hoàn thành buổi tập đầu tiên để bắt đầu theo dõi.</p>}
          </Panel>
        </div>

        <div className="space-y-4">
          <Panel title="Ghi cân nặng">
            <form className="grid grid-cols-2 gap-3" onSubmit={(e) => { e.preventDefault(); if (date && date <= today) { logWeight(date, kg); notify(`Đã lưu ${fmt1(kg)} kg cho ngày ${formatShort(date)}`) } }}>
              <NumberField label="Cân nặng" unit="kg" value={kg} min={30} max={250} onChange={setKg} />
              <label className="block min-w-0">
                <span className="mb-1.5 block font-semibold">Ngày</span>
                <input type="date" className={inputClass} value={date} max={today} required onChange={(e) => setDate(e.target.value)} />
              </label>
              <Button type="submit" variant="primary" className="col-span-2">Lưu cân nặng</Button>
            </form>
            <p className="mt-2 text-sm text-mute">Lần cân mới nhất cũng cập nhật hồ sơ, calo và lượng nước.</p>
            <ul className="mt-3 divide-y divide-line">
              {newestWeights.slice(0, showAll ? undefined : 5).map((w) => (
                <li key={w.date} className="flex items-center">
                  <span className="flex-1">{formatLong(w.date)}</span><strong className="num">{fmt1(w.kg)} kg</strong>
                  <IconButton label={`Xóa cân nặng ngày ${formatShort(w.date)}`} onClick={() => removeWeight(w.date)}><Trash2 size={17} /></IconButton>
                </li>
              ))}
            </ul>
            {newestWeights.length > 5 && <Button variant="ghost" className="mt-1 w-full" onClick={() => setShowAll((v) => !v)}>{showAll ? 'Thu gọn' : `Xem cả ${newestWeights.length} lần cân`}</Button>}
          </Panel>
          <Panel title="Buổi tập gần đây">
            {recent.length === 0 ? <p className="text-mute">Chưa có buổi nào.</p> : (
              <ul className="divide-y divide-line">
                {recent.slice(0, 8).map((s) => (
                  <li key={s.id} className="flex items-center py-1">
                    <span className="min-w-0 flex-1 leading-snug">
                      <strong>{s.title}</strong>
                      <span className="num block text-sm text-mute">{formatLong(s.date)}{s.setsDone > 0 && `, ${s.setsDone} hiệp`}{s.volumeKg > 0 && `, ${fmt(s.volumeKg)} kg`}</span>
                    </span>
                    <IconButton label={`Xóa buổi ${s.title} ngày ${formatShort(s.date)}`} onClick={() => { const before = sessions; removeSession(s.id); notify(`Đã xóa buổi ${s.title}`, () => update('sessions', () => before)) }}><Trash2 size={17} /></IconButton>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>
      </div>
    </>
  )
}
