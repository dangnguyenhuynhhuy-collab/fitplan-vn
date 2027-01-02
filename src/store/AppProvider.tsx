import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { demoState, emptyState } from '../data/demo'
import { defaultPlan } from '../data/plans'
import { toKey } from '../lib/date'
import { uid } from '../lib/format'
import { branchOf, summarize } from '../lib/workout'
import { repository } from '../services'
import type { AppState, BranchKey, FoodLogEntry, PlanDay, Profile, WeekPlan } from '../types'

interface Toast {
  id: string
  text: string
  undo?: () => void
}

type Updater<K extends keyof AppState> = (value: AppState[K], state: AppState) => AppState[K]

function useAppStore() {
  const [state, setState] = useState<AppState | null>(null)
  const [today, setToday] = useState(() => toKey(new Date()))
  const [toast, setToast] = useState<Toast | null>(null)
  const ref = useRef<AppState | null>(null)
  const onEdit = useRef<((before: AppState, after: AppState) => void) | null>(null)

  const notify = useCallback((text: string, undo?: () => void) => setToast({ id: uid(), text, undo }), [])
  const dismissToast = useCallback(() => setToast(null), [])

  useEffect(() => {
    let active = true
    repository.load().then((saved) => {
      if (!active) return
      const empty = emptyState()
      const next: AppState = {
        ...empty, ...saved,
        profile: { ...empty.profile, ...saved.profile },
        settings: { ...empty.settings, ...saved.settings },
      }
      ref.current = next
      setState(next)
    })
    return () => { active = false }
  }, [])

  // App để mở qua nửa đêm vẫn chuyển sang ngày mới.
  useEffect(() => {
    const check = () => setToday(toKey(new Date()))
    const timer = setInterval(check, 30_000)
    document.addEventListener('visibilitychange', check)
    return () => { clearInterval(timer); document.removeEventListener('visibilitychange', check) }
  }, [])

  const persist = useCallback(<K extends keyof AppState>(key: K, value: AppState[K]) => {
    repository.save(key, value).catch(() => notify('Không lưu được dữ liệu trên máy này. Hãy kiểm tra bộ nhớ trình duyệt.'))
  }, [notify])

  const update = useCallback(<K extends keyof AppState>(key: K, fn: Updater<K>) => {
    const current = ref.current
    if (!current) return
    const value = fn(current[key], current)
    if (value === current[key]) return
    const next = { ...current, [key]: value }
    ref.current = next
    setState(next)
    persist(key, value)
    onEdit.current?.(current, next)
  }, [persist])

  const write = useCallback((next: AppState) => {
    const before = ref.current
    ref.current = next
    setState(next)
    for (const key of Object.keys(next) as (keyof AppState)[]) if (next[key] !== before?.[key]) persist(key, next[key])
  }, [persist])

  const replaceAll = useCallback((next: AppState) => {
    const before = ref.current
    write(next)
    if (before) onEdit.current?.(before, next)
  }, [write])

  /** Cửa dành cho phần đồng bộ: đọc trạng thái mới nhất, ghi dữ liệu từ máy chủ, nghe người dùng sửa. */
  const remote = useMemo(() => ({
    get: () => ref.current!,
    set: (next: AppState) => { if (next !== ref.current) write(next) },
    onEdit,
  }), [write])

  const actions = useMemo(() => {
    const logWeight = (date: string, kg: number) => {
      update('weights', (list) => [...list.filter((w) => w.date !== date), { date, kg }].sort((a, b) => a.date.localeCompare(b.date)))
      const latest = ref.current?.weights.at(-1)
      if (latest) update('profile', (p) => (p.weightKg === latest.kg ? p : { ...p, weightKg: latest.kg }))
    }
    const currentPlan = (s: AppState): WeekPlan => s.plans[branchOf(s.profile)] ?? defaultPlan(branchOf(s.profile))

    return {
      update,
      setProfile(patch: Partial<Profile>) {
        update('profile', (p) => ({ ...p, ...patch }))
        if (patch.weightKg !== undefined) logWeight(toKey(new Date()), patch.weightKg)
      },
      logWeight,
      startFresh(profile: Profile) {
        const empty = emptyState()
        const theme = ref.current?.settings.theme ?? 'dark'
        replaceAll({
          ...empty, profile,
          settings: { ...empty.settings, onboarded: true, theme },
          weights: [{ date: toKey(new Date()), kg: profile.weightKg }],
        })
      },
      startDemo(choice: Pick<Profile, 'gender' | 'goal' | 'split'>) {
        const before = ref.current
        replaceAll(demoState(toKey(new Date()), before?.settings.theme ?? 'dark', choice))
        // Nạp nhầm lên hồ sơ thật thì lấy lại được ngay.
        if (before?.settings.onboarded) notify('Đã thay hồ sơ của bạn bằng dữ liệu mẫu', () => replaceAll(before))
      },
      resetToOnboarding() {
        const empty = emptyState()
        replaceAll({ ...empty, settings: { ...empty.settings, theme: ref.current?.settings.theme ?? 'dark' } })
      },
      editDay(dayIndex: number, fn: (day: PlanDay) => PlanDay) {
        update('plans', (plans, s) => {
          const plan = currentPlan(s).map((d, i) => (i === dayIndex ? fn(d) : d))
          return { ...plans, [branchOf(s.profile)]: plan }
        })
      },
      resetPlan() {
        update('plans', (plans, s) => ({ ...plans, [branchOf(s.profile)]: undefined }))
      },
      setTicks(date: string, itemId: string, done: number) {
        update('ticks', (t) => ({ ...t, [date]: { ...t[date], [itemId]: done } }))
      },
      completeDay(planDate: string, day: PlanDay) {
        const now = toKey(new Date())
        update('sessions', (list, s) => [
          ...list,
          {
            id: uid(), planDate, title: day.title, branch: branchOf(s.profile),
            // Tập trước lịch thì ghi vào hôm nay; đánh dấu bù thì ghi đúng ngày trong lịch.
            date: planDate > now ? now : planDate,
            ...summarize(day.items, s.ticks[planDate] ?? {}),
          },
        ])
      },
      removeSession(id: string) {
        update('sessions', (list) => list.filter((x) => x.id !== id))
      },
      addFood(date: string, entry: Omit<FoodLogEntry, 'id'>) {
        update('foodLog', (log) => ({ ...log, [date]: [...(log[date] ?? []), { ...entry, id: uid() }] }))
      },
      removeFood(date: string, id: string) {
        update('foodLog', (log) => ({ ...log, [date]: (log[date] ?? []).filter((e) => e.id !== id) }))
      },
      addWater(date: string, ml: number) {
        update('water', (w) => ({ ...w, [date]: Math.max(0, (w[date] ?? 0) + ml) }))
      },
    }
  }, [update, replaceAll, notify])

  return { state, today, toast, notify, dismissToast, remote, ...actions }
}

type Store = ReturnType<typeof useAppStore>
const AppContext = createContext<Store | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const store = useAppStore()
  const theme = store.state?.settings.theme
  useEffect(() => {
    if (!theme) return
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#14202a' : '#e8eef0')
  }, [theme])
  if (!store.state) return null
  return <AppContext.Provider value={store}>{children}</AppContext.Provider>
}

export function useApp() {
  const store = useContext(AppContext)
  if (!store?.state) throw new Error('useApp phải nằm trong AppProvider')
  const { state } = store
  const branch = branchOf(state.profile)
  const planOf = useCallback((key: BranchKey) => state.plans[key] ?? defaultPlan(key), [state.plans])
  const plan = useMemo(() => planOf(branch), [planOf, branch])
  return { ...store, state, branch, plan, planOf }
}
