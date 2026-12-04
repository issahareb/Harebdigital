/* Beim Überfahren rollt der Text nach oben aus und von unten wieder herein.
   Die zweite Zeile ist nur Dekoration und wird nicht vorgelesen. */
export function RollText({ children }: { children: React.ReactNode }) {
  return <span className="roll"><span className="roll-a">{children}</span><span className="roll-b" aria-hidden="true">{children}</span></span>
}
