import { Timer } from 'lucide-react'
import { Button, Panel } from '../../components/ui'
import type { PlanMeta } from '../../data/plans'
import { useTimer } from '../../store/TimerProvider'

export function RestTimerPanel({ meta }: { meta: PlanMeta }) {
  const { start } = useTimer()
  const [lo, hi] = meta.rest
  const options = [...new Set([lo, Math.round((lo + hi) / 2 / 15) * 15, hi])]
  return (
    <Panel title="Đồng hồ nghỉ">
      <p className="mb-3 text-mute">Giáo án này nên nghỉ {lo === hi ? lo : `${lo}–${hi}`} giây giữa các hiệp. Đồng hồ tự chạy khi bạn đánh dấu xong một hiệp.</p>
      <div className="flex flex-wrap gap-2">
        {options.map((s) => <Button key={s} className="num flex-1" onClick={() => start(s)}><Timer size={18} /> {s} giây</Button>)}
      </div>
    </Panel>
  )
}
