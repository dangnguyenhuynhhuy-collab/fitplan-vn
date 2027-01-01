import { Check, Plus, RefreshCw, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Button, cx, IconButton, Meter, PageHeader, Panel } from '../../components/ui'
import { MEALS, MENUS } from '../../data/menus'
import { formatLong } from '../../lib/date'
import { fmt, fmt1 } from '../../lib/format'
import { nutritionTarget, tdee } from '../../lib/health'
import { buildMenu, sumMacros, type MenuItem } from '../../lib/menu'
import { useApp } from '../../store/AppProvider'
import type { FoodLogEntry } from '../../types'
import { AddFoodModal } from './AddFoodModal'
import { MacroChart } from './MacroChart'
import { WaterPanel } from './WaterPanel'

export function NutritionPage() {
  const { state, today, addFood, removeFood, update, notify } = useApp()
  const [adding, setAdding] = useState(false)
  const { profile, settings } = state

  const target = useMemo(() => nutritionTarget(profile), [profile])
  const menus = MENUS[profile.goal]
  const menu = menus[settings.menuIndex % menus.length]!
  const items = useMemo(() => buildMenu(menu, target), [menu, target])
  const menuTotal = sumMacros(items)

  const log = state.foodLog[today] ?? []
  const eaten = sumMacros(log)
  const left = target.kcal - eaten.kcal
  const loggedKeys = new Map(log.filter((e) => e.menuKey).map((e) => [e.menuKey!, e]))
  // Món tự thêm, cùng món đã tick từ thực đơn khác trước khi đổi.
  const currentKeys = new Set(items.map((i) => i.key))
  const others = log.filter((e) => !e.menuKey || !currentKeys.has(e.menuKey))

  const toggle = (item: MenuItem) => {
    const entry = loggedKeys.get(item.key)
    if (entry) return removeFood(today, entry.id)
    const { kcal, protein, carb, fat } = item
    addFood(today, { menuKey: item.key, meal: item.meal, name: item.food.name, amount: item.amount, kcal, protein, carb, fat })
  }

  const remove = (entry: FoodLogEntry) => {
    const before = state.foodLog
    removeFood(today, entry.id)
    notify(`Đã xóa ${entry.name}`, () => update('foodLog', () => before))
  }

  const delta = target.delta === 0 || Math.abs(target.delta) < 10 ? 'bằng TDEE' : `TDEE ${target.delta > 0 ? '+' : '−'} ${fmt(Math.abs(target.delta))}`

  return (
    <>
      <PageHeader title="Dinh dưỡng" sub={formatLong(today)} />
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <div className="min-w-0 space-y-4">
          <Panel>
            <p className="text-mute">{left >= 0 ? 'Còn được ăn hôm nay' : 'Đã vượt mục tiêu hôm nay'}</p>
            <p className="wide num text-5xl leading-tight font-extrabold" aria-live="polite">{fmt(Math.abs(left))} <span className="text-xl font-semibold text-mute">kcal</span></p>
            <div className="mt-2"><Meter label="Calo đã ăn" value={eaten.kcal} max={target.kcal} color={left < 0 ? 'var(--danger)' : 'var(--neon)'} /></div>
            <p className="num mt-2 text-mute">Đã ăn {fmt(eaten.kcal)} / {fmt(target.kcal)} kcal. TDEE của bạn là {fmt(tdee(profile))}, mục tiêu {delta}.</p>
            {target.note && <p className="mt-2 rounded-lg bg-well px-3 py-2 font-medium">{target.note}</p>}
          </Panel>

          <Panel
            title="Thực đơn gợi ý"
            action={<Button onClick={() => update('settings', (s) => ({ ...s, menuIndex: (s.menuIndex + 1) % menus.length }))}><RefreshCw size={17} /> Đổi</Button>}
          >
            <p className="num -mt-2 mb-4 text-mute">{menu.name}. Tổng {fmt(menuTotal.kcal)} kcal, đạm {fmt(menuTotal.protein)} g. Chạm vào món khi ăn xong.</p>
            <div className="space-y-5">
              {MEALS.map((meal) => {
                const rows = items.filter((i) => i.meal === meal.id)
                return (
                  <section key={meal.id}>
                    <div className="flex items-baseline justify-between border-b border-line pb-1.5">
                      <h3 className="font-bold">{meal.label}</h3>
                      <span className="num text-sm text-mute">{fmt(sumMacros(rows).kcal)} kcal</span>
                    </div>
                    <ul>
                      {rows.map((item) => {
                        const entry = loggedKeys.get(item.key)
                        // Món đã tick giữ số liệu lúc tick, kể cả khi mục tiêu thay đổi sau đó.
                        const shown = entry ?? item
                        return (
                          <li key={item.key}>
                            <label className="-mx-2 flex min-h-13 cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-well has-focus-visible:outline-3 has-focus-visible:outline-accent">
                              <input type="checkbox" className="sr-only" checked={Boolean(entry)} onChange={() => toggle(item)} />
                              <span aria-hidden="true" className={cx('flex size-6 shrink-0 items-center justify-center rounded-md border-2', entry ? 'border-neon bg-neon text-on-neon' : 'border-steel')}>
                                {entry && <Check size={16} strokeWidth={3.5} />}
                              </span>
                              <span className="min-w-0 flex-1 leading-snug">
                                <span className="font-medium">{item.food.name}</span>
                                <span className="num block text-sm text-mute">{shown.amount}, đạm {fmt1(shown.protein)} g</span>
                              </span>
                              <span className="num shrink-0 font-semibold">{fmt(shown.kcal)}</span>
                            </label>
                          </li>
                        )
                      })}
                    </ul>
                  </section>
                )
              })}
            </div>
          </Panel>
        </div>

        <div className="space-y-4">
          <Panel title="Đạm, tinh bột, béo">
            <div className="lg:[&>div]:grid-cols-1"><MacroChart target={target} eaten={eaten} /></div>
            <p className="num mt-4 text-sm text-mute">Đạm {fmt1(target.proteinPerKg)} g cho mỗi kg cân nặng.</p>
          </Panel>
          <WaterPanel />
          <Panel title="Món ăn thêm">
            {others.length === 0 ? <p className="mb-3 text-mute">Ăn gì ngoài thực đơn thì ghi vào đây để trừ calo.</p> : (
              <ul className="mb-3 divide-y divide-line">
                {others.map((e) => (
                  <li key={e.id} className="flex items-center gap-2 py-1">
                    <span className="min-w-0 flex-1 leading-snug">
                      <span className="font-medium break-words">{e.name}</span>
                      <span className="block text-sm text-mute">{MEALS.find((m) => m.id === e.meal)?.label}, {e.amount}</span>
                    </span>
                    <span className="num font-semibold">{fmt(e.kcal)}</span>
                    <IconButton label={`Xóa ${e.name}`} onClick={() => remove(e)}><Trash2 size={18} /></IconButton>
                  </li>
                ))}
              </ul>
            )}
            <Button className="w-full" onClick={() => setAdding(true)}><Plus size={18} /> Thêm món</Button>
          </Panel>
          <p className="px-1 text-sm text-mute">Calo và macro là số ước tính theo khẩu phần thông thường. Nếu có bệnh nền hoặc đang mang thai, hãy hỏi bác sĩ trước khi đổi chế độ ăn.</p>
        </div>
      </div>
      {adding && <AddFoodModal onAdd={(e) => addFood(today, e)} onClose={() => setAdding(false)} />}
    </>
  )
}
