import type { ReactNode } from 'react'
export { Check, Globe, Phone } from 'lucide-react'

/* Markenzeichen gibt es in der Icon-Bibliothek nicht mehr. */
const Brand = ({ children }: { children: ReactNode }) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
export const Instagram = () => <Brand><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.500h.01" /></Brand>
export const Linkedin = () => <Brand><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M8 11v5M8 8h.01M12 16v-5M16 16v-2.500a2 2 0 0 0-4 0" /></Brand>
