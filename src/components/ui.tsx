import { Minus, Plus, X } from 'lucide-react'
import { useEffect, useId, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { fmt1, parseNumber } from '../lib/format'

export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(' ')

const VARIANTS = {
  primary: 'bg-neon text-on-neon font-bold hover:brightness-95',
  secondary: 'bg-well text-ink font-semibold hover:bg-line',
  ghost: 'text-ink font-semibold hover:bg-well',
  danger: 'bg-well text-danger font-semibold hover:bg-line',
} as const

export function Button({ variant = 'secondary', className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof VARIANTS }) {
  return (
    <button
      type="button"
      className={cx('inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 disabled:opacity-50', VARIANTS[variant], className)}
      {...props}
    />
  )
}

export function IconButton({ label, className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button
      type="button" aria-label={label} title={label}
      className={cx('inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-mute hover:bg-well hover:text-ink disabled:opacity-40', className)}
      {...props}
    />
  )
}

export function PageHeader({ title, sub, action }: { title: string; sub?: ReactNode; action?: ReactNode }) {
  return (
    <header className="mb-5 flex items-start justify-between gap-3">
      <div className="min-w-0">
        <h1 className="wide text-[1.75rem] leading-tight font-extrabold lg:text-4xl">{title}</h1>
        {sub && <p className="mt-1 text-mute">{sub}</p>}
      </div>
      {action}
    </header>
  )
}

export function Panel({ title, action, children, className }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cx('rounded-2xl bg-panel p-4 lg:p-5', className)}>
      {title && (
        <div className="mb-3 flex min-h-8 items-center justify-between gap-3">
          <h2 className="text-lg font-bold">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

export function Modal({ title, onClose, children, wide }: { title: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = overflow }
  }, [])
  return (
    <dialog
      ref={ref} aria-labelledby={titleId}
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      className={cx(
        'm-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-y-auto overscroll-contain rounded-t-2xl bg-panel p-0',
        'sm:m-auto sm:rounded-2xl', wide ? 'sm:max-w-3xl' : 'sm:max-w-lg',
      )}
    >
      <div className="p-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h2 id={titleId} className="pt-1.5 text-xl leading-snug font-bold">{title}</h2>
          <IconButton label="Đóng" onClick={onClose} className="-mt-1 -mr-2"><X size={22} /></IconButton>
        </div>
        {children}
      </div>
    </dialog>
  )
}

export function Choice<T extends string>({ legend, value, options, onChange, columns = 2 }: {
  legend: string
  value: T
  options: { value: T; label: string; hint?: string }[]
  onChange: (v: T) => void
  columns?: 1 | 2
}) {
  const name = useId()
  return (
    <fieldset>
      <legend className="mb-2 font-semibold">{legend}</legend>
      <div className={cx('grid gap-2', columns === 2 ? 'grid-cols-2' : 'sm:grid-cols-2')}>
        {options.map((o) => (
          <label
            key={o.value}
            className={cx(
              'flex min-h-12 cursor-pointer flex-col justify-center rounded-lg border-2 px-3 py-2 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent',
              o.value === value ? 'border-accent bg-well' : 'border-line hover:bg-well',
            )}
          >
            <input type="radio" name={name} className="sr-only" checked={o.value === value} onChange={() => onChange(o.value)} />
            <span className="font-semibold">{o.label}</span>
            {o.hint && <span className="text-sm text-mute">{o.hint}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export const inputClass = 'min-h-12 w-full min-w-0 rounded-lg border-2 border-line bg-ground px-3 text-ink placeholder:text-mute'

/** Ô nhập số, nhận dấu phẩy thập phân. Chỉ báo ra ngoài khi giá trị nằm trong khoảng cho phép. */
export function NumberField({ label, unit, value, min, max, integer, onChange }: {
  label: string
  unit?: string
  value: number
  min: number
  max: number
  integer?: boolean
  onChange: (v: number) => void
}) {
  const id = useId()
  const [draft, setDraft] = useState<string | null>(null)
  const parsed = draft === null ? value : parseNumber(draft)
  const ok = (n: number | null): n is number => n !== null && n >= min && n <= max && (!integer || Number.isInteger(n))
  const invalid = !ok(parsed)
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold">{label}</label>
      <div className="relative">
        <input
          id={id} inputMode={integer ? 'numeric' : 'decimal'} autoComplete="off"
          className={cx(inputClass, 'num', unit && 'pr-14', invalid && 'border-danger')}
          value={draft ?? String(value).replace('.', ',')}
          aria-invalid={invalid} aria-describedby={invalid ? `${id}-e` : undefined}
          onChange={(e) => { setDraft(e.target.value); const n = parseNumber(e.target.value); if (ok(n)) onChange(n) }}
          onBlur={() => setDraft(null)}
        />
        {unit && <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-mute">{unit}</span>}
      </div>
      {invalid && <p id={`${id}-e`} className="mt-1 text-sm text-danger">Nhập {integer ? 'số nguyên ' : ''}từ {min} đến {max}.</p>}
    </div>
  )
}

export function Stepper({ label, value, step, min = 0, max = 500, unit, onChange }: {
  label: string; value: number; step: number; min?: number; max?: number; unit: string; onChange: (v: number) => void
}) {
  const clamp = (n: number) => Math.min(max, Math.max(min, Math.round(n * 100) / 100))
  return (
    <div className="inline-flex items-center rounded-lg bg-well" role="group" aria-label={label}>
      <IconButton label={`Giảm ${label.toLowerCase()} ${fmt1(step)} ${unit}`} disabled={value <= min} onClick={() => onChange(clamp(value - step))}><Minus size={18} /></IconButton>
      <span className="num min-w-16 text-center font-bold" aria-live="polite">{fmt1(value)} {unit}</span>
      <IconButton label={`Tăng ${label.toLowerCase()} ${fmt1(step)} ${unit}`} disabled={value >= max} onClick={() => onChange(clamp(value + step))}><Plus size={18} /></IconButton>
    </div>
  )
}

export function Meter({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={Math.round(max)} className="h-2.5 overflow-hidden rounded-full bg-well">
      <div className="h-full rounded-full transition-[width] duration-300" style={{ width: `${pct}%`, background: color }} />
    </div>
  )
}
