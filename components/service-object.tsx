import Image from 'next/image'
import { PanelsTopLeft, Play } from 'lucide-react'

// The disclosure button drives the object with pointer, focus and open state.
export function ServiceObject({ id }: { id: string }) {
  const motif = id === 'websites' ? 'design' : id === 'ablaeufe' ? 'automation' : id === 'anwendungen' ? 'relaunch' : 'social'
  return (
    <span className="object-stage" aria-hidden data-pointer-depth data-parallax>
      <span className={`service-object object-${motif}`}>
        <span className="object-back" />
        <span className="object-face">
          <Image src={`/studio/impulse/${motif}-640.webp`} fill sizes="(max-width: 800px) 120px, 210px" alt="" />
        </span>
        <span className="object-front">
          {motif === 'design' && <><i /><i /><i /></>}
          {motif === 'automation' && <i />}
          {motif === 'relaunch' && <PanelsTopLeft size={24} />}
          {motif === 'social' && <Play size={18} fill="currentColor" />}
        </span>
      </span>
    </span>
  )
}
