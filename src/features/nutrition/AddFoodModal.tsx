import { useState } from 'react'
import { Button, Choice, inputClass, Modal, NumberField } from '../../components/ui'
import { FOOD_BY_ID, FOODS } from '../../data/foods'
import { MEALS } from '../../data/menus'
import { fmt, fmt1 } from '../../lib/format'
import { amountLabel, foodMacros } from '../../lib/menu'
import type { FoodLogEntry, Meal } from '../../types'

const GROUPS = [...new Set(FOODS.map((f) => f.group))]

export function AddFoodModal({ onAdd, onClose }: { onAdd: (entry: Omit<FoodLogEntry, 'id'>) => void; onClose: () => void }) {
  const [mode, setMode] = useState<'bank' | 'manual'>('bank')
  const [meal, setMeal] = useState<Meal>(() => {
    const h = new Date().getHours()
    return h < 10 ? 'breakfast' : h < 14 ? 'lunch' : h < 17 ? 'snack' : 'dinner'
  })
  const [foodId, setFoodId] = useState('com-tam')
  const food = FOOD_BY_ID[foodId]!
  const [qty, setQty] = useState(1)
  const [manual, setManual] = useState({ name: '', kcal: 300, protein: 0, carb: 0, fat: 0 })

  const grams = food.unit ? qty * food.unit.grams : qty
  const macros = foodMacros(food, grams)
  const pick = (id: string) => { setFoodId(id); setQty(FOOD_BY_ID[id]!.unit ? 1 : 100) }

  const submit = () => {
    if (mode === 'bank') onAdd({ meal, name: food.name, amount: amountLabel(food, grams), ...macros })
    else if (manual.name.trim()) onAdd({ meal, amount: 'tự nhập', ...manual, name: manual.name.trim() })
    else return
    onClose()
  }

  return (
    <Modal title="Thêm món đã ăn" onClose={onClose}>
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); submit() }}>
        <Choice legend="Cách nhập" value={mode} onChange={setMode} options={[{ value: 'bank', label: 'Chọn món có sẵn' }, { value: 'manual', label: 'Tự nhập calo' }]} />
        <label className="block">
          <span className="mb-1.5 block font-semibold">Bữa</span>
          <select className={inputClass} value={meal} onChange={(e) => setMeal(e.target.value as Meal)}>
            {MEALS.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
          </select>
        </label>
        {mode === 'bank' ? (
          <>
            <label className="block">
              <span className="mb-1.5 block font-semibold">Món</span>
              <select className={inputClass} value={foodId} onChange={(e) => pick(e.target.value)}>
                {GROUPS.map((g) => <optgroup key={g} label={g}>{FOODS.filter((f) => f.group === g).map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}</optgroup>)}
              </select>
            </label>
            <NumberField
              key={foodId} label={food.unit ? `Số lượng (1 ${food.unit.name} khoảng ${food.unit.grams} g)` : 'Khối lượng'} unit={food.unit ? undefined : 'g'}
              value={qty} min={food.unit ? 0.25 : 5} max={food.unit ? 20 : 2000} onChange={setQty}
            />
            <p className="num rounded-lg bg-well px-4 py-3"><strong>{fmt(macros.kcal)} kcal</strong>, đạm {fmt1(macros.protein)} g, tinh bột {fmt1(macros.carb)} g, béo {fmt1(macros.fat)} g</p>
          </>
        ) : (
          <>
            <label className="block">
              <span className="mb-1.5 block font-semibold">Tên món</span>
              <input className={inputClass} value={manual.name} maxLength={60} required onChange={(e) => setManual((m) => ({ ...m, name: e.target.value }))} />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <NumberField label="Calo" unit="kcal" value={manual.kcal} min={0} max={5000} onChange={(kcal) => setManual((m) => ({ ...m, kcal }))} />
              <NumberField label="Đạm" unit="g" value={manual.protein} min={0} max={500} onChange={(protein) => setManual((m) => ({ ...m, protein }))} />
              <NumberField label="Tinh bột" unit="g" value={manual.carb} min={0} max={800} onChange={(carb) => setManual((m) => ({ ...m, carb }))} />
              <NumberField label="Béo" unit="g" value={manual.fat} min={0} max={400} onChange={(fat) => setManual((m) => ({ ...m, fat }))} />
            </div>
          </>
        )}
        <Button type="submit" variant="primary" className="w-full">Thêm vào nhật ký</Button>
      </form>
    </Modal>
  )
}
