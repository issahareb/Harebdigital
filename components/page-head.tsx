import type { ReactNode } from 'react'

/** Farbiger Seitenkopf: Text links, eine gezeichnete Szene rechts. */
export function PageHead({ tone, art, children }: { tone: string; art?: ReactNode; children: ReactNode }) {
  return <div className="page-head" style={{ '--tone': tone } as React.CSSProperties}>
    <div className="page-head-copy">{children}</div>
    {art && <div className="page-head-art" aria-hidden="true">{art}</div>}
  </div>
}
