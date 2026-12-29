import { notFound } from 'next/navigation'
import { AppHelp, helpMetadata } from '@/components/lukas-app/pages'

type Props = { params: Promise<{ lang: string }> }
async function locale({ params }: Props) {
  const { lang } = await params
  if (lang !== 'en' && lang !== 'es') notFound()
  return lang
}
export async function generateMetadata(props: Props) { return helpMetadata(await locale(props)) }
export default async function Page(props: Props) { return <AppHelp lang={await locale(props)} /> }
