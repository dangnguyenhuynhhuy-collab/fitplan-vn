import { Plus, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { ExerciseDetail } from '../../components/ExerciseDetail'
import { Button, Modal, PageHeader, Panel } from '../../components/ui'
import { EXERCISE_BY_ID } from '../../data/exercises'
import { PLAN_META } from '../../data/plans'
import { formatLong, formatShort, weekdayIndex, weekKeys } from '../../lib/date'
import { fmt } from '../../lib/format'
import { estimateMinutes, hasSplitChoice, lastWeight, streak, summarize } from '../../lib/workout'
import { useApp } from '../../store/AppProvider'
import { useTimer } from '../../store/TimerProvider'
import type { Exercise, PlanItem } from '../../types'
import { BarbellWeek } from './BarbellWeek'
import { ItemEditor } from './ItemEditor'
import { PlanItemCard } from './PlanItemCard'
import { RestTimerPanel } from './RestTimerPanel'

export function WorkoutPage({ onOpenProfile }: { onOpenProfile: () => void }) {
  const { state, plan, planOf, branch, today, editDay, resetPlan, setTicks, completeDay, removeSession, notify, update } = useApp()
  const timer = useTimer()
  const [selected, setSelected] = useState(() => weekdayIndex(today))
  const [editing, setEditing] = useState<PlanItem | 'new' | null>(null)
  const [watching, setWatching] = useState<Exercise | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)

  const meta = PLAN_META[branch]
  const keys = weekKeys(today)
  const date = keys[selected]!
  const day = plan[selected]!
  const ticks = state.ticks[date] ?? {}
  // Buổi đã tập vẫn được tính sau khi đổi giới tính hoặc mục tiêu, dù lúc đó theo giáo án khác.
  const sessionFor = (key: string) => state.sessions.find((s) => s.planDate === key)
  const done = keys.map((k) => Boolean(sessionFor(k)))
  const session = sessionFor(date)
  const trainingDays = plan.filter((d, i) => d.items.length > 0 || done[i]).length
  const progress = summarize(day.items, ticks)
  const totalSets = day.items.reduce((n, i) => n + i.sets, 0)
  const days = streak(state.sessions, branch, planOf, today)

  const tick = (item: PlanItem, index: number, sets: number) => {
    const before = ticks[item.id] ?? 0
    setTicks(date, item.id, sets)
    if (sets <= before) return
    const next = day.items[index + 1]
    // Superset: làm xong bài đầu thì sang ngay bài sau, chỉ nghỉ khi hết cặp.
    if (item.superset && next?.superset === item.superset && (ticks[next.id] ?? 0) < sets) {
      notify(`Chuyển ngay sang ${EXERCISE_BY_ID[next.exerciseId]?.nameVi}`)
      return
    }
    timer.start(item.restSec)
  }

  const save = (item: PlanItem) => {
    const isNew = editing === 'new'
    editDay(selected, (d) => ({
      ...d,
      title: d.items.length === 0 ? 'Buổi tự chọn' : d.title,
      items: isNew ? [...d.items, item] : d.items.map((i) => (i.id === item.id ? item : i)),
    }))
    setEditing(null)
  }

  const remove = (item: PlanItem) => {
    const before = state.plans
    editDay(selected, (d) => ({ ...d, items: d.items.filter((i) => i.id !== item.id) }))
    setEditing(null)
    notify(`Đã xóa ${EXERCISE_BY_ID[item.exerciseId]?.nameVi}`, () => update('plans', () => before))
  }

  const finish = () => {
    completeDay(date, day)
    timer.stop()
    notify(date > today ? 'Đã hoàn thành, buổi này được tính cho hôm nay' : `Đã hoàn thành buổi ${day.title}`)
  }

  return (
    <>
      <PageHeader
        title={state.profile.name ? `Chào ${state.profile.name}` : 'Lịch tập tuần này'}
        sub={<>{done.filter(Boolean).length}/{trainingDays} buổi tuần này{days > 0 && <>, chuỗi {days} ngày tập</>}</>}
      />
      {state.settings.demo && (
        <p className="mb-4 rounded-xl bg-well px-4 py-2">
          Bạn đang xem dữ liệu mẫu.{' '}
          <button type="button" onClick={onOpenProfile} className="min-h-11 font-bold text-accent underline underline-offset-4">Tạo hồ sơ của bạn</button>
        </p>
      )}

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <div className="min-w-0 space-y-4">
          <section aria-label="Chọn ngày tập" className="px-1">
            <BarbellWeek plan={plan} keys={keys} done={done} today={today} selected={selected} onSelect={setSelected} />
          </section>

          <Panel>
            <p className="text-mute">{formatLong(date)}{date === today && ', hôm nay'}</p>
            <h2 className="wide text-2xl leading-tight font-extrabold">{day.title}</h2>
            <p>{day.focus}</p>

            {day.items.length > 0 ? (
              <>
                <p className="num mt-1 mb-4 text-mute">{day.items.length} bài, khoảng {estimateMinutes(day.items)} phút. Xong {progress.setsDone}/{totalSets} hiệp.</p>
                <ul className="divide-y divide-line border-t border-line pt-4">
                  {day.items.map((item, i) => (
                    <PlanItemCard
                      key={item.id} item={item} done={Math.min(ticks[item.id] ?? 0, item.sets)}
                      previousKg={lastWeight(state.sessions, item.exerciseId, date < today ? date : today)}
                      onTick={(n) => tick(item, i, n)}
                      onWeight={(weightKg) => editDay(selected, (d) => ({ ...d, items: d.items.map((x) => (x.id === item.id ? { ...x, weightKg } : x)) }))}
                      onEdit={() => setEditing(item)}
                      onWatch={() => setWatching(EXERCISE_BY_ID[item.exerciseId] ?? null)}
                    />
                  ))}
                </ul>
              </>
            ) : (
              <p className="my-4 text-mute">Hôm nay cơ bắp hồi phục. Nếu vẫn muốn tập, thêm bài bên dưới.</p>
            )}

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <Button onClick={() => setEditing('new')}><Plus size={18} /> Thêm bài tập</Button>
              {day.items.length > 0 && !session && <Button variant="primary" onClick={finish}>Hoàn thành buổi tập</Button>}
              {session && <Button onClick={() => removeSession(session.id)}>Bỏ đánh dấu hoàn thành</Button>}
            </div>
            {session && (
              <p className="mt-3 font-semibold text-accent">
                Đã hoàn thành{session.branch !== branch && ` buổi ${session.title} (giáo án ${PLAN_META[session.branch].name})`} ngày {formatShort(session.date)}{session.setsDone > 0 && `, ${session.setsDone} hiệp`}{session.volumeKg > 0 && `, tổng ${fmt(session.volumeKg)} kg`}.
              </p>
            )}
          </Panel>
        </div>

        <div className="space-y-4 lg:sticky lg:top-8">
          <RestTimerPanel meta={meta} />
          <Panel title="Giáo án">
            <p className="font-semibold">{meta.name}</p>
            <p className="text-mute">{meta.summary}. Mỗi hiệp {meta.reps}.</p>
            {state.profile.goal === 'bulk' && <p className="mt-2 text-mute">Khi làm đủ số lần ở mọi hiệp, tăng mức tạ một nấc cho buổi sau.</p>}
            <div className="mt-3 grid gap-2">
              <Button onClick={onOpenProfile}>{hasSplitChoice(state.profile) ? 'Đổi mục tiêu hoặc cách chia buổi' : 'Đổi giới tính hoặc mục tiêu'}</Button>
              {state.plans[branch] && <Button onClick={() => setConfirmReset(true)}><RotateCcw size={18} /> Khôi phục giáo án gốc</Button>}
            </div>
          </Panel>
        </div>
      </div>

      {editing && (
        <ItemEditor
          item={editing === 'new' ? null : editing} gender={state.profile.gender}
          defaults={{ reps: meta.reps.replace(' lần', ''), restSec: meta.rest[0] }}
          onSave={save} onDelete={editing === 'new' ? undefined : () => remove(editing)} onClose={() => setEditing(null)}
        />
      )}
      {watching && <ExerciseDetail exercise={watching} onClose={() => setWatching(null)} />}
      {confirmReset && (
        <Modal title="Khôi phục giáo án gốc?" onClose={() => setConfirmReset(false)}>
          <p className="mb-5">Các bài, số hiệp và mức tạ bạn đã chỉnh trong giáo án này sẽ về như ban đầu. Lịch sử tập vẫn giữ nguyên.</p>
          <div className="flex justify-end gap-2">
            <Button onClick={() => setConfirmReset(false)}>Giữ bản đã chỉnh</Button>
            <Button variant="danger" onClick={() => { resetPlan(); setConfirmReset(false) }}>Khôi phục</Button>
          </div>
        </Modal>
      )}
    </>
  )
}
