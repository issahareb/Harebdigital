import type { ReactNode } from 'react'

const INK = '#12180f'
/* Die drei Leistungen neben L.U.K.A.S.: Schaufenster, Werkbank, Bühne. */
const ART: Record<string, ReactNode> = {
  websites: <>
    <rect x="24" y="26" width="212" height="150" rx="20" fill={INK} /><path d="M46 45h.1M64 45h.1M82 45h.1" stroke="#ff6a3d" strokeWidth="11" strokeLinecap="round" /><rect x="102" y="38" width="118" height="14" rx="7" fill="#36412c" />
    <rect x="34" y="62" width="192" height="104" rx="12" fill="#fff" /><path d="M50 84h72M50 104h54" stroke={INK} strokeWidth="13" strokeLinecap="round" /><rect x="50" y="126" width="62" height="24" rx="12" fill="#ff6a3d" />
    <g data-a="hop"><path d="M150 100h54l-6 48a8 8 0 0 1-8 7h-26a8 8 0 0 1-8-7Z" fill="#7c5cff" /><path d="M163 108V94a14 14 0 0 1 28 0v14" stroke={INK} strokeWidth="7" strokeLinecap="round" fill="none" /></g>
    <g data-a="slide"><rect x="222" y="72" width="78" height="118" rx="17" fill={INK} /><rect x="230" y="81" width="62" height="100" rx="10" fill="#c9f158" /><path d="M242 99h36M242 115h22" stroke={INK} strokeWidth="9" strokeLinecap="round" /><circle cx="261" cy="150" r="17" fill="#ff6a3d" /></g>
    <path data-a="press" d="m122 142 34 13-14 7-6 14Z" fill="#fff" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
  </>,
  anwendungen: <>
    <rect x="28" y="24" width="264" height="162" rx="24" fill={INK} /><rect x="42" y="38" width="62" height="134" rx="13" fill="#36412c" /><path d="M58 60h30M58 82h22M58 104h30" stroke="#c9f158" strokeWidth="9" strokeLinecap="round" />
    <rect x="116" y="38" width="162" height="38" rx="12" fill="#fff" /><path d="M132 57h52" stroke={INK} strokeWidth="9" strokeLinecap="round" /><rect x="222" y="46" width="44" height="22" rx="11" fill="#7bb51f" /><circle data-a="toggle" cx="255" cy="57" r="8" fill="#fff" />
    <rect x="116" y="84" width="76" height="88" rx="12" fill="#8fd3ff" /><g data-a="grow"><path d="M134 158v-24M154 158v-46M174 158v-34" stroke={INK} strokeWidth="12" strokeLinecap="round" /></g>
    <rect x="200" y="84" width="78" height="88" rx="12" fill="#ffd34f" /><path d="M216 102h.1M239 102h.1M262 102h.1M216 126h.1M262 126h.1M216 150h.1M239 150h.1" stroke="#a87d0a" strokeWidth="13" strokeLinecap="round" /><circle data-a="hop" cx="239" cy="126" r="13" fill="#ff6a3d" />
  </>,
  content: <>
    <g data-a="slide"><rect x="30" y="58" width="96" height="112" rx="16" fill="#fff" transform="rotate(-9 78 114)" /><path d="M50 84h52M54 104h36" stroke="#d3d9c6" strokeWidth="9" strokeLinecap="round" transform="rotate(-9 78 114)" /><path d="M75 156c-22-16-24-33-9-35 5 0 8 3 10 7 3-4 7-7 12-6 14 3 8 20-13 34Z" fill="#e2316f" /></g>
    <rect x="104" y="12" width="112" height="182" rx="26" fill={INK} /><rect x="113" y="21" width="94" height="164" rx="18" fill="#7c5cff" /><path d="M113 130c26-22 44 14 94-14v51a18 18 0 0 1-18 18h-58a18 18 0 0 1-18-18Z" fill="#c9f158" />
    <g data-a="press"><circle cx="160" cy="94" r="30" fill="#fff" /><path d="m151 79 26 15-26 15Z" fill={INK} stroke={INK} strokeWidth="4" strokeLinejoin="round" /></g><path d="M128 166h64" stroke="#fff" strokeWidth="7" strokeLinecap="round" /><path d="M128 166h30" stroke="#ff6a3d" strokeWidth="7" strokeLinecap="round" />
    <g data-a="hop"><path d="M230 78h52a14 14 0 0 1 14 14v26a14 14 0 0 1-14 14h-24l-18 15v-15h-10a14 14 0 0 1-14-14V92a14 14 0 0 1 14-14Z" fill="#fff" /><path d="M236 105h.1M256 105h.1M276 105h.1" stroke={INK} strokeWidth="10" strokeLinecap="round" /></g>
  </>,
}
export function ServiceArt({ id }: { id: string }) {
  return <svg viewBox="0 0 320 200" fill="none" aria-hidden="true" focusable="false">{ART[id]}</svg>
}
