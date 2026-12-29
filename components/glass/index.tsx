'use client'

import { useEffect, useSyncExternalStore } from 'react'

/**
 * Liquid Glass for controls: the offer tabs' lens, the service menu, the enquiry
 * select and the menu button.
 *
 * The WebGL2 engine is loaded as its own chunk once the page has settled, or at once when
 * someone reaches for a control (warmGlass). Until then, and without WebGL2 or with Save-Data,
 * every host keeps its plain CSS surface (see `.lg-*` in app/glass.css). When the chunk
 * arrives, <GlassSlot> puts the layer in as the host's first child: the host stays the same
 * element, nothing remounts and focus is kept.
 */

type GlassModule = typeof import('./glass-chunk')
type GlassKind = import('./glass-chunk').GlassKind

let glass: GlassModule | null = null
let phase: 'idle' | 'scheduled' | 'loading' | 'done' = 'idle'
const listeners = new Set<() => void>()
const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
const snapshot = () => glass
const serverSnapshot = () => null

function supportsGlass() {
  if (typeof window === 'undefined') return false
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  if (connection?.saveData) return false
  try {
    const gl = document.createElement('canvas').getContext('webgl2')
    if (!gl) return false
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}

/** Load the glass now, e.g. when a control is hovered or focused. */
export function warmGlass() {
  if (phase === 'loading' || phase === 'done') return
  phase = 'loading'
  if (!supportsGlass()) {
    phase = 'done'
    return
  }
  import('./glass-chunk').then(
    (module) => {
      glass = module
      phase = 'done'
      listeners.forEach((listener) => listener())
    },
    () => {
      phase = 'done'
    },
  )
}

function scheduleGlass() {
  if (phase !== 'idle') return
  phase = 'scheduled'
  const whenIdle = () => {
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback
    if (idle) idle(warmGlass, { timeout: 3000 })
    else window.setTimeout(warmGlass, 1200)
  }
  if (document.readyState === 'complete') whenIdle()
  else window.addEventListener('load', whenIdle, { once: true })
}

function useGlass() {
  useEffect(scheduleGlass, [])
  return useSyncExternalStore(subscribe, snapshot, serverSnapshot)
}

/**
 * The glass of a host. The host needs `data-glass-host`, a position and `isolation: isolate`.
 */
export function GlassSlot({ kind, live }: { kind: GlassKind; live?: boolean }) {
  const module = useGlass()
  return module ? <module.KindLayer kind={kind} live={live} /> : null
}

/**
 * The sliding lens of a tab bar (see liquid-glass/glass-lens.tsx for the contract). Until the
 * glass is there, or with `disabled`, the flat highlight moves on its own.
 */
export function GlassLens({ value, disabled }: { value: string; disabled?: boolean }) {
  const module = useGlass()
  return module ? <module.GlassLens value={value} disabled={disabled} /> : null
}
