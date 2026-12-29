import { notFound } from 'next/navigation'
import { AppPrivacy, privacyMetadata } from '@/components/lukas-app/pages'

type Props = { params: Promise<{ lang: string }> }
async function locale({ params }: Props) {
  const { lang } = await params
  if (lang !== 'en' && lang !== 'es') notFound()
  return lang
}
export async function generateMetadata(props: Props) { return privacyMetadata(await locale(props)) }
export default async function Page(props: Props) { return <AppPrivacy lang={await locale(props)} /> }
