import { Check } from 'lucide-react'
import { cx } from '../../components/ui'
import { formatLong, fromKey, WEEKDAYS_SHORT } from '../../lib/date'
import type { WeekPlan } from '../../types'

/** Tuần tập là một thanh đòn: mỗi buổi là một bánh tạ, tập xong thì bánh tạ sáng lên. Ngày nghỉ là khóa đòn mảnh. */
export function BarbellWeek({ plan, keys, done, today, selected, onSelect }: {
  plan: WeekPlan; keys: string[]; done: boolean[]; today: string; selected: number; onSelect: (i: number) => void
}) {
  return (
    <div className="relative">
      <div className="absolute inset-x-0 top-[3.25rem] h-2 rounded-full bg-steel" aria-hidden="true" />
      <div className="relative grid grid-cols-7">
        {keys.map((key, i) => {
          const rest = plan[i]!.items.length === 0
          const isToday = key === today
          const status = done[i] ? 'đã hoàn thành' : rest ? 'ngày nghỉ' : 'chưa tập'
          return (
            <button
              key={key} type="button" aria-pressed={selected === i} onClick={() => onSelect(i)}
              aria-label={`${formatLong(key)}${isToday ? ', hôm nay' : ''}, ${plan[i]!.title}, ${status}`}
              className="flex min-w-0 flex-col items-center rounded-lg pb-1"
            >
              <span className="flex h-28 items-center">
                <span
                  className={cx(
                    'flex items-center justify-center rounded-md border-2',
                    rest && !done[i] ? 'h-10 w-3.5' : 'h-24 w-8 sm:w-10',
                    done[i] ? 'plate-on border-neon bg-neon text-on-neon' : rest ? 'border-steel bg-steel' : 'border-steel bg-panel',
                    selected === i && 'outline-3 outline-offset-2 outline-ink',
                  )}
                >
                  {done[i] && <Check size={20} strokeWidth={3.5} />}
                </span>
              </span>
              <span className={cx('font-bold', isToday ? 'text-accent' : selected === i ? 'text-ink' : 'text-mute')}>{WEEKDAYS_SHORT[i]}</span>
              <span className={cx('num text-sm', isToday ? 'rounded-full bg-neon px-2 font-bold text-on-neon' : 'text-mute')}>{fromKey(key).getDate()}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
