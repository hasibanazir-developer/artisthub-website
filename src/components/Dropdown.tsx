import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import './Dropdown.css'

export type DropdownOption = { value: string; label: string; disabled?: boolean }

type Props = {
  label: string // visible field name, e.g. "Category"
  value: string
  options: DropdownOption[]
  onChange: (value: string) => void
  /** Optional compact grid of extra options (e.g. letters A–Z) shown under the list. */
  grid?: DropdownOption[]
  gridTitle?: string
  icon?: ReactNode
}

/** Button that opens a glass list to pick from. Closes on outside click or Escape. */
export function Dropdown({ label, value, options, onChange, grid, gridTitle, icon }: Props) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const id = useId()

  // Keep the panel on screen: if it would overflow the right edge, align it to the button's right instead.
  useLayoutEffect(() => {
    const el = panel.current
    if (!open || !el) return
    el.style.left = ''
    el.style.right = ''
    if (el.getBoundingClientRect().right > document.documentElement.clientWidth - 8) {
      el.style.left = 'auto'
      el.style.right = '0'
    }
  }, [open])
  const current = [...options, ...(grid ?? [])].find((o) => o.value === value)

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const pick = (v: string) => {
    onChange(v)
    setOpen(false)
  }
  const item = (o: DropdownOption, cls: string) => (
    <li key={o.value} role="option" aria-selected={o.value === value}>
      <button type="button" className={cls} disabled={o.disabled} onClick={() => pick(o.value)}>
        {o.label}
      </button>
    </li>
  )

  return (
    <div className={`dd${open ? ' is-open' : ''}`} ref={root}>
      <button
        type="button"
        className="dd__btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
      >
        {icon}
        <span className="dd__label">{label}</span>
        <span className="dd__value">{current?.label}</span>
        <svg className="dd__chev" width="10" height="6" viewBox="0 0 10 6" aria-hidden="true">
          <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      {open && (
        <div className="dd__panel" id={id} ref={panel}>
          <ul className="dd__list" role="listbox" aria-label={label}>
            {options.map((o) => item(o, 'dd__opt'))}
          </ul>
          {grid && (
            <>
              {gridTitle && <p className="dd__grid-title">{gridTitle}</p>}
              <ul className="dd__grid" role="listbox" aria-label={gridTitle ?? label}>
                {grid.map((o) => item(o, 'dd__cell'))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  )
}
