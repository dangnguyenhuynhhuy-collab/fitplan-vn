import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { ExerciseDetail } from '../../components/ExerciseDetail'
import { Thumbnail } from '../../components/ExerciseMedia'
import { Button, cx, inputClass, PageHeader } from '../../components/ui'
import { EQUIPMENT, EXERCISES, MUSCLES } from '../../data/exercises'
import { GENDER_LABEL } from '../../lib/health'
import type { Equipment, Exercise, Gender, Goal, MuscleGroup } from '../../types'

interface Filters { gender: Gender | 'all'; goal: Goal | 'all'; muscle: MuscleGroup | 'all'; equipment: Equipment | 'all'; text: string }
const NONE: Filters = { gender: 'all', goal: 'all', muscle: 'all', equipment: 'all', text: '' }

/** Bỏ dấu để gõ "day nguc" vẫn ra "Đẩy ngực". */
const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/gi, 'd').toLowerCase()

function Select<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <label className="block min-w-0">
      <span className="mb-1 block text-sm font-semibold">{label}</span>
      <select className={cx(inputClass, value !== 'all' && 'border-accent')} value={value} onChange={(e) => onChange(e.target.value as T)}>
        {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
      </select>
    </label>
  )
}

export function LibraryPage() {
  const [filters, setFilters] = useState<Filters>(NONE)
  const [open, setOpen] = useState<Exercise | null>(null)
  const patch = (p: Partial<Filters>) => setFilters((f) => ({ ...f, ...p }))

  const results = useMemo(() => {
    const q = plain(filters.text.trim())
    return EXERCISES.filter((e) =>
      (filters.gender === 'all' || e.gender === 'both' || e.gender === filters.gender) &&
      (filters.goal === 'all' || e.goal === 'both' || e.goal === filters.goal) &&
      (filters.muscle === 'all' || e.muscle === filters.muscle) &&
      (filters.equipment === 'all' || e.equipment === filters.equipment) &&
      (!q || plain(`${e.nameVi} ${e.nameEn} ${e.muscle}`).includes(q)))
  }, [filters])

  return (
    <>
      <PageHeader title="Thư viện bài tập" sub={`${EXERCISES.length} bài có video và hướng dẫn từng bước`} />
      <search className="mb-4 block space-y-3">
        <label className="relative block">
          <span className="sr-only">Tìm bài tập</span>
          <Search size={20} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-mute" />
          <input type="search" className={cx(inputClass, 'pl-10')} placeholder="Tìm theo tên Việt hoặc Anh" value={filters.text} onChange={(e) => patch({ text: e.target.value })} />
        </label>
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1 lg:mx-0 lg:flex-wrap lg:px-0" role="group" aria-label="Nhóm cơ">
          {(['all', ...MUSCLES] as const).map((m) => (
            <button
              key={m} type="button" aria-pressed={filters.muscle === m} onClick={() => patch({ muscle: m })}
              className={cx('min-h-11 shrink-0 rounded-full px-4 font-semibold', filters.muscle === m ? 'bg-neon text-on-neon' : 'bg-panel text-ink hover:bg-well')}
            >
              {m === 'all' ? 'Tất cả' : m}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2">
          <Select label="Giới tính" value={filters.gender} onChange={(gender) => patch({ gender })} options={[['all', 'Cả hai'], ['male', 'Nam'], ['female', 'Nữ']]} />
          <Select label="Phong cách" value={filters.goal} onChange={(goal) => patch({ goal })} options={[['all', 'Cả hai'], ['bulk', 'Tăng cơ'], ['slim', 'Slimfit']]} />
          <Select<Equipment | 'all'> label="Dụng cụ" value={filters.equipment} onChange={(equipment) => patch({ equipment })} options={[['all', 'Tất cả'], ...EQUIPMENT.map((e): [Equipment, string] => [e, e])]} />
        </div>
      </search>

      <p className="mb-3 text-mute" aria-live="polite">{results.length} bài phù hợp</p>
      {results.length === 0 ? (
        <div className="rounded-2xl bg-panel p-6">
          <p className="mb-3">Không có bài nào khớp tất cả bộ lọc. Bỏ bớt một điều kiện để thấy thêm.</p>
          <Button onClick={() => setFilters(NONE)}>Xóa bộ lọc</Button>
        </div>
      ) : (
        <ul className="grid gap-x-5 gap-y-3 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((e) => (
            <li key={e.id}>
              <button type="button" onClick={() => setOpen(e)} className="flex w-full items-center gap-3 rounded-xl bg-panel text-left hover:bg-well sm:h-full sm:flex-col sm:items-stretch sm:gap-0">
                <Thumbnail exercise={e} className="h-26 w-34 shrink-0 rounded-l-xl sm:aspect-video sm:h-auto sm:w-full sm:rounded-t-xl sm:rounded-bl-none" />
                <span className="block min-w-0 flex-1 py-2 pr-3 sm:px-4 sm:py-3">
                  <span className="block leading-snug font-bold">{e.nameVi}</span>
                  <span className="block text-sm text-mute">{e.nameEn}</span>
                  <span className="mt-1 block text-sm"><strong>{e.muscle}</strong>, {e.equipment}, {e.difficulty.toLowerCase()}{e.gender !== 'both' && `, ${GENDER_LABEL[e.gender].toLowerCase()}`}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {open && <ExerciseDetail exercise={open} onClose={() => setOpen(null)} />}
    </>
  )
}
