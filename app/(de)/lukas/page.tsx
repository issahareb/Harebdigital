import { Product, productMetadata } from '@/components/lukas/product'

export const metadata = productMetadata('de')
export default function Page() {
  return <Product lang="de" />
}
