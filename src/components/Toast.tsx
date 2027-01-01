import { useEffect } from 'react'
import { useApp } from '../store/AppProvider'

export function Toast() {
  const { toast, dismissToast } = useApp()
  useEffect(() => {
    if (!toast) return
    const id = setTimeout(dismissToast, 6000)
    return () => clearTimeout(id)
  }, [toast, dismissToast])
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-3 top-[calc(0.75rem+env(safe-area-inset-top))] z-40 flex justify-center lg:top-auto lg:bottom-24">
      {toast && (
        <div className="pointer-events-auto flex max-w-md items-center gap-2 rounded-xl bg-ink py-1 pr-2 pl-4 text-ground shadow-lg">
          <span className="py-2 font-medium">{toast.text}</span>
          {toast.undo && (
            <button type="button" className="min-h-11 shrink-0 rounded-lg px-3 font-bold underline underline-offset-4" onClick={() => { toast.undo?.(); dismissToast() }}>
              Hoàn tác
            </button>
          )}
        </div>
      )}
    </div>
  )
}
