import { notFound } from 'next/navigation'
import { GuidePage, guideMetadata, getGuide } from '@/components/lukas/guide'
import { guideParams } from '@/lib/lukas-guides'

export const dynamicParams = false
export function generateStaticParams() { return guideParams() }

type Props = { params: Promise<{ lang: string; topic: string }> }

async function resolve({ params }: Props) {
  const { lang, topic } = await params
  if (lang !== 'en' && lang !== 'es') notFound()
  return { lang, guide: getGuide(topic) } as const
}

export async function generateMetadata(props: Props) {
  const { lang, guide } = await resolve(props)
  return guideMetadata(lang, guide)
}

export default async function Page(props: Props) {
  return <GuidePage {...await resolve(props)} />
}
