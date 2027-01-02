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
    article?: {
      modified: string
      version: string
      sources: { href: string; label: string }[]
    }
    sections: { heading: string; text: string; id?: string; refs?: number[] }[]
    table?: { caption?: string; columns: string[]; rows: string[][] }
  }>
}
