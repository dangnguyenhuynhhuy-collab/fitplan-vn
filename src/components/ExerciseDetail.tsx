import { TriangleAlert } from 'lucide-react'
import type { Exercise } from '../types'
import { VideoPlayer } from './ExerciseMedia'
import { Modal } from './ui'

export function ExerciseDetail({ exercise, onClose }: { exercise: Exercise; onClose: () => void }) {
  const facts: [string, string][] = [
    ['Nhóm cơ chính', exercise.muscle], ['Cơ hỗ trợ', exercise.secondary],
    ['Dụng cụ', exercise.equipment], ['Độ khó', exercise.difficulty],
  ]
  return (
    <Modal title={exercise.nameVi} onClose={onClose} wide>
      <p className="-mt-2 mb-3 text-mute">{exercise.nameEn}</p>
      <VideoPlayer exercise={exercise} />
      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
        {facts.map(([k, v]) => <div key={k}><dt className="text-sm text-mute">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
      </dl>
      <h3 className="mt-5 mb-2 font-bold">Cách thực hiện</h3>
      <ol className="list-decimal space-y-1.5 pl-5 marker:font-bold marker:text-accent">
        {exercise.steps.map((s) => <li key={s}>{s}</li>)}
      </ol>
      <h3 className="mt-5 mb-2 flex items-center gap-2 font-bold"><TriangleAlert size={18} className="text-danger" /> Tránh chấn thương</h3>
      <ul className="list-disc space-y-1.5 pl-5">{exercise.cautions.map((c) => <li key={c}>{c}</li>)}</ul>
    </Modal>
  )
}
