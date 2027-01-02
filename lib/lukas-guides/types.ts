export type Guide = {
  slug: string
  related: string[]
  sources: { href: string; label: string }[]
  content: Record<'de' | 'en' | 'es', {
    label: string
    title: string
    description: string
    h1: string
    intro: string
    sections: { heading: string; text: string }[]
    table?: { columns: string[]; rows: string[][] }
  }>
}
