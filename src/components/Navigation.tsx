import { BookOpen, CalendarDays, LineChart, UserRound, Utensils } from 'lucide-react'
import { cx } from './ui'

export const TABS = [
  { id: 'tap-luyen', label: 'Tập luyện', short: 'Tập', icon: CalendarDays },
  { id: 'bai-tap', label: 'Thư viện bài tập', short: 'Bài tập', icon: BookOpen },
  { id: 'dinh-duong', label: 'Dinh dưỡng', short: 'Ăn uống', icon: Utensils },
  { id: 'tien-do', label: 'Tiến độ', short: 'Tiến độ', icon: LineChart },
  { id: 'ho-so', label: 'Hồ sơ', short: 'Hồ sơ', icon: UserRound },
] as const

export type TabId = (typeof TABS)[number]['id']
interface Props { active: TabId; onSelect: (id: TabId) => void }

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cx('wide flex items-center gap-2.5 text-xl font-extrabold', className)}>
      <svg viewBox="0 0 32 20" className="h-5 w-8" aria-hidden="true">
        <rect y="8.5" width="32" height="3" rx="1" fill="var(--steel)" />
        <rect x="4" y="4" width="3.5" height="12" rx="1.5" fill="var(--accent)" />
        <rect x="8.5" y="0" width="4.5" height="20" rx="1.5" fill="var(--accent)" />
        <rect x="19" y="0" width="4.5" height="20" rx="1.5" fill="var(--accent)" />
        <rect x="24.5" y="4" width="3.5" height="12" rx="1.5" fill="var(--accent)" />
      </svg>
      FitPlan VN
    </span>
  )
}

export function BottomNav({ active, onSelect }: Props) {
  return (
    <nav aria-label="Điều hướng chính" className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-panel pb-[env(safe-area-inset-bottom)] lg:hidden">
      <ul className="grid grid-cols-5">
        {TABS.map(({ id, short, icon: Icon }) => (
          <li key={id}>
            <button
              type="button" aria-current={active === id ? 'page' : undefined} onClick={() => onSelect(id)}
              className={cx('flex h-16 w-full flex-col items-center justify-center gap-1 text-[0.8125rem] font-semibold', active === id ? 'text-accent' : 'text-mute')}
            >
              <Icon size={23} strokeWidth={active === id ? 2.5 : 2} />{short}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function Sidebar({ active, onSelect }: Props) {
  return (
    <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-line bg-panel px-4 py-6 lg:flex">
      <Logo className="mb-8 px-3" />
      <nav aria-label="Điều hướng chính">
        <ul className="space-y-1">
          {TABS.map(({ id, label, icon: Icon }) => (
            <li key={id}>
              <button
                type="button" aria-current={active === id ? 'page' : undefined} onClick={() => onSelect(id)}
                className={cx('flex min-h-12 w-full items-center gap-3 rounded-lg px-3 text-left font-semibold', active === id ? 'bg-neon text-on-neon' : 'text-mute hover:bg-well hover:text-ink')}
              >
                <Icon size={20} />{label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
