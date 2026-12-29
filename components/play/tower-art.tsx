import { TinyFace } from './robot'

const INK = '#12180f'
const line = { stroke: INK, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' } as const
/* Ein Fördergerüst aus dem Ruhrgebiet. Links dreht sich der Farbkreis, rechts
   das Zahnrad: Gestaltung und Technik hängen am selben Seil. */
const TINTS = ['#ff6a3d', '#ffd34f', '#c9f158', '#8fd3ff', '#a694ff', '#fff']
const slice = (i: number) => {
  const p = (a: number) => `${(140 + 43 * Math.cos(a)).toFixed(2)} ${(88 + 43 * Math.sin(a)).toFixed(2)}`
  return `M140 88L${p(i * Math.PI / 3)}A43 43 0 0 1 ${p((i + 1) * Math.PI / 3)}Z`
}

export function TowerArt() {
  return <svg className="tower-art" viewBox="0 0 440 400" fill="none" aria-hidden="true" focusable="false">
    <path d="M20 382h400" {...line} strokeWidth="12" />
    <path d="M100 136 36 376M340 136l64 240" {...line} strokeWidth="19" />
    <path d="M138 136v240M302 136v240" {...line} strokeWidth="13" />
    <path d="m138 216 164 78M302 216l-164 78M138 300l164 76M302 300l-164 76M83 200h55M302 200h55M62 280h76M302 280h76" {...line} strokeWidth="7" />
    <rect x="72" y="126" width="296" height="20" rx="10" fill={INK} />
    <g data-a="wheel"><circle cx="140" cy="88" r="51" fill={INK} />{TINTS.map((tint, i) => <path key={tint} d={slice(i)} fill={tint} />)}<circle cx="140" cy="88" r="12" fill={INK} /></g>
    <g data-a="gear"><path d="M300 41v94M253 88h94M266.800 54.800l66.400 66.400M333.200 54.800l-66.400 66.400" {...line} strokeWidth="19" /><circle cx="300" cy="88" r="38" fill={INK} /><circle cx="300" cy="88" r="24" fill="#fff" /><circle cx="300" cy="88" r="10" fill={INK} /></g>
    <g data-a="cage">
      <path d="M182 146 208 214M258 146l-26 68" {...line} strokeWidth="5" />
      <rect x="152" y="210" width="136" height="104" rx="42" fill={INK} /><rect x="161" y="219" width="118" height="86" rx="34" fill="#f1f3ea" />
      <TinyFace x={172} y={232} w={96} face="happy" />
    </g>
  </svg>
}
