'use client'

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { GlassSlot, warmGlass } from '.'

export type GlassSelectOption = { value: string; label: string }

/**
 * A select whose list is a liquid-glass panel. Select-only combobox (WAI-ARIA APG): focus stays
 * on the button, the active option is announced through aria-activedescendant. `<label for>`
 * names the button; a hidden input carries the value for the form.
 */
export function GlassSelect({ id, name, value, onChange, options, className = '' }: {
  id: string
  name?: string
  value: string
  onChange: (value: string) => void
  options: GlassSelectOption[]
  /** Classes for the button, e.g. the form's field look. */
  className?: string
}) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const typed = useRef({ text: '', at: 0 })
  const listId = useId()
  const optionId = (i: number) => `${listId}-o${i}`
  const selectedIndex = Math.max(0, options.findIndex((o) => o.value === value))
  const selected = options[selectedIndex]

  useEffect(() => {
    if (!open) return
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])

  // Keep the active option in view inside the scrolling list.
  useEffect(() => {
    if (!open) return
    list.current?.querySelector<HTMLElement>(`#${CSS.escape(optionId(active))}`)?.scrollIntoView({ block: 'nearest' })
  }, [open, active]) // eslint-disable-line react-hooks/exhaustive-deps

  const show = (index = selectedIndex) => {
    warmGlass()
    setActive(index)
    setOpen(true)
  }
  const choose = (index: number) => {
    onChange(options[index].value)
    setOpen(false)
  }

  const onKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = options.length - 1
    const key = event.key
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(key)) {
        event.preventDefault()
        show(key === 'ArrowUp' ? Math.max(0, selectedIndex - 1) : selectedIndex)
      }
      return
    }
    if (key === 'ArrowDown') { event.preventDefault(); setActive((i) => Math.min(last, i + 1)) }
    else if (key === 'ArrowUp') { event.preventDefault(); setActive((i) => Math.max(0, i - 1)) }
    else if (key === 'Home' || key === 'PageUp') { event.preventDefault(); setActive(0) }
    else if (key === 'End' || key === 'PageDown') { event.preventDefault(); setActive(last) }
    else if (key === 'Enter' || key === ' ') { event.preventDefault(); choose(active) }
    else if (key === 'Escape') { event.preventDefault(); setOpen(false) }
    else if (key === 'Tab') choose(active)
    else if (key.length === 1 && /\S/.test(key)) {
      // Type-ahead: jump to the next option starting with what was typed.
      const now = Date.now()
      typed.current = { text: (now - typed.current.at < 600 ? typed.current.text : '') + key.toLowerCase(), at: now }
      const start = typed.current.text.length > 1 ? active : active + 1
      for (let n = 0; n < options.length; n++) {
        const i = (start + n) % options.length
        if (options[i].label.toLowerCase().startsWith(typed.current.text)) { setActive(i); break }
      }
    }
  }

  return (
    <div ref={root} className="lg-select">
      {name && <input type="hidden" name={name} value={value} />}
      <button
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? optionId(active) : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKey}
        onPointerEnter={warmGlass}
        onFocus={warmGlass}
        className={`lg-select-trigger ${className}`}
      >
        <span>{selected?.label}</span>
        <ChevronDown size={18} aria-hidden />
      </button>
      <div hidden={!open} data-glass-host="" className="lg-select-list">
        {open && <GlassSlot kind="popup" />}
        <ul ref={list} id={listId} role="listbox" aria-labelledby={id} tabIndex={-1}>
          {options.map((option, i) => (
            <li
              key={option.value || '_'}
              id={optionId(i)}
              role="option"
              aria-selected={i === selectedIndex}
              data-active={i === active}
              onPointerMove={() => setActive(i)}
              onPointerDown={(event) => event.preventDefault() /* keep focus on the button */}
              onClick={() => choose(i)}
              className="lg-select-option"
            >
              {option.label}
              {i === selectedIndex && <Check size={16} aria-hidden />}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
