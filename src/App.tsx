import { lazy, Suspense, useEffect, useState } from 'react'
import { BottomNav, Logo, Sidebar, TABS, type TabId } from './components/Navigation'
import { RestTimerBar } from './components/RestTimerBar'
import { Toast } from './components/Toast'
import { CloudDialogs } from './features/account/CloudDialogs'
import { LibraryPage } from './features/library/LibraryPage'
import { Onboarding } from './features/profile/Onboarding'
import { ProfilePage } from './features/profile/ProfilePage'
import { WorkoutPage } from './features/workout/WorkoutPage'
import { useApp } from './store/AppProvider'

// Hai màn hình có biểu đồ được tải riêng để lần mở đầu tiên nhẹ hơn.
const NutritionPage = lazy(() => import('./features/nutrition/NutritionPage').then((m) => ({ default: m.NutritionPage })))
const ProgressPage = lazy(() => import('./features/progress/ProgressPage').then((m) => ({ default: m.ProgressPage })))

function tabFromHash(): TabId {
  const id = location.hash.slice(1)
  return TABS.find((t) => t.id === id)?.id ?? 'tap-luyen'
}

export function App() {
  const { state } = useApp()
  const [tab, setTab] = useState<TabId>(tabFromHash)

  useEffect(() => {
    const sync = () => setTab(tabFromHash())
    addEventListener('hashchange', sync)
    return () => removeEventListener('hashchange', sync)
  }, [])

  const select = (id: TabId) => {
    setTab(id)
    location.hash = id
    scrollTo({ top: 0 })
  }

  if (!state.settings.onboarded) return <><Onboarding onDone={() => select('tap-luyen')} /><CloudDialogs /><Toast /></>

  return (
    <div className="lg:flex">
      <Sidebar active={tab} onSelect={select} />
      <div className="min-w-0 flex-1 pt-[env(safe-area-inset-top)]">
        <div className="px-4 pt-4 lg:hidden"><Logo /></div>
        <main className="mx-auto max-w-6xl px-4 pt-5 pb-44 lg:px-8 lg:pt-8 lg:pb-28">
          <Suspense fallback={<p className="text-mute">Đang tải…</p>}>
            {tab === 'tap-luyen' && <WorkoutPage onOpenProfile={() => select('ho-so')} />}
            {tab === 'bai-tap' && <LibraryPage />}
            {tab === 'dinh-duong' && <NutritionPage />}
            {tab === 'tien-do' && <ProgressPage />}
            {tab === 'ho-so' && <ProfilePage />}
          </Suspense>
        </main>
      </div>
      <RestTimerBar />
      <BottomNav active={tab} onSelect={select} />
      <CloudDialogs />
      <Toast />
    </div>
  )
}
