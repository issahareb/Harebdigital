import { useEffect, type RefObject } from 'react'

/* Ein Kopf für zwei Abschnitte. Er steht im Startbild, bleibt beim Scrollen am
   Bildschirm stehen und landet in der L.U.K.A.S.-Karte der Leistungen. Das
   Festhalten übernimmt position: sticky, also der Browser selbst. Hier werden
   nur die Länge der Strecke und die Anpassung an den Zielplatz gesetzt.

   track  Schiene im Startbild. Sie wird bis zum Zielplatz verlängert.
   Kind   Klebender Kasten in der Größe des Kopfs.
   Enkel  Der Kopf. Er wird verschoben und skaliert. */
export function useJourney(track: RefObject<HTMLElement | null>, onLand: (landed: boolean) => void) {
  useEffect(() => {
    const rail = track.current
    const slot = document.querySelector<HTMLElement>('[data-robot-slot]')
    const box = rail?.firstElementChild as HTMLElement | null
    const head = box?.firstElementChild as HTMLElement | null
    const stage = rail?.closest<HTMLElement>('[data-play-hero]')
    if (!rail || !slot || !box || !head || !stage) return
    const robot = head.querySelector<HTMLElement>('.robot')!
    const counter = stage.querySelector<HTMLElement>('[data-counter-edge]')!
    const card = slot.closest<HTMLElement>('.disclosure')!
    const text = document.querySelector<HTMLElement>('[data-robot-veil]')
    let from = 0, travel = 1, shift = 0, grow = 1, stick = 0, size = 0, edge = 0, lime = 0, words = 0
    let frame = 0, landed = false, looking = false

    const paint = () => {
      frame = 0
      const y = window.scrollY
      const way = Math.min(1, Math.max(0, (y - from) / travel))
      const ease = way * way * (3 - 2 * way)
      head.style.transform = way ? `translateX(${(shift * ease).toFixed(2)}px) scale(${(1 + (grow - 1) * ease).toFixed(4)})` : ''
      stage.toggleAttribute('data-away', y > 24)
      // Vor dem dunklen Abschnitt brauchen Ohren und Antenne eine hellere Farbe.
      const top = y + stick + size * 0.12
      const dark = (at: number) => way > 0 && way < 1 && at > edge && at < lime
      robot.toggleAttribute('data-dark-ears', dark(top + size * 0.5))
      robot.toggleAttribute('data-dark-antenna', dark(top))
      text?.style.setProperty('--veil', `${Math.round(top + size * 0.06 - words)}px`)
      // Er sieht erst der Arbeit nach und dann der Karte entgegen.
      const moving = way > 0.02 && way < 0.98
      if (moving) {
        robot.style.setProperty('--gaze-x', '0')
        robot.style.setProperty('--gaze-y', (way < 0.36 ? -1 : Math.min(1, (way - 0.36) * 6 - 1)).toFixed(2))
      } else if (looking) robot.style.setProperty('--gaze-y', '0')
      looking = moving
      if ((way === 1) !== landed) onLand(landed = way === 1)
    }
    const queue = () => { frame ||= requestAnimationFrame(paint) }
    const measure = () => {
      const y = window.scrollY
      const start = rail.getBoundingClientRect()
      const goal = slot.getBoundingClientRect()
      size = box.offsetHeight
      travel = Math.max(1, goal.top + goal.height / 2 - start.top - size / 2)
      shift = goal.left + goal.width / 2 - start.left - start.width / 2
      grow = goal.width / start.width
      edge = counter.getBoundingClientRect().top + y
      lime = card.getBoundingClientRect().top + y
      words = text ? text.getBoundingClientRect().top + y : 0
      stage.style.setProperty('--travel', `${travel}px`)
      stage.style.setProperty('--rest', `${start.top + y}px`)
      stage.style.setProperty('--size', `${size}px`)
      stick = parseFloat(getComputedStyle(box).top) || 0
      from = start.top + y - stick
      queue()
    }
    measure()
    const observer = new ResizeObserver(measure)
    for (const el of [stage, box, slot, card, document.body]) observer.observe(el)
    window.addEventListener('scroll', queue, { passive: true })
    return () => { cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener('scroll', queue) }
  }, [track, onLand])
}
