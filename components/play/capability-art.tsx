import type { ReactNode } from 'react'
import { TinyFace } from './robot'

/* Vierzehn kleine Bühnen, eine je Einsatzbereich. In jeder steckt L.U.K.A.S. mit
   seinem Gesicht im Werkzeug. Bewegte Teile tragen data-a, die Bewegung selbst
   steht in capabilities.module.css. Keine Schrift, die übersetzt werden müsste. */
const INK = '#12180f', LIME = '#c9f158', WHITE = '#fff'
const line = { stroke: INK, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' } as const

const ART: Record<string, ReactNode> = {
  // Kalender, L.U.K.A.S. im Zahnrad, erledigter Brief: ein Ablauf auf einer Schiene
  'lukas-ablaeufe': <>
    <path d="M20 160h280" stroke={INK} strokeWidth="14" strokeLinecap="round" /><path data-a="waves" d="M34 160h252" stroke={LIME} strokeWidth="5" strokeLinecap="round" strokeDasharray="2 18" />
    <g data-a="float"><rect x="18" y="66" width="74" height="74" rx="15" fill={WHITE} /><path d="M18 88V81a15 15 0 0 1 15-15h44a15 15 0 0 1 15 15v7Z" fill="#ff6a3d" /><path d="M37 58v14M73 58v14" stroke={INK} strokeWidth="7" strokeLinecap="round" /><path d="M36 106h.1M55 106h.1M74 106h.1M36 123h.1M55 123h.1" stroke={INK} strokeWidth="10" strokeLinecap="round" /></g>
    <g data-a="spin"><circle cx="160" cy="88" r="47" fill="#7c5cff" /><path d="M160 34v108M106 88h108M121.800 49.800l76.400 76.400M198.200 49.800l-76.400 76.400" stroke="#7c5cff" strokeWidth="21" strokeLinecap="round" /></g><circle cx="160" cy="88" r="37" fill={INK} /><TinyFace x={131} y={69} w={58} face="happy" />
    <g data-a="float-b"><rect x="228" y="72" width="78" height="62" rx="13" fill={WHITE} /><path d="m238 84 29 23 29-23" {...line} strokeWidth="6" /><circle cx="300" cy="72" r="17" fill="#7bb51f" /><path d="m292 72 6 6 10-12" stroke={WHITE} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" /></g>
  </>,
  // Eine Seite entsteht: Kopf mit Gesicht, der letzte Baustein wird gerade gesetzt
  'lukas-website': <>
    <rect x="34" y="16" width="212" height="170" rx="22" fill={INK} /><path d="M56 34h.1M74 34h.1M92 34h.1" stroke="#ff6a3d" strokeWidth="11" strokeLinecap="round" />
    <rect x="44" y="50" width="192" height="126" rx="14" fill={WHITE} /><rect x="54" y="60" width="106" height="62" rx="12" fill="#ffd34f" /><TinyFace x={72} y={71} w={70} face="wink" />
    <path data-a="write" d="M176 76h46" stroke={INK} strokeWidth="11" strokeLinecap="round" /><path data-a="write" d="M176 98h30" stroke="#d0d7c3" strokeWidth="9" strokeLinecap="round" />
    <rect x="54" y="132" width="52" height="34" rx="9" fill="#ff9cc4" /><rect x="114" y="132" width="52" height="34" rx="9" fill="#a694ff" /><rect x="174" y="132" width="52" height="34" rx="9" fill="none" stroke="#c3ccb3" strokeWidth="4" strokeDasharray="7 7" />
    <g data-a="card"><rect x="218" y="96" width="70" height="46" rx="12" fill="#ff6a3d" transform="rotate(8 253 119)" /><path d="m262 124 36 14-15 7-7 15Z" fill={WHITE} stroke={INK} strokeWidth="6" strokeLinejoin="round" /></g>
  </>,
  // Kamera macht aus einem Foto zwei Beiträge
  'lukas-social': <>
    <g data-a="float"><rect x="22" y="40" width="92" height="116" rx="14" fill={WHITE} transform="rotate(-10 68 98)" /><g transform="rotate(-10 68 98)"><rect x="32" y="50" width="72" height="64" rx="8" fill="#ffd34f" /><path d="M32 100l22-24 17 17 12-11 21 21v3a8 8 0 0 1-8 8H40a8 8 0 0 1-8-8Z" fill="#ff6a3d" /><circle cx="86" cy="66" r="8" fill={WHITE} /><path d="M36 128h48M36 141h30" stroke="#d7dccb" strokeWidth="7" strokeLinecap="round" /></g></g>
    <g data-a="float-b"><rect x="206" y="40" width="92" height="116" rx="14" fill={WHITE} transform="rotate(10 252 98)" /><g transform="rotate(10 252 98)"><rect x="216" y="50" width="72" height="64" rx="8" fill="#8fd3ff" /><circle cx="252" cy="80" r="18" fill="#7c5cff" /><path d="M216 128h52M216 141h38" stroke="#d7dccb" strokeWidth="7" strokeLinecap="round" /></g></g>
    <path d="M126 74l9-17h50l9 17Z" fill={INK} /><rect x="92" y="70" width="136" height="104" rx="26" fill={INK} /><circle cx="207" cy="90" r="6" fill="#ff6a3d" />
    <circle cx="160" cy="125" r="44" fill={WHITE} /><TinyFace x={125} y={102} w={70} face="wink" />
    <g data-a="pop"><path d="M246 40c-9-11-26 0-16 13l16 15 16-15c10-13-7-24-16-13Z" fill="#e2316f" /></g>
  </>,
  // Hotels werden zu Karten mit Nadeln
  'lukas-vertrieb': <>
    <path d="M14 176h292" stroke={INK} strokeWidth="6" strokeLinecap="round" />
    <rect x="30" y="96" width="62" height="80" rx="6" fill="#fff" /><path d="M43 112h12M67 112h12M43 130h12M67 130h12M43 148h12M67 148h12" stroke="#8aa63a" strokeWidth="9" strokeLinecap="round" />
    <rect x="230" y="80" width="62" height="96" rx="6" fill="#fff" /><path d="M243 98h12M267 98h12M243 117h12M267 117h12M243 136h12M267 136h12M243 155h12M267 155h12" stroke="#8aa63a" strokeWidth="9" strokeLinecap="round" />
    <rect x="102" y="56" width="118" height="120" rx="10" fill="#ff6a3d" /><TinyFace x={121} y={72} w={80} face="happy" />
    <path d="M145 176v-22a16 16 0 0 1 32 0v22Z" fill={INK} /><path d="M112 146h18M192 146h18" stroke="#ffd9c9" strokeWidth="13" strokeLinecap="round" />
    {[[61, 72], [161, 32], [261, 56]].map(([x, y], i) => <g key={x} data-a="drop" style={{ animationDelay: `${i * 160}ms` }}><path d={`M${x} ${y + 22}c-22-22-20-46 0-46s22 24 0 46Z`} fill="#7c5cff" /><circle cx={x} cy={y - 4} r="7" fill={WHITE} /></g>)}
  </>,
  // Aus einer Website wird ein Film: Seite, Klappe mit Gesicht, fertiges Hochformat
  'lukas-video': <>
    <path d="M22 178h276" stroke={INK} strokeWidth="7" strokeLinecap="round" />
    <g data-a="float"><rect x="8" y="52" width="104" height="82" rx="14" fill={WHITE} /><path d="M8 72v-6a14 14 0 0 1 14-14h76a14 14 0 0 1 14 14v6Z" fill="#7c5cff" /><path d="M22 62h.1M34 62h.1M46 62h.1" stroke={WHITE} strokeWidth="7" strokeLinecap="round" /><rect x="18" y="82" width="36" height="42" rx="8" fill="#ff9cc4" /><path d="M66 88h34M66 103h26M66 118h32" stroke="#cdd5bd" strokeWidth="8" strokeLinecap="round" /></g>
    <g data-a="float-b"><rect x="232" y="30" width="80" height="138" rx="18" fill={INK} /><rect x="240" y="38" width="64" height="122" rx="12" fill="#ff6a3d" /><path d="M240 128c20-14 34 8 64-8v28a12 12 0 0 1-12 12h-40a12 12 0 0 1-12-12Z" fill="#c43c14" /><circle cx="272" cy="90" r="22" fill={WHITE} /><path d="m265 79 19 11-19 11Z" fill={INK} stroke={INK} strokeWidth="4" strokeLinejoin="round" /></g>
    <rect x="90" y="86" width="136" height="92" rx="16" fill={INK} /><rect x="102" y="98" width="112" height="68" rx="26" fill="#f1f3ea" /><TinyFace x={118} y={104} w={80} face="happy" />
    <path d="M92 66h132a6 6 0 0 1 6 6v18H86V72a6 6 0 0 1 6-6Z" fill={INK} /><path d="M108 68h20l-12 20H96ZM150 68h20l-12 20h-20ZM192 68h20l-12 20h-20Z" fill={LIME} />
    <g data-a="clap"><path d="M92 40h132a6 6 0 0 1 6 6v18H86V46a6 6 0 0 1 6-6Z" fill={INK} /><path d="M96 42h20l12 20h-20ZM138 42h20l12 20h-20ZM180 42h20l12 20h-20Z" fill={LIME} /></g>
  </>,
  // Briefumschlag, aus dem jemand schaut, dazu Chatblasen
  'lukas-nachrichten': <>
    <g data-a="float"><path d="M24 44a16 16 0 0 1 16-16h48a16 16 0 0 1 16 16v16a16 16 0 0 1-16 16H54L34 92V75a16 16 0 0 1-10-15Z" fill={WHITE} /><path d="M46 52h.1M64 52h.1M82 52h.1" stroke={INK} strokeWidth="10" strokeLinecap="round" /></g>
    <g data-a="float-b"><path d="M224 34a16 16 0 0 1 16-16h40a16 16 0 0 1 16 16v18a16 16 0 0 1-12 15v17l-20-16h-24a16 16 0 0 1-16-16Z" fill={LIME} /><path d="m246 43 10 10 19-20" {...line} strokeWidth="8" /></g>
    <path d="M78 104 160 48l82 56v72H78Z" fill="#c43c14" />
    <g data-a="peek"><rect x="104" y="62" width="112" height="88" rx="38" fill={WHITE} /><TinyFace x={114} y={78} w={92} face="happy" /></g>
    <path d="M78 104l60 46h44l60-46v68a14 14 0 0 1-14 14H92a14 14 0 0 1-14-14Z" fill={INK} /><path d="M82 182l56-38a38 38 0 0 1 44 0l56 38a14 14 0 0 1-10 4H92a14 14 0 0 1-10-4Z" fill="#2c3722" />
  </>,
  // Telefon mit Schallwellen und Rückrufzettel
  'lukas': <>
    <g data-a="ring"><rect x="96" y="14" width="106" height="180" rx="28" fill={INK} /><rect x="105" y="23" width="88" height="162" rx="20" fill={LIME} /><TinyFace x={112} y={62} w={74} face="happy" /><circle cx="129" cy="152" r="14" fill={INK} /><circle cx="169" cy="152" r="14" fill="#ff6a3d" /><path d="m123 152 5 5 8-9" stroke={LIME} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" /><path d="m164 147 10 10m0-10-10 10" stroke={WHITE} strokeWidth="4" strokeLinecap="round" /></g>
    <g data-a="waves" {...line} strokeWidth="9"><path d="M74 76a52 52 0 0 0 0 56" /><path d="M50 58a86 86 0 0 0 0 92" /><path d="M224 76a52 52 0 0 1 0 56" /></g>
    <g data-a="float-b"><rect x="236" y="96" width="72" height="80" rx="12" fill={WHITE} transform="rotate(8 272 136)" /><g transform="rotate(8 272 136)"><circle cx="272" cy="128" r="19" fill="#ffd34f" /><path d="M272 117v11l8 5" {...line} strokeWidth="6" /><path d="M252 162h40" stroke="#d7dccb" strokeWidth="7" strokeLinecap="round" /></g></g>
  </>,
  // Waage: viele Klicks, wenig Aufträge
  'lukas-werbung': <>
    <path d="M160 64v104M118 178h84" {...line} strokeWidth="13" />
    <g data-a="tilt"><path d="M56 66h208" {...line} strokeWidth="11" />
      <path d="M56 66 28 124h56ZM264 66l-28 58h56Z" stroke={INK} strokeWidth="4" strokeLinejoin="round" fill="none" /><path d="M20 122h72a36 28 0 0 1-72 0ZM228 122h72a36 28 0 0 1-72 0Z" fill={INK} />
      <path d="m40 84 26 12-11 4-5 12Z" fill="#ff6a3d" /><path d="m54 98 22 10-9 4-5 10Z" fill={WHITE} />
      <circle cx="252" cy="108" r="15" fill={LIME} /><circle cx="276" cy="108" r="15" fill={WHITE} /><circle cx="264" cy="88" r="15" fill="#ff6a3d" />
    </g>
    <rect x="112" y="20" width="96" height="74" rx="32" fill={WHITE} /><TinyFace x={121} y={31} w={78} face="puzzled" />
  </>,
  // Lupe über zwei Angeboten
  'lukas-recherche': <>
    <rect x="42" y="30" width="98" height="138" rx="14" fill={WHITE} transform="rotate(-6 91 99)" /><g transform="rotate(-6 91 99)" strokeLinecap="round" strokeWidth="8"><path d="M58 54h44M58 74h64M58 94h52M58 114h60" stroke="#c6d3dc" /><path d="M58 146h30" stroke="#ff6a3d" strokeWidth="11" /></g>
    <rect x="180" y="26" width="98" height="138" rx="14" fill="#ffe9b0" transform="rotate(5 229 95)" /><g transform="rotate(5 229 95)" strokeLinecap="round" strokeWidth="8"><path d="M196 50h54M196 70h66M196 90h40M196 110h62" stroke="#d8bd6d" /><path d="M196 142h48" stroke="#7c5cff" strokeWidth="11" /></g>
    <g data-a="search"><path d="m196 150 42 40" {...line} strokeWidth="19" /><circle cx="158" cy="110" r="60" fill={INK} /><circle cx="158" cy="110" r="48" fill="#d9f1ff" /><TinyFace x={121} y={86} w={74} face="surprised" /><path d="M126 90a40 40 0 0 1 20-16" stroke={WHITE} strokeWidth="7" strokeLinecap="round" fill="none" /></g>
  </>,
  // Sonnenaufgang im Kalender
  'lukas-buero': <>
    <clipPath id="art-day"><rect x="76" y="58" width="168" height="124" rx="16" /></clipPath>
    <rect x="64" y="26" width="192" height="164" rx="26" fill={INK} /><path d="M108 14v28M212 14v28" stroke="#ff6a3d" strokeWidth="13" strokeLinecap="round" />
    <g clipPath="url(#art-day)"><path d="M76 58h168v124H76Z" fill="#8fd3ff" /><g data-a="rise"><g data-a="spin">{Array.from({ length: 10 }, (_, i) => <path key={i} d="M160 52v-16" transform={`rotate(${i * 36} 160 122)`} stroke="#ffd34f" strokeWidth="13" strokeLinecap="round" />)}</g><circle cx="160" cy="122" r="56" fill="#ffd34f" /><TinyFace x={122} y={98} w={76} face="happy" /></g><path d="M76 158c34-16 52 8 86-4s52-10 82 2v26H76Z" fill="#3f9b5a" /></g>
    <g data-a="pop"><circle cx="254" cy="168" r="25" fill={LIME} /><path d="m243 168 8 8 15-16" {...line} strokeWidth="7" /></g>
  </>,
  // Fenster mit Käfer
  'lukas-technik': <>
    <rect x="38" y="24" width="244" height="160" rx="22" fill="#f7f9f1" /><path d="M38 60V46a22 22 0 0 1 22-22h200a22 22 0 0 1 22 22v14Z" fill="#a694ff" /><path d="M60 42h.1M78 42h.1M96 42h.1" stroke={INK} strokeWidth="11" strokeLinecap="round" />
    <TinyFace x={58} y={80} w={104} face="angry" />
    <g strokeLinecap="round" strokeWidth="9"><path d="M182 88h38M232 88h28M182 108h62" stroke="#cdd5bd" /><path d="M182 160h44" stroke="#7bb51f" /></g>
    <g data-a="bug"><path d="m206 122-9-7m9 18h-12m12 8-9 7m45-26 9-7m-9 18h12m-12 8 9 7" {...line} strokeWidth="4.500" /><ellipse cx="224" cy="132" rx="19" ry="15" fill="#ff6a3d" /><path d="M224 118v28" stroke={INK} strokeWidth="4" /><circle cx="224" cy="116" r="8" fill={INK} /></g>
  </>,
  // Ein großer und zwei kleine Helfer an einem Blatt
  'lukas-aufgaben': <>
    <rect x="106" y="94" width="108" height="94" rx="14" fill={WHITE} /><g strokeLinecap="round" strokeWidth="9"><path data-a="write" d="M124 118h72" stroke="#ff6a3d" /><path data-a="write" d="M124 140h54" stroke="#7c5cff" /><path data-a="write" d="M124 162h64" stroke={INK} /></g>
    <path d="M70 116h28M222 116h28" {...line} strokeWidth="7" strokeDasharray="1 13" />
    <g data-a="nod"><rect x="12" y="78" width="76" height="62" rx="26" fill="#ff6a3d" /><TinyFace x={20} y={89} w={60} face="neutral" /></g>
    <g data-a="nod-b"><rect x="232" y="78" width="76" height="62" rx="26" fill="#7c5cff" /><TinyFace x={240} y={89} w={60} face="surprised" /></g>
    <path d="M162 22v-10" {...line} strokeWidth="5" /><circle cx="162" cy="10" r="7" fill="#ff6a3d" /><rect x="112" y="20" width="98" height="78" rx="33" fill={INK} /><rect x="118" y="26" width="86" height="66" rx="28" fill="#f1f3ea" /><TinyFace x={124} y={36} w={74} face="happy" />
  </>,
  // Schublade, in der alles liegt
  'lukas-gedaechtnis': <>
    <rect x="66" y="18" width="188" height="174" rx="24" fill={INK} /><rect x="80" y="32" width="160" height="66" rx="14" fill="#ff8a62" /><TinyFace x={125} y={42} w={70} face="wink" />
    <rect x="80" y="110" width="160" height="68" rx="14" fill="#090c08" />
    <g data-a="card"><rect x="104" y="84" width="84" height="70" rx="9" fill={LIME} /><path d="M118 102h40M118 118h54" stroke="#6c8d1f" strokeWidth="7" strokeLinecap="round" /></g>
    <g data-a="card-b"><rect x="144" y="94" width="78" height="60" rx="9" fill={WHITE} /><path d="M158 111h42M158 126h28" stroke="#cdd5bd" strokeWidth="7" strokeLinecap="round" /></g>
    <g data-a="drawer"><rect x="72" y="130" width="176" height="60" rx="16" fill="#ff8a62" /><rect x="134" y="152" width="52" height="13" rx="6.500" fill={INK} /></g>
  </>,
  // Schranke mit Budgetanzeige
  'lukas-freigaben': <>
    <path d="M8 184h304" stroke={INK} strokeWidth="7" strokeLinecap="round" /><rect x="36" y="58" width="104" height="126" rx="24" fill={INK} /><TinyFace x={48} y={70} w={80} face="neutral" /><rect x="50" y="136" width="76" height="16" rx="8" fill="#3a4631" /><rect data-a="meter" x="50" y="136" width="46" height="16" rx="8" fill="#ff6a3d" />
    <g data-a="gate"><rect x="118" y="96" width="186" height="25" rx="12" fill={WHITE} /><path d="M152 96h25l-14 25h-25ZM204 96h25l-14 25h-25ZM256 96h25l-14 25h-25Z" fill="#ff6a3d" /></g><circle cx="130" cy="108" r="17" fill="#ffd34f" /><circle cx="130" cy="108" r="6" fill={INK} />
    <g data-a="wait"><rect x="214" y="134" width="70" height="46" rx="9" fill="#ff6a3d" /><path d="m217 139 32 23 32-23" stroke="#ffd9c9" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" /></g>
  </>,
}

export function CapabilityArt({ id }: { id: string }) {
  return <svg viewBox="0 0 320 200" fill="none" aria-hidden="true" focusable="false">{ART[id]}</svg>
}
