import { ViewTransition } from 'react'

/* Grenze für den Seitenwechsel. Steht in jeder Seitenhülle, nicht im Layout,
   damit Ein- und Austritt bei jeder Navigation feuern. Links in die Tiefe
   tragen den Typ nav-forward, Links zurück nav-back. Alles andere wechselt
   ohne Richtung. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition
      enter={{ 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', default: 'page' }}
      exit={{ 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', default: 'page' }}
      default="none"
    >
      <div className="page-shell">{children}</div>
    </ViewTransition>
  )
}

/* Gleitet mit, wenn sich darüber etwas aufklappt. */
export function Glide({ children }: { children: React.ReactNode }) {
  return <ViewTransition update="glide" default="none">{children}</ViewTransition>
}
