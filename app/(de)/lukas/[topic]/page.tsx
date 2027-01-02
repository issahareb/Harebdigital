import { GuidePage, guideMetadata, getGuide } from '@/components/lukas/guide'
import { guideParams } from '@/lib/lukas-guides'

export const dynamicParams = false
export function generateStaticParams() { return guideParams() }

type Props = { params: Promise<{ topic: string }> }

export async function generateMetadata({ params }: Props) {
  return guideMetadata('de', getGuide((await params).topic))
}

export default async function Page({ params }: Props) {
  return <GuidePage lang="de" guide={getGuide((await params).topic)} />
}
