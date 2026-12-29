'use client'

// Everything that draws Liquid Glass, in one chunk that loads after the page is up
// (see ./index.tsx). Keep these imports out of the entry bundle.
import { GlassLayer, type GlassOptics } from '@/components/liquid-glass/glass-layer'

export { GlassLens } from '@/components/liquid-glass/glass-lens'

// Panel glass, as GlassCard (bilalgursen/liquid-glass, MIT) sets it up: a rim that pulls the
// backdrop towards the centre and a frosted, saturated face. On the paper page it is tinted
// with the paper itself and drawn with a fine ink hairline, so links stay readable.
const PANEL: GlassOptics = {
  bendMode: 'radial',
  borderColor: '#ffffff',
  borderAlpha: 0.7,
  borderWidth: 0.95,
  outlineColor: '#20211e',
  outlineAlpha: 0.12,
  outlineWidth: 0.1,
  frostMix: 1,
  frostEdge: 1,
  saturation: 1.4,
  refraction: 1,
  bendDepth: 0.7,
  bendCurve: 12,
  dispersion: 0,
  magnify: 0,
  light: 0,
  cursorLight: false,
  shadow: 0,
  tintColor: '#f3f1eb',
}

export type GlassKind = 'button' | 'popup'

/** The glass layer for a host of the given kind. It must be the host's first child. */
export function KindLayer({ kind, live = false }: { kind: GlassKind; live?: boolean }) {
  if (kind === 'popup') return <GlassLayer material="clear" tint={0.72} blur={6} swell={false} optics={PANEL} />
  return <GlassLayer material="clear" tint={0.35} live={live} pull />
}
