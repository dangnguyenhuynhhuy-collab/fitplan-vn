import { Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Button, inputClass, Modal, NumberField } from '../../components/ui'
import { EXERCISE_BY_ID, EXERCISES, MUSCLES } from '../../data/exercises'
import { uid } from '../../lib/format'
import type { Gender, PlanItem } from '../../types'

export function ItemEditor({ item, gender, defaults, onSave, onDelete, onClose }: {
  item: PlanItem | null
  gender: Gender
  defaults: { reps: string; restSec: number }
  onSave: (item: PlanItem) => void
  onDelete?: () => void
  onClose: () => void
}) {
  const [draft, setDraft] = useState<PlanItem>(
    item ?? { id: uid(), exerciseId: '', sets: 3, reps: defaults.reps, weightKg: 0, restSec: defaults.restSec },
  )
  const patch = (p: Partial<PlanItem>) => setDraft((d) => ({ ...d, ...p }))
  const repsOk = /\d/.test(draft.reps)
  const usable = EXERCISES.filter((e) => e.gender === 'both' || e.gender === gender || e.id === draft.exerciseId)
  const isBodyweight = EXERCISE_BY_ID[draft.exerciseId]?.equipment === 'Bodyweight'

  return (
    <Modal title={item ? 'Sửa bài tập' : 'Thêm bài tập'} onClose={onClose}>
      <form
        className="space-y-4"
        onSubmit={(e) => { e.preventDefault(); if (draft.exerciseId && repsOk) onSave({ ...draft, reps: draft.reps.trim() }) }}
      >
        <label className="block">
          <span className="mb-1.5 block font-semibold">Bài tập</span>
          <select className={inputClass} value={draft.exerciseId} required onChange={(e) => patch({ exerciseId: e.target.value })}>
            <option value="" disabled>Chọn một bài</option>
            {MUSCLES.map((m) => (
              <optgroup key={m} label={m}>
                {usable.filter((e) => e.muscle === m).map((e) => <option key={e.id} value={e.id}>{e.nameVi} ({e.nameEn})</option>)}
              </optgroup>
            ))}
          </select>
        </label>
        <div className="grid grid-cols-2 gap-3">
          <NumberField label="Số hiệp" value={draft.sets} min={1} max={10} integer onChange={(sets) => patch({ sets })} />
          <label className="block">
            <span className="mb-1.5 block font-semibold">Số lần lặp</span>
            <input className={inputClass} value={draft.reps} maxLength={12} placeholder="8–12 hoặc 30 giây" aria-invalid={!repsOk} onChange={(e) => patch({ reps: e.target.value })} />
            {!repsOk && <span className="mt-1 block text-sm text-danger">Nhập số lần, ví dụ 8–12.</span>}
          </label>
          <NumberField label={isBodyweight ? 'Tạ đeo thêm' : 'Mức tạ'} unit="kg" value={draft.weightKg} min={0} max={500} onChange={(weightKg) => patch({ weightKg })} />
          <NumberField label="Nghỉ" unit="giây" value={draft.restSec} min={10} max={300} integer onChange={(restSec) => patch({ restSec })} />
        </div>
        <div className="flex gap-2 pt-1">
          {onDelete && <Button variant="danger" onClick={onDelete}><Trash2 size={18} /> Xóa</Button>}
          <Button type="submit" variant="primary" className="flex-1" disabled={!draft.exerciseId || !repsOk}>{item ? 'Lưu thay đổi' : 'Thêm vào buổi tập'}</Button>
        </div>
      </form>
    </Modal>
  )
}
