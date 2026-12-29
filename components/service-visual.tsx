import type { HdLang } from '@/lib/hd-texte'
import { VISUAL_COPY } from '@/lib/service-visuals'
import { IdeaReveal } from './idea-reveal'
import { FlowLab, SearchLab } from './service-labs'
import { TaxiSiteComparison } from './taxi-site-comparison'
import { DevelopmentPreview } from './development-preview'

/** Each service gets its own motif; client screenshots appear only in the work section. */
export function ServiceVisual({
  index,
  lang,
}: {
  index: number
  lang: HdLang
}) {
  const t = VISUAL_COPY[lang]
  if (index === 2) return <FlowLab lang={lang} />
  if (index === 3) return <SearchLab lang={lang} />
  return (
    <div className={`service-visual service-visual--${index}`}>
      <div className="service-visual-inner">
        <div className="visual-kicker">
          <span>0{index + 1}</span>
          <span>{t.labels[index]}</span>
        </div>
        {index > 0 ? <TaxiSiteComparison lang={lang} /> : <DevelopmentPreview lang={lang} />}
        <div className="visual-caption">{t.captions[index]}</div>
      </div>
    </div>
  )
}

export function StudioEvidence({ lang }: { lang: HdLang }) {
  const t = VISUAL_COPY[lang]
  return (
    <p className="studio-statement">
      <IdeaReveal text={t.demoText} />
    </p>
  )
}
