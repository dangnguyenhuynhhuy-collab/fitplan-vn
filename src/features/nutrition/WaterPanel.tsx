import { Undo2 } from 'lucide-react'
import { Button, Meter, Panel } from '../../components/ui'
import { fmt1 } from '../../lib/format'
import { waterTargetMl } from '../../lib/health'
import { useApp } from '../../store/AppProvider'

export function WaterPanel() {
  const { state, today, addWater } = useApp()
  const drunk = state.water[today] ?? 0
  const target = waterTargetMl(state.profile.weightKg)
  const litre = (ml: number) => String(Math.round(ml / 10) / 100).replace('.', ',')
  return (
    <Panel title="Nước uống">
      <p className="num mb-2"><span className="wide text-3xl font-extrabold">{litre(drunk)}</span> <span className="text-mute">/ {litre(target)} lít</span></p>
      <Meter label="Lượng nước đã uống" value={drunk} max={target} color="var(--water)" />
      <p className="mt-2 text-sm text-mute">
        {drunk >= target ? 'Đã đủ nước cho hôm nay.' : `Còn ${Math.ceil((target - drunk) / 250)} ly 250 ml.`} Tính theo {fmt1(state.profile.weightKg)} kg × 0,035 lít.
      </p>
      <div className="mt-3 grid grid-cols-[1fr_1fr_auto] gap-2">
        <Button onClick={() => addWater(today, 250)}>+250 ml</Button>
        <Button onClick={() => addWater(today, 500)}>+500 ml</Button>
        <Button aria-label="Bớt 250 ml" title="Bớt 250 ml" disabled={drunk === 0} onClick={() => addWater(today, -250)}><Undo2 size={18} /></Button>
      </div>
    </Panel>
  )
}
