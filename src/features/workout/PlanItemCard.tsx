import { Check, Pencil } from 'lucide-react'
import { Thumbnail } from '../../components/ExerciseMedia'
import { cx, IconButton, Stepper } from '../../components/ui'
import { EXERCISE_BY_ID } from '../../data/exercises'
import { fmt1 } from '../../lib/format'
import type { PlanItem } from '../../types'

export function PlanItemCard({ item, done, previousKg, onTick, onWeight, onEdit, onWatch }: {
  item: PlanItem; done: number; previousKg: number | null
  onTick: (sets: number) => void; onWeight: (kg: number) => void; onEdit: () => void; onWatch: () => void
}) {
  const ex = EXERCISE_BY_ID[item.exerciseId]
  if (!ex) return null
  const complete = done >= item.sets
  const loadable = ex.equipment !== 'Bodyweight' && ex.muscle !== 'Cardio'
  return (
    <li className="py-4 first:pt-0 last:pb-0">
      <div className="flex gap-3">
        <button type="button" onClick={onWatch} aria-label={`Xem hướng dẫn ${ex.nameVi}`} className="shrink-0 rounded-lg">
          <Thumbnail exercise={ex} className="h-18 w-24 rounded-lg" />
        </button>
        <div className="min-w-0 flex-1">
          <h3 className={cx('leading-snug font-bold', complete && 'text-accent')}>{ex.nameVi}</h3>
          <p className="text-sm text-mute">{ex.nameEn}</p>
          <p className="num mt-0.5">
            <strong>{item.sets} × {item.reps}</strong>
            <span className="text-mute">, nghỉ {item.restSec} giây</span>
          </p>
          {item.superset && <p className="text-sm font-semibold text-accent">Superset {item.superset}: tập liền bài cùng chữ</p>}
        </div>
        <IconButton label={`Sửa ${ex.nameVi}`} onClick={onEdit} className="-mt-2 -mr-2"><Pencil size={18} /></IconButton>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label={`Các hiệp của ${ex.nameVi}`}>
          {Array.from({ length: item.sets }, (_, i) => {
            const on = i < done
            return (
              <button
                key={i} type="button" aria-pressed={on} aria-label={`Hiệp ${i + 1}`}
                onClick={() => onTick(on && i === done - 1 ? i : i + 1)}
                className={cx('num flex size-11 items-center justify-center rounded-full border-2 font-bold', on ? 'border-neon bg-neon text-on-neon' : 'border-steel text-mute hover:border-accent hover:text-ink')}
              >
                {on ? <Check size={18} strokeWidth={3} /> : i + 1}
              </button>
            )
          })}
        </div>
        {loadable && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Stepper label="Mức tạ" value={item.weightKg} step={item.weightKg < 10 ? 1 : 2.5} unit="kg" onChange={onWeight} />
            {previousKg !== null && previousKg !== item.weightKg && <span className="num text-sm text-mute">Lần trước {fmt1(previousKg)} kg</span>}
          </div>
        )}
      </div>
    </li>
  )
}
