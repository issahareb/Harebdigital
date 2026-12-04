'use client'

import dynamic from 'next/dynamic'
import type { HdLang } from '@/lib/hd-texte'

/* Die interaktiven Demos sind schwer. Sie werden erst geladen, wenn jemand
   den passenden Bereich öffnet. */
const GoalExperience = dynamic(() => import('./interactive-studio').then(m => m.GoalExperience))
const HandwerkerDemo = dynamic(() => import('./handwerker-demo').then(m => m.HandwerkerDemo))
const VoiceOffer = dynamic(() => import('./voice-offer').then(m => m.VoiceOffer))
const AutomationDemo = dynamic(() => import('./automation-demo').then(m => m.AutomationDemo))
const IntroOffer = dynamic(() => import('./intro-offer').then(m => m.IntroOffer))

export function HomeDemo({ name, lang }: { name: 'goal' | 'automation' | 'booking' | 'voice' | 'offers'; lang: HdLang }) {
  return (
    <div className="disclosure-demo">
      {name === 'goal' && <GoalExperience embedded />}
      {name === 'automation' && <AutomationDemo embedded />}
      {name === 'booking' && <HandwerkerDemo embedded />}
      {name === 'voice' && <VoiceOffer lang={lang} compact />}
      {name === 'offers' && <IntroOffer bare />}
    </div>
  )
}
