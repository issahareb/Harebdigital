type Direction = 'opening' | 'closing'

const DURATION = 510

/** The dialog always has its real layout. Only its mask, surfaces and avatar move. */
export function animateWidgetMorph(panel: HTMLDialogElement, launcher: HTMLButtonElement, direction: Direction) {
  if (
    typeof panel.animate !== 'function' ||
    !CSS.supports('clip-path', 'inset(0px round 1px)') ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  ) return []

  const from = launcher.getBoundingClientRect()
  const to = panel.getBoundingClientRect()
  const oldRobot = launcher.querySelector<HTMLElement>('.lukas-avatar')
  const robot = panel.querySelector<HTMLElement>('.lukas-avatar')
  const oldLabel = launcher.querySelector<HTMLElement>('[data-chat-launcher-label]')
  const ghost = panel.querySelector<HTMLElement>('[data-chat-morph-label]')
  if (!oldRobot || !robot || !oldLabel || !ghost || !from.width || !to.width) return []

  const source = oldRobot.getBoundingClientRect()
  const target = robot.getBoundingClientRect()
  if (!source.width || !target.width || !to.height) return []

  // An on-screen keyboard may leave the launcher below the visible dialog.
  // Keep the entire proxy pill inside the current viewport while it closes.
  const x = Math.max(to.left, Math.min(from.left, to.right - from.width))
  const y = Math.max(to.top, Math.min(from.top, to.bottom - from.height))
  const dx = x - from.left
  const dy = y - from.top
  const label = oldLabel.getBoundingClientRect()
  // The compact launcher has no text to carry into the dialog.
  const labelOpacity = label.width ? Number(getComputedStyle(oldLabel).opacity) : 0
  ghost.style.left = `${label.left + dx - to.left - panel.clientLeft}px`
  ghost.style.top = `${label.top + dy - to.top - panel.clientTop}px`
  ghost.style.height = `${label.height}px`

  const round = getComputedStyle(panel).borderTopLeftRadius
  const pill = [y - to.top, to.right - x - from.width, to.bottom - y - from.height, x - to.left]
    .map(value => `${Math.max(0, value)}px`).join(' ')
  panel.dataset.morph = direction
  const timing: KeyframeAnimationOptions = {
    duration: DURATION,
    easing: 'cubic-bezier(.42, 0, .22, 1)',
    fill: 'both',
    direction: direction === 'closing' ? 'reverse' : 'normal',
  }
  return [
    panel.animate([
      { clipPath: `inset(${pill} round ${from.height / 2}px)`, backgroundColor: '#22241e' },
      { clipPath: `inset(0px round ${round})`, backgroundColor: getComputedStyle(panel).backgroundColor },
    ], timing),
    robot.animate([
      { transform: `translate(${source.left + dx - target.left}px, ${source.top + dy - target.top}px) scale(${source.width / target.width})` },
      { transform: 'translate(0px, 0px) scale(1)' },
    ], timing),
    ghost.animate([
      { opacity: labelOpacity, transform: 'translateX(0px)', offset: 0 },
      { opacity: 0, transform: 'translateX(-7px)', offset: .47 },
      { opacity: 0, transform: 'translateX(-7px)', offset: 1 },
    ], timing),
    ...Array.from(panel.querySelectorAll<HTMLElement>('[data-chat-morph-content]'), (element, index) =>
      element.animate([
        { opacity: 0, translate: '0 8px', offset: 0 },
        { opacity: 0, translate: '0 8px', offset: .27 + index * .045 },
        { opacity: 1, translate: '0 0', offset: .88 + index * .035 },
        { opacity: 1, translate: '0 0', offset: 1 },
      ], timing)),
  ]
}
