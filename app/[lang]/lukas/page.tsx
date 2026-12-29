import { notFound } from 'next/navigation'
import { Product, productMetadata } from '@/components/lukas/product'

type Props = { params: Promise<{lang: string}> }
async function locale({params}: Props) {
  const {lang} = await params
  if (lang !== 'en' && lang !== 'es') notFound()
  return lang
}
export async function generateMetadata(props: Props) {
  return productMetadata(await locale(props))
}
export default async function Page(props: Props) {
  return <Product lang={await locale(props)} />
}
